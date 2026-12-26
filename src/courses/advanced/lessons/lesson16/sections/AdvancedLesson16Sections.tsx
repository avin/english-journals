import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson16Appendix } from "@/courses/advanced/lessons/lesson16/sections/AdvancedLesson16Appendix/AdvancedLesson16Appendix";
import { AdvancedLesson16Homework } from "@/courses/advanced/lessons/lesson16/sections/AdvancedLesson16Homework/AdvancedLesson16Homework";
import { AdvancedLesson16Part1 } from "@/courses/advanced/lessons/lesson16/sections/AdvancedLesson16Part1/AdvancedLesson16Part1";
import { AdvancedLesson16Part2 } from "@/courses/advanced/lessons/lesson16/sections/AdvancedLesson16Part2/AdvancedLesson16Part2";
import { AdvancedLesson1516Vocabulary } from "@/courses/advanced/lessons/lesson16/sections/AdvancedLesson1516Vocabulary/AdvancedLesson1516Vocabulary";
type Lesson16SectionId = Extract<
  AdvancedSectionId,
  | "lesson-16-part-1"
  | "lesson-16-part-2"
  | "lesson-16-appendix"
  | "lesson-16-homework"
  | "lesson-15-16-vocabulary"
>;

const sectionMap: Record<Lesson16SectionId, () => ReactElement> = {
  "lesson-16-part-1": AdvancedLesson16Part1,
  "lesson-16-part-2": AdvancedLesson16Part2,
  "lesson-16-appendix": AdvancedLesson16Appendix,
  "lesson-16-homework": AdvancedLesson16Homework,
  "lesson-15-16-vocabulary": AdvancedLesson1516Vocabulary,
};

export function renderAdvancedLesson16Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson16SectionId];
  return <Section />;
}
