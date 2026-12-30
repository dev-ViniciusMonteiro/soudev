/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Endereço antigo: tudo em soudev.vercel.app vai para o domínio novo com 301 (o Google transfere a relevância
  // e os QR codes já impressos, como o do chaveiro, continuam funcionando). Só esse host exato: as prévias da Vercel seguem normais.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'soudev.vercel.app' }],
        destination: 'https://www.souvini.com.br/:path*',
        statusCode: 301,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // HTTPS sempre (o navegador não tenta mais http:// no domínio por 2 anos).
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Microfone liberado só para o próprio site: o MEI na Mão entende comandos de voz.
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=(self)' },
        ],
      },
      {
        // Arquivos do jogo: o Google rastreia, lê o noindex e indexa só a página /jogos/<nome>.
        source: '/jogar/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
    ]
  },
}

export default nextConfig
