import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { NavNode } from '../../types/navigation'
import iconClose from '../../assets/nav/icon-close.svg'
import iconLogin from '../../assets/simple/icon-login.svg'
import iconOutage from '../../assets/simple/icon-outage.svg'
import iconSearch from '../../assets/simple/icon-search.svg'
import { Glyph } from '../SimpleHeader/Glyph'
import type { CentredHeaderProps } from './types'
import './CentredHeader.css'

const COLUMNS = 3

/** Rows a group takes: its heading plus one per link. Used to balance columns. */
function weight(node: NavNode): number {
  return 2 + (node.children?.length ?? 0)
}

/** Place each group in the shortest column so far, keeping the IA's order. */
function balance(groups: NavNode[]): NavNode[][] {
  const columns: NavNode[][] = Array.from({ length: COLUMNS }, () => [])
  const heights = Array(COLUMNS).fill(0)
  for (const group of groups) {
    const shortest = heights.indexOf(Math.min(...heights))
    columns[shortest].push(group)
    heights[shortest] += weight(group)
  }
  return columns
}

/**
 * Centred header: a centred logo, then one row holding every level 1 item.
 * Choosing an item (by click, never hover) opens a full-width panel under the
 * bar and dims the page. The panel lays the item's children out as columns:
 * each child is a heading and its own children are the links beneath it. When
 * none of the children has children, they are shown as a plain list instead.
 * Beside the columns sits a featured card, or the emergency module for the
 * faults and outages item.
 *
 * Only the desktop design exists so far (from 1024px).
 */
