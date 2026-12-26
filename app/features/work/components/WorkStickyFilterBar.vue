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
    <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-5 sm:py-4 lg:px-16">
      <div class="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
        <div ref="serviceMenuRef" class="relative w-full sm:w-fit">
          <UButton
            variant="secondary"
            class="w-full !justify-between !gap-1.5 !px-3 !py-2 !text-[11px] !tracking-[0.06em] sm:w-auto sm:!gap-6 sm:!px-5 sm:!py-3 sm:!text-sm sm:!tracking-[0.12em]"
            :aria-expanded="serviceOpen"
            :aria-label="$t('workPage.filterAria')"
            @click="toggleServiceMenu"
          >
            <span class="truncate">{{ $t(activeFilterLabelKey) }}</span>
            <ChevronDownIcon
              class="size-3.5 shrink-0 transition-transform duration-200 sm:size-[18px]"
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

        <div ref="locationMenuRef" class="relative w-full sm:w-fit">
          <UButton
            variant="secondary"
            class="w-full !justify-between !gap-1.5 !px-3 !py-2 !text-[11px] !tracking-[0.06em] sm:w-auto sm:!gap-6 sm:!px-5 sm:!py-3 sm:!text-sm sm:!tracking-[0.12em]"
            :aria-expanded="locationOpen"
            :aria-label="$t('workPage.locationFilterAria')"
            @click="toggleLocationMenu"
          >
            <span class="truncate">{{ $t(activeLocationLabelKey) }}</span>
            <ChevronDownIcon
              class="size-3.5 shrink-0 transition-transform duration-200 sm:size-[18px]"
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
              class="chamfer-dropdown absolute end-0 top-full z-40 mt-3 w-[200px] border border-border/60 bg-surface-elevated p-5 shadow-2xl sm:end-auto sm:start-0 sm:w-[220px]"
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

      <div class="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-4">
        <span class="font-display text-[11px] font-medium uppercase tracking-[0.12em] tracking-label text-muted sm:text-xs">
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
          class="!px-2 !py-0.5 sm:!px-4 sm:!py-2.5"
          @click="emit('clear')"
        >
          {{ $t('workPage.clearFilter') }}
        </UButton>
      </div>
    </div>
  </div>
</template>
