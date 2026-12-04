/**
 * DRAFT props contract for the simple placeholder Header (used for the IA
 * variants that do not have a design yet). See docs/SPEC.md.
 */
import type { NavNode, UtilityLink } from '../../types/navigation'

export type { NavNode, UtilityLink }

export interface HeaderProps {
  siteName: string
  logoHref: string
  /** Level 1 items. Each one's `children` become its panel contents. */
  sections: NavNode[]
  utilityLinks: UtilityLink[]
}
