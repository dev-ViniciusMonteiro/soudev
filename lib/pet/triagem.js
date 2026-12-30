// Help Your Dog: regras FIXAS de triagem (não dependem da IA).
// A urgência final é sempre a MAIS alta entre estas regras e a sugestão da IA: a IA pode subir, nunca baixar.

export const NIVEIS = ['verde', 'amarelo', 'vermelho']
export const maisUrgente = (...n) => NIVEIS[Math.max(...n.map((x) => Math.max(0, NIVEIS.indexOf(x))))]

export const ROTULO = {
  vermelho: { titulo: 'Veterinário hoje', texto: 'Procure um veterinário ou um pronto-atendimento veterinário agora.' },
  amarelo: { titulo: 'Marcar consulta', texto: 'Leve ao veterinário nos próximos dias. Se piorar, vá antes.' },
  verde: { titulo: 'Observar em casa', texto: 'Por enquanto dá para observar. Se algo mudar, leve ao veterinário.' },
}

// Sinais de alerta: qualquer um manda direto para "vermelho".
export const ALERTAS = [
  ['respira', 'Dificuldade para respirar, ou língua/gengiva roxa ou azulada'],
  ['convulsao', 'Convulsão, desmaio ou não responde direito'],
  ['barriga', 'Barriga inchada e dura, ou tenta vomitar e não sai nada'],
  ['sangue', 'Sangramento que não para, ferida funda, atropelamento ou queda'],
  ['veneno', 'Comeu veneno, chocolate, uva, xilitol, remédio de gente ou produto de limpeza'],
  ['andar', 'De repente não consegue ficar em pé ou andar'],
  ['gengiva', 'Gengiva muito branca, pálida ou amarelada'],
  ['xixi', 'Faz força e não sai xixi, ou está há mais de 24 h sem urinar'],
  ['sangue_fezes', 'Vômito ou fezes com muito sangue'],
  ['olho', 'Olho saltado, machucado no olho ou de repente não enxerga'],
  ['calor', 'Ofegante demais, babando muito ou mole depois de sol/calor forte'],
]

// Perguntas gerais da anamnese (as mesmas para todos), como no TCC.
export const GERAIS = [
  { id: 'come', texto: 'Está comendo normalmente?', opcoes: ['Sim', 'Menos que o normal', 'Não come há mais de 1 dia'] },
  { id: 'agua', texto: 'E a água?', opcoes: ['Normal', 'Bebendo muito mais', 'Quase não bebe'] },
  { id: 'energia', texto: 'Como está a disposição?', opcoes: ['Normal', 'Mais quieto', 'Muito fraco, só deitado'] },
  { id: 'vomito', texto: 'Vomitou ou teve diarreia nas últimas 24 h?', opcoes: ['Não', 'Uma vez', 'Várias vezes'] },
  { id: 'dor', texto: 'Parece sentir dor (chora ao tocar, manca, se encolhe)?', opcoes: ['Não', 'Um pouco', 'Muita dor'] },
  { id: 'tempo', texto: 'Há quanto tempo você notou o problema?', opcoes: ['Hoje', '2 a 6 dias', '1 semana ou mais'] },
]

// Devolve { nivel, motivos[] } só com base nas regras fixas.
export function triagemFixa({ alertas = [], gerais = {}, cao = {} }) {
  const motivos = []
  let nivel = 'verde'
  const sobe = (n, m) => { nivel = maisUrgente(nivel, n); motivos.push(m) }

  for (const id of alertas) {
    const a = ALERTAS.find(([k]) => k === id)
    if (a) sobe('vermelho', `Sinal de alerta: ${a[1].toLowerCase()}.`)
  }
  const g = (id) => gerais[id]
  const fraco = g('energia') === 'Muito fraco, só deitado'
  const vomitaMuito = g('vomito') === 'Várias vezes'
  const vomita = vomitaMuito || g('vomito') === 'Uma vez'
  const naoBebe = g('agua') === 'Quase não bebe'
  const naoCome = g('come') === 'Não come há mais de 1 dia'

  if (fraco) sobe('vermelho', 'Está muito fraco, só deitado.')
  if (g('dor') === 'Muita dor') sobe('vermelho', 'Parece sentir muita dor.')
  if (vomitaMuito && (naoBebe || cao.idade === 'filhote' || cao.idade === 'idoso')) {
    sobe('vermelho', `Vômito ou diarreia repetidos ${naoBebe ? 'e quase não bebe água' : `em cão ${cao.idade}`}: risco de desidratação.`)
  } else if (vomitaMuito) sobe('amarelo', 'Vômito ou diarreia várias vezes.')
  if (cao.idade === 'filhote' && vomita) sobe('vermelho', 'Filhote com vômito ou diarreia: filhotes desidratam rápido.')
  if (naoCome && (fraco || naoBebe)) sobe('vermelho', 'Sem comer há mais de 1 dia e sem forças ou sem beber.')
  else if (naoCome) sobe('amarelo', 'Não come há mais de 1 dia.')
  if (naoBebe) sobe('amarelo', 'Quase não bebe água.')
  if (g('agua') === 'Bebendo muito mais') sobe('amarelo', 'Bebendo muito mais água que o normal.')
  if (g('energia') === 'Mais quieto') sobe('amarelo', 'Está mais quieto que o normal.')
  if (g('dor') === 'Um pouco') sobe('amarelo', 'Parece sentir alguma dor.')
  if (g('tempo') === '1 semana ou mais') sobe('amarelo', 'O problema já dura 1 semana ou mais.')
  return { nivel, motivos }
}

// Texto da ficha de anamnese para levar ou mandar ao veterinário.
export function fichaTexto({ cao, regiaoNome, obs, analise, gerais, extras, alertas, nivel, motivos, fechamento }) {
  const linhas = []
  const data = new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
  linhas.push(`FICHA DE PRÉ-ATENDIMENTO (Help Your Dog) — ${data}`)
  linhas.push(`Cão: ${cao.nome || 'sem nome informado'} · ${cao.idade} · porte ${{ mini: 'mini', pequeno: 'pequeno', medio: 'médio', grande: 'grande', gigante: 'gigante' }[cao.porte] || cao.porte}${cao.raca ? ` · ${cao.raca}` : ''}`)
  linhas.push(`Queixa: ${regiaoNome}${obs ? ` — "${obs}"` : ''}`)
  if (alertas.length) linhas.push(`Sinais de alerta: ${alertas.map((id) => ALERTAS.find(([k]) => k === id)?.[1]).join('; ')}`)
  linhas.push('', 'Anamnese:')
  for (const q of GERAIS) if (gerais[q.id]) linhas.push(`- ${q.texto} ${gerais[q.id]}`)
  for (const q of extras) if (q.resposta) linhas.push(`- ${q.texto} ${q.resposta}`)
  if (analise?.achados?.length) {
    linhas.push('', 'O que a IA viu na foto (não é laudo):')
    for (const a of analise.achados) linhas.push(`- ${a}`)
  }
  linhas.push('', `Urgência sugerida: ${ROTULO[nivel].titulo.toUpperCase()}`)
  for (const m of motivos) linhas.push(`- ${m}`)
  if (fechamento?.perguntarAoVet?.length) {
    linhas.push('', 'Perguntas para o veterinário:')
    for (const p of fechamento.perguntarAoVet) linhas.push(`- ${p}`)
  }
  linhas.push('', 'Triagem automática feita pelo tutor. Não é diagnóstico; a avaliação é do médico-veterinário.')
  return linhas.join('\n')
}
