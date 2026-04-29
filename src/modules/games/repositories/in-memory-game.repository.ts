import { randomUUID } from "node:crypto";

import type { GameRepository } from "../game.repository.js";
import type { CreateGameInput, Game, GameListFilters, UpdateGameInput } from "../game.types.js";

export class InMemoryGameRepository implements GameRepository {
  private games = new Map<string, Game>();

  async list(filters: GameListFilters): Promise<Game[]> {
    const games = Array.from(this.games.values());

    return games
      .filter((game) => matchesFilters(game, filters))
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  }

  async findById(id: string): Promise<Game | null> {
    return this.games.get(id) ?? null;
  }

  async create(input: CreateGameInput): Promise<Game> {
    const now = new Date().toISOString();
    const game: Game = {
      id: randomUUID(),
      ...input,
      status: input.status ?? "scheduled",
      createdAt: now,
      updatedAt: now
    };

    this.games.set(game.id, game);
    return game;
  }

  async update(id: string, input: UpdateGameInput): Promise<Game | null> {
    const game = this.games.get(id);

    if (!game) {
      return null;
    }

    const updated: Game = {
      ...game,
      ...input,
      updatedAt: new Date().toISOString()
    };

    this.games.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.games.delete(id);
  }
}

function matchesFilters(game: Game, filters: GameListFilters) {
  if (filters.season && game.season !== filters.season) {
    return false;
  }

  if (filters.status && game.status !== filters.status) {
    return false;
  }

  if (filters.team) {
    const team = filters.team.toLowerCase();
    const hasTeam =
      game.homeTeam.toLowerCase().includes(team) || game.awayTeam.toLowerCase().includes(team);

    if (!hasTeam) {
      return false;
    }
  }

  if (filters.from && game.startsAt < filters.from) {
    return false;
  }

  if (filters.to && game.startsAt > filters.to) {
    return false;
  }

  return true;
}
