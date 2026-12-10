<script setup lang="ts">
import type { CategoryKey } from '@padel-cantabria/database';
import type { RankedPlayer } from '@/components/player-ranking/ranked-player';
import { Table, TableBody } from '@/components/ui/table';
import PlayerRankingTableHeader from './player-ranking-table-header.vue';
import PlayerRankingTableRow from './player-ranking-table-row.vue';

defineProps<{
  players: RankedPlayer[];
  category: CategoryKey;
}>();
</script>

<template>
  <Table class="min-w-max">
    <PlayerRankingTableHeader />
    <TableBody>
      <PlayerRankingTableRow
        v-for="entry in players"
        :key="`${entry.player.team_id}-${entry.player.surname}-${entry.player.name}`"
        :player="entry.player"
        :category="category"
        :rank="entry.rank"
      />
    </TableBody>
  </Table>
</template>
