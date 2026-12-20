import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchHomePayload } from '../services'
import type { HomeData, RawHomePayloadDto } from '../types'

function mapHomePayload(dto: RawHomePayloadDto): HomeData {
  return {
    showreelPosterSrc: dto.showreel_poster_src,
    projects: dto.projects.map(project => ({
      id: project.id,
      i18nKey: project.i18n_key,
      imageSrc: project.image_src,
      href: project.href,
    })),
    featuredCases: dto.featured_cases.map(item => ({
      id: item.id,
      i18nKey: item.i18n_key,
      imageSrc: item.image_src,
      serviceChips: item.service_chips,
      href: item.href,
    })),
    services: dto.services.map(service => ({
      id: service.id,
      number: service.number,
      i18nKey: service.i18n_key,
      icon: service.icon,
      previewImageSrc: service.preview_image_src,
      href: service.href,
    })),
    processSteps: dto.process_steps.map(step => ({
      id: step.id,
      number: step.number,
      i18nKey: step.i18n_key,
    })),
    clientRows: dto.client_rows.map(row =>
      row.map(client => ({
        id: client.id,
        logoSrc: client.logo_src,
        name: client.name,
      })),
    ),
  }
}

export const useHomeStore = defineStore('home', () => {
  const data = ref<HomeData | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function loadHomeData(): Promise<void> {
    if (data.value) return

    isLoading.value = true
    error.value = null
    try {
      const raw = await fetchHomePayload()
      data.value = mapHomePayload(raw)
    }
    catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Failed to load home data.'
    }
    finally {
      isLoading.value = false
    }
  }

  return {
    data,
    isLoading,
    error,
    loadHomeData,
  }
})
