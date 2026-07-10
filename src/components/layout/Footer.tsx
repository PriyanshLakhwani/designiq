import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] px-6 py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <Link to="/" className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-semibold">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent)] text-sm">
              D
            </span>
            DesignIQ
          </Link>
          <p className="mt-3 max-w-[280px] text-sm text-[var(--color-text-tertiary)]">
            AI website intelligence — analysis and redesign in one platform.
          </p>
        </div>
        <p className="text-xs text-[var(--color-text-tertiary)]">
          © {new Date().getFullYear()} DesignIQ. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
