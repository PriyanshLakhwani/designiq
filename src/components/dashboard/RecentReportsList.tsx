import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Loader2, ExternalLink } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Badge } from '@/components/ui/Badge'
import type { ReportSummary } from '@/services/mockDashboardData'

function scoreTone(score: number) {
  if (score >= 85) return 'success' as const
  if (score >= 60) return 'warning' as const
  return 'error' as const
}

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime()
  const hours = Math.round(diffMs / 36e5)
  if (hours < 1) return 'just now'
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

export interface RecentReportsListProps {
  reports: ReportSummary[]
}

export function RecentReportsList({ reports }: RecentReportsListProps) {
  return (
    <GlassPanel padding="none" className="overflow-hidden">
      <div className="border-b border-[var(--color-border)] px-6 py-5">
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
          Recent reports
        </h3>
        <p className="text-sm text-[var(--color-text-tertiary)]">Your last {reports.length} scans</p>
      </div>

      <ul role="list">
        {reports.map((report, i) => {
          const row = (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] px-6 py-4 transition-colors last:border-b-0 hover:bg-white/[0.02]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-[var(--color-text-tertiary)]">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[var(--color-text-primary)]">
                    {report.url}
                  </p>
                  <p className="text-xs text-[var(--color-text-tertiary)]">
                    {timeAgo(report.scoredAt)}
                  </p>
                </div>
              </div>

              {report.status === 'processing' ? (
                <Badge tone="accent">
                  <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                  Processing
                </Badge>
              ) : (
                <Badge tone={scoreTone(report.overallScore)} dot>
                  {report.overallScore}
                </Badge>
              )}
            </motion.div>
          )

          return (
            <li key={report.id}>
              {report.status === 'complete' ? (
                <Link to={`/dashboard/reports/${report.id}`}>{row}</Link>
              ) : (
                row
              )}
            </li>
          )
        })}
      </ul>
    </GlassPanel>
  )
}
