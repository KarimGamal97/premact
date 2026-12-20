<script setup lang="ts">
import { UButton } from '@shared/ui'
import type { WorkProjectKey, WorkResultMetric } from '../types'

interface Props {
  projectKey: WorkProjectKey
  results: WorkResultMetric[]
}

defineProps<Props>()

const localePath = useLocalePath()
</script>

<template>
  <section class="relative z-10 py-12 lg:py-20">
    <div class="mx-auto max-w-[1440px] px-5 lg:px-16">
      <div class="mb-12 h-px w-full bg-border lg:mb-16" aria-hidden="true" />

      <template v-if="results.length > 0">
        <span class="font-display text-xs font-medium uppercase tracking-[0.16em] tracking-label text-primary">
          {{ $t('workCase.results.eyebrow') }}
        </span>

        <div class="mt-5 grid grid-cols-3 gap-3 sm:mt-8 sm:gap-8 lg:gap-12">
          <div
            v-for="metric in results"
            :key="metric.key"
            class="flex flex-col"
          >
            <span class="font-display text-3xl font-light leading-[1.04] text-primary sm:text-6xl lg:text-[96px]">
              {{ metric.value }}
            </span>
            <span class="mt-1.5 text-[11px] leading-4 text-muted sm:mt-3 sm:text-base sm:leading-6">
              {{ $t(`workCase.items.${projectKey}.results.${metric.key}`) }}
            </span>
          </div>
        </div>
      </template>

      <div :class="results.length > 0 ? 'mt-12' : ''">
        <UButton variant="pill-primary" :to="localePath('/contact')">
          {{ $t('workCase.results.cta') }}
        </UButton>
      </div>
    </div>
  </section>
</template>
