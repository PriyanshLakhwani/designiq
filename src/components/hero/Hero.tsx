import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { Badge } from '@/components/ui/Badge'
import { AnalyzeForm } from './AnalyzeForm'
import { BrowserWindow } from './BrowserWindow'
import { ScanBeam } from './ScanBeam'
import { SitePreviewSkeleton } from './SitePreviewSkeleton'
import { ResultsPreview } from './ResultsPreview'
import { useWebsiteScan } from '@/hooks/useWebsiteScan'

const GlassOrb = lazy(() =>
  import('@/components/three/GlassOrb').then((m) => ({ default: m.GlassOrb }))
)

const STAGE_COPY: Record<string, string> = {
  connecting: 'Connecting to site…',
  scanning: 'Scanning layout, contrast and structure…',
  analyzing: 'Scoring accessibility, performance, SEO and UX…',
}

export function Hero() {
  const { stage, result, start, reset } = useWebsiteScan()
  const isBusy = stage === 'connecting' || stage === 'scanning' || stage === 'analyzing'
  const [displayUrl] = result ? [result.url.replace(/^https?:\/\//, '')] : ['']

  return (
    <section className="relative overflow-hidden px-6 pb-28 pt-36 sm:pt-44">
      {/* ambient background depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(79,70,229,0.16) 0%, rgba(3,3,3,0) 70%)',
        }}
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Badge tone="accent" dot>
            AI Website Intelligence
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-balance font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          See your website
          <br />
          <span className="text-[var(--color-text-secondary)]">the way an expert would.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-balance text-lg text-[var(--color-text-secondary)]"
        >
          Paste any URL. DesignIQ scans UI, accessibility, performance and SEO in seconds
          and hands you an AI redesign — not just a list of problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex justify-center"
        >
          <AnalyzeForm onSubmit={start} isBusy={isBusy} />
        </motion.div>

        <AnimatePresence>
          {stage !== 'idle' && (
            <motion.button
              onClick={reset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-xs text-[var(--color-text-tertiary)] underline-offset-4 hover:text-[var(--color-text-secondary)] hover:underline"
            >
              Start over
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Stage: browser window + orb */}
      <div className="relative mx-auto mt-20 max-w-4xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 opacity-90 sm:h-96 sm:w-96"
        >
          <Suspense fallback={<div className="h-full w-full" />}>
            <GlassOrb active={isBusy} className="h-full w-full" />
          </Suspense>
        </div>

        <BrowserWindow url={displayUrl} className="relative z-10">
          <div className="relative min-h-[280px] sm:min-h-[340px]">
            <AnimatePresence mode="wait">
              {stage === 'idle' && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[280px] flex-col items-center justify-center gap-2 p-8 text-center sm:min-h-[340px]"
                >
                  <p className="text-sm text-[var(--color-text-tertiary)]">
                    Paste a URL above to see a live analysis appear here.
                  </p>
                </motion.div>
              )}

              {isBusy && (
                <motion.div
                  key="busy"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative min-h-[280px] sm:min-h-[340px]"
                >
                  <SitePreviewSkeleton />
                  <ScanBeam active={isBusy} />
                  <div className="absolute inset-x-0 bottom-0 border-t border-[var(--color-border)] bg-black/40 px-5 py-3 backdrop-blur-sm">
                    <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-accent-soft)]">
                      {STAGE_COPY[stage]}
                    </p>
                  </div>
                </motion.div>
              )}

              {stage === 'complete' && result && (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ResultsPreview result={result} onViewReport={() => {}} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </BrowserWindow>
      </div>
    </section>
  )
}
