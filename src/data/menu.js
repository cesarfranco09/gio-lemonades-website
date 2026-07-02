/* ─────────────────────────────────────────────────────────────
   Miahs' Fresh Lemonade — menu + ordering config
   Swap ORDER_PHONE for the real number (keep the +countrycode).
   ───────────────────────────────────────────────────────────── */

export const ORDER_PHONE = "+15555555555"

export const INSTAGRAM_URL = "https://instagram.com/miahs.lemonade"

export const PRICE = 8
export const SIZE_OZ = 32

export const MENU = [
  {
    id: "classic",
    name: "Classic Lemonade",
    script: "the original",
    blurb: "Fresh-squeezed lemons, cane sugar, ice-cold sunshine. The one that started the stand.",
    img: "/img/classic.jpg",
    tint: "#ffd447",
    glow: "rgba(245, 179, 27, 0.35)",
  },
  {
    id: "strawberry",
    name: "Strawberry Lemonade",
    script: "the crowd favorite",
    blurb: "Muddled ripe strawberries swirled into classic lemonade. Pink, sweet, gone fast.",
    img: "/img/strawberry.jpg",
    tint: "#e85d9e",
    glow: "rgba(232, 93, 158, 0.35)",
  },
  {
    id: "watermelon",
    name: "Watermelon Limeade",
    script: "the juicy one",
    blurb: "Juicy watermelon pressed with zingy lime. Basically summer in a cup.",
    img: "/img/watermelon.jpg",
    tint: "#ff6f61",
    glow: "rgba(255, 111, 97, 0.35)",
  },
  {
    id: "cucumber",
    name: "Cucumber Mojito Mocktail",
    script: "the cool one",
    blurb: "Cool cucumber ribbons, fresh mint, a splash of fizz. Zero proof, all refresh.",
    img: "/img/cucumber.jpg",
    tint: "#4f8a4c",
    glow: "rgba(79, 138, 76, 0.3)",
  },
]
