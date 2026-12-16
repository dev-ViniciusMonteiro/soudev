// O convite vive no link de quem recebeu: é particular e não deve aparecer em buscadores.
export const metadata = {
  title: { absolute: 'Você recebeu um convite' },
  description: 'Abra para ver os detalhes e confirmar presença.',
  robots: { index: false, follow: true },
  openGraph: { title: 'Você recebeu um convite', description: 'Abra para ver os detalhes e confirmar presença.', images: [] },
  twitter: { card: 'summary' },
}

export default function ConviteLayout({ children }) {
  return children
}
