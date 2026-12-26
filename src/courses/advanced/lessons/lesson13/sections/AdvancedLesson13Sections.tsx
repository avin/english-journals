import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson13Appendix } from "@/courses/advanced/lessons/lesson13/sections/AdvancedLesson13Appendix/AdvancedLesson13Appendix";
import { AdvancedLesson13Homework } from "@/courses/advanced/lessons/lesson13/sections/AdvancedLesson13Homework/AdvancedLesson13Homework";
import { AdvancedLesson13Part1 } from "@/courses/advanced/lessons/lesson13/sections/AdvancedLesson13Part1/AdvancedLesson13Part1";
import { AdvancedLesson13Part2 } from "@/courses/advanced/lessons/lesson13/sections/AdvancedLesson13Part2/AdvancedLesson13Part2";
type Lesson13SectionId = Extract<
  AdvancedSectionId,
  "lesson-13-part-1" | "lesson-13-part-2" | "lesson-13-appendix" | "lesson-13-homework"
>;

const sectionMap: Record<Lesson13SectionId, () => ReactElement> = {
  "lesson-13-part-1": AdvancedLesson13Part1,
  "lesson-13-part-2": AdvancedLesson13Part2,
  "lesson-13-appendix": AdvancedLesson13Appendix,
  "lesson-13-homework": AdvancedLesson13Homework,
};

export function renderAdvancedLesson13Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson13SectionId];
  return <Section />;
}
