import type { CategoryKey, PlayerWithTeam } from '@padel-cantabria/database';
import type { MaybeRefOrGetter } from 'vue';
import { useQuery } from '@tanstack/vue-query';
import { computed, toValue } from 'vue';
import { categorySearchParams } from '@/routes';
import { request } from '@/utils/request';

export interface CategoryPlayersPayload {
  levelLabel: string;
  players: PlayerWithTeam[];
}

async function fetchCategoryPlayers(
  category: CategoryKey,
): Promise<CategoryPlayersPayload> {
  const params = categorySearchParams(category);

  return request(`/api/players?${params}`).json<CategoryPlayersPayload>(
    'Failed to load players',
  );
}

export function useCategoryPlayers(
  category: MaybeRefOrGetter<CategoryKey | null>,
) {
  const queryKey = computed(() => {
    const value = toValue(category);

    if (!value) {
      return ['category-players', 'none'] as const;
    }

    return [
      'category-players',
      value.league_id,
      value.gender,
      value.phase,
      value.category,
    ] as const;
  });

  return useQuery({
    queryKey,
    queryFn: () => {
      const value = toValue(category);
      if (!value) {
        throw new Error('Category is required');
      }

      return fetchCategoryPlayers(value);
    },
    enabled: computed(() => toValue(category) != null),
    staleTime: 24 * 60 * 60 * 1000,
  });
}
