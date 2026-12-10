import { storyVideo, video } from '../../data/content'
import { waLink, waMessages } from '../../lib/whatsapp'
import { Button } from '../ui/Button'
import { VideoPlayer } from '../ui/VideoPlayer'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const items = [
  {
    ...video,
    title: 'Por dentro do consultório',
    text: 'Veja o espaço e como funciona o cuidado do início ao fim.',
    label: 'Vídeo de apresentação do consultório e do atendimento de Felipe Andrade',
  },
  {
    ...storyVideo,
    title: 'Uma história de mudança',
    text: 'Felipe conta a trajetória de uma paciente que chegou com obesidade grau 3 e diabetes.',
    label: 'Felipe Andrade conta a história de uma paciente',
  },
]

/** Os dois vídeos (consultório e história de paciente) lado a lado, numa seção só. */
export function Videos() {
  return (
    <section id="videos" aria-labelledby="videos-title" className="relative bg-ink">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[36rem] w-[36rem] rounded-full bg-teal/[0.08] blur-[120px]" />
      <div className="gutter relative mx-auto grid max-w-site items-center gap-8 py-14 sm:gap-12 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        <div className="min-w-0">
          <p className="eyebrow text-sage">Por dentro do atendimento</p>
          <h2 id="videos-title" className="mt-4 font-display text-[clamp(2rem,4.4vw,3.3rem)] font-light leading-[1.06] tracking-[-0.01em] text-bone">
            Conheça o consultório e <em className="text-sage">quem já passou por ele</em>
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-mist sm:text-[1.05rem]">
            Dois vídeos curtos para você sentir como é o acompanhamento antes de agendar. Cada pessoa tem um ponto de
            partida e um ritmo próprios.
          </p>
          <Button href={waLink(waMessages.agendar)} external icon={<WhatsAppIcon className="h-5 w-5" />} className="mt-8 hidden lg:inline-flex">
            Agende sua consulta
          </Button>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-6">
          {items.map((v) => (
            <li key={v.src} className="reveal min-w-0">
              <VideoPlayer src={v.src} poster={v.poster} duration={v.duration} label={v.label} />
              <p className="mt-3 font-display text-[1.05rem] leading-snug text-bone sm:mt-4 sm:text-xl">{v.title}</p>
              <p className="mt-1 hidden text-sm leading-relaxed text-mist sm:block">{v.text}</p>
            </li>
          ))}
        </ul>

        <Button href={waLink(waMessages.agendar)} external icon={<WhatsAppIcon className="h-5 w-5" />} className="lg:hidden">
          Agende sua consulta
        </Button>
      </div>
    </section>
  )
}
