<script setup lang="ts">
import { SiteFooter, SiteNavbar } from '@shared/components'
</script>

<template>
  <div class="min-h-screen bg-surface text-ink">
    <SiteNavbar />
    <main>
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
