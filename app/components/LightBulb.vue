<script setup lang="ts">
defineProps<{ size?: number; delay?: number; lit?: boolean }>();
defineEmits<{ toggle: [event: MouseEvent] }>();
</script>

<template>
  <div class="relative" :style="{ width: `${size ?? 48}px` }">
    <!-- Halo (decorative, never catches taps) -->
    <span
      class="bulb-glow pointer-events-none absolute left-1/2 top-[62%] aspect-square w-[420%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,1)_0%,rgba(255,255,255,0.7)_22%,transparent_62%)]"
      :class="lit && 'is-lit'"
      :style="{ animationDelay: `${delay ?? 0}s` }"
    />

    <!-- One-time flash ring when switched on -->
    <span
      v-if="lit"
      class="bulb-flash pointer-events-none absolute left-1/2 top-[62%] aspect-square w-[260%] rounded-full border border-sand/70"
    />

    <button
      type="button"
      class="bulb-btn pointer-events-auto relative block w-full rounded-full"
      :class="lit && 'is-lit'"
      :aria-pressed="!!lit"
      :aria-label="lit ? 'Switch the light off' : 'Switch the light on'"
      @click="$emit('toggle', $event)"
    >
      <svg viewBox="0 0 60 76" fill="none" class="bulb-svg emboss-img block w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="bulb-glass" cx=".5" cy=".62" r=".6">
            <stop offset="0" stop-color="#FFFFFF" />
            <stop offset=".6" stop-color="#FEFDFB" />
            <stop offset="1" stop-color="#EEE9DF" />
          </radialGradient>
          <linearGradient id="bulb-socket" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#D9D2C5" />
            <stop offset=".5" stop-color="#F5F1EA" />
            <stop offset="1" stop-color="#CFC7B8" />
          </linearGradient>
        </defs>

        <!-- Sparkle rays (appear when lit) -->
        <g class="bulb-rays" stroke="#B3AB9D" stroke-width="1.2" stroke-linecap="round">
          <path d="M30 -8V-16" />
          <path d="M8 2L2 -4" />
          <path d="M52 2L58 -4" />
          <path d="M-8 30H-16" />
          <path d="M68 30H76" />
          <path d="M-2 56L-9 61" />
          <path d="M62 56L69 61" />
        </g>

        <!-- Glass -->
        <path
          d="M23 14H37C37 20 39 23 43 28C48 34 51 40 51 49A21 21 0 0 1 9 49C9 40 12 34 17 28C21 23 23 20 23 14Z"
          fill="url(#bulb-glass)"
          stroke="#D9D2C5"
          stroke-width="1.2"
        />
        <!-- "Off" shading: fades away when lit -->
        <path
          class="bulb-dim"
          d="M23 14H37C37 20 39 23 43 28C48 34 51 40 51 49A21 21 0 0 1 9 49C9 40 12 34 17 28C21 23 23 20 23 14Z"
          fill="#DDD6C9"
        />
        <!-- Highlight -->
        <path d="M16 46C16 40 19 35 23 31" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".95" />

        <!-- Filament -->
        <path d="M26 18L27 40M34 18L33 40" stroke="#B3AB9D" stroke-width=".9" />
        <path
          class="bulb-filament"
          d="M27 40L29 50L30 42L31 50L33 40"
          stroke="#8A8275"
          stroke-width="1.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- Socket -->
        <rect x="21" y="0" width="18" height="15" rx="2.5" fill="url(#bulb-socket)" stroke="#CFC7B8" stroke-width="1" />
        <path d="M21 5H39M21 9.5H39" stroke="#B3AB9D" stroke-width=".8" opacity=".8" />
      </svg>
    </button>
  </div>
</template>
