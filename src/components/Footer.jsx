import { INSTAGRAM_URL, PRICE, SIZE_OZ } from "../data/menu.js"
import { useCart } from "../store/cart.jsx"

export default function Footer() {
  const { openCart } = useCart()

  return (
    <footer className="relative overflow-hidden bg-ink px-5 pb-10 pt-24 text-cream">
      {/* sun glow rising from the bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 100%, rgba(255,212,71,0.28), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="font-script text-4xl text-sun">thirsty?</span>
        <h2 className="font-display mt-2 text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-none">
          Order your cup
          <br />
          of sunshine.
        </h2>
        <p className="mt-4 text-cream/70">
          ${PRICE} · {SIZE_OZ}oz · by text or WhatsApp — ready when you walk up.
        </p>
        <button
          onClick={openCart}
          className="mt-8 rounded-full bg-sun px-10 py-4 font-display text-lg font-black text-ink shadow-[0_8px_40px_rgba(255,212,71,0.4)] transition-transform hover:scale-105 active:scale-95"
        >
          Order now 🍋
        </button>

        <div className="mt-20 flex flex-col items-center gap-2 border-t border-cream/15 pt-8 text-sm text-cream/50">
          <p>
            <span className="font-script text-lg text-cream/80">Miahs’</span> fresh lemonade ·{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-sun hover:underline">
              @miahs.lemonade
            </a>
          </p>
          <p>made with 💗 and real lemons</p>
        </div>
      </div>
    </footer>
  )
}
