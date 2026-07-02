import { useEffect, useRef } from "react"
import { INSTAGRAM_URL, SIZE_OZ } from "../data/menu.js"

function Stat({ value, suffix, label }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const dur = 1400
        const t0 = performance.now()
        const step = (t) => {
          const k = Math.min((t - t0) / dur, 1)
          const eased = 1 - Math.pow(1 - k, 3)
          el.textContent = Math.round(value * eased) + suffix
          if (k < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [value, suffix])

  return (
    <div className="reveal flex flex-col items-center gap-1">
      <span ref={ref} className="font-display text-5xl font-black text-pink-deep sm:text-6xl">
        0{suffix}
      </span>
      <span className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-soft">
        {label}
      </span>
    </div>
  )
}

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-blush px-5 py-24 sm:py-32">
      {/* rotating sun rays */}
      <svg
        className="slow-spin pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] opacity-20"
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x="97"
            y="8"
            width="6"
            height="52"
            rx="3"
            fill="#f5b31b"
            transform={`rotate(${i * 30} 100 100)`}
          />
        ))}
        <circle cx="100" cy="100" r="30" fill="#ffd447" />
      </svg>

      <span className="float-drift pointer-events-none absolute left-8 top-16 text-5xl opacity-60" aria-hidden="true">🍋</span>
      <span className="float-drift pointer-events-none absolute bottom-20 right-10 text-5xl opacity-60" style={{ animationDelay: "-3s" }} aria-hidden="true">🍓</span>

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="reveal font-script block text-3xl text-leaf">the story</span>
        <h2 className="reveal font-display mt-2 text-[clamp(2.2rem,5.5vw,3.8rem)] font-black leading-tight">
          One girl, a yellow table,
          <br />
          and a <em className="font-script font-normal text-pink-deep">really</em> good recipe.
        </h2>
        <p className="reveal mx-auto mt-6 max-w-xl leading-relaxed text-ink-soft">
          Miahs’ Fresh Lemonade started as a neighborhood stand under a white umbrella — real
          lemons, real fruit, squeezed the same morning you drink it. Now you can skip the walk
          and order straight from your phone. Same recipe, same love, same little stand.
        </p>

        <div className="mt-14 grid grid-cols-3 gap-6">
          <Stat value={100} suffix="%" label="fresh-squeezed" />
          <Stat value={SIZE_OZ} suffix="oz" label="every cup" />
          <Stat value={4} suffix="" label="signature flavors" />
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="reveal mt-14 inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-bold transition-all hover:bg-ink hover:text-cream"
        >
          Follow <span className="font-script text-xl">@miahs.lemonade</span> ↗
        </a>
      </div>
    </section>
  )
}
