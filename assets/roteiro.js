/* Roteiro VIP Japão 2027 — fonte: Roteiro_VIP_Japao_2027 (PDF do cliente).
   Editar aqui atualiza a home e a página do cronograma. */
window.ROTEIRO = [
  { stop:"Tóquio", date:"22/04", wd:"Quinta", city:"Chegada a Tóquio", sub:"Shibuya, Harajuku e Shinjuku",
    route:["haneda","tokyo"],
    imgs:[{src:"shibuya",cap:"Shibuya · Cruzamento"},{src:"harajuku",cap:"Harajuku · Takeshita Street"}],
    items:[["19/04 · 10h40","Embarque em São Paulo (GRU) com destino a Doha"],["20/04 · 06h30","Chegada a Doha, no Catar"],["21/04 · 20h35","Voo de Doha para Tóquio"],["12h55","Chegada a Tóquio, Aeroporto de Haneda"],["15h00–17h00","Traslado privativo e check-in"],["17h00–18h00","Harajuku e Omotesando"],["18h15–19h30","Shibuya e Hachiko"],["20h00–21h30","Shinjuku e jantar"]],
    hl:"Primeiro contato com a Tóquio contemporânea: moda, luzes e vida urbana.",
    note:"Voos via Doha com base na passagem atual: ela será reemitida com chegada em Haneda e os horários podem mudar. Em Tóquio, os horários dependem de imigração, bagagens e trânsito." },

  { stop:"Yokohama", date:"23/04", wd:"Sexta", city:"Tóquio & Yokohama", sub:"Passeio a partir das 10h",
    route:["tokyo","yokohama"],
    imgs:[{src:"asakusa",cap:"Asakusa · Kaminarimon"},{src:"skytree",cap:"Tokyo Skytree"},{src:"yokohama",cap:"Yokohama · Chinatown"}],
    items:[["10h00","Saída do hotel"],["10h30–11h45","Asakusa e Nakamise"],["12h00–13h00","Skytree: visita externa / Solamachi"],["13h30–15h15","Ginza e Palácio Imperial"],["16h00–17h30","Odaiba e orla da baía"],["18h30–20h30","Yokohama Chinatown: jantar e passeio"]],
    hl:"Odaiba e Chinatown ficam para o fim da tarde e a noite.",
    note:"" },

  { stop:"Show", date:"24/04", wd:"Sábado", city:"Show de Gabriela Rocha", sub:"Nagoya · evento para pastores e empresários",
    route:["tokyo","nagoya","minokamo"],
    imgs:[{src:"gabriela-show",cap:"Gabriela Rocha"}],
    items:[["06h00","Saída de Tóquio"],["10h30–12h00","Chegada estimada a Nagoya"],["Horário a definir","Show de Gabriela Rocha em Nagoya, no evento para pastores e empresários"],["Após evento","Traslado para Minokamo"],["19h00–21h00","Jantar com o prefeito e atividade cultural"],["Após jantar","Pernoite no Marriott, Minokamo"]],
    hl:"Show de Gabriela Rocha no dia 24. Horário ainda a definir.",
    note:"Experiência cultural (monge budista ou cerimônia do chá) e o formato com o jantar dependem de confirmação." },

  { stop:"Nagoya", date:"25/04", wd:"Domingo", city:"Nagoya", sub:"Compras premium e jantar Wagyu A5",
    route:["minokamo","nagoya","minokamo"],
    imgs:[{src:"nagoya-castelo",cap:"Castelo de Nagoya"},{src:"wagyu",cap:"Wagyu"}],
    items:[["09h00","Saída do Marriott em Minokamo"],["10h00–11h00","Castelo de Nagoya"],["11h30–13h30","KOMEHYO Nagoya Honten, em Osu"],["13h30–14h30","Almoço"],["14h30–16h00","Osu Shopping Street e second-hand"],["16h30–18h30","Sakae, Oasis 21 e compras"],["19h00–21h00","Jantar especial com Wagyu A5"]],
    hl:"KOMEHYO: relógios, bolsas, joias e artigos seminovos.",
    note:"Retorno ao Marriott de Minokamo após o jantar." },

  { stop:"Kyoto", date:"26/04", wd:"Segunda", city:"Kyoto", sub:"Templos, santuários e história japonesa",
    route:["minokamo","kyoto","osaka"],
    imgs:[{src:"fushimi",cap:"Fushimi Inari"},{src:"kiyomizu",cap:"Kiyomizu-dera"},{src:"kinkaku",cap:"Kinkaku-ji"}],
    items:[["07h00","Saída de Minokamo"],["09h30–11h00","Fushimi Inari Taisha"],["11h30–13h30","Kiyomizu-dera e ruas históricas"],["13h30–14h30","Almoço tradicional"],["15h00–16h15","Kinkaku-ji, Pavilhão Dourado"],["17h00–18h00","Gion"],["À noite","Traslado e pernoite em Osaka"]],
    hl:"Tradições xintoístas e budistas, arquitetura e história de Kyoto.",
    note:"Os horários dependem do acesso e das caminhadas entre os templos." },

  { stop:"Osaka", date:"27/04", wd:"Terça", city:"Osaka", sub:"Turismo, compras e lojas second-hand",
    route:["osaka"],
    imgs:[{src:"osaka-castelo",cap:"Castelo de Osaka"},{src:"shinsaibashi",cap:"Shinsaibashi"},{src:"dotonbori",cap:"Dotonbori"}],
    items:[["09h00–10h30","Castelo de Osaka"],["11h00–12h00","Shinsekai e Tsūtenkaku"],["12h00–13h00","Almoço"],["13h30–15h30","Shinsaibashi: compras e marcas"],["15h30–17h30","Amerikamura e Orange Street: vintage"],["17h30–18h30","Second-hand e compras adicionais"],["18h30–20h30","Dotonbori, Namba e jantar"]],
    hl:"Muitas lojas de roupas, tênis, acessórios, eletrônicos e usados.",
    note:"2nd STREET, RAGTAG e lojas vintage, conforme localização e horário." },

  { stop:"Fuji", date:"28/04", wd:"Quarta", city:"Monte Fuji", sub:"Kawaguchiko, Pagoda Chureito e Tóquio",
    route:["osaka","fuji","tokyo"],
    imgs:[{src:"fuji",cap:"Pagoda Chureito e Monte Fuji"},{src:"kawaguchiko",cap:"Lago Kawaguchiko"}],
    items:[["05h30","Saída de Osaka"],["10h30–11h30","Chegada estimada à região do Fuji"],["11h30–12h45","Lago Kawaguchiko"],["12h45–13h45","Almoço"],["14h00–15h30","Parque Arakurayama / Pagoda Chureito"],["15h30–19h00","Traslado para Tóquio"],["Após check-in","Passeio noturno opcional: Akihabara ou outro"]],
    hl:"O Fuji depende de visibilidade e clima; o dia tem um longo deslocamento.",
    note:"" },

  { stop:"Narita", date:"29/04", wd:"Quinta", city:"Retorno via Doha", sub:"Últimas horas em Tóquio e Aeroporto de Narita",
    route:["tokyo","narita"],
    imgs:[{src:"ueno",cap:"Ueno · Ameyoko"},{src:"narita",cap:"Aeroporto de Narita"}],
    items:[["08h00–09h00","Café da manhã e check-out"],["09h00–11h30","Passeio a decidir com os pastores"],["11h30–12h00","Almoço rápido / últimas compras"],["12h00","Saída para Narita"],["Até 14h25","Chegada prevista ao aeroporto"],["17h25","Partida de Narita com destino a Doha"],["23h20","Chegada a Doha"],["01/05 · 08h25","Voo de Doha para São Paulo"],["01/05 · 17h05","Chegada a São Paulo (GRU)"]],
    hl:"29 de abril é feriado nacional no Japão: saída com margem de segurança.",
    note:"Retorno via Doha com base na passagem atual. A visita da manhã depende do local do hotel e do trânsito." }
];

