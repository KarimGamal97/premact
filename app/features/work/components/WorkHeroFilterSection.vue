<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { ChevronDownIcon } from '@shared/icons'
import { UButton, USectionEyebrow } from '@shared/ui'
import type { WorkFilterValue } from '../composables/useWorkFilter'
import { WORK_SERVICE_FILTER_OPTIONS } from '../constants'

interface Props {
  selectedService: WorkFilterValue
  activeFilterLabelKey: string
  resultCount: number
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'select', value: WorkFilterValue): void
  (e: 'clear'): void
}>()

const dropdownOpen = ref(false)
const filterMenuRef = ref<HTMLElement | null>(null)

onClickOutside(filterMenuRef, () => {
  dropdownOpen.value = false
})

function handleEscape(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    dropdownOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleEscape)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleEscape)
})

function chooseOption(value: WorkFilterValue): void {
  emit('select', value)
  dropdownOpen.value = false
}
</script>

<template>
  <section class="bg-surface pt-[104px] lg:pt-[180px]">
    <div class="mx-auto max-w-[1440px] px-5 lg:px-16">
      <div class="flex flex-col gap-8 pb-10">
        <USectionEyebrow :label="$t('workPage.eyebrow')" marker="square" />

        <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h1 class="font-display text-5xl font-light leading-[1.08] text-ink sm:text-6xl lg:text-[76px]">
            {{ $t('workPage.heading') }}
          </h1>

          <div ref="filterMenuRef" class="relative w-fit">
            <UButton
              variant="secondary"
              class="!justify-between !gap-8 !px-6 !py-4"
              :aria-expanded="dropdownOpen"
              :aria-label="$t('workPage.filterAria')"
              @click="dropdownOpen = !dropdownOpen"
            >
              <span>{{ $t(activeFilterLabelKey) }}</span>
              <ChevronDownIcon
                class="size-[18px] shrink-0 transition-transform duration-200"
                :class="dropdownOpen ? 'rotate-180' : ''"
                aria-hidden="true"
              />
            </UButton>

            <Transition
              enter-active-class="transition duration-200 ease-out"
              enter-from-class="opacity-0 translate-y-1.5"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-150 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 translate-y-1.5"
            >
              <div
                v-if="dropdownOpen"
                class="chamfer-dropdown absolute end-0 top-full z-30 mt-3 w-[260px] border border-border/60 bg-surface-elevated p-5 shadow-2xl"
              >
                <ul class="flex flex-col gap-2.5">
                  <li>
                    <UButton
                      variant="unstyled"
                      class="w-full py-1 text-start font-display text-sm font-medium uppercase tracking-[0.1em] tracking-label transition-colors duration-150"
                      :class="
                        selectedService === 'all'
                          ? 'text-primary'
                          : 'text-ink hover:text-primary'
                      "
                      @click="chooseOption('all')"
                    >
                      {{ $t('workPage.filterAll') }}
                    </UButton>
                  </li>

                  <li
                    v-for="option in WORK_SERVICE_FILTER_OPTIONS"
                    :key="option.key"
                  >
                    <UButton
                      variant="unstyled"
                      class="w-full py-1 text-start font-display text-base font-normal transition-colors duration-150"
                      :class="
                        selectedService === option.key
                          ? 'text-primary'
                          : 'text-ink hover:text-primary'
                      "
                      @click="chooseOption(option.key)"
                    >
                      {{ $t(option.labelKey) }}
                    </UButton>
                  </li>
                </ul>
              </div>
            </Transition>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-4 pb-10 pt-6">
        <span class="font-display text-xs font-medium uppercase tracking-[0.12em] tracking-label text-muted">
          {{
            $t('workPage.showingCount', {
              count: String(resultCount).padStart(2, '0'),
            })
          }}
        </span>

        <UButton
          v-if="selectedService !== 'all'"
          variant="ghost"
          size="sm"
          @click="emit('clear')"
        >
          {{ $t('workPage.clearFilter') }}
        </UButton>
      </div>
    </div>
  </section>
</template>
