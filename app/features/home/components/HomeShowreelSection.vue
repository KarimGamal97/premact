<script setup lang="ts">
import { BrandETickIcon, PlayButtonIcon, ShowreelMoveIcon } from '@shared/icons'
import { UButton } from '@shared/ui'

interface Props {
  posterSrc: string
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'play'): void
}>()

const { locale } = useI18n()
</script>

<template>
  <section class="relative overflow-hidden bg-surface-deep px-5 pb-8 pt-10 lg:px-16 lg:pt-[88px]">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto max-w-[1440px]">
      <div class="relative">
        <div class="relative z-20 flex flex-col gap-3 lg:contents">
          <i18n-t
            keypath="showreel.taglineTemplate"
            tag="p"
            class="order-1 text-end font-display text-[15px] font-light text-ink sm:text-2xl lg:pointer-events-none lg:absolute lg:-top-[60px] lg:end-0 lg:z-20 lg:text-[28px]"
          >
            <template #firstQuestion>
              <strong class="font-medium">{{ $t('showreel.firstQuestion') }}</strong>
            </template>
            <template #nextSale>
              <strong class="font-medium">{{ $t('showreel.nextSale') }}</strong>
            </template>
          </i18n-t>

          <div class="order-2 -mb-6 flex flex-col ps-4 leading-none lg:pointer-events-none lg:absolute lg:-top-[72px] lg:start-10 lg:z-20 lg:mb-0 lg:ps-0">
            <template v-if="locale === 'en'">
              <ShowreelMoveIcon
                class="h-12 w-auto shrink-0 text-ink sm:h-[83px] lg:h-[104px] lg:w-[337px]"
                aria-hidden="true"
              />
              <span class="sr-only">{{ $t('showreel.move') }}</span>
            </template>
            <span
              v-else
              class="font-display text-[56px] font-medium uppercase leading-none text-outline-ink sm:text-8xl lg:text-[120px]"
            >
              {{ $t('showreel.move') }}
            </span>
            <div class="-mt-1.5 flex items-center gap-2.5 lg:-mt-3.5 lg:gap-4">
              <span class="font-display text-[56px] font-medium uppercase leading-none text-ink sm:text-8xl lg:text-[120px]">
                {{ $t('showreel.first') }}
              </span>
              <span class="h-[5px] w-12 shrink-0 bg-primary sm:h-2 sm:w-[104px]" aria-hidden="true" />
            </div>
          </div>
        </div>

      <div class="relative aspect-square max-h-[380px] w-full overflow-hidden border border-border bg-surface-elevated sm:aspect-auto sm:h-[500px] sm:max-h-none lg:h-[700px]">
        <img
          :src="posterSrc"
          :alt="$t('showreel.modalTitle')"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-cover"
        >

        <div
          class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(29,30,34,0.7)_0%,rgba(29,30,34,0.2)_40%,rgba(29,30,34,0.4)_100%)]"
          aria-hidden="true"
        />

        <BrandETickIcon
          class="pointer-events-none absolute end-5 top-6 h-5 w-7 lg:end-6 lg:h-[28.57px] lg:w-10"
          aria-hidden="true"
        />

        <UButton
          variant="unstyled"
          class="group absolute inset-0 flex items-center justify-center gap-1.5 text-ink sm:gap-3"
          :aria-label="$t('showreel.playAria')"
          @click="emit('play')"
        >
          <PlayButtonIcon
            class="size-[72px] shrink-0 text-ink transition-all duration-300 group-hover:scale-105 group-hover:text-primary sm:size-24"
            aria-hidden="true"
          />
          <span class="flex flex-col text-start font-display text-base font-medium uppercase leading-none text-ink transition-colors duration-300 group-hover:text-primary sm:text-[36px]">
            <span>{{ $t('showreel.playLine1') }}</span>
            <span>{{ $t('showreel.playLine2') }}</span>
          </span>
        </UButton>
      </div>
    </div>
    </div>
  </section>
</template>
