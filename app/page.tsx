import Link from 'next/link'
import CountyBand from './components/CountyBand'
import { EditorLetter, Sidebar, WhatWeCover } from './components/Sections'
import { SUBSTACK } from './content'

export default function Home() {
  return (
    <>
      <section className="hero-bg">
        <div className="px-6 md:px-10 py-24 md:py-32 max-w-5xl">
          <p className="eyebrow">Local Life · New River Valley</p>
          <h1 className="text-white mt-6">
            The NRV is
            <br />
            <span className="text-leaf">Worth Staying For</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-white/70">
            Written by someone who lives here. Celebrating the mom and pop stores, farm-to-table
            kitchens, local businesses, and the neighbors who make the New River Valley something
            worth building.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/local-life" className="btn btn-green">
              Read the Stories
            </Link>
            <a href={SUBSTACK} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Subscribe on Substack
            </a>
            <Link href="/business-support" className="btn btn-rust">
              Business Support →
            </Link>
          </div>
        </div>
      </section>

      <CountyBand />

      <section className="wrap py-20">
        <h2 className="text-ink text-2xl border-b-2 border-ink pb-4">Featured</h2>
        <div className="mt-8 grid lg:grid-cols-[1.6fr_1fr] shadow-sm">
          <EditorLetter />
          <Sidebar />
        </div>
      </section>

      <WhatWeCover />

      <section className="dark-bg py-20">
        <div className="wrap flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="eyebrow">NRV Business Support Services</p>
            <h2 className="text-white mt-5">
              Local Websites.
              <br />
              <span className="text-leaf">Local Support.</span>
            </h2>
            <p className="mt-6 max-w-xl text-white/65 leading-relaxed">
              I build simple, affordable websites for{' '}
              <strong className="text-white font-medium">
                NRV small businesses, nonprofits, and churches
              </strong>{' '}
              — and host them so you never have to think about it.
            </p>
          </div>
          <Link href="/business-support" className="btn btn-rust self-start md:self-auto">
            See Plans & Pricing →
          </Link>
        </div>
      </section>
    </>
  )
}
