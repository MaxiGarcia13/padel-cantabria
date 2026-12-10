<script setup lang="ts">
import type { CategoryKey } from '@padel-cantabria/database';
import { computed, ref } from 'vue';
import TableSkeleton from '@/components/table-skeleton.vue';
import { useInfiniteSlice } from '@/composables/use-infinite-slice';
import { useLeagues } from '@/composables/use-leagues';
import { useRankingPlayers } from '@/composables/use-ranking-players';
import { useRankingScope } from '@/composables/use-ranking-scope';
import { useRankingUrlSync } from '@/composables/use-ranking-url-sync';
import PlayerRankingFilters from './player-ranking-filters.vue';
import PlayerRankingTableView from './player-ranking-table-view.vue';
import { RANKING_FILTER_ALL } from './ranking-filter';

const props = withDefaults(
  defineProps<{
    initialCategory?: CategoryKey | null;
    initialGroup?: string;
    initialTeam?: string;
    initialQuery?: string;
  }>(),
  {
    initialGroup: RANKING_FILTER_ALL,
    initialTeam: RANKING_FILTER_ALL,
    initialQuery: '',
  },
);

const { data: leagues, isPending: leaguesPending, isError: leaguesError }
  = useLeagues();

const {
  leagueId,
  genderValue,
  phaseValue,
  levelKey,
  categoryKey,
  genders,
  phases,
  categories,
  groups,
  levelLabel,
  onLeagueChange: resetLeague,
  onGenderChange: resetGender,
  onPhaseChange: resetPhase,
  onLevelChange: resetLevel,
} = useRankingScope(leagues, props.initialCategory);

const groupValue = ref(props.initialGroup);
const teamValue = ref(props.initialTeam);
const nameQuery = ref(props.initialQuery);

useRankingUrlSync(
  computed(() => ({
    category: categoryKey.value,
    group: groupValue.value,
    team: teamValue.value,
    q: nameQuery.value,
  })),
  computed(
    () =>
      !leaguesPending.value
      && (!props.initialCategory || categoryKey.value != null),
  ),
);

const {
  filteredPlayers,
  teamOptions,
  heading,
  showSkeleton,
  errorMessage,
} = useRankingPlayers(categoryKey, {
  groupValue,
  teamValue,
  nameQuery,
  levelLabel,
  leaguesPending,
  leaguesError,
});

const {
  visibleItems: visiblePlayers,
  hasMore,
  sentinelRef,
} = useInfiniteSlice(filteredPlayers);

function onLeagueChange(value: string): void {
  resetLeague(value);
  groupValue.value = RANKING_FILTER_ALL;
  teamValue.value = RANKING_FILTER_ALL;
}

function onGenderChange(value: string): void {
  resetGender(value);
  groupValue.value = RANKING_FILTER_ALL;
  teamValue.value = RANKING_FILTER_ALL;
}

function onPhaseChange(value: string): void {
  resetPhase(value);
  groupValue.value = RANKING_FILTER_ALL;
  teamValue.value = RANKING_FILTER_ALL;
}

function onLevelChange(value: string): void {
  resetLevel(value);
  groupValue.value = RANKING_FILTER_ALL;
  teamValue.value = RANKING_FILTER_ALL;
}

function onGroupChange(value: string): void {
  groupValue.value = value;
  teamValue.value = RANKING_FILTER_ALL;
}
</script>

<template>
  <section class="flex w-full flex-col gap-6">
    <div class="flex flex-col gap-4">
      <h1 class="text-lg font-medium text-foreground">
        {{ heading }}
      </h1>

      <PlayerRankingFilters
        :leagues="leagues"
        :league-id="leagueId"
        :gender-value="genderValue"
        :phase-value="phaseValue"
        :level-key="levelKey"
        :group-value="groupValue"
        :team-value="teamValue"
        :name-query="nameQuery"
        :genders="genders"
        :phases="phases"
        :categories="categories"
        :groups="groups"
        :teams="teamOptions"
        @update:league-id="onLeagueChange"
        @update:gender-value="onGenderChange"
        @update:phase-value="onPhaseChange"
        @update:level-key="onLevelChange"
        @update:group-value="onGroupChange"
        @update:team-value="teamValue = $event"
        @update:name-query="nameQuery = $event"
      />
    </div>

    <TableSkeleton
      v-if="showSkeleton"
      :rows="8"
      :columns="5"
    />

    <p
      v-else-if="errorMessage"
      class="text-sm text-danger"
      role="alert"
    >
      {{ errorMessage }}
    </p>

    <p
      v-else-if="!categoryKey"
      class="text-sm text-muted"
    >
      Selecciona una categoría para ver el ranking.
    </p>

    <p
      v-else-if="filteredPlayers.length === 0"
      class="text-sm text-muted"
    >
      No hay jugadores que coincidan con los filtros.
    </p>

    <div
      v-else
      class="flex flex-col gap-4"
    >
      <PlayerRankingTableView
        :players="visiblePlayers"
        :category="categoryKey"
      />
      <div
        v-if="hasMore"
        ref="sentinelRef"
        class="h-2 w-full"
        aria-hidden="true"
      />
    </div>
  </section>
</template>
