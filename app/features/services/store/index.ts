import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchServiceDetailPayload, fetchServicesPayload } from '../services'
import type {
  RawServiceDetailPayloadDto,
  RawServicesPayloadDto,
  ServiceDetailData,
  ServicesData,
  ServiceSlug,
} from '../types'

function mapServicesPayload(dto: RawServicesPayloadDto): ServicesData {
  return {
    items: dto.items.map(item => ({
      id: item.id,
      number: item.number,
      i18nKey: item.i18n_key,
      projects: item.projects.map(project => ({
        id: project.id,
        workSlug: project.work_slug,
        projectKey: project.project_key,
        categoryKey: project.category_key,
        imageSrc: project.image_src,
      })),
    })),
  }
}

function mapServiceDetailPayload(dto: RawServiceDetailPayloadDto): ServiceDetailData {
  return {
    id: dto.id,
    i18nKey: dto.i18n_key,
    heroImageSrc: dto.hero_image_src,
    deliverables: dto.deliverables.map(item => ({
      id: item.id,
      number: item.number,
      key: item.key,
      imageSrc: item.image_src,
    })),
    steps: dto.steps.map(step => ({
      number: step.number,
    })),
    projects: dto.projects.map(project => ({
      id: project.id,
      workSlug: project.work_slug,
      projectKey: project.project_key,
      categoryKey: project.category_key,
      imageSrc: project.image_src,
    })),
    nextService: {
      id: dto.next_service.id,
      i18nKey: dto.next_service.i18n_key,
      imageSrc: dto.next_service.image_src,
    },
  }
}

export const useServicesStore = defineStore('services', () => {
  const data = ref<ServicesData | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const detailsBySlug = ref<Partial<Record<ServiceSlug, ServiceDetailData>>>({})
  const detailLoading = ref(false)
  const detailError = ref<string | null>(null)

  async function loadServicesData(): Promise<void> {
    if (data.value) return

    isLoading.value = true
    error.value = null
    try {
      const raw = await fetchServicesPayload()
      data.value = mapServicesPayload(raw)
    }
    catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Failed to load services data.'
    }
    finally {
      isLoading.value = false
    }
  }

  async function loadServiceDetail(slug: ServiceSlug): Promise<ServiceDetailData | null> {
    const cached = detailsBySlug.value[slug]
    if (cached) return cached

    detailLoading.value = true
    detailError.value = null
    try {
      const raw = await fetchServiceDetailPayload(slug)
      const mapped = mapServiceDetailPayload(raw)
      detailsBySlug.value[slug] = mapped
      return mapped
    }
    catch (err: unknown) {
      detailError.value = err instanceof Error ? err.message : 'Failed to load service detail data.'
      return null
    }
    finally {
      detailLoading.value = false
    }
  }

  return {
    data,
    isLoading,
    error,
    loadServicesData,
    detailsBySlug,
    detailLoading,
    detailError,
    loadServiceDetail,
  }
})
