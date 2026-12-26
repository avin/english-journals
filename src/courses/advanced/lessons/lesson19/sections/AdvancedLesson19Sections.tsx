import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson19Appendix } from "@/courses/advanced/lessons/lesson19/sections/AdvancedLesson19Appendix/AdvancedLesson19Appendix";
import { AdvancedLesson19Homework } from "@/courses/advanced/lessons/lesson19/sections/AdvancedLesson19Homework/AdvancedLesson19Homework";
import { AdvancedLesson19Part1 } from "@/courses/advanced/lessons/lesson19/sections/AdvancedLesson19Part1/AdvancedLesson19Part1";
import { AdvancedLesson19Part2 } from "@/courses/advanced/lessons/lesson19/sections/AdvancedLesson19Part2/AdvancedLesson19Part2";
type Lesson19SectionId = Extract<
  AdvancedSectionId,
  "lesson-19-part-1" | "lesson-19-part-2" | "lesson-19-appendix" | "lesson-19-homework"
>;

const sectionMap: Record<Lesson19SectionId, () => ReactElement> = {
  "lesson-19-part-1": AdvancedLesson19Part1,
  "lesson-19-part-2": AdvancedLesson19Part2,
  "lesson-19-appendix": AdvancedLesson19Appendix,
  "lesson-19-homework": AdvancedLesson19Homework,
};

export function renderAdvancedLesson19Section(id: AdvancedSectionId) {
  return sectionMap[id as Lesson19SectionId]();
}
