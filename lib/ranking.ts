import type { Breakdown, Post, RankedPost, User, Weights } from "./types";
import { posts as ALL_POSTS, users as ALL_USERS } from "./mock";

export const DEFAULT_WEIGHTS: Weights = {
  engagement: 0.4,
  watch: 0.3,
  fight: 0.2,
  freshness: 0.1
};

export function clamp01(v: number): number {
  if (v < 0) return 0;
  if (v > 1) return 1;
  return v;
}

export function freshnessScore(createdAt: string): number {
  const created = new Date(createdAt).getTime();
  const now = Date.parse("2025-12-15T12:00:00.000Z"); // sabit referans
  const diffHours = Math.max(0, now - created) / (1000 * 60 * 60);
  const score = 1 / (1 + diffHours / 12); // 12 saatte belirgin düşüş
  return clamp01(score);
}

export function engagementProbability(post: Post, user: User): number {
  const hasHumor = post.tags.includes("humor");
  const hasPolitics = post.tags.includes("politics");
  const hasRelationships = post.tags.includes("relationships");

  let score = post.baseQuality * 0.6;
  if (hasHumor) score += user.humorAffinity * 0.3;
  if (hasPolitics) score += user.politicsAffinity * 0.25;
  if (hasRelationships) score += 0.1;

  // hafif bonus: mevcut beğeni ve yorumlar
  score += Math.min(0.15, (post.likeCount + post.commentCount * 2) / 1000);

  return clamp01(score);
}

export function watchTimePrediction(post: Post, user: User): number {
  let score = post.baseQuality * (post.hasVideo ? 0.8 : 0.5);
  if (post.hasVideo) {
    if (post.tags.includes("humor")) score += 0.15;
    if (post.tags.includes("sports")) score += 0.1;
  }
  // mizaha yatkın kullanıcılar için küçük ekstra
  score += user.humorAffinity * 0.05;
  return clamp01(score);
}

export function commentFightProbability(post: Post, user: User): number {
  // Düşük öfke toleransı = tartışmayı tetikleme olasılığı daha yüksek
  const temperament = 1 - user.angerTolerance;
  let score = post.controversy * 0.6 + temperament * 0.3;
  if (post.tags.includes("politics") || post.tags.includes("economy")) {
    score += 0.2;
  }
  return clamp01(score);
}

export function scorePost(
  post: Post,
  user: User,
  weights: Weights
): Breakdown {
  const engagement = engagementProbability(post, user);
  const watch = watchTimePrediction(post, user);
  const fight = commentFightProbability(post, user);
  const fresh = freshnessScore(post.createdAt);

  const weightedScore =
    engagement * weights.engagement +
    watch * weights.watch +
    fight * weights.fight +
    fresh * weights.freshness;

  return {
    engagementProbability: engagement,
    watchTimePrediction: watch,
    commentFightProbability: fight,
    freshnessScore: fresh,
    weightedScore
  };
}

export function rankPosts(
  posts: Post[],
  user: User,
  weights: Weights
): RankedPost[] {
  const ranked: RankedPost[] = posts.map((post) => {
    const breakdown = scorePost(post, user, weights);
    return {
      post,
      score: breakdown.weightedScore,
      breakdown
    };
  });

  ranked.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    // skor eşitse daha yeni olan öne
    const aTime = new Date(a.post.createdAt).getTime();
    const bTime = new Date(b.post.createdAt).getTime();
    if (bTime !== aTime) return bTime - aTime;
    // en son id'ye göre
    return a.post.id.localeCompare(b.post.id);
  });

  return ranked;
}

export function getAllUsers(): User[] {
  return ALL_USERS;
}

export function getAllPosts(): Post[] {
  return ALL_POSTS;
}

export function findUserById(id: string): User | undefined {
  return ALL_USERS.find((u) => u.id === id);
}

export function findPostById(id: string): Post | undefined {
  return ALL_POSTS.find((p) => p.id === id);
}


