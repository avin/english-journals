import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson14Appendix } from "@/courses/advanced/lessons/lesson14/sections/AdvancedLesson14Appendix/AdvancedLesson14Appendix";
import { AdvancedLesson14Homework } from "@/courses/advanced/lessons/lesson14/sections/AdvancedLesson14Homework/AdvancedLesson14Homework";
import { AdvancedLesson14Part1 } from "@/courses/advanced/lessons/lesson14/sections/AdvancedLesson14Part1/AdvancedLesson14Part1";
import { AdvancedLesson14Part2 } from "@/courses/advanced/lessons/lesson14/sections/AdvancedLesson14Part2/AdvancedLesson14Part2";
import { AdvancedLesson1314Vocabulary } from "@/courses/advanced/lessons/lesson14/sections/AdvancedLesson1314Vocabulary/AdvancedLesson1314Vocabulary";
type Lesson14SectionId = Extract<
  AdvancedSectionId,
  | "lesson-14-part-1"
  | "lesson-14-part-2"
  | "lesson-14-appendix"
  | "lesson-14-homework"
  | "lesson-13-14-vocabulary"
>;

const sectionMap: Record<Lesson14SectionId, () => ReactElement> = {
  "lesson-14-part-1": AdvancedLesson14Part1,
  "lesson-14-part-2": AdvancedLesson14Part2,
  "lesson-14-appendix": AdvancedLesson14Appendix,
  "lesson-14-homework": AdvancedLesson14Homework,
  "lesson-13-14-vocabulary": AdvancedLesson1314Vocabulary,
};

export function renderAdvancedLesson14Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson14SectionId];
  return <Section />;
}
