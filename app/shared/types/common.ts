export type LocaleCode = 'en' | 'ar'

export interface NavAnchorItem {
  key: 'about' | 'services' | 'work' | 'contact'
  labelKey: string
  to: string
  hash?: string
  hasDropdown?: boolean
}

export interface NavServiceLink {
  id: string
  labelKey: string
}

export type SocialPlatform = 'whatsapp' | 'instagram' | 'facebook' | 'tiktok'

export interface SocialLinkItem {
  platform: SocialPlatform
  labelKey: string
  href: string
}

export type ServiceIconKey =
  | 'users'
  | 'compass'
  | 'pen-tool'
  | 'clapperboard'
  | 'palette'
  | 'share'
  | 'chart-column'
  | 'globe'

export type ClientMarkKey =
  | 'hexa-labs'
  | 'vertex'
  | 'aurum'
  | 'lumen'
  | 'summit-group'
  | 'tidewater'
  | 'greenfield'
  | 'harbor-and-co'
  | 'meridian'
  | 'plume'
  | 'ember-foods'
  | 'loopline'
  | 'voltra'
  | 'bastion'
  | 'orbitry'
  | 'stackhouse'
