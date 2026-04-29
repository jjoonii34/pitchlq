import { Router } from "express";

import { asyncHandler } from "../../common/async-handler.js";
import { GameController } from "./game.controller.js";
import { GameService } from "./game.service.js";
import { InMemoryGameRepository } from "./repositories/in-memory-game.repository.js";

const gameRepository = new InMemoryGameRepository();
const gameService = new GameService(gameRepository);
const gameController = new GameController(gameService);

export const gameRouter = Router();

gameRouter.get("/", asyncHandler(gameController.list));
gameRouter.post("/", asyncHandler(gameController.create));
gameRouter.get("/:id", asyncHandler(gameController.get));
gameRouter.patch("/:id", asyncHandler(gameController.update));
gameRouter.delete("/:id", asyncHandler(gameController.delete));
