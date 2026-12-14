import type { CSSProperties } from 'react'

/**
 * A bar icon drawn as a CSS mask filled with the current text colour, so it
 * follows the label's colour (navy, dark red on hover and while open) with no
 * second set of files. The SVGs are single-colour line art.
 */
export function Glyph({ src, width, height, className = '' }: { src: string; width: number; height: number; className?: string }) {
  const style = { '--glyph': `url("${src}")`, width, height } as CSSProperties
  return <span className={`simple-header__glyph ${className}`.trim()} style={style} aria-hidden="true" />
}
