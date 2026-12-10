import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { profile } from '../../data/content'
import { waLink, waMessages } from '../../lib/whatsapp'
import { cn } from '../../lib/cn'
import { SectionHeader } from '../ui/SectionHeader'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/**
 * Respostas escritas apenas com as informações fornecidas.
 * Pontos ainda não confirmados direcionam o paciente ao WhatsApp, sem inventar regras.
 */
const faqs = [
  {
    q: 'Como funciona a consulta nutricional?',
    a: 'Na primeira consulta, Felipe conhece sua história, rotina, objetivos, hábitos alimentares e necessidades de saúde. A partir disso, elabora uma estratégia nutricional individualizada, que é acompanhada e ajustada nos retornos. O atendimento conta com recursos como bioimpedância (análise da composição corporal), análise de exames bioquímicos e educação alimentar.',
  },
  {
    q: 'O atendimento pode ser realizado online?',
    a: 'Sim. A consulta online tem o mesmo cuidado da presencial e atende pessoas de qualquer cidade. O agendamento é feito pelo WhatsApp.',
  },
  {
    q: 'Como faço para agendar uma consulta?',
    a: `Pelo WhatsApp ${profile.whatsappDisplay}. Informe se prefere atendimento presencial ou online.`,
  },
  {
    q: 'Como recebo meu plano alimentar?',
    a: 'Pelo aplicativo WebDiet, no seu celular. Nele você consulta o plano alimentar organizado por dia da semana, com as refeições e os horários, e recebe lembretes de hidratação.',
  },
  {
    q: 'Quais formas de pagamento são aceitas?',
    a: 'Felipe aceita diversas formas de pagamento. Consulte as opções disponíveis pelo WhatsApp.',
  },
  {
    q: 'O acompanhamento é indicado para quem possui doenças crônicas?',
    a: 'Sim, doenças crônicas estão entre as áreas de atuação de Felipe. A nutrição atua como apoio ao tratamento, em conjunto com o acompanhamento médico, e não o substitui.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(null)
  const base = useId()

  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="bg-ink">
      <div className="gutter mx-auto grid max-w-site gap-10 sm:gap-12 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader id="duvidas-title" eyebrow="Perguntas frequentes" title={<>Dúvidas antes de <em className="text-sage">começar</em></>} />
          <p className="mt-6 max-w-sm leading-relaxed text-mist">Não encontrou sua pergunta? Envie sua dúvida pelo WhatsApp.</p>
          <Button href={waLink(waMessages.duvida)} external variant="outline" icon={<WhatsAppIcon className="h-4 w-4" />} className="mt-8">
            Enviar minha dúvida
          </Button>
        </div>

        <div className="border-t border-white/[0.08]">
          {faqs.map((item, i) => {
            const isOpen = open === i
            const btnId = `${base}-q${i}`
            const panelId = `${base}-a${i}`
            return (
              <div key={item.q} className="border-b border-white/[0.08]">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-base sm:py-6 sm:text-[1.08rem] font-medium text-bone transition-colors hover:text-sage"
                  >
                    {item.q}
                    <span
                      aria-hidden
                      className={cn(
                        'grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300',
                        isOpen ? 'rotate-45 border-pine bg-pine text-white' : 'border-white/15 text-sage',
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  aria-hidden={!isOpen}
                  className={cn('grid transition-[grid-template-rows] duration-300 ease-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-mist">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
