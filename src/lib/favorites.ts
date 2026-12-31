import { createContext, useSyncExternalStore } from "react";
import type { PracticePair } from "@/lib/translation-practice";

export interface Favorite extends PracticePair {
  /** Раздел, из которого добавлена пара: «курс/раздел». */
  section?: string;
}

/** Открытый раздел урока; вне урока — null. */
export const FavoriteSectionContext = createContext<string | null>(null);

const storageKey = "english-journals-favorites";
const empty: Favorite[] = [];
const listeners = new Set<() => void>();
// Возвращённая вне урока пара остаётся в своём уроке.
const removedSections = new Map<string, string | undefined>();
let favorites: Favorite[] | null = null;

function isStoredFavorite(value: unknown): value is Favorite {
  const pair = value as Partial<Favorite> | null;
  return (
    typeof pair?.en === "string" &&
    typeof pair.ru === "string" &&
    (pair.section === undefined || typeof pair.section === "string")
  );
}

function readFavorites() {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(stored) ? stored.filter(isStoredFavorite) : empty;
  } catch {
    return empty;
  }
}

function onStorage(event: StorageEvent) {
  if (event.key === storageKey || event.key === null) {
    favorites = null;
    for (const listener of listeners) {
      listener();
    }
  }
}

function subscribe(listener: () => void) {
  if (!listeners.size) {
    window.addEventListener("storage", onStorage);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      window.removeEventListener("storage", onStorage);
      favorites = null;
    }
  };
}

export function getFavorites() {
  return (favorites ??= readFavorites());
}

export function useFavorites() {
  return useSyncExternalStore(subscribe, getFavorites, () => empty);
}

export function isFavorite(list: PracticePair[], { en, ru }: PracticePair) {
  return list.some((item) => item.en === en && item.ru === ru);
}

export function toggleFavorite({ en, ru }: PracticePair, section: string | null) {
  const current = getFavorites();
  const key = JSON.stringify([en, ru]);
  const existing = current.find((item) => item.en === en && item.ru === ru);
  if (existing) {
    removedSections.set(key, existing.section);
    favorites = current.filter((item) => item !== existing);
  } else {
    favorites = [...current, { en, ru, section: section ?? removedSections.get(key) }];
  }
  localStorage.setItem(storageKey, JSON.stringify(favorites));
  for (const listener of listeners) {
    listener();
  }
}
