import express, { Express } from "express";
import { pathToFileURL } from "node:url";
import dotenv from "dotenv";
import bookmarkRoutes from "./routes/bookmark.routes";
import shareRoutes from "./routes/share.router";
import tagRoutes from "./routes/tag.routes";
import authRoutes from "./routes/auth.routes";
import pinoHttp from "pino-http";
import { errorMiddleware } from "./middleware/index";
import { logger, sessionMiddleware } from "./config/index";
import cors from "cors";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// Request logger
app.use(
  pinoHttp({
    logger,
  }),
);

// Parse JSON request bodies
app.use(express.json());

//CORS
app.use(
  cors({
    origin: [
      "http://localhost",
      "http://localhost:80",
      "http://localhost:5173",
    ],
    credentials: true,
  }),
);

// create sessions before routes
app.use(sessionMiddleware);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/bookmarks", shareRoutes);
app.use("/api/tags", tagRoutes);

// Error middleware should come in the end of all routes
app.use(errorMiddleware);

export { app };

// Start server only when this module is executed directly
const isDirectExecution =
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectExecution) {
  app.listen(port, () => {
    logger.info(`Server is running at http://localhost:${port}`);
  });
}
