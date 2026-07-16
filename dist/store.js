"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.videoStore = void 0;
const videos_json_1 = __importDefault(require("./data/videos.json"));
// JSON is cloned once so API mutations stay in memory and never rewrite seed data.
const videos = structuredClone(videos_json_1.default);
exports.videoStore = {
    all: () => videos,
    find: (id) => videos.find((video) => video.id === id),
    like: (id) => {
        const video = videos.find((item) => item.id === id);
        if (!video)
            return undefined;
        video.likes += 1;
        return video.likes;
    },
    share: (id) => {
        const video = videos.find((item) => item.id === id);
        if (!video)
            return undefined;
        video.shares += 1;
        return video.shares;
    }
};
