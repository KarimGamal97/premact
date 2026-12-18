<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import UButton from './UButton.vue'

interface Props {
  modelValue: boolean
  title: string
  closeLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  closeLabel: 'Close',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

function close(): void {
  emit('update:modelValue', false)
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && props.modelValue) {
    close()
  }
}

watch(
  () => props.modelValue,
  (isOpen) => {
    if (!import.meta.client) return
    if (isOpen) {
      window.addEventListener('keydown', handleKeydown)
      document.body.style.overflow = 'hidden'
    }
    else {
      window.removeEventListener('keydown', handleKeydown)
      document.body.style.overflow = ''
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (!import.meta.client) return
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div class="w-full max-w-4xl border border-border bg-surface-elevated p-6 shadow-2xl sm:p-8">
        <div class="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4">
          <h3 class="font-display text-xl font-medium text-ink sm:text-2xl">
            {{ title }}
          </h3>
          <UButton
            variant="secondary"
            size="sm"
            :aria-label="closeLabel"
            @click="close"
          >
            {{ closeLabel }}
          </UButton>
        </div>

        <div>
          <slot />
        </div>

        <div v-if="$slots.footer" class="mt-6 border-t border-border pt-4">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
