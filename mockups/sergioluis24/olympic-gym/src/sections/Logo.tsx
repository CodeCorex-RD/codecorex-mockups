// Logotipo PROVISIONAL (tipográfico, sin anillos olímpicos: marca del COI). Se sustituye por el del cliente.
import { cn } from './ui'

export function Logo({ grande = false, className }: { grande?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={cn('inline-flex flex-col leading-none', className)}>
      <span className={cn('display uppercase', grande ? 'text-5xl' : 'text-lg')}>Olympic Gym</span>
      <span className={cn('lane mt-1', grande ? 'mt-3' : 'h-1.5')} />
    </span>
  )
}
