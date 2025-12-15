"use client";

import { useState } from "react";
import type { Breakdown, Post, User } from "@/lib/types";
import { formatTimeAgo } from "@/lib/time";

type Props = {
  post: Post;
  breakdown?: Breakdown;
  user: User;
  onToggleLike: (id: string) => void;
  onAddComment: (id: string, text: string) => void;
  onShare: (id: string) => void;
  onExplain: (post: Post, breakdown: Breakdown) => void;
};

export default function PostCard({
  post,
  breakdown,
  user,
  onToggleLike,
  onAddComment,
  onShare,
  onExplain
}: Props) {
  const [showComments, setShowComments] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked((prev) => !prev);
    onToggleLike(post.id);
  };

  const handleComment = () => {
    const t = commentText.trim();
    if (!t) return;
    onAddComment(post.id, t);
    setCommentText("");
    setShowComments(true);
  };

  const handleShare = () => {
    onShare(post.id);
  };

  const canExplain = breakdown !== undefined;

  const textContent = expanded ? post.text : post.text;

  return (
    <article className="bg-white rounded-lg shadow-sm p-3 space-y-2 text-sm">
      <div className="flex items-start gap-2">
        <div className="w-9 h-9 rounded-full bg-slate-200" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900">
                {post.authorName}
              </p>
              <p className="text-xs text-slate-500">
                {formatTimeAgo(post.createdAt)}
              </p>
            </div>
          </div>
          <div className="mt-1 text-slate-900">
            <p className={expanded ? "" : "line-clamp-2"}>{textContent}</p>
            {post.text.length > 160 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-1 text-xs text-blue-600 hover:underline"
              >
                {expanded ? "Daha az göster" : "Devamını gör"}
              </button>
            )}
          </div>
          {post.hasVideo && (
            <div className="mt-2 h-40 rounded-lg bg-slate-900/80 flex items-center justify-center text-xs text-slate-100">
              Video önizleme (demo)
            </div>
          )}
          <div className="mt-2 flex flex-wrap gap-1">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
              >
                #{tag}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600">
            <span>
              {post.likeCount} beğeni · {post.commentCount} yorum ·{" "}
              {post.shareCount} paylaşım
            </span>
            {canExplain && (
              <button
                type="button"
                onClick={() => onExplain(post, breakdown!)}
                className="text-[11px] text-blue-600 hover:underline"
              >
                Neden bunu görüyorum?
              </button>
            )}
          </div>
          <div className="mt-2 border-t border-slate-100 pt-1 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={handleLike}
              className={`px-2 py-1 rounded-md flex-1 text-center ${
                liked ? "text-blue-600 font-semibold" : "text-slate-700"
              } hover:bg-slate-100`}
            >
              Beğen
            </button>
            <button
              type="button"
              onClick={() => setShowComments((v) => !v)}
              className="px-2 py-1 rounded-md flex-1 text-center text-slate-700 hover:bg-slate-100"
            >
              Yorum
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="px-2 py-1 rounded-md flex-1 text-center text-slate-700 hover:bg-slate-100"
            >
              Paylaş
            </button>
          </div>

          {showComments && (
            <div className="mt-2 space-y-2">
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-200" />
                <div className="flex-1">
                  <div className="flex gap-1">
                    <input
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Yorum yaz..."
                      className="flex-1 text-xs px-2 py-1.5 rounded-full border border-slate-200 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={handleComment}
                      className="text-[11px] px-2 py-1 rounded-full bg-blue-600 text-white disabled:bg-slate-300"
                      disabled={!commentText.trim()}
                    >
                      Gönder
                    </button>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                {post.comments.slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-start gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-200" />
                    <div className="bg-slate-100 rounded-2xl px-3 py-1.5 text-[11px]">
                      <p className="font-semibold text-slate-900">
                        {c.author}
                      </p>
                      <p className="text-slate-800">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <p className="hidden text-[10px] text-slate-500">
        Görüntüleyen: {user.name}
      </p>
    </article>
  );
}


