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

export interface AudienceHeaderProps {
  logo: Logo

  /**
   * The audience switcher (top row). Each audience's `children` are the main
   * menu items shown while that audience is selected, and each menu item's
   * `children` fill its panel.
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

  /** Promo card shown beside every panel. Omit to hide it. */
  featured?: FeaturedCard
}
