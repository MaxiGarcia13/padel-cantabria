import type { PlayerWithTeam } from '@padel-cantabria/database';

export interface RankedPlayer {
  player: PlayerWithTeam;
  rank: number;
}
