const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export interface WordRevealTarget {
  element: HTMLElement | null;
  words: HTMLElement[];
}

/**
 * Plays the word-by-word opacity reveal once each target enters the viewport,
 * avoiding scroll-scrubbed opacity changes that pause mid-paragraph.
 */
export function mountWordReveal(
  targets: WordRevealTarget[],
  reduced: boolean,
): () => void {
  const active = targets.filter(
    (item): item is { element: HTMLElement; words: HTMLElement[] } =>
      Boolean(item.element) && item.words.length > 0,
  );
  if (!active.length) return () => {};

  if (reduced) {
    active.forEach(({ words }) => {
      words.forEach((word) => {
        word.style.opacity = '1';
      });
    });
    return () => {};
  }

  const activeFrames = new Set<{ id: number }>();
  const remaining = new Map(active.map(({ element, words }) => [element, words]));

  const play = (words: HTMLElement[]) => {
    const start = performance.now();
    const duration = Math.min(1300, Math.max(650, words.length * 16));
    const handle = { id: 0 };
    activeFrames.add(handle);

    const tick = (now: number) => {
      const amount = clamp01((now - start) / duration);
      words.forEach((word, index) => {
        const progress = clamp01((amount * 1.25 - index / words.length) * 7);
        word.style.opacity = String(0.14 + 0.86 * progress);
      });
      if (amount < 1) {
        handle.id = window.requestAnimationFrame(tick);
      } else {
        activeFrames.delete(handle);
      }
    };

    handle.id = window.requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        const words = remaining.get(target);
        if (!words) return;
        remaining.delete(target);
        observer.unobserve(target);
        play(words);
      });
    },
    { threshold: 0.15 },
  );

  remaining.forEach((_, element) => observer.observe(element));

  return () => {
    observer.disconnect();
    activeFrames.forEach(({ id }) => window.cancelAnimationFrame(id));
    activeFrames.clear();
  };
}

