<script setup lang="ts">
/**
 * k: 'press' → letterpress emphasis ("fountain of life")
 *    'glow'  → luminous emphasis ("light")
 *
 * Then spake Jesus again unto them, saying, I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life.
 */
const words: { w: string; k?: "press" | "glow" }[] = [
  { w: "Then" },
  { w: "spake" },
  { w: "Jesus" },
  { w: "again" },
  { w: "unto" },
  { w: "them," },
  { w: "saying," },
  { w: "I" },
  { w: "am" },
  { w: "the" },
  { w: "light", k: "glow" },
  { w: "of" },
  { w: "the" },
  { w: "world:", k: "glow" },
  { w: "he" },
  { w: "that" },
  { w: "followeth", k: "press" },
  { w: "me", k: "press" },
  { w: "shall" },
  { w: "not" },
  { w: "walk" },
  { w: "in" },
  { w: "darkness," },
  { w: "but" },
  { w: "shall" },
  { w: "have" },
  { w: "the" },
  { w: "light", k: "glow" },
  { w: "of" },
  { w: "life.", k: "glow" },
];

// Fixed values (not random) so server and client render identically
const motes = [
  { left: "8%", size: 6, delay: 0, dur: 11 },
  { left: "17%", size: 4, delay: 3.5, dur: 9 },
  { left: "26%", size: 8, delay: 6, dur: 13 },
  { left: "36%", size: 5, delay: 1.5, dur: 10 },
  { left: "47%", size: 7, delay: 8, dur: 12 },
  { left: "58%", size: 4, delay: 4.5, dur: 9.5 },
  { left: "67%", size: 6, delay: 2, dur: 11.5 },
  { left: "76%", size: 8, delay: 7, dur: 13 },
  { left: "85%", size: 5, delay: 5, dur: 10 },
  { left: "93%", size: 4, delay: 9, dur: 9 },
];

// A soft pool of light that follows the pointer (desktop only)
const root = ref<HTMLElement>();
function onMove(e: PointerEvent) {
  if (!root.value || e.pointerType !== "mouse") return;
  const r = root.value.getBoundingClientRect();
  root.value.style.setProperty("--mx", `${e.clientX - r.left}px`);
  root.value.style.setProperty("--my", `${e.clientY - r.top}px`);
}
</script>

<template>
  <section
    id="toast"
    ref="root"
    class="relative isolate overflow-hidden bg-gradient-to-b from-ivory via-cream/70 to-ivory"
    @pointermove="onMove"
  >
    <!-- ░░ Atmosphere (all decorative, low contrast) ░░ -->
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <!-- Light rays falling from the top -->
      <div class="toast-rays absolute inset-x-[-20%] top-0 h-[80%]" />

      <!-- Ripples spreading from behind the verse -->
      <svg
        class="absolute left-1/2 top-1/2 h-[140vw] max-h-[1100px] w-[140vw] max-w-[1100px] -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 800 800"
        fill="none"
      >
        <circle
          v-for="i in 5"
          :key="i"
          class="ripple"
          cx="400"
          cy="400"
          r="120"
          stroke="#FFFFFF"
          stroke-width="2"
          :style="{ animationDelay: `${(i - 1) * -2.4}s` }"
        />
        <circle
          v-for="i in 5"
          :key="`s${i}`"
          class="ripple"
          cx="400"
          cy="400"
          r="120"
          stroke="#D9D2C5"
          stroke-width="1"
          :style="{ animationDelay: `${(i - 1) * -2.4 - 0.12}s` }"
        />
      </svg>

      <!-- Halo behind the verse -->
      <div
        class="absolute left-1/2 top-1/2 h-[70%] w-[90%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(255,255,255,0.95),transparent_65%)]"
      />

      <!-- Pointer light -->
      <div class="toast-pointer absolute inset-0" />

      <!-- Rising motes -->
      <span
        v-for="(m, i) in motes"
        :key="i"
        class="mote absolute bottom-[-12px] rounded-full bg-chalk"
        :style="{
          left: m.left,
          width: `${m.size}px`,
          height: `${m.size}px`,
          animationDelay: `${m.delay}s`,
          animationDuration: `${m.dur}s`,
        }"
      />
    </div>

    <!-- ░░ Content ░░ -->
    <div class="mx-auto max-w-5xl px-6 py-28 text-center sm:py-40">
      <!-- Tier 1: THE VERSE -->
      <blockquote class="mx-auto mt-12 max-w-4xl sm:mt-16">
        <p
          class="font-display text-[2.1rem] font-light italic leading-[1.25] text-gold sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span
            v-for="(item, i) in words"
            :key="i"
            v-reveal="i * 90"
            class="inline-block pr-[0.28em]"
            :class="{ letterpress: item.k === 'press', 'light-word': item.k === 'glow' }"
            >{{ item.w }}</span
          >
        </p>

        <!-- Tier 2: the reference -->
        <footer v-reveal="1500" class="mt-10 flex items-center justify-center gap-5 sm:mt-14">
          <span class="h-px w-10 bg-gradient-to-r from-transparent to-gold-light/60 sm:w-20" />
          <cite class="font-display text-sm uppercase not-italic tracking-invite text-gold-dark sm:text-base">
            John 8:12
          </cite>
          <span class="h-px w-10 bg-gradient-to-l from-transparent to-gold-light/60 sm:w-20" />
        </footer>
      </blockquote>

      <!-- Tier 3: quiet closing line -->
      <!-- <div v-reveal="1700" class="mt-16 sm:mt-24">
        <p class="font-display text-lg italic text-ink/60 sm:text-xl">
          Raise a glass to love, to light, and to the life ahead.
        </p>
        <p class="eyebrow mt-6 !text-[11px] !text-gold-light">
          Love <span class="mx-2 opacity-60">·</span> Light <span class="mx-2 opacity-60">·</span> Life
        </p>
      </div> -->

      <!-- Tier 3: glasses + eyebrow -->
      <div v-reveal class="mx-auto mt-10 flex flex-col items-center">
        <svg
          viewBox="0 0 120 110"
          class="emboss-img h-14 w-14 text-gold-light"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <g class="glass glass-l">
            <path d="M28 14h24l-3 32c-.8 8-4.500 12-9 12s-8.200-4-9-12L28 14Z" />
            <path d="M40 58v34M30 92h20" />
          </g>
          <g class="glass glass-r">
            <path d="M68 14h24l-3 32c-.8 8-4.500 12-9 12s-8.200-4-9-12L68 14Z" />
            <path d="M80 58v34M70 92h20" />
          </g>
          <g class="spark" stroke-width="1.2">
            <path d="M60 6v10M55 11h10" />
          </g>
        </svg>
        <!-- <p class="eyebrow mt-5 !text-gold-light">A toast to the beginning</p> -->
      </div>
    </div>
  </section>
</template>
