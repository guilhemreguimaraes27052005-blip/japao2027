// Grava no index.html o conteúdo que antes só aparecia via JavaScript
// (cartões dos 8 dias, lista de preletores e os dados estruturados JSON-LD),
// para que Google, Bing e IAs (ChatGPT, Perplexity, Gemini) leiam tudo sem rodar JS.
//
// Rode sempre que mudar assets/roteiro.js:   npm run prerender
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://inscricaojapaoexp2027.com.br/';

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/roteiro.js'), 'utf8'), ctx);
const { ROTEIRO, PRELETORES, PLACES, daysHTML, crewHTML } = ctx.window;

// datas "22/04" -> "2027-04-22"
const iso = (ddmm) => { const [d, m] = ddmm.split('/'); return `2027-${m}-${d}`; };

// perguntas: lidas da própria seção de dúvidas do index.html (uma fonte só)
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const strip = (t) => t.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const faqBlock = html.slice(html.indexOf('id="duvidas"'), html.indexOf('<!-- ============ FINAL'));
const faq = [...faqBlock.matchAll(/<h3>([\s\S]*?)<\/h3>[\s\S]*?<p>([\s\S]*?)<\/p>/g)].map(([, q, a]) => ({
  '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) }
}));

const org = {
  '@type': 'Organization', '@id': SITE + '#organizacao',
  name: 'Japão 2027 · Experiência VIP', url: SITE,
  logo: { '@type': 'ImageObject', url: SITE + 'assets/icon-512.png', width: 512, height: 512 },
  contactPoint: { '@type': 'ContactPoint', contactType: 'inscrições', telephone: '+55-11-96206-3344', url: 'https://wa.me/5511962063344', availableLanguage: ['pt-BR'] }
};

const graph = [
  { '@type': 'WebSite', '@id': SITE + '#site', url: SITE, name: 'Japão 2027 · Experiência VIP', inLanguage: 'pt-BR', publisher: { '@id': org['@id'] } },
  org,
  {
    '@type': 'WebPage', '@id': SITE + '#pagina', url: SITE, inLanguage: 'pt-BR',
    name: 'Japão 2027 · Experiência VIP | Viagem de 19/04 a 01/05/2027',
    description: 'Viagem VIP ao Japão de 19 de abril a 1º de maio de 2027, com 8 dias e 7 cidades, transporte privativo, preletores e show de Gabriela Rocha.',
    isPartOf: { '@id': SITE + '#site' }, about: { '@id': SITE + '#viagem' },
    primaryImageOfPage: { '@type': 'ImageObject', url: SITE + 'assets/og.jpg', width: 1200, height: 630 },
    dateModified: new Date().toISOString().slice(0, 10),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#statement', '.faq-list'] },
    // preletores citados na página, com o perfil do Instagram
    mentions: PRELETORES.map(([n, ig]) => ({ '@type': 'Person', name: n, ...(ig ? { sameAs: `https://www.instagram.com/${ig}/` } : {}) }))
  },
  {
    '@type': 'TouristTrip', '@id': SITE + '#viagem',
    name: 'Japão 2027 · Experiência VIP',
    description: 'Viagem pastoral, cultural e turística ao Japão, com 8 dias e 7 cidades (Tóquio, Yokohama, Nagoya, Minokamo, Kyoto, Osaka e Monte Fuji), transporte privativo, conexões ministeriais e networking empresarial.',
    url: SITE, image: SITE + 'assets/og.jpg', inLanguage: 'pt-BR',
    touristType: ['Pastores', 'Líderes', 'Empresários'],
    provider: { '@id': org['@id'] },
    subjectOf: { '@id': SITE + '#pagina' },
    itinerary: {
      '@type': 'ItemList', numberOfItems: ROTEIRO.length,
      itemListElement: ROTEIRO.map((d, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: {
          '@type': 'TouristDestination',
          name: `Dia ${i + 1} (${d.date}/2027): ${d.city}`,
          description: `${d.sub}. ${d.hl}`,
          containedInPlace: { '@type': 'Country', name: 'Japão' },
          includesAttraction: d.imgs.map((m) => ({ '@type': 'TouristAttraction', name: m.cap }))
        }
      }))
    },
    offers: [
      { '@type': 'Offer', name: '1º lote', price: 28000, priceCurrency: 'BRL', availability: 'https://schema.org/InStock', validThrough: '2026-12-22T23:59:59-03:00', url: SITE + '#inscricao', acceptedPaymentMethod: ['Pix', 'Cartão de crédito'] },
      { '@type': 'Offer', name: '2º lote', price: 33000, priceCurrency: 'BRL', availability: 'https://schema.org/InStock', validFrom: '2026-12-23T00:00:00-03:00', url: SITE + '#inscricao', acceptedPaymentMethod: ['Pix', 'Cartão de crédito'] }
    ],
    // embarque em São Paulo (GRU) e chegada de volta (horários do roteiro)
    departureTime: '2027-04-19T10:40:00-03:00', arrivalTime: '2027-05-01T17:05:00-03:00'
  },
  { '@type': 'FAQPage', '@id': SITE + '#duvidas', mainEntity: faq }
];

const jsonld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;

const put = (key, content) => {
  const re = new RegExp(`(<!--prerender:${key}-->)[\\s\\S]*?(<!--/prerender:${key}-->)`);
  if (!re.test(html)) throw new Error('marcador não encontrado: ' + key);
  html = html.replace(re, (_, a, b) => `${a}${content}${b}`);
};
put('jsonld', jsonld);
put('days', daysHTML());
put('crew', crewHTML());
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log(`ok: ${ROTEIRO.length} dias, ${PRELETORES.length} preletores, ${faq.length} perguntas, lugares: ${Object.keys(PLACES).length}`);
