/**
 * DRAFT props contract for the Header component.
 *
 * This is the shape the CMS would need to supply. It is a starting point and
 * will change once the Figma designs are settled. See docs/SPEC.md.
 */

/**
 * One item in the navigation tree. The tree can nest to any depth: level 1
 * items are the top-level nav buttons, and their children fill the panel.
 */
export interface NavNode {
  title: string
  href: string
  children?: NavNode[]
}

export interface UtilityLink {
  title: string
  href: string
}

export interface HeaderProps {
  siteName: string
  logoHref: string
  /** Level 1 items. Each one's `children` become its panel contents. */
  sections: NavNode[]
  utilityLinks: UtilityLink[]
}
