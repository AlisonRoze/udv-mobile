import { Gem, Sword } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavTabs, type TabId } from "@/components/nav-tabs";
import { Portrait } from "@/components/portrait";
import { yearsLabel, type Character } from "@/lib/character";

const STATS: { key: keyof Character["stats"]; label: string }[] = [
  { key: "strength", label: "Сила" },
  { key: "agility", label: "Ловкость" },
  { key: "intellect", label: "Интеллект" },
  { key: "luck", label: "Удача" },
];

export function CharacterScreen({
  hero,
  saved,
  collectionCount,
  onTab,
  onSave,
  onReroll,
}: {
  hero: Character | null;
  saved: boolean;
  collectionCount: number;
  onTab: (tab: TabId) => void;
  onSave: () => void;
  onReroll: () => void;
}) {
  return (
    <div className="flex flex-col gap-4 pb-6">
      <header className="pt-8">
        <h1 className="font-[family-name:var(--font-kelly)] text-[28px] leading-none text-[#f2d6a0]">
          Твой персонаж
        </h1>
      </header>
      <NavTabs active="character" collectionCount={collectionCount} onChange={onTab} />

      {hero ? (
        <>
          <Portrait raceId={hero.raceId} label={`Портрет: ${hero.name}`} />
          <p className="w-fit rounded-2xl bg-[#203c34] px-4 py-2 text-base font-bold text-white">
            {hero.race} · {hero.className}
          </p>
          <div>
            <h2 className="font-[family-name:var(--font-kelly)] text-[28px] leading-none text-[#f0e6d4]">
              {hero.name}
            </h2>
            <p className="mt-2 text-base font-semibold text-[#f0e6d4]/80">{yearsLabel(hero.age)}</p>
          </div>

          <section className="border-t border-white/15 pt-4">
            <h2 className="font-[family-name:var(--font-kelly)] text-xl text-[#f0e6d4]">Характеристики</h2>
            <ul className="mt-3 flex flex-col gap-4">
              {STATS.map((stat) => {
                const value = hero.stats[stat.key];
                return (
                  <li key={stat.key}>
                    <div className="mb-1.5 flex items-baseline justify-between text-base font-medium">
                      <span className="text-[#f0e6d4]/80">{stat.label}</span>
                      <span className="text-[#a77a35]">
                        {value}/20
                      </span>
                    </div>
                    <div className="h-5 overflow-hidden rounded-2xl bg-[#41414a]">
                      <div
                        className="h-full rounded-2xl bg-[#a77a35]"
                        style={{ width: `${(value / 20) * 100}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="border-t border-white/15 pt-4">
            <h2 className="font-[family-name:var(--font-kelly)] text-xl text-[#f0e6d4]">Экипировка</h2>
            <ul className="mt-4 flex flex-col gap-4">
              <li className="flex items-center gap-3">
                <span className="flex size-[38px] shrink-0 items-center justify-center rounded-2xl bg-[#a77a35] text-[#1a140c]">
                  <Sword className="size-4" />
                </span>
                <span>
                  <span className="block text-xs text-[#f0e6d4]">Оружие</span>
                  <span className="block text-xl leading-tight text-white">{hero.weapon}</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex size-[39px] shrink-0 items-center justify-center rounded-2xl bg-[#a77a35] text-[#1a140c]">
                  <Gem className="size-4" />
                </span>
                <span>
                  <span className="block text-xs text-[#f0e6d4]">Особый предмет</span>
                  <span className="block text-xl leading-tight text-white">{hero.relic}</span>
                </span>
              </li>
            </ul>
          </section>

          <section className="border-t border-white/15 pt-4">
            <h2 className="font-[family-name:var(--font-kelly)] text-xl text-[#f0e6d4]">История персонажа</h2>
            <p className="mt-2 text-base leading-relaxed text-white">{hero.story}</p>
          </section>

          <div className="mt-2 flex flex-col gap-3">
            <Button
              className="h-[37px] w-full rounded-[25px] bg-[#e25507] text-base font-bold text-white hover:bg-[#c94806]"
              onClick={onSave}
            >
              {saved ? "Открыть в коллекции" : "Сохранить персонажа"}
            </Button>
            <Button
              variant="outline"
              className="h-[37px] w-full rounded-[25px] border-[#e25507] bg-transparent text-base font-bold text-white hover:bg-[#e25507]/15 hover:text-white"
              onClick={onReroll}
            >
              Сгенерировать заново
            </Button>
          </div>
        </>
      ) : (
        <section className="rounded-2xl bg-[#242630] px-5 py-8 text-center">
          <h2 className="font-[family-name:var(--font-kelly)] text-xl text-[#f0e6d4]">Персонажа ещё нет</h2>
          <p className="mt-2 text-sm leading-snug text-[#f0e6d4]/80">
            Вернись на главную и собери героя одним касанием.
          </p>
          <Button
            className="mt-5 h-[37px] rounded-[25px] bg-[#e25507] px-6 text-base font-bold text-white hover:bg-[#c94806]"
            onClick={() => onTab("home")}
          >
            На главную
          </Button>
        </section>
      )}
    </div>
  );
}
