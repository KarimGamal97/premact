<script setup lang="ts">
import { FramedPhoto } from '@shared/components'
import { ArrowUpRightIcon } from '@shared/icons'
import { UButton } from '@shared/ui'
import type { WorkFilterValue, WorkLocationFilterValue } from '../composables/useWorkFilter'
import { WORK_LOCATION_LABEL_MAP, WORK_TAG_LABEL_MAP } from '../constants'
import type { WorkLocation, WorkProjectItem, WorkServiceTag } from '../types'

interface Props {
  project: WorkProjectItem
  side: 'left' | 'right'
  activeFilter: WorkFilterValue
  activeLocation: WorkLocationFilterValue
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'filterTag', tag: WorkServiceTag): void
  (e: 'filterLocation', location: WorkLocation): void
}>()

const localePath = useLocalePath()
</script>

<template>
  <article
    class="group grid items-center gap-3.5 rounded-[20px] p-3 transition-colors duration-300 hover:bg-surface-subtle sm:gap-8 sm:rounded-[28px] sm:p-5 lg:gap-14 lg:rounded-[32px] lg:p-6"
    :class="
      side === 'left'
        ? 'grid-cols-[minmax(0,42%)_minmax(0,1fr)] lg:grid-cols-[410px_1fr]'
        : 'grid-cols-[minmax(0,1fr)_minmax(0,42%)] lg:grid-cols-[1fr_410px]'
    "
  >
    <div
      class="flex min-w-0 flex-col gap-2 sm:gap-3.5 lg:w-full lg:max-w-[410px] lg:gap-5"
      :class="side === 'left' ? 'lg:justify-self-end' : 'lg:justify-self-start'"
    >
      <div class="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
        <span class="inline-flex items-center gap-1.5 rounded-full border border-primary px-2 py-0.5 sm:gap-2 sm:px-3.5 sm:py-1.5">
          <span class="size-1.5 rounded-full bg-primary sm:size-2" aria-hidden="true" />
          <span class="font-display text-[10px] font-medium text-ink sm:text-sm">
            {{ $t(`workPage.categories.${project.categoryKey}`) }}
          </span>
        </span>

        <UButton
          variant="unstyled"
          class="rounded-full border px-2 py-0.5 font-display text-[9px] font-medium uppercase tracking-[0.08em] tracking-label transition-colors duration-200 sm:px-3 sm:py-1 sm:text-xs"
          :class="
            activeLocation === project.location
              ? 'border-primary text-primary'
              : 'border-border text-muted hover:border-primary hover:text-primary'
          "
          @click="emit('filterLocation', project.location)"
        >
          {{ $t(WORK_LOCATION_LABEL_MAP[project.location]) }}
        </UButton>
      </div>

      <NuxtLink
        :to="localePath(`/work/${project.id}`)"
        class="block w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <h2 class="font-display text-lg font-medium leading-[1.18] text-ink transition-colors duration-200 group-hover:text-primary sm:text-3xl lg:text-[40px] lg:leading-[1.15]">
          {{ $t(`workPage.items.${project.i18nKey}.title`) }}
        </h2>
      </NuxtLink>

      <p class="max-w-[600px] text-xs leading-[1.4] text-muted sm:text-base sm:leading-[1.45] lg:text-lg">
        {{ $t(`workPage.items.${project.i18nKey}.description`) }}
      </p>

      <div class="flex flex-wrap items-center gap-1 sm:gap-2">
        <UButton
          v-for="tag in project.serviceTags"
          :key="tag"
          variant="unstyled"
          class="rounded-full px-2 py-0.5 font-display text-[9px] font-medium uppercase tracking-[0.04em] tracking-label transition-colors duration-200 sm:px-4 sm:py-2 sm:text-[13px]"
          :class="
            activeFilter === tag
              ? 'bg-primary text-surface-deep'
              : 'bg-[rgba(251,127,55,0.16)] text-primary hover:bg-[rgba(251,127,55,0.28)]'
          "
          @click="emit('filterTag', tag)"
        >
          {{ $t(WORK_TAG_LABEL_MAP[tag]) }}
        </UButton>
      </div>

      <UButton
        variant="unstyled"
        :to="localePath(`/work/${project.id}`)"
        class="inline-flex w-fit items-center gap-1 font-display text-xs font-medium text-primary transition-colors duration-200 hover:text-ink sm:gap-1.5 sm:text-base"
      >
        <span>{{ $t('workPage.viewProject') }}</span>
        <ArrowUpRightIcon
          class="size-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-4 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </UButton>
    </div>

    <NuxtLink
      :to="localePath(`/work/${project.id}`)"
      class="block min-w-0 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      :class="side === 'left' ? 'order-first' : ''"
      :aria-label="$t(`workPage.items.${project.i18nKey}.title`)"
    >
      <FramedPhoto
        :src="project.imageSrc"
        :alt="$t(`workPage.items.${project.i18nKey}.title`)"
        variant="work-row"
      />
    </NuxtLink>
  </article>
</template>
