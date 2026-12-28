import { SITE_URL } from '@/lib/site'

// O "*" já libera todo mundo. Os nomes abaixo deixam explícito que buscadores e IAs podem ler, citar e recomendar o site.
const robos = [
  // Buscadores
  'Googlebot', 'Googlebot-Image', 'Bingbot', 'DuckDuckBot', 'YandexBot', 'Applebot', 'Slurp', 'Qwantbot',
  // IAs: busca, leitura a pedido do usuário e treinamento
  'Google-Extended', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  'PerplexityBot', 'Perplexity-User', 'Applebot-Extended', 'Meta-ExternalAgent', 'MistralAI-User', 'DuckAssistBot', 'Amazonbot', 'CCBot',
]

export default function robots() {
  return {
    // /jogar/ guarda os arquivos do jogo; a página indexável é /jogos/<nome>. Ele fica liberado para o
    // Google conseguir ler o noindex (next.config.mjs): bloqueado aqui, a URL ainda poderia ser indexada.
    // Um robô com grupo próprio ignora o "*", por isso o disallow se repete.
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/felizanonovo'] },
      { userAgent: robos, allow: '/', disallow: ['/api/', '/felizanonovo'] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
