import { cn } from '../../lib/cn'

/** Linha de equilíbrio (homeostase): elemento gráfico discreto que se repete na identidade. */
export function Wave({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 24" aria-hidden className={cn('h-6 w-60', className)} fill="none">
      <path
        d="M0 12c10 0 10-9 20-9s10 18 20 18 10-18 20-18 10 18 20 18 10-9 20-9h140"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  )
}
