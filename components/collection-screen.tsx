import { Bookmark, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavTabs, type TabId } from "@/components/nav-tabs";
import type { Character } from "@/lib/character";

export function CollectionScreen({
  heroes,
  onTab,
  onCreate,
  onOpen,
  onDelete,
}: {
  heroes: Character[];
  onTab: (tab: TabId) => void;
  onCreate: () => void;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-4 pb-6">
      <header className="pt-8">
        <h1 className="font-[family-name:var(--font-kelly)] text-[28px] leading-none text-[#f2d6a0]">
          Сохранённые герои
        </h1>
        <p className="mt-4 text-base text-[#f0e6d4]">Персонажи, которых ты решил оставить.</p>
      </header>

      <NavTabs active="collection" collectionCount={heroes.length} onChange={onTab} />

      <p className="mx-auto w-fit rounded-2xl bg-[#a77a35]/30 px-8 py-2 text-base font-bold text-[#e4ca98]">
        Твоя коллекция
      </p>

      {heroes.length === 0 ? (
        <section className="rounded-2xl bg-[#242630] px-5 py-6 text-center">
          <span className="mx-auto flex size-[52px] items-center justify-center rounded-2xl bg-[#a77a35] text-[#1a140c]">
            <Bookmark className="size-5" />
          </span>
          <h2 className="mt-3 text-base font-bold text-[#f0e6d4]">Коллекция пока пуста</h2>
          <p className="mx-auto mt-1 max-w-[256px] text-sm leading-snug text-[#f0e6d4]/70">
            Создай героя и нажми «Сохранить персонажа».
          </p>
          <Button
            className="mt-4 h-[37px] rounded-[25px] bg-[#e25507] px-8 text-base font-bold text-white hover:bg-[#c94806]"
            onClick={onCreate}
          >
            Создать героя
          </Button>
        </section>
      ) : (
        <ul className="flex flex-col gap-4">
          {heroes.map((hero) => (
            <li key={hero.id} className="rounded-2xl bg-[#242630] px-3 py-4">
              <div className="flex items-start gap-3">
                <span
                  className="flex size-[52px] shrink-0 items-center justify-center rounded-2xl bg-[#a77a35] font-[family-name:var(--font-kelly)] text-xl text-[#1a140c]"
                  aria-hidden
                >
                  {hero.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-[family-name:var(--font-kelly)] text-2xl leading-none text-[#f0e6d4]">
                    {hero.name}
                  </h2>
                  <p className="mt-1 text-base font-bold text-[#f0e6d4]">
                    {hero.race} · {hero.className}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Удалить ${hero.name}`}
                  onClick={() => onDelete(hero.id)}
                  className="flex h-[37px] w-[67px] shrink-0 items-center justify-center rounded-[25px] border border-[#c23737]"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#c23737] text-white">
                    <Trash2 className="size-3.5" />
                  </span>
                </button>
              </div>
              <p className="mt-3 inline-flex h-[26px] items-center rounded-2xl bg-[#203c34] px-4 text-base font-bold text-[#04b74c]">
                Сохранён
              </p>
              <Button
                className="mt-3 h-[37px] w-full rounded-[25px] bg-[#e25507] text-base font-bold text-white hover:bg-[#c94806]"
                onClick={() => onOpen(hero.id)}
              >
                Открыть карточку
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
