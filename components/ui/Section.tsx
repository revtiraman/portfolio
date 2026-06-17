import { cn } from '@/lib/utils'

interface SectionProps {
  children: React.ReactNode
  id?: string
  className?: string
  label?: string         // small eyebrow label above the heading
  heading?: string
  subheading?: string
}

export function Section({ children, id, className, label, heading, subheading }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('py-24 px-4 sm:px-6 lg:px-8', className)}
    >
      <div className="mx-auto max-w-7xl">
        {(label || heading || subheading) && (
          <div className="mb-14">
            {label && (
              <p className="font-mono text-[10px] text-cyan uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                <span className="inline-block w-6 h-px bg-cyan" />
                {label}
              </p>
            )}
            {heading && (
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text">
                {heading}
              </h2>
            )}
            {subheading && (
              <p className="mt-4 text-text-sub text-base sm:text-lg max-w-2xl leading-relaxed">
                {subheading}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
