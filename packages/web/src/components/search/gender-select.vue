<script setup lang="ts">
import type { SelectOption } from '@padel-cantabria/database';
import { computed } from 'vue';
import Select from '@/components/select.vue';

const props = withDefaults(
  defineProps<{
    genders: SelectOption[];
    disabled?: boolean;
    hideLabel?: boolean;
  }>(),
  {
    hideLabel: false,
  },
);

const model = defineModel<string>({ required: true });

const options = computed(() =>
  props.genders.map((gender) => ({
    value: gender.value,
    label: gender.label,
  })),
);
</script>

<template>
  <Select
    v-if="genders.length > 1"
    id="gender"
    v-model="model"
    label="Género"
    :options="options"
    :disabled="disabled"
    :hide-label="hideLabel"
  />
</template>
