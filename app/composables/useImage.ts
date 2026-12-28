export function useImage() {
  const base = useRuntimeConfig().public.imageBase;
  return (path: string) => (path.startsWith("/") ? `${base}${path}` : path);
}