/* Preletores, na ordem dos retratos (assets/p/01.jpg ...). Segundo campo: @ do Instagram (vazio = sem link). */
window.PRELETORES = [
  ["Joel Pereira","joelpereira12"],["Pedro Daniel","prpedrodaniel"],["Lukao Carvalho","lukaocarvalho"],
  ["Renan Aguiar","prrenanaguiar"],["Adson Belo","adsonbelo"],["César Zanoni","cesarzanonioficial"],
  ["Venceslau Andrade","vences_andrade"],["Filipe Levak","filipelevak"],["Vinicius Oliveira","pastorviniciusoliveira"],
  ["Maurício Santa Fe","mauriciosantafe"],["Carlos Eduardo","prcarloseduardo"],["Jediael","jediael.rosa"],
  ["Yudi Tamashiro","yuditamashiro"],["Davi Gonçalves","davigoncalvesjp"],["Geraldo Majella","gm.majella"],
  ["Rodrigo Moraes","prrodrigomoraes"],["Lucio de Paula","luciodepaula"],["Israel Willian","israelwilian"],
  ["Jeferson de Lima",""],["Felipe Guedes","felipeguedes_ofc"],["Leandro Reis","oleandroreis"],
  ["Ricardo Brunelli","ricardobrunelli"],["Alfredo Lacerda","aalfredolacerda"],["Rennan Bellas","rennanbellas"],
  ["Daniel Luzolo","manuel_daniel_oficial"]
];

