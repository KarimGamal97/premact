<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { ContactSection } from '@shared/components'
import ServicesIndexSection from '../components/ServicesIndexSection.vue'
import { useServicesStore } from '../store'

const servicesStore = useServicesStore()
const { data } = storeToRefs(servicesStore)

await callOnce('services-data', () => servicesStore.loadServicesData())
</script>

<template>
  <div v-if="data">
    <ServicesIndexSection :items="data.items" />
    <ContactSection />
  </div>
</template>
