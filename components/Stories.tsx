"use client";

const stories = [
  { id: 1, name: "Ayşe", label: "Bugünün özeti" },
  { id: 2, name: "Mehmet", label: "Maç günü" },
  { id: 3, name: "Elif", label: "Kahve molası" },
  { id: 4, name: "Zeynep", label: "Yeni dizi" },
  { id: 5, name: "Can", label: "Ofis keyfi" },
  { id: 6, name: "Burak", label: "Kısa tatil" }
];

export default function Stories() {
  return (
    <section className="bg-white rounded-lg shadow-sm p-3 mb-3">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-semibold">Hikâyeler</h2>
        <button className="text-xs text-blue-600 hover:underline">
          Tümünü gör
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1">
        {stories.map((s) => (
          <div
            key={s.id}
            className="min-w-[90px] h-32 rounded-xl bg-slate-100 flex flex-col justify-between p-2 text-xs text-slate-800"
          >
            <div className="flex items-center gap-1">
              <div className="w-7 h-7 rounded-full bg-slate-200" />
              <span className="font-semibold truncate">{s.name}</span>
            </div>
            <p className="text-[11px] line-clamp-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


