"use client";

import { useMemo, useState } from "react";
import type { Breakdown, Post, Weights } from "@/lib/types";
import { findUserById, getAllPosts, getAllUsers, rankPosts, DEFAULT_WEIGHTS } from "@/lib/ranking";
import Topbar from "./Topbar";
import LeftSidebar from "./LeftSidebar";
import RightSidebar from "./RightSidebar";
import Stories from "./Stories";
import CreatePost from "./CreatePost";
import PostCard from "./PostCard";
import ExplainPanel from "./ExplainPanel";

const PAGE_SIZE = 8;

type Props = {
  initialUserId: string;
};

export default function HomeClient({ initialUserId }: Props) {
  const users = getAllUsers();
  const initialUser = findUserById(initialUserId) ?? users[0];

  const [currentUserId, setCurrentUserId] = useState(initialUser.id);
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [localPosts, setLocalPosts] = useState<Post[]>(getAllPosts());
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [explainState, setExplainState] = useState<{
    post: Post;
    breakdown: Breakdown;
  } | null>(null);

  const currentUser = useMemo(
    () => findUserById(currentUserId) ?? initialUser,
    [currentUserId, initialUser]
  );

  const ranked = useMemo(
    () => rankPosts(localPosts, currentUser, weights),
    [localPosts, currentUser, weights]
  );

  const visibleRanked = ranked.slice(0, visibleCount);

  const handleCreatePost = (text: string) => {
    const newPost: Post = {
      id: `local-${localPosts.length + 1}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      text,
      tags: ["lifestyle"],
      createdAt: new Date("2025-12-15T12:00:00.000Z").toISOString(),
      baseQuality: 0.7,
      hasVideo: false,
      controversy: 0.1,
      likeCount: 0,
      commentCount: 0,
      shareCount: 0,
      comments: []
    };
    setLocalPosts((prev) => [newPost, ...prev]);
  };

  const handleToggleLike = (id: string) => {
    setLocalPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, likeCount: p.likeCount + (1) }
          : p
      )
    );
  };

  const handleAddComment = (id: string, text: string) => {
    const createdAt = new Date("2025-12-15T12:00:00.000Z").toISOString();
    setLocalPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              commentCount: p.commentCount + 1,
              comments: [
                {
                  id: `local-comment-${p.comments.length + 1}`,
                  author: currentUser.name,
                  text,
                  createdAt
                },
                ...p.comments
              ]
            }
          : p
      )
    );
  };

  const handleShare = (_id: string) => {
    // sadece demo: hiçbir şey yapmıyoruz
  };

  const handleExplain = (post: Post, breakdown: Breakdown) => {
    setExplainState({ post, breakdown });
  };

  const loadMore = () => {
    setVisibleCount((c) => c + PAGE_SIZE);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar
        users={users}
        currentUser={currentUser}
        weights={weights}
        onChangeUser={setCurrentUserId}
        onChangeWeights={setWeights}
      />
      <main className="flex-1 bg-slate-100">
        <div className="max-w-6xl mx-auto flex gap-3 px-2 md:px-3 pt-3">
          <LeftSidebar />
          <section className="flex-1 max-w-2xl mx-auto">
            <Stories />
            <CreatePost onCreate={handleCreatePost} />
            <div className="space-y-3">
              {visibleRanked.map(({ post, breakdown }) => (
                <PostCard
                  key={post.id}
                  post={post}
                  breakdown={breakdown}
                  user={currentUser}
                  onToggleLike={handleToggleLike}
                  onAddComment={handleAddComment}
                  onShare={handleShare}
                  onExplain={handleExplain}
                />
              ))}
              {visibleCount < ranked.length && (
                <div className="flex justify-center py-3">
                  <button
                    type="button"
                    onClick={loadMore}
                    className="text-xs px-4 py-2 rounded-full bg-slate-200 text-slate-800 hover:bg-slate-300"
                  >
                    Daha fazla yükle
                  </button>
                </div>
              )}
            </div>
          </section>
          <RightSidebar />
        </div>
      </main>
      {explainState && (
        <ExplainPanel
          post={explainState.post}
          user={currentUser}
          breakdown={explainState.breakdown}
          onClose={() => setExplainState(null)}
        />
      )}
    </div>
  );
}


