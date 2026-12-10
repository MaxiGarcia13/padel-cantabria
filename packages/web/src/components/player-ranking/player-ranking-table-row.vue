<script setup lang="ts">
import type { CategoryKey, PlayerWithTeam } from '@padel-cantabria/database';
import { formatStandingValue } from '@padel-cantabria/shared';
import { TableCell, TableRow } from '@/components/ui/table';
import { buildPlayerPath, buildTeamPath } from '@/routes';

const props = defineProps<{
  player: PlayerWithTeam;
  category: CategoryKey;
  rank: number;
}>();

const playerCategory: CategoryKey = {
  league_id: props.player.league_id,
  gender: props.player.gender,
  phase: props.category.phase,
  category: props.player.category,
};

const playerHref = buildPlayerPath(
  playerCategory,
  props.player.team_id,
  props.player,
);
const teamHref = buildTeamPath(playerCategory, props.player.team_id);
const displayName = `${props.player.name} ${props.player.surname}`;
</script>

<template>
  <TableRow>
    <TableCell class="sticky left-0 z-10 w-12 bg-background text-center font-medium text-foreground">
      {{ formatStandingValue(rank) }}
    </TableCell>
    <TableCell class="max-w-56 min-w-45 whitespace-normal">
      <a
        :href="playerHref"
        class="font-medium wrap-break-word text-inherit no-underline hover:underline focus-visible:rounded-xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        :title="displayName"
      >
        {{ displayName }}
      </a>
    </TableCell>
    <TableCell class="max-w-56 min-w-40 whitespace-normal">
      <a
        :href="teamHref"
        class="wrap-break-word text-inherit no-underline hover:underline focus-visible:rounded-xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        :title="player.team_name"
      >
        {{ player.team_name }}
      </a>
    </TableCell>
    <TableCell class="max-w-40 min-w-28 whitespace-normal text-muted">
      {{ player.category_label || player.category }}
    </TableCell>
    <TableCell class="text-center text-muted">
      {{ formatStandingValue(player.points) }}
    </TableCell>
  </TableRow>
</template>
