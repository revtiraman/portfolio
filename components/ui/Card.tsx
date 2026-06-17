import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  glow?: 'cyan' | 'amber' | 'none'
  hover?: boolean
  as?: 'div' | 'article' | 'section'
}

export function Card({
  children,
  className,
  glow = 'none',
  hover = true,
  as: Tag = 'div',
}: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-xl border border-border bg-surface p-6 transition-all duration-300',
        hover && 'hover:border-border-hi hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)]',
        glow === 'cyan' && 'glow-cyan',
        glow === 'amber' && 'glow-amber',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
