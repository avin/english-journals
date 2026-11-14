import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson07Appendix } from "@/courses/advanced/lessons/lesson07/sections/AdvancedLesson07Appendix/AdvancedLesson07Appendix";
import { AdvancedLesson07Homework } from "@/courses/advanced/lessons/lesson07/sections/AdvancedLesson07Homework/AdvancedLesson07Homework";
import { AdvancedLesson07Part1 } from "@/courses/advanced/lessons/lesson07/sections/AdvancedLesson07Part1/AdvancedLesson07Part1";
import { AdvancedLesson07Part2 } from "@/courses/advanced/lessons/lesson07/sections/AdvancedLesson07Part2/AdvancedLesson07Part2";
type Lesson07SectionId = Extract<
  AdvancedSectionId,
  "lesson-07-part-1" | "lesson-07-part-2" | "lesson-07-appendix" | "lesson-07-homework"
>;

const sectionMap: Record<Lesson07SectionId, () => ReactElement> = {
  "lesson-07-part-1": AdvancedLesson07Part1,
  "lesson-07-part-2": AdvancedLesson07Part2,
  "lesson-07-appendix": AdvancedLesson07Appendix,
  "lesson-07-homework": AdvancedLesson07Homework,
};

export function renderAdvancedLesson07Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson07SectionId];
  return <Section />;
}
