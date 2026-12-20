<script setup lang="ts">
import { USectionEyebrow } from '@shared/ui'
</script>

<template>
  <section class="relative z-10 pb-8 pt-[104px] lg:pb-10 lg:pt-[160px]">
    <div class="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 lg:gap-8 lg:px-16">
      <USectionEyebrow :label="$t('workPage.eyebrow')" marker="square" />

      <h1 class="font-display text-5xl font-light leading-[1.08] text-ink sm:text-6xl lg:text-[76px]">
        {{ $t('workPage.heading') }}
      </h1>
    </div>
  </section>
</template>
