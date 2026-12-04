import { useEffect, useId, useRef, useState } from 'react'
import './Header.css'
import type { HeaderProps, NavNode } from './types'

/** Renders any depth of the tree as nested lists. Layout comes from Figma. */
function NavList({ nodes, depth = 0 }: { nodes: NavNode[]; depth?: number }) {
  return (
    <ul className="header__list" data-depth={depth}>
      {nodes.map((node) => (
        <li key={node.href}>
          <a href={node.href}>{node.title}</a>
          {node.children && <NavList nodes={node.children} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  )
}

/**
 * Header skeleton. Desktop disclosure-style mega-menu only for now; the real
 * layout, mobile drawer and motion come from the Figma designs.
 */
export function Header({ siteName, logoHref, sections, utilityLinks }: HeaderProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const rootRef = useRef<HTMLElement>(null)
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const idPrefix = useId()

  // Escape closes the open panel and returns focus to its trigger.
  useEffect(() => {
    if (openIndex === null) return
    const index = openIndex
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenIndex(null)
        buttonRefs.current[index]?.focus()
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpenIndex(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [openIndex])

  return (
    <header className="header" ref={rootRef}>
      <div className="header__inner">
        <a className="header__logo" href={logoHref}>
          {siteName}
        </a>

        <nav aria-label="Main">
          <ul className="header__nav">
            {sections.map((section, i) => {
              const panelId = `${idPrefix}-panel-${i}`
              const isOpen = openIndex === i
              return (
                <li key={section.href}>
                  <button
                    type="button"
                    className="header__button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    ref={(el) => {
                      buttonRefs.current[i] = el
                    }}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    {section.title}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <ul className="header__utility">
          {utilityLinks.map((link) => (
            <li key={link.href}>
              <a className="header__link" href={link.href}>
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {sections.map((section, i) => (
        <div
          key={section.href}
          id={`${idPrefix}-panel-${i}`}
          className="header__panel"
          data-open={openIndex === i}
          // Hidden panels must not be tabbable or read out by screen readers.
          inert={openIndex !== i}
        >
          <div className="header__panel-inner">
            <NavList nodes={section.children ?? []} />
          </div>
        </div>
      ))}
    </header>
  )
}
