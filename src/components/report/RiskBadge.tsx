import { Badge } from '@/components/ui/Badge'
import type { RiskLevel } from '@/types/report'

const RISK_META: Record<RiskLevel, { label: string; tone: 'success' | 'warning' | 'error' }> = {
  low: { label: 'Low risk', tone: 'success' },
  moderate: { label: 'Moderate risk', tone: 'warning' },
  high: { label: 'High risk', tone: 'error' },
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  const meta = RISK_META[level]
  return (
    <Badge tone={meta.tone} dot>
      {meta.label}
    </Badge>
  )
}
