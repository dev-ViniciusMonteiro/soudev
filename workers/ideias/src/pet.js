// Help Your Dog: triagem do cão por foto + perguntas (continuação do TCC do Vinicius, UNIFAJ 2021).
// O app NÃO diagnostica nem indica remédio: só ajuda a decidir a urgência de procurar um veterinário
// e organiza a anamnese para levar à consulta.
//
// Rotas:
//   POST /pet/foto       fotos (data URL) + região + dados do cão -> o que a IA vê + perguntas extras
//   POST /pet/resultado  achados + respostas -> urgência sugerida pela IA e o que observar
// O site junta a sugestão da IA com regras fixas (sinais de alerta) e fica sempre com a MAIS urgente.
//
// Fotos não são guardadas: passam pela IA e são descartadas. Só um contador por IP (hash) vai ao D1,
// para limitar o uso diário.
//
// Trocar de IA: mude a var PET_IA no wrangler.jsonc. Hoje só existe 'workers-ai' (grátis, da Cloudflare);
// para usar outra, basta escrever um novo provedor em PROVEDORES com a mesma assinatura.

import { CORS, erro, hashIp, json, txt } from './catalogo.js'

const MAX_FOTOS = 3
const MAX_FOTO_BYTES = 600 * 1024 // data URL já comprimida no navegador
const LIMITE_FOTO_DIA = 15
const LIMITE_RESULTADO_DIA = 30
const MODELO_PADRAO = '@cf/meta/llama-4-scout-17b-16e-instruct'
const MODELO_RESERVA = '@cf/google/gemma-3-12b-it'

const REGIOES = {
  pele: 'pele e pelo',
  olho: 'olho',
  ouvido: 'ouvido/orelha',
  boca: 'boca, dentes e gengiva',
  pata: 'pata, unha ou forma de andar',
  ferida: 'ferida, caroço ou inchaço',
  fezes: 'fezes',
  vomito: 'vômito',
  corpo: 'corpo inteiro e postura',
}
const IDADES = ['filhote', 'adulto', 'idoso']
const PORTES = ['mini', 'pequeno', 'medio', 'grande', 'gigante']
const URGENCIAS = ['verde', 'amarelo', 'vermelho']
// Remédio e dose ficam fora: o app não pode virar receita.
const PROIBIDO = /\b(\d+\s?(mg|ml|gotas?)|dose|dosagem|comprimido|dipirona|paracetamol|ibuprofeno|diclofenaco|antibi[oó]tico|anti-?inflamat[oó]rio|corticoide|pomada|col[ií]rio|vermífugo)\b/i

/* ------------------------------ provedores de IA ------------------------------ */

async function workersAi(env, { sistema, texto, imagens = [] }) {
  if (!env.AI) throw new Error('IA indisponível')
  const conteudo = [{ type: 'text', text: texto }, ...imagens.map((url) => ({ type: 'image_url', image_url: { url } }))]
  const mensagens = [
    { role: 'system', content: sistema },
    { role: 'user', content: imagens.length ? conteudo : texto },
  ]
  const modelos = [env.PET_MODELO || MODELO_PADRAO, MODELO_RESERVA].filter((m, i, a) => a.indexOf(m) === i)
  let ultimo
  for (const modelo of modelos) {
    try {
      const r = await env.AI.run(modelo, { messages: mensagens, max_tokens: 1200, temperature: 0.2 })
      const saida = typeof r?.response === 'string' ? r.response : r?.response ? JSON.stringify(r.response) : r?.choices?.[0]?.message?.content
      if (saida) return { texto: saida, modelo }
      ultimo = new Error('resposta vazia')
    } catch (e) {
      ultimo = e
    }
  }
  throw ultimo || new Error('IA indisponível')
}

const PROVEDORES = { 'workers-ai': workersAi }

function perguntarIA(env, pedido) {
  const p = PROVEDORES[env.PET_IA || 'workers-ai'] || workersAi
  return p(env, pedido)
}

/* ------------------------------ utilidades ------------------------------ */

function extrairJson(s) {
  const t = String(s || '')
  const ini = t.indexOf('{')
  const fim = t.lastIndexOf('}')
  if (ini < 0 || fim <= ini) return null
  try { return JSON.parse(t.slice(ini, fim + 1)) } catch { return null }
}

