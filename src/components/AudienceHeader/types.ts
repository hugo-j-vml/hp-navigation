/**
 * DRAFT props contract for the audience-led header design.
 *
 * This is the shape the CMS would need to supply. Comments say where each
 * piece of data is expected to come from. See docs/SPEC.md.
 */
import type { NavNode, UtilityLink } from '../../types/navigation'

export interface Logo {
  src: string
  alt: string
  href: string
}

export interface FeaturedCard {
  image: { src: string; alt: string }
  title: string
  summary: string
  cta: { label: string; href: string }
}

/** The "Select your region: Esperance" line (tablet and mobile menus). */
export interface Region {
  /** Fixed text before the value, for example "Select your region: ". */
  prompt: string
  /** The visitor's current region. */
  value: string
  href: string
}

export interface AudienceHeaderProps {
  logo: Logo

  /**
   * The audience switcher. Each audience's `children` are the main menu items
   * shown while that audience is selected, and each menu item's `children`
   * fill its panel (desktop) or its drill-in list (tablet and mobile).
   */
  audiences: NavNode[]

  /**
   * Menu items shown after the audience's own items, whichever audience is
   * selected (for example "Outages & safety"). Their `children` fill the panel.
   */
  sharedSections: NavNode[]

  /**
   * Which audience starts selected. In production this follows the section of
   * the site the visitor is in; the prototype also lets visitors switch it.
   */
  defaultAudienceHref?: string

  login: UtilityLink
  support: UtilityLink
  search: UtilityLink

  /** Desktop only: promo card shown beside every panel. Omit to hide it. */
  featured?: FeaturedCard

  /** Tablet and mobile only: the region line at the foot of the menu. */
  region?: Region
}

/** What each layout (desktop, compact) receives from the AudienceHeader wrapper. */
export interface LayoutProps extends Omit<AudienceHeaderProps, 'defaultAudienceHref'> {
  /** The currently selected audience. */
  audience: NavNode | undefined
  onAudienceChange: (href: string) => void
}
