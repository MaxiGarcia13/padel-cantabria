import type { CategoryKey, League, SelectOption } from '@padel-cantabria/database';
import {
  categoryAliasKey,
  normalizeCategoryQuery,
} from './normalize-category.js';

export interface SiblingCategories {
  levelLabel: string;
  values: string[];
}

export interface CategoryLevelOption {
  levelKey: string;
  levelLabel: string;
  categoryValue: string;
}

function stripGroupSuffix(label: string): string {
  return label
    .replace(/\bgrupo\s+[a-z]\b/gi, ' ')
    .replace(/\bgroup\s+[a-z]\b/gi, ' ')
    .replace(/(?:^|[\s\-–—/|,.;:])[a-z](?=\s*$)/gi, ' ')
    .replace(/[-–—]+/g, ' ');
}

export function categoryLevelLabel(label: string): string {
  return normalizeCategoryQuery(stripGroupSuffix(label));
}

export function categoryLevelKey(label: string): string {
  return categoryAliasKey(categoryLevelLabel(label));
}

export function listCategoryLevels(
  categories: readonly SelectOption[],
): CategoryLevelOption[] {
  const levels: CategoryLevelOption[] = [];
  const seen = new Set<string>();

  for (const entry of categories) {
    const levelKey = categoryLevelKey(entry.label);
    if (!levelKey || seen.has(levelKey)) {
      continue;
    }

    seen.add(levelKey);
    levels.push({
      levelKey,
      levelLabel: categoryLevelLabel(entry.label) || entry.label,
      categoryValue: entry.value,
    });
  }

  return levels;
}

export function findSiblingCategories(
  leagues: League[] | undefined,
  categoryKey: CategoryKey,
): SiblingCategories {
  const league = leagues?.find(
    (entry) => entry.league_id === categoryKey.league_id,
  );
  const gender = league?.genders.find(
    (entry) => entry.value === categoryKey.gender,
  );
  const phase = gender?.phases.find(
    (entry) => entry.value === categoryKey.phase,
  );

  const categories = phase?.categories ?? [];
  const current = categories.find(
    (entry) => entry.value === categoryKey.category,
  );
  const currentLabel = current?.label ?? categoryKey.category;
  const levelLabel = categoryLevelLabel(currentLabel) || currentLabel;
  const levelKey = categoryLevelKey(currentLabel);

  if (!levelKey || categories.length === 0) {
    return {
      levelLabel,
      values: [categoryKey.category],
    };
  }

  const values = categories
    .filter((entry) => categoryLevelKey(entry.label) === levelKey)
    .map((entry) => entry.value);

  if (values.length === 0) {
    return {
      levelLabel,
      values: [categoryKey.category],
    };
  }

  return {
    levelLabel,
    values,
  };
}
