import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell } from 'recharts'
import type { CategoryScore } from '@/types/scan'
import { GlassPanel } from '@/components/ui/GlassPanel'

function barColor(score: number) {
  if (score >= 85) return '#22C55E'
  if (score >= 60) return '#F59E0B'
  return '#EF4444'
}

export interface CategoryBarChartProps {
  categories: CategoryScore[]
}

export function CategoryBarChart({ categories }: CategoryBarChartProps) {
  return (
    <GlassPanel padding="lg" className="h-[360px]">
      <div className="mb-6">
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
          Category breakdown
        </h3>
        <p className="text-sm text-[var(--color-text-tertiary)]">Most recent scan</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={categories} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis
            dataKey="label"
            stroke="rgba(255,255,255,0.3)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[0, 100]}
            stroke="rgba(255,255,255,0.3)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            width={30}
          />
          <Bar dataKey="score" radius={[6, 6, 0, 0]} maxBarSize={56}>
            {categories.map((c) => (
              <Cell key={c.category} fill={barColor(c.score)} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </GlassPanel>
  )
}
