import { Bookmark, House, UserRound } from "lucide-react";

export type TabId = "home" | "character" | "collection";

const TABS: { id: TabId; label: string; icon: typeof House }[] = [
  { id: "home", label: "Главная", icon: House },
  { id: "character", label: "Персонаж", icon: UserRound },
  { id: "collection", label: "Коллекция", icon: Bookmark },
];

export function NavTabs({
  active,
  collectionCount,
  onChange,
}: {
  active: TabId;
  collectionCount: number;
  onChange: (tab: TabId) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-[15px]" role="tablist" aria-label="Разделы">
      {TABS.map((tab) => {
        const selected = tab.id === active;
        const Icon = tab.icon;
        const label =
          tab.id === "collection" && collectionCount > 0
            ? `Коллекция (${collectionCount})`
            : tab.label;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={`flex h-[55px] flex-col items-center justify-center gap-1 rounded-2xl ${
              selected ? "bg-[#a77a35] text-black/80" : "bg-[#242630] text-white/80"
            }`}
          >
            <span
              className={`flex h-[27px] w-7 items-center justify-center rounded-2xl ${
                selected ? "bg-black text-[#f0e6d4]" : "bg-white text-[#242630]"
              }`}
            >
              <Icon className="size-3.5" strokeWidth={2.4} />
            </span>
            <span className="max-w-full truncate px-1 text-[11px] leading-none">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
