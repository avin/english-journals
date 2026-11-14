import { useCallback, useEffect, useState } from "react";
import { replaceParentheticals } from "@/lib/replace-parentheticals";

const storageKey = "english-journals-voice";
const underlineStorageKey = "english-journals-speech-underlines";
const rateStorageKey = "english-journals-speech-rate";
const russianVoiceStorageKey = "english-journals-russian-voice";
const russianRateStorageKey = "english-journals-russian-speech-rate";
export const silentVoice = "off";

export type SpeechLanguage = "en" | "ru";

export function useSpeechSynthesis() {
  const speechSupported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const supported = speechSupported && "Highlight" in window && "highlights" in CSS;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [russianVoices, setRussianVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [preference, setPreference] = useState(() => localStorage.getItem(storageKey));
  const [russianPreference, setRussianPreference] = useState(() =>
    localStorage.getItem(russianVoiceStorageKey),
  );
  const [showUnderlines, setShowUnderlines] = useState(
    () => localStorage.getItem(underlineStorageKey) !== "false",
  );
  const [rate, setRate] = useState(() => Number(localStorage.getItem(rateStorageKey) ?? 1));
  const [russianRate, setRussianRate] = useState(() =>
    Number(localStorage.getItem(russianRateStorageKey) ?? 1),
  );
  const [error, setError] = useState("");
  const voice =
    preference === silentVoice ? undefined : voices.find((item) => item.voiceURI === preference);
  const defaultVoice =
    voices.find((item) => item.name === "Google UK English Male" && item.lang === "en-GB") ??
    voices.find((item) => item.lang === "en-GB") ??
    voices.find((item) => item.name.startsWith("Microsoft Zira")) ??
    voices[0];
  const selectedVoice = preference === null ? defaultVoice : voice;
  const selectedId = preference ?? defaultVoice?.voiceURI ?? "";
  const selectedRussianVoice =
    russianPreference === null
      ? russianVoices[0]
      : russianVoices.find((item) => item.voiceURI === russianPreference);
  const russianSelectedId = russianPreference ?? russianVoices[0]?.voiceURI ?? "";

  const cancel = useCallback(() => window.speechSynthesis?.cancel(), []);

  useEffect(() => {
    if (!speechSupported) {
      return;
    }
    const synth = window.speechSynthesis;
    const updateVoices = () => {
      const available = synth.getVoices();
      setVoices(available.filter((item) => /^en(?:[-_]|$)/i.test(item.lang)));
      setRussianVoices(available.filter((item) => /^ru(?:[-_]|$)/i.test(item.lang)));
    };
    updateVoices();
    synth.addEventListener("voiceschanged", updateVoices);
    return () => {
      synth.removeEventListener("voiceschanged", updateVoices);
      synth.cancel();
    };
  }, [speechSupported]);

  const changeVoice = (id: string) => {
    window.speechSynthesis?.cancel();
    setError("");
    setPreference(id);
    localStorage.setItem(storageKey, id);
  };

  const changeRussianVoice = (id: string) => {
    cancel();
    setError("");
    setRussianPreference(id);
    localStorage.setItem(russianVoiceStorageKey, id);
  };

  const changeUnderlines = (show: boolean) => {
    setShowUnderlines(show);
    localStorage.setItem(underlineStorageKey, String(show));
  };

  const changeRate = (value: number) => {
    setRate(value);
    localStorage.setItem(rateStorageKey, String(value));
  };

  const changeRussianRate = (value: number) => {
    setRussianRate(value);
    localStorage.setItem(russianRateStorageKey, String(value));
  };

  const canSpeakLanguage = useCallback(
    (language: SpeechLanguage) =>
      speechSupported && !!(language === "ru" ? selectedRussianVoice : selectedVoice),
    [speechSupported, selectedRussianVoice, selectedVoice],
  );

  const speak = useCallback(
    (text: string, language: SpeechLanguage = "en") => {
      const speechVoice = language === "ru" ? selectedRussianVoice : selectedVoice;
      if (!speechSupported || !speechVoice) {
        return;
      }
      const synth = window.speechSynthesis;
      synth.cancel();
      setError("");
      const spoken = replaceParentheticals(text, () => "")
        .replace(/\s+/g, " ")
        .replace(/\s+([,.!?;:])/g, "$1")
        .trim();
      if (!spoken) {
        return;
      }
      const utterance = new SpeechSynthesisUtterance(spoken);
      utterance.voice = speechVoice;
      utterance.lang = speechVoice.lang;
      utterance.rate = language === "ru" ? russianRate : rate;
      utterance.addEventListener("error", (event) => {
        if (event.error !== "canceled" && event.error !== "interrupted") {
          setError("Не удалось воспроизвести текст. Проверьте выбранный голос в настройках.");
        }
      });
      synth.speak(utterance);
    },
    [speechSupported, selectedVoice, selectedRussianVoice, rate, russianRate],
  );

  return {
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
    cancel,
    canSpeakLanguage,
    error,
    enabled: supported && !!selectedVoice,
  };
}
