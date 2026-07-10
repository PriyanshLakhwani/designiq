export interface RedesignOptions {
  spacing: boolean
  typography: boolean
  colors: boolean
  buttons: boolean
  accessibility: boolean
  darkMode: boolean
}

export const DEFAULT_REDESIGN_OPTIONS: RedesignOptions = {
  spacing: true,
  typography: true,
  colors: true,
  buttons: true,
  accessibility: true,
  darkMode: true,
}

export const ORIGINAL_OPTIONS: RedesignOptions = {
  spacing: false,
  typography: false,
  colors: false,
  buttons: false,
  accessibility: false,
  darkMode: false,
}

export interface RedesignControlMeta {
  key: keyof RedesignOptions
  label: string
  insight: string
}

export const REDESIGN_CONTROLS: RedesignControlMeta[] = [
  {
    key: 'spacing',
    label: 'Spacing',
    insight: 'Generous, consistent whitespace reduces visual clutter and helps the eye find what matters.',
  },
  {
    key: 'typography',
    label: 'Typography',
    insight: 'A clear type scale with intentional weights establishes hierarchy so users read in the right order.',
  },
  {
    key: 'colors',
    label: 'Colors',
    insight: 'Higher-contrast, purposeful color reduces eye strain and meets accessible contrast ratios.',
  },
  {
    key: 'buttons',
    label: 'Buttons',
    insight: 'Larger touch targets with clear hover/focus states make the primary action unmistakable.',
  },
  {
    key: 'accessibility',
    label: 'Accessibility',
    insight: 'Visible focus rings and labeled controls make the page usable with a keyboard or screen reader.',
  },
  {
    key: 'darkMode',
    label: 'Dark mode',
    insight: 'An eye-friendly dark surface for low-light use, without sacrificing contrast.',
  },
]
