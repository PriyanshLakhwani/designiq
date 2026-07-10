import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  interactive?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

/**
 * The single glass surface used everywhere: dashboard cards, the browser
 * mockup, modals. Keeping it in one component is what keeps the "glass"
 * language consistent instead of every screen inventing its own blur.
 */
export function GlassPanel({
  className,
  interactive = false,
  padding = 'md',
  children,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        'glass-panel rounded-[var(--radius-lg)]',
        paddingMap[padding],
        interactive &&
          'transition-[border-color,transform] duration-300 ease-[var(--ease-out-soft)] hover:border-[var(--color-border-strong)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
