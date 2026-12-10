import { Header } from './components/sections/Header'
import { Hero } from './components/sections/Hero'
import { Videos } from './components/sections/Videos'
import { Testimonials } from './components/sections/Testimonials'
import { Process } from './components/sections/Process'
import { AppWebDiet } from './components/sections/AppWebDiet'
import { About } from './components/sections/About'
import { Modalities } from './components/sections/Modalities'
import { Faq } from './components/sections/Faq'
import { FinalCta } from './components/sections/FinalCta'
import { Footer } from './components/sections/Footer'
import { FloatingWhatsApp } from './components/sections/FloatingWhatsApp'

export default function App() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Videos />
        <About />
        <Testimonials />
        <Process />
        <AppWebDiet />
        <Modalities />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <aside aria-label="Contato rápido pelo WhatsApp">
        <FloatingWhatsApp />
      </aside>
    </>
  )
}
