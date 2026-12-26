import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson02Appendix } from "@/courses/advanced/lessons/lesson02/sections/AdvancedLesson02Appendix/AdvancedLesson02Appendix";
import { AdvancedLesson02Homework } from "@/courses/advanced/lessons/lesson02/sections/AdvancedLesson02Homework/AdvancedLesson02Homework";
import { AdvancedLesson02Part1 } from "@/courses/advanced/lessons/lesson02/sections/AdvancedLesson02Part1/AdvancedLesson02Part1";
import { AdvancedLesson02Part2 } from "@/courses/advanced/lessons/lesson02/sections/AdvancedLesson02Part2/AdvancedLesson02Part2";
import { AdvancedLesson02Vocabulary } from "@/courses/advanced/lessons/lesson02/sections/AdvancedLesson02Vocabulary/AdvancedLesson02Vocabulary";
type Lesson02SectionId = Extract<
  AdvancedSectionId,
  | "lesson-02-part-1"
  | "lesson-02-part-2"
  | "lesson-02-appendix"
  | "lesson-02-homework"
  | "lesson-02-vocabulary"
>;

const sectionMap: Record<Lesson02SectionId, () => ReactElement> = {
  "lesson-02-part-1": AdvancedLesson02Part1,
  "lesson-02-part-2": AdvancedLesson02Part2,
  "lesson-02-appendix": AdvancedLesson02Appendix,
  "lesson-02-homework": AdvancedLesson02Homework,
  "lesson-02-vocabulary": AdvancedLesson02Vocabulary,
};

export function renderAdvancedLesson02Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson02SectionId];
  return <Section />;
}
