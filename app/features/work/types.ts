export type WorkSlug =
  | 'al-tahhan'
  | 'linah-farms'
  | 'wee-cheese-production'
  | 'arabiano'
  | 'mawhub-identity'
  | 'peaky-paws'
  | 'perfect-sauce-identity'
  | 'tilegreen-identity'
  | 'ufeed'
  | 'bala-strategy'
  | 'mega-strategy'
  | 'wee-cheese-strategy'
  | 'elthlathih-stone'
  | 'gk-law'
  | 'mawhub-digital'
  | 'tilegreen-digital'
  | 'zylo3d'
  | 'bala-performance'
  | 'grand-sky-performance'
  | 'lutf-performance'
  | 'mega-performance'
  | 'wee-cheese-performance'
  | 'al-samadi-sweets'
  | 'dr-amina-store'
  | 'dr-amina-production'
  | 'luna-production'
  | 'diocast'
  | 'flexbox-production'
  | 'go-cheese'
  | 'mega-production'
  | 'perfect-sauce-production'
  | 'enaya-care'
  | 'flexbox-social'
  | 'hlayel'
  | 'mega-social'
  | 'st-moriz'
  | 'wee-cheese-social'
  | 'woow'

export type WorkProjectKey =
  | 'alTahhan'
  | 'linahFarms'
  | 'weeCheeseProduction'
  | 'arabiano'
  | 'mawhubIdentity'
  | 'peakyPaws'
  | 'perfectSauceIdentity'
  | 'tilegreenIdentity'
  | 'ufeed'
  | 'balaStrategy'
  | 'megaStrategy'
  | 'weeCheeseStrategy'
  | 'elthlathihStone'
  | 'gkLaw'
  | 'mawhubDigital'
  | 'tilegreenDigital'
  | 'zylo3d'
  | 'balaPerformance'
  | 'grandSkyPerformance'
  | 'lutfPerformance'
  | 'megaPerformance'
  | 'weeCheesePerformance'
  | 'alSamadiSweets'
  | 'drAminaStore'
  | 'drAminaProduction'
  | 'lunaProduction'
  | 'diocast'
  | 'flexboxProduction'
  | 'goCheese'
  | 'megaProduction'
  | 'perfectSauceProduction'
  | 'enayaCare'
  | 'flexboxSocial'
  | 'hlayel'
  | 'megaSocial'
  | 'stMoriz'
  | 'weeCheeseSocial'
  | 'woow'

export type WorkServiceTag =
  | 'brand-strategy'
  | 'brand-identity'
  | 'production'
  | 'studio'
  | 'social'
  | 'performance'
  | 'digital-solutions'

export type WorkLocation = 'egypt' | 'gulf' | 'regional'

export type WorkCategoryKey =
  | 'food'
  | 'hr'
  | 'petCare'
  | 'sustainability'
  | 'coffee'
  | 'healthcare'
  | 'buildingMaterials'
  | 'legal'
  | 'dentalTech'
  | 'travel'
  | 'fashion'
  | 'beauty'
  | 'logistics'
  | 'retail'

export type WorkResultMetricKey = 'm1' | 'm2' | 'm3'

export interface WorkLocationOption {
  key: WorkLocation
  labelKey: string
}

export interface WorkResultMetric {
  key: WorkResultMetricKey
  value: string
}

export interface WorkProjectItem {
  id: WorkSlug
  i18nKey: WorkProjectKey
  imageSrc: string
  categoryKey: WorkCategoryKey
  location: WorkLocation
  serviceTags: WorkServiceTag[]
}

export interface WorkData {
  projects: WorkProjectItem[]
}

export interface WorkCaseStudyData {
  id: WorkSlug
  i18nKey: WorkProjectKey
  heroImageSrc: string
  categoryKey: WorkCategoryKey
  location: WorkLocation
  serviceTags: WorkServiceTag[]
  galleryImages: string[]
  youtubeVideos: string[]
  results: WorkResultMetric[]
  nextProjectIds: [WorkSlug, WorkSlug]
}

export interface RawWorkProjectDto {
  id: WorkSlug
  i18n_key: WorkProjectKey
  image_src: string
  category_key: WorkCategoryKey
  location: WorkLocation
  service_tags: WorkServiceTag[]
}

export interface RawWorkPayloadDto {
  projects: RawWorkProjectDto[]
}

export interface RawWorkResultMetricDto {
  key: WorkResultMetricKey
  value: string
}

export interface RawWorkCaseStudyDto {
  id: WorkSlug
  i18n_key: WorkProjectKey
  hero_image_src: string
  category_key: WorkCategoryKey
  location: WorkLocation
  service_tags: WorkServiceTag[]
  gallery_images: string[]
  youtube_videos?: string[]
  results: RawWorkResultMetricDto[]
  next_project_ids: [WorkSlug, WorkSlug]
}
