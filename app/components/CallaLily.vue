<script setup lang="ts">
defineProps<{ flip?: boolean }>();
</script>

<template>
  <svg
    viewBox="0 0 200 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="emboss-img overflow-visible"
    :class="flip && '-scale-x-100'"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="lily-petal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FEFDFB" />
        <stop offset=".55" stop-color="#F5F1EA" />
        <stop offset="1" stop-color="#E7DFD2" />
      </linearGradient>
      <linearGradient id="lily-leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#F5F1EA" />
        <stop offset="1" stop-color="#E2D9CA" />
      </linearGradient>
    </defs>

    <!-- Leaf -->
    <path
      d="M101 392C62 372 30 330 22 270c40 22 70 66 79 122Z"
      fill="url(#lily-leaf)"
      stroke="#E7DFD2"
      stroke-width="1"
    />
    <path d="M98 384C76 352 52 316 30 280" stroke="#D6CAB6" stroke-width=".8" opacity=".7" />

    <!-- Stem -->
    <path d="M100 420C96 350 106 290 100 222" stroke="#E2D9CA" stroke-width="6" stroke-linecap="round" />
    <path d="M100 420C96 350 106 290 100 222" stroke="#FEFDFB" stroke-width="2" stroke-linecap="round" opacity=".8" />

    <!-- Spathe (the funnel-shaped petal) -->
    <path
      d="M100 224C66 208 44 162 50 112 54 72 80 40 120 22c-7 28 2 52 16 82 16 36 6 88-36 120Z"
      fill="url(#lily-petal)"
      stroke="#E7DFD2"
      stroke-width="1"
    />
    <!-- Inner fold and veins -->
    <path d="M100 224C88 172 94 110 120 22" stroke="#D6CAB6" stroke-width="1" opacity=".8" />
    <path d="M96 214C74 190 62 150 70 104" stroke="#E2D9CA" stroke-width=".8" />
    <path d="M98 218C80 196 72 160 80 116" stroke="#E2D9CA" stroke-width=".8" />
    <path d="M104 216C124 192 132 150 126 112" stroke="#E2D9CA" stroke-width=".8" />

    <!-- Spadix -->
    <path d="M101 192C100 160 108 134 114 130c6 10 2 40-10 66Z" fill="#E7DFD2" stroke="#D6CAB6" stroke-width=".8" />
  </svg>
</template>
