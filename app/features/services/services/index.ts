import { apiRequest } from '@core/api/client'
import { _SERVICES_API_ENDPOINTS, USE_SERVICES_MOCK } from '../constants'
import { mockFetchServiceDetail, mockFetchServicesData } from '../mock'
import type {
  RawServiceDetailPayloadDto,
  RawServicesPayloadDto,
  ServiceSlug,
} from '../types'

export async function fetchServicesPayload(): Promise<RawServicesPayloadDto> {
  if (USE_SERVICES_MOCK) {
    return mockFetchServicesData()
  }

  return apiRequest<RawServicesPayloadDto>(_SERVICES_API_ENDPOINTS.servicesData)
}

export async function fetchServiceDetailPayload(
  slug: ServiceSlug,
): Promise<RawServiceDetailPayloadDto> {
  if (USE_SERVICES_MOCK) {
    return mockFetchServiceDetail(slug)
  }

  return apiRequest<RawServiceDetailPayloadDto>(_SERVICES_API_ENDPOINTS.serviceDetail(slug))
}
