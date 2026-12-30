'use client'

// Help Your Dog: triagem do cão por foto + perguntas (continuação do TCC).
// Passos: 1) sinais de alerta e dados do cão, 2) foto, 3) perguntas, 4) resultado e ficha de anamnese.
// As fotos são comprimidas aqui no navegador, vão para a IA e não são guardadas.

import { useEffect, useRef, useState } from 'react'
import { ALERTAS, GERAIS, NIVEIS, ROTULO, fichaTexto, maisUrgente, triagemFixa } from '@/lib/pet/triagem'

const API = (process.env.NEXT_PUBLIC_IDEIAS_API || '').replace(/\/$/, '')

const REGIOES = [
  ['pele', 'Pele e pelo', '🐾'],
  ['olho', 'Olho', '👁️'],
  ['ouvido', 'Ouvido', '👂'],
  ['boca', 'Boca e dentes', '🦷'],
  ['pata', 'Pata ou jeito de andar', '🦴'],
  ['ferida', 'Ferida ou caroço', '🩹'],
  ['fezes', 'Fezes', '💩'],
  ['vomito', 'Vômito', '🤢'],
  ['corpo', 'Corpo inteiro', '🐕'],
]
const DICAS = {
  pele: 'Afaste o pelo com a mão e fotografe bem de perto, com luz do dia.',
  olho: 'Segure a cabeça com carinho e fotografe o olho de frente, sem flash.',
  ouvido: 'Levante a orelha e fotografe a parte de dentro, com boa luz.',
  boca: 'Levante o lábio e mostre os dentes e a gengiva.',
  pata: 'Fotografe a pata de perto (sola e entre os dedos) ou o cão em pé, de lado.',
  ferida: 'Fotografe de perto e de um pouco mais longe, para ver o tamanho.',
  fezes: 'Fotografe de cima, com luz boa. Não precisa tocar.',
  vomito: 'Fotografe de cima, com luz boa. Não precisa tocar.',
  corpo: 'O cão inteiro, de lado e de cima, em pé.',
}
const IDADES = [['filhote', 'Filhote (até 1 ano)'], ['adulto', 'Adulto'], ['idoso', 'Idoso (7+ anos)']]
const PORTES = [['mini', 'Mini'], ['pequeno', 'Pequeno'], ['medio', 'Médio'], ['grande', 'Grande'], ['gigante', 'Gigante']]

async function comprimir(arquivo) {
  const bmp = await createImageBitmap(arquivo)
  const max = 1024
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * k)
  c.height = Math.round(bmp.height * k)
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
  let q = 0.82
  let url = c.toDataURL('image/jpeg', q)
  while (url.length > 580 * 1024 && q > 0.4) { q -= 0.1; url = c.toDataURL('image/jpeg', q) }
  return url
}

