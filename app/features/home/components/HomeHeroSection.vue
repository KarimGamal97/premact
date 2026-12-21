<script setup lang="ts">
import { toRef } from 'vue'
import { SITE_CONFIG } from '@core/config/site'
import { ArrowUpRightIcon, BrandETickIcon, PhoneIcon, WhatsappIcon } from '@shared/icons'
import { UButton, USectionEyebrow } from '@shared/ui'
import { useHomeShowcase } from '../composables/useHomeShowcase'
import type { HomeProject } from '../types'

interface Props {
  projects: HomeProject[]
}

const props = defineProps<Props>()

const localePath = useLocalePath()
const { selectedProjectId, activeProject, selectProject, currentLineIndex } = useHomeShowcase(
  toRef(props, 'projects'),
)

function handleProjectCardClick(project: HomeProject): void {
  if (project.id === selectedProjectId.value) {
    navigateTo(localePath(project.href))
    return
  }
  selectProject(project.id)
}
</script>

<template>
  <section class="relative overflow-hidden bg-surface-deep pb-14 pt-[92px] lg:pb-24 lg:pt-[124px]">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-[18px] px-5 lg:gap-7 lg:px-16">
      <div class="flex flex-col justify-between gap-[18px] lg:flex-row lg:items-end lg:gap-8">
        <div class="flex max-w-[820px] flex-col gap-3">
          <USectionEyebrow :label="$t('hero.eyebrow')" marker="square" />

          <h1 class="min-h-[2.24em] font-display text-[42px] font-light leading-[1.12] text-primary sm:min-h-[2.16em] sm:text-6xl lg:text-[76px] lg:leading-[1.08]">
            <Transition
              mode="out-in"
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <span :key="currentLineIndex" class="block">
                {{ $t(`hero.rotatingLines.${currentLineIndex}`) }}
              </span>
            </Transition>
          </h1>

          <p class="max-w-[780px] font-sans text-lg font-normal leading-[1.6] text-muted lg:font-display lg:text-[26px] lg:font-light lg:leading-[1.22]">
            {{ $t('hero.subtitle') }}
          </p>
        </div>

        <div class="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center lg:gap-3">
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
            <PhoneIcon class="size-[18px] shrink-0 text-primary" aria-hidden="true" />
          </UButton>
        </div>
      </div>

      <div v-if="activeProject" class="flex flex-col gap-3 lg:flex-row lg:gap-8">
        <div class="order-2 grid grid-cols-3 gap-2 lg:order-1 lg:flex lg:w-[240px] lg:shrink-0 lg:flex-col lg:gap-4">
          <UButton
            v-for="project in projects"
            :key="project.id"
            variant="unstyled"
            class="group flex w-full flex-col text-start"
            :aria-pressed="project.id === selectedProjectId"
            @click="handleProjectCardClick(project)"
          >
            <div
              class="flex w-full items-center px-2 py-[7px] transition-colors duration-200 lg:h-8 lg:px-3 lg:py-0"
              :class="
                project.id === selectedProjectId
                  ? 'bg-primary text-surface'
                  : 'bg-surface-elevated text-muted group-hover:text-primary'
              "
            >
              <span class="truncate font-display text-[11px] font-medium uppercase leading-[1.3] tracking-[0.08em] tracking-label sm:text-xs lg:tracking-[0.12em]">
                {{ $t(`work.items.${project.i18nKey}.strip`) }}
              </span>
            </div>

            <div class="relative flex h-[84px] w-full items-center justify-center overflow-hidden bg-[#0B0C0F] p-1 sm:h-[110px] lg:h-[132px]">
              <img
                :src="project.imageSrc"
                :alt="$t(`work.items.${project.i18nKey}.title`)"
                class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
              >

              <BrandETickIcon
                v-if="project.id === selectedProjectId"
                class="absolute start-2.5 top-2.5 hidden h-[10px] w-[14px] lg:start-3 lg:top-3 lg:block"
                aria-hidden="true"
              />

              <NuxtLink
                :to="localePath(project.href)"
                class="absolute bottom-2 start-2 hidden items-center gap-1 rounded-full bg-surface-deep/90 px-2.5 py-1 font-display text-[10px] font-medium uppercase tracking-[0.08em] tracking-label text-ink ring-1 ring-ink/25 transition-all duration-200 hover:bg-primary hover:text-surface-deep hover:ring-primary lg:inline-flex"
                :class="
                  project.id === selectedProjectId
                    ? 'opacity-100'
                    : 'opacity-0 group-hover:opacity-100'
                "
                @click.stop
              >
                <span>{{ $t('hero.viewProject') }}</span>
                <ArrowUpRightIcon class="size-3 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
              </NuxtLink>
            </div>
          </UButton>
        </div>

        <NuxtLink
          :to="localePath(activeProject.href)"
          class="group order-1 flex flex-1 flex-col gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:order-2 lg:gap-4"
        >
          <div class="flex flex-wrap items-baseline gap-3 lg:gap-5">
            <h2 class="font-display text-[22px] font-normal leading-[1.3] text-ink transition-colors duration-200 group-hover:text-primary lg:text-[32px] lg:font-light lg:leading-[1.22]">
              {{ $t(`work.items.${activeProject.i18nKey}.title`) }}
            </h2>
            <span class="font-display text-xs font-medium uppercase leading-[1.3] tracking-[0.12em] tracking-label text-muted lg:text-sm">
              {{ $t(`work.items.${activeProject.i18nKey}.tag`) }}
            </span>
          </div>

          <div class="relative flex h-[240px] w-full items-center justify-center overflow-hidden bg-[#0B0C0F] p-2 sm:h-[360px] lg:h-[440px] lg:p-3">
            <img
              :src="activeProject.imageSrc"
              :alt="$t(`work.items.${activeProject.i18nKey}.title`)"
              class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            >

            <BrandETickIcon
              class="absolute start-3.5 top-3.5 h-[10px] w-[14px] lg:start-5 lg:top-5 lg:h-4 lg:w-[22.4px]"
              aria-hidden="true"
            />

            <span class="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-surface-deep/90 px-3 py-1.5 font-display text-[11px] font-medium uppercase tracking-[0.1em] tracking-label text-ink ring-1 ring-ink/25 transition-colors duration-200 group-hover:bg-primary group-hover:text-surface-deep group-hover:ring-primary sm:bottom-4 sm:end-4">
              <span>{{ $t('hero.viewProject') }}</span>
              <ArrowUpRightIcon class="size-3.5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
