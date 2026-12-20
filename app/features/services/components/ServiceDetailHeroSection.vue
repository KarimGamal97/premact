<script setup lang="ts">
import { SITE_CONFIG } from '@core/config/site'
import { PhoneIcon, WhatsappIcon } from '@shared/icons'
import { UButton } from '@shared/ui'
import type { ServiceI18nKey } from '../types'

interface Props {
  i18nKey: ServiceI18nKey
  imageSrc: string
}

defineProps<Props>()

const route = useRoute()
const localePath = useLocalePath()
</script>

<template>
  <section class="relative flex min-h-[540px] w-full flex-col justify-end overflow-hidden bg-surface-deep lg:min-h-[720px]">
    <img
      :src="imageSrc"
      alt=""
      aria-hidden="true"
      class="absolute inset-0 h-full w-full object-cover"
    >

    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(29,30,34,0)_0%,rgba(29,30,34,0)_65%,rgba(29,30,34,0.85)_100%)]"
      aria-hidden="true"
    />

    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(29,30,34,0.96)_0%,rgba(29,30,34,0.82)_38%,rgba(29,30,34,0.15)_75%,rgba(29,30,34,0.05)_100%)] rtl:bg-[linear-gradient(270deg,rgba(29,30,34,0.96)_0%,rgba(29,30,34,0.82)_38%,rgba(29,30,34,0.15)_75%,rgba(29,30,34,0.05)_100%)]"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 pb-12 pt-16 lg:gap-5 lg:px-16 lg:pb-[88px]">
      <nav
        class="service-breadcrumb"
        :aria-label="$t('serviceDetail.breadcrumbAria')"
      >
        <ol class="flex flex-wrap items-center font-display text-lg font-normal leading-[1.3] text-ink lg:text-[22px]">
          <li>
            <NuxtLink
              :to="localePath('/services')"
              class="transition-colors hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {{ $t('serviceDetail.breadcrumbServices') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :to="route.fullPath"
              aria-current="page"
              class="sr-only"
            >
              {{ $t(`services.items.${i18nKey}.title`) }}
            </NuxtLink>
          </li>
        </ol>
      </nav>

      <h1 class="whitespace-pre-line font-display text-[48px] font-light leading-none text-ink sm:text-[72px] lg:text-[112px]">
        {{ $t(`serviceDetail.items.${i18nKey}.heroTitle`) }}
      </h1>

      <p class="max-w-[520px] font-display text-lg font-normal leading-[1.3] text-ink lg:text-[22px]">
        {{ $t(`serviceDetail.items.${i18nKey}.heroSubtitle`) }}
      </p>

      <div class="flex flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap sm:items-center">
        <UButton
          variant="primary"
          :href="SITE_CONFIG.whatsappUrl"
          target="_blank"
          class="w-full sm:w-auto"
        >
          <span>{{ $t('hero.whatsappCta') }}</span>
          <WhatsappIcon class="size-[18px] shrink-0" aria-hidden="true" />
        </UButton>

        <UButton
          variant="secondary"
          :to="localePath('/contact')"
          class="w-full sm:w-auto"
        >
          <span>{{ $t('hero.requestCallCta') }}</span>
          <PhoneIcon class="size-[18px] shrink-0" aria-hidden="true" />
        </UButton>
      </div>
    </div>
  </section>
</template>
