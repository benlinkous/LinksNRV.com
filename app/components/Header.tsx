'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import Wordmark from './Wordmark'
import LogoMark from './LogoMark'
import { NAV } from '../content'

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-forest border-b-4 border-leaf">
      <div className="px-6 md:px-10 py-4 flex items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <LogoMark className="w-[3.45rem] h-9 shrink-0" />
          <span>
            <Wordmark className="text-3xl block" />
            <span className="block mt-1 text-[0.65rem] tracking-[0.2em] uppercase text-white/60">
              New River Valley, Virginia
            </span>
          </span>
        </Link>

        <div className="hidden lg:block text-right label text-white/50 leading-relaxed">
          Pulaski County · Floyd County
          <br />
          Montgomery County · Giles County · City of Radford
        </div>

        <button
          type="button"
          className="lg:hidden label text-white/80"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav className="hidden lg:flex border-t border-white/10">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`label px-5 py-3 border-r border-white/10 transition-colors ${
              pathname === item.href
                ? 'text-white bg-forestdeep'
                : item.accent
                  ? 'text-copper hover:text-white'
                  : 'text-white/80 hover:text-copper'
            }`}
          >
            {item.label}
          </Link>
        ))}
        <a
          href="https://benlinkous.com"
          target="_blank"
          rel="noopener noreferrer"
          className="label px-5 py-3 border-r border-white/10 text-white/80 hover:text-copper"
        >
          BenLinkous.com ↗
        </a>
      </nav>

      {open && (
        <nav className="lg:hidden border-t border-white/10 px-6 py-4 flex flex-col">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`label py-3 border-b border-white/10 ${
                item.accent ? 'text-copper' : 'text-white/80'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a href="https://benlinkous.com" className="label py-3 text-white/80">
            BenLinkous.com ↗
          </a>
        </nav>
      )}
    </header>
  )
}
