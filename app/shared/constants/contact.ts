import type { ContactChannel, EnquiryType, MarketCode } from '@shared/types/contact'

export const USE_CONTACT_MOCK = true

export const _CONTACT_API_ENDPOINTS = {
  contactEnquiry: '/api/contact/enquiries',
} as const

export const CONTACT_CHANNELS: ReadonlyArray<{
  key: ContactChannel
  labelKey: string
}> = [
  { key: 'whatsapp', labelKey: 'contact.channels.whatsapp' },
  { key: 'call', labelKey: 'contact.channels.call' },
  { key: 'message', labelKey: 'contact.channels.message' },
]

export const ENQUIRY_TYPES: ReadonlyArray<{
  key: EnquiryType
  labelKey: string
}> = [
  { key: 'new_business', labelKey: 'contact.enquiryTypes.newBusiness' },
  { key: 'partnership', labelKey: 'contact.enquiryTypes.partnership' },
  { key: 'other', labelKey: 'contact.enquiryTypes.other' },
]

export const CONTACT_MARKETS: ReadonlyArray<{
  key: MarketCode
  labelKey: string
}> = [
  { key: 'egypt', labelKey: 'contact.markets.egypt' },
  { key: 'saudi_arabia', labelKey: 'contact.markets.saudiArabia' },
  { key: 'uae', labelKey: 'contact.markets.uae' },
  { key: 'qatar', labelKey: 'contact.markets.qatar' },
  { key: 'kuwait', labelKey: 'contact.markets.kuwait' },
  { key: 'oman', labelKey: 'contact.markets.oman' },
  { key: 'bahrain', labelKey: 'contact.markets.bahrain' },
  { key: 'cross_regional', labelKey: 'contact.markets.crossRegional' },
]
