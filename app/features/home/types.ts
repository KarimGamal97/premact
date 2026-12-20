import type { ServiceIconKey } from '@shared/types/common'

export type {
  ContactChannel,
  ContactEnquiryPayload,
  ContactEnquiryResponse,
  EnquiryType,
  MarketCode,
  RawContactEnquiryRequestDto,
  RawContactEnquiryResponseDto,
} from '@shared/types/contact'

export type HomeCaseServiceChipKey =
  | 'brandStrategy'
  | 'brandIdentity'
  | 'studio'
  | 'production'
  | 'social'
  | 'performance'
  | 'digitalSolutions'

export type HomeFeaturedCaseKey =
  | 'arabiano'
  | 'weeCheesePerformance'
  | 'alSamadiSweets'
  | 'peakyPaws'
  | 'gkLaw'
  | 'enayaCare'

export interface HomeProject {
  id: string
  i18nKey: 'arabiano' | 'weeCheesePerformance' | 'grandSkyPerformance'
  imageSrc: string
  href: string
}

export interface HomeFeaturedCase {
  id: string
  i18nKey: HomeFeaturedCaseKey
  imageSrc: string
  serviceChips: HomeCaseServiceChipKey[]
  href: string
}

export interface HomeService {
  id: string
  number: string
  i18nKey:
    | 'brandStrategy'
    | 'brandIdentity'
    | 'production'
    | 'studio'
    | 'social'
    | 'performance'
    | 'digitalSolutions'
  icon: ServiceIconKey
  previewImageSrc: string
  href: string
}

export interface HomeProcessStep {
  id: string
  number: string
  i18nKey: 'listen' | 'define' | 'launch'
}

export interface HomeClientLogo {
  id: string
  logoSrc: string
  name: string
}

export interface HomeData {
  projects: HomeProject[]
  featuredCases: HomeFeaturedCase[]
  services: HomeService[]
  processSteps: HomeProcessStep[]
  clientRows: HomeClientLogo[][]
  showreelPosterSrc: string
}

export interface RawHomeProjectDto {
  id: string
  i18n_key: HomeProject['i18nKey']
  image_src: string
  href: string
}

export interface RawHomeFeaturedCaseDto {
  id: string
  i18n_key: HomeFeaturedCaseKey
  image_src: string
  service_chips: HomeCaseServiceChipKey[]
  href: string
}

export interface RawHomeServiceDto {
  id: string
  number: string
  i18n_key: HomeService['i18nKey']
  icon: ServiceIconKey
  preview_image_src: string
  href: string
}

export interface RawHomeProcessStepDto {
  id: string
  number: string
  i18n_key: HomeProcessStep['i18nKey']
}

export interface RawHomeClientLogoDto {
  id: string
  logo_src: string
  name: string
}

export interface RawHomePayloadDto {
  projects: RawHomeProjectDto[]
  featured_cases: RawHomeFeaturedCaseDto[]
  services: RawHomeServiceDto[]
  process_steps: RawHomeProcessStepDto[]
  client_rows: RawHomeClientLogoDto[][]
  showreel_poster_src: string
}
