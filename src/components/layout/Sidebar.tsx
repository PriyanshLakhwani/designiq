import {
  LayoutDashboard,
  FileText,
  Wand2,
  History,
  Settings,
  Sparkles,
  ScanSearch,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/utils/cn'

interface NavItem {
  to: string
  label: string
  icon: typeof LayoutDashboard
  enabled: boolean
}

const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, enabled: true },
  { to: '/dashboard/scan', label: 'Scanner', icon: ScanSearch, enabled: true },
  { to: '/dashboard/reports', label: 'Reports', icon: FileText, enabled: true },
  { to: '/dashboard/redesign', label: 'AI Redesign', icon: Wand2, enabled: true },
  { to: '/dashboard/history', label: 'History', icon: History, enabled: false },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings, enabled: false },
]

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]/60 px-4 py-6 md:flex">
      <div className="flex items-center gap-2 px-2 font-[family-name:var(--font-display)] text-lg font-semibold">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent)] text-sm">
          D
        </span>
        DesignIQ
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Dashboard">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          if (!item.enabled) {
            return (
              <span
                key={item.to}
                aria-disabled="true"
                title="Coming soon"
                className="flex cursor-not-allowed items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm text-[var(--color-text-tertiary)] opacity-50"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </span>
            )
          }
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:bg-white/5 hover:text-[var(--color-text-primary)]',
                  isActive && 'bg-white/[0.06] text-[var(--color-text-primary)]'
                )
              }
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      <div className="glass-panel flex items-center gap-3 rounded-[var(--radius-md)] p-3">
        <Sparkles className="h-4 w-4 shrink-0 text-[var(--color-accent-soft)]" aria-hidden="true" />
        <div className="text-xs">
          <p className="font-medium text-[var(--color-text-primary)]">Upgrade to Pro</p>
          <p className="text-[var(--color-text-tertiary)]">Unlimited scans & AI redesigns</p>
        </div>
      </div>
    </aside>
  )
}
