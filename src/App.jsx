import { useEffect } from "react"
import { useLenis } from "./hooks/useLenis.js"
import { CartProvider } from "./store/cart.jsx"
import Nav from "./components/Nav.jsx"
import Hero from "./components/Hero.jsx"
import Ticker from "./components/Ticker.jsx"
import Menu from "./components/Menu.jsx"
import PourReveal from "./components/PourReveal.jsx"
import Story from "./components/Story.jsx"
import Footer from "./components/Footer.jsx"
import CartDrawer from "./components/CartDrawer.jsx"

function useScrollReveals() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add("in")
          io.unobserve(e.target)
        })
      },
      { threshold: 0.2 }
    )
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useLenis()
  useScrollReveals()

  return (
    <CartProvider>
      <div className="grain">
        <Nav />
        <main>
          <Hero />
          <Ticker />
          <Menu />
          <PourReveal />
          <Story />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}
