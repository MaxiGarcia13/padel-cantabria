import type { CategoryKey, SelectOption } from '@padel-cantabria/database';
import type { MaybeRefOrGetter, Ref } from 'vue';
import type { RankedPlayer } from '@/components/player-ranking/ranked-player';
import { foldText } from '@padel-cantabria/shared';
import { computed, toValue } from 'vue';
import { RANKING_FILTER_ALL } from '@/components/player-ranking/ranking-filter';
import { useCategoryPlayers } from '@/composables/use-category-players';
import { useHydrated } from '@/composables/use-hydrated';

export function useRankingPlayers(
  categoryKey: MaybeRefOrGetter<CategoryKey | null>,
  {
    groupValue,
    teamValue,
    nameQuery,
    levelLabel,
    leaguesPending,
    leaguesError,
  }: {
    groupValue: Ref<string>;
    teamValue: Ref<string>;
    nameQuery: Ref<string>;
    levelLabel: Ref<string>;
    leaguesPending: Ref<boolean>;
    leaguesError: Ref<boolean>;
  },
) {
  const isHydrated = useHydrated();
  const {
    data: rankingData,
    isPending: rankingPending,
    isError: rankingError,
  } = useCategoryPlayers(categoryKey);

  const players = computed(() => rankingData.value?.players ?? []);

  const rankedPlayers = computed((): RankedPlayer[] =>
    players.value.map((player, index) => ({
      player,
      rank: index + 1,
    })),
  );

  const teamOptions = computed((): SelectOption[] => {
    const byTeam = new Map<string, string>();

    for (const player of players.value) {
      if (
        groupValue.value !== RANKING_FILTER_ALL
        && player.category !== groupValue.value
      ) {
        continue;
      }

      byTeam.set(String(player.team_id), player.team_name);
    }

    const options = [
      ...byTeam.entries(),
    ]
      .map(([value, label]) => ({ value, label }))
      .sort(
        (left, right) => left.label.localeCompare(right.label, 'es'),
      );

    return [
      { value: RANKING_FILTER_ALL, label: 'Todos' },
      ...options,
    ];
  });

  const filteredPlayers = computed((): RankedPlayer[] => {
    const query = foldText(nameQuery.value.trim());

    return rankedPlayers.value.filter(({ player }) => {
      if (
        groupValue.value !== RANKING_FILTER_ALL
        && player.category !== groupValue.value
      ) {
        return false;
      }

      if (
        teamValue.value !== RANKING_FILTER_ALL
        && String(player.team_id) !== teamValue.value
      ) {
        return false;
      }

      if (!query) {
        return true;
      }

      return foldText(`${player.name} ${player.surname}`).includes(query);
    });
  });

  const heading = computed(() => {
    const label = rankingData.value?.levelLabel || levelLabel.value;

    if (label) {
      return `Ranking ${label}`;
    }

    return 'Ranking de jugadores';
  });

  const showSkeleton = computed(() => {
    const key = toValue(categoryKey);

    return (
      !isHydrated.value
      || leaguesPending.value
      || (key != null && rankingPending.value)
    );
  });

  const errorMessage = computed(() => {
    if (leaguesError.value) {
      return 'No se pudieron cargar las ligas';
    }

    if (rankingError.value) {
      return 'No se pudieron cargar los jugadores';
    }

    return null;
  });

  return {
    filteredPlayers,
    teamOptions,
    heading,
    showSkeleton,
    errorMessage,
  };
}