async function chamar(caminho, corpo) {
  const r = await fetch(`${API}/pet/${caminho}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) })
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(d.erro || 'Não foi possível analisar agora.')
  return d
}

function Opcoes({ nome, opcoes, valor, onChange }) {
  return (
    <div className="hyd-opcoes" role="radiogroup" aria-label={nome}>
      {opcoes.map((o) => {
        const [v, rot] = Array.isArray(o) ? o : [o, o]
        return (
          <button type="button" key={v} role="radio" aria-checked={valor === v} className={valor === v ? 'ativo' : ''} onClick={() => onChange(v)}>
            {rot}
          </button>
        )
      })}
    </div>
  )
}

function CartaoUrgencia({ nivel }) {
  const r = ROTULO[nivel]
  const icone = { vermelho: '🚨', amarelo: '⚠️', verde: '✅' }[nivel]
  return (
    <div className={`hyd-nivel hyd-${nivel}`} role="status">
      <span className="hyd-nivel-icone" aria-hidden="true">{icone}</span>
      <div>
        <strong>{r.titulo}</strong>
        <p>{r.texto}</p>
      </div>
    </div>
  )
}

export default function HelpYourDog() {
  const [passo, setPasso] = useState(1)
  const [cao, setCao] = useState({ nome: '', idade: 'adulto', porte: 'medio', raca: '' })
  const [alertas, setAlertas] = useState([])
  const [regiao, setRegiao] = useState('')
  const [obs, setObs] = useState('')
  const [fotos, setFotos] = useState([])
  const [analise, setAnalise] = useState(null)
  const [gerais, setGerais] = useState({})
  const [extras, setExtras] = useState([])
  const [fechamento, setFechamento] = useState(null)
  const [carregando, setCarregando] = useState('')
  const [falha, setFalha] = useState('')
  const [copiado, setCopiado] = useState(false)
  const topo = useRef(null)
  const primeiro = useRef(true)

  // A cada etapa, volta para o começo do app (no celular a pessoa estaria lá embaixo).
  useEffect(() => {
    if (primeiro.current) { primeiro.current = false; return }
    topo.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [passo])

  const regiaoNome = REGIOES.find(([k]) => k === regiao)?.[1] || 'Avaliação geral'
  const temAlerta = alertas.length > 0
  const fixa = triagemFixa({ alertas, gerais, cao })
  const nivelIa = maisUrgente(analise?.alertaVisual ? 'vermelho' : 'verde', analise?.urgencia || 'verde', fechamento?.urgencia || 'verde')
  const nivel = maisUrgente(fixa.nivel, nivelIa)
  const motivos = [
    ...fixa.motivos,
    ...(analise?.alertaVisual && analise.alertaMotivo ? [`Na foto: ${analise.alertaMotivo}`] : []),
    ...(fechamento?.motivo && NIVEIS.indexOf(nivelIa) >= NIVEIS.indexOf(fixa.nivel) ? [fechamento.motivo] : []),
  ]

  const alternar = (id) => setAlertas((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))

  async function escolherFotos(e) {
    setFalha('')
    const arqs = [...(e.target.files || [])].slice(0, 3 - fotos.length)
    e.target.value = ''
    try {
      const novas = await Promise.all(arqs.map(comprimir))
      setFotos((f) => [...f, ...novas].slice(0, 3))
    } catch {
      setFalha('Não consegui abrir essa imagem. Tente uma foto JPG ou PNG.')
    }
  }

  async function analisar() {
    setFalha('')
    setCarregando('Olhando a foto com atenção...')
    try {
      const d = await chamar('foto', { regiao, cao, obs, fotos })
      setAnalise(d)
      setExtras(d.perguntas.map((p) => ({ ...p, resposta: '' })))
      setPasso(3)
    } catch (err) {
      setFalha(err.message)
    } finally {
      setCarregando('')
    }
  }

  async function concluir() {
    setFalha('')
    setCarregando('Montando o resultado...')
    const respostas = [
      ...GERAIS.filter((q) => gerais[q.id]).map((q) => ({ texto: q.texto, resposta: gerais[q.id] })),
      ...extras.filter((q) => q.resposta).map((q) => ({ texto: q.texto, resposta: q.resposta })),
    ]
    try {
      const d = await chamar('resultado', {
        regiao: regiao || 'corpo',
        cao,
        achados: analise?.achados || [],
        respostas,
        alertas: alertas.map((id) => ALERTAS.find(([k]) => k === id)?.[1]),
      })
      setFechamento(d)
    } catch {
      setFechamento(null) // sem IA, o resultado sai só com as regras fixas
    } finally {
      setCarregando('')
      setPasso(4)
    }
  }

  const ficha = passo === 4 ? fichaTexto({ cao, regiaoNome, obs, analise, gerais, extras, alertas, nivel, motivos, fechamento }) : ''

  function reiniciar() {
    setPasso(1); setAlertas([]); setRegiao(''); setObs(''); setFotos([]); setAnalise(null)
    setGerais({}); setExtras([]); setFechamento(null); setFalha('')
  }

  if (!API) return <p className="hyd-aviso">O serviço de análise ainda não está configurado neste ambiente.</p>

  return (
    <div className="hyd" ref={topo}>
      <ol className="hyd-passos" aria-label="Etapas">
        {['Alerta', 'Foto', 'Perguntas', 'Resultado'].map((t, i) => (
          <li key={t} className={passo === i + 1 ? 'atual' : passo > i + 1 ? 'feito' : ''}>{t}</li>
        ))}
      </ol>

      {passo === 1 && (
        <section className="hyd-cartao">
          <h2>Primeiro: algum destes sinais?</h2>
          <p className="hyd-sub">Marque se o cão tem qualquer um agora. Esses casos não esperam a análise.</p>
          <div className="hyd-alertas">
            {ALERTAS.map(([id, texto]) => (
              <label key={id} className={alertas.includes(id) ? 'marcado' : ''}>
                <input type="checkbox" checked={alertas.includes(id)} onChange={() => alternar(id)} />
                {texto}
              </label>
            ))}
          </div>
          {temAlerta && (
            <>
              <CartaoUrgencia nivel="vermelho" />
              <p className="hyd-sub">Vá agora. Se quiser, continue enquanto se desloca para montar a ficha e mostrar ao veterinário.</p>
            </>
          )}

          <h2>Sobre o cão</h2>
          <div className="hyd-campos">
            <label>Nome (opcional)<input value={cao.nome} maxLength={40} onChange={(e) => setCao({ ...cao, nome: e.target.value })} /></label>
            <label>Raça (opcional)<input value={cao.raca} maxLength={40} placeholder="SRD, poodle..." onChange={(e) => setCao({ ...cao, raca: e.target.value })} /></label>
          </div>
          <p className="hyd-rotulo">Idade</p>
          <Opcoes nome="Idade" opcoes={IDADES} valor={cao.idade} onChange={(v) => setCao({ ...cao, idade: v })} />
          <p className="hyd-rotulo">Porte</p>
          <Opcoes nome="Porte" opcoes={PORTES} valor={cao.porte} onChange={(v) => setCao({ ...cao, porte: v })} />

          <div className="hyd-acoes">
            <button type="button" className="btn btn-primary" onClick={() => setPasso(2)}>Continuar</button>
          </div>
        </section>
      )}

      {passo === 2 && (
        <section className="hyd-cartao">
          <h2>O que você quer mostrar?</h2>
          <div className="hyd-regioes">
            {REGIOES.map(([id, nome, emoji]) => (
              <button type="button" key={id} className={regiao === id ? 'ativo' : ''} onClick={() => setRegiao(id)}>
                <span aria-hidden="true">{emoji}</span>{nome}
              </button>
            ))}
          </div>

          {regiao && (
            <>
              <p className="hyd-dica">📷 {DICAS[regiao]}</p>
              <div className="hyd-fotos">
                {fotos.map((f, i) => (
                  <figure key={i}>
                    <img src={f} alt={`Foto ${i + 1}`} />
                    <button type="button" aria-label={`Tirar a foto ${i + 1}`} onClick={() => setFotos(fotos.filter((_, j) => j !== i))}>×</button>
                  </figure>
                ))}
                {fotos.length < 3 && (
                  <label className="hyd-add">
                    <input type="file" accept="image/*" capture="environment" multiple onChange={escolherFotos} />
                    <span aria-hidden="true">＋</span>
                    {fotos.length ? 'Outra foto' : 'Tirar ou escolher foto'}
                  </label>
                )}
              </div>
              <label className="hyd-obs">
                Quer contar algo? (opcional)
                <textarea value={obs} maxLength={500} rows={3} placeholder="Ex.: começou a coçar há 3 dias, depois do banho" onChange={(e) => setObs(e.target.value)} />
              </label>
            </>
          )}

          {falha && <p className="hyd-erro">{falha}</p>}
          <div className="hyd-acoes">
            <button type="button" className="btn btn-ghost" onClick={() => setPasso(1)}>Voltar</button>
            <button type="button" className="btn btn-ghost" onClick={() => { setAnalise(null); setExtras([]); setPasso(3) }}>Seguir sem foto</button>
            <button type="button" className="btn btn-primary" disabled={!regiao || !fotos.length || !!carregando} onClick={analisar}>
              {carregando || 'Analisar foto'}
            </button>
          </div>
        </section>
      )}

      {passo === 3 && (
        <section className="hyd-cartao">
          {analise && (
            <div className="hyd-analise">
              <h2>O que a IA viu</h2>
              {!analise.caoNaFoto && <p className="hyd-erro">A IA não encontrou um cão (ou o que foi pedido) na foto. Volte e tente outra.</p>}
              {!analise.fotoBoa && analise.dicaFoto && <p className="hyd-dica">📷 {analise.dicaFoto}</p>}
              {analise.achados.length > 0 && <ul>{analise.achados.map((a) => <li key={a}>{a}</li>)}</ul>}
              {analise.possibilidades.length > 0 && (
                <p className="hyd-sub"><b>Possibilidades, só o veterinário confirma:</b> {analise.possibilidades.join(' · ')}</p>
              )}
              {analise.alertaVisual && <CartaoUrgencia nivel="vermelho" />}
            </div>
          )}

          <h2>Algumas perguntas</h2>
          {extras.map((q, i) => (
            <div className="hyd-pergunta" key={q.id}>
              <p>{q.texto}</p>
              <Opcoes nome={q.texto} opcoes={['Sim', 'Não', 'Não sei']} valor={q.resposta} onChange={(v) => setExtras(extras.map((x, j) => (j === i ? { ...x, resposta: v } : x)))} />
            </div>
          ))}
          {GERAIS.map((q) => (
            <div className="hyd-pergunta" key={q.id}>
              <p>{q.texto}</p>
              <Opcoes nome={q.texto} opcoes={q.opcoes} valor={gerais[q.id]} onChange={(v) => setGerais({ ...gerais, [q.id]: v })} />
            </div>
          ))}

          {falha && <p className="hyd-erro">{falha}</p>}
          <div className="hyd-acoes">
            <button type="button" className="btn btn-ghost" onClick={() => setPasso(2)}>Voltar</button>
            <button type="button" className="btn btn-primary" disabled={!!carregando} onClick={concluir}>{carregando || 'Ver resultado'}</button>
          </div>
        </section>
      )}

      {passo === 4 && (
        <section className="hyd-cartao">
          <CartaoUrgencia nivel={nivel} />
          {motivos.length > 0 && (
            <>
              <h3>Por quê</h3>
              <ul>{motivos.map((m) => <li key={m}>{m}</li>)}</ul>
            </>
          )}
          {!fechamento && <p className="hyd-sub">A IA não respondeu agora; este resultado usa só as regras fixas de alerta.</p>}
          {fechamento?.observar?.length > 0 && (
            <>
              <h3>Se aparecer algum destes, vá ao veterinário hoje</h3>
              <ul>{fechamento.observar.map((m) => <li key={m}>{m}</li>)}</ul>
            </>
          )}
          <h3>Enquanto isso</h3>
          <ul>
            {(fechamento?.cuidados || []).map((m) => <li key={m}>{m}</li>)}
            <li><b>Não dê remédio de gente</b> (paracetamol, ibuprofeno, dipirona e outros podem intoxicar cães).</li>
            <li>Deixe água fresca à vontade e anote o que mudar, com horário.</li>
          </ul>

          <h3>Ficha para o veterinário</h3>
          <pre className="hyd-ficha">{ficha}</pre>
          <div className="hyd-acoes">
            <button type="button" className="btn btn-ghost" onClick={async () => { await navigator.clipboard.writeText(ficha); setCopiado(true); setTimeout(() => setCopiado(false), 2000) }}>
              {copiado ? 'Copiada!' : 'Copiar ficha'}
            </button>
            <a className="btn btn-ghost" href={`https://wa.me/?text=${encodeURIComponent(ficha)}`} target="_blank" rel="noopener noreferrer">Mandar no WhatsApp</a>
            <button type="button" className="btn btn-ghost" onClick={() => window.print()}>Imprimir</button>
            <button type="button" className="btn btn-primary" onClick={reiniciar}>Nova triagem</button>
          </div>
        </section>
      )}
    </div>
  )
}
