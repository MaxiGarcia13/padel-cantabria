<script setup lang="ts">
import type { SelectOption } from '@padel-cantabria/database';
import { computed } from 'vue';
import Select from '@/components/select.vue';

const props = withDefaults(
  defineProps<{
    groups: SelectOption[];
    disabled?: boolean;
    hideLabel?: boolean;
  }>(),
  {
    hideLabel: false,
  },
);

const model = defineModel<string>({ required: true });

const options = computed(() =>
  props.groups.map((group) => ({
    value: group.value,
    label: group.label,
  })),
);
</script>

<template>
  <Select
    id="group"
    v-model="model"
    label="Grupo"
    :options="options"
    :disabled="disabled"
    :hide-label="hideLabel"
  />
</template>
