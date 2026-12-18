import type { RawServiceDetailPayloadDto, RawServicesPayloadDto, ServiceSlug } from '../types'

const SERVICES_PAYLOAD_FIXTURE: RawServicesPayloadDto = {
  items: [
    {
      id: 'consumer-insights',
      number: '01',
      i18n_key: 'consumerInsights',
      projects: [
        {
          id: 'ci-grand-sky',
          project_key: 'grandSky',
          tag_key: 'researchTravel',
          image_src: '/images/home/grand-sky.png',
        },
        {
          id: 'ci-nile-coast',
          project_key: 'nileCoast',
          tag_key: 'researchHospitality',
          image_src: '/images/projects/nile-coast.png',
        },
        {
          id: 'ci-delta-motors',
          project_key: 'deltaMotors',
          tag_key: 'researchAutomotive',
          image_src: '/images/projects/delta-motors.png',
        },
      ],
    },
    {
      id: 'brand-strategy',
      number: '02',
      i18n_key: 'brandStrategy',
      projects: [
        {
          id: 'bs-grand-sky',
          project_key: 'grandSky',
          tag_key: 'strategyTravel',
          image_src: '/images/home/grand-sky.png',
        },
        {
          id: 'bs-wee-cheese',
          project_key: 'weeCheese',
          tag_key: 'strategyFood',
          image_src: '/images/home/wee-cheese.png',
        },
        {
          id: 'bs-al-youm-tak',
          project_key: 'alYoumTak',
          tag_key: 'strategyMedia',
          image_src: '/images/home/al-youm-tak.png',
        },
      ],
    },
    {
      id: 'brand-identity',
      number: '03',
      i18n_key: 'brandIdentity',
      projects: [
        {
          id: 'bi-grand-sky',
          project_key: 'grandSky',
          tag_key: 'identityTravel',
          image_src: '/images/home/grand-sky.png',
        },
        {
          id: 'bi-wee-cheese',
          project_key: 'weeCheese',
          tag_key: 'identityFood',
          image_src: '/images/home/wee-cheese.png',
        },
        {
          id: 'bi-al-youm-tak',
          project_key: 'alYoumTak',
          tag_key: 'identityMedia',
          image_src: '/images/home/al-youm-tak.png',
        },
      ],
    },
    {
      id: 'production',
      number: '04',
      i18n_key: 'production',
      projects: [
        {
          id: 'pr-qasr-foods',
          project_key: 'qasrFoods',
          tag_key: 'productionFood',
          image_src: '/images/projects/qasr-foods.png',
        },
        {
          id: 'pr-grand-sky',
          project_key: 'grandSky',
          tag_key: 'productionTravel',
          image_src: '/images/home/grand-sky.png',
        },
        {
          id: 'pr-nile-coast',
          project_key: 'nileCoast',
          tag_key: 'productionHospitality',
          image_src: '/images/projects/nile-coast.png',
        },
      ],
    },
    {
      id: 'studio',
      number: '05',
      i18n_key: 'studio',
      projects: [
        {
          id: 'st-grand-sky',
          project_key: 'grandSky',
          tag_key: 'studioTravel',
          image_src: '/images/home/grand-sky.png',
        },
        {
          id: 'st-wee-cheese',
          project_key: 'weeCheese',
          tag_key: 'studioFood',
          image_src: '/images/home/wee-cheese.png',
        },
        {
          id: 'st-qasr-foods',
          project_key: 'qasrFoods',
          tag_key: 'studioFood',
          image_src: '/images/projects/qasr-foods.png',
        },
      ],
    },
    {
      id: 'social',
      number: '06',
      i18n_key: 'social',
      projects: [
        {
          id: 'so-nile-coast',
          project_key: 'nileCoast',
          tag_key: 'socialHospitality',
          image_src: '/images/projects/nile-coast.png',
        },
        {
          id: 'so-wee-cheese',
          project_key: 'weeCheese',
          tag_key: 'socialFood',
          image_src: '/images/home/wee-cheese.png',
        },
        {
          id: 'so-al-youm-tak',
          project_key: 'alYoumTak',
          tag_key: 'socialMedia',
          image_src: '/images/home/al-youm-tak.png',
        },
      ],
    },
    {
      id: 'performance',
      number: '07',
      i18n_key: 'performance',
      projects: [
        {
          id: 'pe-nile-coast',
          project_key: 'nileCoast',
          tag_key: 'performanceHospitality',
          image_src: '/images/projects/nile-coast.png',
        },
        {
          id: 'pe-delta-motors',
          project_key: 'deltaMotors',
          tag_key: 'performanceAutomotive',
          image_src: '/images/projects/delta-motors.png',
        },
        {
          id: 'pe-qasr-foods',
          project_key: 'qasrFoods',
          tag_key: 'performanceFood',
          image_src: '/images/projects/qasr-foods.png',
        },
      ],
    },
    {
      id: 'digital-solutions',
      number: '08',
      i18n_key: 'digitalSolutions',
      projects: [
        {
          id: 'ds-delta-motors',
          project_key: 'deltaMotors',
          tag_key: 'digitalAutomotive',
          image_src: '/images/projects/delta-motors.png',
        },
        {
          id: 'ds-grand-sky',
          project_key: 'grandSky',
          tag_key: 'digitalTravel',
          image_src: '/images/home/grand-sky.png',
        },
        {
          id: 'ds-wee-cheese',
          project_key: 'weeCheese',
          tag_key: 'digitalFood',
          image_src: '/images/home/wee-cheese.png',
        },
      ],
    },
  ],
}

