import type { HTMLAttributes, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none',
  {
    variants: {
      tone: {
        neutral:
          'border-[var(--color-border)] bg-white/5 text-[var(--color-text-secondary)]',
        accent:
          'border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 text-[var(--color-accent-soft)]',
        success:
          'border-[var(--color-success)]/30 bg-[var(--color-success)]/10 text-[var(--color-success)]',
        warning:
          'border-[var(--color-warning)]/30 bg-[var(--color-warning)]/10 text-[var(--color-warning)]',
        error:
          'border-[var(--color-error)]/30 bg-[var(--color-error)]/10 text-[var(--color-error)]',
      },
    },
    defaultVariants: {
      tone: 'neutral',
    },
  }
)

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  children: ReactNode
  dot?: boolean
}

export function Badge({ className, tone, dot = false, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            tone === 'success' && 'bg-[var(--color-success)]',
            tone === 'warning' && 'bg-[var(--color-warning)]',
            tone === 'error' && 'bg-[var(--color-error)]',
            tone === 'accent' && 'bg-[var(--color-accent-soft)]',
            (!tone || tone === 'neutral') && 'bg-[var(--color-text-tertiary)]'
          )}
        />
      )}
      {children}
    </span>
  )
}
