export default function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold uppercase tracking-wide leading-none ${className}`}>
      <span className="text-copper">Links</span>
      <span className="text-white">NRV</span>
    </span>
  )
}
