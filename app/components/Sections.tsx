import Link from 'next/link'
import { AUDIENCES, COVERAGE, SERIES, SUBSTACK, mailto } from '../content'

/** Green "What We Cover" band — each card links to its topic page. */
export function WhatWeCover() {
  return (
    <section className="bg-forest py-20">
      <div className="wrap">
        <h2 className="text-white">What We Cover</h2>
        <p className="label text-white/50 mt-4">The New River Valley through local eyes</p>
        <div className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-5">
          {COVERAGE.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="bg-white/5 hover:bg-black/20 transition-colors p-7 text-center"
            >
              <div className="text-3xl">{c.icon}</div>
              <h3 className="text-white text-base mt-4">{c.name}</h3>
              <p className="text-sm text-white/60 mt-3 leading-relaxed">{c.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Sidebar from the Featured block: about-this-site + upcoming series. */
export function Sidebar() {
  return (
    <aside className="bg-parchment border-l border-tan/60 flex flex-col">
      <div className="p-7 border-b border-tan/60">
        <p className="label text-rust">About This Site</p>
        <h3 className="font-serif normal-case tracking-normal font-bold text-xl text-ink mt-3 leading-snug">
          Written from the ground up — not from a press release.
        </h3>
        <p className="text-sm mt-3 leading-relaxed">
          Every story here comes from personal experience, real conversations, and genuine
          investment in this region. No affiliate links. No sponsored content.
        </p>
      </div>
      <div className="p-7">
        <p className="label text-rust">On the Horizon</p>
        <ul className="mt-4 divide-y divide-tan/60">
          {SERIES.map((s) => (
            <li key={s.name} className="py-3">
              <p className="font-serif font-bold text-ink">{s.name}</p>
              <p className="text-xs mt-1">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto bg-tan p-7">
        <p className="label text-ink/70">Stories & Experiences</p>
        <a
          href={SUBSTACK}
          target="_blank"
          rel="noopener noreferrer"
          className="label text-rust hover:text-ink mt-2 inline-block"
        >
          More on Substack →
        </a>
      </div>
    </aside>
  )
}

/** The editor's letter card. */
export function EditorLetter() {
  return (
    <article className="bg-white">
      <div className="relative h-48 bg-forest overflow-hidden">
        <span className="absolute -right-4 -top-6 font-display font-extrabold text-[9rem] text-white/5 leading-none select-none">
          NRV
        </span>
        <span className="absolute left-8 bottom-6 label bg-rust text-white px-3 py-1">
          New River Valley · Community
        </span>
      </div>
      <div className="p-8 md:p-10">
        <p className="label text-copper">From the Editor</p>
        <h2 className="font-serif normal-case tracking-normal font-bold text-3xl text-ink mt-3">
          Why the NRV Is Worth Writing About
        </h2>
        <p className="mt-5 leading-relaxed">
          The New River Valley doesn&apos;t make many national headlines. It doesn&apos;t have a
          major airport or a famous skyline. What it has is something harder to manufacture —
          real communities, independent businesses, and people who chose to stay and build
          something here.
        </p>
        <p className="mt-4 leading-relaxed">
          I&apos;m one of those people. I grew up here, served in the Army, and came back. This
          site is my attempt to document what makes this region worth the attention it rarely
          gets.
        </p>
        <p className="label text-stone/70 mt-6">By Ben &ldquo;Link&rdquo; Linkous · Pulaski, Virginia</p>
      </div>
    </article>
  )
}

export function Audiences() {
  return (
    <div className="grid gap-px sm:grid-cols-2 xl:grid-cols-4">
      {AUDIENCES.map((a) => (
        <div key={a.name} className="bg-soil2 p-7 text-center">
          <div className="text-2xl">{a.icon}</div>
          <h3 className="text-white text-base mt-4">{a.name}</h3>
          <p className="text-sm text-white/55 mt-3 leading-relaxed">{a.text}</p>
        </div>
      ))}
    </div>
  )
}

export function ChurchCallout() {
  return (
    <div className="bg-soil2 border-l-4 border-copper p-8 flex gap-8 items-center">
      <div className="text-4xl hidden sm:block">⛪</div>
      <div>
        <h3 className="text-white text-xl">Special Support for NRV Churches & Faith Communities</h3>
        <p className="mt-3 text-white/65 leading-relaxed">
          Churches are the backbone of community life across Pulaski County, Floyd County,
          Montgomery County, Giles County, and the City of Radford. I offer{' '}
          <span className="text-copper">
            discounted and flexible pricing for churches and faith-based nonprofits
          </span>
          . Let&apos;s talk about what your congregation needs.
        </p>
      </div>
    </div>
  )
}

export function ReadyCta() {
  return (
    <div className="border border-white/15 p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div>
        <h3 className="text-white text-2xl">Ready to Get Your NRV Business Online?</h3>
        <p className="mt-2 text-white/60">
          No pressure. No sales pitch. Just a local conversation about what you need.
        </p>
      </div>
      <div className="flex flex-wrap gap-4">
        <a href={mailto('Website Inquiry')} className="btn btn-rust">
          Email Link →
        </a>
        <a
          href="https://nrvmanagedit.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          NRV Managed IT ↗
        </a>
      </div>
    </div>
  )
}
