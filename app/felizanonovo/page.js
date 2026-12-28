import FelizAnoNovo from '@/components/felizanonovo/FelizAnoNovo'
import './felizanonovo.css'

export const metadata = {
  title: 'Feliz 2027!',
  description: 'Desejamos a todos um feliz 2027. Relembre os momentos de 2015.',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
  other: { robots: 'noai, noimageai', copyright: '© Família União. Fotos particulares, todos os direitos reservados.' },
}

export default function Page() {
  return <FelizAnoNovo />
}