const SERVICE_DETAIL_FIXTURES: Record<ServiceSlug, RawServiceDetailPayloadDto> = {
  'consumer-insights': {
    id: 'consumer-insights',
    i18n_key: 'consumerInsights',
    hero_image_src: '/images/services/consumer-insights-hero.png',
    deliverables: [
      {
        id: 'ci-del-01',
        number: '01',
        key: '01',
        image_src: '/images/services/deliverable-audience-research.png',
      },
      {
        id: 'ci-del-02',
        number: '02',
        key: '02',
        image_src: '/images/services/deliverable-market-study.png',
      },
      {
        id: 'ci-del-03',
        number: '03',
        key: '03',
        image_src: '/images/services/deliverable-insight-report.png',
      },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: [
      {
        id: 'ci-proj-grand-sky',
        project_key: 'grandSky',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/grand-sky.png',
      },
      {
        id: 'ci-proj-nile-coast',
        project_key: 'nileCoast',
        tag_key: 'socialPerformance',
        image_src: '/images/projects/nile-coast.png',
      },
      {
        id: 'ci-proj-delta-motors',
        project_key: 'deltaMotors',
        tag_key: 'digitalSolutions',
        image_src: '/images/projects/delta-motors.png',
      },
    ],
    next_service: {
      id: 'brand-strategy',
      i18n_key: 'brandStrategy',
      image_src: '/images/services/brand-strategy-banner.png',
    },
  },
  'brand-strategy': {
    id: 'brand-strategy',
    i18n_key: 'brandStrategy',
    hero_image_src: '/images/services/brand-strategy-banner.png',
    deliverables: [
      {
        id: 'bs-del-01',
        number: '01',
        key: '01',
        image_src: '/images/services/deliverable-positioning.png',
      },
      {
        id: 'bs-del-02',
        number: '02',
        key: '02',
        image_src: '/images/services/deliverable-messaging.png',
      },
      {
        id: 'bs-del-03',
        number: '03',
        key: '03',
        image_src: '/images/services/deliverable-brand-platform.png',
      },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: [
      {
        id: 'bs-proj-grand-sky',
        project_key: 'grandSky',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/grand-sky.png',
      },
      {
        id: 'bs-proj-wee-cheese',
        project_key: 'weeCheese',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/wee-cheese.png',
      },
      {
        id: 'bs-proj-al-youm-tak',
        project_key: 'alYoumTak',
        tag_key: 'brandIdentity',
        image_src: '/images/home/al-youm-tak.png',
      },
    ],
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
      {
        id: 'bi-del-01',
        number: '01',
        key: '01',
        image_src: '/images/services/deliverable-visual-identity.png',
      },
      {
        id: 'bi-del-02',
        number: '02',
        key: '02',
        image_src: '/images/services/deliverable-design-system.png',
      },
      {
        id: 'bi-del-03',
        number: '03',
        key: '03',
        image_src: '/images/services/deliverable-brand-guidelines.png',
      },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: [
      {
        id: 'bi-proj-grand-sky',
        project_key: 'grandSky',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/grand-sky.png',
      },
      {
        id: 'bi-proj-wee-cheese',
        project_key: 'weeCheese',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/wee-cheese.png',
      },
      {
        id: 'bi-proj-al-youm-tak',
        project_key: 'alYoumTak',
        tag_key: 'brandIdentity',
        image_src: '/images/home/al-youm-tak.png',
      },
    ],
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
      {
        id: 'pr-del-01',
        number: '01',
        key: '01',
        image_src: '/images/services/deliverable-video-and-film.png',
      },
      {
        id: 'pr-del-02',
        number: '02',
        key: '02',
        image_src: '/images/services/deliverable-photography.png',
      },
      {
        id: 'pr-del-03',
        number: '03',
        key: '03',
        image_src: '/images/services/deliverable-content-shoots.png',
      },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: [
      {
        id: 'pr-proj-qasr-foods',
        project_key: 'qasrFoods',
        tag_key: 'productionStudio',
        image_src: '/images/projects/qasr-foods.png',
      },
      {
        id: 'pr-proj-grand-sky',
        project_key: 'grandSky',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/grand-sky.png',
      },
      {
        id: 'pr-proj-nile-coast',
        project_key: 'nileCoast',
        tag_key: 'socialPerformance',
        image_src: '/images/projects/nile-coast.png',
      },
    ],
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
      {
        id: 'st-del-01',
        number: '01',
        key: '01',
        image_src: '/images/services/deliverable-key-visuals.png',
      },
      {
        id: 'st-del-02',
        number: '02',
        key: '02',
        image_src: '/images/services/deliverable-campaign-assets.png',
      },
      {
        id: 'st-del-03',
        number: '03',
        key: '03',
        image_src: '/images/services/deliverable-design-support.png',
      },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: [
      {
        id: 'st-proj-grand-sky',
        project_key: 'grandSky',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/grand-sky.png',
      },
      {
        id: 'st-proj-wee-cheese',
        project_key: 'weeCheese',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/wee-cheese.png',
      },
      {
        id: 'st-proj-qasr-foods',
        project_key: 'qasrFoods',
        tag_key: 'productionStudio',
        image_src: '/images/projects/qasr-foods.png',
      },
    ],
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
      {
        id: 'so-del-01',
        number: '01',
        key: '01',
        image_src: '/images/services/deliverable-content-planning.png',
      },
      {
        id: 'so-del-02',
        number: '02',
        key: '02',
        image_src: '/images/services/deliverable-community-management.png',
      },
      {
        id: 'so-del-03',
        number: '03',
        key: '03',
        image_src: '/images/services/deliverable-channel-reporting.png',
      },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: [
      {
        id: 'so-proj-nile-coast',
        project_key: 'nileCoast',
        tag_key: 'socialPerformance',
        image_src: '/images/projects/nile-coast.png',
      },
      {
        id: 'so-proj-wee-cheese',
        project_key: 'weeCheese',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/wee-cheese.png',
      },
      {
        id: 'so-proj-al-youm-tak',
        project_key: 'alYoumTak',
        tag_key: 'brandIdentity',
        image_src: '/images/home/al-youm-tak.png',
      },
    ],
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
      {
        id: 'pe-del-01',
        number: '01',
        key: '01',
        image_src: '/images/services/deliverable-paid-media-planning.png',
      },
      {
        id: 'pe-del-02',
        number: '02',
        key: '02',
        image_src: '/images/services/deliverable-campaign-management.png',
      },
      {
        id: 'pe-del-03',
        number: '03',
        key: '03',
        image_src: '/images/services/deliverable-results-reporting.png',
      },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: [
      {
        id: 'pe-proj-nile-coast',
        project_key: 'nileCoast',
        tag_key: 'socialPerformance',
        image_src: '/images/projects/nile-coast.png',
      },
      {
        id: 'pe-proj-delta-motors',
        project_key: 'deltaMotors',
        tag_key: 'digitalSolutions',
        image_src: '/images/projects/delta-motors.png',
      },
      {
        id: 'pe-proj-qasr-foods',
        project_key: 'qasrFoods',
        tag_key: 'productionStudio',
        image_src: '/images/projects/qasr-foods.png',
      },
    ],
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
      {
        id: 'ds-del-01',
        number: '01',
        key: '01',
        image_src: '/images/services/deliverable-websites.png',
      },
      {
        id: 'ds-del-02',
        number: '02',
        key: '02',
        image_src: '/images/services/deliverable-platforms-and-tools.png',
      },
      {
        id: 'ds-del-03',
        number: '03',
        key: '03',
        image_src: '/images/services/deliverable-integrations-and-automation.png',
      },
    ],
    steps: [{ number: '1' }, { number: '2' }, { number: '3' }],
    projects: [
      {
        id: 'ds-proj-delta-motors',
        project_key: 'deltaMotors',
        tag_key: 'digitalSolutions',
        image_src: '/images/projects/delta-motors.png',
      },
      {
        id: 'ds-proj-grand-sky',
        project_key: 'grandSky',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/grand-sky.png',
      },
      {
        id: 'ds-proj-wee-cheese',
        project_key: 'weeCheese',
        tag_key: 'brandIdentityStudio',
        image_src: '/images/home/wee-cheese.png',
      },
    ],
    next_service: {
      id: 'consumer-insights',
      i18n_key: 'consumerInsights',
      image_src: '/images/services/consumer-insights-hero.png',
    },
  },
}

export async function mockFetchServicesData(): Promise<RawServicesPayloadDto> {
  return SERVICES_PAYLOAD_FIXTURE
}

export async function mockFetchServiceDetail(slug: ServiceSlug): Promise<RawServiceDetailPayloadDto> {
  return SERVICE_DETAIL_FIXTURES[slug]
}
