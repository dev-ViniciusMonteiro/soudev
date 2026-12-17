// Conteúdo dos banners gerados (jogos, apps e sistemas): título, chamada, selos e a cena da direita.
// A cena é HTML/SVG desenhado (jogos) ou a tela real do produto num monitor (apps e sistemas, campo "tela").
// Praça e Corte Neon têm banners feitos à mão (public/banners/jogos) e não estão aqui.

const em = (e, tam, x, y, extra = '') => `<span class="em" style="font-size:${tam}px;left:${x}px;top:${y}px;${extra}">${e}</span>`;

export const banners = [
  /* ---------- Jogos ---------- */
  {
    tipo: 'jogos',
    slug: 'monkepo',
    tag: 'JOGO ONLINE · RPG',
    titulo: 'MonKePo',
    chamada: ['Capture monstros e', '*dispute o ranking!*'],
    cores: ['#22c55e', '#facc15'],
    selos: [['🎯', 'Capture monstros'], ['⚔️', 'Batalhas por turno'], ['🌐', 'Online com amigos'], ['🏆', 'Ranking geral']],
    cena: `
      <div class="grama"></div>
      <div class="orbe" style="left:430px;top:250px"></div>
      ${em('🐉', 230, 520, 120, 'transform:rotate(-8deg)')}
      ${em('🦊', 170, 200, 330)}
      ${em('🐢', 150, 760, 380)}
      ${em('✨', 70, 380, 120)}${em('✨', 50, 820, 200)}`,
  },
  {
    tipo: 'jogos',
    slug: 'cidade-neon',
    tag: 'JOGO 3D · MUNDO ABERTO',
    titulo: 'Cidade Neon',
    chamada: ['Entregas, corridas e', '*fuga da polícia!*'],
    cores: ['#ec4899', '#22d3ee'],
    selos: [['🗺️', 'Mundo aberto'], ['🏁', 'Corridas'], ['🔥', 'Nitro'], ['🚓', 'Fuja da polícia']],
    cena: `
      <svg class="cidade" viewBox="0 0 1000 768" preserveAspectRatio="none">
        <defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e0b3a"/><stop offset="1" stop-color="#3b0a45"/></linearGradient></defs>
        ${[[40, 220, 110], [170, 140, 90], [280, 260, 120], [420, 120, 100], [540, 200, 130], [690, 160, 95], [800, 240, 120], [930, 180, 80]]
          .map(([x, h, w], i) => `<rect x="${x}" y="${560 - h - 200}" width="${w}" height="${h + 200}" fill="#120a24" stroke="${i % 2 ? '#22d3ee' : '#ec4899'}" stroke-width="3"/>` + Array.from({ length: 8 }, (_, k) => `<rect x="${x + 14 + (k % 3) * 30}" y="${560 - h - 170 + Math.floor(k / 3) * 46}" width="14" height="20" fill="${(k + i) % 3 ? '#fde047' : '#22d3ee'}" opacity="0.8"/>`).join(''))
          .join('')}
        <polygon points="0,768 380,560 620,560 1000,768" fill="#0b0618"/>
        <line x1="500" y1="560" x2="500" y2="768" stroke="#fde047" stroke-width="8" stroke-dasharray="30 26"/>
        <line x1="380" y1="560" x2="0" y2="768" stroke="#ec4899" stroke-width="6"/><line x1="620" y1="560" x2="1000" y2="768" stroke="#22d3ee" stroke-width="6"/>
      </svg>
      ${em('🏎️', 220, 390, 470, 'transform:scaleX(-1)')}
      ${em('🚓', 120, 120, 560)}
      <div class="luz" style="left:150px;top:520px;background:#ef4444"></div><div class="luz" style="left:230px;top:520px;background:#3b82f6"></div>`,
  },
  {
    tipo: 'jogos',
    slug: 'pesca-no-gelo',
    tag: 'JOGO CASUAL',
    titulo: 'Pesca no Gelo',
    chamada: ['Fisgue peixes', '*pelo buraco no gelo!*'],
    cores: ['#38bdf8', '#a5f3fc'],
    selos: [['🎣', 'Desça a linha'], ['🐟', '60 peixes'], ['🦈', 'Fuja dos tubarões'], ['🏆', 'Garoupa gigante']],
    cena: `
      <div class="gelo"></div>
      <div class="buraco"></div>
      <div class="linha" style="left:500px;top:40px;height:420px"></div>
      ${em('🎣', 170, 470, 10)}
      ${em('🐟', 120, 300, 520)}${em('🐠', 100, 640, 600)}${em('🦈', 150, 700, 430)}${em('🐡', 90, 180, 640)}
      ${em('❄️', 60, 120, 120)}${em('❄️', 44, 860, 90)}${em('🐧', 130, 800, 220)}`,
  },
  {
    tipo: 'jogos',
    slug: 'escritorio-ia',
    tag: 'SIMULAÇÃO COM IA',
    titulo: 'Escritório IA',
    chamada: ['Contrate agentes de IA', '*e dê as tarefas!*'],
    cores: ['#a78bfa', '#38bdf8'],
    selos: [['🤖', 'Até 6 agentes'], ['📋', 'Dê tarefas'], ['👔', 'Líder revisa'], ['✅', 'Aprove o trabalho']],
    tela: 'jogo-escritorio-ia',
    recorte: { esquerda: 0, topo: 60, largura: 1090, altura: 840 },
  },
  {
    tipo: 'jogos',
    slug: 'vinte-e-um',
    tag: 'JOGO ONLINE · CARTAS',
    titulo: '21 contra a Banca',
    chamada: ['Some 21 e', '*vença a banca!*'],
    cores: ['#22c55e', '#facc15'],
    selos: [['🃏', 'Blackjack 3D'], ['👥', 'Até 3 jogadores'], ['🌐', 'Local ou online'], ['🪙', 'Fichas e apostas']],
    cena: `
      <div class="mesa"></div>
      <div class="carta" style="left:330px;top:150px;transform:rotate(-14deg)"><b>A</b><i>♠</i></div>
      <div class="carta vermelha" style="left:520px;top:130px;transform:rotate(10deg)"><b>K</b><i>♥</i></div>
      <div class="ficha" style="left:180px;top:520px;background:#dc2626"></div><div class="ficha" style="left:230px;top:500px;background:#2563eb"></div><div class="ficha" style="left:780px;top:540px;background:#16a34a"></div>
      <div class="numero">21</div>`,
  },
  {
    tipo: 'jogos',
    slug: 'corta-fruta',
    tag: 'JOGO DE CÂMERA',
    titulo: 'Corta Fruta',
    chamada: ['Corte as frutas', '*com as suas mãos!*'],
    cores: ['#f97316', '#84cc16'],
    selos: [['📷', 'Jogue pela câmera'], ['🖐️', 'Use as mãos'], ['🍉', 'Corte as frutas'], ['💣', 'Fuja das bombas']],
    cena: `
      <div class="corte" style="left:150px;top:400px;width:760px;transform:rotate(-24deg)"></div>
      ${em('🍉', 230, 300, 170, 'transform:rotate(-15deg)')}${em('🍍', 160, 660, 80)}${em('🍓', 130, 140, 470)}${em('🍊', 150, 720, 430)}${em('🥝', 110, 540, 520)}${em('💣', 110, 870, 250)}
      <div class="respingo" style="left:420px;top:320px;background:#ef4444"></div><div class="respingo" style="left:610px;top:270px;background:#f59e0b;width:60px;height:60px"></div>`,
  },
  {
    tipo: 'jogos',
    slug: 'pedra-papel-tesoura',
    tag: 'JOGO DE CÂMERA · IA',
    titulo: 'Pedra, Papel e Tesoura',
    chamada: ['Mostre a mão', '*e vença a máquina!*'],
    cores: ['#facc15', '#ec4899'],
    selos: [['📷', 'Jogue pela câmera'], ['✊', 'Mostre a mão'], ['🧠', 'A IA aprende'], ['🏆', 'Melhor de 5']],
    cena: `
      ${em('✊', 210, 140, 230, 'transform:rotate(-12deg)')}${em('✋', 210, 430, 110)}${em('✌️', 210, 690, 250, 'transform:rotate(12deg)')}
      <div class="vs">VS</div>
      ${em('🤖', 170, 420, 470)}`,
  },
  {
    tipo: 'jogos',
    slug: 'muro-de-poses',
    tag: 'JOGO DE CÂMERA',
    titulo: 'Muro de Poses',
    chamada: ['Faça a pose', '*antes do muro chegar!*'],
    cores: ['#22d3ee', '#a855f7'],
    selos: [['📷', 'Jogue pela câmera'], ['🕺', 'Imite a pose'], ['🧱', 'Passe pelo muro'], ['🎉', 'Diversão em grupo']],
    cena: `
      <svg class="muro" viewBox="0 0 700 640">
        <defs><mask id="buraco"><rect width="700" height="640" fill="white"/>
          <g fill="black"><circle cx="350" cy="140" r="52"/><path d="M300 200 h100 l120 -110 l40 40 l-120 130 v140 l60 180 h-60 l-40 -150 h-0 l-40 150 h-60 l60 -180 v-140 l-120 -130 l40 -40 z"/></g></mask></defs>
        <rect width="700" height="640" rx="24" fill="#1e1b4b" mask="url(#buraco)" stroke="#22d3ee" stroke-width="6"/>
        ${Array.from({ length: 6 }, (_, i) => `<line x1="0" y1="${(i + 1) * 92}" x2="700" y2="${(i + 1) * 92}" stroke="#312e81" stroke-width="4" mask="url(#buraco)"/>`).join('')}
      </svg>`,
  },
  {
    tipo: 'jogos',
    slug: 'boca-gulosa',
    tag: 'JOGO DE CÂMERA',
    titulo: 'Boca Gulosa',
    chamada: ['Abra a boca', '*e coma tudo!*'],
    cores: ['#f43f5e', '#facc15'],
    selos: [['📷', 'Jogue pela câmera'], ['😮', 'Abra a boca'], ['🍔', 'Coma o que cai'], ['🌶️', 'Fuja da pimenta']],
    cena: `
      ${em('😮', 330, 330, 330)}
      ${em('🍔', 120, 260, 60)}${em('🍩', 110, 520, 20)}${em('🍕', 120, 720, 110)}${em('🍦', 100, 140, 250)}${em('🌶️', 110, 820, 330)}
      <div class="proibido" style="left:810px;top:320px"></div>`,
  },
  {
    tipo: 'jogos',
    slug: 'fuga-no-morro',
    tag: 'JOGO DE CÂMERA · CORRIDA',
    titulo: 'Fuga no Morro',
    chamada: ['Corra pela favela', '*com o seu corpo!*'],
    cores: ['#f59e0b', '#ef4444'],
    selos: [['📷', 'Jogue pela câmera'], ['🦘', 'Pule e abaixe'], ['↔️', 'Troque de pista'], ['🚓', 'Fuja da viatura']],
    cena: `
      <svg class="morro" viewBox="0 0 1000 768" preserveAspectRatio="none">
        ${[[0, 300, '#f97316'], [130, 250, '#22c55e'], [250, 330, '#eab308'], [380, 220, '#3b82f6'], [520, 300, '#ef4444'], [660, 240, '#a855f7'], [790, 320, '#14b8a6'], [900, 260, '#f97316'],
          [60, 420, '#3b82f6'], [200, 400, '#ef4444'], [340, 440, '#a855f7'], [480, 410, '#22c55e'], [620, 430, '#eab308'], [760, 400, '#f97316'], [880, 440, '#ef4444']]
          .map(([x, y, c]) => `<rect x="${x}" y="${y}" width="120" height="110" fill="${c}" opacity="0.85"/><rect x="${x + 20}" y="${y + 30}" width="28" height="28" fill="#0b0618"/><rect x="${x + 70}" y="${y + 30}" width="28" height="28" fill="#fde047" opacity="0.7"/>`)
          .join('')}
        <polygon points="0,768 420,560 580,560 1000,768" fill="#3f2a1d"/>
      </svg>
      ${em('🏃', 230, 400, 370, 'transform:scaleX(-1)')}
      ${em('🚓', 130, 760, 560)}
      <div class="luz" style="left:780px;top:520px;background:#ef4444"></div><div class="luz" style="left:860px;top:520px;background:#3b82f6"></div>`,
  },
  {
    tipo: 'jogos',
    slug: 'nocaute',
    tag: 'JOGO DE CÂMERA · LUTA',
    titulo: 'Nocaute',
    chamada: ['Lute boxe', '*com o seu corpo!*'],
    cores: ['#ef4444', '#facc15'],
    selos: [['📷', 'Jogue pela câmera'], ['🥊', 'Socos de verdade'], ['🛡️', 'Guarda e esquiva'], ['👥', 'Contra um amigo']],
    cena: `
      <div class="impacto"></div>
      ${em('🥊', 280, 200, 230, 'transform:rotate(-20deg)')}${em('🥊', 280, 560, 200, 'transform:scaleX(-1) rotate(-20deg)')}
      <div class="ko">K.O.!</div>`,
  },
  {
    tipo: 'jogos',
    slug: 'cubo-no-ritmo',
    tag: 'JOGO DE RITMO',
    titulo: 'Cubo no Ritmo',
    chamada: ['Pule no ritmo', '*da música!*'],
    cores: ['#22d3ee', '#84cc16'],
    selos: [['🎵', 'No ritmo da música'], ['🟦', '8 modos de jogo'], ['🛠️', 'Editor de fases'], ['⭐', 'Fases da comunidade']],
    cena: `
      <svg class="cubo" viewBox="0 0 1000 768">
        <rect x="0" y="560" width="1000" height="208" fill="#0b2530" stroke="#22d3ee" stroke-width="5"/>
        ${[220, 520, 760].map((x) => `<polygon points="${x},560 ${x + 50},470 ${x + 100},560" fill="#0f172a" stroke="#84cc16" stroke-width="6"/>`).join('')}
        <rect x="620" y="380" width="160" height="40" fill="#0f172a" stroke="#22d3ee" stroke-width="5"/>
        <g transform="translate(400 300) rotate(25)"><rect x="-70" y="-70" width="140" height="140" rx="10" fill="#22d3ee" stroke="#ecfeff" stroke-width="6"/><rect x="-30" y="-30" width="60" height="60" fill="#0e7490"/></g>
        <path d="M120 470 Q 260 230 340 280" stroke="#22d3ee" stroke-width="6" fill="none" stroke-dasharray="14 14" opacity="0.7"/>
      </svg>
      ${em('🎵', 90, 760, 120)}${em('🎶', 80, 120, 140)}`,
  },
  {
    tipo: 'jogos',
    slug: 'pipa-no-fio',
    tag: 'JOGO DE UM TOQUE',
    titulo: 'Pipa no Fio',
    chamada: ['Segure para subir', '*e passe entre os fios!*'],
    cores: ['#ff9f4a', '#4cc9f0'],
    selos: [['🪁', 'Um toque só'], ['📅', 'Desafio do dia'], ['🔗', 'Link para o amigo'], ['📱', 'Feito para o celular']],
    cena: `
      <svg class="cidade" viewBox="0 0 1000 768">
        <defs>
          <linearGradient id="ceu-pipa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2160"/><stop offset=".45" stop-color="#7a3a8c"/><stop offset=".8" stop-color="#e8613c"/><stop offset="1" stop-color="#ffc46b"/></linearGradient>
          <radialGradient id="sol-pipa"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#ff9f4a"/><stop offset="1" stop-color="#ff9f4a" stop-opacity="0"/></radialGradient>
        </defs>
        <rect width="1000" height="768" fill="url(#ceu-pipa)"/>
        <circle cx="720" cy="560" r="260" fill="url(#sol-pipa)"/>
        ${Array.from({ length: 30 }, (_, i) => `<rect x="${i * 34}" y="${560 - ((i * 37) % 60) - Math.round(Math.sin(i * 0.4) * 24)}" width="35" height="260" fill="#6a2c5e"/>`).join('')}
        ${Array.from({ length: 18 }, (_, i) => `<rect x="${i * 58}" y="${640 - ((i * 53) % 70)}" width="56" height="200" fill="#3a1c3f"/>`).join('')}
        <path d="M-10 18 Q 250 70 500 18 T 1010 18" stroke="#1b1124" stroke-width="5" fill="none"/>
        <path d="M-10 32 Q 250 84 500 32 T 1010 32" stroke="#1b1124" stroke-width="5" fill="none"/>
        <rect x="292" y="470" width="24" height="300" fill="#8f8696"/><rect x="250" y="462" width="108" height="16" fill="#7a4b2a"/>
        <path d="M262 0 V 250 Q 304 300 346 250 V 0" stroke="#120c18" stroke-width="6" fill="none"/>
        <path d="M272 0 V 238 Q 304 276 336 238 V 0" stroke="#2c2036" stroke-width="5" fill="none"/>
        <rect x="700" y="420" width="130" height="70" rx="12" fill="#2563c9"/><rect x="712" y="406" width="106" height="18" rx="8" fill="#1d4fa3"/>
        <rect x="690" y="490" width="150" height="300" fill="#b4532a"/><rect x="684" y="490" width="162" height="10" fill="#8f8a96"/>
        <path d="M480 330 Q 420 520 140 790" stroke="#fff8eb" stroke-width="2" fill="none" opacity=".7"/>
        <path d="M480 380 q -40 30 -70 20 t -70 30 t -70 10 t -60 40" stroke="#f3e9dc" stroke-width="3" fill="none"/>
        ${[[410, 400, '#ff4d6d'], [340, 430, '#4cc9f0'], [270, 440, '#ffd23f'], [210, 480, '#06d6a0']].map(([x, y, c]) => `<path d="M${x} ${y} l -12 -10 v 20 z M${x} ${y} l 12 -10 v 20 z" fill="${c}"/>`).join('')}
        <g transform="translate(480 300) rotate(-12)">
          <path d="M0 -80 L -60 -16 L 0 0 Z" fill="#f94144"/><path d="M0 -80 L 60 -16 L 0 0 Z" fill="#fdf0d5"/>
          <path d="M-60 -16 L 0 80 L 0 0 Z" fill="#fdf0d5"/><path d="M60 -16 L 0 80 L 0 0 Z" fill="#f94144"/>
          <path d="M0 -80 L 60 -16 L 0 80 L -60 -16 Z" fill="none" stroke="#4a1e2c" stroke-width="4"/>
          <path d="M0 -80 V 80 M -60 -16 Q 0 -50 60 -16" stroke="#8a5a3c" stroke-width="4" fill="none"/>
        </g>
      </svg>`,
  },

  { tipo: 'jogos', slug: 'last-aula', tag: 'JOGO DE PLATAFORMA 2D', titulo: 'The Last Aula', chamada: ['Um dragão atrás', '*dos cristais mágicos!*'], cores: ['#f59e0b', '#a855f7'], selos: [['🐉', 'Pule e ataque'], ['💎', '3 cristais por fase'], ['🤖', 'Robôs e espinhos'], ['❤️', 'Uma vida só']], tela: 'jogo-last-aula', endereco: '/jogar/last-aula/index.html?fase=Tutorial' },

  { tipo: 'jogos', slug: 'escape-the-police', tag: 'JOGO DE TIRO 3D · FPS', titulo: 'Escape The Police', chamada: ['Fuja da polícia', '*e sobreviva às 3 ondas!*'], cores: ['#3b82f6', '#ef4444'], selos: [['🚓', '3 ondas de policiais'], ['🧱', 'Prédios como cobertura'], ['💣', 'Pistola e granadas'], ['⚡', '60 fps no navegador']], tela: 'jogo-escape-the-police', endereco: '/jogar/escape-the-police/index.html?vitrine=1' },
  { tipo: 'jogos', slug: 'roca-feliz', tag: 'JOGO DE FAZENDA', titulo: 'Roça Feliz', chamada: ['Plante, colha e', '*visite os vizinhos!*'], cores: ['#22c55e', '#facc15'], selos: [['🌱', '12 sementes'], ['🐛', 'Seca, mato e bichos'], ['🏘️', 'Vizinhos para ajudar'], ['⏳', 'Cresce com o jogo fechado']], tela: 'jogo-roca-feliz', endereco: '/jogar/roca-feliz/index.html?vitrine=1' },

  /* ---------- Apps ---------- */
  { tipo: 'apps', slug: 'treino', tag: 'APP GRÁTIS', titulo: 'Treino', chamada: ['Seu diário de academia', '*com progressão automática*'], cores: ['#4ade80', '#22d3ee'], selos: [['🏋️', 'Rotinas e planos'], ['⏱️', 'Descanso com alarme'], ['📈', 'Progressão automática'], ['📴', 'Funciona offline']], tela: 'app-treino' },
  { tipo: 'apps', slug: 'editor-de-video', tag: 'APP GRÁTIS', titulo: 'Editor de Vídeo', chamada: ['Edite vídeos', '*direto no navegador*'], cores: ['#f43f5e', '#a78bfa'], selos: [['🎬', 'Várias trilhas'], ['✂️', 'Cortes e textos'], ['🎭', 'Máscaras e keyframes'], ['💾', 'Exporta em MP4']], tela: 'app-editor-de-video' },
  { tipo: 'apps', slug: 'globo', tag: 'APP AO VIVO', titulo: 'Globo ao Vivo', chamada: ['O planeta em', '*tempo real*'], cores: ['#38bdf8', '#22c55e'], selos: [['✈️', 'Voos ao vivo'], ['🛰️', 'Satélites'], ['🌋', 'Terremotos e incêndios'], ['🌧️', 'Radar de chuva']], tela: 'app-globo' },
  { tipo: 'apps', slug: 'documentador', tag: 'APP COM IA', titulo: 'Documentador', chamada: ['Suas anotações viram', '*documentação pronta*'], cores: ['#a78bfa', '#f472b6'], selos: [['📝', 'Cole as anotações'], ['🤖', 'Agentes de IA'], ['📄', 'GMUD e técnica'], ['🎯', 'No seu padrão']], tela: 'app-documentador' },
  { tipo: 'apps', slug: 'imoveis', tag: 'APP GRÁTIS', titulo: 'Radar de Imóveis', chamada: ['Imóveis perto de você', '*com dados públicos*'], cores: ['#f59e0b', '#22c55e'], selos: [['📍', 'Pela localização'], ['🏠', 'Ficha do imóvel'], ['📊', 'Dados públicos'], ['🔎', 'Ache o proprietário']], tela: 'app-imoveis' },
  { tipo: 'apps', slug: 'ppfd', tag: 'APP GRÁTIS', titulo: 'Medidor PPFD', chamada: ['Meça a luz do cultivo', '*pelo celular*'], cores: ['#a3e635', '#f472b6'], selos: [['📷', 'Pela câmera'], ['💡', 'LED de cultivo'], ['🌱', 'PPFD e DLI'], ['🌈', 'Pelo espectro']], tela: 'app-ppfd' },
  { tipo: 'apps', slug: 'windows-98', tag: 'APP GRÁTIS · NOSTALGIA', titulo: 'Windows 98', chamada: ['O Windows 98 de volta', '*no navegador*'], cores: ['#22d3ee', '#facc15'], selos: [['💣', 'Campo Minado'], ['🎨', 'Paint'], ['🖥️', 'MS-DOS'], ['🪟', 'Janelas de verdade']], tela: 'app-windows-98', endereco: '/apps/windows-98/app?demo=1' },
  { tipo: 'apps', slug: 'catalogo', tag: 'APP GRÁTIS · LOJISTA', titulo: 'Catálogo digital', chamada: ['Sua vitrine no link', '*pedido pelo WhatsApp*'], cores: ['#ff5a36', '#25d366'], selos: [['🛍️', 'Até 20 produtos'], ['🧩', 'Arraste e solte'], ['💬', 'Pedido no WhatsApp'], ['📱', 'Link e QR Code']], tela: 'app-catalogo', endereco: '/catalogo' },
  { tipo: 'apps', slug: 'obra-organizada', tag: 'APP · DEMONSTRAÇÃO', titulo: 'Obra Organizada', chamada: ['Sua obra no controle', '*do orçamento à entrega*'], cores: ['#f97316', '#facc15'], selos: [['💸', 'Gastos'], ['📊', 'Previsto x real'], ['🧱', 'Cronograma'], ['📸', 'Fotos']], tela: 'app-obra-organizada', endereco: '/apps/obra-organizada/app' },
  { tipo: 'apps', slug: 'meu-carro', tag: 'APP · DEMONSTRAÇÃO', titulo: 'Meu Carro', chamada: ['Manutenção em dia', '*e custo por km*'], cores: ['#3b82f6', '#22d3ee'], selos: [['🛢️', 'Troca de óleo'], ['🔔', 'Lembretes'], ['⛽', 'Consumo'], ['💰', 'Custo por km']], tela: 'app-meu-carro', endereco: '/apps/meu-carro/app' },
  { tipo: 'apps', slug: 'garantia-facil', tag: 'APP · DEMONSTRAÇÃO', titulo: 'Garantia Fácil', chamada: ['Fotografe a nota', '*e não perca a garantia*'], cores: ['#a78bfa', '#f472b6'], selos: [['📷', 'Pela nota fiscal'], ['⏰', 'Alerta de prazo'], ['🧾', 'Nota guardada'], ['🛟', 'Como acionar']], tela: 'app-garantia-facil', endereco: '/apps/garantia-facil/app' },
  { tipo: 'apps', slug: 'gestao-de-aluguel', tag: 'APP · DEMONSTRAÇÃO', titulo: 'Gestão de Aluguel', chamada: ['Aluguel em dia', '*sem planilha*'], cores: ['#14b8a6', '#facc15'], selos: [['📅', 'Vencimentos'], ['💬', 'Cobrança'], ['📈', 'Reajuste'], ['🛠️', 'Problemas']], tela: 'app-gestao-de-aluguel', endereco: '/apps/gestao-de-aluguel/app' },
  { tipo: 'apps', slug: 'achei-perdi', tag: 'APP · DEMONSTRAÇÃO', titulo: 'Achei / Perdi', chamada: ['Achados e perdidos', '*da sua cidade*'], cores: ['#10b981', '#38bdf8'], selos: [['🗺️', 'Por bairro'], ['🔑', 'Prova de dono'], ['🔒', 'Contato protegido'], ['🏫', 'Parceiros']], tela: 'app-achei-perdi', endereco: '/apps/achei-perdi/app' },
  { tipo: 'apps', slug: 'evento-facil', tag: 'APP · DEMONSTRAÇÃO', titulo: 'Evento Fácil', chamada: ['Convite, presença', '*e check-in por QR*'], cores: ['#ec4899', '#facc15'], selos: [['💌', 'Convite digital'], ['✅', 'Confirmação'], ['👥', 'Acompanhantes'], ['🎟️', 'Check-in QR']], tela: 'app-evento-facil', endereco: '/apps/evento-facil/app' },
  { tipo: 'apps', slug: 'checklist-de-limpeza', tag: 'APP GRÁTIS · LIMPEZA', titulo: 'Checklist de Limpeza', chamada: ['Faxina organizada', '*e cliente informado*'], cores: ['#22d3ee', '#a3e635'], selos: [['✅', 'Por ambiente'], ['⏱️', 'Tempo'], ['📝', 'Avisos'], ['📤', 'Relatório']], tela: 'app-checklist-de-limpeza', endereco: '/apps/checklist-de-limpeza/app' },
  { tipo: 'apps', slug: 'pet-relatorio', tag: 'APP GRÁTIS · PET SITTER', titulo: 'Pet Relatório', chamada: ['O dia do pet', '*no celular do tutor*'], cores: ['#fb923c', '#facc15'], selos: [['🍽️', 'Refeições'], ['🦮', 'Passeios'], ['💊', 'Remédios'], ['📤', 'Relatório']], tela: 'app-pet-relatorio', endereco: '/apps/pet-relatorio/app' },
  { tipo: 'apps', slug: 'aprova-foto', tag: 'APP · FOTÓGRAFOS', titulo: 'Aprova Foto', chamada: ['O cliente escolhe', '*as favoritas*'], cores: ['#a78bfa', '#f472b6'], selos: [['🖼️', 'Galeria'], ['❤️', 'Escolha'], ['💬', 'Comentários'], ['🎚️', 'Lightroom']], tela: 'app-aprova-foto', endereco: '/apps/aprova-foto/app' },
  { tipo: 'apps', slug: 'aprova-projeto', tag: 'APP · DESIGN E ARQUITETURA', titulo: 'Aprova Projeto', chamada: ['Versões aprovadas', '*sem confusão*'], cores: ['#2dd4bf', '#facc15'], selos: [['🗂️', 'Versões'], ['⇆', 'Comparar'], ['✅', 'Aprovação'], ['📜', 'Histórico']], tela: 'app-aprova-projeto', endereco: '/apps/aprova-projeto/app' },
  { tipo: 'apps', slug: 'lente-certa', tag: 'APP GRÁTIS · ÓCULOS', titulo: 'Lente Certa', chamada: ['Escolha a lente dos óculos', '*com calma, antes da ótica*'], cores: ['#38bdf8', '#ff606a'], selos: [['👓', 'Pela sua receita'], ['📏', 'Espessura real'], ['🔭', 'Multifocal simulado'], ['✨', 'Tratamentos']], tela: 'app-lente-certa', endereco: '/apps/lente-certa/app?demo=1' },
  { tipo: 'apps', slug: 'karaoke', tag: 'APP GRÁTIS · MÚSICA', titulo: 'Karaokê', chamada: ['Cole o link do YouTube', '*e cante com a letra!*'], cores: ['#8b5cf6', '#22e07a'], selos: [['🎤', 'Microfone com eco'], ['🟢', 'Letra que fica verde'], ['📺', 'Tela cheia na TV'], ['🔇', 'Com ou sem som']], tela: 'app-karaoke', endereco: '/apps/karaoke/app?v=ePjtnSPFWK8&demo=1' },
  { tipo: 'apps', slug: 'racha-conta', tag: 'APP GRÁTIS · CONTA', titulo: 'Racha Conta', chamada: ['Divida a conta do bar', '*com os 10% do seu jeito*'], cores: ['#12a150', '#f59e0b'], selos: [['👥', 'Igual, % ou por item'], ['🍽️', '10% e couvert'], ['🔀', 'Vários cenários'], ['💸', 'Quem paga quem']], tela: 'app-racha-conta', endereco: '/apps/racha-conta/app?exemplo=1' },
  { tipo: 'apps', slug: 'jornal', tag: 'APP GRÁTIS · NOTÍCIAS', titulo: 'Meu Jornal', chamada: ['Seu jornal de papel', '*no link, de graça*'], cores: ['#e8dcc0', '#c0392b'], selos: [['📰', 'Cara de jornal antigo'], ['⭐', 'Escolha a manchete'], ['↕️', 'Arraste para priorizar'], ['🔗', 'Compartilhe o link']], tela: 'app-jornal', endereco: '/j/gazeta-mw4xs20v' },
  { tipo: 'apps', slug: 'visualizador', tag: 'APP GRÁTIS · MÚSICA', titulo: 'Visualizador', chamada: ['Formas infinitas', '*dançando com o som*'], cores: ['#a855f7', '#22d3ee'], selos: [['🌀', 'Seis cenas'], ['🎵', 'Sua música'], ['🎤', 'Microfone'], ['📺', 'Tela cheia']], tela: 'app-visualizador', endereco: '/apps/visualizador/app' },

  /* ---------- Sistemas ---------- */
  { tipo: 'sistemas', slug: 'mei-na-mao', tag: 'SISTEMA GRÁTIS', titulo: 'MEI na Mão', chamada: ['Controle o seu MEI', '*falando com o celular*'], cores: ['#22c55e', '#facc15'], selos: [['🎤', 'Comandos por voz'], ['💰', 'Vendas e gastos'], ['📄', 'DAS e limite'], ['📊', 'Relatórios']], tela: 'sis-mei-na-mao' },
  { tipo: 'sistemas', slug: 'restaurante-delivery', tag: 'SISTEMA GRÁTIS', titulo: 'Restaurante e Delivery', chamada: ['Cardápio online', '*e pedidos na hora*'], cores: ['#f97316', '#facc15'], selos: [['🍔', 'Cardápio online'], ['🛵', 'Delivery'], ['🍽️', 'Mesas e comandas'], ['💳', 'Caixa e PDV']], tela: 'sis-restaurante-delivery' },
  { tipo: 'sistemas', slug: 'mercadinho-pdv', tag: 'SISTEMA GRÁTIS', titulo: 'Mercadinho e PDV', chamada: ['Venda rápido', '*e controle o estoque*'], cores: ['#22c55e', '#38bdf8'], selos: [['🛒', 'PDV rápido'], ['📦', 'Estoque'], ['💵', 'Caixa'], ['📈', 'Relatórios']], tela: 'sis-mercadinho-pdv' },
  { tipo: 'sistemas', slug: 'barbearia-salao', tag: 'SISTEMA GRÁTIS', titulo: 'Barbearia e Salão', chamada: ['Agenda cheia', '*com agendamento online*'], cores: ['#a78bfa', '#f472b6'], selos: [['📅', 'Agenda online'], ['💈', 'Por profissional'], ['💰', 'Comissões'], ['💬', 'Lembrete no WhatsApp']], tela: 'sis-barbearia-salao' },
  { tipo: 'sistemas', slug: 'assistencia-tecnica', tag: 'SISTEMA GRÁTIS', titulo: 'Assistência Técnica', chamada: ['Ordens de serviço', '*do orçamento à entrega*'], cores: ['#38bdf8', '#facc15'], selos: [['🔧', 'Ordem de serviço'], ['📝', 'Orçamento'], ['🔎', 'Cliente acompanha'], ['🧾', 'Garantia e laudo']], tela: 'sis-assistencia-tecnica' },
  { tipo: 'sistemas', slug: 'academia-studio', tag: 'SISTEMA GRÁTIS', titulo: 'Academia e Studio', chamada: ['Alunos, planos', '*e mensalidades*'], cores: ['#f472b6', '#22d3ee'], selos: [['🏋️', 'Alunos e planos'], ['💳', 'Mensalidades'], ['✅', 'Check-in'], ['📊', 'Inadimplência']], tela: 'sis-academia-studio' },
  { tipo: 'sistemas', slug: 'petshop', tag: 'SISTEMA GRÁTIS', titulo: 'Pet Shop', chamada: ['Banho, tosa', '*e vacinas em dia*'], cores: ['#f59e0b', '#22c55e'], selos: [['🐶', 'Pets e tutores'], ['🛁', 'Banho e tosa'], ['💉', 'Vacinas'], ['🛒', 'Loja e PDV']], tela: 'sis-petshop' },
  { tipo: 'sistemas', slug: 'crm-vendas', tag: 'SISTEMA GRÁTIS', titulo: 'CRM e Vendas', chamada: ['Clientes e propostas', '*no funil certo*'], cores: ['#22d3ee', '#a78bfa'], selos: [['🎯', 'Funil de vendas'], ['🤝', 'Clientes'], ['📄', 'Propostas'], ['🔔', 'Lembretes']], tela: 'sis-crm-vendas' },
];
