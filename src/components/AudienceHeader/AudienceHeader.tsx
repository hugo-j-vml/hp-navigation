import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import './AudienceHeader.css'
import chevronUrl from '../../assets/nav/chevron-down.svg'
import loginIconUrl from '../../assets/nav/icon-login.svg'
import searchIconUrl from '../../assets/nav/icon-search.svg'
import supportIconUrl from '../../assets/nav/icon-support.svg'
import type { AudienceHeaderProps } from './types'

/**
 * Audience-led header: audience switcher and utilities on top, the selected
 * audience's menu below, and a full-width panel with a featured card.
 *
 * Interaction (click to open, Esc, outside click) is an assumption: the Figma
 * frame only shows one static state. See docs/SPEC.md.
 */
export function AudienceHeader({
  logo,
  audiences,
  sharedSections,
  defaultAudienceHref,
  login,
  support,
  search,
  featured,
}: AudienceHeaderProps) {
  const [audienceHref, setAudienceHref] = useState(defaultAudienceHref ?? audiences[0]?.href)
  const [openHref, setOpenHref] = useState<string | null>(null)
  const rootRef = useRef<HTMLElement>(null)
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>())
  const idPrefix = useId()

  const audience = audiences.find((a) => a.href === audienceHref) ?? audiences[0]
  const menuItems = [...(audience?.children ?? []), ...sharedSections]

  useEffect(() => {
    if (openHref === null) return
    const open = openHref

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenHref(null)
        triggerRefs.current.get(open)?.focus()
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpenHref(null)
      }
    }
    function onFocusIn(event: FocusEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpenHref(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [openHref])

  function chooseAudience(event: React.MouseEvent, href: string) {
    // Prototype only: in production each audience is a link to its section.
    event.preventDefault()
    setAudienceHref(href)
    setOpenHref(null)
  }

  return (
    <header className="audience-header" ref={rootRef}>
      <div className="audience-header__bar">
        <a className="audience-header__logo" href={logo.href}>
          <img src={logo.src} alt={logo.alt} width={177} height={66} />
        </a>

        <div className="audience-header__main">
          <div className="audience-header__utility">
            <nav aria-label="Audience">
              <ul className="audience-header__audiences">
                {audiences.map((a) => (
                  <li key={a.href}>
                    <a
                      className="audience-header__audience"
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

            <div className="audience-header__actions">
              <a className="audience-header__login" href={login.href}>
                <img src={loginIconUrl} alt="" width={24} height={24} />
                <span>{login.title}</span>
              </a>
              <a className="audience-header__action" href={support.href}>
                <span className="audience-header__icon">
                  <img
                    className="audience-header__icon-support"
                    src={supportIconUrl}
                    alt=""
                    width={26}
                    height={26}
                  />
                </span>
                <span>{support.title}</span>
              </a>
              <a className="audience-header__action audience-header__action--divided" href={search.href}>
                <span className="audience-header__icon">
                  <img
                    className="audience-header__icon-search"
                    src={searchIconUrl}
                    alt=""
                    width={25.8673}
                    height={25.2818}
                  />
                </span>
                <span>{search.title}</span>
              </a>
            </div>
          </div>

          <nav aria-label="Main" className="audience-header__menu">
            <ul className="audience-header__menu-list">
              {menuItems.map((item) => {
                const entries = item.children ?? []
                if (entries.length === 0) {
                  return (
                    <li key={item.href}>
                      <a className="audience-header__menu-link" href={item.href}>
                        {item.title}
                      </a>
                    </li>
                  )
                }

                const panelId = `${idPrefix}-panel-${item.href}`
                const isOpen = openHref === item.href
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      className="audience-header__menu-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      ref={(el) => {
                        if (el) triggerRefs.current.set(item.href, el)
                        else triggerRefs.current.delete(item.href)
                      }}
                      onClick={() => setOpenHref(isOpen ? null : item.href)}
                    >
                      <span>{item.title}</span>
                      <img src={chevronUrl} alt="" width={32} height={32} />
                    </button>

                    <div
                      id={panelId}
                      className="audience-header__panel"
                      data-open={isOpen}
                      // Closed panels must not be tabbable or read out.
                      inert={!isOpen}
                    >
                      <div className="audience-header__panel-inner">
                        <ul
                          className="audience-header__links"
                          style={{ '--rows': Math.ceil(entries.length / 2) } as CSSProperties}
                        >
                          {entries.map((entry) => (
                            <li key={entry.href}>
                              <a className="audience-header__link" href={entry.href}>
                                <span className="audience-header__link-title">{entry.title}</span>
                                {entry.description && (
                                  <span className="audience-header__link-description">
                                    {entry.description}
                                  </span>
                                )}
                              </a>
                            </li>
                          ))}
                        </ul>

                        {featured && (
                          <aside className="audience-header__featured" aria-label="Featured">
                            <div className="audience-header__featured-image">
                              <img src={featured.image.src} alt={featured.image.alt} />
                            </div>
                            <div className="audience-header__featured-body">
                              <div className="audience-header__featured-text">
                                <h2 className="audience-header__featured-title">{featured.title}</h2>
                                <p className="audience-header__featured-summary">{featured.summary}</p>
                              </div>
                              <a className="audience-header__featured-cta" href={featured.cta.href}>
                                {featured.cta.label}
                              </a>
                            </div>
                          </aside>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
