import Link from 'next/link'
import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer className="bg-soil border-t-4 border-rust">
      <div className="wrap py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <Link href="/">
          <Wordmark className="text-2xl block" />
          <span className="block mt-1 text-[0.6rem] tracking-[0.2em] uppercase text-white/40">
            New River Valley, Virginia
          </span>
        </Link>
        <p className="label text-white/40">
          © {new Date().getFullYear()} Ben Linkous · Pulaski, Virginia · Written locally
        </p>
        <a
          href="https://builtbylink.com"
          target="_blank"
          rel="noopener noreferrer"
          className="label text-copper hover:text-white"
        >
          Built by Link ↗
        </a>
      </div>
    </footer>
  )
}
