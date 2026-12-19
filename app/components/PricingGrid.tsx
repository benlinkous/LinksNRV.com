'use client'

import { useState } from 'react'
import { PLANS, mailto } from '../content'

export default function PricingGrid() {
  const [annual, setAnnual] = useState(true)

  return (
    <>
      <div role="group" aria-label="Billing period" className="inline-flex border border-white/15">
        {[
          { key: true, label: 'Annual' },
          { key: false, label: 'Monthly' },
        ].map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => setAnnual(opt.key)}
            aria-pressed={annual === opt.key}
            className={`label px-7 py-3 transition-colors ${
              annual === opt.key ? 'bg-rust text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-white/60">
        {annual
          ? 'Annual billing waives the build fee on every plan.'
          : 'Month to month. Cancel any time, with a one-time build fee.'}
      </p>

      <div className="mt-8 grid gap-px md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((p) => {
          const tier = annual ? p.annual : p.monthly
          return (
            <div
              key={p.name}
              className={`flex flex-col p-6 ${
                p.popular ? 'bg-forestdeep border-t-4 border-leaf' : 'bg-soil2'
              }`}
            >
              {p.popular && (
                <span className="label bg-forest border border-leaf text-white px-2 py-1 self-start mb-4">
                  Most Popular
                </span>
              )}
              <h3 className="text-white text-lg">{p.name}</h3>
              <p className="label text-white/50 mt-3">
                Build:{' '}
                <strong className="text-copper">
                  {tier.build === '$0' ? 'Free' : tier.build}
                </strong>
              </p>
              <p className="font-display font-extrabold text-copper text-4xl mt-1">
                <sup className="text-lg">$</sup>
                {tier.price}
              </p>
              <p className="label text-white/40 text-[0.6rem]">per month hosting</p>
              <ul className="mt-6 pt-6 border-t border-white/10 space-y-3 text-sm text-white/75 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="text-copper">→</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={mailto(p.subject)}
                className={`btn mt-8 text-center ${p.popular ? 'btn-green' : 'btn-ghost'}`}
              >
                {p.cta}
              </a>
            </div>
          )
        })}
      </div>
    </>
  )
}
