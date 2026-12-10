<script setup lang="ts">
import type { SelectOption } from '@padel-cantabria/database';
import { listCategoryLevels } from '@padel-cantabria/shared';
import { computed } from 'vue';
import Select from '@/components/select.vue';

const props = withDefaults(
  defineProps<{
    categories: SelectOption[];
    asLevels?: boolean;
    disabled?: boolean;
    hideLabel?: boolean;
  }>(),
  {
    asLevels: false,
    hideLabel: false,
  },
);

const model = defineModel<string>({ required: true });

const options = computed((): SelectOption[] => {
  if (props.asLevels) {
    return listCategoryLevels(props.categories).map((level) => ({
      value: level.levelKey,
      label: level.levelLabel,
    }));
  }

  return props.categories.map((category) => ({
    value: category.value,
    label: category.label,
  }));
});

const visible = computed(() =>
  props.asLevels
    ? options.value.length > 0
    : props.categories.length > 1,
);
</script>

<template>
  <Select
    v-if="visible"
    id="category"
    v-model="model"
    label="Categoría"
    :options="options"
    :disabled="disabled"
    :hide-label="hideLabel"
  />
</template>
