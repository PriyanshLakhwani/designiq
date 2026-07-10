import { motion } from 'framer-motion'
import { ScanSearch, Wand2 } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import type { TimelineEvent } from '@/services/mockDashboardData'

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime()
  const hours = Math.round(diffMs / 36e5)
  if (hours < 1) return 'just now'
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

const KIND_META = {
  scan: { icon: ScanSearch, color: 'var(--color-accent-soft)' },
  redesign: { icon: Wand2, color: 'var(--color-success)' },
  export: { icon: ScanSearch, color: 'var(--color-warning)' },
} as const

export interface ScanTimelineProps {
  events: TimelineEvent[]
}

export function ScanTimeline({ events }: ScanTimelineProps) {
  return (
    <GlassPanel padding="lg">
      <div className="mb-6">
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
          Activity timeline
        </h3>
        <p className="text-sm text-[var(--color-text-tertiary)]">Scans and redesigns, most recent first</p>
      </div>

      <ol className="relative flex flex-col gap-6 pl-6">
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-[var(--color-border)]" aria-hidden="true" />
        {events.map((event, i) => {
          const meta = KIND_META[event.kind]
          const Icon = meta.icon
          return (
            <motion.li
              key={event.id}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className="relative flex items-start gap-3"
            >
              <span
                className="absolute -left-6 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-[var(--color-surface)]"
                style={{ backgroundColor: meta.color }}
              />
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-tertiary)]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm text-[var(--color-text-primary)]">{event.label}</p>
                <p className="text-xs text-[var(--color-text-tertiary)]">{timeAgo(event.timestamp)}</p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </GlassPanel>
  )
}
