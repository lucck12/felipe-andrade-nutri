import { Award, CalendarCheck, HeartPulse, MapPin, MonitorSmartphone } from 'lucide-react'
import { photos, profile } from '../../data/content'
import { waLink, waMessages } from '../../lib/whatsapp'
import { Button } from '../ui/Button'
import { Photo } from '../ui/Photo'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const badges = [
  { icon: MonitorSmartphone, text: 'Consulta online', pos: 'right-[-0.5rem] top-[9%] sm:right-[-1.5rem]' },
  { icon: CalendarCheck, text: 'Presencial com agendamento', pos: 'left-[-0.75rem] top-[56%] sm:left-[-2rem]' },
  { icon: Award, text: `${profile.yearsOfPractice} anos de experiência`, pos: 'right-[-0.5rem] bottom-[7%] sm:right-[-1.75rem]' },
]

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[-20%] h-[42rem] w-[42rem] rounded-full bg-teal/[0.10] blur-[120px]"
      />
      <div className="gutter relative mx-auto grid max-w-site items-center gap-10 sm:gap-14 pb-16 pt-6 sm:pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-24 lg:pt-16">
        <div className="hero-in flex min-w-0 flex-col items-start">
          <p className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1 text-sage">
            <span>{profile.name}</span>
            <span aria-hidden className="h-px w-5 bg-sage/50" />
            <span>Nutricionista</span>
            <span aria-hidden className="hidden h-px w-5 bg-sage/50 sm:block" />
            <span aria-hidden className="basis-full sm:hidden" />
            <span className="inline-flex items-center gap-1">
              <MapPin aria-hidden className="h-3.5 w-3.5" />
              {profile.city} · {profile.state} e online
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.6rem,6.4vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-bone"
          >
            Sua saúde merece uma estratégia nutricional{' '}
            <em className="font-normal text-sage">individualizada.</em>
          </h1>

          <p className="mt-6 max-w-[34rem] text-[1.08rem] leading-relaxed text-mist sm:text-lg">
            Acompanhamento nutricional baseado em ciência, com atenção à sua individualidade, saúde metabólica e
            qualidade de vida. Atendimento <strong className="font-semibold text-bone">presencial</strong> em{' '}
            {profile.city} e <strong className="font-semibold text-bone">online</strong> para qualquer lugar.
          </p>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href={waLink(waMessages.agendar)} external icon={<WhatsAppIcon className="h-5 w-5" />}>
              Agende sua consulta
            </Button>
            <Button href="#abordagem" variant="outline">
              Conheça minha abordagem
            </Button>
          </div>

          <ul aria-label="Indicadores de experiência" className="mt-12 grid w-full max-w-xl grid-cols-1 gap-y-5 border-t border-white/[0.08] pt-7 sm:grid-cols-3 sm:gap-x-6">
            <li className="flex items-center gap-3 sm:block">
              <span className="block font-display text-3xl font-light text-bone tabular-nums">{profile.patientsServed}</span>
              <span className="block text-sm text-mist sm:mt-1">pessoas atendidas</span>
            </li>
            <li className="flex items-center gap-3 sm:block">
              <HeartPulse aria-hidden className="h-7 w-7 shrink-0 text-sage" strokeWidth={1.4} />
              <span className="block text-sm text-mist sm:mt-2">Pós-graduado em Adequação Nutricional e Homeostase</span>
            </li>
            <li className="flex items-center gap-3 sm:block">
              <span className="block font-display text-3xl font-light text-bone tabular-nums">{profile.yearsOfPractice}</span>
              <span className="block text-sm text-mist sm:mt-1">anos de experiência</span>
            </li>
          </ul>
        </div>

        <div className="hero-in-late relative order-first mx-auto w-full max-w-[26rem] lg:order-none lg:max-w-[30rem]">
          <div className="relative aspect-[1/1] w-full overflow-hidden rounded-[4px] ring-1 ring-white/[0.06] sm:aspect-[4/5]">
            <Photo src={photos.hero} alt="Felipe Andrade, nutricionista, sentado à mesa do consultório" placeholder="retrato profissional de Felipe" priority position="48% 30%" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />
          </div>
          <span aria-hidden className="absolute -right-3 -top-3 hidden h-24 w-24 border-r border-t border-teal/60 sm:block" />
          <ul aria-label="Formas de atendimento">
            {badges.map(({ icon: Icon, text, pos }) => (
              <li
                key={text}
                className={`float-badge absolute ${pos} flex max-w-[15rem] items-center gap-2.5 rounded-full border border-white/[0.08] bg-ink/85 py-2 pl-2 pr-4 text-[0.8rem] font-medium text-bone shadow-[0_12px_30px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md`}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-pine">
                  <Icon aria-hidden className="h-3.5 w-3.5 text-white" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Marquee />
    </section>
  )
}

const marqueeItems = [
  'Saúde metabólica',
  'Emagrecimento',
  'Doenças crônicas',
  'Condições autoimunes',
  'Nutrição integrativa',
  'Bioimpedância',
  'Análise de exames bioquímicos',
  'Educação alimentar',
  'Consultas presenciais e online',
  'Diversas formas de pagamento',
]

function Marquee() {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10">
      {marqueeItems.map((item) => (
        <li key={item} className="flex items-center gap-10 whitespace-nowrap text-sm font-medium text-bone/85">
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-teal" />
          {item}
        </li>
      ))}
    </ul>
  )
  return (
    <div className="relative border-y border-white/[0.06] bg-deep py-4">
      <div className="marquee-mask flex overflow-hidden">
        <div className="flex animate-marquee motion-reduce:animate-none">
          {row()}
          {row(true)}
        </div>
      </div>
    </div>
  )
}
