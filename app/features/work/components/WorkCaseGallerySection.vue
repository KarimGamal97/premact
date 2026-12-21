<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRightIcon } from '@shared/icons'
import { UButton } from '@shared/ui'

interface Props {
  images: string[]
  projectTitle: string
}

const props = defineProps<Props>()

const isSlider = computed(() => props.images.length > 2)
const trackRef = ref<HTMLElement | null>(null)
const activeIndex = ref(0)

function getStepWidth(): number {
  const el = trackRef.value
  if (!el) return 0
  const firstSlide = el.firstElementChild as HTMLElement | null
  if (!firstSlide) return el.clientWidth
  const gap = Number.parseFloat(getComputedStyle(el).columnGap || '24') || 24
  return firstSlide.offsetWidth + gap
}

function handleScroll(): void {
  const el = trackRef.value
  const step = getStepWidth()
  if (!el || step <= 0) return
  const nextIndex = Math.round(Math.abs(el.scrollLeft) / step)
  activeIndex.value = Math.min(Math.max(nextIndex, 0), props.images.length - 1)
}

function scrollToSlide(index: number): void {
  const el = trackRef.value
  const step = getStepWidth()
  if (!el || step <= 0) return
  const clamped = Math.min(Math.max(index, 0), props.images.length - 1)
  const isRtl = document.documentElement.dir === 'rtl'
  const offset = clamped * step
  el.scrollTo({
    left: isRtl ? -offset : offset,
    behavior: 'smooth',
  })
  activeIndex.value = clamped
}

function scrollPrev(): void {
  scrollToSlide(activeIndex.value - 1)
}

function scrollNext(): void {
  scrollToSlide(activeIndex.value + 1)
}
</script>

<template>
  <section
    v-if="images.length > 0"
    class="relative z-10 py-12 lg:py-20"
  >
    <div class="mx-auto max-w-[1440px] px-5 lg:px-16">
      <div
        v-if="!isSlider"
        class="flex flex-col gap-6"
      >
        <div
          v-for="(imageSrc, index) in images"
          :key="`${imageSrc}-${index}`"
          class="flex w-full items-center justify-center overflow-hidden rounded-[16px] bg-surface-elevated p-2 sm:rounded-[24px] sm:p-4"
        >
          <img
            :src="imageSrc"
            :alt="`${projectTitle} — ${index + 1}`"
            class="h-auto max-h-[760px] w-full object-contain"
          >
        </div>
      </div>

      <div v-else class="flex flex-col gap-5 sm:gap-6">
        <div
          ref="trackRef"
          role="region"
          :aria-label="$t('workCase.gallery.regionAria')"
          class="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth sm:gap-6"
          @scroll="handleScroll"
        >
          <div
            v-for="(imageSrc, index) in images"
            :key="`${imageSrc}-${index}`"
            class="flex h-[280px] w-[82%] shrink-0 snap-start items-center justify-center overflow-hidden rounded-[16px] bg-surface-elevated p-2 sm:h-[420px] sm:w-[68%] sm:rounded-[24px] sm:p-3 lg:h-[520px] lg:w-[58%]"
          >
            <img
              :src="imageSrc"
              :alt="`${projectTitle} — ${index + 1}`"
              class="h-full w-full object-contain"
            >
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-2">
            <UButton
              v-for="(_, index) in images"
              :key="index"
              variant="unstyled"
              :aria-label="$t('workCase.gallery.slideAria', { index: index + 1 })"
              :aria-pressed="activeIndex === index"
              class="rounded-full transition-all duration-200"
              :class="
                activeIndex === index
                  ? 'size-3 bg-primary'
                  : 'size-2.5 bg-muted-strong hover:bg-ink/70'
              "
              @click="scrollToSlide(index)"
            />
          </div>

          <div class="flex items-center gap-3">
            <span class="font-display text-xs font-medium tracking-[0.12em] text-muted" dir="ltr">
              {{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(images.length).padStart(2, '0') }}
            </span>

            <UButton
              variant="unstyled"
              :disabled="activeIndex === 0"
              :aria-label="$t('workCase.gallery.prevAria')"
              class="flex size-10 items-center justify-center rounded-full border border-border text-ink transition-colors duration-200 hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 sm:size-11"
              @click="scrollPrev"
            >
              <ArrowRightIcon
                class="size-[18px] rotate-180 rtl:rotate-0"
                aria-hidden="true"
              />
            </UButton>

            <UButton
              variant="unstyled"
              :disabled="activeIndex >= images.length - 1"
              :aria-label="$t('workCase.gallery.nextAria')"
              class="flex size-10 items-center justify-center rounded-full border border-border text-ink transition-colors duration-200 hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 sm:size-11"
              @click="scrollNext"
            >
              <ArrowRightIcon
                class="size-[18px] rtl:rotate-180"
                aria-hidden="true"
              />
            </UButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
