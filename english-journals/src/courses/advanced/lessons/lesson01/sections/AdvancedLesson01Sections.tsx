import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson01Appendix } from "@/courses/advanced/lessons/lesson01/sections/AdvancedLesson01Appendix/AdvancedLesson01Appendix";
import { AdvancedLesson01Homework } from "@/courses/advanced/lessons/lesson01/sections/AdvancedLesson01Homework/AdvancedLesson01Homework";
import { AdvancedLesson01Part1 } from "@/courses/advanced/lessons/lesson01/sections/AdvancedLesson01Part1/AdvancedLesson01Part1";
import { AdvancedLesson01Part2 } from "@/courses/advanced/lessons/lesson01/sections/AdvancedLesson01Part2/AdvancedLesson01Part2";
type Lesson01SectionId =
  | "lesson-01-part-1"
  | "lesson-01-part-2"
  | "lesson-01-appendix"
  | "lesson-01-homework";

const sectionComponents: Record<Lesson01SectionId, () => ReactElement> = {
  "lesson-01-part-1": AdvancedLesson01Part1,
  "lesson-01-part-2": AdvancedLesson01Part2,
  "lesson-01-appendix": AdvancedLesson01Appendix,
  "lesson-01-homework": AdvancedLesson01Homework,
};

export function renderAdvancedLesson01Section(id: AdvancedSectionId) {
  const Section = sectionComponents[id as Lesson01SectionId];
  return <Section />;
}
