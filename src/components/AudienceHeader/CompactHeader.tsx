import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import './CompactHeader.css'
import arrowRightUrl from '../../assets/nav/arrow-right-orange.svg'
import chevronLeftUrl from '../../assets/nav/chevron-left.svg'
import chevronRightUrl from '../../assets/nav/chevron-right.svg'
import closeUrl from '../../assets/nav/icon-close.svg'
import loginIconUrl from '../../assets/nav/icon-login.svg'
import menuUrl from '../../assets/nav/icon-menu.svg'
import regionIconUrl from '../../assets/nav/icon-region.svg'
import searchIconUrl from '../../assets/nav/icon-search-compact.svg'
import supportIconUrl from '../../assets/nav/icon-support-compact.svg'
import logoMobileUrl from '../../assets/nav/logo-mobile.svg'
import logoTabletUrl from '../../assets/nav/logo-tablet.svg'
import type { LayoutProps } from './types'

interface CompactHeaderProps extends LayoutProps {
  layout: 'tablet' | 'mobile'
}

/*
 * Fixed copy from the designs. In production these would come from the CMS
 * or a translation file.
 */
const MENU_LABEL = 'Menu'
const BACK_LABEL = 'Back'

/** "Solar & renewables" becomes "solar & renewables"; acronyms such as "EV" are left alone. */
function lowerFirst(text: string): string {
  return /^[A-Z][a-z]/.test(text) ? text[0].toLowerCase() + text.slice(1) : text
}

/**
 * Compact layout (tablet and mobile): a slim bar with logo and actions, and a
 * menu that opens under it. Menu items with children drill into a second view
 * with a Back row. Only one level of children is shown, as in the designs.
 *
 * Open and closed behaviour is an assumption: the frames show the menu open.
 * See docs/SPEC.md.
 */
