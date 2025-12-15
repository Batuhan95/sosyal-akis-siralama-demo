"use client";

const suggestedPeople = [
  "Zeynep Akın",
  "Can Erdem",
  "Selin Aydıner",
  "Burak Koç",
  "İrem Öztürk"
];

const trendingTags = ["economy", "sports", "politics", "humor", "technology"];

const activePeople = [
  "Mert",
  "Ece",
  "Onur",
  "Derya",
  "Ali",
  "Ceren"
];

export default function RightSidebar() {
  return (
    <aside className="hidden xl:block w-72 shrink-0">
      <div className="sticky top-12 space-y-4 px-2 pt-3">
        <section className="bg-white rounded-lg shadow-sm p-3">
          <h3 className="text-sm font-semibold mb-2">Önerilen Kişiler</h3>
          <ul className="space-y-2 text-sm">
            {suggestedPeople.map((name) => (
              <li key={name} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-slate-100" />
                  <span className="truncate">{name}</span>
                </div>
                <button className="text-xs px-2 py-0.5 rounded-full bg-blue-600 text-white">
                  Ekle
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-lg shadow-sm p-3">
          <h3 className="text-sm font-semibold mb-2">Trend Etiketler</h3>
          <div className="flex flex-wrap gap-1">
            {trendingTags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-sm p-3">
          <h3 className="text-sm font-semibold mb-2">Aktif Kişiler</h3>
          <ul className="space-y-1 text-sm">
            {activePeople.map((name) => (
              <li key={name} className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-7 h-7 rounded-full bg-slate-100" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
                </div>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  );
}


