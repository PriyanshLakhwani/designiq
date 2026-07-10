import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import { ExternalLink, Loader2 } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Badge } from '@/components/ui/Badge'
import { getRecentReports } from '@/services/mockDashboardData'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const } },
}

function scoreTone(score: number) {
  if (score >= 85) return 'success' as const
  if (score >= 60) return 'warning' as const
  return 'error' as const
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function ReportsIndexPage() {
  const reports = useMemo(() => getRecentReports(), [])

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
          Reports
        </h1>
        <p className="mt-1 text-[var(--color-text-secondary)]">
          Every scan DesignIQ has run, with the full breakdown one click away.
        </p>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-3">
        {reports.map((report) => (
          <motion.div key={report.id} variants={item}>
            <Link to={report.status === 'complete' ? `/dashboard/reports/${report.id}` : '#'}>
              <GlassPanel
                padding="md"
                interactive
                className={
                  report.status === 'complete'
                    ? 'flex items-center justify-between gap-4'
                    : 'flex cursor-not-allowed items-center justify-between gap-4 opacity-70'
                }
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-[var(--color-text-tertiary)]">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[var(--color-text-primary)]">{report.url}</p>
                    <p className="text-xs text-[var(--color-text-tertiary)]">{formatDate(report.scoredAt)}</p>
                  </div>
                </div>

                {report.status === 'processing' ? (
                  <Badge tone="accent">
                    <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                    Processing
                  </Badge>
                ) : (
                  <Badge tone={scoreTone(report.overallScore)} dot>
                    Score {report.overallScore}
                  </Badge>
                )}
              </GlassPanel>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
