export const courses = {
  beginner: {
    id: "beginner",
    title: "Для начинающих",
  },
  intermediate: {
    id: "intermediate",
    title: "Для среднего уровня",
  },
  advanced: {
    id: "advanced",
    title: "Для высшего уровня",
  },
} as const;

export type CourseId = keyof typeof courses;
