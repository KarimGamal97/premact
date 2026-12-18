<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { ContactSection } from '@shared/components'
import { UButton, UModal } from '@shared/ui'
import WorkHeroFilterSection from '../components/WorkHeroFilterSection.vue'
import WorkProjectRow from '../components/WorkProjectRow.vue'
import { useWorkFilter } from '../composables/useWorkFilter'
import { WORK_TAG_LABEL_MAP } from '../constants'
import { useWorkStore } from '../store'
import type { WorkServiceTag } from '../types'

const workStore = useWorkStore()
const { data } = storeToRefs(workStore)

await callOnce('work-data', () => workStore.loadWorkData())

const projects = computed(() => data.value?.projects ?? [])

const {
  selectedService,
  filteredProjects,
  activeFilterLabelKey,
  activeProject,
  selectService,
  clearFilter,
  openProjectModal,
  closeProjectModal,
} = useWorkFilter(projects)

const modalOpen = computed({
  get: () => Boolean(activeProject.value),
  set: (value: boolean) => {
    if (!value) {
      closeProjectModal()
    }
  },
})

function toggleTagFilter(tag: WorkServiceTag): void {
  selectService(selectedService.value === tag ? 'all' : tag)
}

function startSimilarProject(): void {
  closeProjectModal()
  if (import.meta.client) {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div v-if="data">
    <WorkHeroFilterSection
      :selected-service="selectedService"
      :active-filter-label-key="activeFilterLabelKey"
      :result-count="filteredProjects.length"
      @select="selectService"
      @clear="clearFilter"
    />

    <section class="mx-auto max-w-[1440px] px-5 pb-16 pt-4 lg:px-16 lg:pb-24 lg:pt-6">
      <div
        v-if="filteredProjects.length === 0"
        class="flex flex-col items-center gap-4 border border-border bg-surface-elevated p-12 text-center"
      >
        <h2 class="font-display text-2xl font-normal text-ink">
          {{ $t('workPage.emptyTitle') }}
        </h2>
        <p class="max-w-md text-sm text-muted">
          {{ $t('workPage.emptyDescription') }}
        </p>
        <UButton variant="secondary" size="sm" @click="clearFilter">
          {{ $t('workPage.clearFilter') }}
        </UButton>
      </div>

      <div v-else class="flex flex-col gap-20 lg:gap-24">
        <WorkProjectRow
          v-for="(project, index) in filteredProjects"
          :key="project.id"
          :project="project"
          :side="index % 2 === 0 ? 'right' : 'left'"
          :active-filter="selectedService"
          @select="openProjectModal"
          @filter-tag="toggleTagFilter"
        />
      </div>
    </section>

    <ContactSection />

    <UModal
      v-if="activeProject"
      v-model="modalOpen"
      :title="$t(`workPage.items.${activeProject.i18nKey}.title`)"
      :close-label="$t('workPage.modal.close')"
    >
      <div class="flex flex-col gap-6">
        <div class="relative aspect-[16/9] w-full overflow-hidden rounded-e-[120px] bg-surface">
          <img
            :src="activeProject.imageSrc"
            :alt="$t(`workPage.items.${activeProject.i18nKey}.title`)"
            class="h-full w-full object-cover"
          >
        </div>

        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in activeProject.serviceTags"
            :key="tag"
            class="rounded-full border border-border px-3.5 py-1.5 font-display text-xs font-medium uppercase tracking-[0.1em] tracking-label text-primary"
          >
            {{ $t(WORK_TAG_LABEL_MAP[tag]) }}
          </span>
        </div>

        <p class="text-base leading-7 text-muted">
          {{ $t(`workPage.items.${activeProject.i18nKey}.description`) }}
        </p>

        <div class="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-3">
          <div class="flex flex-col gap-1.5">
            <span class="font-display text-xs font-medium uppercase tracking-[0.12em] tracking-label text-muted">
              {{ $t('workPage.modal.clientLabel') }}
            </span>
            <span class="text-[15px] text-ink">
              {{ $t(`workPage.items.${activeProject.i18nKey}.client`) }}
            </span>
          </div>

          <div class="flex flex-col gap-1.5">
            <span class="font-display text-xs font-medium uppercase tracking-[0.12em] tracking-label text-muted">
              {{ $t('workPage.modal.yearLabel') }}
            </span>
            <span class="text-[15px] text-ink">
              {{ $t(`workPage.items.${activeProject.i18nKey}.year`) }}
            </span>
          </div>

          <div class="flex flex-col gap-1.5">
            <span class="font-display text-xs font-medium uppercase tracking-[0.12em] tracking-label text-muted">
              {{ $t('workPage.modal.regionLabel') }}
            </span>
            <span class="text-[15px] text-ink">
              {{ $t(`workPage.items.${activeProject.i18nKey}.region`) }}
            </span>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end">
          <UButton variant="primary" size="sm" @click="startSimilarProject">
            {{ $t('workPage.modal.startProjectCta') }}
          </UButton>
        </div>
      </template>
    </UModal>
  </div>
</template>
