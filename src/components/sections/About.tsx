import { GraduationCap, Info, Instagram } from 'lucide-react'
import { education, profile } from '../../data/content'
import { waLink, waMessages } from '../../lib/whatsapp'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Pending } from '../ui/Pending'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const fields = ['Saúde metabólica', 'Emagrecimento', 'Doenças crônicas', 'Condições autoimunes', 'Nutrição integrativa']

/** Quem é Felipe Andrade + experiência e formação acadêmica, numa seção só. */
export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative bg-deep">
      <div className="gutter mx-auto grid max-w-site items-start gap-10 py-14 sm:gap-12 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        {/* Foto com o Dr. Lair Ribeiro */}
        <figure className="reveal relative mx-auto w-full max-w-[13rem] sm:max-w-sm lg:sticky lg:top-28 lg:max-w-none">
          <div className="overflow-hidden rounded-[4px] bg-card ring-1 ring-white/[0.06]">
            <img
              src="/images/felipe-lair-ribeiro.webp"
              alt="Felipe Andrade ao lado do Dr. Lair Ribeiro"
              width={603}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-bone/75">
            <span>Felipe com o Dr. Lair Ribeiro</span>
            <span>{profile.crn ?? 'CRN-4 · a inserir'}</span>
          </figcaption>
        </figure>

        <div className="min-w-0">
          <p className="eyebrow text-sage">Conheça Felipe Andrade</p>
          <h2 id="sobre-title" className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-light leading-[1.05] tracking-[-0.01em] text-bone">
            Ciência na conduta, <em className="text-sage">escuta</em> na consulta.
          </h2>

          <div className="mt-6 flex max-w-[38rem] flex-col gap-4 text-[1.02rem] leading-relaxed text-bone/80 sm:mt-8 sm:text-[1.05rem]">
            <p>
              Sou Felipe Andrade, nutricionista. Ao longo da minha trajetória, já atendi mais de duas mil pessoas,
              homens e mulheres com objetivos e histórias de saúde diferentes.
            </p>
            <p>
              Atendo presencialmente em {profile.city}, com agendamento, e online para outras cidades.
            </p>
          </div>

          {/* Números */}
          <dl className="mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-[4px] bg-white/[0.07]">
            <div className="bg-deep py-4 pr-4">
              <dt className="sr-only">Pessoas atendidas</dt>
              <dd className="font-display text-[2.6rem] font-extralight leading-none text-bone tabular-nums sm:text-5xl">{profile.patientsServed}</dd>
              <dd className="mt-2 text-sm text-mist">pessoas atendidas</dd>
            </div>
            <div className="bg-deep py-4 pl-5">
              <dt className="sr-only">Experiência</dt>
              <dd className="font-display text-[2.6rem] font-extralight leading-none text-bone tabular-nums sm:text-5xl">{profile.yearsOfPractice}</dd>
              <dd className="mt-2 text-sm text-mist">anos de experiência</dd>
            </div>
          </dl>

          <ul aria-label="Áreas de atuação" className="mt-7 flex flex-wrap gap-2">
            {fields.map((f) => (
              <li key={f} className="rounded-full border border-sage/20 px-3.5 py-1.5 text-sm text-sage">
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex max-w-md items-start gap-2 text-xs leading-relaxed text-mist">
            <Info aria-hidden className="mt-px h-3.5 w-3.5 shrink-0 text-sage" />
            A nutrição complementa o acompanhamento médico e não o substitui. Não há promessa de cura ou de resultado garantido.
          </p>

          {/* Formação */}
          <h3 className="mt-10 flex items-center gap-3 font-display text-2xl font-light text-bone sm:mt-12 sm:text-3xl">
            <GraduationCap aria-hidden className="h-6 w-6 text-sage" strokeWidth={1.4} />
            Formação acadêmica
          </h3>
          <ol className="relative mt-6 flex flex-col gap-6 border-l border-white/10 pl-7 sm:mt-8 sm:gap-8">
            {education.map((item) => {
              const done = item.status === 'Concluído'
              return (
                <li key={item.title} className="relative">
                  <span
                    aria-hidden
                    className={cn(
                      'absolute -left-[2.1rem] top-1.5 h-3 w-3 rounded-full ring-4 ring-deep',
                      done ? 'bg-sage' : 'border border-dashed border-sage bg-deep',
                    )}
                  />
                  <p className={cn('text-xs font-semibold uppercase tracking-[0.16em]', done ? 'text-sage' : 'text-mist')}>{item.status}</p>
                  <p className="mt-1.5 text-[1.05rem] leading-snug text-bone sm:text-lg">{item.title}</p>
                  {item.note && <p className="mt-1.5 max-w-md text-[0.95rem] leading-relaxed text-sage">{item.note}</p>}
                </li>
              )
            })}
          </ol>
          {!profile.crn && (
            <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-mist">
              Registro profissional: <Pending>Inserir número do CRN-4</Pending>
            </p>
          )}

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={waLink(waMessages.agendar)} external icon={<WhatsAppIcon className="h-5 w-5" />}>
              Agendar com Felipe
            </Button>
            <Button href={profile.instagramUrl} external variant="outline" icon={<Instagram aria-hidden className="h-4 w-4" />}>
              {profile.instagramHandle}
            </Button>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mist">{profile.instagramBlurb}</p>
        </div>
      </div>
    </section>
  )
}
