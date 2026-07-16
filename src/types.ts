export interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  likes: number;
  shares: number;
}

export interface ShareRequest {
  videoId: string;
  platform: string;
}
