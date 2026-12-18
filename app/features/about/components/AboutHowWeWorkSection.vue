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

      <div class="mt-12 flex flex-col gap-12 lg:mt-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div v-if="activeNode" class="w-full shrink-0 lg:w-[460px]">
          <Transition
            mode="out-in"
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-1.5"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1.5"
          >
            <div :key="activeNode.id" class="flex flex-col gap-5">
              <span class="font-display text-sm font-medium uppercase tracking-[0.1429em] tracking-label text-primary">
                {{ $t(`about.howWeWork.steps.${activeNode.i18nKey}.counter`) }}
              </span>

              <h3 class="font-display text-3xl font-light leading-tight text-ink sm:text-[44px] sm:leading-[52px]">
                {{ $t(`about.howWeWork.steps.${activeNode.i18nKey}.title`) }}
              </h3>

              <p class="text-base leading-7 text-muted sm:text-lg sm:leading-[30px]">
                {{ $t(`about.howWeWork.steps.${activeNode.i18nKey}.description`) }}
              </p>
            </div>
          </Transition>
        </div>

        <div class="relative hidden flex-col gap-[192px] md:flex">
          <div
            class="pointer-events-none absolute bottom-[14px] start-[calc(170px+16px+13px)] top-[14px] w-[2px] bg-white/35 xl:start-[calc(220px+16px+13px)]"
            aria-hidden="true"
          />

          <div
            v-for="row in armRows"
            :key="row.armIndex"
            class="relative z-10 flex items-center"
          >
            <UButton
              variant="unstyled"
              class="group flex items-center gap-4"
              :aria-pressed="activeNode?.id === row.spine.id"
              @click="selectNode(row.spine.id)"
            >
              <span
                class="w-[170px] text-end font-display text-sm font-medium uppercase tracking-[0.0857em] tracking-label transition-colors duration-200 xl:w-[220px]"
                :class="
                  activeNode?.id === row.spine.id
                    ? 'text-primary'
                    : 'text-white/70 group-hover:text-ink'
                "
              >
                {{ $t(`about.howWeWork.steps.${row.spine.i18nKey}.nodeLabel`) }}
              </span>

              <span
                class="size-7 shrink-0 rounded-full border-[1.5px] transition-colors duration-200"
                :class="
                  activeNode?.id === row.spine.id
                    ? 'border-ink bg-primary'
                    : 'border-white/60 bg-surface group-hover:border-primary'
                "
              />
            </UButton>

            <div
              class="h-[2px] shrink-0 bg-white/35"
              :class="row.armIndex === 1 ? 'w-[100px] xl:w-[140px]' : 'w-[155px] xl:w-[200px]'"
              aria-hidden="true"
            />

            <UButton
              variant="unstyled"
              class="group flex items-center gap-4"
              :aria-pressed="activeNode?.id === row.tip.id"
              @click="selectNode(row.tip.id)"
            >
              <span
                class="size-7 shrink-0 rounded-full border-[1.5px] transition-colors duration-200"
                :class="
                  activeNode?.id === row.tip.id
                    ? 'border-ink bg-primary'
                    : 'border-white/60 bg-surface group-hover:border-primary'
                "
              />

              <span
                class="w-[170px] text-start font-display text-sm font-medium uppercase tracking-[0.0857em] tracking-label transition-colors duration-200 xl:w-[220px]"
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

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
          <UButton
            v-for="node in nodes"
            :key="node.id"
            variant="unstyled"
            class="flex items-center justify-between gap-3 border px-4 py-3 text-start transition-colors duration-200"
            :class="
              activeNode?.id === node.id
                ? 'border-primary bg-primary-soft text-primary'
                : 'border-border bg-surface-elevated text-ink/80 hover:border-ink'
            "
            :aria-pressed="activeNode?.id === node.id"
            @click="selectNode(node.id)"
          >
            <span class="font-display text-xs font-medium uppercase tracking-[0.0857em] tracking-label">
              {{ $t(`about.howWeWork.steps.${node.i18nKey}.nodeLabel`) }}
            </span>
            <span class="font-display text-xs text-primary">
              {{ $t(`about.howWeWork.steps.${node.i18nKey}.counter`) }}
            </span>
          </UButton>
        </div>
      </div>
    </div>

    <div class="relative z-10 w-full overflow-hidden">
      <StripeBarIcon class="h-8 w-full min-w-[1440px]" aria-hidden="true" />
    </div>
  </section>
</template>
