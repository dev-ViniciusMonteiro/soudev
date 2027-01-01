// Ilustrações animadas dos capítulos, em traço único. A cor vem do capítulo (currentColor) e o destaque é o coral do site.
const c = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
const k = { ...c, stroke: 'var(--coral)' }
const cheio = { fill: 'var(--coral)' }

const cenas = {
  folha: (
    <g className="cn-balanca">
      <path {...c} d="M100 142V74" />
      <path {...k} d="M100 92c-34 2-48-18-48-44 30 0 48 14 48 44Z" />
      <path {...k} d="M100 76c26 0 42-16 42-38-26 0-42 12-42 38Z" />
    </g>
  ),
  sol: (
    <>
      <g className="cn-gira">
        {Array.from({ length: 12 }, (_, i) => <path key={i} {...k} d="M100 22v14" transform={`rotate(${i * 30} 100 80)`} />)}
      </g>
      <circle cx="100" cy="80" r="30" {...cheio} />
      <path {...c} d="M20 142h160" />
    </>
  ),
  estrada: (
    <>
      <path {...c} d="M30 142 84 52M170 142 116 52" />
      <path {...k} className="cn-pista" d="M100 146V54" strokeDasharray="14 12" strokeWidth="5" />
      <path {...c} d="M146 92V46M126 24h44v22h-44Z" />
      <path {...k} d="M134 35h28" />
    </>
  ),
  casa: (
    <>
      <path {...c} d="M42 142V82l58-44 58 44v60Z" />
      <path {...c} d="M88 142v-34h24v34" />
      <rect x="60" y="92" width="18" height="18" rx="2" {...cheio} className="cn-pulsa" />
      <rect x="122" y="92" width="18" height="18" rx="2" {...cheio} className="cn-pulsa cn-d1" />
      <path {...k} className="cn-fumaca" d="M134 44c0-10 10-8 10-18s-8-8-8-16" />
    </>
  ),
  carta: (
    <>
      <path {...c} d="M50 26h100v112H50Z" />
      <path {...c} d="M66 48h68M66 64h68M66 80h44" opacity=".6" />
      <path {...k} className="cn-escreve" pathLength="1" d="M66 116c8-20 14-20 12-4s8 4 12-6 8 10 14 4 8-10 12-2 10 4 18-2" />
    </>
  ),
  estrela: (
    <>
      <path {...k} className="cn-pulsa" fill="var(--coral)" d="m100 22 12 28 30 2-23 20 7 30-26-16-26 16 7-30-23-20 30-2Z" />
      <path {...c} d="M20 142c20-22 36-22 54-4 14-24 38-24 52 0 18-18 34-18 54 4" />
    </>
  ),
  andorinha: (
    <g className="cn-voa">
      <path {...c} d="M30 62c30-14 52-4 66 20 16-26 42-40 74-34-24 6-38 20-46 40-6 14-16 20-28 20L74 132l6-28C70 92 54 70 30 62Z" />
      <circle cx="110" cy="84" r="3.5" {...cheio} />
    </g>
  ),
  cinema: (
    <>
      <path {...c} d="M30 40h140v66H30Z" />
      <path {...k} className="cn-pulsa" d="m88 56 30 17-30 17Z" fill="var(--coral)" />
      {[46, 82, 118, 154].map((x) => <g key={x}><circle {...c} cx={x} cy="126" r="8" /><path {...c} d={`M${x - 13} 148c0-16 26-16 26 0`} /></g>)}
    </>
  ),
  carnaval: (
    <>
      <path {...c} d="M50 104h92M62 104l-8 34M128 104l16 30M92 104l6 18" transform="rotate(7 100 110)" />
      {[[40, 30], [66, 52], [92, 24], [120, 46], [146, 28], [168, 58], [56, 76], [136, 72]].map(([x, y], i) => (
        <rect key={x} x={x} y={y} width="8" height="8" rx={i % 2 ? 4 : 1} fill={i % 3 ? 'var(--coral)' : 'currentColor'} className="cn-confete" style={{ animationDelay: `${i * -0.37}s` }} />
      ))}
    </>
  ),
  musica: (
    <>
      <path {...c} d="M28 84h74c26 0 44-16 56-34v92c-12-18-30-34-56-34H28ZM52 84V64M68 84V64M84 84V64" />
      <path {...c} d="M28 76v40" />
      <g className="cn-nota"><circle cx="128" cy="36" r="7" {...cheio} /><path {...k} d="M135 36V12l14 6" /></g>
      <g className="cn-nota cn-d1"><circle cx="76" cy="40" r="6" {...cheio} /><path {...k} d="M82 40V18l12 5" /></g>
    </>
  ),
  navio: (
    <>
      <g className="cn-balanca">
        <path {...c} d="M36 92h128l-18 32H54ZM62 92V70h72v22M88 70V40M110 70V40" />
        <path {...k} className="cn-fumaca" d="M99 34c0-10 12-8 12-18" />
        <circle cx="78" cy="82" r="3" {...cheio} /><circle cx="98" cy="82" r="3" {...cheio} /><circle cx="118" cy="82" r="3" {...cheio} />
      </g>
      <path {...k} className="cn-onda" d="M-20 134c14-12 26-12 40 0s26 12 40 0 26-12 40 0 26 12 40 0 26-12 40 0 26 12 40 0" />
    </>
  ),
  trem: (
    <>
      <path {...c} d="M8 142h184" />
      <g className="cn-trem">
        <path {...c} d="M30 118V58h44v60M74 84h72c14 0 20 12 20 34H30M128 84V58h14v26" />
        <rect x="42" y="70" width="20" height="18" {...cheio} />
        <path {...k} className="cn-fumaca" d="M135 50c0-12 14-10 14-22s-10-8-10-16" />
      </g>
      {[52, 96, 140].map((x) => <g key={x} className="cn-roda" style={{ transformOrigin: `${x}px 128px` }}><circle {...c} cx={x} cy="128" r="12" /><path {...k} d={`M${x} 118v20M${x - 10} 128h20`} /></g>)}
    </>
  ),
  pena: (
    <>
      <path {...k} className="cn-escreve" pathLength="1" d="M28 130c14-22 22-20 20-4s12 4 18-6 10 10 20 2 14-8 22 0 20 2 32-4" />
      <path {...c} className="cn-balanca" d="M92 114c6-46 30-80 76-94-4 44-26 78-64 84M92 114l44-60" />
    </>
  ),
  raiz: (
    <>
      <path {...c} d="M14 40h172M100 40V14" />
      {['M100 40c0 30-4 50-4 104', 'M100 54c-20 20-46 20-62 70', 'M98 78c-14 14-22 30-26 58', 'M100 54c22 20 48 20 64 70', 'M98 84c16 12 26 26 32 54'].map((d, i) => (
        <path key={d} {...k} className="cn-escreve" pathLength="1" d={d} style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
    </>
  ),
}

export default function Cena({ tipo }) {
  return (
    <svg className="fam-cena" viewBox="0 0 200 160" aria-hidden="true" focusable="false">
      {cenas[tipo]}
    </svg>
  )
}
