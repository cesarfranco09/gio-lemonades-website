import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react"
import { MENU, PRICE } from "../data/menu.js"

const CartContext = createContext(null)

const STORAGE_KEY = "miahs-cart-v1"

/* state: { items: { [id]: qty }, open: bool } */
function reducer(state, action) {
  switch (action.type) {
    case "add": {
      const qty = (state.items[action.id] || 0) + 1
      return { ...state, items: { ...state.items, [action.id]: qty } }
    }
    case "setQty": {
      const items = { ...state.items }
      if (action.qty <= 0) delete items[action.id]
      else items[action.id] = action.qty
      return { ...state, items }
    }
    case "clear":
      return { ...state, items: {} }
    case "open":
      return { ...state, open: true }
    case "close":
      return { ...state, open: false }
    default:
      return state
  }
}

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const items = raw ? JSON.parse(raw) : {}
    // drop ids no longer on the menu
    const valid = Object.fromEntries(
      Object.entries(items).filter(([id, q]) => MENU.some((m) => m.id === id) && q > 0)
    )
    return { items: valid, open: false }
  } catch {
    return { items: {}, open: false }
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitial)
  const [bump, setBump] = useState(0)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
  }, [state.items])

  const value = useMemo(() => {
    const lines = MENU.filter((m) => state.items[m.id]).map((m) => ({
      ...m,
      qty: state.items[m.id],
    }))
    const count = lines.reduce((n, l) => n + l.qty, 0)
    const total = count * PRICE
    return {
      lines,
      count,
      total,
      open: state.open,
      bump,
      add: (id) => {
        dispatch({ type: "add", id })
        setBump((b) => b + 1)
      },
      setQty: (id, qty) => dispatch({ type: "setQty", id, qty }),
      clear: () => dispatch({ type: "clear" }),
      openCart: () => dispatch({ type: "open" }),
      closeCart: () => dispatch({ type: "close" }),
    }
  }, [state, bump])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>")
  return ctx
}
