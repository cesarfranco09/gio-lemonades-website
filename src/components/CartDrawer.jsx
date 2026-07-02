import { useState } from "react"
import { ORDER_PHONE, PRICE, SIZE_OZ } from "../data/menu.js"
import { useCart } from "../store/cart.jsx"

/* Compose the plain-text order the buyer's own messaging app will send. */
function buildOrderMessage(lines, total, name) {
  const rows = lines.map((l) => `• ${l.qty}x ${l.name} (${SIZE_OZ}oz) — $${l.qty * PRICE}`)
  return [
    "🍋 New order for Miahs' Fresh Lemonade!",
    ...rows,
    `Total: $${total}`,
    name.trim() ? `Name: ${name.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n")
}

function smsHref(message) {
  // iOS uses "&body=", everything else "?body="
  const sep = /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "&" : "?"
  return `sms:${ORDER_PHONE}${sep}body=${encodeURIComponent(message)}`
}

function whatsappHref(message) {
  const digits = ORDER_PHONE.replace(/[^\d]/g, "")
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

function Stepper({ line, setQty }) {
  return (
    <div className="flex items-center gap-3 rounded-full bg-cream px-3 py-1.5">
      <button
        onClick={() => setQty(line.id, line.qty - 1)}
        className="h-7 w-7 rounded-full bg-white font-bold shadow-sm transition-transform active:scale-90"
        aria-label={`Remove one ${line.name}`}
      >
        −
      </button>
      <span className="w-5 text-center font-bold">{line.qty}</span>
      <button
        onClick={() => setQty(line.id, line.qty + 1)}
        className="h-7 w-7 rounded-full bg-sun font-bold shadow-sm transition-transform active:scale-90"
        aria-label={`Add one ${line.name}`}
      >
        +
      </button>
    </div>
  )
}

export default function CartDrawer() {
  const { lines, count, total, open, closeCart, setQty, clear } = useCart()
  const [name, setName] = useState("")

  const message = buildOrderMessage(lines, total, name)

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* backdrop */}
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* drawer */}
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Your order"
      >
        <header className="flex items-center justify-between border-b-2 border-ink/10 px-6 py-5">
          <h2 className="font-display text-2xl font-black">
            Your order <span className="font-script text-xl font-normal text-pink-deep">({count})</span>
          </h2>
          <button
            onClick={closeCart}
            className="h-10 w-10 rounded-full bg-white text-lg font-bold shadow transition-transform hover:scale-105 active:scale-95"
            aria-label="Close cart"
          >
            ✕
          </button>
        </header>

        <div className="grow overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <span className="text-5xl">🍋</span>
              <p className="font-display text-xl font-bold">Nothing in the cup yet</p>
              <p className="text-sm text-ink-soft">Add a lemonade from the menu to get started.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {lines.map((l) => (
                <li key={l.id} className="flex items-center gap-4 rounded-2xl bg-white/80 p-3 shadow-sm">
                  <img src={l.img} alt="" className="h-16 w-14 rounded-xl object-cover" />
                  <div className="grow">
                    <p className="font-display font-bold leading-tight">{l.name}</p>
                    <p className="text-sm text-ink-soft">
                      ${PRICE} · {SIZE_OZ}oz
                    </p>
                  </div>
                  <Stepper line={l} setQty={setQty} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="border-t-2 border-ink/10 px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-bold uppercase tracking-widest text-ink-soft">Total</span>
              <span className="font-display text-3xl font-black">${total}</span>
            </div>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name (optional)"
              className="mb-4 w-full rounded-full border-2 border-ink/15 bg-white px-5 py-3 outline-none transition-colors focus:border-pink"
            />

            <p className="mb-3 text-center text-xs text-ink-soft">
              Checkout opens your messaging app with the order ready to send.
            </p>
            <div className="flex gap-3">
              <a
                href={smsHref(message)}
                className="flex-1 rounded-full bg-ink py-3.5 text-center font-bold text-cream transition-transform hover:scale-[1.03] active:scale-95"
              >
                💬 Text order
              </a>
              <a
                href={whatsappHref(message)}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full bg-leaf py-3.5 text-center font-bold text-cream transition-transform hover:scale-[1.03] active:scale-95"
              >
                🟢 WhatsApp
              </a>
            </div>

            <button
              onClick={clear}
              className="mt-3 w-full text-center text-xs font-semibold text-ink-soft underline-offset-2 hover:underline"
            >
              Empty the cup
            </button>
          </footer>
        )}
      </aside>
    </div>
  )
}
