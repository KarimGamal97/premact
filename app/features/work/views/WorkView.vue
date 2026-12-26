<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { UButton } from '@shared/ui'
import WorkHeroFilterSection from '../components/WorkHeroFilterSection.vue'
import WorkProjectRow from '../components/WorkProjectRow.vue'
import WorkStickyFilterBar from '../components/WorkStickyFilterBar.vue'
import { useWorkFilter } from '../composables/useWorkFilter'
import { useWorkStore } from '../store'
import type { WorkLocation, WorkServiceTag } from '../types'

const workStore = useWorkStore()
const { data } = storeToRefs(workStore)

await callOnce('work-data', () => workStore.loadWorkData())

const projects = computed(() => data.value?.projects ?? [])

const {
  selectedService,
  selectedLocation,
  filteredProjects,
  activeFilterLabelKey,
  activeLocationLabelKey,
  hasActiveFilter,
  selectService,
  selectLocation,
  clearFilter,
} = useWorkFilter(projects)

function toggleTagFilter(tag: WorkServiceTag): void {
  selectService(selectedService.value === tag ? 'all' : tag)
}

function toggleLocationFilter(location: WorkLocation): void {
  selectLocation(selectedLocation.value === location ? 'all' : location)
}
</script>

<template>
  <div v-if="data">
    <div class="relative overflow-x-clip bg-surface-deep">
      <div
        class="service-pattern-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <WorkHeroFilterSection />

      <WorkStickyFilterBar
        :selected-service="selectedService"
        :selected-location="selectedLocation"
        :active-filter-label-key="activeFilterLabelKey"
        :active-location-label-key="activeLocationLabelKey"
        :result-count="filteredProjects.length"
        :has-active-filter="hasActiveFilter"
        @select-service="selectService"
        @select-location="selectLocation"
        @clear="clearFilter"
      />

      <section class="relative z-10 mx-auto max-w-[1440px] px-4 pb-14 pt-6 sm:px-5 sm:pt-10 lg:px-16 lg:pb-24 lg:pt-16">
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

        <div v-else class="flex flex-col gap-6 sm:gap-10 lg:gap-16">
          <WorkProjectRow
            v-for="(project, index) in filteredProjects"
            :key="project.id"
            :project="project"
            :side="index % 2 === 0 ? 'right' : 'left'"
            :active-filter="selectedService"
            :active-location="selectedLocation"
            @filter-tag="toggleTagFilter"
            @filter-location="toggleLocationFilter"
          />
        </div>
      </section>
    </div>
  </div>
</template>
