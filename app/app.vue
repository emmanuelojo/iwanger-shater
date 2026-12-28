<script setup lang="ts">
import DressCodeSection from "./components/DressCodeSection.vue";
import FAQsSection from "./components/FAQsSection.vue";
import StorySection from "./components/StorySection.vue";

const {
  public: { siteUrl },
} = useRuntimeConfig();

const title = `${wedding.bride} & ${wedding.groom} · ${wedding.displayDate}`;
const description = `Together with their families, ${wedding.bride} & ${wedding.groom} request the pleasure of your company at ${wedding.venue.name}, ${wedding.venue.city}.`;
const image = "https://res.cloudinary.com/dj3yahj56/image/upload/v1796682007/iwanger/logo_xwre3l.png"; // `${siteUrl}/og.png`;

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogUrl: siteUrl,
  ogImage: image,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: image,
});

useHead({ link: [{ rel: "canonical", href: siteUrl }] });
useHead({
  title: `Iwanger 🤍 DondoShater | We're Getting Married`,
  meta: [
    {
      name: "description",
      content:
        "Together with their families, Iwanger & DondoShater request the pleasure of your company at GIM Guest House, Kuje, Abuja, Nigeria.",
    },
    { property: "og:title", content: "Iwanger 🤍 DondoShater | Wedding Invitation" },
    {
      property: "og:description",
      content: "Join us in celebrating our love on March 13, 2027",
    },
    { property: "og:type", content: "website" },
    {
      property: "og:image:url",
      content: "https://res.cloudinary.com/dj3yahj56/image/upload/v1796682007/iwanger/logo_xwre3l.png",
    },
  ],
});
</script>

<template>
  <div class="min-h-screen bg-light-orange">
    <AppHeader />
    <main>
      <HeroSection />
      <ToastSection />
      <CountdownSection />
      <StorySection />
      <RsvpSection />
      <EventsSection />
      <HotelsSection />
      <FAQsSection />
      <GiftsSection />
      <DressCodeSection />
      <GallerySection />
    </main>
    <AppFooter />
  </div>
</template>
