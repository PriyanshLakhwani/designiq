import { useMemo } from 'react'
import { motion, type Variants } from 'framer-motion'
import { OverviewScores } from '@/components/dashboard/OverviewScores'
import { TrendChart } from '@/components/dashboard/TrendChart'
import { CategoryBarChart } from '@/components/dashboard/CategoryBarChart'
import { CategoryRadarChart } from '@/components/dashboard/CategoryRadarChart'
import { ScanTimeline } from '@/components/dashboard/ScanTimeline'
import { RecentReportsList } from '@/components/dashboard/RecentReportsList'
import { ExportReportButton } from '@/components/dashboard/ExportReportButton'
import {
  getLatestScan,
  getTrendData,
  getRecentReports,
  getScanTimeline,
} from '@/services/mockDashboardData'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
}

export function DashboardPage() {
  const scan = useMemo(() => getLatestScan(), [])
  const trend = useMemo(() => getTrendData(), [])
  const reports = useMemo(() => getRecentReports(), [])
  const timeline = useMemo(() => getScanTimeline(), [])

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mx-auto flex max-w-6xl flex-col gap-6"
    >
      <motion.div variants={item} className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
            Overview
          </h1>
          <p className="mt-1 text-[var(--color-text-secondary)]">
            A snapshot of every site DesignIQ is watching for you.
          </p>
        </div>
        <ExportReportButton filename="designiq-dashboard-summary.json" data={{ scan, trend, reports }} />
      </motion.div>

      <motion.div variants={item}>
        <OverviewScores scan={scan} />
      </motion.div>

      <motion.div variants={item}>
        <TrendChart data={trend} />
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CategoryRadarChart categories={scan.categories} />
        <CategoryBarChart categories={scan.categories} />
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ScanTimeline events={timeline} />
        <RecentReportsList reports={reports} />
      </motion.div>
    </motion.div>
  )
}
