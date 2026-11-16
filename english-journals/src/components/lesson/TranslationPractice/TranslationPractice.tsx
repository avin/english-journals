import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, TouchEvent } from "react";
import { usePracticePairs } from "@/components/lesson/TranslationPracticeProvider/TranslationPracticeProvider";
import { shufflePracticePairs } from "@/lib/translation-practice";
import type { PracticePair } from "@/lib/translation-practice";
import type { SpeechLanguage, useSpeechSynthesis } from "@/lib/use-speech-synthesis";
import styles from "./TranslationPractice.module.scss";

const soundStorageKey = "english-journals-practice-speech";
const swipeThreshold = 48;
const tapThreshold = 10;
const roundTransitionDuration = 1800;

interface Props {
  speech: ReturnType<typeof useSpeechSynthesis>;
  headerHeight: number;
  maskColor: string;
  maskedTextColor: string;
}

export function TranslationPractice({ speech, headerHeight, maskColor, maskedTextColor }: Props) {
  const pairs = usePracticePairs();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const roundTimeoutRef = useRef<number | undefined>(undefined);
  const lastSpokenRef = useRef<{ text: string; language: SpeechLanguage } | null>(null);
  const titleId = useId();
  const [deck, setDeck] = useState<PracticePair[]>([]);
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(1);
  const [isChangingRound, setIsChangingRound] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [sound, setSound] = useState(() => localStorage.getItem(soundStorageKey) !== "false");
  const [audioError, setAudioError] = useState("");
  const current = deck[index];
  const { cancel } = speech;

  const stop = useCallback(() => {
    window.clearTimeout(roundTimeoutRef.current);
    cancel();
    void audioRef.current?.close();
    audioRef.current = null;
  }, [cancel]);

  useEffect(() => stop, [stop]);

  const say = (text: string, language: SpeechLanguage, enabled = true) => {
    cancel();
    if (enabled && speech.canSpeakLanguage(language)) {
      lastSpokenRef.current = { text, language };
      speech.speak(text, language);
    }
  };

  const open = () => {
    const next = shufflePracticePairs(pairs);
    if (!next.length) {
      return;
    }
    setDeck(next);
    setIndex(0);
    setRound(1);
    setIsChangingRound(false);
    setRevealed(false);
    setAudioError("");
    lastSpokenRef.current = null;
    dialogRef.current?.showModal();
    cardRef.current?.focus();
    say(next[0].ru, "ru", sound);
  };

  const playRoundSound = () => {
    try {
      const audio = (audioRef.current ??= new AudioContext());
      void audio.resume().catch(() => setAudioError("Не удалось проиграть сигнал нового круга."));
      const start = audio.currentTime + 0.02;
      const peakGain = 0.32;
      const notes = [
        { frequency: 523.25, offset: 0, duration: 0.14 },
        { frequency: 659.25, offset: 0.18, duration: 0.14 },
        { frequency: 783.99, offset: 0.36, duration: 0.14 },
        { frequency: 659.25, offset: 0.54, duration: 0.13 },
        { frequency: 783.99, offset: 0.72, duration: 0.26 },
        { frequency: 1046.5, offset: 1.08, duration: 0.57 },
      ];
      for (const { frequency, offset, duration } of notes) {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        const noteStart = start + offset;
        const noteEnd = noteStart + duration;
        oscillator.type = "triangle";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0, noteStart);
        gain.gain.linearRampToValueAtTime(peakGain, noteStart + 0.015);
        gain.gain.setValueAtTime(peakGain, noteStart + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, noteEnd);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start(noteStart);
        oscillator.stop(noteEnd);
      }
    } catch {
      setAudioError("Не удалось проиграть сигнал нового круга.");
    }
  };

  const move = (direction: -1 | 1, language: SpeechLanguage = "ru") => {
    if (!current || isChangingRound || (direction === -1 && index === 0)) {
      return;
    }
    const nextIndex = index + direction;
    cardRef.current?.focus({ preventScroll: true });
    lastSpokenRef.current = null;
    if (nextIndex === deck.length) {
      const nextDeck = shufflePracticePairs(deck);
      cancel();
      setDeck(nextDeck);
      setIndex(0);
      setRound((value) => value + 1);
      setRevealed(false);
      setIsChangingRound(true);
      playRoundSound();
      roundTimeoutRef.current = window.setTimeout(() => {
        setIsChangingRound(false);
        say(nextDeck[0].ru, "ru", sound);
      }, roundTransitionDuration);
      return;
    }
    setIndex(nextIndex);
    setRevealed(language === "en");
    say(deck[nextIndex][language], language, sound);
  };

  const reveal = (enabled = true) => {
    if (!current) {
      return;
    }
    setRevealed(true);
    say(current.en, "en", enabled);
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartRef.current =
      event.touches.length === 1 && window.matchMedia("(max-width: 768px)").matches
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || isChangingRound) {
      return;
    }
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= swipeThreshold && Math.abs(dx) > Math.abs(dy)) {
      event.preventDefault();
      const forward = dx < 0;
      if (forward && !revealed) {
        reveal(sound);
      } else {
        move(forward ? 1 : -1);
      }
    } else if (
      Math.hypot(dx, dy) <= tapThreshold &&
      event.currentTarget.contains(document.elementFromPoint(touch.clientX, touch.clientY))
    ) {
      event.preventDefault();
      reveal(revealed || sound);
    }
  };

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    localStorage.setItem(soundStorageKey, String(next));
    if (current) {
      say(revealed ? current.en : current.ru, revealed ? "en" : "ru", next);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || !current || isChangingRound) {
      return;
    }
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        if (revealed) {
          move(1);
        } else {
          reveal(sound);
        }
        break;
      case "ArrowLeft":
        event.preventDefault();
        if (revealed) {
          setRevealed(false);
          say(current.ru, "ru", sound);
        } else {
          move(-1, "en");
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        say(current.ru, "ru");
        break;
      case "ArrowDown":
        event.preventDefault();
        setRevealed(true);
        say(current.en, "en");
        break;
      case " ":
      case "Enter":
        event.preventDefault();
        if (lastSpokenRef.current) {
          const { text, language } = lastSpokenRef.current;
          say(text, language);
        }
        break;
    }
  };

  const unavailable = (["ru", "en"] as const).filter(
    (language) =>
      !speech.canSpeakLanguage(language) &&
      (language === "ru" ? speech.russianSelectedId : speech.selectedId) !== "off",
  );
  let warning = "";
  if (!speech.speechSupported) {
    warning = "Браузер не поддерживает озвучку. Можно тренироваться без неё.";
  } else if (unavailable.length) {
    warning = `Недоступна озвучка: ${unavailable.map((language) => (language === "ru" ? "русский" : "английский")).join(", ")}. Проверьте дикторов в настройках.`;
  }
  const dialogStyle = useMemo(
    () =>
      ({
        "--section-header-height": `${headerHeight}px`,
        "--lesson-mask-color": maskColor,
        "--lesson-masked-text-color": maskedTextColor,
      }) as CSSProperties,
    [headerHeight, maskColor, maskedTextColor],
  );

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-label="Тренировка перевода"
        title={pairs.length ? "Тренировка перевода предложений этого урока" : undefined}
        disabled={!pairs.length}
        onClick={open}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 3h14v14H7zM3 7v14h14M10 8h8M10 12h5" />
        </svg>
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        style={dialogStyle}
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        onCancel={() => stop()}
        onClose={() => stop()}
      >
        <div className={styles.layout}>
          <div className={styles.toolbar}>
            <h2 id={titleId}>
              Тренировка<span className={styles.titleSuffix}> перевода</span>
            </h2>
            <span className={styles.progress}>
              Круг {round} · {index + 1} / {deck.length}
            </span>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Автоматическая озвучка предложений"
              aria-pressed={sound}
              title={sound ? "Выключить автоозвучку" : "Включить автоозвучку"}
              disabled={isChangingRound}
              onClick={toggleSound}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 9h4l5-5v16l-5-5H3z" />
                {sound ? (
                  <path d="M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14" />
                ) : (
                  <path d="m16 9 6 6m0-6-6 6" />
                )}
              </svg>
            </button>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Закрыть тренировку"
              onClick={() => dialogRef.current?.close()}
            >
              ×
            </button>
          </div>
          {(warning || speech.error || audioError) && (
            <output className={styles.warning}>{speech.error || audioError || warning}</output>
          )}
          <div className={styles.exercise}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Предыдущее предложение"
              disabled={index === 0}
              onClick={() => move(-1)}
            >
              <svg viewBox="0 0 32 64" aria-hidden="true">
                <path d="m24 8-16 24 16 24" />
              </svg>
            </button>
            <div
              ref={cardRef}
              className={styles.card}
              tabIndex={-1}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              onTouchCancel={() => {
                touchStartRef.current = null;
              }}
            >
              {isChangingRound ? (
                <output className={styles.roundNotice}>
                  Отличная работа
                  <span className={styles.stars} aria-hidden="true">
                    <span>★</span>
                    <span className={styles.centerStar}>★</span>
                    <span>★</span>
                  </span>
                </output>
              ) : (
                <>
                  <p className={styles.russian} lang="ru">
                    {current?.ru}
                  </p>
                  <button
                    type="button"
                    className={revealed ? styles.answer : styles.mask}
                    aria-label={revealed ? undefined : "Показать перевод"}
                    onClick={(event) => {
                      const selection = window.getSelection();
                      if (
                        revealed &&
                        selection &&
                        !selection.isCollapsed &&
                        event.currentTarget.contains(selection.anchorNode)
                      ) {
                        return;
                      }
                      reveal(revealed || sound);
                    }}
                    lang={revealed ? "en" : "ru"}
                  >
                    <span
                      className={revealed ? undefined : styles.hiddenAnswer}
                      aria-hidden={!revealed}
                    >
                      {current?.en}
                    </span>
                  </button>
                </>
              )}
            </div>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Следующее предложение"
              disabled={isChangingRound}
              onClick={() => move(1)}
            >
              <svg viewBox="0 0 32 64" aria-hidden="true">
                <path d="m8 8 16 24-16 24" />
              </svg>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
