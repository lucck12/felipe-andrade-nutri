import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../../data/content'
import { waLink, waMessages } from '../../lib/whatsapp'
import { cn } from '../../lib/cn'
import { Logo } from '../ui/Logo'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Fecha o menu e só então rola até a seção (com o menu aberto a rolagem da página fica travada).
  const goTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setOpen(false)
    window.setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  return (
    <>
    <header
      className={cn(
        'sticky top-[env(safe-area-inset-top,0px)] z-40 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || open ? 'border-b border-white/[0.06] bg-ink/90 backdrop-blur-md' : 'border-b border-transparent bg-ink',
      )}
    >
      <div className="gutter mx-auto flex h-[4.5rem] max-w-site items-center justify-between gap-6 sm:h-[5.5rem]">
        <a href="#inicio" className="shrink-0 rounded-sm" aria-label="Felipe Andrade, nutricionista. Voltar ao início">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link text-[0.92rem] font-medium text-bone/80 transition-colors hover:text-bone">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink(waMessages.agendar)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-pine px-5 text-sm font-semibold text-white transition hover:bg-pine-hover sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar consulta
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-bone transition hover:border-sage/50 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

    </header>

      <div
        id="menu-mobile"
        hidden={!open}
        className="gutter fixed inset-x-0 bottom-0 z-40 top-[calc(4.5rem+env(safe-area-inset-top,0px))] sm:top-[calc(5.5rem+env(safe-area-inset-top,0px))] overflow-y-auto border-t border-white/[0.06] bg-ink pb-[max(2rem,env(safe-area-inset-bottom,0px))] lg:hidden"
      >
        <nav aria-label="Menu móvel" className="mx-auto flex max-w-site flex-col pt-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => goTo(e, item.href)}
              className="flex items-center justify-between border-b border-white/[0.06] py-5 font-display text-2xl font-light text-bone transition-colors hover:text-sage"
            >
              {item.label}
            </a>
          ))}
          <a
            href={waLink(waMessages.agendar)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pine px-6 font-semibold text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Agende sua consulta
          </a>
        </nav>
      </div>
    </>
  )
}
