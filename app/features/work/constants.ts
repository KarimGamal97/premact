import type { WorkServiceTag } from './types'

export const USE_WORK_MOCK = true

export const _WORK_API_ENDPOINTS = {
  workData: '/api/work',
} as const

export const WORK_SERVICE_FILTER_OPTIONS: ReadonlyArray<{
  key: WorkServiceTag
  labelKey: string
}> = [
  { key: 'consumer-insights', labelKey: 'services.items.consumerInsights.title' },
  { key: 'brand-strategy', labelKey: 'services.items.brandStrategy.title' },
  { key: 'brand-identity', labelKey: 'services.items.brandIdentity.title' },
  { key: 'production', labelKey: 'services.items.production.title' },
  { key: 'studio', labelKey: 'services.items.studio.title' },
  { key: 'social', labelKey: 'services.items.social.title' },
  { key: 'performance', labelKey: 'services.items.performance.title' },
  { key: 'digital-solutions', labelKey: 'services.items.digitalSolutions.title' },
]

export const WORK_TAG_LABEL_MAP: Record<WorkServiceTag, string> = {
  'consumer-insights': 'services.items.consumerInsights.title',
  'brand-strategy': 'services.items.brandStrategy.title',
  'brand-identity': 'services.items.brandIdentity.title',
  production: 'services.items.production.title',
  studio: 'services.items.studio.title',
  social: 'services.items.social.title',
  performance: 'services.items.performance.title',
  'digital-solutions': 'services.items.digitalSolutions.title',
}
