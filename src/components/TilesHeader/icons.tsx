import type { TileIcon } from './types'

const PATHS: Record<TileIcon, string> = {
  bill: 'M7 3h7l4 4v14H7z M14 3v4h4 M9.5 12h5 M9.5 16h5',
  home: 'M4 11l8-7 8 7 M6 10v10h12V10 M10 20v-6h4v6',
  pin: 'M12 21s6-5.5 6-10a6 6 0 10-12 0c0 4.5 6 10 6 10z M12 11.5a2 2 0 100-4 2 2 0 000 4z',
  leaf: 'M5 19c0-8 5-13 14-14 0 9-5 14-13 14z M5 19l8-8',
  sun: 'M12 3v2 M12 19v2 M3 12h2 M19 12h2 M5.6 5.6L7 7 M17 17l1.4 1.4 M5.6 18.4L7 17 M17 7l1.4-1.4 M12 8a4 4 0 100 8 4 4 0 000-8z',
  help: 'M12 3a9 9 0 100 18 9 9 0 000-18z M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5 M12 17h.01',
  bolt: 'M13 3L5 13h6l-1 8 8-10h-6z',
  people: 'M9 11a3 3 0 100-6 3 3 0 000 6z M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6 M16 5.5a3 3 0 010 5.5 M18 14.5c1.8.8 3 2.6 3 5.5',
  briefcase: 'M4 8h16v11H4z M9 8V5h6v3 M4 13h16',
  plug: 'M9 3v5 M15 3v5 M6 8h12v3a6 6 0 01-12 0z M12 17v4',
  shield: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2 2 4-4',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14',
  doc: 'M7 3h7l4 4v14H7z M14 3v4h4',
}

export function TileIconSvg({ name, size = 32 }: { name: TileIcon; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
