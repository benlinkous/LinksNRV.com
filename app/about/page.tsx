import type { Metadata } from 'next'
import { SOCIALS } from '../content'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Ben "Link" Linkous — retired Army Master Sergeant who grew up in Pulaski, left, served, and came back.',
}

export default function About() {
  return (
    <section className="bg-parchment py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <div className="lg:pr-14 lg:border-r border-tan">
          <h1 className="text-ink text-5xl md:text-6xl">Written by Link</h1>
          <p className="mt-8 text-lg leading-relaxed">
            I&apos;m Ben Linkous — most people around here just call me{' '}
            <strong className="text-ink">Link</strong>. I&apos;m a retired Army Master Sergeant who
            grew up in Pulaski, left, served, and came back. The NRV is home in a way that&apos;s
            hard to explain until you&apos;ve been somewhere else long enough to miss it.
          </p>
          <p className="mt-5 text-lg leading-relaxed">
            I write about this region because I believe it deserves more attention than it gets. I
            also help NRV businesses, churches, and nonprofits get online and stay online — because
            a strong community needs a strong digital presence too.
          </p>
          <a
            href="https://benlinkous.com"
            target="_blank"
            rel="noopener noreferrer"
            className="label text-ink border-b border-ink inline-block mt-8 hover:text-rust hover:border-rust"
          >
            Full story at benlinkous.com →
          </a>
        </div>

        <div>
          <h2 className="text-ink text-xl border-b-2 border-ink pb-4">Find Link Online</h2>
          <ul className="divide-y divide-tan">
            {SOCIALS.map((s) => (
              <li key={s.label} className="flex justify-between gap-4 py-3">
                <span className="label text-stone text-[0.65rem]">{s.label}</span>
                <a
                  href={s.url}
                  target={s.url.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="label text-rust text-[0.65rem] hover:text-ink break-all text-right"
                >
                  {s.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
