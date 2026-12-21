<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  videos: string[]
  projectTitle: string
}

const props = defineProps<Props>()

function toYoutubeEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim())
    const host = parsed.hostname.replace(/^www\./, '')
    let videoId = ''

    if (host === 'youtu.be') {
      videoId = parsed.pathname.split('/').filter(Boolean)[0] ?? ''
    }
    else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v') ?? ''
      }
      else if (parsed.pathname.startsWith('/embed/') || parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/')[2] ?? ''
      }
    }

    if (!videoId || !/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) {
      return null
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`
  }
  catch {
    return null
  }
}

const embedUrls = computed<string[]>(() =>
  props.videos
    .map(toYoutubeEmbedUrl)
    .filter((url): url is string => Boolean(url)),
)
</script>

<template>
  <section
    v-if="embedUrls.length > 0"
    class="relative z-10 w-full py-6 lg:py-10"
  >
    <div class="flex w-full flex-col gap-6">
      <div
        v-for="(embedUrl, index) in embedUrls"
        :key="`${embedUrl}-${index}`"
        class="aspect-video w-full overflow-hidden bg-surface-elevated"
      >
        <iframe
          :src="embedUrl"
          :title="$t('workCase.video.iframeTitle', { project: projectTitle, index: index + 1 })"
          class="h-full w-full border-0"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        />
      </div>
    </div>
  </section>
</template>
