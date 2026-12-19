import type { Metadata } from 'next'
import { Audiences, ChurchCallout, ReadyCta } from '../components/Sections'
import PricingGrid from '../components/PricingGrid'

export const metadata: Metadata = {
  title: 'Business Support',
  description:
    'Simple, affordable websites and hosting for NRV small businesses, nonprofits, and churches.',
}

export default function BusinessSupport() {
  return (
    <section className="dark-bg py-20 md:py-28">
      <div className="wrap">
        <p className="eyebrow">NRV Business Support Services</p>
        <h1 className="text-white mt-6">
          Local Websites.
          <br />
          <span className="text-leaf">Local Support.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-white/65">
          I build simple, affordable websites for{' '}
          <strong className="text-white font-medium">
            NRV small businesses, nonprofits, and churches
          </strong>{' '}
          — sites that work, do their job, and don't cost a fortune. I host them so you never have
          to think about it. You stay focused on your community. I handle the technology.
        </p>

        <div className="mt-14">
          <PricingGrid />
        </div>
        <div className="mt-12">
          <Audiences />
        </div>
        <div className="mt-12">
          <ChurchCallout />
        </div>
        <div className="mt-10">
          <ReadyCta />
        </div>
      </div>
    </section>
  )
}
