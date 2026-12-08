import { useState, type FormEvent, type ReactNode } from 'react'
import './PasswordGate.css'

/**
 * Temporary password screen for the prototype.
 *
 * This keeps casual visitors out. It is NOT security: the check runs in the
 * browser and the content is still in the page bundle. It will be replaced by
 * real access control (private hosting). Only a SHA-256 hash of the password is
 * stored here. To change the password, run:
 *   printf %s 'new password' | sha256sum
 * and paste the result below.
 */
const PASSWORD_SHA256 = '3e1843551fc7ea9a1789c712fd97afbe4cfc0f8eecac7b77ce16ecf0f075f82e'
const STORAGE_KEY = 'hp-nav-unlocked'

async function sha256(text: string) {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function PasswordGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(() => localStorage.getItem(STORAGE_KEY) === PASSWORD_SHA256)
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  if (unlocked) return <>{children}</>

  async function submit(event: FormEvent) {
    event.preventDefault()
    if ((await sha256(value)) === PASSWORD_SHA256) {
      localStorage.setItem(STORAGE_KEY, PASSWORD_SHA256)
      setUnlocked(true)
    } else {
      setError(true)
    }
  }

  return (
    <main className="password-gate">
      <form className="password-gate__form" onSubmit={submit}>
        <h1 className="password-gate__title">Horizon Power navigation prototype</h1>
        <p className="password-gate__text">Enter the password to continue.</p>
        <label className="password-gate__label" htmlFor="gate-password">
          Password
        </label>
        <input
          id="gate-password"
          className="password-gate__input"
          type="password"
          autoComplete="current-password"
          autoFocus
          value={value}
          aria-invalid={error}
          aria-describedby={error ? 'gate-error' : undefined}
          onChange={(e) => {
            setValue(e.target.value)
            setError(false)
          }}
        />
        {error && (
          <p id="gate-error" className="password-gate__error" role="alert">
            That password is not correct.
          </p>
        )}
        <button className="password-gate__button" type="submit">
          Unlock
        </button>
      </form>
    </main>
  )
}
