<script setup lang="ts">
import type { League, SelectOption } from '@padel-cantabria/database';
import CategorySelect from '@/components/search/category-select.vue';
import GenderSelect from '@/components/search/gender-select.vue';
import GroupSelect from '@/components/search/group-select.vue';
import LeagueSelect from '@/components/search/league-select.vue';
import PhaseSelect from '@/components/search/phase-select.vue';
import TeamSelect from '@/components/search/team-select.vue';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

defineProps<{
  leagues: League[] | undefined;
  leagueId: string;
  genderValue: string;
  phaseValue: string;
  levelKey: string;
  groupValue: string;
  teamValue: string;
  nameQuery: string;
  genders: SelectOption[];
  phases: SelectOption[];
  categories: SelectOption[];
  groups: SelectOption[];
  teams: SelectOption[];
}>();

const emit = defineEmits<{
  'update:leagueId': [value: string];
  'update:genderValue': [value: string];
  'update:phaseValue': [value: string];
  'update:levelKey': [value: string];
  'update:groupValue': [value: string];
  'update:teamValue': [value: string];
  'update:nameQuery': [value: string];
}>();
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <LeagueSelect
      v-if="(leagues?.length ?? 0) > 1"
      :model-value="leagueId"
      :leagues="leagues!"
      @update:model-value="emit('update:leagueId', $event)"
    />

    <GenderSelect
      :model-value="genderValue"
      :genders="genders"
      @update:model-value="emit('update:genderValue', $event)"
    />

    <PhaseSelect
      :model-value="phaseValue"
      :phases="phases"
      :disabled="!genderValue"
      @update:model-value="emit('update:phaseValue', $event)"
    />

    <CategorySelect
      :model-value="levelKey"
      :categories="categories"
      as-levels
      @update:model-value="emit('update:levelKey', $event)"
    />

    <GroupSelect
      :model-value="groupValue"
      :groups="groups"
      :disabled="!levelKey || groups.length <= 1"
      @update:model-value="emit('update:groupValue', $event)"
    />

    <TeamSelect
      :model-value="teamValue"
      :teams="teams"
      :disabled="!levelKey || teams.length <= 1"
      @update:model-value="emit('update:teamValue', $event)"
    />

    <Field class="sm:col-span-2 lg:col-span-1">
      <FieldLabel
        for="ranking-name"
        class="text-muted"
      >
        Jugador
      </FieldLabel>
      <Input
        id="ranking-name"
        :model-value="nameQuery"
        type="search"
        placeholder="Buscar por nombre"
        autocomplete="off"
        :disabled="!levelKey"
        @update:model-value="emit('update:nameQuery', String($event))"
      />
    </Field>
  </div>
</template>
