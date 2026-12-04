import type { HeaderProps } from '../components/Header/types'

/** Everything except the IA tree, shared by all variants in the demo. */
export const baseProps: Omit<HeaderProps, 'sections'> = {
  siteName: 'Site name',
  logoHref: '#',
  utilityLinks: [
    { title: 'Contact us', href: '#contact' },
    { title: 'Login', href: '#login' },
  ],
}