export function CentredHeader({
  logo,
  items,
  utilities,
  search,
  login,
  featured,
  featuredByHref,
  emergency,
  minHeight,
}: CentredHeaderProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const searchButton = useRef<HTMLButtonElement>(null)
  const rootRef = useRef<HTMLElement>(null)
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const panelId = useId()
  const node = openIndex === null ? null : items[openIndex]
  const open = node !== null

  // Esc closes and returns focus to the item; moving focus out of the header closes.
  useEffect(() => {
    if (openIndex === null) return
    const index = openIndex
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenIndex(null)
        buttonRefs.current[index]?.focus()
      }
    }
    function onFocusIn(event: FocusEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpenIndex(null)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [openIndex])

  function openSearch() {
    setSearching(true)
    // The field is inert until it is open, so focus it once the state has applied.
    requestAnimationFrame(() => searchInput.current?.focus())
  }

  function closeSearch(returnFocus: boolean) {
    setSearching(false)
    if (returnFocus) searchButton.current?.focus()
  }

  // The Search button morphs into a field: the label becomes the placeholder and the box grows.
  const searchLink = (
    <form
      className="centred-header__search"
      role="search"
      action={search.href}
      data-open={searching}
      onKeyDown={(event) => {
        // Esc closes only the field while it is open; otherwise it falls through to the menu.
        if (event.key === 'Escape' && searching) {
          event.stopPropagation()
          closeSearch(true)
        }
      }}
      onBlur={(event) => {
        // Leaving an empty field puts the button back.
        if (!event.currentTarget.contains(event.relatedTarget) && !searchInput.current?.value) closeSearch(false)
      }}
    >
      <button
        type={searching ? 'submit' : 'button'}
        ref={searchButton}
        className="centred-header__search-button"
        aria-label={searching ? `${search.title} the site` : undefined}
        aria-expanded={searching ? undefined : false}
        onClick={searching ? undefined : openSearch}
      >
        <Glyph className="centred-header__glyph" src={iconSearch} width={20} height={19} />
        <span className="centred-header__search-label" aria-hidden={searching}>
          {search.title}
        </span>
      </button>
      <input
        ref={searchInput}
        className="centred-header__search-input"
        type="search"
        name="q"
        placeholder={search.title}
        aria-label={search.title}
        autoComplete="off"
        tabIndex={searching ? 0 : -1}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {searching && query && (
        <button
          type="button"
          className="centred-header__search-clear"
          aria-label="Clear search"
          onClick={() => {
            setQuery('')
            searchInput.current?.focus()
          }}
        >
          <Glyph className="centred-header__glyph" src={iconClose} width={16} height={16} />
        </button>
      )}
    </form>
  )
  const loginLink = (
    <a className="centred-header__login" href={login.href}>
      <Glyph className="centred-header__glyph" src={iconLogin} width={20} height={20} />
      {login.title}
    </a>
  )
  const logoLink = (
    <a className="centred-header__logo" href={logo.href}>
      <img src={logo.src} alt={logo.alt} width={107} height={40} />
    </a>
  )

  const groups = node?.children ?? []
  const flat = groups.length > 0 && groups.every((g) => !g.children?.length)
  const card = (node && featuredByHref?.[node.href]) || featured
  const showEmergency = node !== null && node.href === emergency.forHref

  return (
    <header
      className="centred-header"
      data-utilities={utilities}
      ref={rootRef}
      style={{ '--panel-min-height': minHeight } as CSSProperties}
    >
      {utilities === 'with-logo' ? (
        <div className="centred-header__top centred-header__top--utilities">
          {searchLink}
          {logoLink}
          {loginLink}
        </div>
      ) : (
        <div className="centred-header__top">{logoLink}</div>
      )}

      <div className="centred-header__row">
        {utilities === 'with-items' && searchLink}
        <ul className="centred-header__items">
          {items.map((item, index) => (
            <li key={item.href}>
              {item.children?.length ? (
                <button
                  type="button"
                  ref={(el) => {
                    buttonRefs.current[index] = el
                  }}
                  className="centred-header__item"
                  aria-expanded={openIndex === index}
                  aria-controls={panelId}
                  onClick={() => {
                    setOpenIndex(openIndex === index ? null : index)
                  }}
                >
                  {item.title}
                </button>
              ) : (
                <a className="centred-header__item" href={item.href}>
                  {item.title}
                </a>
              )}
            </li>
          ))}
        </ul>
        {utilities === 'with-items' && loginLink}
      </div>

      <div id={panelId} className="centred-header__panel" data-open={open} inert={!open}>
        <div className="centred-header__content">
          {flat ? (
            <ul className="centred-header__flat">
              {groups.map((g) => (
                <li key={g.href}>
                  <a href={g.href}>{g.title}</a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="centred-header__columns">
              {balance(groups).map((column, c) => (
                <div className="centred-header__column" key={c}>
                  {column.map((group) => (
                    <section className="centred-header__group" key={group.href}>
                      <h3 className="centred-header__heading">
                        <a href={group.href}>{group.title}</a>
                      </h3>
                      {group.children?.length ? (
                        <ul>
                          {group.children.map((link) => (
                            <li key={link.href}>
                              <a href={link.href}>{link.title}</a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  ))}
                </div>
              ))}
            </div>
          )}

          {showEmergency ? (
            <aside className="centred-header__emergency" aria-label={emergency.title}>
              <Glyph className="centred-header__glyph" src={iconOutage} width={28} height={28} />
              <h3>{emergency.title}</h3>
              <p>{emergency.text}</p>
              <a className="centred-header__phone" href={emergency.phoneHref}>
                {emergency.phone}
              </a>
              <a className="centred-header__emergency-cta" href={emergency.cta.href}>
                {emergency.cta.title}
              </a>
            </aside>
          ) : (
            <a className="centred-header__featured" href={card.cta.href}>
              <img src={card.image.src} alt={card.image.alt} />
              <span className="centred-header__featured-body">
                <span className="centred-header__featured-title">{card.title}</span>
                <span className="centred-header__featured-summary">{card.summary}</span>
                <span className="centred-header__featured-cta">{card.cta.label}</span>
              </span>
            </a>
          )}
        </div>
      </div>

      <div className="centred-header__scrim" data-open={open} onClick={() => setOpenIndex(null)} aria-hidden="true" />
    </header>
  )
}
