import { computed, ref, watch, type Ref } from 'vue'
import { WORK_SERVICE_FILTER_OPTIONS, WORK_TAG_LABEL_MAP } from '../constants'
import type { WorkProjectItem, WorkServiceTag } from '../types'

export type WorkFilterValue = WorkServiceTag | 'all'

export function useWorkFilter(projects: Ref<WorkProjectItem[]>) {
  const route = useRoute()
  const router = useRouter()

  function resolveValidFilter(value: unknown): WorkFilterValue {
    if (typeof value !== 'string') return 'all'
    const valid = WORK_SERVICE_FILTER_OPTIONS.some(option => option.key === value)
    return valid ? (value as WorkServiceTag) : 'all'
  }

  const selectedService = ref<WorkFilterValue>(resolveValidFilter(route.query.service))
  const activeProject = ref<WorkProjectItem | null>(null)

  watch(
    () => route.query.service,
    (nextQuery) => {
      selectedService.value = resolveValidFilter(nextQuery)
    },
  )

  const filteredProjects = computed<WorkProjectItem[]>(() => {
    if (selectedService.value === 'all') {
      return projects.value
    }
    return projects.value.filter(project =>
      project.serviceTags.includes(selectedService.value as WorkServiceTag),
    )
  })

  const activeFilterLabelKey = computed<string>(() => {
    if (selectedService.value === 'all') {
      return 'workPage.filterAll'
    }
    return WORK_TAG_LABEL_MAP[selectedService.value]
  })

  function selectService(value: WorkFilterValue): void {
    selectedService.value = value
    if (value === 'all') {
      const nextQuery = { ...route.query }
      delete nextQuery.service
      router.replace({ query: nextQuery })
    }
    else {
      router.replace({ query: { ...route.query, service: value } })
    }
  }

  function clearFilter(): void {
    selectService('all')
  }

  function openProjectModal(project: WorkProjectItem): void {
    activeProject.value = project
  }

  function closeProjectModal(): void {
    activeProject.value = null
  }

  return {
    selectedService,
    filteredProjects,
    activeFilterLabelKey,
    activeProject,
    selectService,
    clearFilter,
    openProjectModal,
    closeProjectModal,
  }
}
