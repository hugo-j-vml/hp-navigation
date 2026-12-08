import type { TileIcon, TilesHeaderProps } from '../components/TilesHeader/types'
import type { NavNode } from '../types/navigation'
import { audience } from './ia/audience'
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

const AUDIENCE_TITLES = ['Home', 'Business', 'Contractors & installers']

type Base = Omit<TilesHeaderProps, 'tabs' | 'shared' | 'tabStyle' | 'iconFor'>
const { logo, menuLabel, login, search, outages }: Base = simpleHeaderBase

/** Audience-led IA: audiences are the pills; the other level 1 items are shared links. */
export const tilesAudienceProps: TilesHeaderProps = {
  logo, menuLabel, login, search, outages, iconFor,
  tabs: audience.filter((n) => AUDIENCE_TITLES.includes(n.title)),
  shared: audience.filter((n) => !AUDIENCE_TITLES.includes(n.title)),
  tabStyle: 'pills',
}

/** Problem-led IA: seven topics, too many for a row of pills, so they sit in a rail. */
export const tilesProblemLedProps: TilesHeaderProps = {
  logo, menuLabel, login, search, outages, iconFor,
  tabs: problemLed,
  tabStyle: 'rail',
}
