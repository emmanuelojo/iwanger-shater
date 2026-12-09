<template>
  <footer class="bg-milk">
    <div v-reveal class="mx-auto max-w-6xl px-6 py-16 text-center">
      <span class="mx-auto flex h-14 w-14 items-center justify-center">
        <img src="/images/logo.png" alt="" class="h-14 min-h-14 w-14 min-w-14" />
      </span>

      <p class="foil mt-6 text-gold text-2xl tracking-[0.25em]">{{ wedding.bride }} &amp; {{ wedding.groom }}</p>
      <p class="eyebrow mt-3 !text-dark-grey-brown">{{ wedding.displayDate }} · {{ wedding.venue.city }}</p>

      <div class="mt-6 space-y-2">
        <p>For more info, contact:</p>

        <div class="flex flex-col gap-1">
          <a href="tel:+2348109913850" class="mx-auto w-fit flex items-center justify-center text-center text-sm">
            SAI: 08109913850
          </a>
          <a href="tel:+2348125487060" class="mx-auto w-fit flex items-center justify-center text-center text-sm">
            DOOSE: 08125487060
          </a>
          <a href="tel:+2348039098763" class="mx-auto w-fit flex items-center justify-center text-center text-sm">
            KAMSHI: 08039098763
          </a>
        </div>
      </div>

      <div class="divider my-8" />

      <p class="tracking-widest text-gold">#FollowTheLight</p>

      <a
        href="https://jekon-dev.netlify.app/"
        target="_blank"
        class="mt-4 text-xs uppercase tracking-widest text-ink/40"
      >
        Made with <span class="animate-pulse">🤍</span>
      </a>
    </div>
  </footer>
</template>
