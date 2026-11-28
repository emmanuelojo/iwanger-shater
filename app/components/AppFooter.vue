<template>
  <footer class="bg-milk">
    <div v-reveal class="mx-auto max-w-6xl px-6 py-16 text-center">
      <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/60">
        <span class="font-script text-2xl text-gold">K&nbsp;J</span>
      </span>
      <p class="foil mt-6 text-2xl tracking-[0.25em]">{{ wedding.bride }} &amp; {{ wedding.groom }}</p>
      <p class="eyebrow mt-3 !text-ink/50">{{ wedding.displayDate }} · {{ wedding.venue.city }}</p>
      <div class="divider my-8" />
      <p class="text-xs uppercase tracking-widest text-ink/40">Made with 🤍 love</p>
    </div>
  </footer>
</template>
