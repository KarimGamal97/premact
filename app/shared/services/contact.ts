import { apiRequest } from '@core/api/client'
import { _CONTACT_API_ENDPOINTS, USE_CONTACT_MOCK } from '@shared/constants/contact'
import type {
  RawContactEnquiryRequestDto,
  RawContactEnquiryResponseDto,
} from '@shared/types/contact'

async function mockSubmitContactEnquiry(
  _payload: RawContactEnquiryRequestDto,
): Promise<RawContactEnquiryResponseDto> {
  await new Promise(resolve => setTimeout(resolve, 450))
  return {
    reference_id: `PM-${Math.floor(100000 + Math.random() * 900000)}`,
    received_at: new Date().toISOString(),
  }
}

export async function postContactEnquiry(
  payload: RawContactEnquiryRequestDto,
): Promise<RawContactEnquiryResponseDto> {
  if (USE_CONTACT_MOCK) {
    return mockSubmitContactEnquiry(payload)
  }

  return apiRequest<RawContactEnquiryResponseDto>(_CONTACT_API_ENDPOINTS.contactEnquiry, {
    method: 'POST',
    body: payload as unknown as Record<string, unknown>,
  })
}
