import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson20Appendix } from "@/courses/advanced/lessons/lesson20/sections/AdvancedLesson20Appendix/AdvancedLesson20Appendix";
import { AdvancedLesson20Homework } from "@/courses/advanced/lessons/lesson20/sections/AdvancedLesson20Homework/AdvancedLesson20Homework";
import { AdvancedLesson20Part1 } from "@/courses/advanced/lessons/lesson20/sections/AdvancedLesson20Part1/AdvancedLesson20Part1";
import { AdvancedLesson20Part2 } from "@/courses/advanced/lessons/lesson20/sections/AdvancedLesson20Part2/AdvancedLesson20Part2";
import { AdvancedLesson1920Vocabulary } from "@/courses/advanced/lessons/lesson20/sections/AdvancedLesson1920Vocabulary/AdvancedLesson1920Vocabulary";
type Lesson20SectionId = Extract<
  AdvancedSectionId,
  | "lesson-20-part-1"
  | "lesson-20-part-2"
  | "lesson-20-appendix"
  | "lesson-20-homework"
  | "lesson-19-20-vocabulary"
>;

const sectionMap: Record<Lesson20SectionId, () => ReactElement> = {
  "lesson-20-part-1": AdvancedLesson20Part1,
  "lesson-20-part-2": AdvancedLesson20Part2,
  "lesson-20-appendix": AdvancedLesson20Appendix,
  "lesson-20-homework": AdvancedLesson20Homework,
  "lesson-19-20-vocabulary": AdvancedLesson1920Vocabulary,
};

export function renderAdvancedLesson20Section(id: AdvancedSectionId) {
  return sectionMap[id as Lesson20SectionId]();
}
