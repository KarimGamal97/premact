<script setup lang="ts">
import { useRotatingText } from '@shared/composables/useRotatingText'
import { StripeBarIcon } from '@shared/icons'
import { USectionEyebrow } from '@shared/ui'
import { ABOUT_ROTATING_LINE_COUNT, ABOUT_ROTATION_INTERVAL_MS } from '../constants'

const { currentIndex } = useRotatingText(ABOUT_ROTATING_LINE_COUNT, {
  intervalMs: ABOUT_ROTATION_INTERVAL_MS,
  loop: true,
})
</script>

<template>
  <section class="relative flex min-h-[720px] flex-col justify-between overflow-hidden bg-surface pt-[104px] lg:min-h-[900px] lg:pt-[150px]">
    <div
      class="pointer-events-none absolute -start-[200px] top-[500px] h-[520px] w-[760px] rounded-full bg-[rgba(251,127,55,0.18)] blur-[100px]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -top-[100px] end-[-180px] h-[460px] w-[620px] rounded-full bg-[rgba(251,127,55,0.1)] blur-[100px]"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-14 lg:px-16 lg:pb-16">
      <USectionEyebrow :label="$t('about.eyebrow')" marker="none" accent="primary" />

      <h1 class="mt-2.5 font-display text-4xl font-light leading-tight text-ink sm:text-5xl lg:text-[64px] lg:leading-[72px]">
        {{ $t('about.whoWeAre.heading') }}
      </h1>

      <div class="mt-8 grid grid-cols-2 items-start gap-4 sm:mt-12 sm:gap-8 lg:mt-20 lg:grid-cols-[560px_1fr] lg:gap-24">
        <p class="font-display text-sm font-light leading-[1.5] text-ink sm:text-2xl lg:text-[36px] lg:leading-[50px]">
          {{ $t('about.whoWeAre.body') }}
        </p>

        <div class="flex min-w-0 flex-col items-start gap-2.5 sm:gap-4 lg:pt-12">
          <div class="min-h-[44px] font-display text-lg font-light leading-tight text-primary sm:min-h-[72px] sm:text-4xl lg:text-[56px] lg:leading-[72px]">
            <Transition
              mode="out-in"
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <span :key="currentIndex" class="block">
                {{ $t(`about.whoWeAre.rotatingLines.${currentIndex}`) }}
              </span>
            </Transition>
          </div>

          <span class="h-[2px] w-10 bg-primary sm:w-12" aria-hidden="true" />

          <p class="font-display text-xs font-normal leading-snug text-ink sm:text-2xl sm:leading-[38px] lg:text-[28px]">
            {{ $t('about.whoWeAre.subline') }}
          </p>
        </div>
      </div>
    </div>

    <div class="relative z-10 w-full overflow-hidden">
      <StripeBarIcon class="h-8 w-full min-w-[1440px]" aria-hidden="true" />
    </div>
  </section>
</template>
