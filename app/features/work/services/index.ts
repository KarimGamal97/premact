import { apiRequest } from '@core/api/client'
import { _WORK_API_ENDPOINTS, USE_WORK_MOCK } from '../constants'
import { mockFetchWorkCaseStudy, mockFetchWorkData } from '../mock'
import type { RawWorkCaseStudyDto, RawWorkPayloadDto, WorkSlug } from '../types'

export async function fetchWorkPayload(): Promise<RawWorkPayloadDto> {
  if (USE_WORK_MOCK) {
    return mockFetchWorkData()
  }

  return apiRequest<RawWorkPayloadDto>(_WORK_API_ENDPOINTS.workData)
}

export async function fetchWorkCaseStudy(slug: WorkSlug): Promise<RawWorkCaseStudyDto> {
  if (USE_WORK_MOCK) {
    return mockFetchWorkCaseStudy(slug)
  }

  return apiRequest<RawWorkCaseStudyDto>(_WORK_API_ENDPOINTS.caseStudy(slug))
}
