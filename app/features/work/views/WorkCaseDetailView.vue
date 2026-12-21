<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import WorkCaseGallerySection from '../components/WorkCaseGallerySection.vue'
import WorkCaseHeroSection from '../components/WorkCaseHeroSection.vue'
import WorkCaseNextSection from '../components/WorkCaseNextSection.vue'
import WorkCaseResultsSection from '../components/WorkCaseResultsSection.vue'
import WorkCaseStorySection from '../components/WorkCaseStorySection.vue'
import WorkCaseVideoSection from '../components/WorkCaseVideoSection.vue'
import { useWorkStore } from '../store'
import type { WorkProjectItem, WorkSlug } from '../types'

interface Props {
  slug: WorkSlug
}

const props = defineProps<Props>()

const { t } = useI18n()
const workStore = useWorkStore()
const { data, caseStudies } = storeToRefs(workStore)

await useAsyncData(
  () => `work-case-study-${props.slug}`,
  async () => {
    await Promise.all([
      workStore.loadWorkData(),
      workStore.loadWorkCaseStudy(props.slug),
    ])
    return true
  },
  { watch: [() => props.slug] },
)

const caseStudy = computed(() => caseStudies.value[props.slug] ?? null)

const projectTitle = computed(() => {
  if (!caseStudy.value) return ''
  return t(`workPage.items.${caseStudy.value.i18nKey}.title`)
})

const nextProjects = computed<WorkProjectItem[]>(() => {
  if (!caseStudy.value || !data.value) return []
  return caseStudy.value.nextProjectIds
    .map(id => data.value?.projects.find(project => project.id === id))
    .filter((project): project is WorkProjectItem => Boolean(project))
})
</script>

<template>
  <div v-if="caseStudy">
    <div class="relative overflow-x-clip bg-surface-deep">
      <div
        class="service-pattern-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <WorkCaseHeroSection :case-study="caseStudy" />
      <WorkCaseStorySection :project-key="caseStudy.i18nKey" />
      <WorkCaseVideoSection
        :videos="caseStudy.youtubeVideos"
        :project-title="projectTitle"
      />
      <WorkCaseResultsSection
        :project-key="caseStudy.i18nKey"
        :results="caseStudy.results"
      />
      <WorkCaseGallerySection
        :images="caseStudy.galleryImages"
        :project-title="projectTitle"
      />
      <WorkCaseNextSection :projects="nextProjects" />
    </div>
  </div>
</template>
