import { computed, ref, type Ref } from 'vue'
import { useRotatingText } from '@shared/composables/useRotatingText'
import { HERO_ROTATING_LINE_COUNT, HERO_ROTATION_INTERVAL_MS } from '../constants'
import type { HomeProject } from '../types'

export function useHomeShowcase(projects: Ref<HomeProject[]>) {
  const selectedProjectId = ref<string>('grand-sky')
  const { currentIndex: currentLineIndex } = useRotatingText(HERO_ROTATING_LINE_COUNT, {
    intervalMs: HERO_ROTATION_INTERVAL_MS,
    loop: false,
  })

  const activeProject = computed<HomeProject | undefined>(() => {
    const list = projects.value
    if (!list.length) return undefined
    return list.find(project => project.id === selectedProjectId.value) ?? list[0]
  })

  function selectProject(projectId: string): void {
    selectedProjectId.value = projectId
  }

  return {
    selectedProjectId,
    activeProject,
    selectProject,
    currentLineIndex,
  }
}
