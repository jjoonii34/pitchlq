import cors from "cors";
import express from "express";
import helmet from "helmet";

import { errorHandler } from "./common/error-handler.js";
import { notFoundHandler } from "./common/not-found.js";
import { apiRouter } from "./routes.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/v1", apiRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
