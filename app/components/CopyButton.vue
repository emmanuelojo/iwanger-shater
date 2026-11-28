<script setup lang="ts">
const props = defineProps<{ value: string; label?: string }>();
const copied = ref(false);

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value);
  } catch {
    // Fallback for older browsers / non-secure contexts
    const el = document.createElement("textarea");
    el.value = props.value;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    document.body.removeChild(el);
  }
  copied.value = true;
  setTimeout(() => (copied.value = false), 1800);
}
</script>

<template>
  <button
    type="button"
    class="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1 font-display text-[11px] uppercase tracking-[0.2em] text-gold transition hover:bg-cream hover:text-gold-dark"
    :aria-label="`Copy ${label ?? 'value'}`"
    @click="copy"
  >
    <svg v-if="!copied" viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
    <svg v-else viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2">
      <path d="m5 12 5 5L20 7" />
    </svg>
    {{ copied ? "Copied" : "Copy" }}
  </button>
</template>
