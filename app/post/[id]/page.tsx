import { notFound } from "next/navigation";
import { findPostById, findUserById, scorePost, DEFAULT_WEIGHTS } from "@/lib/ranking";
import { formatTimeAgo } from "@/lib/time";

type PageProps = {
  params: { id: string };
};

export default function PostPage({ params }: PageProps) {
  const post = findPostById(params.id);
  const user = findUserById("u1");

  if (!post || !user) {
    notFound();
  }

  const breakdown = scorePost(post, user, DEFAULT_WEIGHTS);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-3xl mx-auto px-3 py-6 space-y-4">
        <h1 className="text-xl font-semibold">Gönderi Detayı</h1>
        <article className="bg-white rounded-lg shadow-sm p-4 space-y-2 text-sm">
          <div className="flex items-start gap-2">
            <div className="w-9 h-9 rounded-full bg-slate-200" />
            <div>
              <p className="font-semibold text-slate-900">
                {post.authorName}
              </p>
              <p className="text-xs text-slate-500">
                {formatTimeAgo(post.createdAt)}
              </p>
            </div>
          </div>
          <p className="text-slate-900">{post.text}</p>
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
        </article>
        <section className="bg-white rounded-lg shadow-sm p-4 text-sm space-y-2">
          <h2 className="font-semibold text-sm">Sıralama Açıklaması (özet)</h2>
          <table className="w-full text-xs border border-slate-200 rounded-lg overflow-hidden">
            <tbody>
              <tr className="bg-slate-50">
                <td className="px-3 py-2 border-b border-slate-200">
                  Etkileşim Olasılığı
                </td>
                <td className="px-3 py-2 border-b border-slate-200 font-mono">
                  {breakdown.engagementProbability.toFixed(3)}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-slate-100">
                  İzleme Tahmini
                </td>
                <td className="px-3 py-2 border-b border-slate-100 font-mono">
                  {breakdown.watchTimePrediction.toFixed(3)}
                </td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-3 py-2 border-b border-slate-200">
                  Tartışma Olasılığı
                </td>
                <td className="px-3 py-2 border-b border-slate-200 font-mono">
                  {breakdown.commentFightProbability.toFixed(3)}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-slate-100">
                  Güncellik Skoru
                </td>
                <td className="px-3 py-2 border-b border-slate-100 font-mono">
                  {breakdown.freshnessScore.toFixed(3)}
                </td>
              </tr>
              <tr className="bg-slate-100">
                <td className="px-3 py-2 font-semibold">Ağırlıklı Toplam</td>
                <td className="px-3 py-2 font-semibold font-mono">
                  {breakdown.weightedScore.toFixed(4)}
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}


