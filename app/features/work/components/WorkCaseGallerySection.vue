<script setup lang="ts">
import { computed, ref, watch } from 'vue'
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
const isAtEnd = ref(false)

watch(
  () => props.images,
  () => {
    activeIndex.value = 0
    isAtEnd.value = false
  },
)

function getSlides(): HTMLElement[] {
  const el = trackRef.value
  if (!el) return []
  return Array.from(el.children) as HTMLElement[]
}

function updateEndState(el: HTMLElement): void {
  isAtEnd.value =
    el.scrollWidth > el.clientWidth + 4
    && Math.abs(el.scrollLeft) >= el.scrollWidth - el.clientWidth - 4
}

function handleScroll(): void {
  const el = trackRef.value
  const slides = getSlides()
  if (!el || slides.length === 0) return

  const isRtl = document.documentElement.dir === 'rtl'
  const trackRect = el.getBoundingClientRect()
  const trackStart = isRtl ? trackRect.right : trackRect.left

  let closestIndex = 0
  let closestDistance = Number.POSITIVE_INFINITY

  slides.forEach((slide, index) => {
    const slideRect = slide.getBoundingClientRect()
    const slideStart = isRtl ? slideRect.right : slideRect.left
    const distance = Math.abs(slideStart - trackStart)
    if (distance < closestDistance) {
      closestDistance = distance
      closestIndex = index
    }
  })

  activeIndex.value = closestIndex
  updateEndState(el)
}

function scrollToSlide(index: number): void {
  const el = trackRef.value
  const slides = getSlides()
  if (!el || slides.length === 0) return

  const clamped = Math.min(Math.max(index, 0), slides.length - 1)
  const target = slides[clamped]
  if (!target) return

  const isRtl = document.documentElement.dir === 'rtl'
  const trackRect = el.getBoundingClientRect()
  const targetRect = target.getBoundingClientRect()
  const delta = isRtl
    ? targetRect.right - trackRect.right
    : targetRect.left - trackRect.left

  el.scrollBy({
    left: delta,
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
        class="flex flex-col items-center gap-6"
      >
        <div
          v-for="(imageSrc, index) in images"
          :key="`${imageSrc}-${index}`"
          class="w-fit max-w-full overflow-hidden rounded-[16px] border border-border/60 bg-surface-elevated sm:rounded-[24px]"
        >
          <img
            :src="imageSrc"
            :alt="`${projectTitle} — ${index + 1}`"
            :loading="index === 0 ? 'eager' : 'lazy'"
            decoding="async"
            class="block h-auto max-h-[760px] w-auto max-w-full"
          >
        </div>
      </div>

      <div v-else class="flex flex-col gap-5 sm:gap-6">
        <div
          ref="trackRef"
          role="region"
          :aria-label="$t('workCase.gallery.regionAria')"
          class="no-scrollbar flex snap-x snap-mandatory items-center gap-3 overflow-x-auto scroll-smooth sm:gap-5"
          @scroll="handleScroll"
        >
          <div
            v-for="(imageSrc, index) in images"
            :key="`${imageSrc}-${index}`"
            class="shrink-0 snap-start overflow-hidden rounded-[16px] border border-border/60 bg-surface-elevated sm:rounded-[24px]"
          >
            <img
              :src="imageSrc"
              :alt="`${projectTitle} — ${index + 1}`"
              :loading="index < 3 ? 'eager' : 'lazy'"
              decoding="async"
              class="block h-auto max-h-[340px] w-auto max-w-[82vw] sm:max-h-[460px] sm:max-w-[78vw] lg:max-h-[560px] lg:max-w-[1040px]"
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
              :disabled="activeIndex >= images.length - 1 || isAtEnd"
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
