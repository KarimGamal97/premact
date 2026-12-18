import { apiRequest } from '@core/api/client'
import { _ABOUT_API_ENDPOINTS, USE_ABOUT_MOCK } from '../constants'
import { mockFetchAboutData } from '../mock'
import type { RawAboutPayloadDto } from '../types'

export async function fetchAboutPayload(): Promise<RawAboutPayloadDto> {
  if (USE_ABOUT_MOCK) {
    return mockFetchAboutData()
  }

  return apiRequest<RawAboutPayloadDto>(_ABOUT_API_ENDPOINTS.aboutData)
}
