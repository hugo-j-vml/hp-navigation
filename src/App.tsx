import { useState } from 'react'
import { Header } from './components/Header/Header'
import { baseProps } from './fixtures/base'
import { iaVariants } from './fixtures/ia'

const DEFAULT_VARIANT = 'control'

/** Reads ?ia=audience etc. so a specific variant can be shared as a link. */
function initialVariant(): string {
  const requested = new URLSearchParams(window.location.search).get('ia')
  return requested && requested in iaVariants ? requested : DEFAULT_VARIANT
}

export default function App() {
  const [variant, setVariant] = useState(initialVariant)

  function choose(next: string) {
    setVariant(next)
    const url = new URL(window.location.href)
    url.searchParams.set('ia', next)
    window.history.replaceState(null, '', url)
  }

  return (
    <>
      {/* Demo control only: not part of the Header component. */}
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
      </div>

      <Header {...baseProps} sections={iaVariants[variant].sections} />

      <main className="demo-page">
        <h1>Navigation prototype</h1>
        <p>Placeholder page. The real header design is coming from Figma.</p>
      </main>
    </>
  )
}
