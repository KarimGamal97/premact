<script setup lang="ts">
import { ServicesView } from '@features/services'

const { t } = useI18n()

useSeoMeta({
  title: () => t('servicesPage.meta.title'),
  description: () => t('servicesPage.meta.description'),
})
</script>

<template>
  <ServicesView />
</template>
