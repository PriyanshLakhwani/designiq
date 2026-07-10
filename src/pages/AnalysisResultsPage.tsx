import { useMemo } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import { Gauge, MousePointerClick, Search as SearchIcon, Timer } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Badge } from '@/components/ui/Badge'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { Button } from '@/components/ui/Button'
import { RiskBadge } from '@/components/report/RiskBadge'
import { BusinessImpactStat } from '@/components/report/BusinessImpactStat'
import { IssueCard } from '@/components/report/IssueCard'
import { buildIssuesForUrl, riskFromScore } from '@/services/mockReportData'
import type { ScanResult } from '@/types/scan'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } },
}

export function AnalysisResultsPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const result = (location.state as { result?: ScanResult } | null)?.result ?? null

  const issues = useMemo(
    () => (result ? buildIssuesForUrl(result.url, 'live-scan').slice(0, 3) : []),
    [result]
  )

  if (!result) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-24 text-center">
        <p className="font-[family-name:var(--font-display)] text-2xl font-semibold">
          No scan results to show
        </p>
        <p className="text-[var(--color-text-secondary)]">
          Run a scan first and results will appear here automatically.
        </p>
        <Button magnetic onClick={() => navigate('/dashboard/scan')}>
          Go to scanner
        </Button>
      </div>
    )
  }

  const risk = riskFromScore(result.overallScore)

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mx-auto flex max-w-5xl flex-col gap-6"
    >
      <motion.div variants={item}>
        <GlassPanel padding="lg" className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Analysis results
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-[var(--color-text-primary)]">{result.url}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <RiskBadge level={risk} />
              <Badge tone="neutral">Scanned just now</Badge>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 sm:gap-6">
            {result.categories.map((c, i) => (
              <ScoreRing key={c.category} score={c.score} label={c.label} size={68} delay={i * 0.08} />
            ))}
          </div>
        </GlassPanel>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <BusinessImpactStat icon={Gauge} metric={`${result.overallScore}/100`} label="Overall score" tone="success" />
        <BusinessImpactStat icon={Timer} metric="+1.4s" label="Est. load time saved" tone="warning" />
        <BusinessImpactStat icon={MousePointerClick} metric="~5%" label="Potential conversion lift" tone="success" />
        <BusinessImpactStat icon={SearchIcon} metric={String(issues.length)} label="Top issues found" tone="error" />
      </motion.div>

      <motion.div variants={item}>
        <p className="mb-3 text-sm font-medium text-[var(--color-text-secondary)]">Top issues</p>
        <div className="flex flex-col gap-4">
          {issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={item}
        className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="text-sm text-[var(--color-text-secondary)]">
          DesignIQ can generate a redesigned version addressing these issues automatically.
        </p>
        <div className="flex gap-3">
          <Link to="/dashboard/reports">
            <Button variant="secondary">View all reports</Button>
          </Link>
          <Button magnetic onClick={() => navigate('/dashboard/redesign', { state: { result } })}>
            Open AI Redesign Studio
          </Button>
        </div>
      </motion.div>
    </motion.div>
  )
}