/* Coordenadas (lon, lat) para o mapa da rota */
window.PLACES = {
  haneda:{n:"Haneda",c:[139.78,35.55]}, narita:{n:"Narita",c:[140.39,35.77]}, tokyo:{n:"Tóquio",c:[139.69,35.69]}, yokohama:{n:"Yokohama",c:[139.64,35.44]},
  fuji:{n:"Fuji",c:[138.76,35.50]}, minokamo:{n:"Minokamo",c:[137.02,35.44]},
  nagoya:{n:"Nagoya",c:[136.91,35.18]}, kyoto:{n:"Kyoto",c:[135.77,35.01]}, osaka:{n:"Osaka",c:[135.50,34.69]}
};

/* Créditos das fotos (Wikimedia Commons, licenças livres) */
window.CREDITOS = [
{
"lugar": "Gabriela Rocha",
"autor": "Prefeitura de Olinda",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Festival_Alterna_Olinda_2020_-_41.jpg"
},
{
"lugar": "Shibuya",
"autor": "Celuici",
"lic": "CC BY-SA 3.0",
"page": "https://commons.wikimedia.org/wiki/File:Shibuya_Crossing,_May_2017_1.jpg"
},
{
"lugar": "Harajuku",
"autor": "Joe Mabel",
"lic": "CC BY-SA 3.0",
"page": "https://commons.wikimedia.org/wiki/File:Harajuku_-_Takeshita_Street_13_(15120530713).jpg"
},
{
"lugar": "Asakusa",
"autor": "Daderot",
"lic": "Public domain",
"page": "https://commons.wikimedia.org/wiki/File:Kaminarimon_(outer_gate),_Sensoji_Temple,_Akakusa,_Tokyo.jpg"
},
{
"lugar": "Tokyo Skytree",
"autor": "Basile Morin",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Asahi_Breweries_headquarters_building_with_the_Asahi_Flame_and_Skytree_at_blue_hour_with_full_moon,_Sumida-ku,_Tokyo,_Japan.jpg"
},
{
"lugar": "Yokohama Chinatown",
"autor": "Syced",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Yokohama_Chinatown_34.jpg"
},
{
"lugar": "Castelo de Nagoya",
"autor": "Base64",
"lic": "CC BY-SA 3.0",
"page": "https://commons.wikimedia.org/wiki/File:Nagoya_Castle(Edit2).jpg"
},
{
"lugar": "Wagyu",
"autor": "H. Alexander Talbot",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:WagyuStripSteak_(8324549421).jpg"
},
{
"lugar": "Fushimi Inari",
"autor": "Marco Almbauer",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Torii,_Fushimi_Inari-Taisha.jpg"
},
{
"lugar": "Kiyomizu-dera",
"autor": "Martin Falbisoner",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-02.jpg"
},
{
"lugar": "Kinkaku-ji",
"autor": "Jaycangel",
"lic": "CC BY-SA 3.0",
"page": "https://commons.wikimedia.org/wiki/File:Kinkaku-ji_the_Golden_Temple_in_Kyoto_overlooking_the_lake_-_high_rez.JPG"
},
{
"lugar": "Castelo de Osaka",
"autor": "Syced",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Osaka_castle_7.jpg"
},
{
"lugar": "Shinsaibashi",
"autor": "Francisco Restivo",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Shinsaibashi-suji_(4793145349).jpg"
},
{
"lugar": "Dotonbori",
"autor": "Sakai Yayoi",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Osaka_Dotonbori_yoru.jpg"
},
{
"lugar": "Pagoda Chureito",
"autor": "Dang Son",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:12-Chureito-pagoda-and-Mount-Fuji-Japan_(29677439878).jpg"
},
{
"lugar": "Lago Kawaguchiko",
"autor": "Marion & Christoph Aistleitner",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_452.JPG"
},
{
"lugar": "Ameyoko, Ueno",
"autor": "Stephen Kelly",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Nighttime_Shoppers,_Ameyoko_Shopping_District,_Ueno_(53415747937).jpg"
},
{
"lugar": "Aeroporto de Narita",
"autor": "Ermell",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Narita_Boeing_747-400-20060531-RM-050612.jpg"
},
{
"lugar": "Pagode Yasaka (abertura, editada em P&B)",
"autor": "Basile Morin",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Yasaka-dori_early_morning_with_street_lanterns_and_the_Tower_of_Yasaka_(Hokan-ji_Temple),_Kyoto,_Japan.jpg"
}
];

