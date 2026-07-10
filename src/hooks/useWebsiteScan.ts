import { useCallback, useRef, useState } from 'react'
import type { ScanResult, ScanStage } from '@/types/scan'

/**
 * Deterministic-looking mock scorer. Real implementation will call the
 * analysis service (see src/services/scanService.ts); this generates
 * consistent, plausible-looking scores per URL so demoing the interaction
 * doesn't require a live crawler.
 */
function hashSeed(input: string) {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

function mockScore(seed: number, offset: number, floor = 48) {
  return floor + ((seed >> offset) % (99 - floor))
}

function buildResult(url: string): ScanResult {
  const seed = hashSeed(url || 'example.com')
  const categories: ScanResult['categories'] = [
    { category: 'accessibility', label: 'Accessibility', score: mockScore(seed, 2) },
    { category: 'performance', label: 'Performance', score: mockScore(seed, 5) },
    { category: 'seo', label: 'SEO', score: mockScore(seed, 8) },
    { category: 'ux', label: 'UX', score: mockScore(seed, 11) },
  ]
  const overallScore = Math.round(
    categories.reduce((sum, c) => sum + c.score, 0) / categories.length
  )
  const weakest = [...categories].sort((a, b) => a.score - b.score)[0]

  return {
    url,
    scoredAt: new Date().toISOString(),
    overallScore,
    categories,
    topIssue: `${weakest.label} needs attention — lowest of the four categories.`,
  }
}

const STAGE_DURATIONS: Record<Exclude<ScanStage, 'idle' | 'complete'>, number> = {
  connecting: 900,
  scanning: 2600,
  analyzing: 1600,
}

export function useWebsiteScan() {
  const [stage, setStage] = useState<ScanStage>('idle')
  const [result, setResult] = useState<ScanResult | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const start = useCallback((url: string) => {
    clearTimers()
    setResult(null)
    setStage('connecting')

    const t1 = setTimeout(() => setStage('scanning'), STAGE_DURATIONS.connecting)
    const t2 = setTimeout(
      () => setStage('analyzing'),
      STAGE_DURATIONS.connecting + STAGE_DURATIONS.scanning
    )
    const t3 = setTimeout(() => {
      setResult(buildResult(url))
      setStage('complete')
    }, STAGE_DURATIONS.connecting + STAGE_DURATIONS.scanning + STAGE_DURATIONS.analyzing)

    timers.current = [t1, t2, t3]
  }, [])

  const reset = useCallback(() => {
    clearTimers()
    setStage('idle')
    setResult(null)
  }, [])

  return { stage, result, start, reset }
}
