import { Minus, Plus } from 'lucide-react'
import type { CodeSuggestion } from '@/types/report'

export function CodeDiff({ code }: { code: CodeSuggestion }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-white/[0.02] px-4 py-2">
        <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
          {code.language}
        </span>
      </div>
      <pre className="overflow-x-auto bg-[var(--color-error)]/[0.06] px-4 py-3 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[var(--color-text-secondary)]">
        <code className="flex items-start gap-2">
          <Minus className="mt-0.5 h-3 w-3 shrink-0 text-[var(--color-error)]" aria-hidden="true" />
          <span className="whitespace-pre-wrap">{code.before}</span>
        </code>
      </pre>
      <pre className="overflow-x-auto border-t border-[var(--color-border)] bg-[var(--color-success)]/[0.06] px-4 py-3 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[var(--color-text-primary)]">
        <code className="flex items-start gap-2">
          <Plus className="mt-0.5 h-3 w-3 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
          <span className="whitespace-pre-wrap">{code.after}</span>
        </code>
      </pre>
    </div>
  )
}
