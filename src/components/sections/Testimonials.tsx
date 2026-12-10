import { useRef } from 'react'
import { ChefHat, ChevronLeft, ChevronRight, Instagram, Lightbulb, Quote, Sprout, Star } from 'lucide-react'
import { profile, testimonials } from '../../data/content'
import { SectionHeader } from '../ui/SectionHeader'
import { Button } from '../ui/Button'

const instagramTopics = [
  { icon: Lightbulb, title: 'Dicas de alimentação', text: 'Orientações práticas para o dia a dia' },
  { icon: Sprout, title: 'Estilo de vida', text: 'Ideias para uma rotina mais equilibrada' },
  { icon: ChefHat, title: 'Receitas', text: 'Gostosas, saudáveis e fáceis de fazer' },
]

export function Testimonials() {
  const track = useRef<HTMLUListElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 24), behavior: 'smooth' })
  }

  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title" className="bg-ink">
      <div className="gutter mx-auto max-w-site py-14 sm:py-20 lg:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          <SectionHeader
            id="depoimentos-title"
            eyebrow="Experiências dos pacientes"
            title={
              <>
                Quem passou pelo acompanhamento <em className="text-sage">conta como foi</em>
              </>
            }
            intro="Avaliações reais deixadas por pacientes no Google, todas com 5 estrelas."
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mist md:hidden">Deslize para ver mais →</p>
          <div className="hidden gap-2 md:flex" aria-label="Navegar pelos depoimentos" role="group">
            <button type="button" onClick={() => scroll(-1)} className="carousel-btn" aria-label="Depoimento anterior">
              <ChevronLeft aria-hidden className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} className="carousel-btn" aria-label="Próximo depoimento">
              <ChevronRight aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          tabIndex={0}
          className="no-scrollbar relative -mx-4 mt-5 flex snap-x snap-mandatory gap-3 sm:mt-12 sm:gap-6 overflow-x-auto scroll-px-4 px-4 pb-2"
          aria-label="Depoimentos"
        >
          {testimonials.map((t) => (
            <li key={t.name} className="testimonial-card">
              <div className="hidden items-start justify-between gap-4 sm:flex">
                <Quote aria-hidden className="h-8 w-8 text-teal" strokeWidth={1.2} />
                {t.example && (
                  <span className="rounded-sm border border-dashed border-sage/40 px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-sage">
                    Exemplo
                  </span>
                )}
              </div>
              <div className="flex gap-0.5 text-sage sm:mt-5" role="img" aria-label="Avaliação: 5 de 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} aria-hidden className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-3 font-display text-[1rem] font-light leading-relaxed text-bone sm:mt-4 sm:text-[1.2rem]">“{t.text}”</blockquote>
              <footer className="mt-auto flex items-center gap-3 pt-5 sm:pt-8">
                {t.photo ? (
                  <img src={t.photo} alt="" loading="lazy" className="h-9 w-9 rounded-full object-cover sm:h-11 sm:w-11" />
                ) : (
                  <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-card font-display text-sage sm:h-11 sm:w-11 sm:text-lg">
                    {t.name.charAt(0)}
                  </span>
                )}
                <span>
                  <cite className="block font-semibold not-italic text-bone">{t.name}</cite>
                  {t.context && <span className="text-sm text-mist">{t.context}</span>}
                </span>
              </footer>
            </li>
          ))}
        </ul>

        {/* Instagram em destaque */}
        <div className="relative mt-8 overflow-hidden rounded-[6px] sm:mt-16 bg-deep ring-1 ring-white/[0.06]">
          <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -right-28 -top-28 h-[24rem] w-[24rem] text-teal opacity-30">
            {[70, 110, 150, 190].map((r) => (
              <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="0.75" />
            ))}
          </svg>
          <div className="relative grid gap-6 p-5 sm:gap-10 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-14 lg:p-12">
            <div className="flex flex-col items-start">
              <span className="hidden h-14 w-14 place-items-center rounded-full bg-pine sm:grid">
                <Instagram aria-hidden className="h-6 w-6 text-white" />
              </span>
              <p className="text-sm font-semibold text-sage sm:mt-6">{profile.instagramHandle}</p>
              <h3 className="mt-2 font-display text-[clamp(1.45rem,3vw,2.3rem)] font-light leading-tight text-bone">
                Conteúdo para levar a nutrição <em className="text-sage">para o seu dia a dia</em>
              </h3>
              <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-mist sm:mt-4 sm:text-base">{profile.instagramBlurb}</p>
              <Button href={profile.instagramUrl} external icon={<Instagram aria-hidden className="h-4 w-4" />} className="mt-5 sm:mt-8">
                Seguir no Instagram
              </Button>
            </div>
            <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
              {instagramTopics.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <a
                    href={profile.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col items-center rounded-[4px] border border-white/[0.07] bg-ink/60 p-3 text-center transition sm:items-start sm:p-6 sm:text-left hover:-translate-y-1 hover:border-sage/40"
                  >
                    <Icon aria-hidden className="h-7 w-7 text-sage" strokeWidth={1.4} />
                    <span className="mt-3 font-display text-[0.95rem] leading-tight text-bone sm:mt-8 sm:text-xl">{title}</span>
                    <span className="mt-2 hidden text-sm leading-relaxed text-mist sm:block">{text}</span>
                    <span className="mt-6 hidden text-xs font-semibold uppercase tracking-[0.14em] text-sage/80 transition group-hover:text-sage sm:block">
                      Ver no Instagram →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
