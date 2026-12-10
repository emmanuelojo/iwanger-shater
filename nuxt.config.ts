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
    paystackSecretKey: process.env.NUXT_PAYSTACK_SECRET_KEY,
    rsvpWebhookUrl: process.env.NUXT_RSVP_WEBHOOK_URL,
    rsvpWebhookSecret: process.env.NUXT_RSVP_SECRET,
    public: {
      paystackPublicKey: process.env.NUXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
      siteUrl: "https://iwanger-shater.vercel.app/",
    },
  },
  app: {
    head: {
      title: "Iwanger 🤍 DondoShater  | We're Getting Married",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#FAF8F4" },
        {
          name: "description",
          content:
            "Together with their families, Iwanger & DondoShater request the pleasure of your company at GIM Guest House, Kuje, Abuja, Nigeria.",
        },
      ],
      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "https://res.cloudinary.com/dj3yahj56/image/upload/v1796682007/iwanger/logo_xwre3l.png",
        },
      ],
    },
  },
  typescript: { strict: true },
});
