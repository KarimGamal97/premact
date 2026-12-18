<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { ContactSection } from '@shared/components'
import { UModal } from '@shared/ui'
import HomeApproachSection from '../components/HomeApproachSection.vue'
import HomeHeroSection from '../components/HomeHeroSection.vue'
import HomeImpactSection from '../components/HomeImpactSection.vue'
import HomeManifestoSection from '../components/HomeManifestoSection.vue'
import HomeMarketsClientsSection from '../components/HomeMarketsClientsSection.vue'
import HomeServicesSection from '../components/HomeServicesSection.vue'
import HomeShowreelSection from '../components/HomeShowreelSection.vue'
import HomeWorkSection from '../components/HomeWorkSection.vue'
import { useHomeStore } from '../store'

const homeStore = useHomeStore()
const { data } = storeToRefs(homeStore)

await callOnce('home-data', () => homeStore.loadHomeData())

const showreelOpen = ref(false)
</script>

<template>
  <div v-if="data" class="bg-surface-deep">
    <HomeHeroSection :projects="data.projects" />

    <HomeManifestoSection />

    <HomeShowreelSection
      :poster-src="data.showreelPosterSrc"
      @play="showreelOpen = true"
    />

    <HomeMarketsClientsSection :client-rows="data.clientRows" />

    <HomeImpactSection />

    <HomeWorkSection :cases="data.featuredCases" />

    <HomeServicesSection :services="data.services" />

    <HomeApproachSection :steps="data.processSteps" />

    <ContactSection />

    <UModal
      v-model="showreelOpen"
      :title="$t('showreel.modalTitle')"
      :close-label="$t('showreel.close')"
    >
      <div class="flex flex-col gap-4">
        <div class="relative aspect-video w-full overflow-hidden border border-border bg-surface">
          <img
            :src="data.showreelPosterSrc"
            :alt="$t('showreel.modalTitle')"
            class="h-full w-full object-cover opacity-75"
          >
          <div class="absolute inset-0 flex items-center justify-center bg-black/50 p-6 text-center">
            <p class="max-w-lg font-display text-lg text-ink">
              {{ $t('showreel.modalPreviewCaption') }}
            </p>
          </div>
        </div>

        <p class="text-sm leading-6 text-muted">
          {{ $t('showreel.modalDescription') }}
        </p>
      </div>
    </UModal>
  </div>
</template>
