import { ImageIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

interface Props {
  src?: string
  alt: string
  /** Texto do espaço reservado enquanto não houver foto real. */
  placeholder: string
  className?: string
  priority?: boolean
  tone?: 'dark' | 'light'
  sizes?: string
  /** Versão pequena (avatar): só o monograma, sem rótulo. */
  compact?: boolean
  /** object-position da foto (enquadramento). */
  position?: string
  /** 'contain' para logotipos. */
  fit?: 'cover' | 'contain'
}

/**
 * Foto com espaço reservado identificado. Sem `src`, renderiza um painel discreto
 * com a indicação "Foto provisória", nunca uma imagem de banco no lugar do profissional.
 */
export function Photo({ src, alt, placeholder, className, priority, tone = 'dark', compact, position, fit = 'cover' }: Props) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        style={position ? { objectPosition: position } : undefined}
        className={cn('h-full w-full', fit === 'contain' ? 'object-contain' : 'object-cover', className)}
      />
    )
  }
  if (compact) {
    return (
      <div
        role="img"
        aria-label={`Espaço reservado: ${placeholder}`}
        title="Foto provisória"
        className={cn('grid h-full w-full place-items-center bg-card font-display text-xl italic text-sage', className)}
      >
        fa
      </div>
    )
  }
  return (
    <div
      role="img"
      aria-label={`Espaço reservado: ${placeholder}`}
      className={cn(
        'photo-placeholder relative flex h-full w-full items-end overflow-hidden',
        tone === 'dark' ? 'bg-card text-sage' : 'bg-[#d9ddd6] text-pine',
        className,
      )}
    >
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.5]" preserveAspectRatio="none">
        <defs>
          <pattern id={`ph-${tone}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="currentColor" strokeOpacity="0.09" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#ph-${tone})`} />
      </svg>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[12%] mx-auto select-none text-center font-display text-[clamp(5rem,14vw,11rem)] font-light italic leading-none opacity-[0.10]"
      >
        FA
      </span>
      <span className="relative m-4 inline-flex items-center gap-2 rounded-sm border border-dashed border-current bg-black/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] backdrop-blur-sm">
        <ImageIcon aria-hidden className="h-3.5 w-3.5" />
        Foto provisória · {placeholder}
      </span>
    </div>
  )
}
