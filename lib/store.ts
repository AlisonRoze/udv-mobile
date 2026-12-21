"use client";

import { useSyncExternalStore } from "react";
import { createCharacter, type Character } from "@/lib/character";
import { loadState, saveState, type AppState } from "@/lib/storage";

let memory: AppState | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function read(): AppState {
  if (memory) return memory;
  memory = loadState();
  saveState(memory);
  return memory;
}

function write(next: AppState) {
  memory = next;
  saveState(next);
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useHeroes() {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function replaceCurrent(hero: Character = createCharacter()) {
  const state = read();
  write({ ...state, current: hero });
}

export function keepCurrent() {
  const state = read();
  if (state.saved.some((hero) => hero.id === state.current.id)) return;
  write({ ...state, saved: [state.current, ...state.saved] });
}

export function removeHero(id: string) {
  const state = read();
  write({ ...state, saved: state.saved.filter((hero) => hero.id !== id) });
}

export function openSaved(id: string) {
  const state = read();
  const hero = state.saved.find((item) => item.id === id);
  if (!hero) return;
  write({ ...state, current: hero });
}
