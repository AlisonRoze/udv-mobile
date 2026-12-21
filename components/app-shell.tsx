"use client";

import { useState } from "react";
import { CharacterScreen } from "@/components/character-screen";
import { CollectionScreen } from "@/components/collection-screen";
import { HomeScreen } from "@/components/home-screen";
import type { TabId } from "@/components/nav-tabs";
import { keepCurrent, openSaved, removeHero, replaceCurrent, useHeroes } from "@/lib/store";

export function AppShell() {
  const state = useHeroes();
  const [tab, setTab] = useState<TabId>("home");

  function createAndOpen() {
    replaceCurrent();
    setTab("character");
  }

  function saveCurrent() {
    keepCurrent();
    setTab("collection");
  }

  function showHero(id: string) {
    openSaved(id);
    setTab("character");
  }

  const alreadySaved = state ? state.saved.some((hero) => hero.id === state.current.id) : false;

  return (
    <div className="flex min-h-dvh justify-center bg-[#07080d]">
      <div className="flex min-h-dvh w-full max-w-[402px] flex-col bg-[#11131b]">
        <div className="h-14 shrink-0 rounded-b-[15px] bg-[#9a9a9a]/20" aria-hidden />
        <main className="flex-1 overflow-y-auto px-5">
          {!state ? (
            <p className="pt-16 text-center text-sm text-[#f0e6d4]/70">Открываем летопись…</p>
          ) : tab === "home" ? (
            <HomeScreen collectionCount={state.saved.length} onTab={setTab} onCreate={createAndOpen} />
          ) : tab === "character" ? (
            <CharacterScreen
              hero={state.current}
              saved={alreadySaved}
              collectionCount={state.saved.length}
              onTab={setTab}
              onSave={saveCurrent}
              onReroll={() => replaceCurrent()}
            />
          ) : (
            <CollectionScreen
              heroes={state.saved}
              onTab={setTab}
              onCreate={createAndOpen}
              onOpen={showHero}
              onDelete={removeHero}
            />
          )}
        </main>
        <div
          className="flex h-[72px] shrink-0 items-end justify-center rounded-t-[15px] bg-[#9a9a9a]/20 pb-2"
          aria-hidden
        >
          <span className="mb-2 h-1.5 w-32 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}
