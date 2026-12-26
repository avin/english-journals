import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson17Appendix } from "@/courses/advanced/lessons/lesson17/sections/AdvancedLesson17Appendix/AdvancedLesson17Appendix";
import { AdvancedLesson17Homework } from "@/courses/advanced/lessons/lesson17/sections/AdvancedLesson17Homework/AdvancedLesson17Homework";
import { AdvancedLesson17Part1 } from "@/courses/advanced/lessons/lesson17/sections/AdvancedLesson17Part1/AdvancedLesson17Part1";
import { AdvancedLesson17Part2 } from "@/courses/advanced/lessons/lesson17/sections/AdvancedLesson17Part2/AdvancedLesson17Part2";
type Lesson17SectionId = Extract<
  AdvancedSectionId,
  "lesson-17-part-1" | "lesson-17-part-2" | "lesson-17-appendix" | "lesson-17-homework"
>;

const sectionMap: Record<Lesson17SectionId, () => ReactElement> = {
  "lesson-17-part-1": AdvancedLesson17Part1,
  "lesson-17-part-2": AdvancedLesson17Part2,
  "lesson-17-appendix": AdvancedLesson17Appendix,
  "lesson-17-homework": AdvancedLesson17Homework,
};

export function renderAdvancedLesson17Section(id: AdvancedSectionId) {
  return sectionMap[id as Lesson17SectionId]();
}
