<script setup lang="ts">
import { ArrowUpRightIcon } from '@shared/icons'
import type { ServiceNextService } from '../types'

interface Props {
  nextService: ServiceNextService
}

defineProps<Props>()

const localePath = useLocalePath()
</script>

<template>
  <section class="relative overflow-hidden bg-surface-deep py-[72px] lg:py-28">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto max-w-[1440px] px-5 lg:px-16">
      <NuxtLink
        :to="localePath(`/services/${nextService.id}`)"
        class="group relative flex min-h-[260px] w-full flex-col justify-end gap-6 overflow-hidden rounded-se-[80px] p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:flex-row sm:items-end sm:justify-between lg:h-[360px] lg:rounded-se-[120px] lg:p-12"
      >
        <img
          :src="nextService.imageSrc"
          alt=""
          aria-hidden="true"
          class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        >

        <div
          class="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(29,30,34,0.92)_0%,rgba(29,30,34,0.35)_100%)] rtl:bg-[linear-gradient(270deg,rgba(29,30,34,0.92)_0%,rgba(29,30,34,0.35)_100%)]"
          aria-hidden="true"
        />

        <div class="relative z-10 flex flex-col gap-3">
          <span class="font-display text-sm font-medium uppercase leading-[1.3] tracking-[0.12em] tracking-label text-primary">
            {{ $t('serviceDetail.nextServiceEyebrow') }}
          </span>

          <h2 class="font-display text-[36px] font-light leading-[1.15] text-ink transition-colors duration-200 group-hover:text-primary sm:text-[44px] lg:text-[52px]">
            {{ $t(`services.items.${nextService.i18nKey}.title`) }}
          </h2>

          <p class="max-w-[680px] text-base leading-[1.6] text-ink lg:text-lg">
            {{ $t(`serviceDetail.items.${nextService.i18nKey}.bannerSubtitle`) }}
          </p>
        </div>

        <span
          class="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border-[1.5px] border-primary text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-surface lg:size-[72px]"
          aria-hidden="true"
        >
          <ArrowUpRightIcon class="size-6 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:size-7 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
