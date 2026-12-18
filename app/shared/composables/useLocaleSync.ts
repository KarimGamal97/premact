import { computed } from 'vue'
import type { LocaleCode } from '@shared/types/common'

export function useLocaleSync() {
  const { locale, locales } = useI18n()
  const switchLocalePath = useSwitchLocalePath()

  const localeHead = useLocaleHead({
    dir: true,
    lang: true,
    seo: true,
  })

  useHead(() => ({
    htmlAttrs: {
      lang: localeHead.value.htmlAttrs?.lang ?? (locale.value === 'ar' ? 'ar-EG' : 'en-US'),
      dir: localeHead.value.htmlAttrs?.dir ?? (locale.value === 'ar' ? 'rtl' : 'ltr'),
    },
    link: localeHead.value.link ?? [],
    meta: localeHead.value.meta ?? [],
  }))

  const currentLocale = computed<LocaleCode>(() => (locale.value === 'ar' ? 'ar' : 'en'))
  const nextLocale = computed<LocaleCode>(() => (currentLocale.value === 'en' ? 'ar' : 'en'))
  const isRtl = computed(() => currentLocale.value === 'ar')

  const availableLocales = computed(() => locales.value)

  async function toggleLocale(): Promise<void> {
    const targetPath = switchLocalePath(nextLocale.value)
    if (targetPath) {
      await navigateTo(targetPath)
    }
  }

  return {
    currentLocale,
    nextLocale,
    isRtl,
    availableLocales,
    toggleLocale,
  }
}
