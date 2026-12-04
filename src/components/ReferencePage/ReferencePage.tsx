import { useRef, useState } from 'react'
import './ReferencePage.css'

/**
 * Static snapshot of the current Horizon Power homepage (without its header),
 * shown under the navigation so menus can be judged in context. It lives in an
 * iframe so the site's own CSS cannot affect the header components. It is a
 * demo aid only and is not part of the header spec.
 */
export function ReferencePage() {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(1200)

  // Fit the frame to its content so the page scrolls as one, and keep it
  // fitted when the content reflows (for example when the window is resized).
  function fit() {
    const doc = frameRef.current?.contentDocument
    if (!doc) return
    const update = () => setHeight(doc.documentElement.scrollHeight)
    update()
    new ResizeObserver(update).observe(doc.documentElement)
  }

  return (
    <iframe
      ref={frameRef}
      className="reference-page"
      src={`${import.meta.env.BASE_URL}reference/home/index.html`}
      title="Reference page content (static snapshot)"
      style={{ height }}
      onLoad={fit}
      // Not part of the design: keep it out of the tab order and screen readers.
      inert
      aria-hidden="true"
    />
  )
}
