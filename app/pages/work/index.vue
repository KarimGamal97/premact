<script setup lang="ts">
import { WorkView } from '@features/work'

const { t } = useI18n()

useSeoMeta({
  title: () => t('workPage.meta.title'),
  description: () => t('workPage.meta.description'),
})
</script>

<template>
  <WorkView />
</template>
