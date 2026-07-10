import { useRef } from 'react'
import type { RefObject } from 'react'
import { motion } from 'framer-motion'
import { useCountUp } from 'react-countup'
import { Accessibility, Gauge, Search, Layers, Wand2, Radar } from 'lucide-react'
import { SpotlightCard } from './SpotlightCard'
import { ScoreRing } from '@/components/ui/ScoreRing'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
}

export function BentoFeatures() {
  const lighthouseRef = useRef<HTMLSpanElement>(null)
  useCountUp({
    ref: lighthouseRef as RefObject<HTMLElement>,
    end: 97,
    duration: 1.6,
    enableScrollSpy: true,
    scrollSpyOnce: true,
  })

  return (
    <section className="px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-accent-soft)]">
          Everything in one scan
        </p>
        <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
          Four disciplines. One report.
        </h2>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="sm:col-span-4"
        >
          <SpotlightCard className="flex h-full flex-col justify-between p-8">
            <div>
              <Accessibility className="h-5 w-5 text-[var(--color-accent-soft)]" aria-hidden="true" />
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold">
                Accessibility that catches what tools miss
              </h3>
              <p className="mt-2 max-w-md text-sm text-[var(--color-text-secondary)]">
                Contrast ratios, focus order, ARIA correctness and keyboard traps — explained in
                plain language, not just flagged.
              </p>
            </div>
            <div className="mt-8 flex gap-6">
              <ScoreRing score={94} label="Contrast" size={64} />
              <ScoreRing score={88} label="ARIA" size={64} />
              <ScoreRing score={76} label="Keyboard nav" size={64} />
            </div>
          </SpotlightCard>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="sm:col-span-2"
        >
          <SpotlightCard className="flex h-full flex-col justify-between p-8">
            <Gauge className="h-5 w-5 text-[var(--color-accent-soft)]" aria-hidden="true" />
            <div>
              <p className="font-[family-name:var(--font-mono)] text-4xl font-semibold text-[var(--color-text-primary)]">
                <span ref={lighthouseRef}>0</span>
              </p>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Avg. Lighthouse performance score after AI redesign
              </p>
            </div>
          </SpotlightCard>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="sm:col-span-2"
        >
          <SpotlightCard className="flex h-full flex-col gap-4 p-8">
            <Search className="h-5 w-5 text-[var(--color-accent-soft)]" aria-hidden="true" />
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
              SEO that maps to rankings
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Metadata, structured data, and crawlability — prioritized by real search impact.
            </p>
          </SpotlightCard>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="sm:col-span-2"
        >
          <SpotlightCard className="flex h-full flex-col gap-4 p-8">
            <Layers className="h-5 w-5 text-[var(--color-accent-soft)]" aria-hidden="true" />
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
              UX flow, mapped
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Friction points and hierarchy issues surfaced with the "why," not just the "what."
            </p>
          </SpotlightCard>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="sm:col-span-2"
        >
          <SpotlightCard className="flex h-full flex-col gap-4 p-8">
            <div className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-[var(--color-accent-soft)]" aria-hidden="true" />
              <Radar className="h-4 w-4 text-[var(--color-text-tertiary)]" aria-hidden="true" />
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
              A redesign, not just a report
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Every fix is applied to a working preview you can compare side-by-side.
            </p>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
