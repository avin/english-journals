import { courses } from "@/constants/courses";
import type { CourseId } from "@/constants/courses";
import type { Favorite } from "@/lib/favorites";

export interface FavoriteGroup {
  title: string;
  pairs: Favorite[];
}

const courseIds = Object.keys(courses) as CourseId[];

function findLesson(section = "") {
  const [courseId, sectionId = ""] = section.split("/");
  const course = courseIds.indexOf(courseId as CourseId);
  const lesson = /^lesson-(\d+)/.exec(sectionId);
  return course === -1 || !lesson ? null : { course, number: Number(lesson[1]) };
}

/** Избранное по урокам в порядке курсов; пары без известного урока идут последними. */
export function groupFavorites(favorites: Favorite[]): FavoriteGroup[] {
  const groups = new Map<string, FavoriteGroup & { course: number; number: number }>();
  for (const pair of favorites) {
    const lesson = findLesson(pair.section);
    const title = lesson
      ? `${courses[courseIds[lesson.course]].title} · Урок ${lesson.number}`
      : "Без урока";
    const group = groups.get(title);
    if (group) {
      group.pairs.push(pair);
    } else {
      groups.set(title, {
        title,
        pairs: [pair],
        course: lesson?.course ?? courseIds.length,
        number: lesson?.number ?? 0,
      });
    }
  }
  return [...groups.values()]
    .sort((a, b) => a.course - b.course || a.number - b.number)
    .map(({ title, pairs }) => ({ title, pairs }));
}
