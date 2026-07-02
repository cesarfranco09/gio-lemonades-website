import { useEffect } from "react"
import Lenis from "lenis"

/* Smooth scroll for the whole page. Scrub sections read native scroll
   position each frame, so Lenis transparently drives them too. */
export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true })
    window.__lenis = lenis
    let rafId
    const raf = (t) => {
      lenis.raf(t)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
}
