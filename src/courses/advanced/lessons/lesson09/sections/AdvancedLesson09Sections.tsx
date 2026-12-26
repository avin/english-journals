import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson09Appendix } from "@/courses/advanced/lessons/lesson09/sections/AdvancedLesson09Appendix/AdvancedLesson09Appendix";
import { AdvancedLesson09Homework } from "@/courses/advanced/lessons/lesson09/sections/AdvancedLesson09Homework/AdvancedLesson09Homework";
import { AdvancedLesson09Part1 } from "@/courses/advanced/lessons/lesson09/sections/AdvancedLesson09Part1/AdvancedLesson09Part1";
import { AdvancedLesson09Part2 } from "@/courses/advanced/lessons/lesson09/sections/AdvancedLesson09Part2/AdvancedLesson09Part2";
type Lesson09SectionId = Extract<
  AdvancedSectionId,
  "lesson-09-part-1" | "lesson-09-part-2" | "lesson-09-appendix" | "lesson-09-homework"
>;

const sectionMap: Record<Lesson09SectionId, () => ReactElement> = {
  "lesson-09-part-1": AdvancedLesson09Part1,
  "lesson-09-part-2": AdvancedLesson09Part2,
  "lesson-09-appendix": AdvancedLesson09Appendix,
  "lesson-09-homework": AdvancedLesson09Homework,
};

export function renderAdvancedLesson09Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson09SectionId];
  return <Section />;
}
