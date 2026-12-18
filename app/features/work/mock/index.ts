import type { RawWorkPayloadDto } from '../types'

const WORK_PAYLOAD_FIXTURE: RawWorkPayloadDto = {
  projects: [
    {
      id: 'grand-sky',
      i18n_key: 'grandSky',
      image_src: '/images/home/grand-sky.png',
      service_tags: ['brand-identity', 'studio'],
    },
    {
      id: 'wee-cheese',
      i18n_key: 'weeCheese',
      image_src: '/images/home/wee-cheese.png',
      service_tags: ['brand-identity', 'studio'],
    },
    {
      id: 'al-youm-tak',
      i18n_key: 'alYoumTak',
      image_src: '/images/home/al-youm-tak.png',
      service_tags: ['brand-identity'],
    },
    {
      id: 'nile-coast',
      i18n_key: 'nileCoast',
      image_src: '/images/projects/nile-coast.png',
      service_tags: ['social', 'performance'],
    },
    {
      id: 'qasr-foods',
      i18n_key: 'qasrFoods',
      image_src: '/images/projects/qasr-foods.png',
      service_tags: ['production', 'studio'],
    },
    {
      id: 'delta-motors',
      i18n_key: 'deltaMotors',
      image_src: '/images/projects/delta-motors.png',
      service_tags: ['digital-solutions'],
    },
  ],
}

export async function mockFetchWorkData(): Promise<RawWorkPayloadDto> {
  return WORK_PAYLOAD_FIXTURE
}
