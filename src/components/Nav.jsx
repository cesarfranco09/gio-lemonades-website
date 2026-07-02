import { useCart } from "../store/cart.jsx"

const LINKS = [
  { label: "Menu", target: "#menu" },
  { label: "Our Story", target: "#story" },
]

function scrollToSection(e, target) {
  e.preventDefault()
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: -80, duration: 1.6 })
  else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" })
}

export default function Nav() {
  const { count, openCart, bump } = useCart()

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-white/60 bg-cream/85 py-2 pl-6 pr-2 shadow-[0_4px_28px_rgba(59,42,32,0.14)] backdrop-blur-md">
        {/* wordmark */}
        <a
          href="#top"
          onClick={(e) => scrollToSection(e, "#top")}
          className="flex shrink-0 items-baseline gap-1.5"
        >
          <span className="font-script text-2xl leading-none text-pink-deep">Miahs’</span>
          <span className="font-display hidden text-sm font-semibold uppercase tracking-[0.18em] text-leaf sm:inline">
            fresh lemonade
          </span>
        </a>

        {/* links */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.target}
              href={l.target}
              onClick={(e) => scrollToSection(e, l.target)}
              className="group relative rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:text-pink-deep"
            >
              {l.label}
              <span className="absolute inset-x-4 -bottom-0.5 h-[3px] origin-left scale-x-0 rounded-full bg-sun transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <span className="ml-2 hidden rounded-full bg-blush px-3 py-1.5 font-script text-lg leading-none text-pink-deep lg:inline">
            $8 · 32oz
          </span>
        </div>

        {/* cart */}
        <button
          onClick={openCart}
          className="group relative flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-cream shadow-[0_4px_20px_rgba(59,42,32,0.25)] transition-transform hover:scale-105 active:scale-95"
          aria-label="Open cart"
        >
          <span className="text-lg leading-none">🍋</span>
          <span className="font-body text-sm font-bold tracking-wide">Cart</span>
          {count > 0 && (
            <span
              key={bump}
              className="badge-pop absolute -right-1.5 -top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-sun px-1.5 font-body text-xs font-extrabold text-ink shadow"
            >
              {count}
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}
