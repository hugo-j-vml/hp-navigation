/**
 * Shared navigation data types, used by every header design.
 */

/**
 * One item in the navigation tree. The tree can nest to any depth.
 */
export interface NavNode {
  title: string
  href: string
  /** Optional one-line summary, shown in panels whose design has room for it. */
  description?: string
  children?: NavNode[]
}

export interface UtilityLink {
  title: string
  href: string
}
