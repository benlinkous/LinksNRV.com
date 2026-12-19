import { BEATS, COUNTIES } from '../content'

export default function CountyBand() {
  return (
    <div className="bg-rust">
      <div className="px-6 md:px-10 py-3 flex flex-wrap items-center gap-x-10 gap-y-2">
        <span className="label bg-white/15 text-white px-3 py-1">NRV</span>
        <span className="label text-white/90">{COUNTIES}</span>
        <span className="label text-white/90 hidden xl:inline">{BEATS}</span>
      </div>
    </div>
  )
}
