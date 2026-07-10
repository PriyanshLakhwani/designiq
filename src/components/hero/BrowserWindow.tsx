import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface BrowserWindowProps {
  url: string
  children: ReactNode
  className?: string
}

/**
 * Chrome-less glass browser frame. The traffic-light dots and address bar
 * are decorative furniture; the real content — idle prompt, scanning beam,
 * or assembled dashboard preview — is passed in as children so this frame
 * can be reused for every stage of the hero interaction.
 */
export function BrowserWindow({ url, children, className }: BrowserWindowProps) {
  return (
    <div
      className={cn(
        'glass-panel noise-overlay overflow-hidden rounded-[var(--radius-xl)] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]',
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-5 py-3.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex max-w-xs flex-1 items-center gap-2 rounded-full border border-[var(--color-border)] bg-black/30 px-3 py-1.5">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" className="shrink-0 text-[var(--color-text-tertiary)]">
              <path d="M12 1a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-1V6a5 5 0 0 0-5-5Zm3 8H9V6a3 3 0 1 1 6 0v3Z" fill="currentColor"/>
            </svg>
            <span className="truncate font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-text-tertiary)]">
              {url || 'your-website.com'}
            </span>
          </div>
        </div>
        <div className="w-[42px]" aria-hidden="true" />
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}
