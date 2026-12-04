import { useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { DESKTOP_QUERY, TABLET_QUERY } from './breakpoints'
import { CompactHeader } from './CompactHeader'
import { DesktopHeader } from './DesktopHeader'
import type { AudienceHeaderProps } from './types'

/**
 * Audience-led header. Picks the layout for the current screen width and keeps
 * the selected audience, so resizing between layouts does not lose it.
 *
 * - desktop (1024px and up): audience switcher, menu row and mega-panel
 * - tablet (768 to 1023px) and mobile (under 768px): "compact" menu that opens
 *   under a slim bar and drills into each menu item
 */
export function AudienceHeader({
  defaultAudienceHref,
  ...props
}: AudienceHeaderProps) {
  const [audienceHref, setAudienceHref] = useState(defaultAudienceHref ?? props.audiences[0]?.href)
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const isTablet = useMediaQuery(TABLET_QUERY)

  const audience = props.audiences.find((a) => a.href === audienceHref) ?? props.audiences[0]
  const layoutProps = { ...props, audience, onAudienceChange: setAudienceHref }

  if (isDesktop) return <DesktopHeader {...layoutProps} />
  return <CompactHeader {...layoutProps} layout={isTablet ? 'tablet' : 'mobile'} />
}
