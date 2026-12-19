import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CountyBand from '../components/CountyBand'
import { SUBSTACK, TOPICS } from '../content'

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(TOPICS).map((topic) => ({ topic }))
}

type Props = { params: Promise<{ topic: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params
  const t = TOPICS[topic]
  return t ? { title: t.title, description: t.intro } : {}
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params
  const t = TOPICS[topic]
  if (!t) notFound()

  return (
    <>
      <section className="hero-bg">
        <div className="px-6 md:px-10 py-20 max-w-5xl">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="text-white mt-6">{t.title}</h1>
          <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-white/70">
            {t.intro}
          </p>
        </div>
      </section>

      <CountyBand />

      <section className="wrap py-20">
        <h2 className="text-ink text-2xl border-b-2 border-ink pb-4">Latest</h2>

        {t.posts.length > 0 ? (
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {t.posts.map((p) => (
              <li key={p.url} className="bg-white p-8">
                <p className="label text-copper">{p.date}</p>
                <a href={p.url} className="block font-serif font-bold text-2xl text-ink mt-2 hover:text-rust">
                  {p.title}
                </a>
                <p className="mt-3 leading-relaxed">{p.excerpt}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 bg-parchment p-10">
            <p className="label text-rust">Coming Soon</p>
            <p className="font-serif font-bold text-2xl text-ink mt-3">
              {t.series ? `The ${t.series} is on the way.` : 'Stories are on the way.'}
            </p>
            <p className="mt-3 max-w-xl leading-relaxed">
              In the meantime, more stories and experiences from around the valley are on Substack.
            </p>
            <a
              href={SUBSTACK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-dark mt-6"
            >
              More on Substack →
            </a>
          </div>
        )}
      </section>
    </>
  )
}
