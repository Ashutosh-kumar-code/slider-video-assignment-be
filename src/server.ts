import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import { videoStore } from "./store";
import type { ShareRequest } from "./types";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const allowedOrigin = process.env.FRONTEND_URL ?? "http://localhost:3000";

app.disable("x-powered-by");
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "10kb" }));

app.get("/health", (_request, response) => response.json({ status: "ok" }));
app.get("/videos", (_request, response) => response.json(videoStore.all()));

app.post("/like", (request: Request<unknown, unknown, { videoId?: string }>, response) => {
  if (!request.body.videoId) return response.status(400).json({ error: "videoId is required" });
  const likes = videoStore.like(request.body.videoId);
  if (likes === undefined) return response.status(404).json({ error: "Video not found" });
  return response.json({ videoId: request.body.videoId, likes });
});

app.post("/share", (request: Request<unknown, unknown, Partial<ShareRequest>>, response) => {
  const { videoId, platform } = request.body;
  if (!videoId || !platform) return response.status(400).json({ error: "videoId and platform are required" });
  const shares = videoStore.share(videoId);
  if (shares === undefined) return response.status(404).json({ error: "Video not found" });
  return response.json({ success: true, videoId, platform, shares });
});

app.use((_request, response) => response.status(404).json({ error: "Route not found" }));
app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
  console.error(error);
  response.status(500).json({ error: "Unexpected server error" });
});

app.listen(port, () => console.log(`API ready at http://localhost:${port}`));
