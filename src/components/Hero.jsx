import CinematicScrub from "./CinematicScrub.jsx"
import { PRICE, SIZE_OZ } from "../data/menu.js"

const heroLines = [
  {
    in: 0.0,
    out: 0.34,
    node: (
      <h1 className="font-display text-[clamp(2.6rem,8vw,7rem)] font-black leading-[0.95] text-cream drop-shadow-[0_4px_30px_rgba(59,42,32,0.55)]">
        Fresh-squeezed
        <br />
        <em className="font-script font-normal text-sun">sunshine.</em>
      </h1>
    ),
  },
  {
    in: 0.36,
    out: 0.68,
    node: (
      <h1 className="font-display text-[clamp(2.4rem,7vw,6rem)] font-black leading-[0.95] text-cream drop-shadow-[0_4px_30px_rgba(59,42,32,0.55)]">
        Hand-made
        <br />
        by <em className="font-script font-normal text-pink">Miah.</em>
      </h1>
    ),
  },
  {
    in: 0.7,
    out: 1.0,
    node: (
      <h1 className="font-display text-[clamp(2.4rem,7vw,6rem)] font-black leading-[0.95] text-cream drop-shadow-[0_4px_30px_rgba(59,42,32,0.55)]">
        ${PRICE} <span className="font-script font-normal text-sun">·</span> {SIZE_OZ}oz
        <br />
        <em className="font-script font-normal text-sun">of summer.</em>
      </h1>
    ),
  },
]

export default function Hero() {
  return (
    <div id="top">
      <CinematicScrub
        frameCount={179}
        framePath={(i) => `/frames/hero/frame_${String(i).padStart(4, "0")}.jpg`}
        lines={heroLines}
        scrollVh={500}
        bg="#2b1d14"
      >
        {/* scroll hint */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-1 text-cream/90">
          <span className="font-script text-2xl">scroll for a sip</span>
          <span className="animate-bounce text-xl">▾</span>
        </div>
      </CinematicScrub>
    </div>
  )
}
