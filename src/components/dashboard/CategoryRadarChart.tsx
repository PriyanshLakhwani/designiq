import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts'
import { GlassPanel } from '@/components/ui/GlassPanel'
import type { CategoryScore } from '@/types/scan'

export interface CategoryRadarChartProps {
  categories: CategoryScore[]
}

function deriveBestPractices(categories: CategoryScore[]) {
  const perf = categories.find((c) => c.category === 'performance')?.score ?? 70
  const seo = categories.find((c) => c.category === 'seo')?.score ?? 70
  return Math.max(0, Math.min(100, Math.round((perf + seo) / 2 - 4)))
}

export function CategoryRadarChart({ categories }: CategoryRadarChartProps) {
  const data = [
    ...categories.map((c) => ({ metric: c.label, score: c.score })),
    { metric: 'Best Practices', score: deriveBestPractices(categories) },
  ]

  return (
    <GlassPanel padding="lg" className="h-[360px]">
      <div className="mb-2">
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
          Lighthouse overview
        </h3>
        <p className="text-sm text-[var(--color-text-tertiary)]">All metrics, one shape</p>
      </div>
      <ResponsiveContainer width="100%" height={290}>
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }}
            axisLine={false}
          />
          <Radar
            dataKey="score"
            stroke="#5B5FFF"
            fill="#5B5FFF"
            fillOpacity={0.28}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </GlassPanel>
  )
}
