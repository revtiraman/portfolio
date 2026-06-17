import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  // Base styles
  'inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap',
  {
    variants: {
      variant: {
        primary:
          'bg-cyan text-bg hover:bg-cyan-dim active:scale-[0.97] shadow-[0_0_20px_var(--glow-cyan)] hover:shadow-[0_0_32px_var(--glow-cyan)]',
        ghost:
          'border border-border text-text-sub hover:border-border-hi hover:text-cyan hover:bg-cyan/5 active:scale-[0.97]',
        outline:
          'border border-cyan/30 text-cyan hover:border-cyan hover:bg-cyan/8 active:scale-[0.97]',
        danger:
          'border border-red/30 text-red hover:border-red hover:bg-red/8 active:scale-[0.97]',
      },
      size: {
        sm:  'text-xs px-3 py-1.5 rounded gap-1.5',
        md:  'text-sm px-5 py-2.5 rounded-md',
        lg:  'text-base px-7 py-3.5 rounded-md',
        icon:'p-2 rounded',
      },
    },
    defaultVariants: {
      variant: 'ghost',
      size: 'md',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
)
Button.displayName = 'Button'

export { buttonVariants }
