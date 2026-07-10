import { Search, Bell } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[var(--color-border)] bg-[var(--color-canvas)]/80 px-6 backdrop-blur-xl">
      <div className="flex flex-1 items-center gap-2 rounded-full border border-[var(--color-border)] bg-white/[0.03] px-3 py-2 sm:max-w-xs">
        <Search className="h-4 w-4 text-[var(--color-text-tertiary)]" aria-hidden="true" />
        <label htmlFor="dashboard-search" className="sr-only">
          Search reports
        </label>
        <input
          id="dashboard-search"
          type="search"
          placeholder="Search reports…"
          className="w-full bg-transparent text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
        </button>
        <Button size="sm" magnetic>
          New scan
        </Button>
        <div
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent)] text-xs font-semibold"
        >
          JD
        </div>
      </div>
    </header>
  )
}
