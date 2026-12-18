import tailwindcss from '@tailwindcss/vite'
import svgLoader from 'vite-svg-loader'

function resolveFromRoot(relativePath: string): string {
  return decodeURIComponent(new URL(relativePath, import.meta.url).pathname).replace(
    /^\/([A-Za-z]:\/)/,
    '$1',
  )
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@nuxt/fonts',
    '@nuxt/image',
    '@vueuse/nuxt',
  ],

  css: ['~/assets/css/main.css'],

  alias: {
    '@core': resolveFromRoot('./app/core'),
    '@shared': resolveFromRoot('./app/shared'),
    '@features': resolveFromRoot('./app/features'),
    '@assets': resolveFromRoot('./app/assets'),
  },

  vite: {
    plugins: [
      tailwindcss(),
      svgLoader({
        svgo: false,
        defaultImport: 'url',
      }),
    ],
  },

  fonts: {
    families: [
      { name: 'Jost', provider: 'google', weights: [300, 400, 500, 600] },
      { name: 'Inter', provider: 'google', weights: [400, 500] },
      { name: 'Cairo', provider: 'google', weights: [300, 400, 500, 600] },
    ],
  },

  i18n: {
    restructureDir: 'app/shared/i18n',
    langDir: 'locales',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      {
        code: 'en',
        language: 'en-US',
        dir: 'ltr',
        name: 'EN',
        file: 'en.json',
      },
      {
        code: 'ar',
        language: 'ar-EG',
        dir: 'rtl',
        name: 'AR',
        file: 'ar.json',
      },
    ],
  },

  app: {
    head: {
      title: 'PREMACT',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#1D1E22' },
      ],
    },
  },
})
