import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import { Download } from 'lucide-react'
import { CompareSlider } from '@/components/redesign/CompareSlider'
import { MockSitePreview } from '@/components/redesign/MockSitePreview'
import { RedesignControls } from '@/components/redesign/RedesignControls'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { DEFAULT_REDESIGN_OPTIONS, ORIGINAL_OPTIONS } from '@/types/redesign'
import type { RedesignOptions } from '@/types/redesign'
import type { ScanResult } from '@/types/scan'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } },
}

export function RedesignStudioPage() {
  const location = useLocation()
  const result = (location.state as { result?: ScanResult } | null)?.result ?? null
  const [options, setOptions] = useState<RedesignOptions>(DEFAULT_REDESIGN_OPTIONS)

  const activeCount = Object.values(options).filter(Boolean).length

  const handleChange = (key: keyof RedesignOptions, value: boolean) => {
    setOptions((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mx-auto flex max-w-6xl flex-col gap-6"
    >
      <motion.div variants={item} className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
            AI Redesign Studio
          </h1>
          <p className="mt-1 text-[var(--color-text-secondary)]">
            {result ? result.url : 'acme-storefront.com'} — drag the divider to compare, toggle
            controls to see what each fix contributes.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge tone="accent" dot>
            {activeCount}/6 improvements active
          </Badge>
          <Button variant="secondary" size="sm">
            <Download className="h-4 w-4" aria-hidden="true" />
            Export redesign
          </Button>
        </div>
      </motion.div>

      <motion.div variants={item}>
        <CompareSlider
          before={<MockSitePreview options={ORIGINAL_OPTIONS} />}
          after={<MockSitePreview options={options} />}
        />
      </motion.div>

      <motion.div variants={item}>
        <RedesignControls options={options} onChange={handleChange} />
      </motion.div>
    </motion.div>
  )
}
