import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error('DesignIQ render error:', error, info.componentStack)
  }

  handleReset = () => {
    this.setState({ error: null })
    window.location.assign('/')
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[var(--color-canvas)] px-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-error)]/10 text-[var(--color-error)]">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)]">
            Something went wrong
          </h1>
          <p className="max-w-sm text-sm text-[var(--color-text-secondary)]">
            {this.state.error.message || 'An unexpected error occurred while rendering this page.'}
          </p>
          <Button onClick={this.handleReset} magnetic>
            Back to home
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
