import { useContext } from "react";
import { cn } from "@/lib/cn";
import { FavoriteSectionContext, toggleFavorite } from "@/lib/favorites";
import type { PracticePair } from "@/lib/translation-practice";
import styles from "./FavoriteButton.module.scss";

interface Props {
  pair: PracticePair;
  pressed: boolean;
  className: string;
}

export function FavoriteButton({ pair, pressed, className }: Props) {
  const section = useContext(FavoriteSectionContext);

  return (
    <button
      type="button"
      className={cn(styles.button, className)}
      aria-label={pressed ? "Убрать из избранного" : "Добавить в избранное"}
      aria-pressed={pressed}
      onClick={() => toggleFavorite(pair, section)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 0 0-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69z" />
      </svg>
    </button>
  );
}
