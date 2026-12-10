import { services, steps } from '../../data/content'

/** Como funciona: faixa curta com as 4 etapas (só o título) e os recursos do atendimento. */
export function Process() {
  return (
    <section id="abordagem" aria-labelledby="abordagem-title" className="section-light">
      <div className="gutter mx-auto max-w-site py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="abordagem-title" className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-tight text-ink">
            Como funciona, <em className="text-teal">em 4 etapas</em>
          </h2>
          <p className="text-sm text-slate">A estratégia é revista ao longo de todo o caminho.</p>
        </div>

        <ol className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] bg-ink/10 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex items-center gap-2.5 bg-bone p-3.5 sm:gap-4 sm:p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display text-sage tabular-nums sm:h-10 sm:w-10">
                {i + 1}
              </span>
              <span className="min-w-0 hyphens-auto break-words text-[0.88rem] font-semibold leading-snug text-ink sm:text-base">{step.title}</span>
            </li>
          ))}
        </ol>

        <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate">
          <span className="font-semibold text-pine">Recursos:</span>
          {services.map((s, i) => (
            <span key={s.id}>
              {s.title}
              {i < services.length - 1 && <span aria-hidden className="ml-2 text-teal">·</span>}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
