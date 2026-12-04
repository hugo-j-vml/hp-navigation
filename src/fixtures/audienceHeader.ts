import featuredPhoto from '../assets/nav/featured-photo.jpg'
import logoUrl from '../assets/nav/logo.svg'
import type { AudienceHeaderProps } from '../components/AudienceHeader/types'
import { audience } from './ia/audience'

/**
 * Level 1 items of the audience-led IA that behave as audiences (the switcher
 * in the top row). Any other level 1 item is a shared menu item that appears
 * whichever audience is selected.
 */
const AUDIENCE_TITLES = ['For home', 'For business', 'For contractors & installers']

export const audienceHeaderProps: AudienceHeaderProps = {
  logo: { src: logoUrl, alt: 'Horizon Power', href: '/' },
  audiences: audience.filter((node) => AUDIENCE_TITLES.includes(node.title)),
  sharedSections: audience.filter((node) => !AUDIENCE_TITLES.includes(node.title)),
  login: { title: 'Log in', href: '/login' },
  support: { title: 'Support', href: '/support' },
  search: { title: 'Search', href: '/search' },
  region: { prompt: 'Select your region: ', value: 'Esperance', href: '/region' },
  // Placeholder card copied from the Figma frame.
  featured: {
    image: { src: featuredPhoto, alt: '' },
    title: 'Bright Horizons launches education program across regional schools',
    summary:
      'Praesent auctor quis ipsum vitae sollicit udin donec turpis felis, imperdiet a orci. Suspendisse potenti suspendisse.',
    cta: { label: 'Label', href: '/your-community' },
  },
}
