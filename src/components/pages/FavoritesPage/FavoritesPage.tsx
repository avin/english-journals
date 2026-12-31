import { useState } from "react";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { PracticeTrigger } from "@/components/lesson/PracticeTrigger/PracticeTrigger";
import { SectionView } from "@/components/lesson/SectionView/SectionView";
import { usePracticeStart } from "@/components/lesson/TranslationPracticeProvider/TranslationPracticeProvider";
import { routes } from "@/constants/routes";
import { groupFavorites } from "@/lib/favorite-groups";
import { getFavorites, isFavorite, useFavorites } from "@/lib/favorites";
import type { Favorite } from "@/lib/favorites";
import { escapeText } from "@/lib/lesson-text";
import styles from "./FavoritesPage.module.scss";

const viewStorageKey = "english-journals-favorites-view";
const views = [
  { id: "all", label: "Все вместе" },
  { id: "lessons", label: "По урокам" },
] as const;

interface FavoritesListProps {
  pairs: Favorite[];
  lessonTitle?: string;
}

function FavoritesList({ pairs, lessonTitle }: FavoritesListProps) {
  const favorites = useFavorites();
  const practiceStart = usePracticeStart();
  const [items] = useState(() =>
    pairs.map(({ en, ru }) => ({ en: escapeText(en), ru: escapeText(ru) })),
  );
  const current = pairs.filter((pair) => isFavorite(favorites, pair));

  if (!current.length) {
    return null;
  }

  return (
    <>
      {lessonTitle && (
        <div className={styles.lesson}>
          <h2>{lessonTitle}</h2>
          <PracticeTrigger
            label={`Тренировка перевода: ${lessonTitle}`}
            title="Тренировка перевода предложений этого урока"
            onClick={() => practiceStart?.current?.(current)}
          />
        </div>
      )}
      <Group>
        <TransExercise direction="ru-en" favoritesOnly items={items} />
      </Group>
    </>
  );
}

export function FavoritesPage() {
  const favorites = useFavorites();
  // Убранная пара сохраняет своё место: в тренировке её можно сразу вернуть.
  const [pairs] = useState(getFavorites);
  const [groups] = useState(() => groupFavorites(pairs));
  const [view, setView] = useState(() =>
    localStorage.getItem(viewStorageKey) === "lessons" ? "lessons" : "all",
  );

  return (
    <SectionView
      sectionKey="favorites"
      title="Избранное"
      backPath={routes.home}
      backLabel="← Курсы"
    >
      {pairs.some((pair) => isFavorite(favorites, pair)) ? (
        <>
          <fieldset className={styles.views} aria-label="Показ избранного">
            {views.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => {
                  setView(id);
                  localStorage.setItem(viewStorageKey, id);
                }}
              >
                {label}
              </button>
            ))}
          </fieldset>
          {view === "all" ? (
            <FavoritesList pairs={pairs} />
          ) : (
            groups.map((group) => (
              <FavoritesList key={group.title} pairs={group.pairs} lessonTitle={group.title} />
            ))
          )}
        </>
      ) : (
        <p>В избранном пока ничего нет.</p>
      )}
    </SectionView>
  );
}
