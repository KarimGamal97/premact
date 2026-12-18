export type ContactChannel = 'whatsapp' | 'call' | 'message'
export type EnquiryType = 'new_business' | 'partnership' | 'other'
export type MarketCode =
  | 'egypt'
  | 'saudi_arabia'
  | 'uae'
  | 'qatar'
  | 'kuwait'
  | 'oman'
  | 'bahrain'
  | 'cross_regional'

export interface ContactEnquiryPayload {
  channel: ContactChannel
  enquiryType: EnquiryType
  fullName: string
  email?: string
  company?: string
  phone: string
  markets: MarketCode[]
  message: string
}

export interface ContactEnquiryResponse {
  referenceId: string
  receivedAt: string
}

export interface RawContactEnquiryRequestDto {
  channel: ContactChannel
  enquiry_type: EnquiryType
  full_name: string
  email?: string
  company?: string
  phone: string
  markets: MarketCode[]
  message: string
}

export interface RawContactEnquiryResponseDto {
  reference_id: string
  received_at: string
}
