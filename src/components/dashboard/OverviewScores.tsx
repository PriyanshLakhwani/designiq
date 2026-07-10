import { GlassPanel } from '@/components/ui/GlassPanel'
import { Badge } from '@/components/ui/Badge'
import { ScoreRing } from '@/components/ui/ScoreRing'
import type { ScanResult } from '@/types/scan'

export interface OverviewScoresProps {
  scan: ScanResult
}

export function OverviewScores({ scan }: OverviewScoresProps) {
  return (
    <GlassPanel padding="lg" className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">
          Latest scan
        </p>
        <p className="mt-1 text-lg font-medium text-[var(--color-text-primary)]">{scan.url}</p>
        <Badge
          tone={scan.overallScore >= 85 ? 'success' : scan.overallScore >= 60 ? 'warning' : 'error'}
          dot
          className="mt-3"
        >
          Overall score {scan.overallScore}
        </Badge>
      </div>
      <div className="grid grid-cols-4 gap-4 sm:gap-8">
        {scan.categories.map((c, i) => (
          <ScoreRing key={c.category} score={c.score} label={c.label} size={72} delay={i * 0.08} />
        ))}
      </div>
    </GlassPanel>
  )
}
