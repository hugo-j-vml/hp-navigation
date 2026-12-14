import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import './DemoSwitcher.css'

interface Option {
  value: string
  label: string
}

interface Field {
  label: string
  options: Option[]
  value: string
  onChange: (value: string) => void
  /** Greyed out and not openable (e.g. the control has only one IA). */
  disabled?: boolean
}

/**
 * Demo only: floating variant chooser with one dropdown per field (layout,
 * IA type). Custom listboxes rather than native <select>s, because browsers
 * draw native pickers at a fixed small size in device emulation. Not part of
 * the header components.
 */
export function DemoSwitcher({ title, fields }: { title: string; fields: Field[] }) {
  return (
    <div className="demo-switcher">
      <p className="demo-switcher__title">{title}</p>
      <div className="demo-switcher__fields">
        {fields.map((field) => (
          <Dropdown key={field.label} {...field} />
        ))}
      </div>
    </div>
  )
}

function Dropdown({ label, options, value, onChange, disabled }: Field) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const current = options.find((o) => o.value === value) ?? options[0]

  useEffect(() => {
    if (!open) return
    list.current?.focus()
    function away(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  function show() {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)))
    setOpen(true)
  }

  function pick(index: number) {
    onChange(options[index].value)
    setOpen(false)
    root.current?.querySelector('button')?.focus()
  }

  function onKey(event: KeyboardEvent) {
    const last = options.length - 1
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    }
    if (event.key in moves) {
      event.preventDefault()
      setActive(moves[event.key])
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      pick(active)
    } else if (event.key === 'Escape' || event.key === 'Tab') {
      if (event.key === 'Escape') event.preventDefault()
      setOpen(false)
      if (event.key === 'Escape') root.current?.querySelector('button')?.focus()
    }
  }

  return (
    <div className="demo-switcher__field" ref={root}>
      <span className="demo-switcher__label" id={`${id}-label`}>
        {label}
      </span>
      <button
        type="button"
        className="demo-switcher__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-button`}
        id={`${id}-button`}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
      >
        {current.label}
      </button>
      {open && (
        <ul
          className="demo-switcher__list"
          role="listbox"
          tabIndex={-1}
          ref={list}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={`${id}-opt-${active}`}
          onKeyDown={onKey}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-opt-${index}`}
              role="option"
              aria-selected={option.value === value}
              data-active={index === active}
              onPointerEnter={() => setActive(index)}
              onClick={() => pick(index)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
