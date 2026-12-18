<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRightIcon } from '@shared/icons'
import { UButton, USectionEyebrow } from '@shared/ui'
import type { HomeProcessStep } from '../types'

interface Props {
  steps: HomeProcessStep[]
}

defineProps<Props>()

const activeStepId = ref<string | null>(null)
const localePath = useLocalePath()
</script>

<template>
  <section class="relative overflow-hidden bg-surface-deep px-5 pb-16 pt-[72px] lg:px-16 lg:pb-24 lg:pt-32">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto max-w-[1440px]">
    <div class="grid grid-cols-1 items-start gap-y-8 lg:grid-cols-[420px_1fr] lg:gap-x-24 lg:gap-y-6">
      <div class="flex flex-col items-start gap-4 lg:gap-6">
        <USectionEyebrow :label="$t('approach.eyebrow')" marker="none" accent="primary" />

        <h2 class="font-display text-[36px] font-normal leading-[42px] text-ink lg:text-[56px] lg:leading-[64px]">
          {{ $t('approach.heading') }}
        </h2>

        <p class="text-[15px] leading-[23px] text-muted lg:text-[17px] lg:leading-[26px]">
          {{ $t('approach.subtitle') }}
        </p>
      </div>

      <div class="flex flex-col pt-2 lg:col-start-2 lg:row-span-2 lg:pt-0">
        <UButton
          v-for="(step, index) in steps"
          :key="step.id"
          variant="unstyled"
          class="group flex w-full items-stretch gap-4 text-start lg:gap-8"
          @click="activeStepId = activeStepId === step.id ? null : step.id"
        >
          <div class="flex w-4 shrink-0 flex-col items-center">
            <span
              class="mt-3 size-4 shrink-0 rounded-full border-[1.5px] transition-colors duration-200"
              :class="
                activeStepId === step.id
                  ? 'border-primary bg-primary'
                  : 'border-border bg-surface-deep group-hover:border-primary group-hover:bg-primary'
              "
            />
            <span
              v-if="index < steps.length - 1"
              class="w-px flex-1 bg-border"
            />
          </div>

          <div class="flex flex-1 flex-col gap-3 pb-9 lg:flex-row lg:items-start lg:gap-8 lg:pb-12">
            <span
              class="shrink-0 font-display text-[56px] font-light leading-[60px] transition-all duration-200 lg:w-[140px] lg:text-[96px] lg:leading-[100px]"
              :class="
                activeStepId === step.id
                  ? 'text-outline-step-active'
                  : 'text-outline-step group-hover:text-outline-step-active'
              "
            >
              {{ step.number }}
            </span>

            <div class="flex flex-1 flex-col gap-2.5 lg:gap-3">
              <h3
                class="font-display text-[22px] font-normal leading-8 transition-colors duration-200 lg:text-[32px] lg:leading-[40px]"
                :class="
                  activeStepId === step.id
                    ? 'text-primary'
                    : 'text-ink group-hover:text-primary'
                "
              >
                {{ $t(`approach.steps.${step.i18nKey}.title`) }}
              </h3>
              <p
                class="text-sm leading-[21px] transition-colors duration-200 lg:text-base lg:leading-6"
                :class="
                  activeStepId === step.id
                    ? 'text-ink'
                    : 'text-muted group-hover:text-ink'
                "
              >
                {{ $t(`approach.steps.${step.i18nKey}.description`) }}
              </p>
            </div>
          </div>
        </UButton>
      </div>

      <div class="lg:col-start-1 lg:row-start-2">
        <UButton variant="secondary" :to="`${localePath('/about')}#how-we-work`" class="w-full sm:w-auto">
          <span>{{ $t('approach.cta') }}</span>
          <ArrowUpRightIcon class="size-[18px] shrink-0 rtl:-scale-x-100" aria-hidden="true" />
        </UButton>
      </div>
    </div>
    </div>
  </section>
</template>
