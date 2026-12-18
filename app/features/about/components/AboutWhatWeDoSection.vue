<script setup lang="ts">
import { StripeBarIcon } from '@shared/icons'
import { USectionEyebrow } from '@shared/ui'
</script>

<template>
  <section class="relative flex min-h-[620px] flex-col justify-between overflow-hidden bg-surface pt-[72px] lg:min-h-[900px] lg:pt-[150px]">
    <div
      class="pointer-events-none absolute start-[35%] top-[500px] h-[500px] w-[700px] rounded-full bg-[rgba(251,127,55,0.16)] blur-[100px]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -start-[150px] -top-[120px] h-[420px] w-[600px] rounded-full bg-[rgba(251,127,55,0.1)] blur-[100px]"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto w-full max-w-[1440px] px-5 lg:px-16">
      <USectionEyebrow :label="$t('about.eyebrow')" marker="none" accent="primary" />

      <h2 class="mt-2.5 font-display text-4xl font-light leading-tight text-ink sm:text-5xl lg:text-[64px] lg:leading-[72px]">
        {{ $t('about.whatWeDo.heading') }}
      </h2>
    </div>

    <div class="relative z-10 mx-auto my-auto max-w-[900px] px-5 py-14 text-center lg:px-6 lg:py-16">
      <p class="font-display text-2xl font-light leading-[1.45] text-ink sm:text-3xl lg:text-[40px] lg:leading-[58px]">
        {{ $t('about.whatWeDo.body') }}
      </p>
    </div>

    <div class="relative z-10 w-full overflow-hidden">
      <StripeBarIcon class="h-8 w-full min-w-[1440px]" aria-hidden="true" />
    </div>
  </section>
</template>
