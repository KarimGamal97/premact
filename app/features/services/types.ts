import type { WorkCategoryKey, WorkProjectKey, WorkSlug } from '@features/work'

export type ServiceSlug =
  | 'brand-strategy'
  | 'brand-identity'
  | 'production'
  | 'studio'
  | 'social'
  | 'performance'
  | 'digital-solutions'

export type ServiceI18nKey =
  | 'brandStrategy'
  | 'brandIdentity'
  | 'production'
  | 'studio'
  | 'social'
  | 'performance'
  | 'digitalSolutions'

export interface ServiceWorkCard {
  id: string
  workSlug: WorkSlug
  projectKey: WorkProjectKey
  categoryKey: WorkCategoryKey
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
  work_slug: WorkSlug
  project_key: WorkProjectKey
  category_key: WorkCategoryKey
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
  workSlug: WorkSlug
  projectKey: WorkProjectKey
  categoryKey: WorkCategoryKey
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
  work_slug: WorkSlug
  project_key: WorkProjectKey
  category_key: WorkCategoryKey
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
