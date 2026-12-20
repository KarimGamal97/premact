<script setup lang="ts">
import { storeToRefs } from 'pinia'
import AboutHowWeWorkSection from '../components/AboutHowWeWorkSection.vue'
import AboutWhatWeDoSection from '../components/AboutWhatWeDoSection.vue'
import AboutWhoWeAreSection from '../components/AboutWhoWeAreSection.vue'
import { useAboutStore } from '../store'

const aboutStore = useAboutStore()
const { data } = storeToRefs(aboutStore)

await callOnce('about-data', () => aboutStore.loadAboutData())
</script>

<template>
  <div v-if="data">
    <AboutWhoWeAreSection />
    <AboutWhatWeDoSection />
    <AboutHowWeWorkSection :nodes="data.processNodes" />
  </div>
</template>
