import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson12Appendix } from "@/courses/advanced/lessons/lesson12/sections/AdvancedLesson12Appendix/AdvancedLesson12Appendix";
import { AdvancedLesson12Homework } from "@/courses/advanced/lessons/lesson12/sections/AdvancedLesson12Homework/AdvancedLesson12Homework";
import { AdvancedLesson12Part1 } from "@/courses/advanced/lessons/lesson12/sections/AdvancedLesson12Part1/AdvancedLesson12Part1";
import { AdvancedLesson12Part2 } from "@/courses/advanced/lessons/lesson12/sections/AdvancedLesson12Part2/AdvancedLesson12Part2";
import { AdvancedLesson1112Vocabulary } from "@/courses/advanced/lessons/lesson12/sections/AdvancedLesson1112Vocabulary/AdvancedLesson1112Vocabulary";
type Lesson12SectionId = Extract<
  AdvancedSectionId,
  | "lesson-12-part-1"
  | "lesson-12-part-2"
  | "lesson-12-appendix"
  | "lesson-12-homework"
  | "lesson-11-12-vocabulary"
>;

const sectionMap: Record<Lesson12SectionId, () => ReactElement> = {
  "lesson-12-part-1": AdvancedLesson12Part1,
  "lesson-12-part-2": AdvancedLesson12Part2,
  "lesson-12-appendix": AdvancedLesson12Appendix,
  "lesson-12-homework": AdvancedLesson12Homework,
  "lesson-11-12-vocabulary": AdvancedLesson1112Vocabulary,
};

export function renderAdvancedLesson12Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson12SectionId];
  return <Section />;
}
