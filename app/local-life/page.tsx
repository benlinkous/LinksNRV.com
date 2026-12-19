import type { Metadata } from 'next'
import { EditorLetter, Sidebar, WhatWeCover } from '../components/Sections'

export const metadata: Metadata = {
  title: 'Local Life',
  description: 'Stories from the New River Valley, written by someone who lives here.',
}

export default function LocalLife() {
  return (
    <>
      <section className="hero-bg">
        <div className="px-6 md:px-10 py-20 max-w-5xl">
          <p className="eyebrow">Local Life · New River Valley</p>
          <h1 className="text-white mt-6">
            Stories From
            <br />
            <span className="text-leaf">Where We Live</span>
          </h1>
        </div>
      </section>

      <section className="wrap py-20">
        <div className="grid lg:grid-cols-[1.6fr_1fr] shadow-sm">
          <EditorLetter />
          <Sidebar />
        </div>
      </section>

      <WhatWeCover />
    </>
  )
}
