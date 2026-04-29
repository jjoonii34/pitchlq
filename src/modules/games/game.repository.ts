import type { CreateGameInput, Game, GameListFilters, UpdateGameInput } from "./game.types.js";

export interface GameRepository {
  list(filters: GameListFilters): Promise<Game[]>;
  findById(id: string): Promise<Game | null>;
  create(input: CreateGameInput): Promise<Game>;
  update(id: string, input: UpdateGameInput): Promise<Game | null>;
  delete(id: string): Promise<boolean>;
}
