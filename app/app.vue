<script setup lang="ts">
import { useLocaleSync } from '@shared/composables/useLocaleSync'

const { t } = useI18n()
useLocaleSync()

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
