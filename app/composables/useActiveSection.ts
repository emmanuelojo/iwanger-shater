/** Tracks which section is under the navbar as the page scrolls. */
export function useActiveSection(ids: readonly string[]) {
  const active = ref(ids[0]);
  let frame = 0;

  function update() {
    frame = 0;
    // A section becomes current once its top passes a third of the screen.
    const line = window.innerHeight / 3;
    let current = ids[0];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= line) current = id;
    }
    // A short last section may never reach the line.
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    active.value = atBottom ? ids[ids.length - 1] : current;
  }

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  onMounted(() => {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
  });
  onBeforeUnmount(() => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    cancelAnimationFrame(frame);
  });

  return active;
}
