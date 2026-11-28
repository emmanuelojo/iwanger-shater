import type { Directive } from "vue";

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer?.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  return observer;
}

/**
 * v-reveal            fade + rise
 * v-reveal.left       slide in from the left
 * v-reveal.right      slide in from the right
 * v-reveal.scale      soft zoom in
 * v-reveal.line       draws outward from the centre (dividers)
 * v-reveal="200"      delay in ms (use index * 120 for staggering)
 */
const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    // Already on screen at load (e.g. tall monitors): don't hide then re-show
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) return;

    el.classList.add("reveal");
    for (const m of ["left", "right", "scale", "line"] as const) {
      if (binding.modifiers[m]) el.classList.add(`reveal-${m}`);
    }
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`;

    getObserver().observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
  getSSRProps: () => ({}),
};

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", reveal);
});
