/* Pétalas de sakura em 3D (three.js) — leves: uma única malha instanciada,
   resolução limitada e pausa automática fora da tela. */
import * as THREE from 'three';

export function initPetals(canvas, { count = 60, mouse = { nx: 0, ny: 0 }, progress = () => 0 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.z = 12;
  scene.add(new THREE.AmbientLight('#ffffff', 1.4));
  const sun = new THREE.DirectionalLight('#ffe9e2', 1.6); sun.position.set(2, 4, 6); scene.add(sun);
  const rim = new THREE.DirectionalLight('#d52b1e', 0.8); rim.position.set(-4, -2, 3); scene.add(rim);

  // pétala: forma de gota com entalhe na ponta, levemente curvada
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.38, 0.12, 0.5, 0.62, 0.2, 0.98);
  s.lineTo(0, 0.86);
  s.lineTo(-0.2, 0.98);
  s.bezierCurveTo(-0.5, 0.62, -0.38, 0.12, 0, 0);
  const geo = new THREE.ShapeGeometry(s, 10);
  geo.translate(0, -0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); pos.setZ(i, x * x * 0.9 - y * 0.12); }
  geo.scale(0.36, 0.36, 0.36);
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.55, metalness: 0.05 });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  const pal = ['#f7c6d0', '#f4b0c0', '#ffe4ea', '#f9d3db', '#f4b0c0', '#d52b1e'].map((c) => new THREE.Color(c));
  scene.add(mesh);

  let W = 10, H = 10;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const P = [];
  function spawn(p, top) {
    p.x = rnd(-W / 2 - 1, W / 2 + 1);
    p.y = top ? H / 2 + rnd(0.5, 3) : rnd(-H / 2, H / 2 + 2);
    p.z = rnd(-4, 3);
    p.vy = rnd(0.45, 1.05);
    p.amp = rnd(0.3, 0.9); p.f = rnd(0.5, 1.3); p.ph = rnd(0, 6.28);
    p.rx = rnd(0, 6.28); p.ry = rnd(0, 6.28); p.rz = rnd(0, 6.28);
    p.vrx = rnd(-1.4, 1.4); p.vry = rnd(-1.8, 1.8); p.vrz = rnd(-0.8, 0.8);
    p.s = rnd(0.7, 1.35);
    p.ux = 0; p.uy = 0;
  }
  for (let i = 0; i < count; i++) {
    const p = {}; spawn(p, false); P.push(p);
    mesh.setColorAt(i, pal[i % pal.length === 5 && Math.random() < 0.6 ? 0 : i % pal.length]);
  }
  mesh.instanceColor.needsUpdate = true;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    H = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z; W = H * camera.aspect;
  }
  new ResizeObserver(resize).observe(canvas); resize();

  // posição do canvas: medida só quando a página rola ou muda de tamanho (no máximo 1x por quadro)
  let visible = true, rect = canvas.getBoundingClientRect(), dirty = false;
  const mark = () => { dirty = true; };
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '100px' }).observe(canvas);

  const dummy = new THREE.Object3D();
  let wind = 0, last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!visible || document.hidden) return;
    const t = now / 1000, pr = progress();
    // vento: posição do mouse + rajada proporcional à velocidade do movimento
    const e = mouse.energy || 0, vx = mouse.vx || 0, vy = mouse.vy || 0, sp = Math.min(mouse.speed || 0, 90);
    wind += ((mouse.nx || 0) * 1.2 + vx * 0.06 * e - wind) * 0.05;
    const speed = 1 + pr * 2.2;
    if (dirty) { rect = canvas.getBoundingClientRect(); dirty = false; }
    const r = rect;
    const mx = ((mouse.x - r.left) / r.width - 0.5) * W, my = -((mouse.y - r.top) / r.height - 0.5) * H;
    const R2 = (2.2 + e * 2.5) ** 2;
    for (let i = 0; i < count; i++) {
      const p = P[i];
      // perto do cursor, a pétala é empurrada na direção do movimento (mais rápido = mais forte)
      if (sp > 1) {
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const f = (1 - d2 / R2) * sp * 0.0016;
          p.ux += (vx * 0.05 + dx * 0.6) * f; p.uy += (-vy * 0.05 + dy * 0.6) * f;
        }
      }
      p.ux *= 0.95; p.uy *= 0.95;
      p.y -= p.vy * dt * speed - p.uy * dt * 6;
      p.x += (Math.sin(t * p.f + p.ph) * p.amp + wind) * dt + p.ux * dt * 6;
      const spin = 1 + e * 4 + Math.hypot(p.ux, p.uy) * 0.6;
      p.rx += p.vrx * dt * spin; p.ry += p.vry * dt * spin; p.rz += p.vrz * dt * spin;
      if (p.y < -H / 2 - 1 || p.y > H / 2 + 4 || p.x > W / 2 + 3 || p.x < -W / 2 - 3) spawn(p, true);
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    camera.position.x += ((mouse.nx || 0) * 0.6 - camera.position.x) * 0.04;
    camera.position.y += ((mouse.ny || 0) * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}
