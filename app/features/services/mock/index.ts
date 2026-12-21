import type { WorkCategoryKey, WorkProjectKey, WorkSlug } from '@features/work'
import type {
  RawServiceDetailPayloadDto,
  RawServiceDetailProjectDto,
  RawServicesPayloadDto,
  ServiceSlug,
} from '../types'

interface ServiceProjectSeed {
  slug: WorkSlug
  key: WorkProjectKey
  category: WorkCategoryKey
  cover: string
}

const SERVICE_PROJECTS: Record<ServiceSlug, readonly ServiceProjectSeed[]> = {
  'brand-strategy': [
    { slug: 'bala-strategy', key: 'balaStrategy', category: 'coffee', cover: '/images/work/bala-strategy/cover.webp' },
    { slug: 'mega-strategy', key: 'megaStrategy', category: 'healthcare', cover: '/images/work/mega-strategy/cover.webp' },
    { slug: 'wee-cheese-strategy', key: 'weeCheeseStrategy', category: 'food', cover: '/images/work/wee-cheese-strategy/cover.webp' },
  ],
  'brand-identity': [
    { slug: 'arabiano', key: 'arabiano', category: 'food', cover: '/images/work/arabiano/cover.webp' },
    { slug: 'mawhub-identity', key: 'mawhubIdentity', category: 'hr', cover: '/images/work/mawhub-identity/cover.webp' },
    { slug: 'peaky-paws', key: 'peakyPaws', category: 'petCare', cover: '/images/work/peaky-paws/cover.webp' },
    { slug: 'perfect-sauce-identity', key: 'perfectSauceIdentity', category: 'food', cover: '/images/work/perfect-sauce-identity/cover.webp' },
    { slug: 'tilegreen-identity', key: 'tilegreenIdentity', category: 'sustainability', cover: '/images/work/tilegreen-identity/cover.webp' },
    { slug: 'ufeed', key: 'ufeed', category: 'hr', cover: '/images/work/ufeed/cover.webp' },
  ],
  production: [
    { slug: 'al-tahhan', key: 'alTahhan', category: 'food', cover: '/images/work/al-tahhan/cover.webp' },
    { slug: 'linah-farms', key: 'linahFarms', category: 'food', cover: '/images/work/linah-farms/cover.webp' },
    { slug: 'wee-cheese-production', key: 'weeCheeseProduction', category: 'food', cover: '/images/work/wee-cheese-production/cover.webp' },
    { slug: 'dr-amina-production', key: 'drAminaProduction', category: 'beauty', cover: '/images/work/dr-amina-production/cover.webp' },
    { slug: 'luna-production', key: 'lunaProduction', category: 'food', cover: '/images/work/luna-production/cover.webp' },
    { slug: 'dr-amina-store', key: 'drAminaStore', category: 'beauty', cover: '/images/work/dr-amina-store/cover.webp' },
    { slug: 'al-samadi-sweets', key: 'alSamadiSweets', category: 'food', cover: '/images/work/al-samadi-sweets/cover.webp' },
    { slug: 'perfect-sauce-production', key: 'perfectSauceProduction', category: 'food', cover: '/images/work/perfect-sauce-production/cover.webp' },
    { slug: 'flexbox-production', key: 'flexboxProduction', category: 'logistics', cover: '/images/work/flexbox-production/cover.webp' },
    { slug: 'go-cheese', key: 'goCheese', category: 'food', cover: '/images/work/go-cheese/cover.webp' },
    { slug: 'mega-production', key: 'megaProduction', category: 'healthcare', cover: '/images/work/mega-production/cover.webp' },
    { slug: 'diocast', key: 'diocast', category: 'healthcare', cover: '/images/work/diocast/cover.webp' },
  ],
  studio: [
    { slug: 'mega-production', key: 'megaProduction', category: 'healthcare', cover: '/images/work/mega-production/cover.webp' },
    { slug: 'diocast', key: 'diocast', category: 'healthcare', cover: '/images/work/diocast/cover.webp' },
    { slug: 'dr-amina-store', key: 'drAminaStore', category: 'beauty', cover: '/images/work/dr-amina-store/cover.webp' },
  ],
  social: [
    { slug: 'enaya-care', key: 'enayaCare', category: 'beauty', cover: '/images/work/enaya-care/cover.webp' },
    { slug: 'flexbox-social', key: 'flexboxSocial', category: 'logistics', cover: '/images/work/flexbox-social/cover.webp' },
    { slug: 'hlayel', key: 'hlayel', category: 'food', cover: '/images/work/hlayel/cover.webp' },
    { slug: 'mega-social', key: 'megaSocial', category: 'healthcare', cover: '/images/work/mega-social/cover.webp' },
    { slug: 'st-moriz', key: 'stMoriz', category: 'beauty', cover: '/images/work/st-moriz/cover.webp' },
    { slug: 'wee-cheese-social', key: 'weeCheeseSocial', category: 'food', cover: '/images/work/wee-cheese-social/cover.webp' },
    { slug: 'woow', key: 'woow', category: 'retail', cover: '/images/work/woow/cover.webp' },
  ],
  performance: [
    { slug: 'wee-cheese-performance', key: 'weeCheesePerformance', category: 'food', cover: '/images/work/wee-cheese-performance/cover.webp' },
    { slug: 'grand-sky-performance', key: 'grandSkyPerformance', category: 'travel', cover: '/images/work/grand-sky-performance/cover.webp' },
    { slug: 'mega-performance', key: 'megaPerformance', category: 'healthcare', cover: '/images/work/mega-performance/cover.webp' },
    { slug: 'bala-performance', key: 'balaPerformance', category: 'coffee', cover: '/images/work/bala-performance/cover.webp' },
    { slug: 'lutf-performance', key: 'lutfPerformance', category: 'fashion', cover: '/images/work/lutf-performance/cover.webp' },
  ],
  'digital-solutions': [
    { slug: 'elthlathih-stone', key: 'elthlathihStone', category: 'buildingMaterials', cover: '/images/work/elthlathih-stone/cover.webp' },
    { slug: 'gk-law', key: 'gkLaw', category: 'legal', cover: '/images/work/gk-law/cover.webp' },
    { slug: 'mawhub-digital', key: 'mawhubDigital', category: 'hr', cover: '/images/work/mawhub-digital/cover.webp' },
    { slug: 'tilegreen-digital', key: 'tilegreenDigital', category: 'sustainability', cover: '/images/work/tilegreen-digital/cover.webp' },
    { slug: 'zylo3d', key: 'zylo3d', category: 'dentalTech', cover: '/images/work/zylo3d/cover.webp' },
  ],
}

