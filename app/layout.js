import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader, Plus_Jakarta_Sans } from 'next/font/google'
import Link from 'next/link'
import Script from 'next/script'
import Analytics from '@/components/Analytics'
import CookieConsent, { CookiePreferencesButton } from '@/components/CookieConsent'
import Busca from '@/components/Busca'
import MenuMobile from '@/components/MenuMobile'
import BalaoIdeias from '@/components/BalaoIdeias'
import { montarIndice } from '@/lib/busca-indice'
import { GA_ID, gaInitScript } from '@/lib/analytics'
import { SITE_URL, site } from '@/lib/site'
import './globals.css'
import './tema.css'

// Títulos em serifa (Newsreader) e texto em IBM Plex: fogem do Inter que todo site gerado por IA usa.
// Títulos em Plus Jakarta Sans (encorpada e moderna); a Newsreader fica para os projetos com o tema clássico.
const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display', display: 'swap' })
const serif = Newsreader({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-newsreader', display: 'swap' })
const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap' })

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Vinicius Monteiro: Desenvolvedor Full Stack e FDE no Brasil',
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.shortName,
  authors: [{ name: site.name, url: `${SITE_URL}/sobre` }],
  creator: site.name,
  publisher: site.name,
  category: 'technology',
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: 'website', locale: 'pt_BR', siteName: site.shortName },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
  },
}

export const viewport = {
  themeColor: '#0e359d',
  width: 'device-width',
  initialScale: 1,
}

const indiceBusca = montarIndice()

const menu = [
  ['/ferramentas', 'Ferramentas'],
  ['/sistemas', 'Sistemas'],
  ['/apps', 'Apps'],
  ['/4dev', '4dev'],
  ['/jogos', 'Jogos'],
  ['/sobre', 'Sobre mim'],
  ['/tcc', 'TCC'],
  ['/curriculo', 'Currículo'],
  ['/servicos', 'Serviços e orçamento'],
  [site.instagram, 'Instagram'],
]

export default function RootLayout({ children }) {
  const year = new Date().getFullYear()
  return (
    <html lang="pt-BR" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: gaInitScript }} />
      </head>
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="logo">
              Vinicius Monteiro
            </Link>
            <nav className="nav">
              <Link href="/ferramentas">Ferramentas</Link>
              <Link href="/sistemas">Sistemas</Link>
              <Link href="/apps">Apps</Link>
              <Link href="/4dev">4dev</Link>
              <Link href="/jogos">Jogos</Link>
              <Link href="/tcc">TCC</Link>
              <Link href="/curriculo">Currículo</Link>
              <Link href="/servicos" className="nav-cta">Serviços</Link>
              <Busca indice={indiceBusca} />
            </nav>
            <MenuMobile links={menu} indiceBusca={indiceBusca} />
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="container footer-grid">
            <div className="footer-marca">
              <Link href="/" className="logo">
                Vinicius Monteiro
              </Link>
              <p>{site.role} em Mogi Guaçu/SP. Ferramentas gratuitas que rodam no seu navegador, sem enviar os seus arquivos.</p>
            </div>
            <nav className="footer-col" aria-label="Conteúdo do site">
              <p className="rotulo">No site</p>
              <Link href="/ferramentas">Ferramentas</Link>
              <Link href="/sistemas">Sistemas de gestão</Link>
              <Link href="/apps">Apps</Link>
              <Link href="/4dev">4dev (para programadores)</Link>
              <Link href="/jogos">Jogos</Link>
              <Link href="/vinicut">Vinicut (rede social)</Link>
              <Link href="/enigmas">Enigmas da Antiguidade</Link>
            </nav>
            <nav className="footer-col" aria-label="Sobre mim">
              <p className="rotulo">Sobre mim</p>
              <Link href="/sobre">Quem é Vinicius Monteiro</Link>
              <Link href="/tcc">Meu TCC</Link>
              <Link href="/familia">História da família</Link>
              <Link href="/curriculo">Currículo</Link>
              <Link href="/servicos">Serviços e orçamento</Link>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">Fale comigo</a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {site.instagramHandle}
              </a>
            </nav>
          </div>
          <div className="container">
            <div className="footer-base">
              <span>
                © {year} {site.name}. Os resultados das calculadoras são estimativas.
              </span>
              <span className="footer-legal">
                <Link href="/privacidade">Privacidade</Link>
                <CookiePreferencesButton />
              </span>
            </div>
          </div>
        </footer>

        {/* Carrega depois da página ficar interativa: não atrasa a renderização nem os Core Web Vitals. */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Analytics />
        <CookieConsent />
        <BalaoIdeias />

        {adsenseClient && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}