export function CompactHeader({
  layout,
  logo,
  audiences,
  audience,
  onAudienceChange,
  sharedSections,
  login,
  support,
  search,
  region,
}: CompactHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [drillHref, setDrillHref] = useState<string | null>(null)
  const rootRef = useRef<HTMLElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const rowRefs = useRef(new Map<string, HTMLButtonElement>())
  const previousDrill = useRef<string | null>(null)
  const menuId = useId()
  const isTablet = layout === 'tablet'

  const menuItems = [...(audience?.children ?? []), ...sharedSections]
  const drilled = menuItems.find((item) => item.href === drillHref)

  function closeMenu() {
    setMenuOpen(false)
    setDrillHref(null)
  }

  // While the menu is open: sit it directly under the bar, and stop the page
  // behind it from scrolling.
  useLayoutEffect(() => {
    if (!menuOpen) return
    function place() {
      if (barRef.current && menuRef.current) {
        menuRef.current.style.top = `${barRef.current.getBoundingClientRect().bottom}px`
      }
    }
    place()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('resize', place)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('resize', place)
    }
  }, [menuOpen])

  // Escape closes the menu and returns focus to its button. Moving focus out
  // of the header also closes it.
  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeMenu()
        toggleRef.current?.focus()
      }
    }
    function onFocusIn(event: FocusEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        closeMenu()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [menuOpen])

  // Drilling in moves focus to Back; going back returns focus to the item.
  useEffect(() => {
    if (drillHref && !previousDrill.current) {
      backRef.current?.focus()
    } else if (!drillHref && previousDrill.current) {
      rowRefs.current.get(previousDrill.current)?.focus()
    }
    previousDrill.current = drillHref
  }, [drillHref])

  function chooseAudience(event: React.MouseEvent, href: string) {
    // Prototype only: in production each audience is a link to its section.
    event.preventDefault()
    onAudienceChange(href)
    setDrillHref(null)
  }

  return (
    <header className="compact-header" data-layout={layout} ref={rootRef}>
      <div className="compact-header__bar" ref={barRef}>
        <a className="compact-header__logo" href={logo.href}>
          <img
            src={isTablet ? logoTabletUrl : logoMobileUrl}
            alt={logo.alt}
            width={isTablet ? 128.571 : 107.143}
            height={isTablet ? 48 : 40}
          />
        </a>

        {isTablet && (
          <a className="compact-header__login compact-header__login--bar" href={login.href}>
            <img src={loginIconUrl} alt="" width={24} height={24} />
            <span>{login.title}</span>
          </a>
        )}

        <div className="compact-header__actions">
          <a
            className="compact-header__action"
            href={support.href}
            aria-label={isTablet ? undefined : support.title}
          >
            <span className="compact-header__icon">
              <img
                className="compact-header__icon-support"
                src={supportIconUrl}
                alt=""
                width={26}
                height={26}
              />
            </span>
            {isTablet && <span>{support.title}</span>}
          </a>
          <a
            className="compact-header__action"
            href={search.href}
            aria-label={isTablet ? undefined : search.title}
          >
            <span className="compact-header__icon">
              <img
                className="compact-header__icon-search"
                src={searchIconUrl}
                alt=""
                width={25.8673}
                height={25.2818}
              />
            </span>
            {isTablet && <span>{search.title}</span>}
          </a>
          <button
            type="button"
            className="compact-header__action"
            ref={toggleRef}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={isTablet ? undefined : MENU_LABEL}
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          >
            <span className="compact-header__icon">
              <img
                className="compact-header__icon-centred"
                src={menuOpen ? closeUrl : menuUrl}
                alt=""
                width={menuOpen ? 22.2438 : 21}
                height={menuOpen ? 22.2562 : 12}
              />
            </span>
            {isTablet && <span>{MENU_LABEL}</span>}
          </button>
        </div>
      </div>

      <div
        id={menuId}
        className="compact-header__menu"
        data-open={menuOpen}
        // A closed menu must not be tabbable or read out.
        inert={!menuOpen}
        ref={menuRef}
      >
        <nav aria-label="Audience">
          <ul className="compact-header__audiences">
            {audiences.map((a) => (
              <li key={a.href}>
                <a
                  className="compact-header__audience"
                  href={a.href}
                  aria-current={a.href === audience?.href ? 'true' : undefined}
                  onClick={(e) => chooseAudience(e, a.href)}
                >
                  {a.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Main" className="compact-header__items">
          {drilled ? (
            <>
              <button
                type="button"
                className="compact-header__row compact-header__row--back"
                ref={backRef}
                onClick={() => setDrillHref(null)}
              >
                <img src={chevronLeftUrl} alt="" width={32} height={32} />
                <span>{BACK_LABEL}</span>
              </button>
              <ul>
                {(drilled.children ?? []).map((child) => (
                  <li key={child.href}>
                    <a className="compact-header__row" href={child.href}>
                      {child.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className="compact-header__row compact-header__row--explore"
                    href={drilled.href}
                  >
                    <span>Explore {lowerFirst(drilled.title)}</span>
                    <span className="compact-header__icon">
                      <img
                        className="compact-header__icon-arrow"
                        src={arrowRightUrl}
                        alt=""
                        width={21.75}
                        height={14.25}
                      />
                    </span>
                  </a>
                </li>
              </ul>
            </>
          ) : (
            <ul>
              {menuItems.map((item) => (
                <li key={item.href}>
                  {item.children?.length ? (
                    <button
                      type="button"
                      className="compact-header__row"
                      ref={(el) => {
                        if (el) rowRefs.current.set(item.href, el)
                        else rowRefs.current.delete(item.href)
                      }}
                      onClick={() => setDrillHref(item.href)}
                    >
                      <span>{item.title}</span>
                      <img src={chevronRightUrl} alt="" width={32} height={32} />
                    </button>
                  ) : (
                    <a className="compact-header__row" href={item.href}>
                      {item.title}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </nav>

        {!isTablet && (
          <div className="compact-header__login-row">
            <a className="compact-header__login compact-header__login--block" href={login.href}>
              <img src={loginIconUrl} alt="" width={24} height={24} />
              <span>{login.title}</span>
            </a>
          </div>
        )}

        {region && (
          <div className="compact-header__region">
            <img src={regionIconUrl} alt="" width={32} height={32} />
            <p>
              {region.prompt}
              <a href={region.href}>{region.value}</a>
            </p>
          </div>
        )}
      </div>
    </header>
  )
}
