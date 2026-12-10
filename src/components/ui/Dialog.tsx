import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '../../lib/cn'

interface Props {
  open: boolean
  onClose: () => void
  label: string
  children: React.ReactNode
  className?: string
}

/** Modal acessível baseado no elemento nativo <dialog> (foco preso, ESC fecha). */
export function Dialog({ open, onClose, label, children, className }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={cn(
        'm-auto max-h-[90dvh] w-[min(100%-2rem,56rem)] overflow-auto rounded-md bg-ink p-0 text-bone backdrop:bg-black/75 backdrop:backdrop-blur-sm',
        className,
      )}
    >
      <button
        type="button"
        onClick={onClose}
        className="sticky left-full top-3 z-10 mr-3 mt-3 grid h-10 w-10 place-items-center rounded-full bg-card text-bone transition hover:bg-pine"
        aria-label="Fechar"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
      <div className="-mt-10">{children}</div>
    </dialog>
  )
}
