import type { CategoryScore, ScanCategory } from '@/types/scan'

export type IssueSeverity = 'critical' | 'warning' | 'info'
export type RiskLevel = 'low' | 'moderate' | 'high'

export interface CodeSuggestion {
  before: string
  after: string
  language: string
}

export interface ReportIssue {
  id: string
  category: ScanCategory
  severity: IssueSeverity
  title: string
  description: string
  aiExplanation: string
  businessImpact: string
  code?: CodeSuggestion
}

export interface ReportDetail {
  id: string
  url: string
  scoredAt: string
  overallScore: number
  riskLevel: RiskLevel
  categories: CategoryScore[]
  issues: ReportIssue[]
}
