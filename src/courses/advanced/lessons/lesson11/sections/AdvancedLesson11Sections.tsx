import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson11Appendix } from "@/courses/advanced/lessons/lesson11/sections/AdvancedLesson11Appendix/AdvancedLesson11Appendix";
import { AdvancedLesson11Homework } from "@/courses/advanced/lessons/lesson11/sections/AdvancedLesson11Homework/AdvancedLesson11Homework";
import { AdvancedLesson11Part1 } from "@/courses/advanced/lessons/lesson11/sections/AdvancedLesson11Part1/AdvancedLesson11Part1";
import { AdvancedLesson11Part2 } from "@/courses/advanced/lessons/lesson11/sections/AdvancedLesson11Part2/AdvancedLesson11Part2";
type Lesson11SectionId = Extract<
  AdvancedSectionId,
  "lesson-11-part-1" | "lesson-11-part-2" | "lesson-11-appendix" | "lesson-11-homework"
>;

const sectionMap: Record<Lesson11SectionId, () => ReactElement> = {
  "lesson-11-part-1": AdvancedLesson11Part1,
  "lesson-11-part-2": AdvancedLesson11Part2,
  "lesson-11-appendix": AdvancedLesson11Appendix,
  "lesson-11-homework": AdvancedLesson11Homework,
};

export function renderAdvancedLesson11Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson11SectionId];
  return <Section />;
}
