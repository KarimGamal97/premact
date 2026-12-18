<script setup lang="ts">
import { BrandETickIcon } from '@shared/icons'

interface Props {
  label: string
  marker?: 'square' | 'tick' | 'none'
  accent?: 'muted' | 'primary'
  centered?: boolean
}

withDefaults(defineProps<Props>(), {
  marker: 'square',
  accent: 'muted',
  centered: false,
})
</script>

<template>
  <div
    class="inline-flex items-center gap-3"
    :class="centered ? 'justify-center' : ''"
  >
    <span
      v-if="marker === 'square'"
      class="size-2.5 shrink-0 bg-primary"
      aria-hidden="true"
    />
    <BrandETickIcon
      v-else-if="marker === 'tick'"
      class="h-[17px] w-6 shrink-0"
      aria-hidden="true"
    />

    <span
      class="font-display text-xs md:text-sm font-medium uppercase leading-[1.3] tracking-[0.12em] tracking-label"
      :class="accent === 'primary' ? 'text-primary' : 'text-muted'"
    >
      {{ label }}
    </span>
  </div>
</template>
