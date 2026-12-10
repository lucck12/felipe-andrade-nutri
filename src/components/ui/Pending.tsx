import { PencilLine } from 'lucide-react'
import { cn } from '../../lib/cn'

/**
 * Marca visível de conteúdo provisório. Aparece onde falta uma informação real,
 * para que nada inventado seja exibido como fato.
 */
export function Pending({ children, tone = 'dark', className }: { children: React.ReactNode; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-sm border border-dashed px-2 py-0.5 text-[0.8rem] font-medium leading-snug',
        tone === 'dark' ? 'border-sage/40 bg-sage/[0.06] text-sage' : 'border-teal/50 bg-teal/[0.07] text-pine',
        className,
      )}
    >
      <PencilLine aria-hidden className="h-3.5 w-3.5 shrink-0" />
      <span>{children}</span>
    </span>
  )
}
