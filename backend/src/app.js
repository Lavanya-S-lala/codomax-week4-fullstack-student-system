import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import { createStudentRouter } from "./routes/studentRoutes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDistDir = path.resolve(__dirname, "../../frontend/dist");

/**
 * Create full-stack Express application serving API routes and, when built,
 * the React production bundle.
 */
export function createApp(repository) {
  const app = express();
  const allowedOrigin = process.env.FRONTEND_ORIGIN || "*";

  app.use(cors({ origin: allowedOrigin === "*" ? true : allowedOrigin }));
  app.use(express.json());

  app.get("/api/health", async (_req, res) => {
    try {
      await repository.ping();
      res.status(200).json({ status: "ok", database: "connected" });
    } catch (error) {
      res.status(503).json({
        status: "error",
        database: "disconnected",
        message: error.message,
      });
    }
  });

  app.use("/api/students", createStudentRouter(repository));

  if (fs.existsSync(frontendDistDir)) {
    app.use(express.static(frontendDistDir));
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api/")) return next();
      return res.sendFile(path.join(frontendDistDir, "index.html"));
    });
  }

  app.use("/api/*", (_req, res) => {
    res.status(404).json({ error: "API route not found." });
  });

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: "Internal server error." });
  });

  return app;
}
