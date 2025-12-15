import type { Comment, Post, Tag, User } from "./types";

// Sabit baz tarih: 2025-12-15 12:00:00 UTC
const BASE_TIME = Date.parse("2025-12-15T12:00:00.000Z");

export const users: User[] = [
  {
    id: "u1",
    name: "Ayşe Korkmaz",
    avatarColor: "bg-pink-500",
    humorAffinity: 0.9,
    politicsAffinity: 0.2,
    angerTolerance: 0.8
  },
  {
    id: "u2",
    name: "Mehmet Yıldırım",
    avatarColor: "bg-blue-500",
    humorAffinity: 0.5,
    politicsAffinity: 0.9,
    angerTolerance: 0.3
  },
  {
    id: "u3",
    name: "Elif Demir",
    avatarColor: "bg-emerald-500",
    humorAffinity: 0.6,
    politicsAffinity: 0.6,
    angerTolerance: 0.6
  }
];

const baseTexts: string[] = [
  "Bugün ofiste kimsenin konuşmadığı ama herkesin hissettiği o sessizlik vardı.",
  "Yeni ekonomik paket hakkında ne düşünüyorsunuz? Kimse tam olarak emin değil gibi.",
  "Akşamki derbi maçı için skor tahminleri alalım mı?",
  "Sosyal medyada gördüğünüz en saçma tartışma konusu neydi?",
  "Uzun süredir konuşmadığınız bir arkadaşınızdan aniden mesaj alınca ne hissedersiniz?",
  "Yeni çıkan diziyi izleyen var mı, ilk bölüm sizce nasıldı?",
  "Bugün dışarıda hava tam da yürüyüşlük değil mi?",
  "Sabah metrobüste yaşadığınız mini dramaları anlatın.",
  "Bu sene kendiniz için aldığınız en iyi karar neydi?",
  "Sizce iş-özel hayat dengesini kurmak mümkün mü?"
];

const tagPool: Tag[] = [
  "humor",
  "politics",
  "sports",
  "economy",
  "relationships",
  "technology",
  "lifestyle"
];

function pickTags(index: number): Tag[] {
  const primary = tagPool[index % tagPool.length];
  const secondary = tagPool[(index * 3) % tagPool.length];
  if (primary === secondary) return [primary];
  return [primary, secondary];
}

function createCommentsForPost(postIndex: number): Comment[] {
  const count = postIndex % 6; // 0-5 yorum
  const comments: Comment[] = [];
  for (let i = 0; i < count; i++) {
    const user = users[(postIndex + i) % users.length];
    const minutesAgo = (postIndex + 1) * 30 + i * 7;
    const createdAt = new Date(BASE_TIME - minutesAgo * 60 * 1000).toISOString();
    comments.push({
      id: `c${postIndex + 1}-${i + 1}`,
      author: user.name,
      text:
        i % 2 === 0
          ? "Bence de bu konu üzerine daha çok konuşulmalı."
          : "Bu paylaşıma katılıyorum ama birkaç ek yapmam lazım.",
      createdAt
    });
  }
  return comments;
}

export const posts: Post[] = (() => {
  const result: Post[] = [];

  for (let i = 0; i < 40; i++) {
    const author = users[i % users.length];
    const baseText = baseTexts[i % baseTexts.length];
    const variation =
      i % 3 === 0
        ? " Bugün olanları düşününce, algoritmaların bizi ne kadar etkilediğini fark ediyorum."
        : i % 3 === 1
        ? " Yorumları okudukça insanların ne kadar farklı bakış açılarına sahip olduğunu görüyorum."
        : " Sizce bu tarz içerikler akışta daha fazla mı görünmeli, yoksa daha az mı?";

    const hoursAgo = 4 + (i % 24) + Math.floor(i / 5); // son 7 güne yay
    const createdAt = new Date(BASE_TIME - hoursAgo * 60 * 60 * 1000).toISOString();
    const tags = pickTags(i);
    const comments = createCommentsForPost(i);

    const hasVideo = i % 4 === 0 || tags.includes("sports") || tags.includes("humor");
    const baseQuality = 0.55 + (i % 5) * 0.08; // 0.55 - 0.87
    const controversy = tags.includes("politics") || tags.includes("economy")
      ? 0.4 + (i % 4) * 0.15
      : 0.1 + (i % 3) * 0.15;

    result.push({
      id: `p${i + 1}`,
      authorId: author.id,
      authorName: author.name,
      text: baseText + variation,
      tags,
      createdAt,
      baseQuality: Math.min(1, baseQuality),
      hasVideo,
      controversy: Math.min(1, controversy),
      likeCount: 10 + (i * 7) % 120,
      commentCount: comments.length,
      shareCount: 2 + (i * 3) % 40,
      comments
    });
  }

  return result;
})();


