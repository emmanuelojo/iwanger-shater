<script setup lang="ts">
import { navLinks } from "~/utils/wedding";

const open = ref(false);
const active = useActiveSection(navLinks.map((item) => item.id));
const strip = ref<HTMLElement>();

// Keep the current tab centred in the horizontal mobile bar.
watch(active, (id) => {
  const box = strip.value;
  const tab = box?.querySelector<HTMLElement>(`[data-id="${id}"]`);
  if (box && tab) box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2 });
});

watch(open, (value) => {
  document.body.style.overflow = value ? "hidden" : "";
});

async function go(id: string) {
  open.value = false;
  document.body.style.overflow = ""; // unlock before scrolling
  await nextTick();
  document.getElementById(id)?.scrollIntoView();
  history.replaceState(history.state, "", `#${id}`);
}

const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") open.value = false;
};
onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  document.body.style.overflow = "";
});
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-ink/10 bg-ivory">
    <!-- Mobile: menu button + horizontally scrolling tabs -->
    <div class="flex h-16 items-stretch lg:hidden">
      <button
        type="button"
        class="flex w-14 shrink-0 items-center justify-center"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <span class="relative block h-4 w-6">
          <span
            class="absolute left-0 h-0.5 w-6 bg-ink transition-all"
            :class="open ? 'top-[7px] rotate-45' : 'top-0'"
          />
          <span class="absolute left-0 top-[7px] h-0.5 w-6 bg-ink" :class="{ 'opacity-0': open }" />
          <span
            class="absolute left-0 h-0.5 w-6 bg-ink transition-all"
            :class="open ? 'top-[7px] -rotate-45' : 'top-[14px]'"
          />
        </span>
      </button>

      <nav aria-label="Sections" class="min-w-0 flex-1">
        <ul
          ref="strip"
          class="relative flex h-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
        >
          <li v-for="item in navLinks" :key="item.id" :data-id="item.id" class="flex shrink-0">
            <a
              :href="`#${item.id}`"
              class="flex items-center px-5"
              :aria-current="active === item.id ? 'location' : undefined"
              @click.prevent="go(item.id)"
            >
              <span
                class="whitespace-nowrap border-b-2 py-2 font-serif text-lg uppercase tracking-wide"
                :class="active === item.id ? 'border-gold' : 'border-transparent'"
              >
                {{ item.label }}
              </span>
            </a>
          </li>
        </ul>
      </nav>
    </div>

    <!-- Mobile: full-screen menu -->
    <nav
      v-show="open"
      id="mobile-menu"
      aria-label="Main"
      class="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ivory lg:hidden"
    >
      <ul class="flex min-h-full flex-col items-center justify-center gap-1 py-8">
        <li v-for="item in navLinks" :key="item.id">
          <a
            :href="`#${item.id}`"
            class="block px-6 py-3 text-sm uppercase tracking-[0.25em]"
            :class="{ 'text-gold': active === item.id }"
            :aria-current="active === item.id ? 'location' : undefined"
            @click.prevent="go(item.id)"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </nav>

    <!-- Desktop -->
    <nav aria-label="Main" class="hidden lg:block">
      <ul class="flex justify-center gap-8 py-5">
        <li v-for="item in navLinks" :key="item.id">
          <a
            :href="`#${item.id}`"
            class="border-b pb-1 text-xs uppercase tracking-[0.2em] hover:text-gold"
            :class="active === item.id ? 'border-gold text-gold' : 'border-transparent'"
            :aria-current="active === item.id ? 'location' : undefined"
            @click.prevent="go(item.id)"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
