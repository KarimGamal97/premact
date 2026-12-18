import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchAboutPayload } from '../services'
import type { AboutData, RawAboutPayloadDto } from '../types'

function mapAboutPayload(dto: RawAboutPayloadDto): AboutData {
  return {
    processNodes: dto.process_nodes.map(node => ({
      id: node.id,
      armIndex: node.arm_index,
      position: node.position,
      i18nKey: node.i18n_key,
    })),
  }
}

export const useAboutStore = defineStore('about', () => {
  const data = ref<AboutData | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function loadAboutData(): Promise<void> {
    if (data.value) return

    isLoading.value = true
    error.value = null
    try {
      const raw = await fetchAboutPayload()
      data.value = mapAboutPayload(raw)
    }
    catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Failed to load about data.'
    }
    finally {
      isLoading.value = false
    }
  }

  return {
    data,
    isLoading,
    error,
    loadAboutData,
  }
})
