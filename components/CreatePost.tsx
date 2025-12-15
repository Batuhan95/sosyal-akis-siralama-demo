"use client";

import { useState } from "react";

type Props = {
  onCreate: (text: string) => void;
};

export default function CreatePost({ onCreate }: Props) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onCreate(trimmed);
    setText("");
  };

  return (
    <section className="bg-white rounded-lg shadow-sm p-3 mb-3">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-9 h-9 rounded-full bg-slate-200" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ne düşünüyorsun?"
          className="flex-1 text-sm px-3 py-2 rounded-full border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSubmit}
          className="text-xs px-3 py-1.5 rounded-full bg-blue-600 text-white disabled:bg-slate-300"
          disabled={!text.trim()}
        >
          Paylaş
        </button>
      </div>
    </section>
  );
}


