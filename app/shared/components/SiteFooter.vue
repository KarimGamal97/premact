<script setup lang="ts">
import { computed } from 'vue'
import { SITE_CONFIG, SITE_SOCIAL_LINKS } from '@core/config/site'
import { LogoWordmarkIcon, SOCIAL_ICON_MAP } from '@shared/icons'
import { UButton } from '@shared/ui'

interface OfficeItem {
  key: string
  title: string
  line: string
  lineHref?: string
  email: string
}

const { t } = useI18n()

const offices = computed<OfficeItem[]>(() => [
  {
    key: 'cairo',
    title: t('footer.offices.cairo.title'),
    line: t('footer.offices.cairo.line'),
    email: SITE_CONFIG.email,
  },
  {
    key: 'gulf',
    title: t('footer.offices.gulf.title'),
    line: t('footer.offices.gulf.line'),
    email: SITE_CONFIG.email,
  },
  {
    key: 'general',
    title: t('footer.offices.general.title'),
    line: t('footer.offices.general.line'),
    lineHref: SITE_CONFIG.phoneHref,
    email: SITE_CONFIG.email,
  },
])
</script>

<template>
  <footer class="relative overflow-hidden bg-surface text-ink">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto max-w-[1440px]">
      <div class="px-0 md:px-6 lg:px-16">
        <div class="grid grid-cols-1 border-y border-border md:grid-cols-3">
          <div
            v-for="(office, index) in offices"
            :key="office.key"
            class="flex flex-col justify-between gap-3 px-5 py-7 md:min-h-[200px] md:px-10 md:py-10 lg:px-12"
            :class="index > 0 ? 'border-t border-border md:border-s md:border-t-0' : ''"
          >
            <h3 class="font-display text-[22px] font-medium leading-tight text-ink">
              {{ office.title }}
            </h3>
            <a
              v-if="office.lineHref"
              :href="office.lineHref"
              dir="ltr"
              class="w-fit text-[15px] leading-6 text-muted transition-colors duration-200 hover:text-primary"
            >
              {{ office.line }}
            </a>
            <p v-else class="text-[15px] leading-6 text-muted">
              {{ office.line }}
            </p>
            <a
              :href="`mailto:${office.email}`"
              class="w-fit text-[15px] leading-6 text-ink underline underline-offset-4 transition-colors duration-200 hover:text-primary"
            >
              {{ office.email }}
            </a>
          </div>
        </div>
      </div>

      <div class="flex flex-col justify-between gap-7 px-5 pb-8 pt-10 md:flex-row md:items-center md:gap-10 lg:px-16 lg:pb-12 lg:pt-16">
        <div class="flex flex-col gap-5">
          <p class="font-display text-sm font-medium uppercase tracking-[0.1429em] tracking-label text-primary lg:text-base lg:tracking-[0.125em]">
            {{ $t('footer.followUs') }}
          </p>

          <div class="flex flex-wrap items-center gap-2.5 lg:gap-3">
            <UButton
              v-for="social in SITE_SOCIAL_LINKS"
              :key="social.platform"
              variant="icon-ring"
              :href="social.href"
              target="_blank"
              :aria-label="$t(social.labelKey)"
            >
              <component
                :is="SOCIAL_ICON_MAP[social.platform]"
                class="size-6"
                aria-hidden="true"
              />
            </UButton>
          </div>
        </div>

        <LogoWordmarkIcon
          class="h-auto w-[240px] shrink-0 text-ink"
          aria-hidden="true"
        />
      </div>

      <div class="px-5 pb-8 lg:px-16 lg:pb-10">
        <p class="text-xs leading-[18px] text-muted lg:text-[13px] lg:leading-5">
          {{ $t('footer.legal') }}
        </p>
      </div>
    </div>
  </footer>
</template>
