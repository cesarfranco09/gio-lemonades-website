import CinematicScrub from "./CinematicScrub.jsx"

const pourLines = [
  {
    in: 0.05,
    out: 0.4,
    node: (
      <h2 className="font-display text-[clamp(2.2rem,6.5vw,5.5rem)] font-black leading-[0.95] text-cream drop-shadow-[0_4px_30px_rgba(59,42,32,0.55)]">
        Poured <em className="font-script font-normal text-sun">fresh</em>
        <br />
        every single cup.
      </h2>
    ),
  },
  {
    in: 0.55,
    out: 0.95,
    node: (
      <h2 className="font-display text-[clamp(2.2rem,6.5vw,5.5rem)] font-black leading-[0.95] text-cream drop-shadow-[0_4px_30px_rgba(59,42,32,0.55)]">
        Real fruit.
        <br />
        <em className="font-script font-normal text-pink">Zero shortcuts.</em>
      </h2>
    ),
  },
]

export default function PourReveal() {
  return (
    <CinematicScrub
      frameCount={179}
      framePath={(i) => `/frames/pour/frame_${String(i).padStart(4, "0")}.jpg`}
      lines={pourLines}
      scrollVh={420}
      bg="#2b1d14"
    />
  )
}
