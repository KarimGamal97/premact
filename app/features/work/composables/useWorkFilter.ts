import { computed, ref, watch, type Ref } from 'vue'
import {
  WORK_LOCATION_FILTER_OPTIONS,
  WORK_LOCATION_LABEL_MAP,
  WORK_SERVICE_FILTER_OPTIONS,
  WORK_TAG_LABEL_MAP,
} from '../constants'
import type { WorkLocation, WorkProjectItem, WorkServiceTag } from '../types'

export type WorkFilterValue = WorkServiceTag | 'all'
export type WorkLocationFilterValue = WorkLocation | 'all'

export function useWorkFilter(projects: Ref<WorkProjectItem[]>) {
  const route = useRoute()
  const router = useRouter()

  function resolveValidService(value: unknown): WorkFilterValue {
    if (typeof value !== 'string') return 'all'
    const valid = WORK_SERVICE_FILTER_OPTIONS.some(option => option.key === value)
    return valid ? (value as WorkServiceTag) : 'all'
  }

  function resolveValidLocation(value: unknown): WorkLocationFilterValue {
    if (typeof value !== 'string') return 'all'
    const valid = WORK_LOCATION_FILTER_OPTIONS.some(option => option.key === value)
    return valid ? (value as WorkLocation) : 'all'
  }

  const selectedService = ref<WorkFilterValue>(resolveValidService(route.query.service))
  const selectedLocation = ref<WorkLocationFilterValue>(resolveValidLocation(route.query.location))

  watch(
    () => route.query.service,
    (nextQuery) => {
      selectedService.value = resolveValidService(nextQuery)
    },
  )

  watch(
    () => route.query.location,
    (nextQuery) => {
      selectedLocation.value = resolveValidLocation(nextQuery)
    },
  )

  const filteredProjects = computed<WorkProjectItem[]>(() => {
    return projects.value.filter((project) => {
      const matchesService = selectedService.value === 'all'
        || project.serviceTags.includes(selectedService.value)
      const matchesLocation = selectedLocation.value === 'all'
        || project.location === selectedLocation.value
      return matchesService && matchesLocation
    })
  })

  const activeFilterLabelKey = computed<string>(() => {
    if (selectedService.value === 'all') {
      return 'workPage.filterAll'
    }
    return WORK_TAG_LABEL_MAP[selectedService.value]
  })

  const activeLocationLabelKey = computed<string>(() => {
    if (selectedLocation.value === 'all') {
      return 'workPage.locationFilterAll'
    }
    return WORK_LOCATION_LABEL_MAP[selectedLocation.value]
  })

  const hasActiveFilter = computed<boolean>(() => {
    return selectedService.value !== 'all' || selectedLocation.value !== 'all'
  })

  function syncQuery(service: WorkFilterValue, location: WorkLocationFilterValue): void {
    const nextQuery = { ...route.query }
    if (service === 'all') {
      delete nextQuery.service
    }
    else {
      nextQuery.service = service
    }

    if (location === 'all') {
      delete nextQuery.location
    }
    else {
      nextQuery.location = location
    }

    router.replace({ query: nextQuery })
  }

  function selectService(value: WorkFilterValue): void {
    selectedService.value = value
    syncQuery(value, selectedLocation.value)
  }

  function selectLocation(value: WorkLocationFilterValue): void {
    selectedLocation.value = value
    syncQuery(selectedService.value, value)
  }

  function clearFilter(): void {
    selectedService.value = 'all'
    selectedLocation.value = 'all'
    syncQuery('all', 'all')
  }

  return {
    selectedService,
    selectedLocation,
    filteredProjects,
    activeFilterLabelKey,
    activeLocationLabelKey,
    hasActiveFilter,
    selectService,
    selectLocation,
    clearFilter,
  }
}
