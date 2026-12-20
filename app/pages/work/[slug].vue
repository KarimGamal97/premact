<script setup lang="ts">
import { computed } from 'vue'
import { isWorkSlug, WORK_SLUG_TO_I18N_KEY, WorkCaseDetailView } from '@features/work'
import type { WorkSlug } from '@features/work'

const route = useRoute()
const { t } = useI18n()

const rawSlug = Array.isArray(route.params.slug)
  ? route.params.slug[0]
  : route.params.slug

if (!isWorkSlug(rawSlug)) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found',
    fatal: true,
  })
}

const slug = computed<WorkSlug>(() => {
  const param = Array.isArray(route.params.slug)
    ? route.params.slug[0]
    : route.params.slug
  return isWorkSlug(param) ? param : rawSlug
})

const projectI18nKey = computed(() => WORK_SLUG_TO_I18N_KEY[slug.value])

useSeoMeta({
  title: () => `${t(`workPage.items.${projectI18nKey.value}.title`)} — PREMACT`,
  description: () => t(`workPage.items.${projectI18nKey.value}.description`),
})
</script>

<template>
  <WorkCaseDetailView :slug="slug" />
</template>
