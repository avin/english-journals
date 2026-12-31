export const routes = {
  home: "/",
  favorites: "/favorites",
  course: "/courses/:courseId",
  section: "/courses/:courseId/sections/:sectionId",
} as const;

export function coursePath(courseId: string) {
  return `/courses/${courseId}`;
}

export function sectionPath(courseId: string, sectionId: string) {
  return `/courses/${courseId}/sections/${sectionId}`;
}
