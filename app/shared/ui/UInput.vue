<script setup lang="ts">
import { computed, useId } from 'vue'

interface Props {
  modelValue: string
  label: string
  placeholder?: string
  type?: 'text' | 'email' | 'tel' | 'textarea'
  rows?: number
  error?: string
  required?: boolean
  id?: string
  autocomplete?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  type: 'text',
  rows: 3,
  error: '',
  required: false,
  id: undefined,
  autocomplete: undefined,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const generatedId = useId()
const inputId = computed(() => props.id ?? generatedId)

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="group flex w-full flex-col gap-3">
    <label
      :for="inputId"
      class="font-display text-sm font-medium uppercase tracking-[0.0714em] tracking-label text-white/70 transition-colors duration-200 group-focus-within:text-ink"
    >
      {{ label }}
    </label>

    <textarea
      v-if="type === 'textarea'"
      :id="inputId"
      :value="modelValue"
      :placeholder="placeholder"
      :rows="rows"
      :required="required"
      :aria-invalid="Boolean(error) || undefined"
      class="w-full resize-none border-b-2 bg-transparent pb-4 pt-2 text-start text-sm leading-5 text-ink placeholder:text-muted transition-colors duration-200 focus:outline-none"
      :class="error ? 'border-primary' : 'border-white/50 focus:border-primary'"
      @input="onInput"
    />

    <input
      v-else
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :autocomplete="autocomplete"
      :aria-invalid="Boolean(error) || undefined"
      class="w-full border-b-2 bg-transparent pb-2 text-start text-sm leading-5 text-ink placeholder:text-muted transition-colors duration-200 focus:outline-none"
      :class="error ? 'border-primary' : 'border-white/50 focus:border-primary'"
      @input="onInput"
    >

    <p v-if="error" class="text-xs text-primary">
      {{ error }}
    </p>
  </div>
</template>
