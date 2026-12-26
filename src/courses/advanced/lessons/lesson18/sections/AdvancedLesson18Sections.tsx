import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson18Appendix } from "@/courses/advanced/lessons/lesson18/sections/AdvancedLesson18Appendix/AdvancedLesson18Appendix";
import { AdvancedLesson18Homework } from "@/courses/advanced/lessons/lesson18/sections/AdvancedLesson18Homework/AdvancedLesson18Homework";
import { AdvancedLesson18Part1 } from "@/courses/advanced/lessons/lesson18/sections/AdvancedLesson18Part1/AdvancedLesson18Part1";
import { AdvancedLesson18Part2 } from "@/courses/advanced/lessons/lesson18/sections/AdvancedLesson18Part2/AdvancedLesson18Part2";
import { AdvancedLesson1718Vocabulary } from "@/courses/advanced/lessons/lesson18/sections/AdvancedLesson1718Vocabulary/AdvancedLesson1718Vocabulary";
type Lesson18SectionId = Extract<
  AdvancedSectionId,
  | "lesson-18-part-1"
  | "lesson-18-part-2"
  | "lesson-18-appendix"
  | "lesson-18-homework"
  | "lesson-17-18-vocabulary"
>;

const sectionMap: Record<Lesson18SectionId, () => ReactElement> = {
  "lesson-18-part-1": AdvancedLesson18Part1,
  "lesson-18-part-2": AdvancedLesson18Part2,
  "lesson-18-appendix": AdvancedLesson18Appendix,
  "lesson-18-homework": AdvancedLesson18Homework,
  "lesson-17-18-vocabulary": AdvancedLesson1718Vocabulary,
};

export function renderAdvancedLesson18Section(id: AdvancedSectionId) {
  return sectionMap[id as Lesson18SectionId]();
}
