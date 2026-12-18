<script setup lang="ts">
interface Props {
  label: string
  selected?: boolean
}

withDefaults(defineProps<Props>(), {
  selected: false,
})

const emit = defineEmits<{
  (e: 'toggle'): void
}>()
</script>

<template>
  <button
    type="button"
    :aria-pressed="selected"
    class="inline-flex items-center rounded-[6px] border px-3 py-1.5 text-sm leading-5 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    :class="
      selected
        ? 'border-primary bg-primary-soft text-primary'
        : 'border-border-chip bg-transparent text-white/60 hover:border-ink hover:text-ink'
    "
    @click="emit('toggle')"
  >
    {{ label }}
  </button>
</template>
