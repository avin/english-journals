import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson03Appendix } from "@/courses/advanced/lessons/lesson03/sections/AdvancedLesson03Appendix/AdvancedLesson03Appendix";
import { AdvancedLesson03Homework } from "@/courses/advanced/lessons/lesson03/sections/AdvancedLesson03Homework/AdvancedLesson03Homework";
import { AdvancedLesson03Part1 } from "@/courses/advanced/lessons/lesson03/sections/AdvancedLesson03Part1/AdvancedLesson03Part1";
import { AdvancedLesson03Part2 } from "@/courses/advanced/lessons/lesson03/sections/AdvancedLesson03Part2/AdvancedLesson03Part2";
type Lesson03SectionId = Extract<
  AdvancedSectionId,
  "lesson-03-part-1" | "lesson-03-part-2" | "lesson-03-appendix" | "lesson-03-homework"
>;

const sectionMap: Record<Lesson03SectionId, () => ReactElement> = {
  "lesson-03-part-1": AdvancedLesson03Part1,
  "lesson-03-part-2": AdvancedLesson03Part2,
  "lesson-03-appendix": AdvancedLesson03Appendix,
  "lesson-03-homework": AdvancedLesson03Homework,
};

export function renderAdvancedLesson03Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson03SectionId];
  return <Section />;
}
