<script setup lang="ts">
import type { SelectOption } from '@padel-cantabria/database';
import { computed } from 'vue';
import Select from '@/components/select.vue';

const props = withDefaults(
  defineProps<{
    phases: SelectOption[];
    disabled?: boolean;
    hideLabel?: boolean;
  }>(),
  {
    hideLabel: false,
  },
);

const model = defineModel<string>({ required: true });

const options = computed(() =>
  props.phases.map((phase) => ({
    value: phase.value,
    label: phase.label,
  })),
);
</script>

<template>
  <Select
    v-if="phases.length > 1"
    id="phase"
    v-model="model"
    label="Fase"
    :options="options"
    :disabled="disabled"
    :hide-label="hideLabel"
  />
</template>