// O modelo às vezes solta palavras em chinês/japonês/coreano no meio do português: essas frases saem.
const ESTRANHO = /[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/
const limpo = (s) => !PROIBIDO.test(s) && !ESTRANHO.test(s)

const lista = (v, max, tam) =>
  (Array.isArray(v) ? v : [])
    .map((x) => txt(typeof x === 'string' ? x : x?.texto ?? '', tam))
    .filter((x) => x && limpo(x))
    .slice(0, max)

const um = (v, opcoes, padrao) => (opcoes.includes(v) ? v : padrao)

function limparCao(c) {
  c = c && typeof c === 'object' ? c : {}
  return {
    nome: txt(c.nome, 40),
    idade: um(c.idade, IDADES, 'adulto'),
    porte: um(c.porte, PORTES, 'medio'),
    raca: txt(c.raca, 40),
  }
}

function descreverCao(c) {
  return `Cão ${c.nome ? `chamado ${c.nome}, ` : ''}${c.idade}, porte ${c.porte}${c.raca ? `, raça ${c.raca}` : ''}.`
}

async function contarUso(request, env, tipo, limite) {
  if (!env.DB) return true
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS pet_uso (chave TEXT PRIMARY KEY, n INTEGER NOT NULL)').run()
  const ip = request.headers.get('CF-Connecting-IP') || 'local'
  const dia = new Date().toISOString().slice(0, 10)
  const chave = `${tipo}|${dia}|${await hashIp(ip, env.SESSAO_SECRET || 'pet')}`
  const r = await env.DB.prepare('INSERT INTO pet_uso (chave, n) VALUES (?, 1) ON CONFLICT(chave) DO UPDATE SET n = n + 1 RETURNING n').bind(chave).first()
  return (r?.n || 1) <= limite
}

const SISTEMA = `Você é o assistente de TRIAGEM do app "Help Your Dog", para tutores de cães no Brasil.
Regras que você nunca quebra:
- Você não dá diagnóstico fechado e não indica remédio, dose, pomada ou colírio. Pode citar possibilidades em linguagem simples ("pode ser alergia, sarna, fungo...") deixando claro que só o veterinário confirma.
- Na dúvida, escolha a urgência MAIS alta.
- Escreva SOMENTE em português do Brasil (nenhuma palavra em outro idioma), simples, curto e acolhedor.
- Responda SOMENTE com um objeto JSON válido, sem texto fora dele.`

/* ------------------------------ rotas ------------------------------ */

async function analisarFoto(request, env) {
  const corpo = await request.json().catch(() => null)
  if (!corpo) return erro(400, 'Envio inválido.')
  const regiao = um(corpo.regiao, Object.keys(REGIOES), 'corpo')
  const cao = limparCao(corpo.cao)
  const obs = txt(corpo.obs, 500)
  const fotos = (Array.isArray(corpo.fotos) ? corpo.fotos : []).filter(
    (f) => typeof f === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(f) && f.length <= MAX_FOTO_BYTES,
  )
  if (!fotos.length) return erro(400, 'Mande ao menos uma foto (JPG, PNG ou WebP, até ~450 KB depois de comprimida).')
  if (!(await contarUso(request, env, 'foto', LIMITE_FOTO_DIA))) return erro(429, `Limite de ${LIMITE_FOTO_DIA} análises por dia atingido. Tente amanhã.`)

  const texto = `${descreverCao(cao)}
O tutor quer avaliar: ${REGIOES[regiao]}.${obs ? `\nO tutor contou: "${obs}"` : ''}
Analise ${fotos.length > 1 ? 'as fotos' : 'a foto'}. Significado dos campos:
- cao_na_foto: aparece um cão, parte dele, ou as fezes/vômito pedidos?
- foto_boa: dá para avaliar (foco, luz, distância)? Se não, explique em dica_foto como tirar uma melhor.
- achados: o que você VÊ na imagem, de forma objetiva (até 6 itens).
- possibilidades: até 3 hipóteses em linguagem simples, cada uma começando com "Pode ser".
- alerta_visual: true se algo na imagem pede veterinário HOJE; explique em alerta_motivo.
- perguntas: 3 a 5 perguntas de sim ou não ao tutor que ajudam a decidir a urgência.
- urgencia: "verde" (observar em casa), "amarelo" (consulta em poucos dias) ou "vermelho" (veterinário hoje).
Responda só com este JSON:
{"cao_na_foto":true,"foto_boa":true,"dica_foto":"","achados":[],"possibilidades":[],"alerta_visual":false,"alerta_motivo":"","perguntas":[{"id":"p1","texto":""}],"urgencia":"amarelo"}`
  let r
  try {
    r = await perguntarIA(env, { sistema: SISTEMA, texto, imagens: fotos.slice(0, MAX_FOTOS) })
  } catch {
    return erro(503, 'A IA não respondeu agora. Tente de novo em alguns minutos.')
  }
  const d = extrairJson(r.texto)
  if (!d) return erro(502, 'A IA respondeu fora do formato. Tente de novo.')
  const perguntas = (Array.isArray(d.perguntas) ? d.perguntas : [])
    .map((p, i) => ({ id: `ia${i + 1}`, texto: txt(typeof p === 'string' ? p : p?.texto, 180) }))
    .filter((p) => p.texto && limpo(p.texto))
    .slice(0, 5)
  return json({
    regiao,
    caoNaFoto: d.cao_na_foto !== false,
    fotoBoa: d.foto_boa !== false,
    dicaFoto: limpo(String(d.dica_foto)) ? txt(d.dica_foto, 240) : '',
    achados: lista(d.achados, 6, 200),
    possibilidades: lista(d.possibilidades, 3, 160),
    alertaVisual: d.alerta_visual === true,
    alertaMotivo: limpo(String(d.alerta_motivo)) ? txt(d.alerta_motivo, 240) : '',
    perguntas,
    urgencia: um(d.urgencia, URGENCIAS, 'amarelo'),
    modelo: r.modelo,
  })
}

async function fecharResultado(request, env) {
  const corpo = await request.json().catch(() => null)
  if (!corpo) return erro(400, 'Envio inválido.')
  if (!(await contarUso(request, env, 'res', LIMITE_RESULTADO_DIA))) return erro(429, 'Limite diário atingido. Tente amanhã.')
  const regiao = um(corpo.regiao, Object.keys(REGIOES), 'corpo')
  const cao = limparCao(corpo.cao)
  const achados = lista(corpo.achados, 6, 200)
  const respostas = (Array.isArray(corpo.respostas) ? corpo.respostas : [])
    .map((r) => `- ${txt(r?.texto, 180)}: ${txt(r?.resposta, 60)}`)
    .filter((l) => l.length > 6)
    .slice(0, 20)
  const alertas = lista(corpo.alertas, 12, 160)

  const texto = `${descreverCao(cao)} Região avaliada: ${REGIOES[regiao]}.
O que se viu na foto:
${achados.map((a) => `- ${a}`).join('\n') || '- (sem foto)'}
Respostas do tutor:
${respostas.join('\n') || '- (nenhuma)'}
Sinais de alerta marcados: ${alertas.join('; ') || 'nenhum'}
Significado dos campos:
- urgencia: "verde" (observar em casa), "amarelo" (consulta em poucos dias) ou "vermelho" (veterinário hoje).
- motivo: 1 ou 2 frases explicando a urgência ao tutor.
- observar: até 5 sinais que, se aparecerem, mudam para veterinário hoje.
- cuidados: até 4 cuidados SEGUROS até a consulta, sem nenhum remédio.
- perguntar_ao_vet: até 4 perguntas úteis para o tutor fazer na consulta.
Responda só com este JSON:
{"urgencia":"amarelo","motivo":"","observar":[],"cuidados":[],"perguntar_ao_vet":[]}`
  let r
  try {
    r = await perguntarIA(env, { sistema: SISTEMA, texto })
  } catch {
    return erro(503, 'A IA não respondeu agora. Tente de novo em alguns minutos.')
  }
  const d = extrairJson(r.texto)
  if (!d) return erro(502, 'A IA respondeu fora do formato. Tente de novo.')
  return json({
    urgencia: um(d.urgencia, URGENCIAS, 'amarelo'),
    motivo: limpo(String(d.motivo)) ? txt(d.motivo, 400) : '',
    observar: lista(d.observar, 5, 180),
    cuidados: lista(d.cuidados, 4, 180),
    perguntarAoVet: lista(d.perguntar_ao_vet, 4, 180),
    modelo: r.modelo,
  })
}

export async function rotasPet(request, env) {
  const { pathname } = new URL(request.url)
  if (!pathname.startsWith('/pet/')) return null
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })
  if (request.method !== 'POST') return erro(405, 'Use POST.')
  if (pathname === '/pet/foto') return analisarFoto(request, env)
  if (pathname === '/pet/resultado') return fecharResultado(request, env)
  return erro(404, 'Não encontrado.')
}
