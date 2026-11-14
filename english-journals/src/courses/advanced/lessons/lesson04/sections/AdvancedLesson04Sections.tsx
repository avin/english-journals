import type { ReactElement } from "react";
import type { AdvancedSectionId } from "@/constants/advanced-toc";
import { AdvancedLesson04Appendix } from "@/courses/advanced/lessons/lesson04/sections/AdvancedLesson04Appendix/AdvancedLesson04Appendix";
import { AdvancedLesson04Homework } from "@/courses/advanced/lessons/lesson04/sections/AdvancedLesson04Homework/AdvancedLesson04Homework";
import { AdvancedLesson04Part1 } from "@/courses/advanced/lessons/lesson04/sections/AdvancedLesson04Part1/AdvancedLesson04Part1";
import { AdvancedLesson04Part2 } from "@/courses/advanced/lessons/lesson04/sections/AdvancedLesson04Part2/AdvancedLesson04Part2";
import { AdvancedLesson04Vocabulary } from "@/courses/advanced/lessons/lesson04/sections/AdvancedLesson04Vocabulary/AdvancedLesson04Vocabulary";
type Lesson04SectionId = Extract<
  AdvancedSectionId,
  | "lesson-04-part-1"
  | "lesson-04-part-2"
  | "lesson-04-appendix"
  | "lesson-04-homework"
  | "lesson-03-04-vocabulary"
>;

const sectionMap: Record<Lesson04SectionId, () => ReactElement> = {
  "lesson-04-part-1": AdvancedLesson04Part1,
  "lesson-04-part-2": AdvancedLesson04Part2,
  "lesson-04-appendix": AdvancedLesson04Appendix,
  "lesson-04-homework": AdvancedLesson04Homework,
  "lesson-03-04-vocabulary": AdvancedLesson04Vocabulary,
};

export function renderAdvancedLesson04Section(id: AdvancedSectionId) {
  const Section = sectionMap[id as Lesson04SectionId];
  return <Section />;
}
