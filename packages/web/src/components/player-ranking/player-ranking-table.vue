<script setup lang="ts">
import type { CategoryKey } from '@padel-cantabria/database';
import type { RankedPlayer } from './ranked-player';
import { computed, toRef } from 'vue';
import TableSkeleton from '@/components/table-skeleton.vue';
import { useCategoryPlayers } from '@/composables/use-category-players';
import { useHydrated } from '@/composables/use-hydrated';
import PlayerRankingTableView from './player-ranking-table-view.vue';

const props = defineProps<{
  category: CategoryKey;
}>();

const category = toRef(props, 'category');
const isHydrated = useHydrated();
const { data, isPending, isError } = useCategoryPlayers(category);

const players = computed(() => data.value?.players ?? null);

const rankedPlayers = computed((): RankedPlayer[] =>
  (players.value ?? []).map((player, index) => ({
    player,
    rank: index + 1,
  })),
);

const showSkeleton = computed(() => !isHydrated.value || isPending.value);

const errorMessage = computed(() =>
  isError.value ? 'No se pudieron cargar los jugadores' : null,
);
</script>

<template>
  <div class="flex flex-col gap-4">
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
      v-else-if="rankedPlayers.length === 0"
      class="text-sm text-muted"
    >
      No hay ranking disponible.
    </p>

    <PlayerRankingTableView
      v-else
      :players="rankedPlayers"
      :category="category"
    />
  </div>
</template>
