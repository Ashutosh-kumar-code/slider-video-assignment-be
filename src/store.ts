import seedVideos from "./data/videos.json";
import type { Video } from "./types";

// JSON is cloned once so API mutations stay in memory and never rewrite seed data.
const videos: Video[] = structuredClone(seedVideos) as Video[];

export const videoStore = {
  all: (): Video[] => videos,
  find: (id: string): Video | undefined => videos.find((video) => video.id === id),
  like: (id: string): number | undefined => {
    const video = videos.find((item) => item.id === id);
    if (!video) return undefined;
    video.likes += 1;
    return video.likes;
  },
  share: (id: string): number | undefined => {
    const video = videos.find((item) => item.id === id);
    if (!video) return undefined;
    video.shares += 1;
    return video.shares;
  }
};
