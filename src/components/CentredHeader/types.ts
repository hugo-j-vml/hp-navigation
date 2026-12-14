/**
 * DRAFT props contract for the "centred" header design: a centred logo above
 * a row of level 1 items, with a full-width panel that opens on click. See
 * docs/SPEC.md.
 */
import type { NavNode, UtilityLink } from '../../types/navigation'

export interface FeaturedCard {
  image: { src: string; alt: string }
  title: string
  summary: string
  cta: { label: string; href: string }
}

export interface CentredHeaderProps {
  logo: { src: string; alt: string; href: string }
  /** Level 1 of the IA. Each item with children opens a panel. */
  items: NavNode[]
  /**
   * Where Search and Log in sit.
   * "with-items": in the row of items (suits a few items, e.g. audiences).
   * "with-logo": beside the centred logo, leaving the row of items its full
   * width (suits many items, e.g. seven topics).
   */
  utilities: 'with-items' | 'with-logo'
  search: UtilityLink
  login: UtilityLink
  /** Card shown beside the columns in every panel except the emergency one. */
  featured: FeaturedCard
  /**
   * Cards for particular items, keyed by the item's `href`, so the card
   * changes from menu to menu. Items not listed use `featured`.
   */
  featuredByHref?: Record<string, FeaturedCard>
  /**
   * Replaces the featured card in the panel of one item (the faults and
   * outages item), so the fault line is one click from the bar. It takes half
   * of the content width, with the item's links in the other half.
   */
  emergency: {
    /** `href` of the level 1 item whose panel shows this module. */
    forHref: string
    title: string
    text: string
    /** Shown large, for example "13 23 51". */
    phone: string
    phoneHref: string
    cta: UtilityLink
    /** Second block under a divider: heading, line of copy and a large number, like the first. */
    danger: { title: string; text: string; phone: string; phoneHref: string }
  }
  /**
   * Minimum panel height (any CSS length). Size it to the tallest panel in the
   * IA so the menu never changes height between items. Default 29.5rem.
   */
  minHeight?: string
}
