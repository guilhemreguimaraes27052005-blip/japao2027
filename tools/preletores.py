"""Gera as fotos dos cards de preletores (assets/p/c/NN.webp).

Cada foto vira um retrato 3:4 em preto e branco com desfoque progressivo
de baixo para cima já gravado na imagem (custo zero no navegador).

Uso:  python3 tools/preletores.py  foto1.jpg foto2.jpg ...   (numera 01, 02, ...)
Para trocar a foto de alguém, rode só com o arquivo novo e um número:
      python3 tools/preletores.py --as 07 nova-foto.jpg [x0,y0,x1,y1]
(o recorte opcional é em frações da imagem, para centralizar o rosto)
"""
import os
import sys

from PIL import Image, ImageFilter, ImageOps, ImageEnhance

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'p', 'c')
W, H = 480, 640


def portrait(path, box=None):
    im = ImageOps.exif_transpose(Image.open(path)).convert('L')
    if box:  # recorte em frações (x0,y0,x1,y1) para centrar o rosto
        x0, y0, x1, y1 = box
        im = im.crop((int(x0 * im.width), int(y0 * im.height), int(x1 * im.width), int(y1 * im.height)))
    # recorte 3:4 centralizado (fotos de palco: puxa para cima, onde está o rosto)
    r = W / H
    if im.width / im.height > r:
        nw = int(im.height * r); x = (im.width - nw) // 2
        im = im.crop((x, 0, x + nw, im.height))
    else:
        nh = int(im.width / r); y = int((im.height - nh) * 0.2)
        im = im.crop((0, y, im.width, y + nh))
    im = im.resize((W, H), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.6, percent=60, threshold=2))
    im = ImageOps.autocontrast(im, cutoff=1)
    im = ImageEnhance.Contrast(im).enhance(1.08)
    return im.convert('RGB')


def progressive_blur(im):
    """Mistura versões cada vez mais borradas com máscaras em degrau: base nítida, pé bem borrado."""
    out = im.copy()
    steps = [(0.50, 2), (0.60, 5), (0.70, 10), (0.80, 18), (0.90, 28)]
    for start, radius in steps:
        blurred = im.filter(ImageFilter.GaussianBlur(radius))
        mask = Image.new('L', (W, H), 0)
        y0 = int(H * start); span = int(H * 0.14)
        px = mask.load()
        for y in range(y0, H):
            a = min(255, int(255 * (y - y0) / span))
            for x in range(W):
                px[x, y] = a
        out = Image.composite(blurred, out, mask)
    # escurece o pé para o nome ficar legível
    shade = Image.new('RGB', (W, H), (11, 12, 12))
    m = Image.new('L', (W, H), 0); px = m.load()
    for y in range(H):
        t = max(0.0, (y / H - 0.55) / 0.45)
        a = int(205 * t ** 1.4)
        for x in range(W):
            px[x, y] = a
    return Image.composite(shade, out, m)


def main(args):
    os.makedirs(OUT, exist_ok=True)
    if args[:1] == ['--as']:
        num, src = args[1], args[2]
        box = tuple(map(float, args[3].split(','))) if len(args) > 3 else None
        jobs = [(num, src, box)]
    else:
        if not args:
            sys.exit(__doc__)
        srcs = args
        jobs = [(f'{i + 1:02d}', s, None) for i, s in enumerate(srcs)]
    for num, src, box in jobs:
        img = progressive_blur(portrait(src, box))
        dst = os.path.join(OUT, f'{num}.webp')
        img.save(dst, 'WEBP', quality=80, method=6)
        print(num, os.path.basename(src), '->', os.path.getsize(dst) // 1024, 'KB')


if __name__ == '__main__':
    main(sys.argv[1:])
