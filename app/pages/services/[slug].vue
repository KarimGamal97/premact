<script setup lang="ts">
import { computed } from 'vue'
import {
  isServiceSlug,
  SERVICE_SLUG_TO_I18N_KEY,
  ServiceDetailView,
} from '@features/services'

const route = useRoute()
const { t } = useI18n()

const slug = computed(() => {
  const raw = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug
  if (!isServiceSlug(raw)) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Service not found',
      fatal: true,
    })
  }
  return raw
})

const i18nKey = computed(() => SERVICE_SLUG_TO_I18N_KEY[slug.value])

useSeoMeta({
  title: () => `${t(`services.items.${i18nKey.value}.title`)}${t('serviceDetail.metaTitleSuffix')}`,
  description: () => t(`serviceDetail.items.${i18nKey.value}.heroSubtitle`),
})
</script>

<template>
  <ServiceDetailView :slug="slug" />
</template>
