import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'outline' | 'outline-light' | 'link'

const styles: Record<Variant, string> = {
  primary:
    'bg-pine text-white hover:bg-pine-hover shadow-[0_10px_30px_-12px_rgba(21,94,96,0.9)] hover:shadow-[0_14px_34px_-12px_rgba(52,127,124,0.9)]',
  outline: 'border border-sage/30 text-bone hover:border-sage/70 hover:bg-white/[0.04]',
  'outline-light': 'border border-ink/25 text-ink hover:border-ink/60 hover:bg-ink/[0.04]',
  link: 'text-sage underline-offset-4 hover:underline px-0 py-0',
}

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  icon?: ReactNode
  external?: boolean
  arrow?: boolean
}

/** Todos os botões da página são links reais (WhatsApp, âncoras ou Instagram). */
export function Button({ variant = 'primary', icon, external, arrow, className, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-full text-[0.95rem] font-semibold transition-all duration-300 active:scale-[0.98]',
        variant !== 'link' && 'min-h-12 px-6 py-3',
        styles[variant],
        className,
      )}
    >
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
      {external && <span className="sr-only">(abre em nova aba)</span>}
    </a>
  )
}
