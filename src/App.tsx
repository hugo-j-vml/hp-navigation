import { useState } from 'react'
import type { MouseEvent } from 'react'
import { AudienceHeader } from './components/AudienceHeader/AudienceHeader'
import { Header } from './components/Header/Header'
import { baseProps } from './fixtures/base'
import { audienceHeaderProps } from './fixtures/audienceHeader'
import { iaVariants } from './fixtures/ia'

const DEFAULT_VARIANT = 'control'

/** Reads ?ia=audience etc. so a specific variant can be shared as a link. */
function initialVariant(): string {
  const requested = new URLSearchParams(window.location.search).get('ia')
  return requested && requested in iaVariants ? requested : DEFAULT_VARIANT
}

export default function App() {
  const [variant, setVariant] = useState(initialVariant)
  const [lastLink, setLastLink] = useState<string | null>(null)

  function choose(next: string) {
    setVariant(next)
    setLastLink(null)
    const url = new URL(window.location.href)
    url.searchParams.set('ia', next)
    window.history.replaceState(null, '', url)
  }

  // Demo only: the prototype's page URLs don't exist, so show where a link
  // would go instead of navigating to a 404.
  function showLinkTarget(event: MouseEvent) {
    const link = (event.target as HTMLElement).closest('a')
    const href = link?.getAttribute('href')
    if (!link || !href || href.startsWith('?')) return
    event.preventDefault()
    setLastLink(href)
  }

  return (
    <>
      {/* Demo controls only: not part of the header components. */}
      <div className="demo-bar">
        <label>
          IA variant{' '}
          <select value={variant} onChange={(e) => choose(e.target.value)}>
            {Object.entries(iaVariants).map(([key, v]) => (
              <option key={key} value={key}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
        <span className="demo-bar__link" aria-live="polite">
          {lastLink ? `Link clicked: ${lastLink}` : 'Links show their destination here'}
        </span>
      </div>

      {/* The design follows the IA: the audience-led IA has its own design. */}
      <div onClickCapture={showLinkTarget}>
        {variant === 'audience' ? (
          <AudienceHeader {...audienceHeaderProps} />
        ) : (
          <Header {...baseProps} sections={iaVariants[variant].sections} />
        )}
      </div>

      <main className="demo-page">
        <h1>Navigation prototype</h1>
        <p>
          {variant === 'audience'
            ? 'Audience-led IA, shown with the audience-led header design.'
            : 'This IA does not have a header design yet, so it uses a plain placeholder.'}
        </p>
      </main>
    </>
  )
}
