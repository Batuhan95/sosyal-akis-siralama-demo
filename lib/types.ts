export type Tag =
  | "humor"
  | "politics"
  | "sports"
  | "economy"
  | "relationships"
  | "technology"
  | "lifestyle";

export type Comment = {
  id: string;
  author: string;
  text: string;
  createdAt: string; // ISO
};

export type User = {
  id: string;
  name: string;
  avatarColor: string;
  humorAffinity: number; // 0..1
  politicsAffinity: number; // 0..1
  angerTolerance: number; // 0..1
};

export type Post = {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  tags: Tag[];
  createdAt: string; // ISO date string
  baseQuality: number; // 0..1
  hasVideo: boolean;
  controversy: number; // 0..1
  likeCount: number;
  commentCount: number;
  shareCount: number;
  comments: Comment[];
};

export type Weights = {
  engagement: number;
  watch: number;
  fight: number;
  freshness: number;
};

export type Breakdown = {
  engagementProbability: number;
  watchTimePrediction: number;
  commentFightProbability: number;
  freshnessScore: number;
  weightedScore: number;
};

export type RankedPost = {
  post: Post;
  score: number;
  breakdown: Breakdown;
};


