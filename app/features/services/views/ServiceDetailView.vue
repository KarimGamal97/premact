<script setup lang="ts">
import { ContactSection } from '@shared/components'
import ServiceDeliverablesSection from '../components/ServiceDeliverablesSection.vue'
import ServiceDetailHeroSection from '../components/ServiceDetailHeroSection.vue'
import ServiceHowItWorksSection from '../components/ServiceHowItWorksSection.vue'
import ServiceNextServiceSection from '../components/ServiceNextServiceSection.vue'
import ServiceSelectedProjectsSection from '../components/ServiceSelectedProjectsSection.vue'
import { useServicesStore } from '../store'
import type { ServiceSlug } from '../types'

interface Props {
  slug: ServiceSlug
}

const props = defineProps<Props>()

const servicesStore = useServicesStore()

const { data: detail } = await useAsyncData(
  () => `service-detail-${props.slug}`,
  () => servicesStore.loadServiceDetail(props.slug),
  { watch: [() => props.slug] },
)
</script>

<template>
  <div
    v-if="detail"
    class="bg-surface-deep pt-[76px] lg:pt-[100px]"
  >
    <ServiceDetailHeroSection
      :i18n-key="detail.i18nKey"
      :image-src="detail.heroImageSrc"
    />

    <ServiceDeliverablesSection
      :i18n-key="detail.i18nKey"
      :deliverables="detail.deliverables"
    />

    <ServiceHowItWorksSection
      :i18n-key="detail.i18nKey"
      :steps="detail.steps"
    />

    <ServiceSelectedProjectsSection
      :projects="detail.projects"
    />

    <ServiceNextServiceSection
      :next-service="detail.nextService"
    />

    <ContactSection />
  </div>
</template>
