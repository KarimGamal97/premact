<script setup lang="ts">
import { ArrowUpRightIcon } from '@shared/icons'
import { UButton } from '@shared/ui'
import type { WorkFilterValue } from '../composables/useWorkFilter'
import { WORK_TAG_LABEL_MAP } from '../constants'
import type { WorkProjectItem, WorkServiceTag } from '../types'

interface Props {
  project: WorkProjectItem
  side: 'left' | 'right'
  activeFilter: WorkFilterValue
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'select', project: WorkProjectItem): void
  (e: 'filterTag', tag: WorkServiceTag): void
}>()
</script>

<template>
  <article class="group grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
    <div class="flex flex-col gap-[22px]">
      <div class="flex flex-wrap items-center gap-2">
        <UButton
          v-for="tag in project.serviceTags"
          :key="tag"
          variant="unstyled"
          class="rounded-full border px-3.5 py-2 font-display text-xs font-medium uppercase tracking-[0.1em] tracking-label transition-colors duration-200"
          :class="
            activeFilter === tag
              ? 'border-primary text-primary'
              : 'border-border text-ink hover:border-primary hover:text-primary'
          "
          @click="emit('filterTag', tag)"
        >
          {{ $t(WORK_TAG_LABEL_MAP[tag]) }}
        </UButton>
      </div>

      <h2 class="font-display text-4xl font-light leading-[1.125] text-ink transition-colors duration-300 group-hover:text-primary sm:text-5xl lg:text-[64px] lg:leading-[72px]">
        {{ $t(`workPage.items.${project.i18nKey}.title`) }}
      </h2>

      <p class="text-base leading-7 text-muted sm:text-lg">
        {{ $t(`workPage.items.${project.i18nKey}.description`) }}
      </p>

      <div class="h-px w-full bg-border" aria-hidden="true" />

      <UButton
        variant="unstyled"
        class="inline-flex w-fit items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.12em] tracking-label text-primary transition-colors duration-200 hover:text-ink"
        @click="emit('select', project)"
      >
        <span>{{ $t('workPage.viewProject') }}</span>
        <ArrowUpRightIcon class="size-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
      </UButton>
    </div>

    <UButton
      variant="unstyled"
      class="flex w-full flex-col items-start text-start"
      :class="side === 'left' ? 'lg:order-first' : ''"
      :aria-label="$t(`workPage.items.${project.i18nKey}.title`)"
      @click="emit('select', project)"
    >
      <div class="relative h-[280px] w-full overflow-hidden rounded-e-[190px] bg-surface-elevated sm:h-[360px] lg:h-[440px]">
        <img
          :src="project.imageSrc"
          :alt="$t(`workPage.items.${project.i18nKey}.title`)"
          class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        >
      </div>

      <div class="flex h-[76px] w-[140px] items-center bg-primary px-7 text-surface transition-all duration-500 group-hover:w-[210px] sm:h-[100px] sm:w-[166px] sm:group-hover:w-[260px]">
        <ArrowUpRightIcon
          class="size-7 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          aria-hidden="true"
        />
      </div>
    </UButton>
  </article>
</template>
