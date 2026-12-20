<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { ChevronDownIcon } from '@shared/icons'
import { UButton } from '@shared/ui'
import type { WorkFilterValue, WorkLocationFilterValue } from '../composables/useWorkFilter'
import { WORK_LOCATION_FILTER_OPTIONS, WORK_SERVICE_FILTER_OPTIONS } from '../constants'

interface Props {
  selectedService: WorkFilterValue
  selectedLocation: WorkLocationFilterValue
  activeFilterLabelKey: string
  activeLocationLabelKey: string
  resultCount: number
  hasActiveFilter: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'selectService', value: WorkFilterValue): void
  (e: 'selectLocation', value: WorkLocationFilterValue): void
  (e: 'clear'): void
}>()

const serviceOpen = ref(false)
const locationOpen = ref(false)
const serviceMenuRef = ref<HTMLElement | null>(null)
const locationMenuRef = ref<HTMLElement | null>(null)

onClickOutside(serviceMenuRef, () => {
  serviceOpen.value = false
})

onClickOutside(locationMenuRef, () => {
  locationOpen.value = false
})

function handleEscape(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    serviceOpen.value = false
    locationOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleEscape)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleEscape)
})

function toggleServiceMenu(): void {
  const next = !serviceOpen.value
  serviceOpen.value = next
  if (next) {
    locationOpen.value = false
  }
}

function toggleLocationMenu(): void {
  const next = !locationOpen.value
  locationOpen.value = next
  if (next) {
    serviceOpen.value = false
  }
}

function chooseService(value: WorkFilterValue): void {
  emit('selectService', value)
  serviceOpen.value = false
}

function chooseLocation(value: WorkLocationFilterValue): void {
  emit('selectLocation', value)
  locationOpen.value = false
}
</script>

<template>
  <div class="sticky top-[72px] z-30 border-y border-border/50 bg-surface-deep/95 backdrop-blur-md">
    <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-16">
      <div class="flex flex-wrap items-center gap-3">
        <div ref="serviceMenuRef" class="relative w-fit">
          <UButton
            variant="secondary"
            class="!justify-between !gap-6 !px-5 !py-3"
            :aria-expanded="serviceOpen"
            :aria-label="$t('workPage.filterAria')"
            @click="toggleServiceMenu"
          >
            <span>{{ $t(activeFilterLabelKey) }}</span>
            <ChevronDownIcon
              class="size-[18px] shrink-0 transition-transform duration-200"
              :class="serviceOpen ? 'rotate-180' : ''"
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
              v-if="serviceOpen"
              class="chamfer-dropdown absolute start-0 top-full z-40 mt-3 w-[240px] border border-border/60 bg-surface-elevated p-5 shadow-2xl"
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
                    @click="chooseService('all')"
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
                    @click="chooseService(option.key)"
                  >
                    {{ $t(option.labelKey) }}
                  </UButton>
                </li>
              </ul>
            </div>
          </Transition>
        </div>

        <div ref="locationMenuRef" class="relative w-fit">
          <UButton
            variant="secondary"
            class="!justify-between !gap-6 !px-5 !py-3"
            :aria-expanded="locationOpen"
            :aria-label="$t('workPage.locationFilterAria')"
            @click="toggleLocationMenu"
          >
            <span>{{ $t(activeLocationLabelKey) }}</span>
            <ChevronDownIcon
              class="size-[18px] shrink-0 transition-transform duration-200"
              :class="locationOpen ? 'rotate-180' : ''"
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
              v-if="locationOpen"
              class="chamfer-dropdown absolute start-0 top-full z-40 mt-3 w-[220px] border border-border/60 bg-surface-elevated p-5 shadow-2xl"
            >
              <ul class="flex flex-col gap-2.5">
                <li>
                  <UButton
                    variant="unstyled"
                    class="w-full py-1 text-start font-display text-sm font-medium uppercase tracking-[0.1em] tracking-label transition-colors duration-150"
                    :class="
                      selectedLocation === 'all'
                        ? 'text-primary'
                        : 'text-ink hover:text-primary'
                    "
                    @click="chooseLocation('all')"
                  >
                    {{ $t('workPage.locationFilterAll') }}
                  </UButton>
                </li>

                <li
                  v-for="option in WORK_LOCATION_FILTER_OPTIONS"
                  :key="option.key"
                >
                  <UButton
                    variant="unstyled"
                    class="w-full py-1 text-start font-display text-base font-normal transition-colors duration-150"
                    :class="
                      selectedLocation === option.key
                        ? 'text-primary'
                        : 'text-ink hover:text-primary'
                    "
                    @click="chooseLocation(option.key)"
                  >
                    {{ $t(option.labelKey) }}
                  </UButton>
                </li>
              </ul>
            </div>
          </Transition>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-4">
        <span class="font-display text-xs font-medium uppercase tracking-[0.12em] tracking-label text-muted">
          {{
            $t('workPage.showingCount', {
              count: String(resultCount).padStart(2, '0'),
            })
          }}
        </span>

        <UButton
          v-if="hasActiveFilter"
          variant="ghost"
          size="sm"
          @click="emit('clear')"
        >
          {{ $t('workPage.clearFilter') }}
        </UButton>
      </div>
    </div>
  </div>
</template>
