import { motion } from 'framer-motion'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { ScanResult } from '@/types/scan'

export interface ResultsPreviewProps {
  result: ScanResult
  onViewReport: () => void
}

/**
 * "The dashboard assembles itself." Scores fade/scale in staggered, then
 * the summary line and CTA follow. This is the payoff moment of the hero
 * interaction — the instant the visitor understands the product.
 */
export function ResultsPreview({ result, onViewReport }: ResultsPreviewProps) {
  return (
    <div className="flex flex-col gap-6 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">
            Scan complete
          </p>
          <p className="mt-1 truncate text-sm text-[var(--color-text-secondary)]">{result.url}</p>
        </div>
        <Badge tone={result.overallScore >= 85 ? 'success' : result.overallScore >= 60 ? 'warning' : 'error'} dot>
          Overall score {result.overallScore}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {result.categories.map((c, i) => (
          <motion.div
            key={c.category}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/[0.02] py-4"
          >
            <ScoreRing score={c.score} label={c.label} size={72} delay={i * 0.12} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="text-sm text-[var(--color-text-secondary)]">{result.topIssue}</p>
        <Button onClick={onViewReport} magnetic className="shrink-0">
          View full report
        </Button>
      </motion.div>
    </div>
  )
}
