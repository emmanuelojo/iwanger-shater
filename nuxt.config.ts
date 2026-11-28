export default defineNuxtConfig({
  compatibilityDate: "2025-01-01",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "@nuxtjs/google-fonts"],
  css: ["~/assets/css/main.css"],
  googleFonts: {
    families: {
      "Cormorant Garamond": [300, 400, 500, 600],
      "Pinyon Script": [400],
      Jost: [300, 400, 500],
    },
    display: "swap",
  },
  runtimeConfig: {
    // server only
    paystackSecretKey: "",
    rsvpWebhookUrl: "",
    public: {
      paystackPublicKey: "",
      siteUrl: "", // e.g. https://iwanger-shater.vercel.app
    },
  },
  app: {
    head: {
      title: "Iwanger & Shater",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#FAF8F4" },
        { name: "description", content: "Join us at Villa Astor, Lake Como on 17 October 2027." },
      ],
    },
  },
  typescript: { strict: true },
});
