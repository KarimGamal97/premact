import { apiRequest } from '@core/api/client'
import { _WORK_API_ENDPOINTS, USE_WORK_MOCK } from '../constants'
import { mockFetchWorkData } from '../mock'
import type { RawWorkPayloadDto } from '../types'

export async function fetchWorkPayload(): Promise<RawWorkPayloadDto> {
  if (USE_WORK_MOCK) {
    return mockFetchWorkData()
  }

  return apiRequest<RawWorkPayloadDto>(_WORK_API_ENDPOINTS.workData)
}
