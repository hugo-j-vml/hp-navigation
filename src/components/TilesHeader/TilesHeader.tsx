import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import type { NavNode } from '../../types/navigation'
import { SearchField } from '../SearchField/SearchField'
import { Glyph } from '../SimpleHeader/Glyph'
import chevronRight from '../../assets/nav/chevron-right.svg'
import iconClose from '../../assets/nav/icon-close.svg'
import iconLogin from '../../assets/simple/icon-login.svg'
import iconMenu from '../../assets/simple/icon-menu.svg'
import iconOutage from '../../assets/simple/icon-outage.svg'
import '../SimpleHeader/SimpleHeader.css'
import { TileIconSvg } from './icons'
import type { TilesHeaderProps } from './types'
import './TilesHeader.css'

/**
 * A tile's one-line summary: the node's own description if the CMS has one,
 * otherwise the first two titles beneath it ("Pay my bill, Understand my bill
 * and 4 more"), so a tile hints at what is inside.
 */
function summary(node: NavNode): string | undefined {
  if (node.description) return node.description
  const titles = (node.children ?? []).map((c) => c.title)
  if (titles.length === 0) return undefined
  const shown = titles.slice(0, 2).join(', ')
  return titles.length > 2 ? `${shown} and ${titles.length - 2} more` : shown
}

/**
 * Tiles header: the same slim bar as the simple header. The menu opens on a
 * switcher (audiences, or topics) and shows the chosen item's next level as a
 * grid of tiles. Only two levels are shown; anything deeper lives on the
 * section pages. Choosing a switcher item is by click, never hover.
 *
 * It reuses the bar, panel and scrim styles of the simple header
 * (SimpleHeader.css) and adds its own tile styles (TilesHeader.css).
 */
export function TilesHeader({
  logo,
  tabs,
  tabStyle,
  tileColumns = 2,
  minHeight,
  iconFor,
  menuLabel,
  login,
  search,
  outages,
}: TilesHeaderProps) {
  const [open, setOpen] = useState(false)
  const [tabIndex, setTabIndex] = useState(0)
  const rootRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const tab = tabs[tabIndex] ?? tabs[0]

  // Esc closes and returns focus to the button; moving focus out of the header closes.
  useEffect(() => {
    if (!open) return
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    function onFocusIn(event: FocusEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [open])

  function onTabKeyDown(event: KeyboardEvent<HTMLElement>, index: number) {
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown'
    const back = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
    if (!forward && !back) return
    event.preventDefault()
    const next = (index + (forward ? 1 : -1) + tabs.length) % tabs.length
    setTabIndex(next)
    event.currentTarget.parentElement
      ?.querySelectorAll<HTMLElement>('[role="tab"]')
      [next]?.focus()
  }

  return (
    <header className="simple-header tiles-header" ref={rootRef}>
      <div className="simple-header__bar">
        <a className="simple-header__logo" href={logo.href}>
          <img src={logo.src} alt={logo.alt} width={166} height={62} />
        </a>

        <div className="simple-header__actions tiles-header__actions">
          <div className="tiles-header__group tiles-header__group--start">
            <button
              ref={menuButtonRef}
              type="button"
              className="simple-header__action tiles-header__menu"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen(!open)}
            >
              <span className="simple-header__icon">
                {open ? (
                  <Glyph src={iconClose} width={18} height={18} />
                ) : (
                  <Glyph className="simple-header__menu-icon" src={iconMenu} width={21} height={12} />
                )}
              </span>
              <span className="simple-header__label simple-header__label--menu">{menuLabel}</span>
            </button>
            <SearchField variant="bar" label={search.title} action={search.href} className="tiles-header__search" labelClassName="simple-header__label" />
          </div>
          <div className="tiles-header__group tiles-header__group--end">
            <a className="simple-header__action tiles-header__outages" href={outages.href}>
              <span className="simple-header__icon simple-header__icon--small">
                <Glyph src={iconOutage} width={28} height={28} />
              </span>
              <span className="simple-header__label simple-header__label--full">{outages.title}</span>
              <span className="simple-header__label simple-header__label--short">{outages.shortTitle}</span>
            </a>
            <a className="simple-header__action tiles-header__login" href={login.href}>
              <span className="simple-header__icon simple-header__icon--small">
                <Glyph src={iconLogin} width={28} height={28} />
              </span>
              <span className="simple-header__label">{login.title}</span>
            </a>
          </div>
        </div>
      </div>

      <div id={panelId} className="simple-header__panel" data-open={open} inert={!open}>
        <div
          className="tiles-header__inner"
          data-tab-style={tabStyle}
          data-tile-columns={tileColumns}
          style={minHeight ? ({ '--tiles-min-height': minHeight } as CSSProperties) : undefined}
        >
          <div className="tiles-header__switcher">
            <div className="tiles-header__tabs" role="tablist" aria-label="Menu sections">
              {tabs.map((item, index) => (
                <button
                  key={item.href}
                  type="button"
                  role="tab"
                  id={`${panelId}-tab-${index}`}
                  aria-selected={index === tabIndex}
                  aria-controls={`${panelId}-tiles`}
                  tabIndex={index === tabIndex ? 0 : -1}
                  className="tiles-header__tab"
                data-label={item.title}
                  onClick={() => setTabIndex(index)}
                  onKeyDown={(e) => onTabKeyDown(e, index)}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          <div
            id={`${panelId}-tiles`}
            role="tabpanel"
            aria-labelledby={`${panelId}-tab-${tabIndex}`}
            className="tiles-header__content"
          >
            {tabStyle === 'rail' && tab && (
              <a className="tiles-header__section" href={tab.href}>
                {tab.title}
                <Glyph src={chevronRight} width={24} height={24} />
              </a>
            )}
            <ul className="tiles-header__grid">
              {(tab?.children ?? []).map((item) => {
                const text = summary(item)
                return (
                  <li key={item.href}>
                    <a className="tiles-header__tile" href={item.href}>
                      <TileIconSvg name={iconFor(item)} />
                      <span className="tiles-header__title">{item.title}</span>
                      {text && <span className="tiles-header__summary">{text}</span>}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="simple-header__scrim" data-open={open} onClick={() => setOpen(false)} aria-hidden="true" />
    </header>
  )
}
