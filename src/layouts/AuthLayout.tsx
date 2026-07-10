import { Suspense } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { RouteFallback } from '@/components/shared/RouteFallback'

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 40% at 50% 0%, rgba(91,95,255,0.16) 0%, rgba(3,3,3,0) 70%)',
        }}
      />
      <Link
        to="/"
        className="relative mb-10 flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent)] text-sm">
          D
        </span>
        DesignIQ
      </Link>
      <div className="relative w-full max-w-md">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  )
}
