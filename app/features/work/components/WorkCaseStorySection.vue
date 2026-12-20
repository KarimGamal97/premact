<script setup lang="ts">
import type { WorkProjectKey } from '../types'

interface Props {
  projectKey: WorkProjectKey
}

defineProps<Props>()
</script>

<template>
  <section class="relative z-10 py-10 sm:py-12 lg:py-20">
    <div class="mx-auto max-w-[1440px] px-5 lg:px-16">
      <div class="grid grid-cols-2 gap-4 sm:gap-8 lg:gap-16">
        <div class="flex min-w-0 flex-col gap-5 sm:gap-8 lg:gap-10">
          <div>
            <h2 class="font-display text-[10px] font-medium uppercase tracking-[0.16em] tracking-label text-primary sm:text-xs">
              {{ $t('workCase.story.scene') }}
            </h2>
            <p class="mt-1.5 text-xs leading-5 text-ink sm:mt-3 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8">
              {{ $t(`workCase.items.${projectKey}.scene`) }}
            </p>
          </div>

          <div>
            <h2 class="font-display text-[10px] font-medium uppercase tracking-[0.16em] tracking-label text-primary sm:text-xs">
              {{ $t('workCase.story.aim') }}
            </h2>
            <p class="mt-1.5 text-xs leading-5 text-ink sm:mt-3 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8">
              {{ $t(`workCase.items.${projectKey}.aim`) }}
            </p>
          </div>
        </div>

        <div class="flex min-w-0 flex-col gap-5 sm:gap-8 lg:gap-10">
          <div>
            <h2 class="font-display text-[10px] font-medium uppercase tracking-[0.16em] tracking-label text-primary sm:text-xs">
              {{ $t('workCase.story.idea') }}
            </h2>
            <p class="mt-1.5 text-xs leading-5 text-ink sm:mt-3 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8">
              {{ $t(`workCase.items.${projectKey}.idea`) }}
            </p>
          </div>

          <div>
            <h2 class="font-display text-[10px] font-medium uppercase tracking-[0.16em] tracking-label text-primary sm:text-xs">
              {{ $t('workCase.story.approach') }}
            </h2>
            <p class="mt-1.5 text-xs leading-5 text-ink sm:mt-3 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8">
              {{ $t(`workCase.items.${projectKey}.approach`) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
