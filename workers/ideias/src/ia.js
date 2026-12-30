/**
 * IA de texto do worker (Claude). Regra do projeto: sempre o modelo mais barato
 * que dê conta da tarefa. Padrão: Claude Haiku 5.5 com esforço baixo.
 * Para uma tarefa mais difícil, passe { modelo: 'claude-sonnet-5-6' } só nela.
 *
 * A chave fica no secret ANTHROPIC_API_KEY (wrangler secret put), nunca no código.
 */
import Anthropic from '@anthropic-ai/sdk'

export const MODELO_PADRAO = 'claude-haiku-5-5'

export async function perguntarIA(env, { sistema, texto, mensagens, modelo, esforco = 'low', maxTokens = 2000 }) {
  if (!env.ANTHROPIC_API_KEY) throw new Error('ANTHROPIC_API_KEY não configurada')
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY })
  const resp = await client.messages.create({
    model: modelo || env.IA_MODELO || MODELO_PADRAO,
    max_tokens: maxTokens,
    output_config: { effort: esforco },
    ...(sistema ? { system: sistema } : {}),
    messages: mensagens || [{ role: 'user', content: texto }],
  })
  if (resp.stop_reason === 'refusal') throw new Error('A IA recusou o pedido')
  const saida = resp.content.filter((b) => b.type === 'text').map((b) => b.text).join('').trim()
  return { texto: saida, modelo: resp.model, uso: resp.usage }
}

/* Rota de teste: só existe quando IA_TESTE=1 (wrangler dev --var IA_TESTE:1). */
export async function rotasIA(request, env) {
  const { pathname } = new URL(request.url)
  if (pathname !== '/ia/teste' || env.IA_TESTE !== '1') return null
  const r = await perguntarIA(env, { texto: 'Responda só: "IA funcionando" e diga em uma frase curta qual modelo você é.', maxTokens: 300 })
  return Response.json(r)
}
