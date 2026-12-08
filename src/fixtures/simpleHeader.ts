import logoUrl from '../assets/nav/logo.svg'
import type { SimpleHeaderProps } from '../components/SimpleHeader/types'

/** Everything the simple header needs except the IA tree, which varies by variant. */
export const simpleHeaderBase: Omit<SimpleHeaderProps, 'sections'> = {
  logo: { src: logoUrl, alt: 'Horizon Power', href: '/' },
  menuLabel: 'Menu',
  login: { title: 'Log in', href: '/login' },
  search: { title: 'Search', href: '/search' },
  outages: { title: 'Faults & outages: 13 23 51', shortTitle: 'Outages', href: '/faults-outages' },
}
