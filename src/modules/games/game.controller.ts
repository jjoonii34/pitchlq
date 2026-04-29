import type { Request, Response } from "express";

import { createGameSchema, gameListQuerySchema, updateGameSchema } from "./game.schemas.js";
import type { GameService } from "./game.service.js";

export class GameController {
  constructor(private readonly gameService: GameService) {}

  list = async (req: Request, res: Response) => {
    const query = gameListQuerySchema.parse(req.query);
    const result = await this.gameService.listGames(query);
    res.json(result);
  };

  get = async (req: Request, res: Response) => {
    const game = await this.gameService.getGame(req.params.id);
    res.json(game);
  };

  create = async (req: Request, res: Response) => {
    const input = createGameSchema.parse(req.body);
    const game = await this.gameService.createGame(input);
    res.status(201).json(game);
  };

  update = async (req: Request, res: Response) => {
    const input = updateGameSchema.parse(req.body);
    const game = await this.gameService.updateGame(req.params.id, input);
    res.json(game);
  };

  delete = async (req: Request, res: Response) => {
    await this.gameService.deleteGame(req.params.id);
    res.status(204).send();
  };
}
