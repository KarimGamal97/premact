<script setup lang="ts">
import { FramedPhoto } from '@shared/components'
import { ArrowUpRightIcon } from '@shared/icons'
import { UButton } from '@shared/ui'
import type { WorkProjectItem } from '../types'

interface Props {
  projects: WorkProjectItem[]
}

defineProps<Props>()

const localePath = useLocalePath()
</script>

<template>
  <section
    v-if="projects.length > 0"
    class="relative z-10 pb-20 pt-12 lg:pb-28 lg:pt-20"
  >
    <div class="mx-auto max-w-[1440px] px-5 lg:px-16">
      <div class="mb-14 h-px w-full bg-border lg:mb-20" aria-hidden="true" />

      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-[440px_1fr] lg:gap-16">
        <div class="flex flex-col items-start">
          <span class="font-display text-xs font-medium uppercase tracking-[0.16em] tracking-label text-primary">
            {{ $t('workCase.next.eyebrow') }}
          </span>

          <h2 class="mt-4 font-display text-5xl font-light leading-[1.08] text-ink lg:text-[72px]">
            {{ $t('workCase.next.heading') }}
          </h2>

          <UButton
            variant="secondary"
            :to="localePath('/work')"
            class="mt-8 w-full sm:w-auto"
          >
            <span>{{ $t('work.viewAllCta') }}</span>
            <ArrowUpRightIcon
              class="size-[18px] shrink-0 rtl:-scale-x-100"
              aria-hidden="true"
            />
          </UButton>
        </div>

        <div class="grid grid-cols-2 gap-3.5 sm:gap-6 lg:gap-8">
          <NuxtLink
            v-for="item in projects"
            :key="item.id"
            :to="localePath(`/work/${item.id}`)"
            class="group flex min-w-0 flex-col gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-3"
          >
            <FramedPhoto
              :src="item.imageSrc"
              :alt="$t(`workPage.items.${item.i18nKey}.title`)"
              variant="card"
            />

            <span class="font-display text-[10px] font-medium uppercase tracking-[0.1em] tracking-label text-primary sm:text-xs">
              {{ $t(`workPage.categories.${item.categoryKey}`) }}
            </span>

            <h3 class="font-display text-sm font-medium text-ink transition-colors duration-200 group-hover:text-primary sm:text-lg lg:text-[22px]">
              {{ $t(`workPage.items.${item.i18nKey}.title`) }}
            </h3>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
