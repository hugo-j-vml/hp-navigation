import featuredPhoto from '../assets/nav/featured-photo.jpg'
import bikes from '../assets/promos/laverton-bikes-01.jpg'
import business from '../assets/promos/pilbara-photoshoot-2023-19-.jpg'
import concession from '../assets/promos/20231024_hp_dampier-nic_duncan-366.jpg'
import ev from '../assets/promos/1208-0445.jpg'
import plugInSolar from '../assets/promos/plug-in-solar-plug-on-solar-panel.png'
import regional from '../assets/promos/horizonpower_esperance_tenmilelagoon2_lr.jpg'
import safety from '../assets/promos/safety-fixed23.jpg'
import surcharge from '../assets/promos/pilot-vulnerable.jpg'
import logoUrl from '../assets/nav/logo.svg'
import type { CentredHeaderProps, FeaturedCard } from '../components/CentredHeader/types'

/** Everything the centred header needs except the IA tree and layout, which vary by variant. */
export const centredHeaderBase: Omit<CentredHeaderProps, 'items' | 'utilities' | 'minHeight' | 'featuredByHref'> = {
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
    danger: { title: 'Is anyone injured or in danger?', text: 'Call emergency now', phone: '000', phoneHref: 'tel:000' },
    cta: { title: 'Report a fault online', href: '/outages-and-safety/report-a-fault' },
  },
}

/**
 * Placeholder promo cards, written from the homepage panels, so the card
 * changes from menu to menu. Real cards will come from the CMS.
 */
const promos: Record<string, FeaturedCard> = {
  surcharges: {
    image: { src: surcharge, alt: '' },
    title: 'Removal of payment surcharges',
    summary:
      'From 1 October 2026 we’ll no longer apply a surcharge on payments using eftpos, Mastercard or Visa cards.',
    cta: { label: 'Find out more', href: '/news/removal-of-payment-surcharges' },
  },
  audit: {
    image: { src: business, alt: '' },
    title: 'Our free DIY energy audit for small business is now available',
    summary: 'Understand how your business uses energy, what is contributing to your bill and where you can save.',
    cta: { label: 'Start my DIY energy audit', href: '/business/energy-audit' },
  },
  concession: {
    image: { src: concession, alt: '' },
    title: 'Do you have a concession card?',
    summary: 'You could be eligible for rebates and subsidies that help reduce the cost of your energy bills.',
    cta: { label: 'Learn about concessions', href: '/bills/concessions' },
  },
  plugInSolar: {
    image: { src: plugInSolar, alt: '' },
    title: 'Plug-in solar and batteries',
    summary: 'See how plug-in solar and batteries could work for your home.',
    cta: { label: 'Read more', href: '/energy-solutions/plug-in-solar' },
  },
  bikes: {
    image: { src: bikes, alt: '' },
    title: 'New bikes deliver lasting community benefits in Cosmo Newberry',
    summary: 'A look at how a community program is keeping people connected in a remote community.',
    cta: { label: 'Read more', href: '/news/new-bikes-cosmo-newberry' },
  },
  safety: {
    image: { src: safety, alt: '' },
    title: 'We’ll always go the distance to keep you safe',
    summary: 'For your safety, call on us before working near powerlines.',
    cta: { label: 'Safety around powerlines', href: '/safety/powerlines' },
  },
  ev: {
    image: { src: ev, alt: '' },
    title: 'The future is electric',
    summary: 'Thinking about making the switch? Get the low down on all things electric vehicles.',
    cta: { label: 'Explore our EV hub', href: '/energy-hub/electric-vehicles' },
  },
  regional: {
    image: { src: regional, alt: '' },
    title: 'Empowering regional WA',
    summary: 'We’re investing in energy innovation to create regional jobs and greener, future-ready communities.',
    cta: { label: 'View projects', href: '/our-community/projects' },
  },
}

/** Which promo each menu shows, by level 1 href. The faults and outages item shows the emergency module instead. */
export const audienceFeatured: Record<string, FeaturedCard> = {
  '/home': promos.surcharges,
  '/business': promos.audit,
  '/contractors-and-installers': promos.plugInSolar,
  '/our-community': promos.bikes,
}

export const problemLedFeatured: Record<string, FeaturedCard> = {
  '/bills-and-my-account': promos.concession,
  '/connections-and-moving': promos.regional,
  '/energy-solutions': promos.plugInSolar,
  '/energy-hub': promos.ev,
  '/help-and-support': promos.safety,
  '/our-community-and-impact': promos.bikes,
}

/** The current site's IA: seven level 1 items, one of them (Faults & outages) is the emergency one. */
export const controlFeatured: Record<string, FeaturedCard> = {
  '/for-home': promos.concession,
  '/for-business': promos.audit,
  '/contractors-and-installers': promos.plugInSolar,
  '/help-and-support': promos.safety,
  '/your-community': promos.bikes,
  '/about-us': promos.regional,
}
