<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'pill-primary'
  | 'pill-outline'
  | 'ghost'
  | 'icon-ring'
  | 'unstyled'

type ButtonSize = 'sm' | 'md' | 'lg'

interface Props {
  variant?: ButtonVariant
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  to?: string
  href?: string
  target?: string
  rel?: string
  loading?: boolean
  disabled?: boolean
  block?: boolean
  active?: boolean
  ariaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  to: undefined,
  href: undefined,
  target: undefined,
  rel: undefined,
  loading: false,
  disabled: false,
  block: false,
  active: false,
  ariaLabel: undefined,
})

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const isDisabled = computed(() => props.disabled || props.loading)

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-primary text-surface hover:bg-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ink'
    case 'secondary':
      return 'border border-ink text-ink bg-transparent hover:border-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary'
    case 'pill-primary':
      return 'rounded-full bg-primary border border-primary text-ink-dark hover:bg-ink hover:border-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ink'
    case 'pill-outline':
      return props.active
        ? 'rounded-full bg-primary border border-primary text-surface focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ink'
        : 'rounded-full border border-border text-ink bg-transparent hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary'
    case 'ghost':
      return 'text-ink bg-transparent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
    case 'icon-ring':
      return 'size-14 rounded-full border border-border text-ink bg-transparent hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
    case 'unstyled':
      return 'bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
  }
})

const sizeClasses = computed(() => {
  if (props.variant === 'icon-ring' || props.variant === 'unstyled') {
    return ''
  }
  if (props.variant === 'pill-primary' || props.variant === 'pill-outline') {
    return props.size === 'lg'
      ? 'px-8 h-[54px] text-base tracking-[0.0938em]'
      : 'px-6 py-3.5 text-sm tracking-[0.1071em]'
  }
  switch (props.size) {
    case 'sm':
      return 'px-4 py-2.5 text-xs tracking-[0.12em]'
    case 'lg':
      return 'px-8 py-[18px] text-base tracking-[0.12em]'
    case 'md':
    default:
      return 'px-7 py-[17px] text-sm tracking-[0.12em]'
  }
})

const sharedClasses = computed(() => [
  props.variant === 'unstyled'
    ? 'cursor-pointer select-none transition-colors duration-200'
    : 'inline-flex items-center justify-center gap-3 font-display font-medium uppercase leading-[1.3] tracking-label transition-colors duration-200 cursor-pointer select-none',
  variantClasses.value,
  sizeClasses.value,
  props.block ? 'w-full' : '',
  isDisabled.value ? 'opacity-60 pointer-events-none' : '',
])

const resolvedRel = computed(() => {
  if (props.rel) return props.rel
  if (props.target === '_blank') return 'noopener noreferrer'
  return undefined
})

function handleClick(event: MouseEvent): void {
  if (isDisabled.value) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :aria-label="ariaLabel"
    :class="sharedClasses"
    @click="handleClick"
  >
    <slot />
  </NuxtLink>

  <a
    v-else-if="href"
    :href="href"
    :target="target"
    :rel="resolvedRel"
    :aria-label="ariaLabel"
    :class="sharedClasses"
    @click="handleClick"
  >
    <slot />
  </a>

  <button
    v-else
    :type="type"
    :disabled="isDisabled"
    :aria-label="ariaLabel"
    :aria-busy="loading || undefined"
    :class="sharedClasses"
    @click="handleClick"
  >
    <slot />
  </button>
</template>
