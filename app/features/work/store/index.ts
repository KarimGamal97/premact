import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchWorkCaseStudy, fetchWorkPayload } from '../services'
import type {
  RawWorkCaseStudyDto,
  RawWorkPayloadDto,
  WorkCaseStudyData,
  WorkData,
  WorkSlug,
} from '../types'

function mapWorkPayload(dto: RawWorkPayloadDto): WorkData {
  return {
    projects: dto.projects.map(project => ({
      id: project.id,
      i18nKey: project.i18n_key,
      imageSrc: project.image_src,
      categoryKey: project.category_key,
      location: project.location,
      serviceTags: [...project.service_tags],
    })),
  }
}

function mapWorkCaseStudy(dto: RawWorkCaseStudyDto): WorkCaseStudyData {
  return {
    id: dto.id,
    i18nKey: dto.i18n_key,
    heroImageSrc: dto.hero_image_src,
    categoryKey: dto.category_key,
    location: dto.location,
    serviceTags: [...dto.service_tags],
    galleryImages: [...dto.gallery_images],
    youtubeVideos: dto.youtube_videos ? [...dto.youtube_videos] : [],
    results: dto.results.map(metric => ({
      key: metric.key,
      value: metric.value,
    })),
    nextProjectIds: [dto.next_project_ids[0], dto.next_project_ids[1]],
  }
}

export const useWorkStore = defineStore('work', () => {
  const data = ref<WorkData | null>(null)
  const caseStudies = ref<Partial<Record<WorkSlug, WorkCaseStudyData>>>({})
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function loadWorkData(): Promise<void> {
    if (data.value) return

    isLoading.value = true
    error.value = null
    try {
      const raw = await fetchWorkPayload()
      data.value = mapWorkPayload(raw)
    }
    catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Failed to load work data.'
    }
    finally {
      isLoading.value = false
    }
  }

  async function loadWorkCaseStudy(slug: WorkSlug): Promise<WorkCaseStudyData | null> {
    const cached = caseStudies.value[slug]
    if (cached) return cached

    isLoading.value = true
    error.value = null
    try {
      const raw = await fetchWorkCaseStudy(slug)
      const mapped = mapWorkCaseStudy(raw)
      caseStudies.value[slug] = mapped
      return mapped
    }
    catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Failed to load case study.'
      return null
    }
    finally {
      isLoading.value = false
    }
  }

  return {
    data,
    caseStudies,
    isLoading,
    error,
    loadWorkData,
    loadWorkCaseStudy,
  }
})
