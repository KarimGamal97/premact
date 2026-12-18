import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchWorkPayload } from '../services'
import type { RawWorkPayloadDto, WorkData } from '../types'

function mapWorkPayload(dto: RawWorkPayloadDto): WorkData {
  return {
    projects: dto.projects.map(project => ({
      id: project.id,
      i18nKey: project.i18n_key,
      imageSrc: project.image_src,
      serviceTags: [...project.service_tags],
    })),
  }
}

export const useWorkStore = defineStore('work', () => {
  const data = ref<WorkData | null>(null)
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

  return {
    data,
    isLoading,
    error,
    loadWorkData,
  }
})
