"use client";

const menuItems = [
  { id: "home", label: "Ana Sayfa" },
  { id: "friends", label: "Arkadaşlar" },
  { id: "groups", label: "Gruplar" },
  { id: "video", label: "Video" },
  { id: "saved", label: "Kaydedilenler" }
];

export default function LeftSidebar() {
  return (
    <aside className="hidden lg:block w-60 shrink-0">
      <div className="sticky top-12 space-y-2 px-2 pt-3">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-sm text-slate-800"
          >
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs">
              {item.label.charAt(0)}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}


