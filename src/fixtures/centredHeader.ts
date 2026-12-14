import featuredPhoto from '../assets/nav/featured-photo.jpg'
import logoUrl from '../assets/nav/logo.svg'
import type { CentredHeaderProps } from '../components/CentredHeader/types'

/** Everything the centred header needs except the IA tree and layout, which vary by variant. */
export const centredHeaderBase: Omit<CentredHeaderProps, 'items' | 'utilities' | 'minHeight'> = {
  logo: { src: logoUrl, alt: 'Horizon Power', href: '/' },
  login: { title: 'Log in', href: '/login' },
  search: { title: 'Search', href: '/search' },
  // Placeholder card copied from the Figma frame.
  featured: {
    image: { src: featuredPhoto, alt: '' },
    title: 'Bright Horizons launches education program across regional schools',
    summary:
      'Praesent auctor quis ipsum vitae sollicit udin donec turpis felis, imperdiet a orci. Suspendisse potenti suspendisse.',
    cta: { label: 'Read more', href: '/your-community' },
  },
  emergency: {
    forHref: '/outages-and-safety',
    title: 'Power out or a safety emergency?',
    text: 'Call our faults and emergencies line.',
    phone: '13 23 51',
    phoneHref: 'tel:132351',
    cta: { title: 'Report a fault online', href: '/outages-and-safety/report-a-fault' },
  },
}
