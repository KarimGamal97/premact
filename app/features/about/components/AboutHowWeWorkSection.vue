<script setup lang="ts">
import { computed, ref } from 'vue'
import { StripeBarIcon } from '@shared/icons'
import { UButton, USectionEyebrow } from '@shared/ui'
import type { AboutDiagramArmIndex, AboutProcessNode } from '../types'

interface Props {
  nodes: AboutProcessNode[]
}

interface ArmPair {
  armIndex: AboutDiagramArmIndex
  spine: AboutProcessNode
  tip: AboutProcessNode
}

const props = defineProps<Props>()

const selectedNodeId = ref<string>(props.nodes[0]?.id ?? 'listen')

const activeNode = computed<AboutProcessNode | undefined>(() => {
  return props.nodes.find(node => node.id === selectedNodeId.value) ?? props.nodes[0]
})

const armRows = computed<ArmPair[]>(() => {
  const arms: AboutDiagramArmIndex[] = [0, 1, 2]
  const pairs: ArmPair[] = []

  for (const armIndex of arms) {
    const spine = props.nodes.find(
      node => node.armIndex === armIndex && node.position === 'spine',
    )
    const tip = props.nodes.find(
      node => node.armIndex === armIndex && node.position === 'tip',
    )
    if (spine && tip) {
      pairs.push({ armIndex, spine, tip })
    }
  }

  return pairs
})

function selectNode(nodeId: string): void {
  selectedNodeId.value = nodeId
}
</script>

<template>
  <section
    id="how-we-work"
    class="relative flex min-h-[760px] flex-col justify-between overflow-hidden bg-surface pt-[72px] lg:min-h-[900px] lg:pt-[150px]"
  >
    <div
      class="pointer-events-none absolute end-[-160px] top-[380px] h-[520px] w-[700px] rounded-full bg-[rgba(251,127,55,0.14)] blur-[100px]"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-16 lg:px-16 lg:pb-20">
      <div>
        <USectionEyebrow :label="$t('about.eyebrow')" marker="none" accent="primary" />

        <h2 class="mt-2.5 font-display text-4xl font-light leading-tight text-ink sm:text-5xl lg:text-[64px] lg:leading-[72px]">
          {{ $t('about.howWeWork.heading') }}
        </h2>
      </div>

      <div class="mt-10 flex flex-col gap-10 sm:mt-12 sm:gap-12 lg:mt-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div v-if="activeNode" class="order-2 w-full shrink-0 lg:order-1 lg:w-[460px]">
          <Transition
            mode="out-in"
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-1.5"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1.5"
          >
            <div :key="activeNode.id" class="flex flex-col gap-4 sm:gap-5">
              <span class="font-display text-xs font-medium uppercase tracking-[0.1429em] tracking-label text-primary sm:text-sm">
                {{ $t(`about.howWeWork.steps.${activeNode.i18nKey}.counter`) }}
              </span>

              <h3 class="font-display text-2xl font-light leading-tight text-ink sm:text-[44px] sm:leading-[52px]">
                {{ $t(`about.howWeWork.steps.${activeNode.i18nKey}.title`) }}
              </h3>

              <p class="text-sm leading-6 text-muted sm:text-lg sm:leading-[30px]">
                {{ $t(`about.howWeWork.steps.${activeNode.i18nKey}.description`) }}
              </p>
            </div>
          </Transition>
        </div>

        <div class="relative order-1 mx-auto flex flex-col gap-[76px] sm:gap-[116px] md:gap-[160px] lg:order-2 lg:mx-0 lg:gap-[192px]">
          <div
            class="pointer-events-none absolute bottom-[10px] start-[calc(96px+8px+9px)] top-[10px] w-[2px] bg-white/35 sm:bottom-[12px] sm:start-[calc(140px+12px+11px)] sm:top-[12px] md:bottom-[14px] md:start-[calc(170px+16px+13px)] md:top-[14px] xl:start-[calc(220px+16px+13px)]"
            aria-hidden="true"
          />

          <div
            v-for="row in armRows"
            :key="row.armIndex"
            class="relative z-10 flex items-center"
          >
            <UButton
              variant="unstyled"
              class="group flex items-center gap-2 sm:gap-3 md:gap-4"
              :aria-pressed="activeNode?.id === row.spine.id"
              @click="selectNode(row.spine.id)"
            >
              <span
                class="w-[96px] text-end font-display text-[10px] font-medium uppercase leading-tight tracking-[0.06em] tracking-label transition-colors duration-200 sm:w-[140px] sm:text-xs md:w-[170px] md:text-sm md:tracking-[0.0857em] xl:w-[220px]"
                :class="
                  activeNode?.id === row.spine.id
                    ? 'text-primary'
                    : 'text-white/70 group-hover:text-ink'
                "
              >
                {{ $t(`about.howWeWork.steps.${row.spine.i18nKey}.nodeLabel`) }}
              </span>

              <span
                class="size-5 shrink-0 rounded-full border-[1.5px] transition-colors duration-200 sm:size-6 md:size-7"
                :class="
                  activeNode?.id === row.spine.id
                    ? 'border-ink bg-primary'
                    : 'border-white/60 bg-surface group-hover:border-primary'
                "
              />
            </UButton>

            <div
              class="h-[2px] shrink-0 bg-white/35"
              :class="
                row.armIndex === 1
                  ? 'w-[34px] sm:w-[70px] md:w-[100px] xl:w-[140px]'
                  : 'w-[56px] sm:w-[110px] md:w-[155px] xl:w-[200px]'
              "
              aria-hidden="true"
            />

            <UButton
              variant="unstyled"
              class="group flex items-center gap-2 sm:gap-3 md:gap-4"
              :aria-pressed="activeNode?.id === row.tip.id"
              @click="selectNode(row.tip.id)"
            >
              <span
                class="size-5 shrink-0 rounded-full border-[1.5px] transition-colors duration-200 sm:size-6 md:size-7"
                :class="
                  activeNode?.id === row.tip.id
                    ? 'border-ink bg-primary'
                    : 'border-white/60 bg-surface group-hover:border-primary'
                "
              />

              <span
                class="w-[96px] text-start font-display text-[10px] font-medium uppercase leading-tight tracking-[0.06em] tracking-label transition-colors duration-200 sm:w-[140px] sm:text-xs md:w-[170px] md:text-sm md:tracking-[0.0857em] xl:w-[220px]"
                :class="
                  activeNode?.id === row.tip.id
                    ? 'text-primary'
                    : 'text-white/70 group-hover:text-ink'
                "
              >
                {{ $t(`about.howWeWork.steps.${row.tip.i18nKey}.nodeLabel`) }}
              </span>
            </UButton>
          </div>
        </div>
      </div>
    </div>

    <div class="relative z-10 w-full overflow-hidden">
      <StripeBarIcon class="h-8 w-full min-w-[1440px]" aria-hidden="true" />
    </div>
  </section>
</template>
