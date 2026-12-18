import { computed, ref, watch, type Ref } from 'vue'
import { DEFAULT_SERVICE_SLUG } from '../constants'
import type { ServiceCatalogItem, ServiceSlug } from '../types'

export function useServicesIndex(items: Ref<ServiceCatalogItem[]>) {
  const route = useRoute()
  const router = useRouter()

  function resolveValidSlug(value: unknown): ServiceSlug | null {
    if (typeof value !== 'string') return null
    const match = items.value.find(item => item.id === value)
    return match ? match.id : null
  }

  const selectedServiceId = ref<ServiceSlug>(
    resolveValidSlug(route.query.service) ?? items.value[0]?.id ?? DEFAULT_SERVICE_SLUG,
  )

  watch(
    () => route.query.service,
    (nextQuery) => {
      const valid = resolveValidSlug(nextQuery)
      if (valid) {
        selectedServiceId.value = valid
      }
    },
  )

  const activeService = computed<ServiceCatalogItem | undefined>(() => {
    return items.value.find(item => item.id === selectedServiceId.value) ?? items.value[0]
  })

  function selectService(slug: ServiceSlug): void {
    selectedServiceId.value = slug
    router.replace({ query: { ...route.query, service: slug } })
  }

  return {
    selectedServiceId,
    activeService,
    selectService,
  }
}
