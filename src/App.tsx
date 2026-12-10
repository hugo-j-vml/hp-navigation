import { useState } from 'react'
import type { MouseEvent } from 'react'
import { AudienceHeader } from './components/AudienceHeader/AudienceHeader'
import { DESKTOP_QUERY } from './components/AudienceHeader/breakpoints'
import { ControlHeader } from './components/ControlHeader/ControlHeader'
import { Header } from './components/Header/Header'
import { TilesHeader } from './components/TilesHeader/TilesHeader'
import { SimpleHeader } from './components/SimpleHeader/SimpleHeader'
import { ReferencePage } from './components/ReferencePage/ReferencePage'
import { useMediaQuery } from './hooks/useMediaQuery'
import { baseProps } from './fixtures/base'
import { audienceHeaderProps } from './fixtures/audienceHeader'
import { controlHeaderProps } from './fixtures/controlHeader'
import { tilesAudienceProps, tilesProblemLedProps } from './fixtures/tilesHeader'
import { simpleHeaderBase } from './fixtures/simpleHeader'
import { iaVariants } from './fixtures/ia'

const DEFAULT_VARIANT = 'control'

/**
 * Variants that use the "simple" design (slim bar and mega menu) with one of
 * the IAs. The key goes in ?ia=; `ia` names the IA tree it shows.
 */
const simpleVariants: Record<string, { label: string; ia: string }> = {
  'audience-simple': { label: 'Audience-led, simple design', ia: 'audience' },
  'problem-led-simple': { label: 'Problem-led, simple design', ia: 'problem-led' },
}

/** Variants that use the "tiles" design (simple bar, tile grid menu). */
const tilesVariants: Record<string, { label: string; props: typeof tilesAudienceProps }> = {
  'audience-tiles': { label: 'Audience-led, tiles design', props: tilesAudienceProps },
  'problem-led-tiles': { label: 'Problem-led, tiles design', props: tilesProblemLedProps },
}

const variantLabels: Record<string, string> = {
  ...Object.fromEntries(Object.entries(iaVariants).map(([key, v]) => [key, v.label])),
  ...Object.fromEntries(Object.entries(simpleVariants).map(([key, v]) => [key, v.label])),
  ...Object.fromEntries(Object.entries(tilesVariants).map(([key, v]) => [key, v.label])),
}

/** Reads ?ia=audience etc. so a specific variant can be shared as a link. */
function initialVariant(): string {
  const requested = new URLSearchParams(window.location.search).get('ia')
  return requested && requested in variantLabels ? requested : DEFAULT_VARIANT
}

export default function App() {
  const [variant, setVariant] = useState(initialVariant)
  const isDesktop = useMediaQuery(DESKTOP_QUERY)

  function choose(next: string) {
    setVariant(next)
    const url = new URL(window.location.href)
    url.searchParams.set('ia', next)
    window.history.replaceState(null, '', url)
  }

  // Demo only: the prototype's page URLs don't exist, so don't navigate to a 404.
  function showLinkTarget(event: MouseEvent) {
    const link = (event.target as HTMLElement).closest('a')
    const href = link?.getAttribute('href')
    if (!link || !href || href.startsWith('?')) return
    event.preventDefault()
  }

  return (
    <>
      {/* Demo controls only: not part of the header components. */}
      <div className="demo-bar">
        <p className="demo-bar__title">Horizon Power navigation prototypes</p>
        <label>
          Variant
          <select value={variant} onChange={(e) => choose(e.target.value)}>
            {Object.entries(variantLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* The design follows the IA: the audience-led and control IAs have their own designs. */}
      <div onClickCapture={showLinkTarget}>
        {variant in tilesVariants ? (
          <TilesHeader {...tilesVariants[variant].props} />
        ) : variant in simpleVariants ? (
          <SimpleHeader
            {...simpleHeaderBase}
            sections={iaVariants[simpleVariants[variant].ia].sections}
          />
        ) : variant === 'audience' ? (
          <AudienceHeader {...audienceHeaderProps} />
        ) : variant === 'control' && isDesktop ? (
          // Only the desktop design of the control is available so far.
          <ControlHeader {...controlHeaderProps} />
        ) : (
          <Header {...baseProps} sections={iaVariants[variant].sections} />
        )}
      </div>

      <ReferencePage />
    </>
  )
}
