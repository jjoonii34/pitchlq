import { HttpError } from "../../common/http-error.js";
import { paginate } from "../../common/pagination.js";
import type { GameRepository } from "./game.repository.js";
import type { CreateGameInput, GameListFilters, UpdateGameInput } from "./game.types.js";

export class GameService {
  constructor(private readonly gameRepository: GameRepository) {}

  async listGames(filters: GameListFilters) {
    const games = await this.gameRepository.list(filters);
    return paginate(games, filters);
  }

  async getGame(id: string) {
    const game = await this.gameRepository.findById(id);

    if (!game) {
      throw new HttpError(404, "Game not found");
    }

    return game;
  }

  async createGame(input: CreateGameInput) {
    validateTeams(input.homeTeam, input.awayTeam);
    return this.gameRepository.create(input);
  }

  async updateGame(id: string, input: UpdateGameInput) {
    const existing = await this.gameRepository.findById(id);

    if (!existing) {
      throw new HttpError(404, "Game not found");
    }

    validateTeams(input.homeTeam ?? existing.homeTeam, input.awayTeam ?? existing.awayTeam);

    const game = await this.gameRepository.update(id, input);

    if (!game) {
      throw new HttpError(404, "Game not found");
    }

    return game;
  }

  async deleteGame(id: string) {
    const deleted = await this.gameRepository.delete(id);

    if (!deleted) {
      throw new HttpError(404, "Game not found");
    }
  }
}

function validateTeams(homeTeam: string, awayTeam: string) {
  if (homeTeam.trim().toLowerCase() === awayTeam.trim().toLowerCase()) {
    throw new HttpError(400, "Home team and away team must be different");
  }
}
