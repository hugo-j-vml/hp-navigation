import type { TileIcon } from './types'
import bill from '../../assets/tiles/bill.svg'
import business from '../../assets/tiles/business.svg'
import document from '../../assets/tiles/document.svg'
import energyEfficient from '../../assets/tiles/energy-efficient.svg'
import group from '../../assets/tiles/group.svg'
import help from '../../assets/tiles/help.svg'
import home from '../../assets/tiles/home.svg'
import mapPin from '../../assets/tiles/map-pin.svg'
import outage from '../../assets/tiles/outage.svg'
import plug from '../../assets/tiles/plug.svg'
import security from '../../assets/tiles/security.svg'
import solarPower from '../../assets/tiles/solar-power.svg'

/**
 * Every icon here is exported from the design system's `icons` component set
 * (32px variants), not drawn for the prototype. The comment is the design system name.
 */
const SOURCES: Record<TileIcon, string> = {
  bill, // bill
  home, // home
  pin: mapPin, // map pin outline
  map: mapPin, // map pin outline
  leaf: energyEfficient, // energy efficient
  sun: solarPower, // solar power
  help, // help
  bolt: outage, // outage
  people: group, // group
  briefcase: business, // business
  plug, // plug
  shield: security, // security
  doc: document, // document
}

export function TileIconSvg({ name, size = 32 }: { name: TileIcon; size?: number }) {
  return <img src={SOURCES[name]} width={size} height={size} alt="" aria-hidden="true" />
}
