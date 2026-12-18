<script setup lang="ts">
import { AboutView } from '@features/about'

const { t } = useI18n()

useSeoMeta({
  title: () => t('about.meta.title'),
  description: () => t('about.meta.description'),
})
</script>

<template>
  <AboutView />
</template>
