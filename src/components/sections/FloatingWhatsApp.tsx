import { useEffect, useState } from 'react'
import { waLink, waMessages } from '../../lib/whatsapp'
import { cn } from '../../lib/cn'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/** Botão flutuante: aparece depois da primeira dobra, para não competir com o CTA do hero. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={waLink(waMessages.agendar)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className={cn(
        'group fixed bottom-[max(1.25rem,calc(env(safe-area-inset-bottom,0px)+0.75rem))] right-[max(1.25rem,calc(env(safe-area-inset-right,0px)+0.75rem))] z-30 flex h-14 items-center gap-2 rounded-full bg-pine pl-4 pr-4 text-white shadow-[0_14px_40px_-10px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition-all duration-500 hover:bg-pine-hover sm:pr-5',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
      )}
      tabIndex={visible ? 0 : -1}
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">Agendar</span>
    </a>
  )
}
