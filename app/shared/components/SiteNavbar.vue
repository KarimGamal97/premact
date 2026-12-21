<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { onClickOutside, useWindowScroll } from '@vueuse/core'
import { SITE_CONFIG, SITE_NAV_ITEMS, SITE_SERVICE_LINKS } from '@core/config/site'
import { useLocaleSync } from '@shared/composables/useLocaleSync'
import { ArrowRightIcon, LogoWordmarkIcon, MenuIcon, PhoneIcon, WhatsappIcon } from '@shared/icons'
import type { NavAnchorItem } from '@shared/types/common'
import { UButton } from '@shared/ui'

const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 24)
const mobileMenuOpen = ref(false)
const mobileServicesOpen = ref(false)
const servicesDropdownOpen = ref(false)
const servicesMenuRef = ref<HTMLElement | null>(null)

const route = useRoute()
const localePath = useLocalePath()
const { toggleLocale } = useLocaleSync()

onClickOutside(servicesMenuRef, () => {
  servicesDropdownOpen.value = false
})

function handleEscape(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    servicesDropdownOpen.value = false
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleEscape)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleEscape)
})

function resolveNavTarget(item: NavAnchorItem): string {
  const basePath = localePath(item.to || '/contact')
  return item.hash ? `${basePath}${item.hash}` : basePath
}

function resolveServiceTarget(serviceId: string): string {
  return localePath(`/services/${serviceId}`)
}

function isServiceActive(serviceId: string): boolean {
  return route.path === resolveServiceTarget(serviceId)
}

function isNavItemActive(item: NavAnchorItem): boolean {
  if (item.key === 'about') {
    return route.path === localePath('/about')
  }
  if (item.key === 'services') {
    const servicesBase = localePath('/services')
    return (
      route.path === servicesBase
      || route.path.startsWith(`${servicesBase}/`)
      || servicesDropdownOpen.value
    )
  }
  if (item.key === 'work') {
    const workBase = localePath('/work')
    return route.path === workBase || route.path.startsWith(`${workBase}/`)
  }
  if (item.key === 'contact') {
    return route.path === localePath('/contact')
  }
  return Boolean(item.hash && route.hash === item.hash)
}

