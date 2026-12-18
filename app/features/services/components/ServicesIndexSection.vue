<script setup lang="ts">
import { toRef } from 'vue'
import { ArrowUpRightIcon } from '@shared/icons'
import { UButton, USectionEyebrow } from '@shared/ui'
import { useServicesIndex } from '../composables/useServicesIndex'
import type { ServiceCatalogItem } from '../types'

interface Props {
  items: ServiceCatalogItem[]
}

const props = defineProps<Props>()

const localePath = useLocalePath()
const { selectedServiceId, activeService, selectService } = useServicesIndex(
  toRef(props, 'items'),
)
</script>

<template>
  <section class="min-h-[760px] bg-surface pb-16 pt-[96px] lg:min-h-[900px] lg:pb-20 lg:pt-[120px]">
    <div class="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 lg:flex-row lg:items-start lg:justify-between lg:gap-16 lg:px-16">
      <div class="flex max-w-[640px] flex-1 flex-col">
        <USectionEyebrow :label="$t('servicesPage.eyebrow')" marker="square" />

        <p class="mt-2.5 font-display text-[22px] font-light text-ink">
          {{ $t('servicesPage.tagline') }}
        </p>

        <div class="mt-9 flex flex-col">
          <UButton
            v-for="item in items"
            :key="item.id"
            variant="unstyled"
            class="group flex w-full flex-col gap-2 py-2 text-start"
            :aria-pressed="item.id === selectedServiceId"
            @click="selectService(item.id)"
          >
            <div class="flex items-baseline gap-[22px]">
              <span
                class="w-6 shrink-0 font-display text-[13px] font-medium tracking-[0.1em] tracking-label transition-colors duration-200"
                :class="
                  item.id === selectedServiceId
                    ? 'text-primary'
                    : 'text-muted group-hover:text-primary'
                "
              >
                {{ item.number }}
              </span>

              <span
                class="font-display transition-all duration-200"
                :class="
                  item.id === selectedServiceId
                    ? 'text-3xl font-medium leading-tight text-primary sm:text-4xl lg:text-[52px]'
                    : 'text-2xl font-normal leading-snug text-ink group-hover:text-primary sm:text-3xl lg:text-[36px]'
                "
              >
                {{ $t(`services.items.${item.i18nKey}.title`) }}
              </span>
            </div>

            <p
              v-if="item.id === selectedServiceId"
              class="max-w-[460px] ps-[46px] text-base leading-6 text-muted"
            >
              {{ $t(`servicesPage.descriptions.${item.i18nKey}`) }}
            </p>
          </UButton>
        </div>
      </div>

      <div v-if="activeService" class="w-full shrink-0 lg:w-[576px]">
        <Transition
          mode="out-in"
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-1.5"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-1.5"
        >
          <div :key="activeService.id" class="flex flex-col gap-6">
            <div class="flex flex-wrap items-center gap-4">
              <span class="inline-flex items-center rounded-full border border-primary px-[18px] py-[9px] font-display text-[13px] font-medium uppercase tracking-[0.1em] tracking-label text-primary">
                {{ $t(`services.items.${activeService.i18nKey}.title`) }}
              </span>

              <span class="font-display text-xs font-medium uppercase tracking-[0.1em] tracking-label text-muted">
                {{
                  $t('servicesPage.projectsCount', {
                    count: String(activeService.projects.length).padStart(2, '0'),
                  })
                }}
              </span>

              <UButton
                variant="unstyled"
                :to="localePath(`/services/${activeService.id}`)"
                class="ms-auto inline-flex items-center gap-1.5 font-display text-xs font-medium uppercase tracking-[0.12em] tracking-label text-primary transition-colors duration-200 hover:text-ink"
              >
                <span>{{ $t('servicesPage.exploreService') }}</span>
                <ArrowUpRightIcon class="size-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
              </UButton>
            </div>

            <div class="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2">
              <article
                v-for="project in activeService.projects"
                :key="project.id"
                class="group flex flex-col gap-2"
              >
                <div class="chamfer-service-card relative aspect-[276/200] w-full overflow-hidden bg-surface-elevated">
                  <img
                    :src="project.imageSrc"
                    :alt="$t(`servicesPage.projects.${project.projectKey}`)"
                    class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  >
                </div>

                <span class="mt-0.5 font-display text-xs font-medium uppercase tracking-[0.1em] tracking-label text-primary">
                  {{ $t(`servicesPage.tags.${project.tagKey}`) }}
                </span>

                <h3 class="font-display text-xl font-medium text-ink">
                  {{ $t(`servicesPage.projects.${project.projectKey}`) }}
                </h3>
              </article>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>
