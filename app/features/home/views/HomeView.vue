<script setup lang="ts">
import { storeToRefs } from 'pinia'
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
</script>

<template>
  <div v-if="data" class="bg-surface-deep">
    <HomeHeroSection :projects="data.projects" />

    <HomeManifestoSection />

    <HomeShowreelSection :poster-src="data.showreelPosterSrc" />

    <HomeMarketsClientsSection :client-rows="data.clientRows" />

    <HomeImpactSection />

    <HomeWorkSection :cases="data.featuredCases" />

    <HomeServicesSection :services="data.services" />

    <HomeApproachSection :steps="data.processSteps" />
  </div>
</template>
