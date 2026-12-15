import type { TileIcon, TilesHeaderProps } from '../components/TilesHeader/types'
import type { NavNode } from '../types/navigation'
import { audience } from './ia/audience'
import { control } from './ia/control'
import { problemLed } from './ia/problem-led'
import { simpleHeaderBase } from './simpleHeader'

/** Placeholder icon choice from a tile's title. In production the CMS would supply an icon. */
const ICON_RULES: [RegExp, TileIcon][] = [
  [/outage|fault|emergenc|cyclone/i, 'bolt'],
  [/bill|pay|tariff|claim/i, 'bill'],
  [/solar|renewable|battery|electric vehicle/i, 'sun'],
  [/moving|connect|upgrade/i, 'plug'],
  [/rural|regional|map|planning/i, 'pin'],
  [/save|saving|energy|rebate/i, 'leaf'],
  [/communit|impact|stories|partner|reconcil/i, 'people'],
  [/business|enterprise|work with|careers/i, 'briefcase'],
  [/safety|standards|medical|life support|prepare/i, 'shield'],
  [/home/i, 'home'],
  [/help|support|faq|trouble/i, 'help'],
]
function iconFor(node: NavNode): TileIcon {
  return ICON_RULES.find(([pattern]) => pattern.test(node.title))?.[1] ?? 'doc'
}

type Base = Omit<TilesHeaderProps, 'tabs' | 'tabStyle' | 'iconFor'>
const { logo, menuLabel, login, search, outages }: Base = simpleHeaderBase

/** Audience-led IA: every level 1 item is a pill (audiences, then Our community and Outages & safety). */
export const tilesAudienceProps: TilesHeaderProps = {
  logo, menuLabel, login, search, outages, iconFor,
  tabs: audience,
  tabStyle: 'pills',
}

/** Problem-led IA: seven topics, too many for a row of pills, so they sit in a rail. */
export const tilesProblemLedProps: TilesHeaderProps = {
  logo, menuLabel, login, search, outages, iconFor,
  tabs: problemLed,
  tabStyle: 'rail',
}

/** Control IA: seven items, so a rail too. */
export const tilesControlProps: TilesHeaderProps = {
  logo, menuLabel, login, search, outages, iconFor,
  tabs: control,
  tabStyle: 'rail',
  tileColumns: 3,
  // Sized to the tallest topic (Contractors & installers, 11 tiles); re-measure when the IA changes.
  minHeight: '52.5rem',
}
