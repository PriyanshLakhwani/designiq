import type { LucideIcon } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'

export interface BusinessImpactStatProps {
  icon: LucideIcon
  metric: string
  label: string
  tone?: 'success' | 'warning' | 'error'
}

const TONE_COLOR: Record<NonNullable<BusinessImpactStatProps['tone']>, string> = {
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  error: 'var(--color-error)',
}

export function BusinessImpactStat({ icon: Icon, metric, label, tone = 'warning' }: BusinessImpactStatProps) {
  return (
    <GlassPanel padding="md" className="flex items-center gap-4">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
        style={{ backgroundColor: `${TONE_COLOR[tone]}1A`, color: TONE_COLOR[tone] }}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="font-[family-name:var(--font-mono)] text-lg font-semibold text-[var(--color-text-primary)]">
          {metric}
        </p>
        <p className="truncate text-xs text-[var(--color-text-tertiary)]">{label}</p>
      </div>
    </GlassPanel>
  )
}
