<template>
  <footer class="bg-milk">
    <div v-reveal class="mx-auto max-w-6xl px-6 py-16 text-center">
      <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/60">
        <span class="font-script text-2xl text-dark-grey-brown">I&nbsp;S</span>
      </span>
      <p class="foil mt-6 text-2xl tracking-[0.25em]">{{ wedding.bride }} &amp; {{ wedding.groom }}</p>
      <p class="eyebrow mt-3 !text-dark-grey-brown">{{ wedding.displayDate }} · {{ wedding.venue.city }}</p>

      <div id="rsvp" class="mt-6 space-y-2">
        <p>RSVP</p>

        <div class="flex flex-col gap-1">
          <a href="tel:+2348109913850" class="mx-auto w-fit flex items-center justify-center text-center text-sm">
            SAI: 08109913850
          </a>
          <a href="tel:+2348125487060" class="mx-auto w-fit flex items-center justify-center text-center text-sm">
            DOOSE: 08125487060
          </a>
        </div>
      </div>

      <div class="divider my-8" />
      <p class="text-xs uppercase tracking-widest text-ink/40">Made with 🤍 love</p>
    </div>
  </footer>
</template>
