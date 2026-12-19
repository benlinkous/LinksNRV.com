export const EMAIL = 'callmelink@benlinkous.com'
export const SUBSTACK = 'https://substack.com/@callmelink'

export const COUNTIES =
  'Pulaski County · Floyd County · Montgomery County · Giles County · City of Radford'

export const BEATS =
  'Mom & Pop Stores · Farm-to-Table · Local Restaurants · Main Street · Real Estate · Community Voices'

export const NAV = [
  { href: '/local-life', label: 'Local Life' },
  { href: '/food-farm', label: 'Food & Farm' },
  { href: '/main-street', label: 'Main Street' },
  { href: '/community', label: 'Community' },
  { href: '/real-estate', label: 'Real Estate' },
  { href: '/business-support', label: 'Business Support', accent: true },
  { href: '/about', label: 'About' },
]

/** "What We Cover" cards. `href` points at the topic page that covers it. */
export const COVERAGE = [
  {
    icon: '🏪',
    name: 'Mom & Pop',
    text: 'Independent stores, family businesses, and the people behind them',
    href: '/main-street',
  },
  {
    icon: '🌾',
    name: 'Farm to Table',
    text: 'Local producers, farmers markets, and kitchens sourcing close to home',
    href: '/food-farm',
  },
  {
    icon: '🍽️',
    name: 'Restaurants',
    text: 'Where to eat well in the NRV — and the stories behind the kitchens',
    href: '/food-farm',
  },
  {
    icon: '🏡',
    name: 'Real Estate',
    text: 'Housing, neighborhoods, and what it means to invest in this region',
    href: '/real-estate',
  },
  {
    icon: '🤝',
    name: 'Community',
    text: 'Events, collaboration, and the civic life that holds towns together',
    href: '/community',
  },
]

export const SERIES = [
  {
    name: 'Mom & Pop Spotlight Series',
    text: 'Profiles of the independent businesses that define our downtowns',
  },
  {
    name: 'Farm to Fork — NRV Edition',
    text: 'Local producers, farmers markets, and the restaurants sourcing locally',
  },
  {
    name: 'Real Estate & Staying Put',
    text: 'What it means to invest in a place — and what the NRV market looks like',
  },
]

/** One page per nav topic. Add stories to `posts` as they're written. */
export const TOPICS: Record<
  string,
  {
    title: string
    eyebrow: string
    intro: string
    series?: string
    posts: { title: string; date: string; excerpt: string; url: string }[]
  }
> = {
  'food-farm': {
    title: 'Food & Farm',
    eyebrow: 'Farm to Table · Restaurants',
    intro:
      'Local producers, farmers markets, and the kitchens sourcing close to home — plus where to eat well in the NRV and the stories behind the kitchens.',
    series: 'Farm to Fork — NRV Edition',
    posts: [],
  },
  'main-street': {
    title: 'Main Street',
    eyebrow: 'Mom & Pop',
    intro:
      'Independent stores, family businesses, and the people behind them — the businesses that define our downtowns.',
    series: 'Mom & Pop Spotlight Series',
    posts: [],
  },
  community: {
    title: 'Community',
    eyebrow: 'Community Voices',
    intro:
      'Events, collaboration, and the civic life that holds towns together across the New River Valley.',
    posts: [],
  },
  'real-estate': {
    title: 'Real Estate',
    eyebrow: 'Staying Put',
    intro:
      'Housing, neighborhoods, and what it means to invest in this region — and what the NRV market looks like.',
    series: 'Real Estate & Staying Put',
    posts: [],
  },
}

/** Prices match builtbylink.com. Annual billing waives the build fee. */
export const PLANS = [
  {
    name: 'Basic Landing',
    annual: { build: '$0', price: '25' },
    monthly: { build: '$50', price: '30' },
    cta: 'Get Started →',
    subject: 'Basic Landing Page Inquiry',
    features: [
      'One-page site',
      'Works on phones',
      'Your domain connected',
      'Free SSL certificate',
      'Hosting handled for you',
      'Contact info & social links',
    ],
  },
  {
    name: 'Basic Business',
    annual: { build: '$0', price: '35' },
    monthly: { build: '$100', price: '40' },
    cta: 'Get Started →',
    subject: 'Basic Business Website Inquiry',
    features: [
      'Multi-section homepage',
      'About, Services, Contact',
      'Working contact form',
      'Google Maps embed',
      'Social media links',
      'Free SSL & hosting handled',
    ],
  },
  {
    name: 'Professional',
    popular: true,
    annual: { build: '$0', price: '50' },
    monthly: { build: '$150', price: '55' },
    cta: 'Start Your Project →',
    subject: 'Professional Website Inquiry',
    features: [
      'Up to 5 pages',
      'Contact form & Google Maps',
      'Social media links',
      'Free SSL & hosting handled',
      'Priority support',
    ],
  },
  {
    name: 'Elite Pro',
    annual: { build: '$0', price: '60' },
    monthly: { build: '$250', price: '65' },
    cta: "Let's Talk →",
    subject: 'Elite Pro Website Inquiry',
    features: [
      'Up to 10 pages',
      'Online booking or scheduling',
      'Online store or donations',
      'Managed IT support available through NRV Managed IT',
      'Monthly maintenance & updates',
    ],
  },
]

export const AUDIENCES = [
  {
    icon: '🏪',
    name: 'Small Business',
    text: 'Restaurants, contractors, salons, retail — local businesses that need a professional presence',
  },
  {
    icon: '⛪',
    name: 'Churches',
    text: 'Congregation sites, event calendars, sermon archives, and donation pages for NRV faith communities',
  },
  {
    icon: '🤝',
    name: 'Nonprofits',
    text: 'Mission-driven organizations that need donor pages, volunteer sign-ups, and community outreach tools',
  },
  {
    icon: '💻',
    name: 'Managed IT',
    text: 'Ongoing technology support and IT consulting for NRV businesses via NRV Managed IT',
  },
]

export const SOCIALS = [
  { label: 'Substack', handle: '@callmelink', url: SUBSTACK },
  { label: 'LinkedIn', handle: 'benlinkous', url: 'https://linkedin.com/in/benlinkous' },
  { label: 'Threads', handle: '@benlinkous76', url: 'https://threads.net/@benlinkous76' },
  { label: 'Instagram', handle: 'benlinkous.76', url: 'https://instagram.com/benlinkous.76' },
  { label: 'Facebook', handle: 'ben.linkous.92', url: 'https://facebook.com/ben.linkous.92' },
  { label: 'Email', handle: EMAIL, url: `mailto:${EMAIL}` },
  { label: 'NRV Managed IT', handle: 'nrvmanagedit.com', url: 'https://nrvmanagedit.com' },
]

export function mailto(subject: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`
}
