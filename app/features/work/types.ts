export type WorkProjectKey =
  | 'grandSky'
  | 'weeCheese'
  | 'alYoumTak'
  | 'nileCoast'
  | 'qasrFoods'
  | 'deltaMotors'

export type WorkServiceTag =
  | 'consumer-insights'
  | 'brand-strategy'
  | 'brand-identity'
  | 'production'
  | 'studio'
  | 'social'
  | 'performance'
  | 'digital-solutions'

export interface WorkProjectItem {
  id: string
  i18nKey: WorkProjectKey
  imageSrc: string
  serviceTags: WorkServiceTag[]
}

export interface WorkData {
  projects: WorkProjectItem[]
}

export interface RawWorkProjectDto {
  id: string
  i18n_key: WorkProjectKey
  image_src: string
  service_tags: WorkServiceTag[]
}

export interface RawWorkPayloadDto {
  projects: RawWorkProjectDto[]
}
