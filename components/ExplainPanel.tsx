"use client";

import type { Breakdown, Post, User } from "@/lib/types";
import { formatTimeAgo } from "@/lib/time";

type Props = {
  post: Post;
  user: User;
  breakdown: Breakdown;
  onClose: () => void;
};

function explanationText(post: Post, breakdown: Breakdown, user: User): string {
  if (breakdown.engagementProbability >= 0.7 && post.hasVideo) {
    return `${user.name} için bu gönderi hem yüksek etkileşim potansiyeline hem de video içeriğine sahip olduğu için akışta öne çıkarıldı. Güncellik ve tahmini izlenme süresi de bu kararı destekliyor.`;
  }
  if (post.tags.includes("politics") || post.tags.includes("economy")) {
    return `Bu gönderi, ilgi alanlarınızla ilişkili politika/ekonomi etiketleri ve tartışma olasılığı nedeniyle üst sıralarda yer alıyor. Güncellik skoru yüksek olduğu için, benzer içeriklere göre biraz daha öne çekildi.`;
  }
  if (post.tags.includes("humor")) {
    return `Mizaha olan eğiliminiz ve bu gönderinin kaliteli/mizahi içeriği, etkileşim olasılığını artırarak sıralamada yukarı taşınmasına neden oldu. Güncellik ve mevcut beğeni/yorum sayıları da bu konumu güçlendiriyor.`;
  }
  return `Bu gönderi; temel kalite, güncellik ve mevcut etkileşim sinyallerinin dengeli birleşimi sonucunda bu konumda gösteriliyor. Kullandığınız sıralama ayarlarında hiçbir faktör baskın olmadığı için gönderi orta-yüksek bir skor elde etti.`;
}

export default function ExplainPanel({
  post,
  user,
  breakdown,
  onClose
}: Props) {
  const text = explanationText(post, breakdown, user);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30">
      <div className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold">Neden bunu görüyorsun?</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-slate-500 hover:text-slate-800"
          >
            Kapat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4 text-sm">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
            <p className="text-xs text-slate-500">Gönderi özeti</p>
            <p className="font-medium text-slate-800">{post.authorName}</p>
            <p className="text-xs text-slate-500">
              {formatTimeAgo(post.createdAt)}
            </p>
            <p className="mt-2 text-sm text-slate-800 line-clamp-2">
              {post.text}
            </p>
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
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Skor Kırılımı</h3>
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
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold text-sm">Kısa Açıklama</h3>
            <p className="text-sm text-slate-700">{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}


