import type { RawAboutPayloadDto } from '../types'

const ABOUT_PAYLOAD_FIXTURE: RawAboutPayloadDto = {
  process_nodes: [
    { id: 'listen', arm_index: 0, position: 'spine', i18n_key: 'listen' },
    { id: 'insight', arm_index: 0, position: 'tip', i18n_key: 'insight' },
    { id: 'define', arm_index: 1, position: 'spine', i18n_key: 'define' },
    { id: 'bring-to-life', arm_index: 1, position: 'tip', i18n_key: 'bringToLife' },
    { id: 'launch', arm_index: 2, position: 'spine', i18n_key: 'launch' },
    { id: 'learn', arm_index: 2, position: 'tip', i18n_key: 'learn' },
  ],
}

export async function mockFetchAboutData(): Promise<RawAboutPayloadDto> {
  return ABOUT_PAYLOAD_FIXTURE
}
