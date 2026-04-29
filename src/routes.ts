import { Router } from "express";

import { gameRouter } from "./modules/games/game.routes.js";

export const apiRouter = Router();

apiRouter.use("/games", gameRouter);
