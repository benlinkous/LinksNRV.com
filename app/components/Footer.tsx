import Link from 'next/link'
import Wordmark from './Wordmark'
import LogoMark from './LogoMark'

export default function Footer() {
  return (
    <footer className="bg-soil border-t-4 border-rust">
      <div className="wrap py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <Link href="/" className="flex items-center gap-3">
          <LogoMark className="w-[3.2rem] h-8 shrink-0" />
          <span className="text-left">
            <Wordmark className="text-2xl block" />
            <span className="block mt-1 text-[0.6rem] tracking-[0.2em] uppercase text-white/40">
              New River Valley, Virginia
            </span>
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
