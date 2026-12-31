import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { LessonSpeech } from "@/components/lesson/LessonSpeech/LessonSpeech";
import { SectionChrome } from "@/components/lesson/SectionChrome/SectionChrome";
import type { SectionLink } from "@/components/lesson/SectionChrome/SectionChrome";
import { SpeechSettings } from "@/components/lesson/SpeechSettings/SpeechSettings";
import { TranslationPractice } from "@/components/lesson/TranslationPractice/TranslationPractice";
import { TranslationPracticeProvider } from "@/components/lesson/TranslationPracticeProvider/TranslationPracticeProvider";
import { useSpeechSynthesis } from "@/lib/use-speech-synthesis";
import styles from "./SectionView.module.scss";

const hoverColorStorageKey = "english-journals-hover-color";
const maskColorStorageKey = "english-journals-mask-color";
const maskedTextColorStorageKey = "english-journals-masked-text-color";

interface Props {
  sectionKey: string;
  title: string;
  backPath: string;
  backLabel: string;
  previousSection?: SectionLink;
  nextSection?: SectionLink;
  children: ReactNode;
}

export function SectionView({
  sectionKey,
  title,
  backPath,
  backLabel,
  previousSection,
  nextSection,
  children,
}: Props) {
  const speech = useSpeechSynthesis();
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [hoverColor, setHoverColor] = useState(
    () => localStorage.getItem(hoverColorStorageKey) ?? "#f6f6f4",
  );
  const [maskColor, setMaskColor] = useState(
    () => localStorage.getItem(maskColorStorageKey) ?? "#c73e3a",
  );
  const [maskedTextColor, setMaskedTextColor] = useState(
    () => localStorage.getItem(maskedTextColorStorageKey) ?? "#ad3e3a",
  );

  const changeHoverColor = (color: string) => {
    setHoverColor(color);
    localStorage.setItem(hoverColorStorageKey, color);
  };

  const changeMaskColor = (color: string) => {
    setMaskColor(color);
    localStorage.setItem(maskColorStorageKey, color);
  };

  const changeMaskedTextColor = (color: string) => {
    setMaskedTextColor(color);
    localStorage.setItem(maskedTextColorStorageKey, color);
  };

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [sectionKey]);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) {
      return;
    }
    const updateHeight = () => setHeaderHeight(header.getBoundingClientRect().height);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, [sectionKey]);

  return (
    <TranslationPracticeProvider key={sectionKey}>
      <title>{title}</title>
      <SectionChrome
        ref={headerRef}
        sectionTitle={title}
        backPath={backPath}
        backLabel={backLabel}
        previousSection={previousSection}
        nextSection={nextSection}
        settings={
          <>
            <TranslationPractice
              speech={speech}
              maskColor={maskColor}
              maskedTextColor={maskedTextColor}
            />
            <SpeechSettings
              {...speech}
              hoverColor={hoverColor}
              changeHoverColor={changeHoverColor}
              maskColor={maskColor}
              changeMaskColor={changeMaskColor}
              maskedTextColor={maskedTextColor}
              changeMaskedTextColor={changeMaskedTextColor}
            />
          </>
        }
      />
      <LessonSpeech
        key={sectionKey}
        className={styles.content}
        style={
          {
            "--lesson-hover-color": hoverColor,
            "--lesson-mask-color": maskColor,
            "--lesson-masked-text-color": maskedTextColor,
            "--section-header-height": `${headerHeight}px`,
          } as CSSProperties
        }
        enabled={speech.enabled}
        showUnderlines={speech.showUnderlines}
        speak={speech.speak}
      >
        {children}
      </LessonSpeech>
    </TranslationPracticeProvider>
  );
}
