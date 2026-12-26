import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson05Appendix } from "@/courses/advanced/lessons/lesson05/sections/AdvancedLesson05Appendix/AdvancedLesson05Appendix";
import { AdvancedLesson05Homework } from "@/courses/advanced/lessons/lesson05/sections/AdvancedLesson05Homework/AdvancedLesson05Homework";
import { AdvancedLesson05Part1 } from "@/courses/advanced/lessons/lesson05/sections/AdvancedLesson05Part1/AdvancedLesson05Part1";
import { AdvancedLesson05Part2 } from "@/courses/advanced/lessons/lesson05/sections/AdvancedLesson05Part2/AdvancedLesson05Part2";
import { AdvancedLesson05Vocabulary } from "@/courses/advanced/lessons/lesson05/sections/AdvancedLesson05Vocabulary/AdvancedLesson05Vocabulary";
type Lesson05SectionId = Extract<
  AdvancedSectionId,
  | "lesson-05-part-1"
  | "lesson-05-part-2"
  | "lesson-05-appendix"
  | "lesson-05-homework"
  | "lesson-05-06-vocabulary"
>;

const sectionMap: Record<Lesson05SectionId, () => ReactElement> = {
  "lesson-05-part-1": AdvancedLesson05Part1,
  "lesson-05-part-2": AdvancedLesson05Part2,
  "lesson-05-appendix": AdvancedLesson05Appendix,
  "lesson-05-homework": AdvancedLesson05Homework,
  "lesson-05-06-vocabulary": AdvancedLesson05Vocabulary,
};

export function renderAdvancedLesson05Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson05SectionId];
  return <Section />;
}
