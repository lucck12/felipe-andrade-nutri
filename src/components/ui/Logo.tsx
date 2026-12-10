import { cn } from '../../lib/cn'

/** Logotipo oficial (versão clara, para fundos escuros). */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/images/logo-felipe-andrade-claro.webp"
      alt="Felipe Andrade Nutricionista"
      width={566}
      height={226}
      className={cn('h-14 w-auto sm:h-16', className)}
      decoding="async"
    />
  )
}
