import { useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface CompareSliderProps {
  before: ReactNode
  after: ReactNode
  beforeLabel?: string
  afterLabel?: string
  className?: string
}

export function CompareSlider({
  before,
  after,
  beforeLabel = 'Original',
  afterLabel = 'AI Redesign',
  className,
}: CompareSliderProps) {
  const [percent, setPercent] = useState(50)

  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full select-none overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)]',
        className
      )}
    >
      <div className="absolute inset-0">{before}</div>
      <span className="absolute left-4 top-4 z-10 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
        {beforeLabel}
      </span>

      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>
        {after}
        <span className="absolute right-4 top-4 z-10 rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-medium text-white">
          {afterLabel}
        </span>
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 z-20 flex items-center"
        style={{ left: `calc(${percent}% - 1px)` }}
      >
        <div className="h-full w-0.5 bg-white/70 shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
        <div className="absolute flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg">
          <ChevronsLeftRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      <label htmlFor="compare-slider" className="sr-only">
        Comparison position between original and AI redesign
      </label>
      <input
        id="compare-slider"
        type="range"
        min={0}
        max={100}
        value={percent}
        onChange={(e) => setPercent(Number(e.target.value))}
        className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}
