import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        // Light → deep: every value is a tint of white
        chalk: "#FFFFFF", // pure highlight
        milk: "#FEFDFB", // cards
        pearl: "#FAF8F4", // page
        ivory: "#F5F1EA", // alternate sections
        cream: "#EEE9DF", // pressed / inset
        linen: "#E6E0D5", // borders
        sand: "#D9D2C5", // stronger borders

        // "Shadow whites": the darkest tones, for text and fine lines
        gold: {
          DEFAULT: "#8A8275", // alias → stone
          light: "#B3AB9D",
          dark: "#6B6459",
        },
        ink: "#6E675C", // body text (≈5:1 on pearl)
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        script: ['"Pinyon Script"', "cursive"],
        body: ["Jost", "system-ui", "sans-serif"],
      },
      letterSpacing: { invite: "0.28em" },
      boxShadow: {
        // raised paper: white light top-left, soft warm shadow bottom-right
        emboss: "inset 0 1px 0 #fff, inset 0 -1px 2px rgba(110,100,85,.08), 0 10px 30px -12px rgba(110,100,85,.22)",
        paper: "0 1px 0 #fff inset, 0 20px 40px -24px rgba(110,100,85,.28)",
        // sunken paper
        pressed: "inset 0 2px 5px rgba(110,100,85,.22), 0 1px 0 #fff",
      },
    },
  },
};
