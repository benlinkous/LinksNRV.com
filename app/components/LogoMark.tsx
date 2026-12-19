// Shared "two chain links" mark — the Built by Link / LINKS family logo.
// Drop into app/components/LogoMark.tsx on any site. Shape never changes;
// only the two colors do, so it reads on dark or light backgrounds.
//
//   <LogoMark className="w-[3.2rem] h-8" />                      // Built by Link default (dark bg)
//   <LogoMark className="w-[3.2rem] h-8" back="#1E293B" />       // on a light background

type Props = {
  className?: string
  front?: string // left link + the woven-over arc
  back?: string  // right link
  label?: string
}

export default function LogoMark({
  className = '',
  front = '#C87533',
  back = '#F5F0E8',
  label = 'LinksNRV',
}: Props) {
  return (
    <svg viewBox="0 0 98 64" className={className} role="img" aria-label={label} fill="none">
      <g strokeWidth="6.5">
        <ellipse cx="30" cy="32" rx="26" ry="19" stroke={front} />
        <ellipse cx="68" cy="32" rx="26" ry="19" stroke={back} />
        <path d="M49 19.03 A26 19 0 0 1 56 32" stroke={front} strokeLinecap="round" />
      </g>
    </svg>
  )
}
