/**
 * DRAFT props contract for the "tiles" header design: the simple bar, with a
 * mega menu that shows the next level as a grid of tiles. See docs/SPEC.md.
 */
import type { NavNode } from '../../types/navigation'
import type { SimpleHeaderProps } from '../SimpleHeader/types'

export type TileIcon =
  | 'bill' | 'home' | 'pin' | 'leaf' | 'sun' | 'help' | 'bolt'
  | 'people' | 'briefcase' | 'plug' | 'shield' | 'map' | 'doc'

export interface TilesHeaderProps extends Omit<SimpleHeaderProps, 'sections'> {
  /**
   * The switcher at the top of the menu (for the audience-led IA, every
   * level 1 item). Each one's `children` become the tiles.
   */
  tabs: NavNode[]
  /**
   * How the switcher looks. "pills" is a row, suited to a few short labels.
   * "rail" is a vertical list beside the tiles, suited to many.
   */
  tabStyle: 'pills' | 'rail'
  /** Tiles per row beside the rail (default 2). A broad IA with many tiles per topic suits 3. */
  tileColumns?: 2 | 3
  /** Picks a tile's icon. In production the CMS would supply it. */
  iconFor: (node: NavNode) => TileIcon
}
