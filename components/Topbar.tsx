"use client";

import { useState } from "react";
import type { User, Weights } from "@/lib/types";
import WeightsModal from "./WeightsModal";

type Props = {
  users: User[];
  currentUser: User;
  weights: Weights;
  onChangeUser: (id: string) => void;
  onChangeWeights: (w: Weights) => void;
};

export default function Topbar({
  users,
  currentUser,
  weights,
  onChangeUser,
  onChangeWeights
}: Props) {
  const [openWeights, setOpenWeights] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-3 py-2 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            S
          </div>
          <span className="font-semibold text-sm hidden sm:inline">
            Sosyal Akış
          </span>
        </div>

        <div className="flex-1">
          <input
            placeholder="Akışta ara..."
            className="w-full max-w-md text-sm px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="button"
          onClick={() => setOpenWeights(true)}
          className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700"
          aria-label="Sıralama ayarları"
        >
          <span className="text-lg leading-none">≡</span>
        </button>

        <div className="relative">
          <button
            type="button"
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200"
            aria-label="Bildirimler"
          >
            <span className="text-lg leading-none">🔔</span>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] leading-none px-1.5 py-0.5 rounded-full">
              7
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full ${currentUser.avatarColor} text-white flex items-center justify-center text-xs font-semibold`}
          >
            {currentUser.name.charAt(0)}
          </div>
          <select
            className="hidden sm:block text-xs border border-slate-200 rounded-md px-2 py-1 bg-white"
            value={currentUser.id}
            onChange={(e) => onChangeUser(e.target.value)}
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {openWeights && (
        <WeightsModal
          weights={weights}
          onChange={onChangeWeights}
          onClose={() => setOpenWeights(false)}
        />
      )}
    </header>
  );
}


