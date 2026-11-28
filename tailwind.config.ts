import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        milk: "#FEFDFB", // brightest, cards / highlights
        pearl: "#FAF8F4", // page background
        ivory: "#F5F1EA", // alternate sections
        cream: "#EFE9DF", // soft panels
        linen: "#E7DFD2", // borders, dividers
        sand: "#D6CAB6", // deeper accents
        gold: {
          DEFAULT: "#A88B5E", // the foil on the invitation
          light: "#C2A878",
          dark: "#8A6F45",
        },
        ink: "#5A4B38", // warm body text (never pure black)
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        script: ['"Pinyon Script"', "cursive"],
        body: ["Jost", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        invite: "0.28em", // the wide-tracked caps from the card
      },
      boxShadow: {
        // soft "pressed paper" feel
        emboss: "inset 0 1px 0 #fff, inset 0 -1px 2px rgba(138,111,69,.10), 0 10px 30px -12px rgba(138,111,69,.25)",
        paper: "0 1px 0 #fff inset, 0 20px 40px -24px rgba(138,111,69,.35)",
      },
    },
  },
};
