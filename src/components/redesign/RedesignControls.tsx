import { GlassPanel } from '@/components/ui/GlassPanel'
import { Switch } from '@/components/ui/Switch'
import { REDESIGN_CONTROLS } from '@/types/redesign'
import type { RedesignOptions } from '@/types/redesign'

export interface RedesignControlsProps {
  options: RedesignOptions
  onChange: (key: keyof RedesignOptions, value: boolean) => void
}

export function RedesignControls({ options, onChange }: RedesignControlsProps) {
  return (
    <GlassPanel padding="lg" className="flex flex-col gap-5">
      <div>
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
          Redesign controls
        </h3>
        <p className="text-sm text-[var(--color-text-tertiary)]">
          Toggle each improvement to see its individual effect.
        </p>
      </div>

      <div className="flex flex-col divide-y divide-[var(--color-border)]">
        {REDESIGN_CONTROLS.map((control) => (
          <div key={control.key} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--color-text-primary)]">{control.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-tertiary)]">
                {control.insight}
              </p>
            </div>
            <Switch
              id={`control-${control.key}`}
              label={control.label}
              checked={options[control.key]}
              onCheckedChange={(value) => onChange(control.key, value)}
            />
          </div>
        ))}
      </div>
    </GlassPanel>
  )
}
