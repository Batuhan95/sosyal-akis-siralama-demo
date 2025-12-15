"use client";

import type { Weights } from "@/lib/types";
import { DEFAULT_WEIGHTS } from "@/lib/ranking";

type Props = {
  weights: Weights;
  onChange: (w: Weights) => void;
  onClose: () => void;
};

export default function WeightsModal({ weights, onChange, onClose }: Props) {
  const handleChange = (key: keyof Weights, value: number) => {
    const v = Math.min(1, Math.max(0, value));
    onChange({ ...weights, [key]: v });
  };

  const reset = () => {
    onChange(DEFAULT_WEIGHTS);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Sıralama Ayarları</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-slate-500 hover:text-slate-800"
          >
            Kapat
          </button>
        </div>
        <p className="text-xs text-slate-500">
          Akıştaki gönderilerin sıralanmasında kullanılan faktörlerin ağırlığını
          0 ile 1 arasında ince ayar yapabilirsiniz.
        </p>
        <div className="space-y-3 text-xs">
          {[
            ["engagement", "Etkileşim"],
            ["watch", "İzleme"],
            ["fight", "Tartışma"],
            ["freshness", "Güncellik"]
          ].map(([key, label]) => {
            const k = key as keyof Weights;
            const val = weights[k];
            return (
              <div key={key} className="space-y-1">
                <div className="flex justify-between">
                  <span className="font-medium">{label}</span>
                  <span className="font-mono">{val.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={val}
                  onChange={(e) => handleChange(k, parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            );
          })}
        </div>
        <div className="flex justify-between pt-2">
          <button
            type="button"
            onClick={reset}
            className="text-xs px-3 py-1.5 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            Varsayılana dön
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-xs px-3 py-1.5 rounded-full bg-blue-600 text-white"
          >
            Tamam
          </button>
        </div>
      </div>
    </div>
  );
}


