import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import type { TrendPoint } from '@/services/mockDashboardData'
import { GlassPanel } from '@/components/ui/GlassPanel'

const SERIES: { key: keyof Omit<TrendPoint, 'date'>; label: string; color: string }[] = [
  { key: 'accessibility', label: 'Accessibility', color: '#5B5FFF' },
  { key: 'performance', label: 'Performance', color: '#22C55E' },
  { key: 'seo', label: 'SEO', color: '#F59E0B' },
  { key: 'ux', label: 'UX', color: '#EF4444' },
]

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-panel rounded-[var(--radius-sm)] px-3 py-2 text-xs">
      <p className="mb-1 text-[var(--color-text-tertiary)]">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.dataKey} style={{ color: entry.color }} className="font-medium">
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  )
}

export interface TrendChartProps {
  data: TrendPoint[]
}

export function TrendChart({ data }: TrendChartProps) {
  return (
    <GlassPanel padding="lg" className="h-[360px]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Score trend
          </h3>
          <p className="text-sm text-[var(--color-text-tertiary)]">Last 14 days across all categories</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <defs>
            {SERIES.map((s) => (
              <linearGradient key={s.key} id={`fill-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={s.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis
            dataKey="date"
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
          <Tooltip content={<ChartTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 12, color: 'var(--color-text-secondary)' }}
            iconType="circle"
          />
          {SERIES.map((s) => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label}
              stroke={s.color}
              strokeWidth={2}
              fill={`url(#fill-${s.key})`}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </GlassPanel>
  )
}
