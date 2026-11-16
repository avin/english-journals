import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Navigate, useParams } from "react-router-dom";
import { LessonSpeech } from "@/components/lesson/LessonSpeech/LessonSpeech";
import { SectionChrome } from "@/components/lesson/SectionChrome/SectionChrome";
import { SpeechSettings } from "@/components/lesson/SpeechSettings/SpeechSettings";
import { TranslationPractice } from "@/components/lesson/TranslationPractice/TranslationPractice";
import { TranslationPracticeProvider } from "@/components/lesson/TranslationPracticeProvider/TranslationPracticeProvider";
import { advancedToc, getAdvancedTocItem, isAdvancedSectionId } from "@/constants/advanced-toc";
import { beginnerToc, getBeginnerTocItem, isBeginnerSectionId } from "@/constants/beginner-toc";
import { courses } from "@/constants/courses";
import type { CourseId } from "@/constants/courses";
import {
  getIntermediateTocItem,
  intermediateToc,
  isIntermediateSectionId,
} from "@/constants/intermediate-toc";
import { coursePath } from "@/constants/routes";
import { renderAdvancedSection } from "@/courses/advanced/renderAdvancedSection";
import { renderBeginnerSection } from "@/courses/beginner/renderBeginnerSection";
import { renderIntermediateSection } from "@/courses/intermediate/renderIntermediateSection";
import { lastVisitedSectionStorageKey } from "@/lib/last-visited-section";
import { useSpeechSynthesis } from "@/lib/use-speech-synthesis";
import styles from "./SectionViewPage.module.scss";

const hoverColorStorageKey = "english-journals-hover-color";
const maskColorStorageKey = "english-journals-mask-color";
const maskedTextColorStorageKey = "english-journals-masked-text-color";

function isCourseId(value: string): value is CourseId {
  return value in courses;
}

export function SectionViewPage() {
  const { courseId = "", sectionId = "" } = useParams();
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

  let section = null;
  if (courseId === "advanced" && isAdvancedSectionId(sectionId)) {
    section = { tocItem: getAdvancedTocItem(sectionId), content: renderAdvancedSection(sectionId) };
  } else if (courseId === "beginner" && isBeginnerSectionId(sectionId)) {
    section = { tocItem: getBeginnerTocItem(sectionId), content: renderBeginnerSection(sectionId) };
  } else if (courseId === "intermediate" && isIntermediateSectionId(sectionId)) {
    section = {
      tocItem: getIntermediateTocItem(sectionId),
      content: renderIntermediateSection(sectionId),
    };
  }

  const visitedSectionId = section?.tocItem.id;
  useLayoutEffect(() => {
    if (visitedSectionId) {
      localStorage.setItem(lastVisitedSectionStorageKey(courseId), visitedSectionId);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [courseId, visitedSectionId]);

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
  }, [courseId, sectionId]);

  if (!isCourseId(courseId)) {
    return <Navigate to="/" replace />;
  }

  if (!section) {
    return <Navigate to={coursePath(courseId)} replace />;
  }

  const course = courses[courseId];
  const toc = { advanced: advancedToc, beginner: beginnerToc, intermediate: intermediateToc }[
    courseId
  ];
  const index = toc.findIndex((item) => item.id === sectionId);

  return (
    <TranslationPracticeProvider key={`${courseId}/${sectionId}`}>
      <title>{section.tocItem.headerTitle}</title>
      <SectionChrome
        ref={headerRef}
        courseId={courseId}
        courseTitle={course.title}
        sectionTitle={section.tocItem.headerTitle}
        previousSection={toc[index - 1]}
        nextSection={toc[index + 1]}
        settings={
          <>
            <TranslationPractice
              speech={speech}
              headerHeight={headerHeight}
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
        key={`${courseId}/${sectionId}`}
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
        {section.content}
      </LessonSpeech>
    </TranslationPracticeProvider>
  );
}
