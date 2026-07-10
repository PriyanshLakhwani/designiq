import { lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AnalyzeForm } from '@/components/hero/AnalyzeForm'
import { BrowserWindow } from '@/components/hero/BrowserWindow'
import { ScanBeam } from '@/components/hero/ScanBeam'
import { SitePreviewSkeleton } from '@/components/hero/SitePreviewSkeleton'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useWebsiteScan } from '@/hooks/useWebsiteScan'

const GlassOrb = lazy(() =>
  import('@/components/three/GlassOrb').then((m) => ({ default: m.GlassOrb }))
)

const STAGE_COPY: Record<string, string> = {
  connecting: 'Connecting to site…',
  scanning: 'Scanning layout, contrast and structure…',
  analyzing: 'Scoring accessibility, performance, SEO and UX…',
}

const STAGE_STEPS = ['connecting', 'scanning', 'analyzing'] as const

export function ScannerPage() {
  const navigate = useNavigate()
  const { stage, result, start, reset } = useWebsiteScan()
  const isBusy = stage === 'connecting' || stage === 'scanning' || stage === 'analyzing'
  const displayUrl = result ? result.url.replace(/^https?:\/\//, '') : ''

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
          Website scanner
        </h1>
        <p className="mt-1 text-[var(--color-text-secondary)]">
          Paste any URL to run a full UI, accessibility, performance and SEO scan.
        </p>
      </div>

      <div className="flex justify-center">
        <AnalyzeForm onSubmit={start} isBusy={isBusy} />
      </div>

      {isBusy && (
        <ol className="mx-auto flex items-center gap-3" aria-label="Scan progress">
          {STAGE_STEPS.map((step, i) => {
            const currentIndex = STAGE_STEPS.indexOf(stage as (typeof STAGE_STEPS)[number])
            const done = i < currentIndex
            const active = i === currentIndex
            return (
              <li key={step} className="flex items-center gap-3">
                <span
                  className={
                    done || active
                      ? 'flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-accent)] text-xs font-semibold text-white'
                      : 'flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-border)] text-xs text-[var(--color-text-tertiary)]'
                  }
                >
                  {i + 1}
                </span>
                {i < STAGE_STEPS.length - 1 && (
                  <span
                    className={
                      done
                        ? 'h-px w-10 bg-[var(--color-accent)]'
                        : 'h-px w-10 bg-[var(--color-border)]'
                    }
                  />
                )}
              </li>
            )
          })}
        </ol>
      )}

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 opacity-90"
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
                    Paste a URL above to start a live analysis.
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
                  className="flex flex-col gap-6 p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">
                        Scan complete
                      </p>
                      <p className="mt-1 truncate text-sm text-[var(--color-text-secondary)]">{result.url}</p>
                    </div>
                    <Badge
                      tone={result.overallScore >= 85 ? 'success' : result.overallScore >= 60 ? 'warning' : 'error'}
                      dot
                    >
                      Overall score {result.overallScore}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {result.categories.map((c, i) => (
                      <div
                        key={c.category}
                        className="flex justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/[0.02] py-4"
                      >
                        <ScoreRing score={c.score} label={c.label} size={72} delay={i * 0.1} />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-[var(--color-text-secondary)]">{result.topIssue}</p>
                    <div className="flex gap-3">
                      <Button variant="secondary" onClick={reset}>
                        Scan another
                      </Button>
                      <Button
                        magnetic
                        onClick={() => navigate('/dashboard/scan/results', { state: { result } })}
                      >
                        View analysis results
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </BrowserWindow>
      </div>

      <GlassPanel padding="md" className="flex items-center justify-center">
        <p className="text-sm text-[var(--color-text-tertiary)]">
          Reports and AI redesign suggestions are generated automatically once a scan completes.
        </p>
      </GlassPanel>
    </div>
  )
}
