<script setup lang="ts">
import { computed, ref } from 'vue'
import { FramedPhoto } from '@shared/components'
import { ArrowRightIcon, ArrowUpRightIcon } from '@shared/icons'
import { UButton, USectionEyebrow } from '@shared/ui'
import type { HomeFeaturedCase } from '../types'

interface Props {
  cases: HomeFeaturedCase[]
}

const props = defineProps<Props>()

const localePath = useLocalePath()
const viewportRef = ref<HTMLElement | null>(null)
const activePage = ref(0)

const pages = computed<HomeFeaturedCase[][]>(() => {
  const result: HomeFeaturedCase[][] = []
  for (let i = 0; i < props.cases.length; i += 4) {
    result.push(props.cases.slice(i, i + 4))
  }
  return result
})

function handleScroll(): void {
  const el = viewportRef.value
  if (!el || el.clientWidth <= 0) return
  const index = Math.round(Math.abs(el.scrollLeft) / el.clientWidth)
  activePage.value = Math.min(Math.max(index, 0), pages.value.length - 1)
}

function scrollToPage(index: number): void {
  const el = viewportRef.value
  if (!el) return
  const isRtl = document.documentElement.dir === 'rtl'
  const offset = index * el.clientWidth
  el.scrollTo({
    left: isRtl ? -offset : offset,
    behavior: 'smooth',
  })
  activePage.value = index
}
</script>

<template>
  <section id="work" class="relative overflow-hidden bg-surface-deep py-[72px] lg:py-32">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-10 px-5 lg:gap-12 lg:px-16">
      <USectionEyebrow :label="$t('work.eyebrow')" marker="square" />

      <div class="flex flex-col items-center gap-6 text-center">
        <i18n-t
          keypath="work.headingTemplate"
          tag="h2"
          class="font-display text-[42px] font-light uppercase leading-[1.12] text-ink lg:text-[52px] lg:leading-[1.15]"
        >
          <template #accent>
            <em class="italic">{{ $t('work.headingAccent') }}</em>
          </template>
        </i18n-t>

        <div class="h-[3px] w-14 rounded-[2px] bg-primary" aria-hidden="true" />

        <p class="font-display text-xl font-light italic text-muted lg:text-2xl">
          {{ $t('work.subtitle') }}
        </p>
      </div>

      <div class="flex flex-col items-center gap-7">
        <div
          ref="viewportRef"
          role="region"
          :aria-label="$t('work.carouselAria')"
          class="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
          @scroll="handleScroll"
        >
          <div
            v-for="(pageCases, pageIndex) in pages"
            :key="pageIndex"
            class="grid w-full shrink-0 snap-start grid-cols-2 gap-3 pb-2 pt-5 sm:gap-6 lg:grid-cols-4 lg:gap-8 lg:pt-7"
          >
            <NuxtLink
              v-for="item in pageCases"
              :key="item.id"
              :to="localePath(item.href)"
              class="group flex min-w-0 flex-col gap-2 rounded-[18px] p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-3 sm:rounded-[28px] sm:p-4"
            >
              <FramedPhoto
                :src="item.imageSrc"
                :alt="$t(`workPage.items.${item.i18nKey}.title`)"
                variant="featured"
              />

              <p class="mt-1 font-display text-xs font-medium leading-snug text-ink transition-colors duration-200 group-hover:text-primary sm:mt-2 sm:text-lg sm:leading-[1.25] lg:text-xl">
                {{ $t(`workPage.items.${item.i18nKey}.description`) }}
              </p>

              <div class="flex flex-wrap items-center gap-1 sm:gap-1.5">
                <span
                  v-for="chip in item.serviceChips"
                  :key="chip"
                  class="rounded-full bg-[rgba(251,127,55,0.16)] px-2 py-0.5 font-display text-[10px] font-medium uppercase tracking-[0.04em] tracking-label text-primary sm:px-2.5 sm:py-1 sm:text-[13px]"
                >
                  {{ $t(`work.serviceChips.${chip}`) }}
                </span>
              </div>

              <span class="inline-flex items-center gap-1 font-display text-xs font-medium text-primary sm:text-base">
                <span>{{ $t('work.viewProject') }}</span>
                <ArrowUpRightIcon
                  class="size-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-4 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </NuxtLink>

            <div
              v-if="pageIndex === pages.length - 1"
              class="pt-2 sm:pt-4"
            >
              <NuxtLink
                :to="localePath('/work')"
                class="group flex h-[140px] flex-col items-center justify-center gap-2 border border-border bg-surface-elevated p-3 text-center transition-colors duration-200 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-[256px] sm:gap-2.5"
              >
                <span class="font-display text-xs font-medium uppercase tracking-[0.06em] tracking-label text-ink transition-colors duration-200 group-hover:text-primary sm:text-sm">
                  {{ $t('work.viewAllCta') }}
                </span>
                <ArrowRightIcon
                  class="size-5 text-primary transition-transform duration-200 group-hover:translate-x-1 sm:size-6 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3.5">
          <UButton
            v-for="(_, pageIndex) in pages"
            :key="pageIndex"
            variant="unstyled"
            :aria-label="$t('work.carouselPageAria', { page: pageIndex + 1 })"
            :aria-pressed="activePage === pageIndex"
            class="rounded-full transition-all duration-200"
            :class="
              activePage === pageIndex
                ? 'size-3.5 bg-primary'
                : 'size-2.5 bg-muted-strong hover:bg-ink/70'
            "
            @click="scrollToPage(pageIndex)"
          />
        </div>
      </div>

      <div>
        <UButton variant="secondary" :to="localePath('/work')" class="w-full sm:w-auto">
          <span>{{ $t('work.viewAllCta') }}</span>
          <ArrowUpRightIcon class="size-[18px] shrink-0 rtl:-scale-x-100" aria-hidden="true" />
        </UButton>
      </div>
    </div>
  </section>
</template>
