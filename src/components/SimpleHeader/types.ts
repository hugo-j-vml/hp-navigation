/**
 * DRAFT props contract for the "simple" header design: a slim bar with a
 * Menu button that opens a mega menu. See docs/SPEC.md.
 *
 * The same component renders any IA. `sections` is the IA tree (level 1
 * items, each with `children` to any depth).
 */
import type { NavNode, UtilityLink } from '../../types/navigation'

export interface SimpleHeaderProps {
  logo: { src: string; alt: string; href: string }
  /** Level 1 of the IA. The mega menu reveals deeper levels as visitors interact. */
  sections: NavNode[]
  /**
   * Columns visible on desktop (default 4). Fewer columns make each one wider,
   * which suits a shallow IA. Tablet and mobile always show 2 and 1.
   */
  desktopColumns?: number
  /** Label on the Menu button. */
  menuLabel: string
  login: UtilityLink
  search: UtilityLink
  /** Emergency fault line, always visible in the bar. `shortTitle` is used on tablet. */
  outages: UtilityLink & { shortTitle: string }
}
