import type { MaybeRefOrGetter } from 'vue';
import { computed, ref, toValue, watch, watchEffect } from 'vue';

const DEFAULT_PAGE_SIZE = 25;

export function useInfiniteSlice<T>(
  items: MaybeRefOrGetter<readonly T[]>,
  pageSize = DEFAULT_PAGE_SIZE,
) {
  const visibleCount = ref(pageSize);
  const sentinelRef = ref<HTMLElement | null>(null);

  const visibleItems = computed(() =>
    toValue(items).slice(0, visibleCount.value),
  );

  const hasMore = computed(
    () => visibleCount.value < toValue(items).length,
  );

  watch(
    () => toValue(items),
    () => {
      visibleCount.value = pageSize;
    },
  );

  watchEffect((onCleanup) => {
    const el = sentinelRef.value;
    void visibleCount.value;

    if (!el || !hasMore.value) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          return;
        }

        visibleCount.value = Math.min(
          visibleCount.value + pageSize,
          toValue(items).length,
        );
      },
      { rootMargin: '200px 0px' },
    );

    observer.observe(el);
    onCleanup(() => observer.disconnect());
  });

  return {
    visibleItems,
    hasMore,
    sentinelRef,
  };
}
