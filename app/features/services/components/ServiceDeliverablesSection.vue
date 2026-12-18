<script setup lang="ts">
import { FramedPhoto } from '@shared/components'
import type { ServiceDeliverableItem, ServiceI18nKey } from '../types'

interface Props {
  i18nKey: ServiceI18nKey
  deliverables: ServiceDeliverableItem[]
}

defineProps<Props>()
</script>

<template>
  <section class="relative overflow-hidden bg-surface-deep py-[72px] lg:py-[120px]">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-14 px-5 lg:gap-24 lg:px-16">
      <div class="flex flex-col gap-4">
        <h2 class="font-display text-[36px] font-light leading-[1.15] text-ink sm:text-[44px] lg:text-[52px]">
          {{ $t('serviceDetail.whatWeDeliverHeading') }}
        </h2>

        <p class="max-w-[560px] text-base leading-[1.6] text-muted lg:text-lg">
          {{ $t(`serviceDetail.items.${i18nKey}.deliverablesSubtitle`) }}
        </p>
      </div>

      <article
        v-for="(item, index) in deliverables"
        :key="item.id"
        class="group grid grid-cols-1 items-center gap-10 lg:gap-24"
        :class="
          index % 2 === 1
            ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,696px)]'
            : 'lg:grid-cols-[minmax(0,696px)_minmax(0,1fr)]'
        "
      >
        <div :class="index % 2 === 1 ? 'lg:order-2' : ''">
          <FramedPhoto
            :src="item.imageSrc"
            :alt="$t(`serviceDetail.items.${i18nKey}.deliverables.${item.key}.title`)"
            variant="deliverable"
          />
        </div>

        <div
          class="flex flex-col gap-5"
          :class="index % 2 === 1 ? 'lg:order-1' : ''"
        >
          <span class="font-display text-[40px] font-light leading-[1.15] text-primary lg:text-[52px]">
            {{ item.number }}
          </span>

          <h3 class="max-w-[520px] font-display text-[26px] font-light leading-[1.22] text-ink lg:text-[32px]">
            {{ $t(`serviceDetail.items.${i18nKey}.deliverables.${item.key}.title`) }}
          </h3>

          <p class="max-w-[480px] text-base leading-[1.6] text-muted lg:text-lg">
            {{ $t(`serviceDetail.items.${i18nKey}.deliverables.${item.key}.description`) }}
          </p>

          <div class="h-px w-full max-w-[480px] bg-border" aria-hidden="true" />

          <p class="max-w-[480px] font-display text-lg font-normal leading-[1.3] text-ink lg:text-[22px]">
            {{ $t(`serviceDetail.items.${i18nKey}.deliverables.${item.key}.outcome`) }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
