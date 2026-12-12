<script setup lang="ts">
import type { GallerySpan } from "~/utils/gallery";

const active = ref("All");
const openIndex = ref<number | null>(null);
const failed = reactive(new Set<string>());

const visible = computed(() =>
  active.value === "All" ? galleryItems : galleryItems.filter((i) => i.category === active.value),
);
const countOf = (c: string) =>
  c === "All" ? galleryItems.length : galleryItems.filter((i) => i.category === c).length;
const pad = (n: number) => String(n).padStart(2, "0");

// Full class strings so Tailwind can see them
const spanClass: Record<GallerySpan, string> = {
  normal: "",
  tall: "row-span-2",
  wide: "col-span-2",
  big: "col-span-2 row-span-2",
};

/* ── Sliding filter indicator ── */
const btns = ref<HTMLElement[]>([]);
const ind = reactive({ x: 0, w: 0, ready: false });

function measure() {
  const el = btns.value[galleryCategories.indexOf(active.value)];
  if (!el) return;
  ind.x = el.offsetLeft;
  ind.w = el.offsetWidth;
  ind.ready = true;
}
onMounted(() => {
  measure();
  document.fonts?.ready.then(measure);
  window.addEventListener("resize", measure);
});
onBeforeUnmount(() => window.removeEventListener("resize", measure));
watch(active, () => nextTick(measure));

/* ── Tilt + lantern veil (mouse only) ── */
function onMove(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget as HTMLElement;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", `${e.clientX - r.left}px`);
  el.style.setProperty("--y", `${e.clientY - r.top}px`);
  el.style.setProperty("--rx", `${((py - 0.5) * -7).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((px - 0.5) * 7).toFixed(2)}deg`);
}
function onLeave(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement;
  for (const p of ["--x", "--y", "--rx", "--ry"]) el.style.removeProperty(p);
}
</script>

<template>
  <section id="gallery" class="bg-milk">
    <div class="section">
      <SectionHeader
        eyebrow="Moments in light"
        title="Our Story, So Far"
        subtitle="A few frames from the road that led us here."
      />

      <!-- Filters -->
      <div v-reveal class="mx-auto mb-10 w-fit max-w-full sm:mb-14">
        <div
          ref="scroller"
          class="overflow-x-auto overflow-y-hidden rounded-full border border-linen bg-ivory p-1 shadow-emboss [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div class="relative flex w-max min-w-full" role="tablist" aria-label="Filter photos">
            <!-- sliding pressed pill -->
            <span
              v-show="ind.ready"
              class="pressed absolute bottom-0 left-0 top-0 rounded-full transition-[transform,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              :style="{ width: `${ind.w}px`, transform: `translateX(${ind.x}px)` }"
              aria-hidden="true"
            />
            <button
              v-for="(c, i) in galleryCategories"
              :key="c"
              :ref="(el) => (btns[i] = el as HTMLElement)"
              type="button"
              role="tab"
              :aria-selected="active === c"
              class="relative z-10 flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-display text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 sm:flex-none sm:gap-2 sm:px-7 sm:text-sm sm:tracking-invite"
              :class="active === c ? 'text-gold-dark' : 'text-ink/55 hover:text-gold'"
              @click="active = c"
            >
              {{ c }}
              <span class="hidden text-[10px] tracking-normal opacity-60 sm:inline">{{ countOf(c) }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Mosaic -->
      <TransitionGroup
        tag="ul"
        name="tile"
        class="grid grid-flow-dense auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-4 lg:auto-rows-[15rem]"
      >
        <li v-for="(it, i) in visible" :key="it.id" :class="spanClass[it.span ?? 'normal']" :style="{ '--i': i }">
          <div class="tile-rise h-full">
            <button
              type="button"
              class="tile group relative block h-full w-full rounded-2xl bg-milk p-1.5 text-left shadow-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
              :aria-label="`Open photo: ${it.caption}`"
              @click="openIndex = i"
              @pointermove="onMove"
              @pointerleave="onLeave"
            >
              <span
                class="relative block h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-cream via-ivory to-milk"
              >
                <!-- photo -->
                <span class="tile-zoom block h-full w-full">
                  <img
                    v-if="!failed.has(it.id)"
                    :src="it.src"
                    :alt="it.alt"
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    class="tile-img h-full w-full object-cover"
                    @error="failed.add(it.id)"
                  />
                </span>

                <!-- placeholder if the file is missing -->
                <span v-if="failed.has(it.id)" class="absolute inset-0 grid place-items-center text-gold-light">
                  <span class="flex flex-col items-center gap-2">
                    <svg
                      viewBox="0 0 24 24"
                      class="h-8 w-8"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 8h3l1.500-2h7L17 8h3v11H4V8Z" />
                      <circle cx="12" cy="13" r="3.500" />
                    </svg>
                    <span class="eyebrow !text-[10px] !text-gold-light">Add photo</span>
                  </span>
                </span>

                <!-- lantern veil + sheen -->
                <span class="tile-veil pointer-events-none absolute inset-0" aria-hidden="true" />
                <span class="tile-sheen pointer-events-none absolute inset-0" aria-hidden="true" />

                <!-- number chip -->
                <span
                  class="absolute left-3 top-3 rounded-full bg-milk/85 px-2.5 py-0.5 font-display text-xs tracking-widest text-gold-dark shadow-emboss backdrop-blur-sm"
                >
                  {{ pad(i + 1) }}
                </span>

                <!-- expand icon -->
                <span
                  class="absolute right-3 top-3 grid h-8 w-8 translate-y-1 place-items-center rounded-full bg-milk/90 text-gold-dark opacity-0 shadow-emboss transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
                  </svg>
                </span>

                <!-- caption -->
                <span
                  class="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-[rgba(70,64,55,0.6)] to-transparent px-4 pb-4 pt-12 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
                >
                  <span class="block font-display text-base italic text-chalk sm:text-lg">{{ it.caption }}</span>
                </span>
              </span>
            </button>
          </div>
        </li>
      </TransitionGroup>

      <!-- Hint + share -->
      <div v-reveal class="mt-12 text-center">
        <p class="eyebrow !text-[11px] !text-gold-light [@media(hover:none)]:hidden">
          Move your cursor over a photo to bring it into the light
        </p>
        <p class="eyebrow hidden !text-[11px] !text-gold-light [@media(hover:none)]:block">Tap a photo to open it</p>

        <div v-if="gallerySharePhotosUrl || wedding.hashtag" class="mt-8 flex flex-col items-center gap-4">
          <p v-if="wedding.hashtag" class="foil text-2xl tracking-[0.2em]">#{{ wedding.hashtag }}</p>
          <a
            v-if="gallerySharePhotosUrl"
            :href="gallerySharePhotosUrl"
            target="_blank"
            rel="noopener"
            class="btn-ghost"
          >
            Share your photos
          </a>
        </div>
      </div>
    </div>

    <GalleryLightbox v-model:index="openIndex" :items="visible" @close="openIndex = null" />
  </section>
</template>
