import { onMounted, onUnmounted, ref, type Ref } from 'vue';

export function useScrollReveal(target: Ref<HTMLElement | null>, threshold = 0.01) {
  const isVisible = ref<boolean>(false);
  let observer: IntersectionObserver | null = null;

  function revealNow(): void {
    isVisible.value = true;
    cleanup();
  }

  function checkInViewport(): void {
    const element = target.value;
    if (!element || isVisible.value) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top <= viewportHeight + 80) {
      revealNow();
    }
  }

  function cleanup(): void {
    observer?.disconnect();
    observer = null;
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', checkInViewport);
      window.removeEventListener('resize', checkInViewport);
    }
  }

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

    checkInViewport();
    if (isVisible.value) {
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealNow();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px 80px 0px',
      },
    );

    observer.observe(element);
    window.addEventListener('scroll', checkInViewport, { passive: true });
    window.addEventListener('resize', checkInViewport, { passive: true });
  });

  onUnmounted(() => {
    cleanup();
  });

  return {
    isVisible,
  };
}
