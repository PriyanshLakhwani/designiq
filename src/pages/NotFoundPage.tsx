import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-[family-name:var(--font-mono)] text-sm text-[var(--color-accent-soft)]">404</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
        This page didn't score well.
      </h1>
      <p className="mt-4 max-w-md text-[var(--color-text-secondary)]">
        The page you're looking for doesn't exist, or has moved somewhere DesignIQ hasn't scanned yet.
      </p>
      <Link to="/" className="mt-8">
        <Button variant="primary" magnetic>
          Back to home
        </Button>
      </Link>
    </div>
  )
}
