import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { DESKTOP_QUERY, TABLET_QUERY } from '../AudienceHeader/breakpoints'
import type { NavNode } from '../../types/navigation'
import chevronRight from '../../assets/nav/chevron-right.svg'
import iconClose from '../../assets/nav/icon-close.svg'
import iconLogin from '../../assets/simple/icon-login.svg'
import iconMenu from '../../assets/simple/icon-menu.svg'
import iconOutage from '../../assets/simple/icon-outage.svg'
import iconSearch from '../../assets/simple/icon-search.svg'
import type { SimpleHeaderProps } from './types'
import './SimpleHeader.css'

/** Wait this long (ms) before a hover reveals the next column, so a diagonal mouse move does not flip columns. */
const HOVER_INTENT_MS = 100

/**
 * Simple header: a slim bar and a mega menu that reveals the IA one column at
 * a time. Level 1 is always shown; choosing an item with children (by hover,
 * click, or the right arrow key) opens its children in the next column, and so
 * on to any depth. Items without children are plain links.
 *
 * How many columns are visible depends on the screen: 4 on desktop, 2 on
 * tablet, 1 on mobile. When the path is deeper than that, the earlier columns
 * are hidden and a Back button appears, so one component covers every size.
 *
 * Data model: `path` is the list of chosen item positions, one per column
 * except the last. Column 0 is `sections`; column n is the children of the item
 * chosen in column n - 1.
 */
