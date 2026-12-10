import type { CategoryKey, League, SelectOption } from '@padel-cantabria/database';
import type { Ref } from 'vue';
import {
  categoryLevelKey,
  findSiblingCategories,
  listCategoryLevels,
} from '@padel-cantabria/shared';
import { computed, ref, watch } from 'vue';
import { RANKING_FILTER_ALL } from '@/components/player-ranking/ranking-filter';
import { useSearchFilters } from '@/composables/use-search-filters';

export function useRankingScope(
  leagues: Ref<League[] | undefined>,
  initial?: CategoryKey | null,
) {
  const filters = useSearchFilters(leagues, {
    leagueId: initial
      ? String(initial.league_id)
      : undefined,
    genderValue: initial?.gender,
    phaseValue: initial?.phase,
    categoryValue: initial?.category,
  });

  const levelKey = ref('');

  const levelOptions = computed(() =>
    listCategoryLevels(filters.categories.value),
  );

  const selectedLevel = computed(() =>
    levelOptions.value.find((level) => level.levelKey === levelKey.value),
  );

  const categoryKey = computed((): CategoryKey | null => {
    if (
      !filters.leagueId.value
      || !filters.genderValue.value
      || !filters.phaseValue.value
      || !selectedLevel.value
    ) {
      return null;
    }

    const levelCategoryValues = filters.categories.value
      .filter(
        (entry) =>
          categoryLevelKey(entry.label) === selectedLevel.value!.levelKey,
      )
      .map((entry) => entry.value);

    const categoryValue = levelCategoryValues.includes(
      filters.categoryValue.value,
    )
      ? filters.categoryValue.value
      : selectedLevel.value.categoryValue;

    return {
      league_id: Number(filters.leagueId.value),
      gender: filters.genderValue.value,
      phase: filters.phaseValue.value,
      category: categoryValue,
    };
  });

  const groups = computed((): SelectOption[] => {
    if (!categoryKey.value || !leagues.value) {
      return [
        { value: RANKING_FILTER_ALL, label: 'Todos' },
      ];
    }

    const siblingValues = findSiblingCategories(
      leagues.value,
      categoryKey.value,
    ).values;

    const options = filters.categories.value
      .filter((entry) => siblingValues.includes(entry.value))
      .map((entry) => ({
        value: entry.value,
        label: entry.label,
      }));

    return [
      { value: RANKING_FILTER_ALL, label: 'Todos' },
      ...options,
    ];
  });

  watch(
    [
      levelOptions,
      () => filters.categoryValue.value,
    ],
    ([options, categoryValue]) => {
      if (options.length === 0) {
        return;
      }

      if (
        levelKey.value
        && options.some((level) => level.levelKey === levelKey.value)
      ) {
        return;
      }

      const selectedCategory = filters.categories.value.find(
        (entry) => entry.value === categoryValue,
      );
      const fromCategory = selectedCategory
        ? options.find(
            (level) =>
              level.levelKey === categoryLevelKey(selectedCategory.label),
          )
        : undefined;

      levelKey.value = fromCategory?.levelKey ?? '';
    },
    { immediate: true },
  );

  function onLeagueChange(value: string): void {
    filters.onLeagueChange(value);
    levelKey.value = '';
  }

  function onGenderChange(value: string): void {
    filters.onGenderChange(value);
    levelKey.value = '';
  }

  function onPhaseChange(value: string): void {
    filters.onPhaseChange(value);
    levelKey.value = '';
  }

  function onLevelChange(value: string): void {
    levelKey.value = value;
    const level = levelOptions.value.find(
      (entry) => entry.levelKey === value,
    );
    filters.categoryValue.value = level?.categoryValue ?? '';
  }

  return {
    leagueId: filters.leagueId,
    genderValue: filters.genderValue,
    phaseValue: filters.phaseValue,
    levelKey,
    categoryKey,
    genders: filters.genders,
    phases: filters.phases,
    categories: filters.categories,
    groups,
    levelLabel: computed(
      () => selectedLevel.value?.levelLabel ?? '',
    ),
    onLeagueChange,
    onGenderChange,
    onPhaseChange,
    onLevelChange,
  };
}
