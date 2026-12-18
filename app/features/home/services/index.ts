import { apiRequest } from '@core/api/client'
import { _HOME_API_ENDPOINTS, USE_HOME_MOCK } from '../constants'
import { mockFetchHomeData } from '../mock'
import type { RawHomePayloadDto } from '../types'

export async function fetchHomePayload(): Promise<RawHomePayloadDto> {
  if (USE_HOME_MOCK) {
    return mockFetchHomeData()
  }

  return apiRequest<RawHomePayloadDto>(_HOME_API_ENDPOINTS.homeData)
}
