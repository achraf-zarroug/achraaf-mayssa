import { onMounted, onUnmounted, ref, type Ref } from 'vue';

export function useScrollReveal(target: Ref<HTMLElement | null>, threshold = 0.14) {
  const isVisible = ref<boolean>(false);
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      isVisible.value = true;
      return;
    }

    const element = target.value;
    if (!element) {
      isVisible.value = true;
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isVisible.value = true;
            observer?.disconnect();
            observer = null;
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      },
    );

    observer.observe(element);
  });

  onUnmounted(() => {
    observer?.disconnect();
    observer = null;
  });

  return {
    isVisible,
  };
}
