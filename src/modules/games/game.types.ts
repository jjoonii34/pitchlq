export const gameStatuses = ["scheduled", "completed", "cancelled"] as const;

export type GameStatus = (typeof gameStatuses)[number];

export type Game = {
  id: string;
  season: string;
  startsAt: string;
  homeTeam: string;
  awayTeam: string;
  venue?: string;
  status: GameStatus;
  homeScore?: number;
  awayScore?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateGameInput = {
  season: string;
  startsAt: string;
  homeTeam: string;
  awayTeam: string;
  venue?: string;
  status?: GameStatus;
  homeScore?: number;
  awayScore?: number;
  notes?: string;
};

export type UpdateGameInput = Partial<CreateGameInput>;

export type GameListFilters = {
  season?: string;
  team?: string;
  status?: GameStatus;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
};
