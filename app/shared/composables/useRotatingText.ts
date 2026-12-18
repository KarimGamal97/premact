import { onBeforeUnmount, onMounted, ref } from 'vue'

export interface UseRotatingTextOptions {
  intervalMs?: number
  loop?: boolean
}

export function useRotatingText(count: number, options: UseRotatingTextOptions = {}) {
  const intervalMs = options.intervalMs ?? 2200
  const loop = options.loop ?? false
  const currentIndex = ref<number>(0)
  let timer: ReturnType<typeof setInterval> | null = null

  function clearTimer(): void {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  onMounted(() => {
    if (count <= 1) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      currentIndex.value = loop ? 0 : count - 1
      return
    }

    timer = setInterval(() => {
      if (currentIndex.value >= count - 1) {
        if (loop) {
          currentIndex.value = 0
        }
        else {
          clearTimer()
        }
        return
      }
      currentIndex.value += 1
    }, intervalMs)
  })

  onBeforeUnmount(() => {
    clearTimer()
  })

  return {
    currentIndex,
  }
}
