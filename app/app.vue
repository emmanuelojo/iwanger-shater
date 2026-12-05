<script setup lang="ts">
const {
  public: { siteUrl },
} = useRuntimeConfig();

const title = `${wedding.bride} & ${wedding.groom} · ${wedding.displayDate}`;
const description = `Together with their families, ${wedding.bride} & ${wedding.groom} request the pleasure of your company at ${wedding.venue.name}, ${wedding.venue.city}.`;
const image = `${siteUrl}/og.png`;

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
</script>

<template>
  <div class="min-h-screen bg-light-orange">
    <AppHeader />
    <main>
      <HeroSection />
      <ToastSection />
      <CountdownSection />
      <EventsSection />
      <HotelsSection />
      <!-- <RsvpSection /> -->
      <GiftsSection />
    </main>
    <AppFooter />
  </div>
</template>
