<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  src: string
  alt: string
  variant: 'deliverable' | 'card' | 'featured' | 'work-row' | 'case-hero'
  eager?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  eager: false,
})

const wrapperAspectClass = computed(() => {
  switch (props.variant) {
    case 'deliverable':
      return 'aspect-[696/464]'
    case 'card':
      return 'aspect-[421/390]'
    case 'featured':
      return 'aspect-[272/256]'
    case 'work-row':
      return 'aspect-[410/388]'
    case 'case-hero':
      return 'aspect-[640/540]'
  }
})

const innerBoundsClass = computed(() => {
  switch (props.variant) {
    case 'deliverable':
      return 'start-[17.22%] top-[11.11%] h-[77.63%] w-[65.61%]'
    case 'card':
      return 'start-[3.09%] top-[2.05%] h-[95.90%] w-[93.82%]'
    case 'featured':
    case 'work-row':
      return 'inset-0'
    case 'case-hero':
      return 'start-[8.75%] top-[0.93%] h-[98.15%] w-[87.5%]'
  }
})

const clipClass = computed(() => {
  switch (props.variant) {
    case 'deliverable':
      return 'service-mask-deliverable'
    case 'card':
      return 'service-mask-card rounded-tr-[80px]'
    case 'featured':
    case 'work-row':
    case 'case-hero':
      return 'service-mask-card'
  }
})

const overlayBoundsClass = computed(() => {
  switch (props.variant) {
    case 'deliverable':
      return '-left-[8.44%] -top-[12.38%] h-[124.95%] w-[116.78%]'
    case 'card':
      return '-left-[5.14%] -top-[10.24%] h-[124.95%] w-[116.78%]'
    case 'featured':
    case 'work-row':
    case 'case-hero':
      return '-left-[8.43%] -top-[12.38%] h-[124.95%] w-[116.78%]'
  }
})
</script>

<template>
  <div
    class="relative w-full"
    :class="wrapperAspectClass"
  >
    <div
      class="absolute rtl:-scale-x-100"
      :class="innerBoundsClass"
    >
      <div
        class="relative h-full w-full overflow-hidden bg-surface-elevated"
        :class="clipClass"
      >
        <div class="h-full w-full rtl:-scale-x-100">
          <img
            :src="src"
            :alt="alt"
            :loading="eager ? 'eager' : 'lazy'"
            decoding="async"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          >
        </div>
      </div>

      <img
        src="/images/services/frame-overlay.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        class="pointer-events-none absolute z-10 max-w-none select-none"
        :class="overlayBoundsClass"
      >
    </div>
  </div>
</template>
