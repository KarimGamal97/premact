<script setup lang="ts">
import { computed } from 'vue'
import { BrandETickIcon, CLIENT_MARK_MAP } from '@shared/icons'
import type { HomeClientLogo } from '../types'

interface Props {
  clientRows: HomeClientLogo[][]
}

const props = defineProps<Props>()

const mobileClients = computed<HomeClientLogo[]>(() => {
  const seen = new Set<string>()
  const unique: HomeClientLogo[] = []
  for (const row of props.clientRows) {
    for (const client of row) {
      if (!seen.has(client.mark)) {
        seen.add(client.mark)
        unique.push(client)
      }
      if (unique.length >= 12) return unique
    }
  }
  return unique
})
</script>

<template>
  <section class="relative overflow-hidden bg-surface-deep px-5 pb-14 pt-[72px] lg:px-16 lg:pb-24 lg:pt-32">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-8 lg:gap-12">
    <h2 class="text-center font-display text-[28px] font-normal leading-[1.2] text-ink lg:text-[36px]">
      {{ $t('markets.heading') }}
    </h2>

    <div class="flex flex-col items-center gap-4">
      <span class="font-display text-xs font-medium uppercase tracking-[0.12em] tracking-label text-muted">
        {{ $t('markets.eyebrow') }}
      </span>

      <div class="flex flex-wrap items-center justify-center gap-10 lg:gap-16">
        <div class="flex items-center gap-3">
          <BrandETickIcon class="h-[14px] w-5 shrink-0 lg:h-[17px] lg:w-6" aria-hidden="true" />
          <span class="font-display text-[22px] font-normal text-ink lg:text-[28px]">
            {{ $t('markets.egypt') }}
          </span>
        </div>

        <div class="flex items-center gap-3">
          <BrandETickIcon class="h-[14px] w-5 shrink-0 lg:h-[17px] lg:w-6" aria-hidden="true" />
          <span class="font-display text-[22px] font-normal text-ink lg:text-[28px]">
            {{ $t('markets.gulf') }}
          </span>
        </div>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-center gap-5 md:hidden">
      <div
        v-for="client in mobileClients"
        :key="client.id"
        class="flex items-center gap-2 opacity-60"
      >
        <component
          :is="CLIENT_MARK_MAP[client.mark]"
          class="size-[25px] shrink-0"
          aria-hidden="true"
        />
        <span class="whitespace-nowrap font-display text-[15.4px] font-medium text-ink">
          {{ client.name }}
        </span>
      </div>
    </div>

    <div class="marquee-wrapper relative hidden flex-col gap-8 overflow-hidden md:flex" dir="ltr">
      <div
        class="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(90deg,#020202_0%,rgba(2,2,2,0)_100%)] sm:w-[220px]"
        aria-hidden="true"
      />
      <div
        class="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-[linear-gradient(270deg,#020202_0%,rgba(2,2,2,0)_100%)] sm:w-[220px]"
        aria-hidden="true"
      />

      <div
        v-for="(row, rowIndex) in clientRows"
        :key="rowIndex"
        class="overflow-hidden"
      >
        <div
          class="flex w-max items-center gap-[90px]"
          :class="rowIndex % 2 === 1 ? 'animate-marquee-reverse' : 'animate-marquee'"
        >
          <div
            v-for="(client, itemIndex) in [...row, ...row]"
            :key="`${client.id}-${itemIndex}`"
            class="flex shrink-0 items-center gap-3 opacity-60 transition-opacity duration-200 hover:opacity-100"
          >
            <component
              :is="CLIENT_MARK_MAP[client.mark]"
              class="size-9 shrink-0"
              aria-hidden="true"
            />
            <span class="whitespace-nowrap font-display text-[22px] font-medium text-ink">
              {{ client.name }}
            </span>
          </div>
        </div>
      </div>
    </div>
    </div>
  </section>
</template>
