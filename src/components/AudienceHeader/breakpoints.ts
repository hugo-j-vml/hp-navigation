/**
 * Layout breakpoints (an assumption: the Figma frames are 1420, 768 and 390
 * wide, so the cut-offs are placed at the tablet width and a common desktop
 * width). Keep in step with the media queries in CompactHeader.css.
 */
export const BREAKPOINTS = {
  /** From this width up, the tablet layout is used. */
  tablet: 768,
  /** From this width up, the desktop layout is used. */
  desktop: 1024,
} as const

export const DESKTOP_QUERY = `(min-width: ${BREAKPOINTS.desktop}px)`
export const TABLET_QUERY = `(min-width: ${BREAKPOINTS.tablet}px)`
