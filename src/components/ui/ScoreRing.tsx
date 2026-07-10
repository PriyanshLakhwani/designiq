import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { motion } from 'framer-motion'
import { useCountUp } from 'react-countup'
import { cn } from '@/utils/cn'

export interface ScoreRingProps {
  score: number // 0-100
  label: string
  size?: number
  delay?: number
  className?: string
}

function scoreColor(score: number) {
  if (score >= 85) return 'var(--color-success)'
  if (score >= 60) return 'var(--color-warning)'
  return 'var(--color-error)'
}

/**
 * Circular progress ring that animates its sweep and counts up the number
 * simultaneously. Used for Accessibility / Performance / SEO / UX scores
 * everywhere in the product so the "reading" of a score never changes shape.
 *
 * Uses react-countup's `useCountUp` hook (a plain named export) rather than
 * its default-exported `<CountUp>` component. The default export requires
 * CJS→ESM interop; once ScoreRing gets pulled into a Rollup-generated
 * shared chunk (it's used from Landing, Dashboard, and Report — each its
 * own async route chunk), that interop's `.default` unwrap has to survive
 * being re-exported across chunk boundaries, which is exactly the kind of
 * indirection that broke here. The hook has no default export involved at
 * all, so there's nothing for chunk-splitting to get wrong.
 */
export function ScoreRing({ score, label, size = 96, delay = 0, className }: ScoreRingProps) {
  const [animate, setAnimate] = useState(false)
  const countRef = useRef<HTMLSpanElement>(null)
  const { start } = useCountUp({
    ref: countRef as RefObject<HTMLElement>,
    end: score,
    duration: 1.4,
    startOnMount: false,
  })
  const stroke = size * 0.09
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const color = scoreColor(score)

  useEffect(() => {
    const t = setTimeout(() => {
      setAnimate(true)
      start()
    }, delay * 1000)
    return () => clearTimeout(t)
  }, [delay, start])

  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{
              strokeDashoffset: animate
                ? circumference - (score / 100) * circumference
                : circumference,
            }}
            transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            ref={countRef}
            className="font-[family-name:var(--font-mono)] text-lg font-semibold text-[var(--color-text-primary)]"
          >
            0
          </span>
        </div>
      </div>
      <span className="text-xs font-medium text-[var(--color-text-secondary)]">{label}</span>
    </div>
  )
}
