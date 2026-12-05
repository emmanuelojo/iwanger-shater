import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        "dark-grey-brown": "#432a11",
        "light-yellow": "#Fdfdfc",
        "light-orange": "#F4f3f0",
        "light-grey": "#E7e6e4",
        grey: "#969493",
        "light-grey-2": "#B5b4b3",
        "light-orange-2": "#E8d7d7",
        "light-orange-3": "#F3ece6",
        "light-orange-4": "#D9cfc5",
        "light-orange-5": "#Fcfaf7",
        "pastel-grey-orange": "#C4b7ab",
        white: "#Fefefe",
        "light-orange-6": "#E8e2dd",
        "grey-orange": "#Afa59a",
        "grey-orange-2": "#9a8f83",
        "pastel-grey-orange-2": "#C9c0b6",
        "light-orange-7": "#Efe8e1",
        // "#Fefdfb",
        // "#Bfb3a6",
        // "#D9cfc6",
        // "#A59889",
        // "#Ece5df",
        // "#Fdfcf9",
        // "#D1cac0",
        // "#Aba398",
        // "#847b70",

        // "#010101",
        // "#747474",
        // "#353535",
        // "#B8b8b8",
        // "#E1e2e1",
        // "#C1bcb1",
        // "#71604b",
        // "#988c7b",
        // "#47341f",

        // Light → deep: every value is a tint of white
        chalk: "#FFFFFF", // pure highlight
        milk: "#FEFDFB", // cards
        pearl: "#f4f3f0", // page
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
