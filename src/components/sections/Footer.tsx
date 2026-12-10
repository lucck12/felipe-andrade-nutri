import { useState } from 'react'
import { Instagram, MapPin } from 'lucide-react'
import { nav, profile } from '../../data/content'
import { waLink, waMessages } from '../../lib/whatsapp'
import { Logo } from '../ui/Logo'
import { Dialog } from '../ui/Dialog'
import { Pending } from '../ui/Pending'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

export function Footer() {
  const [privacy, setPrivacy] = useState(false)
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink pb-[max(2rem,env(safe-area-inset-bottom,0px))]">
      <div className="gutter mx-auto max-w-site">
        <div className="grid gap-12 border-b border-white/[0.06] py-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Logo className="h-20 sm:h-24" />
            <p className="max-w-xs text-sm leading-relaxed text-mist">
              Acompanhamento nutricional individualizado em saúde metabólica, emagrecimento, doenças crônicas e
              condições autoimunes.
            </p>
            <p className="text-sm text-bone/85">{profile.crn ?? <Pending>CRN-4 · número a inserir</Pending>}</p>
          </div>

          <div>
            <h2 className="eyebrow text-sage">Contato</h2>
            <ul className="mt-5 flex flex-col gap-3.5 text-sm">
              <li>
                <a href={waLink(waMessages.agendar)} target="_blank" rel="noopener noreferrer" className="footer-link">
                  <WhatsAppIcon className="h-4 w-4" /> {profile.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                  <Instagram aria-hidden className="h-4 w-4" /> {profile.instagramHandle}
                </a>
                <p className="mt-1.5 max-w-xs pl-6 text-xs leading-relaxed text-mist">
                  Dicas e ideias para alimentação e estilo de vida, além de receitas gostosas e saudáveis.
                </p>
              </li>
              <li className="flex items-start gap-2 text-mist">
                <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {profile.address && (
                    <>
                      {profile.address}
                      <br />
                    </>
                  )}
                  {profile.city} · {profile.state}
                  <br />
                  Presencial com agendamento e online
                </span>
              </li>
            </ul>
          </div>

          <nav aria-label="Rodapé">
            <h2 className="eyebrow text-sage">Navegação</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="inline-flex min-h-8 items-center text-mist transition-colors hover:text-bone">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 py-8 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name} · Nutricionista. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>As informações deste site não substituem consulta individual.</p>
            <button type="button" onClick={() => setPrivacy(true)} className="inline-flex min-h-8 items-center underline underline-offset-4 transition-colors hover:text-bone">
              Política de privacidade
            </button>
          </div>
        </div>
      </div>

      <Dialog open={privacy} onClose={() => setPrivacy(false)} label="Política de privacidade" className="w-[min(100%-2rem,42rem)]">
        <article className="flex flex-col gap-4 p-7 pt-10 text-sm leading-relaxed text-mist sm:p-10">
          <h2 className="font-display text-3xl font-light text-bone">Política de privacidade</h2>
          <Pending className="self-start">Texto base. Revisar com o profissional antes de publicar.</Pending>
          <p>
            Este site é informativo e não coleta, armazena ou compartilha dados pessoais por conta própria. Não
            utilizamos cadastro, login nem formulários que enviem informações para servidores.
          </p>
          <p>
            Ao clicar em um botão de contato, você é direcionado ao WhatsApp, com uma mensagem inicial que pode ser
            editada antes do envio. As conversas seguem a política de privacidade do próprio WhatsApp.
          </p>
          <p>
            Informações compartilhadas durante o atendimento nutricional são tratadas com sigilo profissional, conforme
            o Código de Ética do Nutricionista e a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
          </p>
          <p>
            Para dúvidas ou solicitações sobre seus dados, entre em contato pelo WhatsApp {profile.whatsappDisplay}.
          </p>
          <p className="text-xs">Última atualização: {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}.</p>
        </article>
      </Dialog>
    </footer>
  )
}
