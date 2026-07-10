import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import { ArrowLeft, Gauge, MousePointerClick, Search as SearchIcon, Timer } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Badge } from '@/components/ui/Badge'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { RiskBadge } from '@/components/report/RiskBadge'
import { BusinessImpactStat } from '@/components/report/BusinessImpactStat'
import { IssueCard } from '@/components/report/IssueCard'
import { ExportReportButton } from '@/components/dashboard/ExportReportButton'
import { getReportDetail } from '@/services/mockReportData'
import { CATEGORY_META } from '@/types/scan'
import type { ScanCategory } from '@/types/scan'
import type { IssueSeverity } from '@/types/report'
import { cn } from '@/utils/cn'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } },
}

type CategoryFilter = ScanCategory | 'all'

const FILTERS: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All issues' },
  { key: 'accessibility', label: CATEGORY_META.accessibility.label },
  { key: 'performance', label: CATEGORY_META.performance.label },
  { key: 'seo', label: CATEGORY_META.seo.label },
  { key: 'ux', label: CATEGORY_META.ux.label },
]

const SEVERITY_ORDER: Record<IssueSeverity, number> = { critical: 0, warning: 1, info: 2 }

export function ReportPage() {
  const { reportId } = useParams<{ reportId: string }>()
  const [filter, setFilter] = useState<CategoryFilter>('all')
  const report = useMemo(() => (reportId ? getReportDetail(reportId) : null), [reportId])

  if (!report) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 py-24 text-center">
        <p className="font-[family-name:var(--font-display)] text-2xl font-semibold">
          Report not found
        </p>
        <p className="text-[var(--color-text-secondary)]">
          This report may have been removed, or the link is out of date.
        </p>
        <Link
          to="/dashboard/reports"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent-soft)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to reports
        </Link>
      </div>
    )
  }

  const criticalCount = report.issues.filter((i) => i.severity === 'critical').length
  const visibleIssues = report.issues
    .filter((i) => filter === 'all' || i.category === filter)
    .sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity])

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mx-auto flex max-w-5xl flex-col gap-6"
    >
      <motion.div variants={item}>
        <Link
          to="/dashboard/reports"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All reports
        </Link>
      </motion.div>

      <motion.div variants={item}>
        <GlassPanel padding="lg" className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Full report
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-[var(--color-text-primary)]">{report.url}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <RiskBadge level={report.riskLevel} />
              <Badge tone="neutral">{report.issues.length} issues found</Badge>
              {criticalCount > 0 && <Badge tone="error" dot>{criticalCount} critical</Badge>}
            </div>
          </div>
          <div className="flex flex-col items-end gap-4">
            <ExportReportButton filename={`designiq-report-${report.id}.json`} data={report} />
            <div className="grid grid-cols-4 gap-4 sm:gap-6">
              {report.categories.map((c, i) => (
                <ScoreRing key={c.category} score={c.score} label={c.label} size={68} delay={i * 0.08} />
              ))}
            </div>
          </div>
        </GlassPanel>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <BusinessImpactStat icon={Gauge} metric={`${report.overallScore}/100`} label="Overall score" tone="success" />
        <BusinessImpactStat icon={Timer} metric="+1.8s" label="Est. load time saved" tone="warning" />
        <BusinessImpactStat icon={MousePointerClick} metric="~6%" label="Potential conversion lift" tone="success" />
        <BusinessImpactStat icon={SearchIcon} metric="12" label="Pages with SEO gaps" tone="error" />
      </motion.div>

      <motion.div variants={item} className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
              filter === f.key
                ? 'border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 text-[var(--color-accent-soft)]'
                : 'border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            )}
          >
            {f.label}
          </button>
        ))}
      </motion.div>

      <motion.div variants={item} className="flex flex-col gap-4">
        {visibleIssues.map((issue) => (
          <IssueCard key={issue.id} issue={issue} />
        ))}
        {visibleIssues.length === 0 && (
          <GlassPanel padding="lg" className="text-center text-sm text-[var(--color-text-tertiary)]">
            No issues in this category. Nice work.
          </GlassPanel>
        )}
      </motion.div>
    </motion.div>
  )
}
