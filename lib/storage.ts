import { createCharacter, type Character } from "@/lib/character";

const CURRENT_KEY = "udv-current";
const SAVED_KEY = "udv-saved";

export type AppState = {
  current: Character;
  saved: Character[];
};

function isCharacter(value: unknown): value is Character {
  if (!value || typeof value !== "object") return false;
  const hero = value as Partial<Character>;
  return (
    typeof hero.id === "string" &&
    typeof hero.name === "string" &&
    typeof hero.race === "string" &&
    typeof hero.className === "string" &&
    typeof hero.story === "string" &&
    !!hero.stats
  );
}

export function loadState(): AppState {
  if (typeof window === "undefined") {
    return { current: createCharacter(), saved: [] };
  }

  try {
    const savedRaw = window.localStorage.getItem(SAVED_KEY);
    const currentRaw = window.localStorage.getItem(CURRENT_KEY);
    const saved = savedRaw ? (JSON.parse(savedRaw) as unknown[]) : [];
    const current = currentRaw ? (JSON.parse(currentRaw) as unknown) : null;
    const heroes = Array.isArray(saved) ? saved.filter(isCharacter) : [];

    return {
      current: isCharacter(current) ? current : createCharacter(),
      saved: heroes,
    };
  } catch {
    return { current: createCharacter(), saved: [] };
  }
}

export function saveState(state: AppState) {
  window.localStorage.setItem(CURRENT_KEY, JSON.stringify(state.current));
  window.localStorage.setItem(SAVED_KEY, JSON.stringify(state.saved));
}
