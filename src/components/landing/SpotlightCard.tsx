import { useRef } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

/**
 * A glass card whose highlight follows the pointer via CSS custom
 * properties (--x/--y), updated on the raw DOM node — no re-renders per
 * mouse move. Used for Bento feature tiles so hovering feels alive
 * without costing animation performance.
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--x', `${e.clientX - rect.left}px`)
    node.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={cn(
        'group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white/[0.02] transition-colors duration-300 hover:border-[var(--color-border-strong)]',
        className
      )}
      style={{ ['--x' as string]: '50%', ['--y' as string]: '50%' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--x) var(--y), rgba(139,125,255,0.14), transparent 70%)',
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
