import { z } from "zod";

import { gameStatuses } from "./game.types.js";

const scoreSchema = z.number().int().min(0);

export const createGameSchema = z.object({
  season: z.string().min(1),
  startsAt: z.string().datetime(),
  homeTeam: z.string().min(1),
  awayTeam: z.string().min(1),
  venue: z.string().min(1).optional(),
  status: z.enum(gameStatuses).default("scheduled"),
  homeScore: scoreSchema.optional(),
  awayScore: scoreSchema.optional(),
  notes: z.string().optional()
});

export const updateGameSchema = createGameSchema.partial();

export const gameListQuerySchema = z.object({
  season: z.string().min(1).optional(),
  team: z.string().min(1).optional(),
  status: z.enum(gameStatuses).optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional()
});
