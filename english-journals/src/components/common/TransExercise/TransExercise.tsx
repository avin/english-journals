import { useState } from "react";
import { renderTextParts } from "@/components/common/EnLine/EnLine";
import { MaskedText } from "@/components/common/MaskedText/MaskedText";
import { useRegisterPracticePairs } from "@/components/lesson/TranslationPracticeProvider/TranslationPracticeProvider";
import { cn } from "@/lib/cn";
import { fmt, isMaskPart, text } from "@/lib/lesson-text";
import styles from "./TransExercise.module.scss";

export interface TransExerciseItem {
  en: string;
  ru: string;
}

type Props =
  | {
      items: TransExerciseItem[];
      direction: "en-ru" | "ru-en";
      vocabulary?: boolean;
      excludeFromPractice?: boolean;
    }
  | {
      items: { en: string; en2: string }[];
      direction: "en-en2";
      vocabulary?: never;
      excludeFromPractice?: never;
    };

export function TransExercise(props: Props) {
  useRegisterPracticePairs(
    props.direction !== "en-en2" && !props.vocabulary && !props.excludeFromPractice
      ? props.items
      : null,
  );
  const { items, direction, vocabulary = false } = props;
  const pairs = items.map((item) => {
    const english = vocabulary ? [fmt(item.en, { bold: true })] : text(item.en);
    const secondSource = "en2" in item ? item.en2 : item.ru;
    const second = vocabulary ? [secondSource] : text(secondSource);
    return direction === "ru-en"
      ? { left: second, right: english }
      : { left: english, right: second };
  });
  const [order, setOrder] = useState<number[] | null>(null);
  const [swapped, setSwapped] = useState(false);
  const [translationVisibility, setTranslationVisibility] = useState<
    "original" | "hidden" | "revealed"
  >("original");
  const [maskVersion, setMaskVersion] = useState(0);
  const hideTranslation = translationVisibility === "hidden";
  const hasMaskedWords = pairs.some((item) => (swapped ? item.left : item.right).some(isMaskPart));
  const indices = order ?? pairs.map((_, index) => index);

  const shuffle = () => {
    const shuffled = [...indices];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    setOrder(shuffled);
  };

  return (
    <div className={styles.exercise} data-translation-exercise>
      <ul
        className={cn(styles.list, vocabulary && styles.vocabulary)}
        data-columns={!vocabulary || undefined}
        data-vocabulary={vocabulary || undefined}
      >
        {indices.map((index) => {
          const item = pairs[index];
          const left = swapped ? item.right : item.left;
          const right = swapped ? item.left : item.right;
          const rowText = (
            <>
              <span>{renderTextParts(left, true)}</span>
              {vocabulary && " — "}
              <span key={maskVersion}>
                {hideTranslation ? (
                  <MaskedText>{renderTextParts(right, true)}</MaskedText>
                ) : (
                  renderTextParts(right, translationVisibility === "revealed")
                )}
              </span>
            </>
          );
          const dictionarySlug = vocabulary
            ? encodeURIComponent(items[index].en.trim().toLowerCase().replace(/\s+/g, "-"))
            : null;

          return (
            <li key={index} className={styles.row}>
              {dictionarySlug === null ? (
                rowText
              ) : (
                <div className={styles.vocabLine}>
                  <span>{rowText}</span>
                  <span className={styles.dictionaryLinks}>
                    <a
                      href={`https://dictionary.cambridge.org/dictionary/english/${dictionarySlug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Cambridge Dictionary"
                    >
                      [c]
                    </a>
                    <a
                      href={`https://www.oxfordlearnersdictionaries.com/definition/english/${dictionarySlug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Oxford Learner’s Dictionaries"
                    >
                      [o]
                    </a>
                    <a
                      href={`https://www.lingvolive.com/ru-ru/translate/en-ru/${encodeURIComponent(items[index].en.trim())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Lingvo Live"
                    >
                      [l]
                    </a>
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className={styles.toolbarTrack}>
        <fieldset className={styles.toolbar} aria-label="Действия с переводом">
          <button
            type="button"
            title="Перетасовать строки"
            aria-label="Перетасовать строки"
            onClick={shuffle}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 4-2 6-6s4-6 6-6h3m-4-4 4 4-4 4" />
            </svg>
          </button>
          <button
            type="button"
            title="Скрыть раскрытые слова"
            aria-label="Скрыть раскрытые слова"
            disabled={!hasMaskedWords}
            onClick={() => {
              setTranslationVisibility("original");
              setMaskVersion((version) => version + 1);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2" />
            </svg>
          </button>
          <button
            type="button"
            title={hideTranslation ? "Показать перевод целиком" : "Скрыть перевод целиком"}
            aria-label={hideTranslation ? "Показать перевод целиком" : "Скрыть перевод целиком"}
            aria-pressed={hideTranslation}
            onClick={() => {
              setTranslationVisibility((visibility) =>
                visibility === "hidden" ? "revealed" : "hidden",
              );
              setMaskVersion((version) => version + 1);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {hideTranslation ? (
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              ) : (
                <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9 5.5a11 11 0 0 1 3-.5c7 0 10 7 10 7a18 18 0 0 1-4 4M6 6.5A18 18 0 0 0 2 12s3 7 10 7a11 11 0 0 0 5-1.2" />
              )}
            </svg>
          </button>
          <button
            type="button"
            title="Поменять стороны перевода"
            aria-label="Поменять стороны перевода"
            aria-pressed={swapped}
            onClick={() => {
              setSwapped((value) => !value);
              setMaskVersion((version) => version + 1);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 7h18m-4-4 4 4-4 4M21 17H3m4-4-4 4 4 4" />
            </svg>
          </button>
        </fieldset>
      </div>
    </div>
  );
}
