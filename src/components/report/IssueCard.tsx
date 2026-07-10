import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, TrendingUp } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Badge } from '@/components/ui/Badge'
import { CodeDiff } from './CodeDiff'
import { CATEGORY_META } from '@/types/scan'
import type { ReportIssue } from '@/types/report'
import { cn } from '@/utils/cn'

const SEVERITY_META: Record<ReportIssue['severity'], { label: string; tone: 'error' | 'warning' | 'neutral' }> = {
  critical: { label: 'Critical', tone: 'error' },
  warning: { label: 'Warning', tone: 'warning' },
  info: { label: 'Info', tone: 'neutral' },
}

export function IssueCard({ issue }: { issue: ReportIssue }) {
  const [open, setOpen] = useState(false)
  const severity = SEVERITY_META[issue.severity]

  return (
    <GlassPanel padding="none" interactive className="overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
      >
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={severity.tone} dot>
              {severity.label}
            </Badge>
            <Badge tone="neutral">{CATEGORY_META[issue.category].label}</Badge>
          </div>
          <p className="font-medium text-[var(--color-text-primary)]">{issue.title}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">{issue.description}</p>
        </div>
        <ChevronDown
          className={cn(
            'mt-1 h-4 w-4 shrink-0 text-[var(--color-text-tertiary)] transition-transform duration-300',
            open && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-5 border-t border-[var(--color-border)] px-6 py-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-accent-soft)]">
                  Why this matters
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{issue.aiExplanation}</p>
              </div>

              <div className="flex items-start gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white/[0.02] px-4 py-3">
                <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-warning)]" aria-hidden="true" />
                <p className="text-sm text-[var(--color-text-secondary)]">{issue.businessImpact}</p>
              </div>

              {issue.code && (
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
                    Suggested fix
                  </p>
                  <CodeDiff code={issue.code} />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassPanel>
  )
}