function mapProjects(serviceSlug: ServiceSlug): RawServiceDetailProjectDto[] {
  return SERVICE_PROJECTS[serviceSlug].map(item => ({
    id: `${serviceSlug}-${item.slug}`,
    work_slug: item.slug,
    project_key: item.key,
    category_key: item.category,
    image_src: item.cover,
  }))
}

const SERVICES_PAYLOAD_FIXTURE: RawServicesPayloadDto = {
  items: [
    {
      id: 'brand-strategy',
      number: '01',
      i18n_key: 'brandStrategy',
      projects: mapProjects('brand-strategy'),
    },
    {
      id: 'brand-identity',
      number: '02',
      i18n_key: 'brandIdentity',
      projects: mapProjects('brand-identity'),
    },
    {
      id: 'production',
      number: '03',
      i18n_key: 'production',
      projects: mapProjects('production'),
    },
    {
      id: 'studio',
      number: '04',
      i18n_key: 'studio',
      projects: mapProjects('studio'),
    },
    {
      id: 'social',
      number: '05',
      i18n_key: 'social',
      projects: mapProjects('social'),
    },
    {
      id: 'performance',
      number: '06',
      i18n_key: 'performance',
      projects: mapProjects('performance'),
    },
    {
      id: 'digital-solutions',
      number: '07',
      i18n_key: 'digitalSolutions',
      projects: mapProjects('digital-solutions'),
    },
  ],
}

