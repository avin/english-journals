import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson08Appendix } from "@/courses/advanced/lessons/lesson08/sections/AdvancedLesson08Appendix/AdvancedLesson08Appendix";
import { AdvancedLesson08Homework } from "@/courses/advanced/lessons/lesson08/sections/AdvancedLesson08Homework/AdvancedLesson08Homework";
import { AdvancedLesson08Part1 } from "@/courses/advanced/lessons/lesson08/sections/AdvancedLesson08Part1/AdvancedLesson08Part1";
import { AdvancedLesson08Part2 } from "@/courses/advanced/lessons/lesson08/sections/AdvancedLesson08Part2/AdvancedLesson08Part2";
import { AdvancedLesson08Vocabulary } from "@/courses/advanced/lessons/lesson08/sections/AdvancedLesson08Vocabulary/AdvancedLesson08Vocabulary";
type Lesson08SectionId = Extract<
  AdvancedSectionId,
  | "lesson-08-part-1"
  | "lesson-08-part-2"
  | "lesson-08-appendix"
  | "lesson-08-homework"
  | "lesson-07-08-vocabulary"
>;

const sectionMap: Record<Lesson08SectionId, () => ReactElement> = {
  "lesson-08-part-1": AdvancedLesson08Part1,
  "lesson-08-part-2": AdvancedLesson08Part2,
  "lesson-08-appendix": AdvancedLesson08Appendix,
  "lesson-08-homework": AdvancedLesson08Homework,
  "lesson-07-08-vocabulary": AdvancedLesson08Vocabulary,
};

export function renderAdvancedLesson08Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson08SectionId];
  return <Section />;
}
