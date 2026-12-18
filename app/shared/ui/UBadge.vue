<script setup lang="ts">
interface Props {
  label: string
  variant?: 'glass' | 'solid'
}

withDefaults(defineProps<Props>(), {
  variant: 'glass',
})
</script>

<template>
  <span
    class="inline-flex items-center rounded-full font-display font-medium uppercase text-ink tracking-label"
    :class="
      variant === 'glass'
        ? 'border border-border bg-surface-glass px-3.5 py-2 text-[13px] tracking-[0.06em] backdrop-blur-sm'
        : 'border border-ink bg-surface px-3 py-1.5 text-xs tracking-[0.12em]'
    "
  >
    {{ label }}
  </span>
</template>
