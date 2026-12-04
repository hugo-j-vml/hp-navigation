/**
 * DRAFT props contract for the Header component.
 *
 * This is the shape the CMS would need to supply. It is a starting point and
 * will change once the new IA and Figma designs are settled. See docs/SPEC.md.
 */

export interface NavLink {
  title: string
  href: string
  /** Optional short description shown under the title in a panel. */
  description?: string
  /** Second-level links nested under this link. */
  children?: NavLink[]
}

export interface NavSection {
  title: string
  href: string
  /** Links shown inside this section's mega-menu panel. */
  links: NavLink[]
}

export interface UtilityLink {
  title: string
  href: string
}

export interface HeaderProps {
  siteName: string
  logoHref: string
  sections: NavSection[]
  utilityLinks: UtilityLink[]
}
