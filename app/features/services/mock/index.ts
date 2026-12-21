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
    { slug: 'wee-cheese-strategy', key: 'weeCheeseStrategy', category: 'food', cover: '/images/work/wee-cheese-strategy/cover.png' },
  ],
  'brand-identity': [
    { slug: 'al-tahhan', key: 'alTahhan', category: 'food', cover: '/images/home/tahan-cover.png' },
    { slug: 'linah-farms', key: 'linahFarms', category: 'food', cover: '/images/home/lina-cover.png' },
    { slug: 'arabiano', key: 'arabiano', category: 'food', cover: '/images/work/arabiano/cover.png' },
    { slug: 'mawhub-identity', key: 'mawhubIdentity', category: 'hr', cover: '/images/work/mawhub-identity/cover.png' },
    { slug: 'peaky-paws', key: 'peakyPaws', category: 'petCare', cover: '/images/work/peaky-paws/cover.jpg' },
    { slug: 'perfect-sauce-identity', key: 'perfectSauceIdentity', category: 'food', cover: '/images/work/perfect-sauce-identity/cover.png' },
    { slug: 'tilegreen-identity', key: 'tilegreenIdentity', category: 'sustainability', cover: '/images/work/tilegreen-identity/cover.jpg' },
    { slug: 'ufeed', key: 'ufeed', category: 'hr', cover: '/images/work/ufeed/cover.png' },
  ],
  production: [
    { slug: 'al-samadi-sweets', key: 'alSamadiSweets', category: 'food', cover: '/images/work/al-samadi-sweets/cover.png' },
    { slug: 'perfect-sauce-production', key: 'perfectSauceProduction', category: 'food', cover: '/images/work/perfect-sauce-production/cover.png' },
    { slug: 'flexbox-production', key: 'flexboxProduction', category: 'logistics', cover: '/images/work/flexbox-production/cover.png' },
    { slug: 'go-cheese', key: 'goCheese', category: 'food', cover: '/images/work/go-cheese/cover.png' },
    { slug: 'mega-production', key: 'megaProduction', category: 'healthcare', cover: '/images/work/mega-production/cover.png' },
    { slug: 'diocast', key: 'diocast', category: 'healthcare', cover: '/images/work/diocast/cover.png' },
    { slug: 'dr-amina-store', key: 'drAminaStore', category: 'beauty', cover: '/images/services/production-banner.png' },
  ],
  studio: [
    { slug: 'al-tahhan', key: 'alTahhan', category: 'food', cover: '/images/home/tahan-cover.png' },
    { slug: 'linah-farms', key: 'linahFarms', category: 'food', cover: '/images/home/lina-cover.png' },
    { slug: 'al-samadi-sweets', key: 'alSamadiSweets', category: 'food', cover: '/images/work/al-samadi-sweets/cover.png' },
    { slug: 'perfect-sauce-production', key: 'perfectSauceProduction', category: 'food', cover: '/images/work/perfect-sauce-production/cover.png' },
    { slug: 'diocast', key: 'diocast', category: 'healthcare', cover: '/images/work/diocast/cover.png' },
    { slug: 'mega-production', key: 'megaProduction', category: 'healthcare', cover: '/images/work/mega-production/cover.png' },
    { slug: 'dr-amina-store', key: 'drAminaStore', category: 'beauty', cover: '/images/services/production-banner.png' },
  ],
  social: [
    { slug: 'enaya-care', key: 'enayaCare', category: 'beauty', cover: '/images/work/enaya-care/cover.jpg' },
    { slug: 'flexbox-social', key: 'flexboxSocial', category: 'logistics', cover: '/images/work/flexbox-social/cover.png' },
    { slug: 'hlayel', key: 'hlayel', category: 'food', cover: '/images/work/hlayel/cover.jpg' },
    { slug: 'mega-social', key: 'megaSocial', category: 'healthcare', cover: '/images/work/mega-social/cover.png' },
    { slug: 'st-moriz', key: 'stMoriz', category: 'beauty', cover: '/images/work/st-moriz/cover.png' },
    { slug: 'wee-cheese-social', key: 'weeCheeseSocial', category: 'food', cover: '/images/work/wee-cheese-social/cover.png' },
    { slug: 'woow', key: 'woow', category: 'retail', cover: '/images/work/woow/cover.png' },
  ],
  performance: [
    { slug: 'wee-cheese-performance', key: 'weeCheesePerformance', category: 'food', cover: '/images/work/wee-cheese-performance/cover.webp' },
    { slug: 'grand-sky-performance', key: 'grandSkyPerformance', category: 'travel', cover: '/images/work/grand-sky-performance/cover.webp' },
    { slug: 'mega-performance', key: 'megaPerformance', category: 'healthcare', cover: '/images/work/mega-performance/cover.webp' },
    { slug: 'bala-performance', key: 'balaPerformance', category: 'coffee', cover: '/images/work/bala-performance/cover.webp' },
    { slug: 'lutf-performance', key: 'lutfPerformance', category: 'fashion', cover: '/images/work/lutf-performance/cover.webp' },
  ],
  'digital-solutions': [
    { slug: 'elthlathih-stone', key: 'elthlathihStone', category: 'buildingMaterials', cover: '/images/work/elthlathih-stone/cover.png' },
    { slug: 'gk-law', key: 'gkLaw', category: 'legal', cover: '/images/work/gk-law/cover.png' },
    { slug: 'mawhub-digital', key: 'mawhubDigital', category: 'hr', cover: '/images/work/mawhub-digital/cover.png' },
    { slug: 'tilegreen-digital', key: 'tilegreenDigital', category: 'sustainability', cover: '/images/work/tilegreen-digital/cover.png' },
    { slug: 'zylo3d', key: 'zylo3d', category: 'dentalTech', cover: '/images/work/zylo3d/cover.png' },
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
    hero_image_src: '/images/services/brand-strategy-banner.png',
    deliverables: [
      { id: 'bs-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-positioning.png' },
      { id: 'bs-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-messaging.png' },
      { id: 'bs-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-brand-platform.png' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('brand-strategy'),
    next_service: {
      id: 'brand-identity',
      i18n_key: 'brandIdentity',
      image_src: '/images/services/brand-identity-banner.png',
    },
  },
  'brand-identity': {
    id: 'brand-identity',
    i18n_key: 'brandIdentity',
    hero_image_src: '/images/services/brand-identity-banner.png',
    deliverables: [
      { id: 'bi-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-visual-identity.png' },
      { id: 'bi-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-design-system.png' },
      { id: 'bi-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-brand-guidelines.png' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('brand-identity'),
    next_service: {
      id: 'production',
      i18n_key: 'production',
      image_src: '/images/services/production-banner.png',
    },
  },
  production: {
    id: 'production',
    i18n_key: 'production',
    hero_image_src: '/images/services/production-banner.png',
    deliverables: [
      { id: 'pr-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-video-and-film.png' },
      { id: 'pr-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-photography.png' },
      { id: 'pr-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-content-shoots.png' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('production'),
    next_service: {
      id: 'studio',
      i18n_key: 'studio',
      image_src: '/images/services/studio-banner.png',
    },
  },
  studio: {
    id: 'studio',
    i18n_key: 'studio',
    hero_image_src: '/images/services/studio-banner.png',
    deliverables: [
      { id: 'st-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-key-visuals.png' },
      { id: 'st-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-campaign-assets.png' },
      { id: 'st-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-design-support.png' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('studio'),
    next_service: {
      id: 'social',
      i18n_key: 'social',
      image_src: '/images/services/social-banner.png',
    },
  },
  social: {
    id: 'social',
    i18n_key: 'social',
    hero_image_src: '/images/services/social-banner.png',
    deliverables: [
      { id: 'so-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-content-planning.png' },
      { id: 'so-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-community-management.png' },
      { id: 'so-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-channel-reporting.png' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('social'),
    next_service: {
      id: 'performance',
      i18n_key: 'performance',
      image_src: '/images/services/performance-banner.png',
    },
  },
  performance: {
    id: 'performance',
    i18n_key: 'performance',
    hero_image_src: '/images/services/performance-banner.png',
    deliverables: [
      { id: 'pe-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-paid-media-planning.png' },
      { id: 'pe-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-campaign-management.png' },
      { id: 'pe-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-results-reporting.png' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('performance'),
    next_service: {
      id: 'digital-solutions',
      i18n_key: 'digitalSolutions',
      image_src: '/images/services/digital-solutions-banner.png',
    },
  },
  'digital-solutions': {
    id: 'digital-solutions',
    i18n_key: 'digitalSolutions',
    hero_image_src: '/images/services/digital-solutions-banner.png',
    deliverables: [
      { id: 'ds-del-01', number: '01', key: '01', image_src: '/images/services/deliverable-websites.png' },
      { id: 'ds-del-02', number: '02', key: '02', image_src: '/images/services/deliverable-platforms-and-tools.png' },
      { id: 'ds-del-03', number: '03', key: '03', image_src: '/images/services/deliverable-integrations-and-automation.png' },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: mapProjects('digital-solutions'),
    next_service: {
      id: 'brand-strategy',
      i18n_key: 'brandStrategy',
      image_src: '/images/services/brand-strategy-banner.png',
    },
  },
}

export async function mockFetchServicesData(): Promise<RawServicesPayloadDto> {
  return SERVICES_PAYLOAD_FIXTURE
}

export async function mockFetchServiceDetail(slug: ServiceSlug): Promise<RawServiceDetailPayloadDto> {
  return SERVICE_DETAIL_FIXTURES[slug]
}
