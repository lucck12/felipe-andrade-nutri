import { cn } from '../../lib/cn'

interface Props {
  eyebrow: string
  title: React.ReactNode
  intro?: React.ReactNode
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
  id?: string
  className?: string
}

export function SectionHeader({ eyebrow, title, intro, tone = 'dark', align = 'left', id, className }: Props) {
  return (
    <header className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center', className)}>
      <p className={cn('eyebrow', tone === 'dark' ? 'text-sage' : 'text-pine')}>{eyebrow}</p>
      <h2
        id={id}
        className={cn(
          'font-display text-[clamp(2rem,4.2vw,3.15rem)] font-light leading-[1.08] tracking-[-0.01em]',
          tone === 'dark' ? 'text-bone' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn('max-w-xl text-[1.05rem] leading-relaxed', tone === 'dark' ? 'text-mist' : 'text-slate')}>{intro}</p>
      )}
    </header>
  )
}
