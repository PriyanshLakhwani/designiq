import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Link2, ScanEye, Accessibility, Gauge, Layers, Search, Sparkles, Wand2 } from 'lucide-react'

const STEPS = [
  { icon: Link2, title: 'Paste a URL', description: 'Any public website — no install, no plugin.' },
  { icon: ScanEye, title: 'Live analysis', description: 'DesignIQ loads and inspects the page in real time.' },
  { icon: Accessibility, title: 'Accessibility', description: 'Contrast, ARIA, keyboard and screen-reader checks.' },
  { icon: Gauge, title: 'Performance', description: 'Load time, Core Web Vitals, render-blocking assets.' },
  { icon: Layers, title: 'UX', description: 'Hierarchy, flow, and friction points in the experience.' },
  { icon: Search, title: 'SEO', description: 'Metadata, structure, and crawlability.' },
  { icon: Sparkles, title: 'AI suggestions', description: 'Prioritized, explained fixes — not just a checklist.' },
  { icon: Wand2, title: 'AI redesign', description: 'A working before/after you can compare instantly.' },
]

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.75', 'end 0.4'],
  })
  const lineHeight = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const lineHeightPercent = useTransform(lineHeight, (v) => `${v * 100}%`)

  return (
    <section className="px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-accent-soft)]">
          The pipeline
        </p>
        <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
          How DesignIQ works
        </h2>
        <p className="mt-4 text-[var(--color-text-secondary)]">
          One URL becomes a full audit and a working redesign in under a minute.
        </p>
      </div>

      <div ref={containerRef} className="relative mx-auto mt-20 max-w-xl">
        <div className="absolute left-5 top-0 h-full w-px bg-[var(--color-border)]" aria-hidden="true" />
        <motion.div
          className="absolute left-5 top-0 w-px bg-[var(--color-accent)]"
          style={{ height: lineHeightPercent }}
          aria-hidden="true"
        />

        <ol className="flex flex-col gap-12">
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-start gap-5 pl-0"
              >
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-canvas)] text-[var(--color-accent-soft)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="pt-1.5">
                  <p className="font-medium text-[var(--color-text-primary)]">{step.title}</p>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{step.description}</p>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
