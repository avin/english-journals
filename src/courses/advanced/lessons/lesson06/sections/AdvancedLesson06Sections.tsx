import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { renderAdvancedLesson05Section } from "@/courses/advanced/lessons/lesson05/sections/AdvancedLesson05Sections";
import { AdvancedLesson06Appendix } from "@/courses/advanced/lessons/lesson06/sections/AdvancedLesson06Appendix/AdvancedLesson06Appendix";
import { AdvancedLesson06Homework } from "@/courses/advanced/lessons/lesson06/sections/AdvancedLesson06Homework/AdvancedLesson06Homework";
import { AdvancedLesson06Part1 } from "@/courses/advanced/lessons/lesson06/sections/AdvancedLesson06Part1/AdvancedLesson06Part1";
import { AdvancedLesson06Part2 } from "@/courses/advanced/lessons/lesson06/sections/AdvancedLesson06Part2/AdvancedLesson06Part2";
type Lesson06SectionId = Extract<
  AdvancedSectionId,
  "lesson-06-part-1" | "lesson-06-part-2" | "lesson-06-appendix" | "lesson-06-homework"
>;

const sectionMap: Record<Lesson06SectionId, () => ReactElement> = {
  "lesson-06-part-1": AdvancedLesson06Part1,
  "lesson-06-part-2": AdvancedLesson06Part2,
  "lesson-06-appendix": AdvancedLesson06Appendix,
  "lesson-06-homework": AdvancedLesson06Homework,
};

export function renderAdvancedLesson06Section(id: AdvancedSectionId) {
  if (id === "lesson-05-06-vocabulary") {
    return renderAdvancedLesson05Section(id);
  }
  const Section = sectionMap[id as Lesson06SectionId];
  return <Section />;
}