function closeAllMenus(): void {
  servicesDropdownOpen.value = false
  mobileMenuOpen.value = false
  mobileServicesOpen.value = false
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-all duration-300"
    :class="
      isScrolled
        ? 'h-[72px] border-b border-ink/20 bg-surface/90 backdrop-blur-md'
        : 'h-[76px] bg-surface lg:h-[100px] lg:bg-transparent'
    "
  >
    <div class="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-5 lg:gap-6 lg:px-10 xl:px-16">
      <NuxtLink
        :to="localePath('/')"
        :aria-label="$t('nav.homeAria')"
        class="shrink-0 text-ink transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        @click="closeAllMenus"
      >
        <LogoWordmarkIcon class="h-[19px] w-[132px] sm:h-[23px] sm:w-[160px] lg:h-[26px] lg:w-[180px]" />
      </NuxtLink>

      <nav class="hidden items-center gap-6 lg:flex xl:gap-10" aria-label="Primary">
        <template v-for="item in SITE_NAV_ITEMS" :key="item.key">
          <div
            v-if="item.hasDropdown"
            ref="servicesMenuRef"
            class="relative"
            @mouseenter="servicesDropdownOpen = true"
            @mouseleave="servicesDropdownOpen = false"
          >
            <NuxtLink
              :to="localePath('/services')"
              :aria-expanded="servicesDropdownOpen"
              :aria-label="$t('nav.servicesMenuAria')"
              class="group flex flex-col gap-1.5 font-display text-sm font-medium uppercase leading-[1.3] tracking-[0.12em] tracking-label transition-colors duration-200 hover:text-primary"
              :class="isNavItemActive(item) ? 'text-primary' : 'text-ink'"
              @click="closeAllMenus"
            >
              <span>{{ $t(item.labelKey) }}</span>
              <span
                class="h-px bg-primary transition-all duration-300"
                :class="isNavItemActive(item) ? 'w-full' : 'w-0 group-hover:w-full'"
              />
            </NuxtLink>

            <Transition
              enter-active-class="transition duration-200 ease-out"
              enter-from-class="opacity-0 translate-y-1.5"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-150 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 translate-y-1.5"
            >
              <div
                v-if="servicesDropdownOpen"
                class="absolute start-0 top-full z-50 pt-4"
              >
                <div class="chamfer-dropdown w-[296px] bg-ink p-px shadow-2xl backdrop-blur-md">
                  <div class="chamfer-dropdown-inner bg-surface-elevated/95 px-7 pb-10 pt-6">
                    <p class="mb-2.5 font-display text-xs font-medium uppercase leading-none tracking-[0.12em] tracking-label text-primary">
                      {{ $t('nav.services') }}
                    </p>

                    <ul class="flex flex-col">
                      <li v-for="service in SITE_SERVICE_LINKS" :key="service.id">
                        <NuxtLink
                          :to="resolveServiceTarget(service.id)"
                          class="group/item flex h-10 items-center gap-2.5 py-2 font-display text-lg transition-colors duration-150 focus-visible:text-primary focus-visible:outline-none"
                          :class="
                            isServiceActive(service.id)
                              ? 'font-medium text-primary'
                              : 'font-normal text-ink hover:font-medium hover:text-primary'
                          "
                          @click="closeAllMenus"
                        >
                          <span>{{ $t(service.labelKey) }}</span>
                          <ArrowRightIcon
                            class="size-[18px] shrink-0 text-primary transition-all duration-150 rtl:-scale-x-100"
                            :class="
                              isServiceActive(service.id)
                                ? 'translate-x-0 opacity-100'
                                : '-translate-x-1 opacity-0 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100 rtl:translate-x-1 rtl:group-hover/item:translate-x-0 rtl:group-focus-visible/item:translate-x-0'
                            "
                            aria-hidden="true"
                          />
                        </NuxtLink>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Transition>
          </div>

          <NuxtLink
            v-else
            :to="resolveNavTarget(item)"
            class="group flex flex-col gap-1.5 font-display text-sm font-medium uppercase leading-[1.3] tracking-[0.12em] tracking-label transition-colors duration-200 hover:text-primary"
            :class="isNavItemActive(item) ? 'text-primary' : 'text-ink'"
            @click="closeAllMenus"
          >
            <span>{{ $t(item.labelKey) }}</span>
            <span
              class="h-px bg-primary transition-all duration-300"
              :class="isNavItemActive(item) ? 'w-full' : 'w-0 group-hover:w-full'"
            />
          </NuxtLink>
        </template>
      </nav>

      <div class="hidden items-center gap-2.5 lg:flex xl:gap-3">
        <UButton
          variant="ghost"
          size="sm"
          :aria-label="$t('nav.switchLanguageAria')"
          @click="toggleLocale"
        >
          {{ $t('nav.switchLanguage') }}
        </UButton>

        <UButton
          variant="primary"
          size="sm"
          class="whitespace-nowrap"
          :href="SITE_CONFIG.whatsappUrl"
          target="_blank"
        >
          <span>{{ $t('nav.whatsappCta') }}</span>
          <WhatsappIcon class="size-4 shrink-0" aria-hidden="true" />
        </UButton>

        <UButton
          variant="secondary"
          size="sm"
          class="whitespace-nowrap"
          :to="localePath('/contact')"
          @click="closeAllMenus"
        >
          <span>{{ $t('nav.requestCallCta') }}</span>
          <PhoneIcon class="size-4 shrink-0 text-primary" aria-hidden="true" />
        </UButton>
      </div>

      <div class="flex items-center gap-2 lg:hidden">
        <UButton
          variant="ghost"
          size="sm"
          :aria-label="$t('nav.switchLanguageAria')"
          @click="toggleLocale"
        >
          {{ $t('nav.switchLanguage') }}
        </UButton>

        <UButton
          variant="unstyled"
          class="flex size-11 items-center justify-center text-ink hover:text-primary"
          :aria-label="mobileMenuOpen ? $t('nav.closeMenu') : $t('nav.openMenu')"
          :aria-expanded="mobileMenuOpen"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span v-if="mobileMenuOpen" class="text-xl leading-none">✕</span>
          <MenuIcon v-else class="size-7" aria-hidden="true" />
        </UButton>
      </div>
    </div>

    <div
      v-if="mobileMenuOpen"
      class="max-h-[calc(100vh-72px)] overflow-y-auto border-b border-border bg-surface/95 px-5 pb-8 pt-4 backdrop-blur-md lg:hidden"
    >
      <nav class="flex flex-col gap-4">
        <template v-for="item in SITE_NAV_ITEMS" :key="item.key">
          <div v-if="item.hasDropdown" class="border-b border-border/50 pb-3">
            <UButton
              variant="unstyled"
              class="flex w-full items-center justify-between font-display text-base font-medium uppercase tracking-[0.12em] tracking-label text-ink hover:text-primary"
              :aria-expanded="mobileServicesOpen"
              @click="mobileServicesOpen = !mobileServicesOpen"
            >
              <span>{{ $t(item.labelKey) }}</span>
              <span class="text-primary">{{ mobileServicesOpen ? '−' : '+' }}</span>
            </UButton>

            <ul v-if="mobileServicesOpen" class="mt-3 flex flex-col gap-2.5 ps-3">
              <li v-for="service in SITE_SERVICE_LINKS" :key="service.id">
                <NuxtLink
                  :to="resolveServiceTarget(service.id)"
                  class="block font-display text-sm text-muted transition-colors hover:text-primary"
                  @click="closeAllMenus"
                >
                  {{ $t(service.labelKey) }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <NuxtLink
            v-else
            :to="resolveNavTarget(item)"
            class="border-b border-border/50 pb-3 font-display text-base font-medium uppercase tracking-[0.12em] tracking-label transition-colors hover:text-primary"
            :class="isNavItemActive(item) ? 'text-primary' : 'text-ink'"
            @click="closeAllMenus"
          >
            {{ $t(item.labelKey) }}
          </NuxtLink>
        </template>

        <div class="flex flex-col gap-2.5 sm:flex-row">
          <UButton
            variant="primary"
            block
            :href="SITE_CONFIG.whatsappUrl"
            target="_blank"
            @click="closeAllMenus"
          >
            <span>{{ $t('nav.whatsappCta') }}</span>
            <WhatsappIcon class="size-[18px] shrink-0" aria-hidden="true" />
          </UButton>

          <UButton
            variant="secondary"
            block
            :to="localePath('/contact')"
            @click="closeAllMenus"
          >
            <span>{{ $t('nav.requestCallCta') }}</span>
            <PhoneIcon class="size-[18px] shrink-0 text-primary" aria-hidden="true" />
          </UButton>
        </div>
      </nav>
    </div>
  </header>
</template>
