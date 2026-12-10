<script setup lang="ts">
import type { SelectOption } from '@padel-cantabria/database';
import { computed } from 'vue';
import Select from '@/components/select.vue';

const props = withDefaults(
  defineProps<{
    teams: SelectOption[];
    disabled?: boolean;
    hideLabel?: boolean;
  }>(),
  {
    hideLabel: false,
  },
);

const model = defineModel<string>({ required: true });

const options = computed(() =>
  props.teams.map((team) => ({
    value: team.value,
    label: team.label,
  })),
);
</script>

<template>
  <Select
    id="team"
    v-model="model"
    label="Equipo"
    :options="options"
    :disabled="disabled"
    :hide-label="hideLabel"
  />
</template>
