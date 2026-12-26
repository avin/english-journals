import { useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./MaskedText.module.scss";

interface Props {
  children: ReactNode;
  className?: string;
}

export function MaskedText({ children, className }: Props) {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <span className={cn(styles.run, className)}>
      <span
        className={isRevealed ? undefined : styles.hidden}
        data-speech-hidden={!isRevealed || undefined}
      >
        {children}
      </span>
      {!isRevealed && (
        <button
          type="button"
          className={styles.mask}
          onClick={() => setIsRevealed(true)}
          aria-label="Показать скрытый ответ"
        />
      )}
    </span>
  );
}
