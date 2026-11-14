import { useRef } from "react";
import { silentVoice } from "@/lib/use-speech-synthesis";
import type { SpeechLanguage } from "@/lib/use-speech-synthesis";
import styles from "./SpeechSettings.module.scss";

interface Props {
  hoverColor: string;
  changeHoverColor: (color: string) => void;
  maskColor: string;
  changeMaskColor: (color: string) => void;
  maskedTextColor: string;
  changeMaskedTextColor: (color: string) => void;
  supported: boolean;
  speechSupported: boolean;
  voices: SpeechSynthesisVoice[];
  selectedId: string;
  changeVoice: (id: string) => void;
  russianVoices: SpeechSynthesisVoice[];
  russianSelectedId: string;
  changeRussianVoice: (id: string) => void;
  showUnderlines: boolean;
  changeUnderlines: (show: boolean) => void;
  rate: number;
  changeRate: (value: number) => void;
  russianRate: number;
  changeRussianRate: (value: number) => void;
  speak: (text: string, language?: SpeechLanguage) => void;
  canSpeakLanguage: (language: SpeechLanguage) => boolean;
  error: string;
}

export function SpeechSettings({
  hoverColor,
  changeHoverColor,
  maskColor,
  changeMaskColor,
  maskedTextColor,
  changeMaskedTextColor,
  supported,
  speechSupported,
  voices,
  selectedId,
  changeVoice,
  russianVoices,
  russianSelectedId,
  changeRussianVoice,
  showUnderlines,
  changeUnderlines,
  rate,
  changeRate,
  russianRate,
  changeRussianRate,
  speak,
  canSpeakLanguage,
  error,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className={styles.gear}
        aria-label="Настройки"
        title="Настройки"
        onClick={() => dialogRef.current?.showModal()}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="m9 3-.5 2-2 1L4.5 5.5l-2 3.5L4 10.5v3L2.5 15l2 3.5 2-.5 2 1L9 21h4l.5-2 2-1 2 .5 2-3.5-1.5-1.5v-3L19.5 9l-2-3.5-2 .5-2-1L13 3Z" />
          <circle cx="11" cy="12" r="3" />
        </svg>
      </button>
      <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="speech-settings-title">
        <h2 id="speech-settings-title">Настройки</h2>
        <div className={styles.colors}>
          {[
            {
              label: "Фон строки при наведении",
              value: hoverColor,
              changeColor: changeHoverColor,
            },
            { label: "Цвет маскировки", value: maskColor, changeColor: changeMaskColor },
            {
              label: "Цвет текста под маскировкой",
              value: maskedTextColor,
              changeColor: changeMaskedTextColor,
            },
          ].map(({ label, value, changeColor }) => (
            <label key={label} className={styles.color}>
              {label}
              <input
                type="color"
                value={value}
                onChange={(event) => changeColor(event.target.value)}
              />
            </label>
          ))}
        </div>
        {speechSupported ? (
          <>
            {(
              [
                {
                  language: "en",
                  title: "Английский язык",
                  voices,
                  selectedId,
                  changeVoice,
                  rate,
                  changeRate,
                  example: "Hello! This is your English voice.",
                },
                {
                  language: "ru",
                  title: "Русский язык",
                  voices: russianVoices,
                  selectedId: russianSelectedId,
                  changeVoice: changeRussianVoice,
                  rate: russianRate,
                  changeRate: changeRussianRate,
                  example: "Привет! Это ваш русский голос.",
                },
              ] as const
            ).map((settings) => (
              <fieldset key={settings.language} className={styles.language}>
                <legend>{settings.title}</legend>
                <label className={styles.label} htmlFor={`speech-voice-${settings.language}`}>
                  Голос озвучки
                </label>
                <select
                  id={`speech-voice-${settings.language}`}
                  className={styles.select}
                  value={settings.selectedId}
                  onChange={(event) => settings.changeVoice(event.target.value)}
                >
                  <option value={silentVoice}>Без озвучки</option>
                  {settings.selectedId !== silentVoice &&
                    !settings.voices.some((voice) => voice.voiceURI === settings.selectedId) && (
                      <option value={settings.selectedId} disabled>
                        {settings.selectedId
                          ? "Выбранный голос недоступен — выберите другой"
                          : "Голоса пока недоступны"}
                      </option>
                    )}
                  {settings.voices.map((voice) => (
                    <option key={voice.voiceURI} value={voice.voiceURI}>
                      {voice.name} ({voice.lang})
                    </option>
                  ))}
                </select>
                {settings.voices.length === 0 && (
                  <output>В браузере нет доступных голосов для этого языка.</output>
                )}
                <div className={styles.rate}>
                  <label className={styles.label} htmlFor={`speech-rate-${settings.language}`}>
                    Скорость речи: {settings.rate.toFixed(1)}×
                  </label>
                  <input
                    id={`speech-rate-${settings.language}`}
                    className={styles.range}
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={settings.rate}
                    aria-valuetext={`${settings.rate.toFixed(1)}×`}
                    onChange={(event) => settings.changeRate(event.target.valueAsNumber)}
                  />
                </div>
                <button
                  type="button"
                  className={styles.testVoice}
                  disabled={!canSpeakLanguage(settings.language)}
                  onClick={() => speak(settings.example, settings.language)}
                >
                  Проверить голос
                </button>
              </fieldset>
            ))}
            {supported && (
              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={showUnderlines}
                  onChange={(event) => changeUnderlines(event.target.checked)}
                />
                Подчеркивать озвучиваемый текст пунктиром
              </label>
            )}
          </>
        ) : (
          <p>Этот браузер не поддерживает озвучку текста.</p>
        )}
        {error && <p role="alert">{error}</p>}
        <div className={styles.actions}>
          <button type="button" onClick={() => dialogRef.current?.close()}>
            Закрыть
          </button>
        </div>
      </dialog>
      {error && (
        <span className={styles.error} role="alert">
          {error}
        </span>
      )}
    </>
  );
}
