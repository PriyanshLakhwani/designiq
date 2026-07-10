import { cn } from '@/utils/cn'
import type { RedesignOptions } from '@/types/redesign'

export interface MockSitePreviewProps {
  options: RedesignOptions
}

export function MockSitePreview({ options }: MockSitePreviewProps) {
  const { spacing, typography, colors, buttons, accessibility, darkMode } = options

  return (
    <div
      className={cn(
        'flex h-full w-full flex-col overflow-hidden transition-colors duration-300',
        darkMode ? 'bg-[#0b0b0f] text-white' : 'bg-[#f4f4f6] text-[#1a1a1a]'
      )}
    >
      {/* nav */}
      <div
        className={cn(
          'flex items-center justify-between border-b',
          darkMode ? 'border-white/10' : 'border-black/10',
          spacing ? 'px-8 py-5' : 'px-3 py-2'
        )}
      >
        <span
          className={cn(
            typography ? 'font-semibold tracking-tight' : 'font-normal',
            typography ? 'text-base' : 'text-xs'
          )}
        >
          Acme Co.
        </span>
        <div className={cn('flex', spacing ? 'gap-6' : 'gap-2')}>
          {['Product', 'Pricing', 'About'].map((label) => (
            <span
              key={label}
              className={cn(
                typography ? 'text-sm' : 'text-[10px]',
                colors
                  ? darkMode
                    ? 'text-white/70'
                    : 'text-black/60'
                  : darkMode
                    ? 'text-white/40'
                    : 'text-black/40'
              )}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* hero */}
      <div className={cn('flex flex-1 flex-col', spacing ? 'gap-4 px-8 py-10' : 'gap-1 px-3 py-3')}>
        <span
          className={cn(
            typography ? 'font-semibold leading-tight' : 'font-normal leading-none',
            typography ? 'text-2xl' : 'text-sm',
            !colors && (darkMode ? 'text-white/70' : 'text-black/70')
          )}
          style={colors ? { color: darkMode ? '#ffffff' : '#111111' } : undefined}
        >
          Build faster with Acme
        </span>
        <span
          className={cn(
            typography ? 'max-w-sm text-sm leading-relaxed' : 'text-[10px] leading-none',
            colors
              ? darkMode
                ? 'text-white/60'
                : 'text-black/55'
              : darkMode
                ? 'text-white/30'
                : 'text-black/35'
          )}
        >
          The all-in-one platform for shipping product without the busywork.
        </span>

        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={cn(
            'w-fit font-medium transition-shadow',
            spacing ? 'mt-3 px-5 py-2.5' : 'mt-1 px-2 py-1',
            typography ? 'text-sm' : 'text-[10px]',
            buttons
              ? 'rounded-full bg-[var(--color-accent)] text-white shadow-[0_8px_20px_-6px_rgba(79,70,229,0.6)]'
              : darkMode
                ? 'rounded-none bg-white/20 text-white'
                : 'rounded-none bg-black/10 text-black',
            accessibility && 'outline outline-2 outline-offset-2 outline-[var(--color-accent-soft)]/60'
          )}
        >
          Get started
        </button>

        {/* content cards */}
        <div className={cn('grid grid-cols-3', spacing ? 'mt-8 gap-4' : 'mt-2 gap-1')}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                'transition-colors',
                spacing ? 'rounded-xl p-4' : 'rounded-none p-1',
                colors
                  ? darkMode
                    ? 'bg-white/[0.05] border border-white/10'
                    : 'bg-white border border-black/5 shadow-sm'
                  : darkMode
                    ? 'bg-white/[0.02]'
                    : 'bg-black/[0.03]'
              )}
            >
              <div
                className={cn(
                  spacing ? 'mb-2 h-6 w-6 rounded-md' : 'mb-0.5 h-2 w-2 rounded-none',
                  colors ? 'bg-[var(--color-accent)]/70' : darkMode ? 'bg-white/20' : 'bg-black/20'
                )}
              />
              <div
                className={cn(
                  typography ? 'h-2.5 w-3/4 rounded' : 'h-1 w-1/2 rounded-none',
                  darkMode ? 'bg-white/25' : 'bg-black/20'
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
