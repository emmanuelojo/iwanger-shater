<script setup lang="ts">
const open = ref(false);
const scrolled = ref(false);

onMounted(() => {
  const onScroll = () => (scrolled.value = window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
});

const close = () => (open.value = false);
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-500"
    :class="scrolled || open ? 'bg-milk/80 shadow-[0_1px_0_#E7DFD2] backdrop-blur-md' : 'bg-transparent'"
  >
    <div class="scroll-progress" aria-hidden="true" />

    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:h-20">
      <!-- Monogram -->
      <a
        href="#top"
        class="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60"
        aria-label="Back to top"
      >
        <img src="/images/logo4.jpg" alt="" class="h-11 min-h-11 w-11 min-w-11" />
      </a>

      <!-- Desktop links -->
      <ul class="hidden items-center gap-10 md:flex">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="font-display text-sm uppercase tracking-invite text-dark-grey-brown transition hover:text-gold"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Mobile toggle -->
      <button class="relative h-10 w-10 md:hidden" :aria-expanded="open" aria-label="Toggle menu" @click="open = !open">
        <span
          class="absolute left-2 top-[15px] h-px w-6 bg-gold transition"
          :class="open && 'translate-y-[5px] rotate-45'"
        />
        <span
          class="absolute left-2 top-[25px] h-px w-6 bg-gold transition"
          :class="open && '-translate-y-[5px] -rotate-45'"
        />
      </button>
    </nav>

    <!-- Mobile panel -->
    <Transition
      enter-active-class="transition duration-300"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-200"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <ul v-if="open" class="space-y-6 px-6 pb-10 pt-4 text-center md:hidden">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="font-display text-lg uppercase tracking-invite text-dark-grey-brown"
            @click="close"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </Transition>
  </header>
</template>
