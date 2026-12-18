<script setup lang="ts">
import type { ServiceI18nKey, ServiceStepItem } from '../types'

interface Props {
  i18nKey: ServiceI18nKey
  steps: ServiceStepItem[]
}

defineProps<Props>()
</script>

<template>
  <section class="bg-ink py-[72px] text-surface lg:py-28">
    <div class="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 lg:gap-16 lg:px-16">
      <h2 class="font-display text-[36px] font-light leading-[1.15] text-surface sm:text-[44px] lg:text-[52px]">
        {{ $t('serviceDetail.howItWorksHeading') }}
      </h2>

      <ol class="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-10">
        <li
          v-for="step in steps"
          :key="step.number"
          class="flex flex-col gap-4"
        >
          <div class="h-[3px] w-full max-w-[410px] bg-primary" aria-hidden="true" />

          <span class="font-display text-[56px] font-light leading-[1.08] text-primary-step lg:text-[76px]">
            {{ step.number }}
          </span>

          <h3 class="max-w-[410px] font-display text-[26px] font-light leading-[1.22] text-surface lg:text-[32px]">
            {{ $t(`serviceDetail.items.${i18nKey}.steps.${step.number}.title`) }}
          </h3>

          <p class="max-w-[380px] text-base leading-[1.6] text-surface/75 lg:text-lg">
            {{ $t(`serviceDetail.items.${i18nKey}.steps.${step.number}.description`) }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
