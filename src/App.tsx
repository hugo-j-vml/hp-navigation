import { useState } from 'react'
import type { MouseEvent } from 'react'
import { AudienceHeader } from './components/AudienceHeader/AudienceHeader'
import { DESKTOP_QUERY } from './components/AudienceHeader/breakpoints'
import { ControlHeader } from './components/ControlHeader/ControlHeader'
import { DemoSwitcher } from './components/DemoSwitcher/DemoSwitcher'
import { Header } from './components/Header/Header'
import { TilesHeader } from './components/TilesHeader/TilesHeader'
import { CentredHeader } from './components/CentredHeader/CentredHeader'
import { SimpleHeader } from './components/SimpleHeader/SimpleHeader'
import { ReferencePage } from './components/ReferencePage/ReferencePage'
import { useMediaQuery } from './hooks/useMediaQuery'
import { baseProps } from './fixtures/base'
import { audienceHeaderProps } from './fixtures/audienceHeader'
import { controlHeaderProps } from './fixtures/controlHeader'
import { tilesAudienceProps, tilesProblemLedProps } from './fixtures/tilesHeader'
import { audienceFeatured, centredHeaderBase, problemLedFeatured } from './fixtures/centredHeader'
import { simpleHeaderBase } from './fixtures/simpleHeader'
import { iaVariants } from './fixtures/ia'

const DEFAULT_VARIANT = 'control'

/**
 * Variants that use the "simple" design (slim bar and mega menu) with one of
 * the IAs. The key goes in ?ia=; `ia` names the IA tree it shows.
 */
const simpleVariants: Record<string, { label: string; ia: string; desktopColumns?: number; minHeight: string }> = {
  'audience-simple': { label: 'Audience-led, simple design', ia: 'audience', minHeight: '34rem' },
  // Shallow IA (3 levels): 3 wider columns, so labels do not wrap.
  'problem-led-simple': { label: 'Problem-led, simple design', ia: 'problem-led', desktopColumns: 3, minHeight: '29.5rem' },
}

/** Variants that use the "centred" design (desktop only so far). */
const centredVariants: Record<string, { label: string; ia: string; utilities: 'with-items' | 'with-logo'; minHeight: string }> = {
  'audience-centred': { label: 'Audience-led, centred design', ia: 'audience', utilities: 'with-items', minHeight: '33.5rem' },
  'problem-led-centred': { label: 'Problem-led, centred design', ia: 'problem-led', utilities: 'with-logo', minHeight: '32.5rem' },
}

/** Variants that use the "tiles" design (simple bar, tile grid menu). */
const tilesVariants: Record<string, { label: string; props: typeof tilesAudienceProps }> = {
  'audience-tiles': { label: 'Audience-led, tiles design', props: tilesAudienceProps },
  'problem-led-tiles': { label: 'Problem-led, tiles design', props: tilesProblemLedProps },
}

/** The two dropdowns in the chooser. A variant key is the IA plus the layout. */
const layouts = [
  { value: 'control', label: 'Control (current site)' },
  { value: 'simple', label: 'Simple' },
  { value: 'centred', label: 'Centred' },
  { value: 'tiles', label: 'Tiles' },
  { value: 'legacy', label: 'Legacy design' },
]
const iaTypes = [
  { value: 'audience', label: 'Audience-led' },
  { value: 'problem-led', label: 'Problem-led' },
]

/** Variant key (also the ?ia= value) for a layout and IA. The legacy designs use the bare IA name. */
function variantKey(layout: string, ia: string): string {
  if (layout === 'control') return 'control'
  return layout === 'legacy' ? ia : `${ia}-${layout}`
}

/** The layout and IA a variant key stands for. */
function splitKey(key: string): { layout: string; ia: string } {
  if (key === 'control') return { layout: 'control', ia: 'audience' }
  for (const layout of ['simple', 'centred', 'tiles']) {
    if (key.endsWith(`-${layout}`)) return { layout, ia: key.slice(0, -layout.length - 1) }
  }
  return { layout: 'legacy', ia: key }
}

const validKeys = new Set(layouts.flatMap((l) => iaTypes.map((i) => variantKey(l.value, i.value))))

/** Reads ?ia=audience etc. so a specific variant can be shared as a link. */
function initialVariant(): string {
  const requested = new URLSearchParams(window.location.search).get('ia')
  return requested && validKeys.has(requested) ? requested : DEFAULT_VARIANT
}

export default function App() {
  const [variant, setVariant] = useState(initialVariant)
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const { layout, ia } = splitKey(variant)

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
      <DemoSwitcher
        title="Horizon Power navigation prototypes"
        fields={[
          {
            label: 'Layout',
            options: layouts,
            value: layout,
            onChange: (next) => choose(variantKey(next, ia)),
          },
          {
            label: 'IA type',
            options: layout === 'control' ? [{ value: 'control', label: 'Current site IA' }] : iaTypes,
            value: layout === 'control' ? 'control' : ia,
            onChange: (next) => choose(variantKey(layout, next)),
            disabled: layout === 'control',
          },
        ]}
      />

      {/* The design follows the IA: the audience-led and control IAs have their own designs. */}
      <div onClickCapture={showLinkTarget} onSubmitCapture={(event) => event.preventDefault()}>
        {variant in centredVariants && isDesktop ? (
          <CentredHeader
            {...centredHeaderBase}
            items={iaVariants[centredVariants[variant].ia].sections}
            utilities={centredVariants[variant].utilities}
            featuredByHref={centredVariants[variant].ia === 'audience' ? audienceFeatured : problemLedFeatured}
            minHeight={centredVariants[variant].minHeight}
          />
        ) : variant in centredVariants ? (
          // The centred design is desktop only so far: smaller screens use the simple design.
          <SimpleHeader
            {...simpleHeaderBase}
            sections={iaVariants[centredVariants[variant].ia].sections}
            desktopColumns={centredVariants[variant].ia === 'problem-led' ? 3 : undefined}
          />
        ) : variant in tilesVariants ? (
          <TilesHeader {...tilesVariants[variant].props} />
        ) : variant in simpleVariants ? (
          <SimpleHeader
            {...simpleHeaderBase}
            sections={iaVariants[simpleVariants[variant].ia].sections}
            desktopColumns={simpleVariants[variant].desktopColumns}
            minHeight={simpleVariants[variant].minHeight}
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
