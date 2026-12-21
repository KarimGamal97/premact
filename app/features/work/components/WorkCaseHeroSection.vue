<script setup lang="ts">
import { FramedPhoto } from '@shared/components'
import { ArrowRightIcon } from '@shared/icons'
import { UButton, USectionEyebrow } from '@shared/ui'
import { WORK_TAG_LABEL_MAP } from '../constants'
import type { WorkCaseStudyData } from '../types'

interface Props {
  caseStudy: WorkCaseStudyData
}

defineProps<Props>()

const localePath = useLocalePath()
</script>

<template>
  <section class="relative z-10 pb-10 pt-[96px] sm:pb-14 lg:pb-20 lg:pt-[132px]">
    <div class="mx-auto max-w-[1440px] px-5 lg:px-16">
      <UButton
        variant="unstyled"
        :to="localePath('/work')"
        class="group mb-6 inline-flex items-center gap-2.5 text-ink transition-colors duration-200 hover:text-primary sm:mb-8 sm:gap-3.5 lg:mb-10"
      >
        <span class="flex size-9 items-center justify-center rounded-full border border-ink transition-colors duration-200 group-hover:border-primary sm:size-11">
          <ArrowRightIcon
            class="size-4 rotate-180 sm:size-[18px] rtl:rotate-0"
            aria-hidden="true"
          />
        </span>
        <span class="font-display text-[10px] font-medium uppercase tracking-[0.14em] tracking-label sm:text-xs">
          {{ $t('workCase.allWork') }}
        </span>
      </UButton>

      <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,44%)] items-center gap-3.5 sm:gap-8 lg:grid-cols-[1fr_minmax(0,640px)] lg:gap-16">
        <div class="flex min-w-0 flex-col gap-2.5 sm:gap-4 lg:gap-6">
          <USectionEyebrow
            :label="$t('workCase.eyebrow')"
            marker="none"
            accent="primary"
          />

          <h1 class="font-display text-[24px] font-normal leading-[1.1] text-ink sm:text-5xl lg:text-[84px] lg:leading-[1.06]">
            {{ $t(`workPage.items.${caseStudy.i18nKey}.title`) }}
          </h1>

          <p class="max-w-[540px] text-xs leading-[1.45] text-muted sm:text-base lg:text-[22px] lg:leading-[1.45]">
            {{ $t(`workPage.items.${caseStudy.i18nKey}.description`) }}
          </p>

          <div class="mt-1.5 flex flex-col gap-3 sm:mt-3 sm:gap-4 lg:mt-4 lg:gap-6">
            <div class="flex flex-col gap-0.5 border-s-2 border-primary ps-2.5 sm:gap-1.5 sm:ps-3.5">
              <span class="font-display text-[9px] font-medium uppercase tracking-[0.14em] tracking-label text-muted sm:text-xs">
                {{ $t('workCase.meta.client') }}
              </span>
              <span class="text-xs font-medium text-ink sm:text-base">
                {{ $t(`workPage.items.${caseStudy.i18nKey}.client`) }}
              </span>
            </div>

            <div class="flex flex-col gap-1.5 border-s-2 border-primary ps-2.5 sm:gap-2 sm:ps-3.5">
              <span class="font-display text-[9px] font-medium uppercase tracking-[0.14em] tracking-label text-muted sm:text-xs">
                {{ $t('workCase.meta.services') }}
              </span>
              <div class="flex flex-wrap items-center gap-1 sm:gap-2">
                <NuxtLink
                  v-for="tag in caseStudy.serviceTags"
                  :key="tag"
                  :to="localePath(`/work?service=${tag}`)"
                  class="rounded-full bg-[rgba(251,127,55,0.16)] px-2 py-0.5 font-display text-[9px] font-medium uppercase tracking-[0.04em] tracking-label text-primary transition-colors duration-200 hover:bg-[rgba(251,127,55,0.28)] sm:px-3 sm:py-1 sm:text-xs"
                >
                  {{ $t(WORK_TAG_LABEL_MAP[tag]) }}
                </NuxtLink>
              </div>
            </div>

            <div class="flex flex-wrap gap-3 sm:gap-8">
              <div class="flex flex-col gap-0.5 border-s-2 border-primary ps-2.5 sm:gap-1.5 sm:ps-3.5">
                <span class="font-display text-[9px] font-medium uppercase tracking-[0.14em] tracking-label text-muted sm:text-xs">
                  {{ $t('workCase.meta.location') }}
                </span>
                <span class="text-xs font-medium text-ink sm:text-base">
                  {{ $t(`workPage.items.${caseStudy.i18nKey}.region`) }}
                </span>
              </div>

              <div class="flex flex-col gap-0.5 border-s-2 border-primary ps-2.5 sm:gap-1.5 sm:ps-3.5">
                <span class="font-display text-[9px] font-medium uppercase tracking-[0.14em] tracking-label text-muted sm:text-xs">
                  {{ $t('workCase.meta.year') }}
                </span>
                <span class="text-xs font-medium text-ink sm:text-base">
                  {{ $t(`workPage.items.${caseStudy.i18nKey}.year`) }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="min-w-0">
          <FramedPhoto
            :src="caseStudy.heroImageSrc"
            :alt="$t(`workPage.items.${caseStudy.i18nKey}.title`)"
            variant="case-hero"
            eager
          />
        </div>
      </div>
    </div>
  </section>
</template>
