import type { NavAnchorItem, NavServiceLink, SocialLinkItem } from '@shared/types/common'

export const SITE_CONFIG = {
  brandName: 'PREMACT',
  email: 'hello@premact.example',
  whatsappUrl: 'https://wa.me/201000000000',
  phoneHref: 'tel:+201000000000',
} as const

export const SITE_NAV_ITEMS: readonly NavAnchorItem[] = [
  { key: 'about', labelKey: 'nav.about', to: '/about' },
  { key: 'services', labelKey: 'nav.services', to: '/services', hasDropdown: true },
  { key: 'work', labelKey: 'nav.work', to: '/work' },
  { key: 'contact', labelKey: 'nav.contact', to: '', hash: '#contact' },
] as const

export const SITE_SERVICE_LINKS: readonly NavServiceLink[] = [
  { id: 'consumer-insights', labelKey: 'services.items.consumerInsights.title' },
  { id: 'brand-strategy', labelKey: 'services.items.brandStrategy.title' },
  { id: 'brand-identity', labelKey: 'services.items.brandIdentity.title' },
  { id: 'production', labelKey: 'services.items.production.title' },
  { id: 'studio', labelKey: 'services.items.studio.title' },
  { id: 'social', labelKey: 'services.items.social.title' },
  { id: 'performance', labelKey: 'services.items.performance.title' },
  { id: 'digital-solutions', labelKey: 'services.items.digitalSolutions.title' },
] as const

export const SITE_SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { platform: 'whatsapp', labelKey: 'footer.socialLabels.whatsapp', href: 'https://wa.me/201000000000' },
  { platform: 'instagram', labelKey: 'footer.socialLabels.instagram', href: 'https://instagram.com' },
  { platform: 'facebook', labelKey: 'footer.socialLabels.facebook', href: 'https://facebook.com' },
  { platform: 'tiktok', labelKey: 'footer.socialLabels.tiktok', href: 'https://tiktok.com' },
] as const
