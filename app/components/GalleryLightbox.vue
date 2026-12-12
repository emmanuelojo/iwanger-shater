<script setup lang="ts">
import type { GalleryItem } from "~/utils/gallery";

const props = defineProps<{ items: GalleryItem[]; index: number | null }>();
const emit = defineEmits<{ close: []; "update:index": [value: number] }>();

const root = ref<HTMLElement>();
const strip = ref<HTMLElement>();
const dir = ref<1 | -1>(1);
const loaded = ref(false);
const errored = ref(false);
const playing = ref(false);

const current = computed(() => (props.index === null ? null : (props.items[props.index] ?? null)));
const isOpen = computed(() => !!current.value);
const pad = (n: number) => String(n).padStart(2, "0");

let lastFocus: HTMLElement | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

function go(step: number) {
  if (props.index === null) return;
  const n = props.items.length;
  dir.value = step > 0 ? 1 : -1;
  emit("update:index", (props.index + step + n) % n);
}
function jump(i: number) {
  if (props.index === null || i === props.index) return;
  dir.value = i > props.index ? 1 : -1;
  emit("update:index", i);
}

function onKey(e: KeyboardEvent) {
  if (e.key === "Escape") emit("close");
  else if (e.key === "ArrowRight") go(1);
  else if (e.key === "ArrowLeft") go(-1);
}

/* Open / close side effects */
watch(isOpen, (open) => {
  if (open) {
    lastFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    nextTick(() => root.value?.querySelector<HTMLElement>("[data-close]")?.focus());
  } else {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", onKey);
    playing.value = false;
    lastFocus?.focus?.();
  }
});

/* Each slide: reset loader, preload neighbours, centre the thumbnail */
watch(
  () => props.index,
  async (i) => {
    loaded.value = false;
    errored.value = false;
    if (i === null) return;
    for (const d of [1, -1]) {
      const n = props.items[(i + d + props.items.length) % props.items.length];
      if (n) new Image().src = n.src;
    }
    await nextTick();
    strip.value
      ?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  },
  { immediate: true },
);

/* Slideshow */
watch([playing, () => props.index], () => {
  clearTimeout(timer);
  if (playing.value && isOpen.value) timer = setTimeout(() => go(1), 5000);
});

/* Swipe */
let sx = 0;
let sy = 0;
const down = (e: PointerEvent) => {
  sx = e.clientX;
  sy = e.clientY;
};
function up(e: PointerEvent) {
  const dx = e.clientX - sx;
  const dy = e.clientY - sy;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
}

/* Pointer light */
function onMove(e: PointerEvent) {
  if (e.pointerType !== "mouse" || !root.value) return;
  root.value.style.setProperty("--mx", `${e.clientX}px`);
  root.value.style.setProperty("--my", `${e.clientY}px`);
}

onBeforeUnmount(() => {
  clearTimeout(timer);
  document.body.style.overflow = "";
  window.removeEventListener("keydown", onKey);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="lb">
      <div
        v-if="current"
        ref="root"
        class="fixed inset-0 z-[70] flex flex-col"
        role="dialog"
        aria-modal="true"
        :aria-label="`Photo ${(index ?? 0) + 1} of ${items.length}`"
        @pointermove="onMove"
      >
        <!-- Backdrop + moving light -->
        <div class="absolute inset-0 bg-pearl/95 backdrop-blur-xl" @click="emit('close')" />
        <div class="lb-light pointer-events-none absolute inset-0" />

        <!-- Slideshow progress -->
        <span
          v-if="playing"
          :key="current.id"
          class="lb-progress absolute inset-x-0 top-0 z-20 h-0.5 bg-gold-light/70"
          aria-hidden="true"
        />

        <!-- Top bar -->
        <div class="relative z-10 flex items-center justify-between px-4 py-4 sm:px-8">
          <p class="foil text-xl">
            {{ pad((index ?? 0) + 1) }}<span class="text-gold-light"> / {{ pad(items.length) }}</span>
          </p>

          <div class="flex items-center gap-3">
            <button
              type="button"
              class="icon-btn"
              :aria-label="playing ? 'Pause slideshow' : 'Play slideshow'"
              @click="playing = !playing"
            >
              <svg v-if="!playing" viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
                <path d="M8 5v14l11-7L8 5Z" />
              </svg>
              <svg v-else viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
                <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
              </svg>
            </button>
            <a :href="current.src" download class="icon-btn" aria-label="Download photo">
              <svg
                viewBox="0 0 24 24"
                class="h-4 w-4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
              </svg>
            </a>
            <button type="button" class="icon-btn" data-close aria-label="Close gallery" @click="emit('close')">
              <svg
                viewBox="0 0 24 24"
                class="h-4 w-4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Stage -->
        <div
          class="relative z-10 flex min-h-0 flex-1 items-center justify-center px-3 [touch-action:pan-y] sm:px-24"
          @pointerdown="down"
          @pointerup="up"
          @click.self="emit('close')"
        >
          <button
            type="button"
            class="icon-btn absolute left-2 top-1/2 z-10 -translate-y-1/2 !bg-milk/80 sm:left-6"
            aria-label="Previous photo"
            @click.stop="go(-1)"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-4 w-4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m15 5-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            class="icon-btn absolute right-2 top-1/2 z-10 -translate-y-1/2 !bg-milk/80 sm:right-6"
            aria-label="Next photo"
            @click.stop="go(1)"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-4 w-4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>

          <div class="lb-frame max-w-full">
            <Transition :name="dir > 0 ? 'slide-next' : 'slide-prev'" mode="out-in">
              <figure :key="current.id" class="mx-auto flex max-w-[min(92vw,1000px)] flex-col items-center">
                <div class="relative min-h-[14rem] min-w-[16rem] rounded-2xl bg-milk p-2 shadow-paper sm:p-3">
                  <div v-if="!loaded && !errored" class="lb-skeleton absolute inset-2 rounded-xl sm:inset-3" />
                  <img
                    v-show="!errored"
                    :src="current.src"
                    :alt="current.alt"
                    draggable="false"
                    class="max-h-[56vh] w-auto max-w-full rounded-xl object-contain transition-opacity duration-500 sm:max-h-[62vh]"
                    :class="loaded ? 'opacity-100' : 'opacity-0'"
                    @load="loaded = true"
                    @error="errored = true"
                  />
                  <div v-if="errored" class="grid h-64 w-72 place-items-center rounded-xl bg-ivory text-gold-light">
                    <span class="eyebrow !text-[11px] !text-gold-light">Photo coming soon</span>
                  </div>
                </div>

                <figcaption class="mt-5 text-center">
                  <p class="font-display text-xl italic text-gold-dark sm:text-2xl">{{ current.caption }}</p>
                  <p class="eyebrow mt-2 !text-[11px] !text-gold-light">{{ current.category }}</p>
                </figcaption>
              </figure>
            </Transition>
          </div>
        </div>

        <!-- Thumbnails -->
        <div class="relative z-10 pb-4 pt-1">
          <div ref="strip" class="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-6 py-3 [scrollbar-width:none]">
            <button
              v-for="(t, i) in items"
              :key="t.id"
              type="button"
              class="h-14 w-14 shrink-0 rounded-lg p-0.5 transition duration-300"
              :class="i === index ? 'pressed' : 'bg-milk opacity-70 shadow-paper hover:opacity-100'"
              :aria-current="i === index ? 'true' : undefined"
              :aria-label="`Go to photo ${i + 1}`"
              @click="jump(i)"
            >
              <img
                :src="t.src"
                alt=""
                loading="lazy"
                draggable="false"
                class="h-full w-full rounded-md bg-cream object-cover"
              />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
