const PHRASES = [
  "fresh-squeezed daily",
  "$8 · 32oz",
  "hand-made by Miah",
  "order by text",
  "ice cold",
  "@miahs.lemonade",
]

export default function Ticker() {
  const run = PHRASES.map((p, i) => (
    <span key={i} className="flex items-center gap-6 pr-6">
      <span className="font-display text-lg font-bold uppercase tracking-[0.2em]">{p}</span>
      <span className="text-xl">☀</span>
    </span>
  ))
  return (
    <div className="relative z-10 -rotate-1 overflow-hidden border-y-4 border-ink bg-sun py-3 text-ink shadow-[0_8px_30px_rgba(59,42,32,0.18)]">
      <div className="marquee-track">
        <div className="flex">{run}</div>
        <div className="flex" aria-hidden="true">{run}</div>
      </div>
    </div>
  )
}
