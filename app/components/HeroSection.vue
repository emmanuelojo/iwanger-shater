<!-- <script setup lang="ts">
const { bride, groom, displayDate, venue } = wedding;
</script>

<template>
  <section id="top" class="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-24 pb-16">
    Layered whites: soft light falling across the paper
    <div class="absolute inset-0 -z-10 bg-gradient-to-b from-milk via-pearl to-ivory" />
    <div
      class="absolute -left-1/4 -top-1/4 -z-10 h-[70vw] w-[70vw] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),transparent_65%)]"
    />
    <div
      class="absolute -bottom-1/3 -right-1/4 -z-10 h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(circle,rgba(239,233,223,0.9),transparent_65%)]"
    />

  
      Calla lily decoration. Export the lily as a transparent PNG/SVG from the
      invitation designer and drop in /public/images/lily-left.png.
      The .emboss-img class gives the blind-emboss look.
  
    <img
      src="/images/lily-left.png"
      alt=""
      aria-hidden="true"
      class="emboss-img pointer-events-none absolute -left-10 bottom-0 hidden w-48 opacity-90 sm:block md:-left-4 md:w-72 lg:w-96"
      onerror="this.style.display = 'none'"
    />
    <img
      src="/images/lily-right.png"
      alt=""
      aria-hidden="true"
      class="emboss-img pointer-events-none absolute -right-10 top-24 hidden w-40 opacity-90 sm:block md:-right-4 md:w-60 lg:w-80"
      onerror="this.style.display = 'none'"
    />

    Content
    <div class="relative mx-auto max-w-2xl text-center">
      <p class="eyebrow">Save the date</p>

      <div class="divider my-8" />

      <p class="eyebrow !text-ink/60">Together with their families</p>

      <h1 class="mt-8">
        <span class="foil block text-5xl tracking-[0.18em] sm:text-7xl md:text-8xl">
          {{ bride }}
        </span>
        <span class="my-2 block font-script text-4xl text-gold sm:text-5xl">and</span>
        <span class="foil block text-5xl tracking-[0.18em] sm:text-7xl md:text-8xl">
          {{ groom }}
        </span>
      </h1>

      <p class="eyebrow mx-auto mt-10 max-w-sm !text-ink/60 leading-loose">
        Request the pleasure of your company at their wedding celebration
      </p>

      <p class="foil mt-8 text-3xl tracking-[0.35em] sm:text-4xl">
        {{ displayDate }}
      </p>

      <p class="eyebrow mt-8 !text-ink/60 leading-loose">
        {{ venue.name }}<br />
        {{ venue.city }}, {{ venue.country }}
      </p>

      <p class="eyebrow mt-6 !text-[10px] !text-gold/80">Reception to follow</p>

      <div class="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a href="#rsvp" class="btn-gold">RSVP</a>
        <a href="#venue" class="btn-ghost">View venue</a>
      </div>
    </div>

    Scroll cue
    <a href="#venue" aria-label="Scroll down" class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
      <span class="block h-12 w-px animate-pulse bg-gradient-to-b from-gold/60 to-transparent" />
    </a>
  </section>
</template> -->

<script setup lang="ts">
const { bride, brideOtherNames, groom, groomOtherNames, displayDate, venue } = wedding;
</script>

<template>
  <section id="top" class="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-16 pt-24">
    <!-- Layered whites -->
    <div class="absolute inset-0 -z-10 bg-gradient-to-b from-milk via-pearl to-ivory" />
    <div
      class="absolute -left-1/4 -top-1/4 -z-10 h-[70vw] w-[70vw] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),transparent_65%)]"
    />
    <div
      class="absolute -bottom-1/3 -right-1/4 -z-10 h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(circle,rgba(239,233,223,0.9),transparent_65%)]"
    />

    <!-- Left lily cluster -->
    <div
      class="parallax pointer-events-none absolute -left-8 -bottom-10 w-36 opacity-50 sm:w-60 sm:opacity-100 md:-left-2 md:w-72 lg:w-96"
      style="--parallax: -80px"
      aria-hidden="true"
    >
      <div class="rise" style="--d: 900ms">
        <div class="sway relative">
          <CallaLily class="w-full" />
          <CallaLily class="absolute -right-1/4 bottom-0 w-3/4 rotate-[11deg]" />
        </div>
      </div>
    </div>

    <!-- Right lily -->
    <div
      class="parallax pointer-events-none absolute -right-8 top-24 w-28 opacity-40 sm:w-48 sm:opacity-100 md:-right-2 md:w-60 lg:w-72"
      style="--parallax: -40px"
      aria-hidden="true"
    >
      <div class="rise" style="--d: 1200ms">
        <div class="sway" style="animation-delay: -4s">
          <CallaLily flip class="w-full" />
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="relative mx-auto max-w-2xl text-center">
      <p class="eyebrow rise" style="--d: 100ms">Save the date</p>

      <div class="divider draw my-8" style="--d: 300ms" />

      <p class="eyebrow rise !text-dark-grey-brown" style="--d: 500ms">Together with their families</p>

      <h1 class="mt-8">
        <span class="foil rise flex items-center text-5xl tracking-[0.18em] sm:text-7xl md:text-8xl" style="--d: 700ms">
          {{ bride }}
          <span class="flex flex-nowrap tracking-[0.05em] text-[12px]">{{ brideOtherNames }}</span>
        </span>
        <span class="rise my-2 block font-script text-4xl text-gold sm:text-5xl" style="--d: 900ms">and</span>
        <span
          class="foil rise flex items-center text-5xl tracking-[0.18em] sm:text-7xl md:text-8xl"
          style="--d: 1050ms"
        >
          {{ groom }}
          <span class="flex flex-nowrap tracking-[0.18em] text-[12px]">{{ groomOtherNames }}</span>
        </span>
      </h1>

      <p class="eyebrow rise mx-auto mt-10 max-w-sm !text-dark-grey-brown leading-loose" style="--d: 1300ms">
        REQUEST THE PLEASURE OF YOUR PRESENCE AT THE CELEBRATION OF THEIR MARRIAGE
      </p>

      <p class="foil rise mt-8 text-3xl tracking-[0.35em] sm:text-4xl text-light-grey" style="--d: 1500ms">
        {{ displayDate }}
      </p>

      <p class="eyebrow rise mt-8 !text-dark-grey-brown leading-loose" style="--d: 1650ms">
        {{ venue.name }}<br />{{ venue.city }}, {{ venue.country }}
      </p>

      <p class="eyebrow rise mt-6 !text-[10px] !text-dark-grey-brown" style="--d: 1750ms">
        Reception follows after at the same location
      </p>

      <p class="eyebrow rise mt-6 !text-[14px] !text-dark-grey-brown" style="--d: 1750ms">Dress code: white</p>

      <div class="rise mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row" style="--d: 1900ms">
        <a href="#rsvp" class="btn-gold">RSVP</a>
        <a href="#events" class="btn-ghost">View events</a>
      </div>
    </div>

    <a href="#toast" aria-label="Scroll down" class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
      <span class="block h-12 w-px animate-pulse bg-gradient-to-b from-dark-grey-brown to-transparent" />
    </a>
  </section>
</template>
