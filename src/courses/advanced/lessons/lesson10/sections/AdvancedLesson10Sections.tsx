import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson0910Vocabulary } from "@/courses/advanced/lessons/lesson10/sections/AdvancedLesson0910Vocabulary/AdvancedLesson0910Vocabulary";
import { AdvancedLesson10Appendix } from "@/courses/advanced/lessons/lesson10/sections/AdvancedLesson10Appendix/AdvancedLesson10Appendix";
import { AdvancedLesson10Homework } from "@/courses/advanced/lessons/lesson10/sections/AdvancedLesson10Homework/AdvancedLesson10Homework";
import { AdvancedLesson10Part1 } from "@/courses/advanced/lessons/lesson10/sections/AdvancedLesson10Part1/AdvancedLesson10Part1";
import { AdvancedLesson10Part2 } from "@/courses/advanced/lessons/lesson10/sections/AdvancedLesson10Part2/AdvancedLesson10Part2";
type Lesson10SectionId = Extract<
  AdvancedSectionId,
  | "lesson-10-part-1"
  | "lesson-10-part-2"
  | "lesson-10-appendix"
  | "lesson-10-homework"
  | "lesson-09-10-vocabulary"
>;

const sectionMap: Record<Lesson10SectionId, () => ReactElement> = {
  "lesson-10-part-1": AdvancedLesson10Part1,
  "lesson-10-part-2": AdvancedLesson10Part2,
  "lesson-10-appendix": AdvancedLesson10Appendix,
  "lesson-10-homework": AdvancedLesson10Homework,
  "lesson-09-10-vocabulary": AdvancedLesson0910Vocabulary,
};

export function renderAdvancedLesson10Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson10SectionId];
  return <Section />;
}
