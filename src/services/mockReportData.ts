import type { ReportDetail, ReportIssue, RiskLevel } from '@/types/report'
import { getCategoryScores, getRecentReports } from '@/services/mockDashboardData'

const ISSUE_LIBRARY: Omit<ReportIssue, 'id'>[] = [
  {
    category: 'accessibility',
    severity: 'critical',
    title: 'Buttons rely on color alone to show state',
    description:
      'Disabled and active buttons are distinguished only by a slight color shift, which fails WCAG 2.1 for users with low vision or color blindness.',
    aiExplanation:
      'Screen magnifier and color-blind users cannot reliably tell an active control from a disabled one. Adding a secondary cue — opacity, an icon, or a border — makes state legible without relying on hue.',
    businessImpact: 'Est. 4–7% of visitors have some form of color vision deficiency.',
    code: {
      language: 'tsx',
      before: `<button className={active ? 'bg-blue-600' : 'bg-blue-300'}>\n  Save\n</button>`,
      after: `<button\n  className={active ? 'bg-blue-600' : 'bg-blue-300 opacity-50'}\n  aria-disabled={!active}\n>\n  Save\n</button>`,
    },
  },
  {
    category: 'accessibility',
    severity: 'warning',
    title: 'Form inputs missing associated labels',
    description:
      'Three inputs in the checkout form use placeholder text instead of a <label>, so screen readers announce them as unlabeled.',
    aiExplanation:
      'Placeholders disappear on focus and are not a substitute for labels. Pairing each input with a persistent, programmatically-associated label fixes this for assistive tech and improves scannability for sighted users too.',
    businessImpact: 'Checkout forms are the highest-abandonment surface on most sites.',
    code: {
      language: 'tsx',
      before: `<input placeholder="Email address" />`,
      after: `<label htmlFor="email">Email address</label>\n<input id="email" placeholder="you@example.com" />`,
    },
  },
  {
    category: 'performance',
    severity: 'critical',
    title: 'Largest Contentful Paint image is unoptimized',
    description:
      'The hero image is served as an uncompressed 3.2MB PNG with no responsive sizing, dominating the LCP metric.',
    aiExplanation:
      'Converting to a modern format and serving responsive sizes lets the browser download only what the viewport needs, which is typically an 80–90% byte reduction with no visible quality loss.',
    businessImpact: 'Each 100ms of added load time correlates with measurable conversion loss.',
    code: {
      language: 'tsx',
      before: `<img src="/hero.png" />`,
      after: `<img\n  src="/hero.webp"\n  srcSet="/hero-480.webp 480w, /hero-960.webp 960w"\n  sizes="(max-width: 640px) 480px, 960px"\n  loading="eager"\n  fetchPriority="high"\n/>`,
    },
  },
  {
    category: 'performance',
    severity: 'warning',
    title: 'Render-blocking third-party script in <head>',
    description:
      'An analytics script loads synchronously before first paint, delaying Time to Interactive by roughly 400ms.',
    aiExplanation:
      'Deferring non-critical scripts lets the page paint and become interactive first, while analytics still loads shortly after — visitors rarely notice the few-hundred-millisecond delay in tracking.',
    businessImpact: 'Directly affects Core Web Vitals, which influences search ranking.',
    code: {
      language: 'html',
      before: `<script src="https://analytics.example.com/tag.js"></script>`,
      after: `<script src="https://analytics.example.com/tag.js" defer></script>`,
    },
  },
  {
    category: 'seo',
    severity: 'warning',
    title: 'Duplicate and missing meta descriptions',
    description:
      'Twelve pages share an identical meta description, and four product pages have none at all.',
    aiExplanation:
      'Search engines use meta descriptions to generate result snippets. Unique, page-specific descriptions improve click-through rate and reduce the odds of Google rewriting the snippet itself.',
    businessImpact: 'Snippet quality is one of the few on-page factors you fully control.',
  },
  {
    category: 'seo',
    severity: 'info',
    title: 'Heading hierarchy skips levels',
    description: 'Several pages jump from <h1> directly to <h3>, skipping <h2>.',
    aiExplanation:
      'A clean heading outline helps both search engines and screen-reader users navigate the page structure. This is low-severity but easy to fix during your next content pass.',
    businessImpact: 'Minor SEO and accessibility signal, cheap to fix in bulk.',
  },
  {
    category: 'ux',
    severity: 'critical',
    title: 'Primary CTA is below the fold on mobile',
    description:
      'On viewports under 400px, the "Get started" button requires a full scroll to reach, hidden behind a tall decorative hero.',
    aiExplanation:
      'Mobile traffic converts best when the primary action is visible without scrolling. Compressing the hero on small viewports keeps the visual impact while surfacing the CTA immediately.',
    businessImpact: 'Mobile sessions are typically 55–65% of total traffic for this type of site.',
  },
  {
    category: 'ux',
    severity: 'warning',
    title: 'Destructive action has no confirmation step',
    description: '"Delete account" fires immediately on click with no confirmation dialog.',
    aiExplanation:
      'A confirmation step for irreversible actions prevents accidental data loss and is a well-established UX convention users expect — its absence reads as a trust signal problem, not just a UX gap.',
    businessImpact: 'Reduces support tickets from accidental deletions.',
  },
]

function seedFromString(input: string) {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

export function riskFromScore(score: number): RiskLevel {
  if (score >= 85) return 'low'
  if (score >= 60) return 'moderate'
  return 'high'
}

export function buildIssuesForUrl(url: string, idPrefix: string): ReportIssue[] {
  const seed = seedFromString(url)
  const issueCount = 4 + (seed % 3)
  return ISSUE_LIBRARY.slice(0, issueCount).map((issue, i) => ({
    ...issue,
    id: `${idPrefix}-issue-${i}`,
  }))
}

export function getReportDetail(id: string): ReportDetail | null {
  const reports = getRecentReports()
  const summary = reports.find((r) => r.id === id)
  if (!summary) return null

  const categories = getCategoryScores(summary.url)
  const issues = buildIssuesForUrl(summary.url, id)

  return {
    id,
    url: summary.url,
    scoredAt: summary.scoredAt,
    overallScore: summary.overallScore,
    riskLevel: riskFromScore(summary.overallScore),
    categories,
    issues,
  }
}
