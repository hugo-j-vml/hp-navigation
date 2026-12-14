import { useRef, useState } from 'react'
import iconClose from '../../assets/nav/icon-close.svg'
import iconSearch from '../../assets/simple/icon-search.svg'
import { Glyph } from '../SimpleHeader/Glyph'
import './SearchField.css'

interface SearchFieldProps {
  /** Label on the closed button, and the placeholder and accessible name of the field. */
  label: string
  /** Where the form submits to (GET, field name `q`). */
  action: string
  /**
   * "inline": the Centred bar, 48px box that grows into the space beside it.
   * "bar": the Simple and Tiles bar, same morph on desktop; below 1024px the
   * open field covers the whole bar instead, with a close button.
   */
  variant: 'inline' | 'bar'
  /** Extra class on the form, for the header to position it. */
  className?: string
  /** Class for the closed label (the bars hide it visually on mobile). */
  labelClassName?: string
}

/**
 * Search button that morphs into a search field in place. Search and the
 * header's menus are independent: opening one never opens or closes the other.
 *
 * Esc closes only the field while it is open (and returns focus to the
 * button), leaving an empty field closes it, Enter submits.
 */
export function SearchField({ label, action, variant, className = '', labelClassName = '' }: SearchFieldProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const small = variant === 'inline'

  function show() {
    setOpen(true)
    // The field is not focusable until it is open, so focus it once the state has applied.
    requestAnimationFrame(() => input.current?.focus())
  }

  function hide(returnFocus: boolean) {
    setOpen(false)
    if (returnFocus) button.current?.focus()
  }

  return (
    <form
      className={`search-field ${className}`.trim()}
      data-variant={variant}
      data-open={open}
      role="search"
      action={action}
      onKeyDown={(event) => {
        // Esc closes only the field while it is open; otherwise it falls through to the menu.
        if (event.key === 'Escape' && open) {
          event.stopPropagation()
          hide(true)
        }
      }}
      onBlur={(event) => {
        // Leaving an empty field puts the button back.
        if (!event.currentTarget.contains(event.relatedTarget) && !input.current?.value) hide(false)
      }}
    >
      <button
        type={open ? 'submit' : 'button'}
        ref={button}
        className="search-field__button"
        aria-label={open ? `${label} the site` : undefined}
        aria-expanded={open ? undefined : false}
        onClick={open ? undefined : show}
      >
        <span className="search-field__icon">
          <Glyph
            className="search-field__glyph"
            src={iconSearch}
            width={small ? 20 : 23}
            height={small ? 19 : 22}
          />
        </span>
        <span className={`search-field__label ${labelClassName}`.trim()} aria-hidden={open}>
          {label}
        </span>
      </button>
      <input
        ref={input}
        className="search-field__input"
        type="search"
        name="q"
        placeholder={label}
        aria-label={label}
        autoComplete="off"
        tabIndex={open ? 0 : -1}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {open && query && (
        <button
          type="button"
          className="search-field__clear"
          aria-label="Clear search"
          onClick={() => {
            setQuery('')
            input.current?.focus()
          }}
        >
          <Glyph className="search-field__glyph" src={iconClose} width={16} height={16} />
        </button>
      )}
      {variant === 'bar' && open && (
        <button type="button" className="search-field__close" aria-label="Close search" onClick={() => hide(true)}>
          <Glyph className="search-field__glyph" src={iconClose} width={20} height={20} />
        </button>
      )}
    </form>
  )
}
