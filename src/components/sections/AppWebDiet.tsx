import { CalendarDays, Clock, Droplets, SearchCheck, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import { webdiet } from '../../data/content'
import { waLink } from '../../lib/whatsapp'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const icons: Record<string, LucideIcon> = {
  semana: CalendarDays,
  refeicoes: UtensilsCrossed,
  horarios: Clock,
  cardapio: SearchCheck,
  agua: Droplets,
}

const meals = [
  { time: '07:30', name: 'Café da manhã' },
  { time: '10:00', name: 'Lanche da manhã' },
  { time: '12:30', name: 'Almoço' },
  { time: '16:00', name: 'Lanche da tarde' },
  { time: '20:00', name: 'Jantar' },
]

/** Tela ilustrativa, usada enquanto o print real do WebDiet não é inserido em `webdiet.screen`. */
function PlaceholderScreen() {
  return (
    <div className="flex h-full flex-col bg-bone">
      <div className="bg-pine px-5 pb-5 pt-11 text-white">
        <p className="text-[0.65rem] uppercase tracking-[0.18em] text-white/70">Plano alimentar</p>
        <div className="mt-4 flex gap-1.5">
          {['Seg', 'Ter', 'Qua', 'Qui', 'Sex'].map((d, i) => (
            <span key={d} className={`grid h-8 flex-1 place-items-center rounded-md text-[0.65rem] font-semibold ${i === 2 ? 'bg-white text-pine' : 'bg-white/10'}`}>
              {d}
            </span>
          ))}
        </div>
      </div>
      <ul className="flex flex-col gap-2 p-3">
        {meals.map((m) => (
          <li key={m.name} className="flex items-center gap-3 rounded-lg bg-white px-3 py-2.5 shadow-sm">
            <span className="min-w-0 flex-1">
              <span className="block text-[0.72rem] font-semibold text-ink">{m.name}</span>
              <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-ink/10" />
            </span>
            <span className="text-[0.65rem] tabular-nums text-slate">{m.time}</span>
          </li>
        ))}
      </ul>
      <div className="mx-3 mt-auto mb-4 flex items-center gap-2.5 rounded-lg bg-pine/10 px-3 py-2.5">
        <Droplets aria-hidden className="h-4 w-4 shrink-0 text-pine" strokeWidth={1.8} />
        <span className="text-[0.68rem] font-semibold text-pine">Lembrete: hora de beber água</span>
      </div>
    </div>
  )
}

function Phone({ className = 'relative mx-auto w-[min(19rem,78vw)]' }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative aspect-[9/19.5] rounded-[3rem] bg-[#0b1112] p-[0.65rem] shadow-[0_60px_100px_-35px_rgba(0,0,0,0.95)] ring-1 ring-white/15">
        {/* botões laterais */}
        <span aria-hidden className="absolute -left-[3px] top-[22%] h-12 w-[3px] rounded-l bg-[#1b2426]" />
        <span aria-hidden className="absolute -left-[3px] top-[32%] h-12 w-[3px] rounded-l bg-[#1b2426]" />
        <span aria-hidden className="absolute -right-[3px] top-[26%] h-16 w-[3px] rounded-r bg-[#1b2426]" />
        <div className="relative h-full overflow-hidden rounded-[2.4rem] bg-white">
          <span aria-hidden className="absolute left-1/2 top-2.5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-[#0b1112]" />
          {webdiet.screen ? (
            <img
              src={webdiet.screen}
              alt="Tela do aplicativo WebDiet com o plano alimentar organizado por dia, refeições e horários"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <PlaceholderScreen />
          )}
        </div>
      </div>
    </div>
  )
}

export function AppWebDiet() {
  return (
    <section id="aplicativo" aria-labelledby="app-title" className="relative overflow-hidden bg-ink">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[radial-gradient(ellipse_at_25%_50%,rgba(21,94,96,0.45),transparent_60%)]" />
      <div className="gutter relative mx-auto grid max-w-site items-center gap-10 sm:gap-14 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        <figure className="reveal relative hidden lg:block">
          <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 text-sage opacity-20">
            {[110, 150, 190].map((r) => (
              <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="0.6" />
            ))}
          </svg>
          <Phone />
          <figcaption className="relative mt-6 text-center text-xs text-mist">
            {webdiet.screen ? "Interface do aplicativo WebDiet" : "Ilustração do aplicativo WebDiet"}, plataforma utilizada por Felipe para entregar o planejamento alimentar.
          </figcaption>
        </figure>

        <div className="min-w-0">
          <p className="eyebrow text-sage">Aplicativo WebDiet</p>
          <h2 id="app-title" className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.3rem)] font-light leading-[1.06] tracking-[-0.01em] text-bone">
            Seu acompanhamento nutricional <em className="text-sage">na palma da sua mão.</em>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-bone/75 sm:mt-6 sm:text-[1.05rem]">
            Tenha seu planejamento alimentar organizado e acessível pelo aplicativo WebDiet, facilitando sua rotina e o
            acompanhamento da sua estratégia nutricional.
          </p>
          <div className="mt-7 flex items-center gap-5 sm:gap-8 lg:mt-10 lg:block">
            {/* Celular pequeno ao lado da lista (celular e tablet) */}
            <div aria-hidden className="h-[17.55rem] w-[8.1rem] shrink-0 sm:h-[21.67rem] sm:w-[10rem] lg:hidden">
              <Phone className="w-[15rem] origin-top-left scale-[0.54] sm:scale-[0.6667]" />
            </div>
          <ul className="flex min-w-0 flex-1 flex-col gap-3.5 lg:gap-0">
            {webdiet.features.map((f) => {
              const Icon = icons[f.id]
              return (
                <li key={f.id} className="flex items-center gap-3 lg:gap-5 lg:border-t lg:border-white/[0.08] lg:py-5 lg:last:border-b">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pine/40 ring-1 ring-sage/25 lg:h-11 lg:w-11">
                    <Icon aria-hidden className="h-4 w-4 text-sage lg:h-5 lg:w-5" strokeWidth={1.5} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.9rem] font-semibold leading-snug text-bone lg:text-base">{f.title}</span>
                    <span className="mt-0.5 hidden text-sm leading-relaxed text-mist lg:block">{f.text}</span>
                  </span>
                </li>
              )
            })}
          </ul>
          </div>
          <p className="mt-3 text-[0.7rem] text-mist lg:hidden">{webdiet.screen ? 'Interface' : 'Ilustração'} do aplicativo WebDiet, plataforma utilizada por Felipe.</p>
          <Button
            href={waLink('Olá, Felipe! Tenho uma dúvida sobre como funciona o aplicativo WebDiet no acompanhamento.')}
            external
            variant="outline"
            icon={<WhatsAppIcon className="h-4 w-4" />}
            className="mt-8 sm:mt-10"
          >
            Tirar dúvidas sobre o app
          </Button>
        </div>
      </div>
    </section>
  )
}
