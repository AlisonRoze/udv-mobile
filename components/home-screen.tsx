import { BookOpenText, Dices, Sparkles, Swords } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavTabs, type TabId } from "@/components/nav-tabs";
import { Portrait } from "@/components/portrait";

const FEATURES = [
  {
    title: "5 рас",
    text: "От человека до драконида",
    icon: Sparkles,
  },
  {
    title: "5 классов",
    text: "Воин, маг, вор и другие",
    icon: Swords,
  },
  {
    title: "Характеристики",
    text: "Значения от 1 до 20",
    icon: Dices,
  },
  {
    title: "История",
    text: "Уникальная предыстория",
    icon: BookOpenText,
  },
];

export function HomeScreen({
  collectionCount,
  onTab,
  onCreate,
}: {
  collectionCount: number;
  onTab: (tab: TabId) => void;
  onCreate: () => void;
}) {
  return (
    <div className="flex flex-col gap-5 pb-6">
      <header className="pt-8">
        <h1 className="font-[family-name:var(--font-kelly)] text-[28px] leading-none text-[#f0d49f]">
          Создай своего героя
        </h1>
        <p className="mt-4 max-w-[347px] text-base leading-snug text-[#f0e6d4]">
          Один клик — и новая история готова начаться.
        </p>
      </header>

      <NavTabs active="home" collectionCount={collectionCount} onChange={onTab} />
      <Portrait label="Место для портрета героя" />

      <section className="rounded-2xl bg-[#242630] px-4 py-4">
        <h2 className="font-[family-name:var(--font-kelly)] text-xl text-[#f0e6d4]">
          Сгенерируй своего персонажа
        </h2>
        <p className="mt-2 text-sm leading-snug text-[#f0e6d4]/80">
          Случайное имя, раса, класс, способности, экипировка и предыстория.
        </p>
        <Button
          className="mt-4 h-[37px] w-full rounded-[25px] bg-[#e25507] text-base font-bold text-white hover:bg-[#c94806]"
          onClick={onCreate}
        >
          Создать персонажа
        </Button>
      </section>

      <section>
        <h2 className="font-[family-name:var(--font-kelly)] text-xl text-[#f4ead7]">Возможности</h2>
        <div className="mt-4 grid grid-cols-2 gap-5">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="h-[125px] rounded-2xl bg-[#242630] p-3">
                <span className="flex size-[39px] items-center justify-center rounded-2xl bg-[#a77a35] text-[#1a140c]">
                  <Icon className="size-4" />
                </span>
                <h3 className="mt-2 text-sm font-medium text-[#f4ead7]">{feature.title}</h3>
                <p className="mt-1 text-xs leading-snug text-white/80">{feature.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
