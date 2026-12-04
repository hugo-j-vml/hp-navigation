import type { HeaderProps } from '../components/Header/types'

/**
 * Placeholder data only. Replaced by the real IA (option A / option B)
 * once the spreadsheets are converted.
 */
export const placeholder: HeaderProps = {
  siteName: 'Site name',
  logoHref: '#',
  utilityLinks: [
    { title: 'Contact us', href: '#contact' },
    { title: 'Login', href: '#login' },
  ],
  sections: [
    {
      title: 'Section one',
      href: '#one',
      links: [
        { title: 'Page 1.1', href: '#one-1' },
        { title: 'Page 1.2', href: '#one-2' },
        { title: 'Page 1.3', href: '#one-3' },
      ],
    },
    {
      title: 'Section two',
      href: '#two',
      links: [
        { title: 'Page 2.1', href: '#two-1' },
        { title: 'Page 2.2', href: '#two-2' },
      ],
    },
  ],
}
