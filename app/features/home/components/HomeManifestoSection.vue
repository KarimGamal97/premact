<script setup lang="ts">
import { USectionEyebrow } from '@shared/ui'
</script>

<template>
  <section id="manifesto" class="relative overflow-hidden bg-surface-deep px-5 py-[72px] lg:px-16 lg:py-32">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-8 lg:gap-12">
      <USectionEyebrow :label="$t('manifesto.eyebrow')" marker="tick" centered />

      <i18n-t
        keypath="manifesto.template"
        tag="p"
        class="mx-auto max-w-[1040px] text-center font-display text-2xl font-light leading-[1.2] text-ink sm:text-4xl lg:text-[48px]"
      >
        <template #people>
          <span class="text-primary">{{ $t('manifesto.people') }}</span>
        </template>
        <template #nextMove>
          <span class="text-primary">{{ $t('manifesto.nextMove') }}</span>
        </template>
      </i18n-t>
    </div>
  </section>
</template>
