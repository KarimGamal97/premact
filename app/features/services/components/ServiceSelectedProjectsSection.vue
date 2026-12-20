<script setup lang="ts">
import { FramedPhoto } from '@shared/components'
import { ArrowUpRightIcon } from '@shared/icons'
import { UButton } from '@shared/ui'
import type { ServiceDetailProject } from '../types'

interface Props {
  projects: ServiceDetailProject[]
}

defineProps<Props>()

const localePath = useLocalePath()
</script>

<template>
  <section class="relative overflow-hidden bg-surface-deep py-[72px] lg:py-24">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-10 px-5 lg:px-16">
      <h2 class="font-display text-[42px] font-light leading-[1.12] text-ink lg:text-[64px]">
        {{ $t('serviceDetail.selectedProjectsHeading') }}
      </h2>

      <div class="grid grid-cols-2 gap-4 pt-3 md:grid-cols-3 lg:gap-6">
        <NuxtLink
          v-for="project in projects"
          :key="project.id"
          :to="localePath(`/work/${project.workSlug}`)"
          class="group flex min-w-0 flex-col gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-3"
        >
          <FramedPhoto
            :src="project.imageSrc"
            :alt="$t(`workPage.items.${project.projectKey}.title`)"
            variant="card"
          />

          <span class="font-display text-[10px] font-medium uppercase tracking-[0.1em] tracking-label text-primary sm:text-xs">
            {{ $t(`workPage.categories.${project.categoryKey}`) }}
          </span>

          <h3 class="font-display text-sm font-medium text-ink transition-colors duration-200 group-hover:text-primary sm:text-lg lg:text-[22px]">
            {{ $t(`workPage.items.${project.projectKey}.title`) }}
          </h3>
        </NuxtLink>
      </div>

      <div>
        <UButton
          variant="secondary"
          :to="localePath('/work')"
          class="w-full sm:w-auto"
        >
          <span>{{ $t('work.viewAllCta') }}</span>
          <ArrowUpRightIcon class="size-[18px] shrink-0 rtl:-scale-x-100" aria-hidden="true" />
        </UButton>
      </div>
    </div>
  </section>
</template>
