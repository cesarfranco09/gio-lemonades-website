import { useEffect, useRef } from "react"

/* ─────────────────────────────────────────────────────────────
   CinematicScrub — scroll-scrubbed canvas frame sequence.
   A tall section pins a full-viewport canvas; scroll progress
   picks which pre-extracted video frame to draw, so scrolling
   plays the clip forward and backward. Overlay copy lines fade
   through their own [in, out] progress windows.
   ───────────────────────────────────────────────────────────── */
export default function CinematicScrub({
  frameCount,
  framePath,
  lines = [],
  scrollVh = 500,
  bg = "#fff8ec",
  children,
}) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const lineRefs = useRef([])
  const frameRef = useRef(-1)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    const ctx = canvas.getContext("2d", { alpha: false })

    const images = []
    let firstDrawn = false
    for (let i = 0; i < frameCount; i++) {
      const img = new Image()
      img.src = framePath(i + 1)
      img.onload = () => {
        if (!firstDrawn && i === 0) {
          firstDrawn = true
          draw(0)
        }
      }
      images[i] = img
    }

    function draw(index) {
      const img = images[index]
      const cw = canvas.clientWidth
      const ch = canvas.clientHeight
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, cw, ch)
      if (!img?.complete || !img.naturalWidth) return
      const ir = img.naturalWidth / img.naturalHeight
      const cr = cw / ch
      let dw, dh, dx, dy
      if (ir > cr) {
        dh = ch
        dw = ch * ir
        dx = (cw - dw) / 2
        dy = 0
      } else {
        dw = cw
        dh = cw / ir
        dx = 0
        dy = (ch - dh) / 2
      }
      ctx.drawImage(img, dx, dy, dw, dh)
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(Math.max(frameRef.current, 0))
    }

    let lastP = -1
    function render() {
      const rect = section.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const scrollable = rect.height - window.innerHeight
      const p = Math.min(Math.max(-rect.top / scrollable, 0), 1)
      if (Math.abs(p - lastP) < 0.0004) return
      lastP = p

      const idx = Math.min(frameCount - 1, Math.floor(p * (frameCount - 1)))
      if (idx !== frameRef.current) {
        frameRef.current = idx
        draw(idx)
      }

      lineRefs.current.forEach((el, i) => {
        if (!el || !lines[i]) return
        const { in: a, out: b } = lines[i]
        // trapezoid: fade in/out over the window edges, hold at full in between
        const fade = (b - a) * 0.22
        let o = Math.min((p - a) / fade, (b - p) / fade, 1)
        o = Math.max(0, Math.min(1, o))
        el.style.opacity = o.toFixed(3)
        el.style.transform = `translateY(${(1 - o) * 28}px)`
      })
    }
    // rAF loop instead of scroll events — robust to any scroll source
    // (Lenis, native, programmatic). render() early-exits when offscreen
    // or when progress hasn't changed, so idle cost is one rect read.
    let rafId
    function loop() {
      render()
      rafId = requestAnimationFrame(loop)
    }

    resize()
    rafId = requestAnimationFrame(loop)
    window.addEventListener("resize", resize)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
    }
  }, [frameCount, framePath, lines, bg])

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${scrollVh}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden" style={{ background: bg }}>
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* warm cinematic vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 52%, rgba(59, 42, 32, 0.38) 100%)",
          }}
        />

        {/* overlay copy lines */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          {lines.map((l, i) => (
            <div
              key={i}
              ref={(el) => (lineRefs.current[i] = el)}
              className="absolute text-center opacity-0"
            >
              {l.node}
            </div>
          ))}
        </div>

        {children}
      </div>
    </section>
  )
}
