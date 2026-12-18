import type { FunctionalComponent, SVGAttributes } from 'vue'
import type { ClientMarkKey, ServiceIconKey, SocialPlatform } from '@shared/types/common'

import LogoWordmarkIcon from './logo-wordmark.svg?component'
import BrandETickIcon from './brand-e-tick.svg?component'
import ShowreelMoveIcon from './showreel-move.svg?component'
import PlayButtonIcon from './play-button.svg?component'
import WhatsappIcon from './icon-whatsapp.svg?component'
import PhoneIcon from './icon-phone.svg?component'
import ArrowUpRightIcon from './icon-arrow-up-right.svg?component'
import ArrowRightIcon from './icon-arrow-right.svg?component'
import SendIcon from './icon-send.svg?component'
import UsersIcon from './icon-users.svg?component'
import CompassIcon from './icon-compass.svg?component'
import PenToolIcon from './icon-pen-tool.svg?component'
import ClapperboardIcon from './icon-clapperboard.svg?component'
import PaletteIcon from './icon-palette.svg?component'
import ShareIcon from './icon-share.svg?component'
import ChartColumnIcon from './icon-chart-column.svg?component'
import GlobeIcon from './icon-globe.svg?component'
import InstagramIcon from './icon-instagram.svg?component'
import FacebookIcon from './icon-facebook.svg?component'
import TiktokIcon from './icon-tiktok.svg?component'
import StripeBarIcon from './stripe-bar.svg?component'
import ChevronDownIcon from './icon-chevron-down.svg?component'
import MenuIcon from './icon-menu.svg?component'

import HexaLabsMark from './clients/hexa-labs.svg?component'
import VertexMark from './clients/vertex.svg?component'
import AurumMark from './clients/aurum.svg?component'
import LumenMark from './clients/lumen.svg?component'
import SummitGroupMark from './clients/summit-group.svg?component'
import TidewaterMark from './clients/tidewater.svg?component'
import GreenfieldMark from './clients/greenfield.svg?component'
import HarborAndCoMark from './clients/harbor-and-co.svg?component'
import MeridianMark from './clients/meridian.svg?component'
import PlumeMark from './clients/plume.svg?component'
import EmberFoodsMark from './clients/ember-foods.svg?component'
import LooplineMark from './clients/loopline.svg?component'
import VoltraMark from './clients/voltra.svg?component'
import BastionMark from './clients/bastion.svg?component'
import OrbitryMark from './clients/orbitry.svg?component'
import StackhouseMark from './clients/stackhouse.svg?component'

export type SvgIconComponent = FunctionalComponent<SVGAttributes>

export {
  LogoWordmarkIcon,
  BrandETickIcon,
  ShowreelMoveIcon,
  PlayButtonIcon,
  WhatsappIcon,
  PhoneIcon,
  ArrowUpRightIcon,
  ArrowRightIcon,
  SendIcon,
  UsersIcon,
  CompassIcon,
  PenToolIcon,
  ClapperboardIcon,
  PaletteIcon,
  ShareIcon,
  ChartColumnIcon,
  GlobeIcon,
  InstagramIcon,
  FacebookIcon,
  TiktokIcon,
  StripeBarIcon,
  ChevronDownIcon,
  MenuIcon,
  HexaLabsMark,
  VertexMark,
  AurumMark,
  LumenMark,
  SummitGroupMark,
  TidewaterMark,
  GreenfieldMark,
  HarborAndCoMark,
  MeridianMark,
  PlumeMark,
  EmberFoodsMark,
  LooplineMark,
  VoltraMark,
  BastionMark,
  OrbitryMark,
  StackhouseMark,
}

export const SERVICE_ICON_MAP: Record<ServiceIconKey, SvgIconComponent> = {
  users: UsersIcon,
  compass: CompassIcon,
  'pen-tool': PenToolIcon,
  clapperboard: ClapperboardIcon,
  palette: PaletteIcon,
  share: ShareIcon,
  'chart-column': ChartColumnIcon,
  globe: GlobeIcon,
}

export const SOCIAL_ICON_MAP: Record<SocialPlatform, SvgIconComponent> = {
  whatsapp: WhatsappIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  tiktok: TiktokIcon,
}

export const CLIENT_MARK_MAP: Record<ClientMarkKey, SvgIconComponent> = {
  'hexa-labs': HexaLabsMark,
  vertex: VertexMark,
  aurum: AurumMark,
  lumen: LumenMark,
  'summit-group': SummitGroupMark,
  tidewater: TidewaterMark,
  greenfield: GreenfieldMark,
  'harbor-and-co': HarborAndCoMark,
  meridian: MeridianMark,
  plume: PlumeMark,
  'ember-foods': EmberFoodsMark,
  loopline: LooplineMark,
  voltra: VoltraMark,
  bastion: BastionMark,
  orbitry: OrbitryMark,
  stackhouse: StackhouseMark,
}
