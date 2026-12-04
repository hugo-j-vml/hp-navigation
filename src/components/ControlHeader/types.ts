export interface ControlLink {
  title: string
  href: string
  /** URL of an SVG icon shown beside the link. */
  icon?: string
}

export interface ControlFeatured {
  title: string
  href: string
  summary: string
  image?: { src: string; alt: string }
}

/** One top-level menu item and the mega-panel that opens from it. */
export interface ControlSection {
  title: string
  href: string
  /** Links shown in two columns, in reading order (left, right, left, right). */
  links: ControlLink[]
  /** Shown as buttons under "Popular pages". The group is hidden when empty. */
  popular: ControlLink[]
  featured?: ControlFeatured
}

export interface ControlHeaderProps {
  logo: { src: string; alt: string; href: string }
  /** Contact us, Login, Search: small links above the menu. */
  utilityLinks: ControlLink[]
  sections: ControlSection[]
}
