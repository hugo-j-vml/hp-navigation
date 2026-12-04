import { useEffect, useId, useRef, useState } from 'react'
import './ControlHeader.css'
import arrowUrl from '../../assets/control/arrow-heading.svg'
import type { ControlHeaderProps } from './types'

/** Fixed copy from the design. In production this comes from the CMS. */
const POPULAR_LABEL = 'Popular pages'

/**
 * The current production header (the "control"): logo, small utility links,
 * and a menu row whose items each open a full-width panel with icon links,
 * popular pages and a featured page.
 *
 * Open and close behaviour is an assumption: the grabs show only the open
 * state. See docs/SPEC.md.
 */
export function ControlHeader({ logo, utilityLinks, sections }: ControlHeaderProps) {
  const [openHref, setOpenHref] = useState<string | null>(null)
  const rootRef = useRef<HTMLElement>(null)
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>())
  const idPrefix = useId()

  useEffect(() => {
    if (openHref === null) return
    const open = openHref

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenHref(null)
        triggerRefs.current.get(open)?.focus()
      }
    }
    function onFocusIn(event: FocusEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpenHref(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [openHref])

  return (
    <header className="control-header" ref={rootRef}>
      <div className="control-header__bar">
        <a className="control-header__logo" href={logo.href}>
          <img src={logo.src} alt={logo.alt} width={150} height={56} />
        </a>

        <div className="control-header__main">
          <ul className="control-header__utility">
            {utilityLinks.map((link) => (
              <li key={link.href}>
                <a className="control-header__utility-link" href={link.href}>
                  {link.icon && <img src={link.icon} alt="" width={28} height={28} />}
                  <span>{link.title}</span>
                </a>
              </li>
            ))}
          </ul>

          <nav aria-label="Main">
            <ul className="control-header__menu">
              {sections.map((section) => {
                const panelId = `${idPrefix}-panel-${section.href}`
                const isOpen = openHref === section.href
                return (
                  <li key={section.href}>
                    <button
                      type="button"
                      className="control-header__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      ref={(el) => {
                        if (el) triggerRefs.current.set(section.href, el)
                        else triggerRefs.current.delete(section.href)
                      }}
                      onClick={() => setOpenHref(isOpen ? null : section.href)}
                    >
                      {section.title}
                    </button>

                    <div
                      id={panelId}
                      className="control-header__panel"
                      data-open={isOpen}
                      // Closed panels must not be tabbable or read out.
                      inert={!isOpen}
                    >
                      <div className="control-header__panel-inner">
                        <div className="control-header__content">
                          <h2 className="control-header__heading">
                            <a href={section.href}>
                              <span>{section.title}</span>
                              <img src={arrowUrl} alt="" width={42} height={21} />
                            </a>
                          </h2>

                          <ul className="control-header__links">
                            {section.links.map((link) => (
                              <li key={link.href}>
                                <a className="control-header__link" href={link.href}>
                                  {link.icon && <img src={link.icon} alt="" width={32} height={32} />}
                                  <span>{link.title}</span>
                                </a>
                              </li>
                            ))}
                          </ul>

                          {section.popular.length > 0 && (
                            <>
                              <h3 className="control-header__heading control-header__heading--popular">
                                {POPULAR_LABEL}
                              </h3>
                              <ul className="control-header__popular">
                                {section.popular.map((link) => (
                                  <li key={link.href}>
                                    <a className="control-header__popular-link" href={link.href}>
                                      {link.title}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </>
                          )}
                        </div>

                        {section.featured && (
                          <aside className="control-header__featured" aria-label="Featured">
                            {section.featured.image ? (
                              <img
                                className="control-header__featured-image"
                                src={section.featured.image.src}
                                alt={section.featured.image.alt}
                                width={402}
                                height={210}
                              />
                            ) : (
                              <div className="control-header__featured-image" aria-hidden="true" />
                            )}
                            <a className="control-header__featured-title" href={section.featured.href}>
                              {section.featured.title}
                            </a>
                            <p className="control-header__featured-summary">
                              {section.featured.summary}
                            </p>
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

      {/* Dims and blurs the page behind an open panel. Clicking it closes the panel. */}
      <div
        className="control-header__scrim"
        data-open={openHref !== null}
        onClick={() => setOpenHref(null)}
        aria-hidden="true"
      />
    </header>
  )
}
