import type { CategoryScore, ScanCategory, ScanResult } from '@/types/scan'
import { CATEGORY_META } from '@/types/scan'

export interface TrendPoint {
  date: string
  accessibility: number
  performance: number
  seo: number
  ux: number
}

export interface ReportSummary {
  id: string
  url: string
  scoredAt: string
  overallScore: number
  status: 'complete' | 'processing'
}

const SITES = [
  'acme-storefront.com',
  'northwind-labs.io',
  'lumen-finance.app',
  'orbit-health.com',
  'kestrel-travel.co',
]

function seedFromString(input: string) {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

function scoreFor(seed: number, salt: number, floor = 46) {
  return floor + ((seed >> salt) % (99 - floor))
}

export function getCategoryScores(url: string): CategoryScore[] {
  const seed = seedFromString(url)
  const cats: ScanCategory[] = ['accessibility', 'performance', 'seo', 'ux']
  return cats.map((category, i) => ({
    category,
    label: CATEGORY_META[category].label,
    score: scoreFor(seed, 2 + i * 3),
  }))
}

export function getLatestScan(): ScanResult {
  const url = SITES[0]
  const categories = getCategoryScores(url)
  const overallScore = Math.round(categories.reduce((s, c) => s + c.score, 0) / categories.length)
  const weakest = [...categories].sort((a, b) => a.score - b.score)[0]
  return {
    url,
    scoredAt: new Date().toISOString(),
    overallScore,
    categories,
    topIssue: `${weakest.label} needs attention — lowest of the four categories.`,
  }
}

export function getTrendData(days = 14): TrendPoint[] {
  const seed = seedFromString(SITES[0])
  const points: TrendPoint[] = []
  const now = Date.now()
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000)
    const drift = days - i
    points.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      accessibility: Math.min(99, scoreFor(seed, 2, 50) + drift),
      performance: Math.min(99, scoreFor(seed, 5, 45) + Math.round(drift * 0.6)),
      seo: Math.min(99, scoreFor(seed, 8, 55) + Math.round(drift * 0.4)),
      ux: Math.min(99, scoreFor(seed, 11, 48) + Math.round(drift * 0.8)),
    })
  }
  return points
}

export interface TimelineEvent {
  id: string
  label: string
  url: string
  kind: 'scan' | 'redesign' | 'export'
  timestamp: string
}

export function getScanTimeline(): TimelineEvent[] {
  const reports = getRecentReports()
  const events: TimelineEvent[] = []
  reports.forEach((report, i) => {
    events.push({
      id: `${report.id}-scan`,
      label: `Scan completed for ${report.url}`,
      url: report.url,
      kind: 'scan',
      timestamp: report.scoredAt,
    })
    if (i % 2 === 0) {
      events.push({
        id: `${report.id}-redesign`,
        label: `AI redesign generated for ${report.url}`,
        url: report.url,
        kind: 'redesign',
        timestamp: new Date(new Date(report.scoredAt).getTime() + 9 * 60 * 1000).toISOString(),
      })
    }
  })
  return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export function getRecentReports(): ReportSummary[] {
  return SITES.map((url, i) => {
    const seed = seedFromString(url)
    const categories = getCategoryScores(url)
    const overallScore = Math.round(
      categories.reduce((s, c) => s + c.score, 0) / categories.length
    )
    return {
      id: `report-${i}`,
      url,
      scoredAt: new Date(Date.now() - (i + 1) * 36e5 * (6 + seed % 20)).toISOString(),
      overallScore,
      status: i === SITES.length - 1 ? 'processing' : 'complete',
    }
  })
}
