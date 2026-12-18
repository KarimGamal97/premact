export type ServiceSlug =
  | 'consumer-insights'
  | 'brand-strategy'
  | 'brand-identity'
  | 'production'
  | 'studio'
  | 'social'
  | 'performance'
  | 'digital-solutions'

export type ServiceI18nKey =
  | 'consumerInsights'
  | 'brandStrategy'
  | 'brandIdentity'
  | 'production'
  | 'studio'
  | 'social'
  | 'performance'
  | 'digitalSolutions'

export type ServiceProjectKey =
  | 'grandSky'
  | 'weeCheese'
  | 'alYoumTak'
  | 'nileCoast'
  | 'deltaMotors'
  | 'qasrFoods'

export type ServiceTagKey =
  | 'researchTravel'
  | 'researchHospitality'
  | 'researchAutomotive'
  | 'strategyTravel'
  | 'strategyFood'
  | 'strategyMedia'
  | 'identityTravel'
  | 'identityFood'
  | 'identityMedia'
  | 'productionFood'
  | 'productionTravel'
  | 'productionHospitality'
  | 'studioTravel'
  | 'studioFood'
  | 'socialHospitality'
  | 'socialFood'
  | 'socialMedia'
  | 'performanceHospitality'
  | 'performanceAutomotive'
  | 'performanceFood'
  | 'digitalAutomotive'
  | 'digitalTravel'
  | 'digitalFood'

export interface ServiceWorkCard {
  id: string
  projectKey: ServiceProjectKey
  tagKey: ServiceTagKey
  imageSrc: string
}

export interface ServiceCatalogItem {
  id: ServiceSlug
  number: string
  i18nKey: ServiceI18nKey
  projects: ServiceWorkCard[]
}

export interface ServicesData {
  items: ServiceCatalogItem[]
}

export interface RawServiceWorkCardDto {
  id: string
  project_key: ServiceProjectKey
  tag_key: ServiceTagKey
  image_src: string
}

export interface RawServiceCatalogItemDto {
  id: ServiceSlug
  number: string
  i18n_key: ServiceI18nKey
  projects: RawServiceWorkCardDto[]
}

export interface RawServicesPayloadDto {
  items: RawServiceCatalogItemDto[]
}

export type ServiceDeliverableKey = '01' | '02' | '03'
export type ServiceStepKey = '1' | '2' | '3'

export type ServiceDetailTagKey =
  | 'brandIdentityStudio'
  | 'socialPerformance'
  | 'digitalSolutions'
  | 'consumerInsights'
  | 'brandStrategy'
  | 'productionStudio'
  | 'brandStrategyIdentity'
  | 'socialDigital'
  | 'brandIdentity'

export interface ServiceDeliverableItem {
  id: string
  number: ServiceDeliverableKey
  key: ServiceDeliverableKey
  imageSrc: string
}

export interface ServiceStepItem {
  number: ServiceStepKey
}

export interface ServiceDetailProject {
  id: string
  projectKey: ServiceProjectKey
  tagKey: ServiceDetailTagKey
  imageSrc: string
}

export interface ServiceNextService {
  id: ServiceSlug
  i18nKey: ServiceI18nKey
  imageSrc: string
}

export interface ServiceDetailData {
  id: ServiceSlug
  i18nKey: ServiceI18nKey
  heroImageSrc: string
  deliverables: ServiceDeliverableItem[]
  steps: ServiceStepItem[]
  projects: ServiceDetailProject[]
  nextService: ServiceNextService
}

export interface RawServiceDeliverableDto {
  id: string
  number: ServiceDeliverableKey
  key: ServiceDeliverableKey
  image_src: string
}

export interface RawServiceStepDto {
  number: ServiceStepKey
}

export interface RawServiceDetailProjectDto {
  id: string
  project_key: ServiceProjectKey
  tag_key: ServiceDetailTagKey
  image_src: string
}

export interface RawServiceNextServiceDto {
  id: ServiceSlug
  i18n_key: ServiceI18nKey
  image_src: string
}

export interface RawServiceDetailPayloadDto {
  id: ServiceSlug
  i18n_key: ServiceI18nKey
  hero_image_src: string
  deliverables: RawServiceDeliverableDto[]
  steps: RawServiceStepDto[]
  projects: RawServiceDetailProjectDto[]
  next_service: RawServiceNextServiceDto
}