/* Modelos de HTML usados pelo site e por scripts/prerender.mjs (que grava o resultado no index.html,
   para buscadores e IAs lerem o conteúdo sem precisar rodar JavaScript). */
(function () {
  const pad2 = (n) => String(n).padStart(2, '0');
  const initials = (n) => n.split(/\s+/).filter((w) => w.length > 2 || /^[A-ZÁ-Ú]/.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const IGI = '<svg class="igi" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>';
  const ARROW = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg>';

  window.crewHTML = () => window.PRELETORES.map(([n, ig]) => {
    const inner = `<span class="av" aria-hidden="true">${initials(n)}</span><span><b>${n}</b><small>${ig ? '@' + ig : 'Preletor'}</small></span>`;
    return ig
      ? `<li class="has-ig"><a href="https://www.instagram.com/${ig}/" target="_blank" rel="noopener">${inner}<span class="sr-only"> (Instagram, abre em nova aba)</span>${IGI}</a></li>`
      : `<li>${inner}</li>`;
  }).join('\n');

  window.daysHTML = () => window.ROTEIRO.map((d, i) => `<a class="day" href="#cronograma" data-day="${i}" data-cursor="ver dia">
      <div class="day-img"><img src="assets/img/${d.imgs[0].src}-m.webp" srcset="assets/img/${d.imgs[0].src}-m.webp 800w, assets/img/${d.imgs[0].src}-l.webp 1600w" sizes="(max-width:980px) 80vw, 420px" alt="${d.imgs[0].cap}" loading="lazy" decoding="async" draggable="false"></div>
      <span class="day-n" aria-hidden="true">${pad2(i + 1)}</span>
      <div class="day-in">
        <span class="mono">${d.wd.slice(0, 3)} · ${d.date}</span>
        <div><h3>${d.city}</h3><p>${d.sub}</p><span class="mono go">Ver horários →</span></div>
      </div></a>`).join('\n') +
    `\n<div class="day-end"><b>Tudo <em>dia a dia.</em></b><a class="btn btn-lg" href="#cronograma" data-magnetic>Abrir cronograma
      ${ARROW}</a></div>`;
})();
