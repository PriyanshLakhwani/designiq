export type ScanCategory = 'accessibility' | 'performance' | 'seo' | 'ux'

export type ScanStage = 'idle' | 'connecting' | 'scanning' | 'analyzing' | 'complete'

export interface CategoryScore {
  category: ScanCategory
  label: string
  score: number
  delta?: number
}

export interface ScanResult {
  url: string
  scoredAt: string
  overallScore: number
  categories: CategoryScore[]
  topIssue: string
}

export const CATEGORY_META: Record<
  ScanCategory,
  { label: string; description: string }
> = {
  accessibility: {
    label: 'Accessibility',
    description: 'Contrast, ARIA, keyboard navigation',
  },
  performance: {
    label: 'Performance',
    description: 'Load time, Core Web Vitals',
  },
  seo: {
    label: 'SEO',
    description: 'Metadata, structure, crawlability',
  },
  ux: {
    label: 'UX',
    description: 'Flow, hierarchy, clarity',
  },
}
