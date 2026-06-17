import { cn } from '@/lib/utils'

type BadgeVariant = 'deployed' | 'active' | 'benchmarked' | 'live' | 'research' | 'industry'

const variantStyles: Record<BadgeVariant, string> = {
  deployed:    'border-green/30 text-green bg-green/8',
  active:      'border-cyan/30 text-cyan bg-cyan/8',
  benchmarked: 'border-amber/30 text-amber bg-amber/8',
  live:        'border-green/30 text-green bg-green/8',
  research:    'border-amber/30 text-amber bg-amber/8',
  industry:    'border-cyan/30 text-cyan bg-cyan/8',
}

const dotStyles: Record<BadgeVariant, string> = {
  deployed:    'bg-green',
  active:      'bg-cyan',
  benchmarked: 'bg-amber',
  live:        'bg-green',
  research:    'bg-amber',
  industry:    'bg-cyan',
}

interface BadgeProps {
  variant?: BadgeVariant
  label: string
  pulse?: boolean
  className?: string
}

export function Badge({ variant = 'active', label, pulse = true, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded border font-mono text-[10px] tracking-widest uppercase',
        variantStyles[variant],
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
        {pulse && (
          <span
            className={cn(
              'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
              dotStyles[variant],
            )}
          />
        )}
        <span className={cn('relative inline-flex rounded-full h-1.5 w-1.5', dotStyles[variant])} />
      </span>
      {label}
    </span>
  )
}
