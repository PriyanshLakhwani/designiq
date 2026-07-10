import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { PointerEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { buttonVariants } from '@/components/ui/button-variants'
import { cn } from '@/utils/cn'

const MOCK_TREND = [58, 63, 61, 68, 72, 70, 76, 81, 79, 85, 88, 91]

export function DashboardPreviewTease() {
  const ref = useRef<HTMLDivElement>(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 })

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * 8)
    rotateX.set(py * -8)
  }

  const handlePointerLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <section className="px-6 py-28 sm:py-36" style={{ perspective: 1400 }}>
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-accent-soft)]">
          The dashboard
        </p>
        <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
          Every scan, watched over time
        </h2>
      </div>

      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        className="glass-panel noise-overlay relative mx-auto mt-16 max-w-4xl overflow-hidden rounded-[var(--radius-xl)] shadow-[0_60px_140px_-40px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-6 py-4">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </div>
          <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-text-tertiary)]">
            app.designiq.com/dashboard
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 p-8 sm:grid-cols-3">
          <div className="flex items-center justify-around rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/[0.02] py-6 sm:col-span-1">
            <ScoreRing score={91} label="Overall" size={72} />
          </div>
          <div className="flex items-end gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/[0.02] p-6 sm:col-span-2">
            {MOCK_TREND.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-[var(--color-accent)]/70 to-[var(--color-accent-soft)]/40"
                style={{ height: `${v}%` }}
              />
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-canvas)] to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
          <Link
            to="/signup"
            className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'pointer-events-auto')}
          >
            Unlock your dashboard
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
