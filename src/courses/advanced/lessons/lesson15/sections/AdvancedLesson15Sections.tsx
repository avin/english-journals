import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson15Appendix } from "@/courses/advanced/lessons/lesson15/sections/AdvancedLesson15Appendix/AdvancedLesson15Appendix";
import { AdvancedLesson15Homework } from "@/courses/advanced/lessons/lesson15/sections/AdvancedLesson15Homework/AdvancedLesson15Homework";
import { AdvancedLesson15Part1 } from "@/courses/advanced/lessons/lesson15/sections/AdvancedLesson15Part1/AdvancedLesson15Part1";
import { AdvancedLesson15Part2 } from "@/courses/advanced/lessons/lesson15/sections/AdvancedLesson15Part2/AdvancedLesson15Part2";
type Lesson15SectionId = Extract<
  AdvancedSectionId,
  "lesson-15-part-1" | "lesson-15-part-2" | "lesson-15-appendix" | "lesson-15-homework"
>;

const sectionMap: Record<Lesson15SectionId, () => ReactElement> = {
  "lesson-15-part-1": AdvancedLesson15Part1,
  "lesson-15-part-2": AdvancedLesson15Part2,
  "lesson-15-appendix": AdvancedLesson15Appendix,
  "lesson-15-homework": AdvancedLesson15Homework,
};

export function renderAdvancedLesson15Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson15SectionId];
  return <Section />;
}
