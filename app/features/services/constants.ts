import type { ServiceI18nKey, ServiceSlug } from './types'

export const USE_SERVICES_MOCK = true

export const _SERVICES_API_ENDPOINTS = {
  servicesData: '/api/services',
  serviceDetail: (slug: ServiceSlug) => `/api/services/${slug}`,
} as const

export const DEFAULT_SERVICE_SLUG: ServiceSlug = 'consumer-insights'

export const SERVICE_SLUGS: readonly ServiceSlug[] = [
  'consumer-insights',
  'brand-strategy',
  'brand-identity',
  'production',
  'studio',
  'social',
  'performance',
  'digital-solutions',
] as const

export const SERVICE_SLUG_TO_I18N_KEY: Record<ServiceSlug, ServiceI18nKey> = {
  'consumer-insights': 'consumerInsights',
  'brand-strategy': 'brandStrategy',
  'brand-identity': 'brandIdentity',
  production: 'production',
  studio: 'studio',
  social: 'social',
  performance: 'performance',
  'digital-solutions': 'digitalSolutions',
}

export function isServiceSlug(value: unknown): value is ServiceSlug {
  return typeof value === 'string' && (SERVICE_SLUGS as readonly string[]).includes(value)
}
