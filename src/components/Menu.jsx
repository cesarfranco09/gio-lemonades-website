import { MENU, PRICE, SIZE_OZ } from "../data/menu.js"
import { useCart } from "../store/cart.jsx"

function MenuCard({ item, index }) {
  const { add } = useCart()

  return (
    <article
      className="reveal group relative flex flex-col overflow-hidden rounded-[2rem] bg-white/70 p-4 shadow-[0_10px_40px_rgba(59,42,32,0.10)] backdrop-blur-sm transition-transform duration-500 hover:-translate-y-2"
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {/* flavor glow */}
      <div
        className="pointer-events-none absolute -inset-8 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at 50% 30%, ${item.glow}, transparent 70%)` }}
      />

      <div className="relative overflow-hidden rounded-[1.5rem]">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <span
          className="absolute left-3 top-3 rounded-full px-3 py-1 font-script text-lg text-white shadow"
          style={{ background: item.tint }}
        >
          {item.script}
        </span>
      </div>

      <div className="relative flex grow flex-col gap-2 px-2 pb-2 pt-4">
        <h3 className="font-display text-2xl font-bold leading-tight">{item.name}</h3>
        <p className="grow text-sm leading-relaxed text-ink-soft">{item.blurb}</p>

        <div className="mt-2 flex items-center justify-between">
          <span className="font-display text-xl font-black">
            ${PRICE}
            <span className="ml-1 align-middle font-body text-xs font-semibold text-ink-soft">
              / {SIZE_OZ}oz
            </span>
          </span>
          <button
            onClick={() => add(item.id)}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-cream transition-all hover:scale-105 hover:bg-pink-deep active:scale-95"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Menu() {
  return (
    <section id="menu" className="relative bg-cream px-5 py-24 sm:py-32">
      {/* soft sun wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 50% at 50% 0%, rgba(255,212,71,0.22), transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <header className="reveal mb-14 text-center">
          <span className="font-script text-3xl text-pink-deep">what’s in the pitcher</span>
          <h2 className="font-display relative mx-auto mt-1 w-fit text-[clamp(2.6rem,6vw,4.5rem)] font-black leading-none">
            Our Menu
            {/* yellow brush-stroke underline, echoing her IG menu poster */}
            <svg
              className="absolute -bottom-3 left-0 w-full"
              viewBox="0 0 300 18"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 12 C 60 4, 150 16, 296 8"
                stroke="#ffd447"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                opacity="0.85"
              />
            </svg>
          </h2>
          <p className="mt-8 text-ink-soft">
            Every cup is {SIZE_OZ} ounces, poured over ice, made to order.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MENU.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