export function SimpleHeader({ logo, sections, menuLabel, login, search, outages }: SimpleHeaderProps) {
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const isTablet = useMediaQuery(TABLET_QUERY)
  const visibleColumns = isDesktop ? 4 : isTablet ? 2 : 1

  const [open, setOpen] = useState(false)
  const [path, setPath] = useState<number[]>([])
  const rootRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const hoverTimer = useRef<number | undefined>(undefined)
  const pendingFocus = useRef<{ column: number; index: number } | null>(null)
  const panelId = useId()

  // Build the columns from the path.
  const columns: { parent: NavNode | null; items: NavNode[] }[] = [{ parent: null, items: sections }]
  let node: NavNode | undefined
  for (const index of path) {
    node = (node?.children ?? sections)[index]
    if (!node?.children?.length) break
    columns.push({ parent: node, items: node.children })
  }
  const firstVisible = Math.max(0, columns.length - visibleColumns)
  const shown = columns.slice(firstVisible)

  function toggle() {
    if (open) return setOpen(false)
    // With room for two or more columns, start with the first item revealed.
    setPath(visibleColumns > 1 && sections[0]?.children?.length ? [0] : [])
    setOpen(true)
  }

  function close() {
    window.clearTimeout(hoverTimer.current)
    setOpen(false)
  }

  /** Make `index` the chosen item of `column`, dropping any deeper choices. */
  function choose(column: number, index: number) {
    setPath((current) => [...current.slice(0, column), index])
  }

  function onItemPointerEnter(event: PointerEvent, column: number, index: number, hasChildren: boolean) {
    if (event.pointerType !== 'mouse') return
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => {
      // Hovering a plain link collapses the columns to its right.
      if (hasChildren) choose(column, index)
      else setPath((current) => current.slice(0, column))
    }, HOVER_INTENT_MS)
  }

  function onItemKeyDown(event: KeyboardEvent<HTMLElement>, column: number, index: number, hasChildren: boolean) {
    const list = event.currentTarget.closest('ul')!
    const items = Array.from(list.querySelectorAll<HTMLElement>('[data-item]'))
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = items[index + (event.key === 'ArrowDown' ? 1 : -1)]
      next?.focus()
    } else if (event.key === 'ArrowRight' && hasChildren) {
      event.preventDefault()
      choose(column, index)
      pendingFocus.current = { column: column + 1, index: 0 }
    } else if (event.key === 'ArrowLeft' && column > firstVisible) {
      event.preventDefault()
      pendingFocus.current = { column: column - 1, index: path[column - 1] }
      setPath((current) => current.slice(0, column))
    }
  }

  function back() {
    pendingFocus.current = { column: firstVisible - 1, index: path[firstVisible - 1] }
    setPath((current) => current.slice(0, -1))
  }

  // Move focus after a keyboard-driven column change.
  useEffect(() => {
    const target = pendingFocus.current
    if (!target) return
    pendingFocus.current = null
    rootRef.current
      ?.querySelector<HTMLElement>(`[data-column="${target.column}"] [data-index="${target.index}"]`)
      ?.focus()
  })

  // Esc closes and returns focus to the button; moving focus out of the header closes.
  useEffect(() => {
    if (!open) return
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        close()
        menuButtonRef.current?.focus()
      }
    }
    function onFocusIn(event: FocusEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) close()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [open])

  return (
    <header className="simple-header" ref={rootRef}>
      <div className="simple-header__bar">
        <a className="simple-header__logo" href={logo.href}>
          <img src={logo.src} alt={logo.alt} width={166} height={62} />
        </a>

        <div className="simple-header__actions">
          <button
            ref={menuButtonRef}
            type="button"
            className="simple-header__action"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
          >
            <span className="simple-header__icon">
              {open ? (
                <img src={iconClose} alt="" width={18} height={18} />
              ) : (
                <img src={iconMenu} alt="" width={21} height={12} />
              )}
            </span>
            <span className="simple-header__label">{menuLabel}</span>
          </button>
          <a className="simple-header__action" href={login.href}>
            <span className="simple-header__icon">
              <img src={iconLogin} alt="" width={32} height={32} />
            </span>
            <span className="simple-header__label">{login.title}</span>
          </a>
          <a className="simple-header__action" href={search.href}>
            <span className="simple-header__icon">
              <img src={iconSearch} alt="" width={26} height={25} />
            </span>
            <span className="simple-header__label">{search.title}</span>
          </a>
          <a className="simple-header__action simple-header__action--small" href={outages.href}>
            <span className="simple-header__icon">
              <img src={iconOutage} alt="" width={32} height={32} />
            </span>
            <span className="simple-header__label">{outages.title}</span>
          </a>
        </div>
      </div>

      <div
        id={panelId}
        className="simple-header__panel"
        data-open={open}
        // Closed panels are removed from the tab order and the accessibility tree.
        inert={!open}
      >
        <div className="simple-header__columns" style={{ '--columns': visibleColumns } as React.CSSProperties}>
          {shown.map(({ parent, items }, offset) => {
            const column = firstVisible + offset
            return (
              <div
                key={parent?.href ?? 'root'}
                className="simple-header__column"
                data-column={column}
                data-level={column === 0 ? 'root' : 'child'}
              >
                {offset === 0 && firstVisible > 0 && (
                  <button type="button" className="simple-header__back" onClick={back}>
                    <img src={chevronRight} alt="" width={24} height={24} />
                    Back
                  </button>
                )}
                {parent && (
                  <a className="simple-header__overview" href={parent.href}>
                    View all {parent.title}
                  </a>
                )}
                <ul className="simple-header__list">
                  {items.map((item, index) => {
                    const hasChildren = Boolean(item.children?.length)
                    const active = path[column] === index && hasChildren
                    const common = {
                      'data-item': '',
                      'data-index': index,
                      className: 'simple-header__item',
                      'data-active': active,
                      onPointerEnter: (e: PointerEvent) => onItemPointerEnter(e, column, index, hasChildren),
                      onKeyDown: (e: KeyboardEvent<HTMLElement>) => onItemKeyDown(e, column, index, hasChildren),
                    }
                    return (
                      <li key={item.href}>
                        {hasChildren ? (
                          <button
                            type="button"
                            {...common}
                            aria-expanded={active}
                            onClick={() => choose(column, index)}
                          >
                            <span>{item.title}</span>
                            <img src={chevronRight} alt="" width={24} height={24} />
                          </button>
                        ) : (
                          <a href={item.href} {...common}>
                            <span>{item.title}</span>
                          </a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      </div>

      {/* Dims and blurs the page behind the open menu. Clicking it closes the menu. */}
      <div className="simple-header__scrim" data-open={open} onClick={close} aria-hidden="true" />
    </header>
  )
}
