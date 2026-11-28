export function useCountdown(target: string) {
  const route = useRoute();

  const targetMs = new Date(target).getTime();
  const revealMs = (() => {
    const d = new Date(target);
    d.setMonth(d.getMonth() - 1); // exactly one month before
    return d.getTime();
  })();

  const now = ref(0);
  const mounted = ref(false); // avoids SSR/client hydration mismatch
  let timer: ReturnType<typeof setInterval> | undefined;

  onMounted(() => {
    now.value = Date.now();
    mounted.value = true;
    timer = setInterval(() => (now.value = Date.now()), 1000);
  });
  onBeforeUnmount(() => timer && clearInterval(timer));

  const preview = computed(() => route.query.preview === "countdown");
  const visible = computed(() => mounted.value && (preview.value || now.value >= revealMs));
  const isOver = computed(() => mounted.value && now.value >= targetMs);

  const units = computed(() => {
    const total = Math.max(Math.floor((targetMs - now.value) / 1000), 0);
    return [
      { label: "Days", value: Math.floor(total / 86400) },
      { label: "Hours", value: Math.floor((total % 86400) / 3600) },
      { label: "Minutes", value: Math.floor((total % 3600) / 60) },
      { label: "Seconds", value: total % 60 },
    ];
  });

  return { visible, isOver, units };
}
