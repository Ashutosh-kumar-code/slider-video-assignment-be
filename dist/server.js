"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const store_1 = require("./store");
const app = (0, express_1.default)();
const port = Number(process.env.PORT ?? 4000);
const allowedOrigin = process.env.FRONTEND_URL ?? "http://localhost:3000";
app.disable("x-powered-by");
app.use((0, cors_1.default)({ origin: allowedOrigin }));
app.use(express_1.default.json({ limit: "10kb" }));
app.get("/health", (_request, response) => response.json({ status: "ok" }));
app.get("/videos", (_request, response) => response.json(store_1.videoStore.all()));
app.post("/like", (request, response) => {
    if (!request.body.videoId)
        return response.status(400).json({ error: "videoId is required" });
    const likes = store_1.videoStore.like(request.body.videoId);
    if (likes === undefined)
        return response.status(404).json({ error: "Video not found" });
    return response.json({ videoId: request.body.videoId, likes });
});
app.post("/share", (request, response) => {
    const { videoId, platform } = request.body;
    if (!videoId || !platform)
        return response.status(400).json({ error: "videoId and platform are required" });
    const shares = store_1.videoStore.share(videoId);
    if (shares === undefined)
        return response.status(404).json({ error: "Video not found" });
    return response.json({ success: true, videoId, platform, shares });
});
app.use((_request, response) => response.status(404).json({ error: "Route not found" }));
app.use((error, _request, response, _next) => {
    console.error(error);
    response.status(500).json({ error: "Unexpected server error" });
});
app.listen(port, () => console.log(`API ready at http://localhost:${port}`));
