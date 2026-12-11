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
const { bride, groom, displayDate, venue } = wedding;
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

    <!-- Pendant lights -->
    <HangingLights
      class="left-2 sm:left-10 lg:left-24"
      :bulbs="[
        { length: 70, size: 34, delay: 0 },
        { length: 170, size: 48, delay: -2.2, hideOnMobile: true },
        { length: 110, size: 38, delay: -4.1, hideOnMobile: true },
      ]"
    />
    <HangingLights
      class="right-2 sm:right-10 lg:right-24"
      :bulbs="[
        { length: 120, size: 38, delay: -1.3, hideOnMobile: true },
        { length: 190, size: 50, delay: -3.4, hideOnMobile: true },
        { length: 80, size: 34, delay: -5.2 },
      ]"
    />

    <!-- Content -->
    <div class="relative mx-auto max-w-2xl text-center">
      <p class="eyebrow rise" style="--d: 100ms">The families of</p>

      <h1 class="mt-2">
        <span
          class="foil rise flex items-center justify-center tracking-[0.18em] text-gold text-base md:text-2xl font-bold"
          style="--d: 150ms"
        >
          Hon. Jacob & Mrs. Grace Adzer
        </span>

        <span class="rise my-2 block font-script text-gold sm:text-2xl" style="--d: 200ms"> & </span>

        <span
          class="foil rise flex items-center justify-center tracking-[0.18em] text-gold text-base md:text-2xl font-bold"
          style="--d: 250ms"
        >
          Rev. Dondo & Mrs. Charity Iorlamen
        </span>
      </h1>

      <p class="eyebrow rise mt-4" style="--d: 300ms">Together with the CAPRO Family</p>

      <p class="eyebrow rise mt-10" style="--d: 350ms">Request your presencee at the wedding</p>
      <p class="eyebrow rise" style="--d: 400ms">solemnization of their children</p>

      <!-- <div class="divider draw my-8" style="--d: 300ms" /> -->
      <!-- <p class="eyebrow rise !text-dark-grey-brown" style="--d: 500ms">Together with their families</p> -->

      <h1 class="mt-8">
        <span
          class="foil rise flex items-center justify-center tracking-[0.18em] text-gold text-4xl sm:text-7xl md:text-8xl"
          style="--d: 700ms"
        >
          {{ bride }}
        </span>

        <span class="rise my-2 block font-script text-4xl text-gold sm:text-5xl" style="--d: 900ms"> and </span>

        <span
          class="foil rise flex items-center justify-center tracking-[0.18em] text-gold text-4xl sm:text-7xl md:text-8xl"
          style="--d: 1050ms"
        >
          {{ groom }}
        </span>
      </h1>

      <!-- <p class="eyebrow rise mx-auto mt-10 max-w-sm !text-dark-grey-brown leading-loose" style="--d: 1300ms">
        REQUEST THE PLEASURE OF YOUR PRESENCE AT THE CELEBRATION OF THEIR MARRIAGE
      </p> -->

      <p class="foil rise mt-8 text-3xl tracking-[0.35em] sm:text-4xl text-gold/30" style="--d: 1500ms">
        SAT {{ displayDate }}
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
