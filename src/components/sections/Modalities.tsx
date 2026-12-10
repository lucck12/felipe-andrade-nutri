import { CalendarCheck, Globe2, MapPin, MonitorSmartphone, Ruler, Snowflake, Sofa, Smartphone } from 'lucide-react'
import { photos, profile } from '../../data/content'
import { waLink, waMessages } from '../../lib/whatsapp'
import { SectionHeader } from '../ui/SectionHeader'
import { Photo } from '../ui/Photo'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/** Características vistas no vídeo de apresentação do consultório. */
const officeFeatures = [
  { icon: Sofa, text: 'Sala reservada e acolhedora' },
  { icon: Snowflake, text: 'Ambiente climatizado' },
  { icon: Ruler, text: 'Avaliação corporal com bioimpedância' },
  { icon: CalendarCheck, text: 'Atendimento com hora marcada' },
]

/** Atendimento: consultório (endereço e características), online e opções de acompanhamento, sem valores. */
export function Modalities() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${profile.address ?? ''} ${profile.city} ${profile.state}`)}`

  return (
    <section id="atendimento" aria-labelledby="atendimento-title" className="bg-ink">
      <div className="gutter mx-auto max-w-site py-14 sm:py-20 lg:py-28">
        <SectionHeader
          id="atendimento-title"
          eyebrow="Atendimento"
          title={
            <>
              No consultório ou de onde você estiver, <em className="text-sage">o mesmo cuidado</em>
            </>
          }
        />

        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Consultório */}
          <article className="reveal grid overflow-hidden rounded-[4px] bg-deep sm:grid-cols-[0.9fr_1.1fr]">
            <div className="aspect-[16/10] overflow-hidden sm:aspect-auto">
              <Photo src={photos.presencial} alt="Sala de atendimento do consultório de Felipe Andrade em Nova Friburgo" placeholder="consultório" position="50% 62%" />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="eyebrow text-sage">Presencial</p>
              <h3 className="mt-3 font-display text-[1.75rem] font-light leading-tight text-bone">Consultório em {profile.city}</h3>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 flex items-start gap-3 rounded-[4px] border border-white/[0.08] p-4 transition hover:border-sage/40"
              >
                <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} />
                <span className="text-bone/90">
                  {profile.address}
                  <span className="block text-sm text-mist">
                    {profile.city} · {profile.state}
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold text-sage">Ver no mapa →</span>
                </span>
              </a>

              <ul aria-label="Características do consultório" className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-bone/85">
                {officeFeatures.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <Icon aria-hidden className="mt-px h-[1.1rem] w-[1.1rem] shrink-0 text-sage" strokeWidth={1.5} />
                    {text}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <Button href={waLink(waMessages.presencial)} external icon={<WhatsAppIcon className="h-5 w-5" />} className="w-full sm:w-auto">
                  Agendar presencial
                </Button>
              </div>
            </div>
          </article>

          {/* Online */}
          <article className="reveal flex flex-col rounded-[4px] bg-deep p-6 sm:p-8">
            <p className="eyebrow flex items-center gap-2 text-sage">
              <MonitorSmartphone aria-hidden className="h-4 w-4" /> Online
            </p>
            <h3 className="mt-3 font-display text-[1.75rem] font-light leading-tight text-bone">Consulta de onde você estiver</h3>
            <ul className="mt-5 flex flex-col gap-3.5 text-[0.95rem] text-bone/85">
              <li className="flex gap-3">
                <Globe2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} />
                Para quem mora em outra cidade ou prefere ser atendido em casa.
              </li>
              <li className="flex gap-3">
                <Smartphone aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} />
                Plano alimentar entregue pelo aplicativo WebDiet.
              </li>
            </ul>
            <div className="mt-auto pt-7">
              <Button href={waLink(waMessages.online)} external icon={<WhatsAppIcon className="h-5 w-5" />} className="w-full sm:w-auto">
                Agendar online
              </Button>
            </div>
          </article>
        </div>

      </div>
    </section>
  )
}