const SERVICE_DETAIL_FIXTURES: Record<ServiceSlug, RawServiceDetailPayloadDto> = {
  'brand-strategy': {
    id: 'brand-strategy',
    i18n_key: 'brandStrategy',
    hero_image_src: '/images/services/brand-strategy-banner.webp',
    deliverables: [
      { id: 'bs-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-positioning.webp' },
      { id: 'bs-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-messaging.webp' },
      { id: 'bs-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-brand-platform.webp' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('brand-strategy'),
    next_service: {
      id: 'brand-identity',
      i18n_key: 'brandIdentity',
      image_src: '/images/services/brand-identity-banner.webp',
    },
  },
  'brand-identity': {
    id: 'brand-identity',
    i18n_key: 'brandIdentity',
    hero_image_src: '/images/services/brand-identity-banner.webp',
    deliverables: [
      { id: 'bi-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-visual-identity.webp' },
      { id: 'bi-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-design-system.webp' },
      { id: 'bi-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-brand-guidelines.webp' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('brand-identity'),
    next_service: {
      id: 'production',
      i18n_key: 'production',
      image_src: '/images/services/production-banner.webp',
    },
  },
  production: {
    id: 'production',
    i18n_key: 'production',
    hero_image_src: '/images/services/production-banner.webp',
    deliverables: [
      { id: 'pr-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-video-and-film.webp' },
      { id: 'pr-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-photography.webp' },
      { id: 'pr-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-content-shoots.webp' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('production'),
    next_service: {
      id: 'studio',
      i18n_key: 'studio',
      image_src: '/images/services/studio-banner.webp',
    },
  },
  studio: {
    id: 'studio',
    i18n_key: 'studio',
    hero_image_src: '/images/services/studio-banner.webp',
    deliverables: [
      { id: 'st-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-key-visuals.webp' },
      { id: 'st-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-campaign-assets.webp' },
      { id: 'st-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-design-support.webp' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('studio'),
    next_service: {
      id: 'social',
      i18n_key: 'social',
      image_src: '/images/services/social-banner.webp',
    },
  },
  social: {
    id: 'social',
    i18n_key: 'social',
    hero_image_src: '/images/services/social-banner.webp',
    deliverables: [
      { id: 'so-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-content-planning.webp' },
      { id: 'so-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-community-management.webp' },
      { id: 'so-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-channel-reporting.webp' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('social'),
    next_service: {
      id: 'performance',
      i18n_key: 'performance',
      image_src: '/images/services/performance-banner.webp',
    },
  },
  performance: {
    id: 'performance',
    i18n_key: 'performance',
    hero_image_src: '/images/services/performance-banner.webp',
    deliverables: [
      { id: 'pe-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-paid-media-planning.webp' },
      { id: 'pe-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-campaign-management.webp' },
      { id: 'pe-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-results-reporting.webp' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('performance'),
    next_service: {
      id: 'digital-solutions',
      i18n_key: 'digitalSolutions',
      image_src: '/images/services/digital-solutions-banner.webp',
    },
  },
  'digital-solutions': {
    id: 'digital-solutions',
    i18n_key: 'digitalSolutions',
    hero_image_src: '/images/services/digital-solutions-banner.webp',
    deliverables: [
      { id: 'ds-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-websites.webp' },
      { id: 'ds-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-platforms-and-tools.webp' },
      { id: 'ds-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-integrations-and-automation.webp' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('digital-solutions'),
    next_service: {
      id: 'brand-strategy',
      i18n_key: 'brandStrategy',
      image_src: '/images/services/brand-strategy-banner.webp',
    },
  },
}

export async function mockFetchServicesData(): Promise<RawServicesPayloadDto> {
  return SERVICES_PAYLOAD_FIXTURE
}

export async function mockFetchServiceDetail(slug: ServiceSlug): Promise<RawServiceDetailPayloadDto> {
  return SERVICE_DETAIL_FIXTURES[slug]
}
