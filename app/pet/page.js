import Link from 'next/link'
import HelpYourDog from '@/components/pet/HelpYourDog'
import { appGratis, metaDescricao, openGraph } from '@/lib/seo'
import { jsonLd } from '@/lib/site'
import './pet.css'

const title = 'Help Your Dog: triagem do cachorro por foto, grátis'
const description =
  'Tire uma foto do seu cão, responda perguntas rápidas e saiba se é hora de ir ao veterinário. Gera uma ficha de anamnese para levar à consulta. Não substitui o veterinário.'

export const metadata = {
  title,
  description: metaDescricao(description),
  alternates: { canonical: '/pet' },
  openGraph: openGraph({ title, description, url: '/pet' }),
}

export default function PetPage() {
  return (
    <main className="container tool-page">
      <nav className="breadcrumb" aria-label="Você está em">
        <Link href="/">Início</Link>
        <span aria-hidden="true">/</span>
        <span>Help Your Dog</span>
      </nav>
      <header className="hyd-topo">
        <h1>🐶 Help Your Dog</h1>
        <p className="lead">Foto + perguntas rápidas para saber se o seu cão precisa de veterinário, e uma ficha pronta para levar à consulta.</p>
        <p className="hyd-aviso">
          <b>Não é diagnóstico.</b> É uma triagem para ajudar a decidir a urgência. Só o médico-veterinário examina, diagnostica e
          receita. Em emergência, vá direto a um pronto-atendimento veterinário.
        </p>
      </header>

      <HelpYourDog />

      <section className="tool-info prose">
        <h2>Como funciona</h2>
        <p>
          Este app nasceu do meu <Link href="/tcc">TCC de Ciência da Computação</Link>, que propunha um pré-atendimento de cães por
          perguntas de triagem e inteligência artificial. Agora ele também lê fotos.
        </p>
        <ul>
          <li><b>Sinais de alerta fixos:</b> falta de ar, convulsão, envenenamento e outros mandam direto para “veterinário hoje”, sem depender da IA.</li>
          <li><b>Foto:</b> uma IA de visão descreve o que vê (vermelhidão, secreção, queda de pelo...) e sugere perguntas.</li>
          <li><b>Resultado:</b> fica sempre com a urgência mais alta entre as regras e a IA. A IA pode subir a urgência, nunca baixar.</li>
          <li><b>Privacidade:</b> as fotos são analisadas e descartadas, não ficam guardadas.</li>
        </ul>
        <p>A IA pode errar, principalmente com foto escura, borrada ou de longe. Na dúvida, leve ao veterinário.</p>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(appGratis({ nome: 'Help Your Dog', descricao: description, url: '/pet', categoria: 'HealthApplication' }))} />
    </main>
  )
}
