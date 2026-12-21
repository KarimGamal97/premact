import type {
  WorkLocation,
  WorkLocationOption,
  WorkProjectKey,
  WorkServiceTag,
  WorkSlug,
} from './types'

export const USE_WORK_MOCK = true

export const _WORK_API_ENDPOINTS = {
  workData: '/api/work',
  caseStudy: (slug: WorkSlug) => `/api/work/${slug}`,
} as const

export const WORK_SLUG_TO_I18N_KEY: Record<WorkSlug, WorkProjectKey> = {
  'al-tahhan': 'alTahhan',
  'linah-farms': 'linahFarms',
  'wee-cheese-production': 'weeCheeseProduction',
  arabiano: 'arabiano',
  'mawhub-identity': 'mawhubIdentity',
  'peaky-paws': 'peakyPaws',
  'perfect-sauce-identity': 'perfectSauceIdentity',
  'tilegreen-identity': 'tilegreenIdentity',
  ufeed: 'ufeed',
  'bala-strategy': 'balaStrategy',
  'mega-strategy': 'megaStrategy',
  'wee-cheese-strategy': 'weeCheeseStrategy',
  'elthlathih-stone': 'elthlathihStone',
  'gk-law': 'gkLaw',
  'mawhub-digital': 'mawhubDigital',
  'tilegreen-digital': 'tilegreenDigital',
  zylo3d: 'zylo3d',
  'bala-performance': 'balaPerformance',
  'grand-sky-performance': 'grandSkyPerformance',
  'lutf-performance': 'lutfPerformance',
  'mega-performance': 'megaPerformance',
  'wee-cheese-performance': 'weeCheesePerformance',
  'al-samadi-sweets': 'alSamadiSweets',
  'dr-amina-store': 'drAminaStore',
  'dr-amina-production': 'drAminaProduction',
  'luna-production': 'lunaProduction',
  diocast: 'diocast',
  'flexbox-production': 'flexboxProduction',
  'go-cheese': 'goCheese',
  'mega-production': 'megaProduction',
  'perfect-sauce-production': 'perfectSauceProduction',
  'enaya-care': 'enayaCare',
  'flexbox-social': 'flexboxSocial',
  hlayel: 'hlayel',
  'mega-social': 'megaSocial',
  'st-moriz': 'stMoriz',
  'wee-cheese-social': 'weeCheeseSocial',
  woow: 'woow',
}

export const WORK_SLUGS: readonly WorkSlug[] = Object.keys(WORK_SLUG_TO_I18N_KEY) as WorkSlug[]

export function isWorkSlug(value: unknown): value is WorkSlug {
  return typeof value === 'string' && value in WORK_SLUG_TO_I18N_KEY
}

export const WORK_SERVICE_FILTER_OPTIONS: ReadonlyArray<{
  key: WorkServiceTag
  labelKey: string
}> = [
  { key: 'brand-strategy', labelKey: 'services.items.brandStrategy.title' },
  { key: 'brand-identity', labelKey: 'services.items.brandIdentity.title' },
  { key: 'production', labelKey: 'services.items.production.title' },
  { key: 'studio', labelKey: 'services.items.studio.title' },
  { key: 'social', labelKey: 'services.items.social.title' },
  { key: 'performance', labelKey: 'services.items.performance.title' },
  { key: 'digital-solutions', labelKey: 'services.items.digitalSolutions.title' },
]

export const WORK_TAG_LABEL_MAP: Record<WorkServiceTag, string> = {
  'brand-strategy': 'services.items.brandStrategy.title',
  'brand-identity': 'services.items.brandIdentity.title',
  production: 'services.items.production.title',
  studio: 'services.items.studio.title',
  social: 'services.items.social.title',
  performance: 'services.items.performance.title',
  'digital-solutions': 'services.items.digitalSolutions.title',
}

export const WORK_LOCATION_FILTER_OPTIONS: readonly WorkLocationOption[] = [
  { key: 'egypt', labelKey: 'workPage.locations.egypt' },
  { key: 'gulf', labelKey: 'workPage.locations.gulf' },
  { key: 'regional', labelKey: 'workPage.locations.regional' },
] as const

export const WORK_LOCATION_LABEL_MAP: Record<WorkLocation, string> = {
  egypt: 'workPage.locations.egypt',
  gulf: 'workPage.locations.gulf',
  regional: 'workPage.locations.regional',
}
