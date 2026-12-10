import type { APIRoute } from 'astro';
import { findSiblingCategories } from '@padel-cantabria/shared';
import { parseCategoryParams } from '@/routes';
import { getDb } from '@/server/db';
import { jsonApiError } from '@/server/json-api-error';

export const prerender = false;

const RANKING_LIMIT = 1000;

export const GET: APIRoute = async ({ url }) => {
  const categoryKey = parseCategoryParams({
    league: url.searchParams.get('league') ?? undefined,
    gender: url.searchParams.get('gender') ?? undefined,
    phase: url.searchParams.get('phase') ?? undefined,
    category: url.searchParams.get('category') ?? undefined,
  });

  if (!categoryKey) {
    return jsonApiError(400);
  }

  try {
    const db = getDb();
    const leagues = await db.getLeagues({
      leagueIds: [categoryKey.league_id],
    });
    const siblings = findSiblingCategories(leagues, categoryKey);
    const players = await db.getTopPlayers({
      league_id: categoryKey.league_id,
      gender: categoryKey.gender,
      categories: siblings.values,
      limit: RANKING_LIMIT,
    });

    return Response.json({
      levelLabel: siblings.levelLabel,
      players,
    });
  } catch (error) {
    return jsonApiError(500, error);
  }
};
