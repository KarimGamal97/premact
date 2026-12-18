<script setup lang="ts">
import { ArrowUpRightIcon, SERVICE_ICON_MAP } from '@shared/icons'
import { UButton, USectionEyebrow } from '@shared/ui'
import type { HomeService } from '../types'

interface Props {
  services: HomeService[]
}

defineProps<Props>()

const localePath = useLocalePath()
</script>

<template>
  <section id="services" class="relative overflow-hidden bg-surface-deep px-5 py-[72px] lg:px-16 lg:py-32">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto max-w-[1440px]">
    <div class="flex flex-col gap-6 pb-6 lg:gap-8 lg:pb-16">
      <USectionEyebrow :label="$t('services.eyebrow')" marker="square" />
      <h2 class="font-display text-[42px] font-light leading-[1.12] text-ink lg:text-[52px] lg:leading-[1.15]">
        {{ $t('services.heading') }}
      </h2>
    </div>

    <div class="flex flex-col">
      <UButton
        v-for="service in services"
        :id="`service-${service.id}`"
        :key="service.id"
        variant="unstyled"
        :to="localePath(`/services/${service.id}`)"
        class="group flex w-full scroll-mt-24 items-center gap-3.5 border-b border-border px-3 py-5 text-start transition-colors duration-200 hover:bg-surface-subtle focus-visible:bg-surface-subtle md:gap-6 md:px-5 lg:min-h-[96px] lg:py-0"
      >
        <span class="hidden w-7 shrink-0 font-display text-[13px] font-medium tracking-[0.0923em] text-muted transition-colors duration-200 group-hover:text-primary md:block">
          {{ service.number }}
        </span>

        <component
          :is="SERVICE_ICON_MAP[service.icon]"
          class="size-6 shrink-0 text-ink transition-colors duration-200 group-hover:text-primary lg:size-7"
          aria-hidden="true"
        />

        <div class="flex flex-1 flex-col gap-1 lg:gap-1.5">
          <h3 class="font-display text-[26px] font-normal leading-8 text-ink transition-colors duration-200 group-hover:text-primary lg:text-[32px] lg:leading-[40px]">
            {{ $t(`services.items.${service.i18nKey}.title`) }}
          </h3>
          <p class="text-sm leading-5 text-muted transition-colors duration-200 group-hover:text-ink lg:text-[15px] lg:leading-[22px]">
            {{ $t(`services.items.${service.i18nKey}.description`) }}
          </p>
        </div>

        <div class="chamfer-thumb hidden h-[72px] w-[220px] shrink-0 overflow-hidden bg-surface-elevated opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
          <img
            :src="service.previewImageSrc"
            alt=""
            class="h-full w-full object-cover"
          >
        </div>

        <ArrowUpRightIcon
          class="size-6 shrink-0 text-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary lg:size-7 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </UButton>
    </div>
    </div>
  </section>
</template>
