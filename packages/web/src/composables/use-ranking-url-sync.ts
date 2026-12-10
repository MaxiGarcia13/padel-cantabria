import type { MaybeRefOrGetter } from 'vue';
import type { RankingPathFilters } from '@/routes';
import { toValue, watch } from 'vue';
import { buildRankingPath } from '@/routes';

export function useRankingUrlSync(
  filters: MaybeRefOrGetter<RankingPathFilters>,
  ready: MaybeRefOrGetter<boolean> = true,
) {
  watch(
    () => ({
      filters: toValue(filters),
      ready: toValue(ready),
    }),
    ({ filters: value, ready: isReady }) => {
      if (!isReady) {
        return;
      }

      const path = buildRankingPath(value);
      const current = `${window.location.pathname}${window.location.search}`;

      if (path === current) {
        return;
      }

      window.history.replaceState(window.history.state, '', path);
    },
    { deep: true },
  );
}
