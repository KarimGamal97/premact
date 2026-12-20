<script setup lang="ts">
import { ContactSection } from '@shared/components'

const { t } = useI18n()

useSeoMeta({
  title: () => t('contactPage.meta.title'),
  description: () => t('contactPage.meta.description'),
})
</script>

<template>
  <ContactSection />
</template>
