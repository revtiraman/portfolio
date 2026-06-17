import { cn } from '@/lib/utils'

interface TagProps {
  children: React.ReactNode
  className?: string
  highlighted?: boolean
}

export function Tag({ children, className, highlighted }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono border transition-all duration-150',
        highlighted
          ? 'border-cyan/40 text-cyan bg-cyan/10'
          : 'border-border text-text-sub bg-surface2 hover:border-border-hi hover:text-text',
        className,
      )}
    >
      {children}
    </span>
  )
}
