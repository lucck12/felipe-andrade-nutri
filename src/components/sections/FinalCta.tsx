import { useState } from 'react'
import { Send } from 'lucide-react'
import { photos, profile } from '../../data/content'
import { waLink, waMessages } from '../../lib/whatsapp'
import { Photo } from '../ui/Photo'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/**
 * Formulário rápido: não envia dados para nenhum servidor.
 * Ele monta uma mensagem e abre a conversa no WhatsApp com o texto preenchido.
 */
function QuickForm() {
  const [name, setName] = useState('')
  const [modality, setModality] = useState('Presencial')
  const [goal, setGoal] = useState('')
  const [error, setError] = useState('')
  const [sentLink, setSentLink] = useState<string | null>(null)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2) {
      setError('Informe seu nome para Felipe saber com quem está falando.')
      return
    }
    setError('')
    const msg = [
      `Olá, Felipe! Meu nome é ${name.trim()}.`,
      `Gostaria de agendar uma consulta (${modality.toLowerCase()}).`,
      goal.trim() ? `Meu objetivo: ${goal.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' ')
    const link = waLink(msg)
    setSentLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4 rounded-[4px] bg-ink/60 p-6 ring-1 ring-white/[0.08] backdrop-blur sm:p-7" aria-labelledby="form-title">
      <p id="form-title" className="font-display text-xl text-bone">
        Prefere já deixar a mensagem pronta?
      </p>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cta-name" className="text-sm text-bone/85">
          Seu nome
        </label>
        <input
          id="cta-name"
          name="name"
          autoComplete="given-name"
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? 'cta-error' : undefined}
          className="field"
          placeholder="Como você gostaria de ser chamado(a)"
        />
        {error && (
          <p id="cta-error" role="alert" className="text-sm text-[#f3b7a8]">
            {error}
          </p>
        )}
      </div>
      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm text-bone/85">Modalidade</legend>
        <div className="grid grid-cols-2 gap-2">
          {['Presencial', 'Online'].map((m) => (
            <label key={m} className="choice">
              <input type="radio" id={`cta-mod-${m}`} name="modality" value={m} checked={modality === m} onChange={() => setModality(m)} className="sr-only" />
              <span>{m}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cta-goal" className="text-sm text-bone/85">
          Objetivo <span className="text-bone/70">(opcional)</span>
        </label>
        <textarea id="cta-goal" name="goal" rows={2} maxLength={400} value={goal} onChange={(e) => setGoal(e.target.value)} className="field resize-none" placeholder="Ex.: melhorar exames, emagrecer, organizar a alimentação" />
      </div>
      <button type="submit" className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pine px-6 font-semibold text-white transition hover:bg-pine-hover active:scale-[0.98]">
        <Send aria-hidden className="h-4 w-4" />
        Continuar no WhatsApp
      </button>
      <p className="text-xs leading-relaxed text-bone/70" aria-live="polite">
        {sentLink ? (
          <>
            Se a conversa não abriu,{' '}
            <a href={sentLink} target="_blank" rel="noopener noreferrer" className="text-sage underline underline-offset-4">
              toque aqui para abrir o WhatsApp
            </a>
            .
          </>
        ) : (
          'Nenhum dado é armazenado neste site. A mensagem é aberta direto no seu WhatsApp.'
        )}
      </p>
    </form>
  )
}

export function FinalCta() {
  return (
    <section id="agendar" aria-labelledby="cta-title" className="relative overflow-hidden bg-pine">
      <svg aria-hidden viewBox="0 0 800 800" className="pointer-events-none absolute -left-40 -top-40 h-[50rem] w-[50rem] text-white opacity-[0.07]">
        {[120, 200, 280, 360].map((r) => (
          <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="currentColor" strokeWidth="1" />
        ))}
      </svg>
      <div className="gutter relative mx-auto grid max-w-site items-center gap-10 sm:gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div className="min-w-0">
          <div className="flex items-center gap-5">
            <div className="h-24 w-20 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-white/20">
              <Photo src={photos.cta} alt="Felipe Andrade" placeholder="foto de Felipe" compact position="48% 25%" />
            </div>
            <p className="text-sm leading-snug text-white/80">
              {profile.name}
              <br />
              Nutricionista · {profile.city} e online
            </p>
          </div>
          <h2 id="cta-title" className="mt-8 max-w-xl font-display text-[clamp(2.2rem,4.8vw,3.6rem)] font-light leading-[1.05] tracking-[-0.01em] text-white">
            Cuide da sua saúde com uma estratégia nutricional <em className="text-sage">pensada para você.</em>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
            Conte um pouco sobre você e o que deseja cuidar. A primeira conversa já é o começo do acompanhamento.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={waLink(waMessages.agendar)} external className="bg-white !text-pine shadow-none hover:bg-bone">
              Agendar minha consulta
            </Button>
            <Button href={waLink(waMessages.duvida)} external variant="outline" icon={<WhatsAppIcon className="h-5 w-5" />} className="border-white/40 text-white hover:border-white">
              Falar pelo WhatsApp
            </Button>
          </div>
        </div>
        <QuickForm />
      </div>
    </section>
  )
}
