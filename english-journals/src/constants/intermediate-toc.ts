export type IntermediateSectionId =
  | "lesson-01-part-1"
  | "lesson-01-part-2"
  | "lesson-01-appendix"
  | "lesson-01-homework"
  | "lesson-02-part-1"
  | "lesson-02-part-2"
  | "lesson-02-appendix"
  | "lesson-02-homework"
  | "lesson-01-02-vocabulary"
  | "lesson-03-part-1"
  | "lesson-03-part-2"
  | "lesson-03-appendix"
  | "lesson-03-homework"
  | "lesson-04-part-1"
  | "lesson-04-part-2"
  | "lesson-04-appendix"
  | "lesson-04-homework"
  | "lesson-03-04-vocabulary"
  | "lesson-05-part-1"
  | "lesson-05-part-2"
  | "lesson-05-appendix"
  | "lesson-05-homework"
  | "lesson-06-part-1"
  | "lesson-06-part-2"
  | "lesson-06-appendix"
  | "lesson-06-homework"
  | "lesson-05-06-vocabulary"
  | "lesson-07-part-1"
  | "lesson-07-part-2"
  | "lesson-07-appendix"
  | "lesson-07-homework"
  | "lesson-08-part-1"
  | "lesson-08-part-2"
  | "lesson-08-appendix"
  | "lesson-08-homework"
  | "lesson-07-08-vocabulary"
  | "lesson-09-part-1"
  | "lesson-09-part-2"
  | "lesson-09-appendix"
  | "lesson-09-homework"
  | "lesson-10-part-1"
  | "lesson-10-part-2"
  | "lesson-10-appendix"
  | "lesson-10-homework"
  | "lesson-09-10-vocabulary"
  | "lesson-11-part-1"
  | "lesson-11-part-2"
  | "lesson-11-appendix"
  | "lesson-11-homework"
  | "lesson-12-part-1"
  | "lesson-12-part-2"
  | "lesson-12-appendix"
  | "lesson-12-homework"
  | "lesson-11-12-vocabulary"
  | "lesson-13-part-1"
  | "lesson-13-part-2"
  | "lesson-13-appendix"
  | "lesson-13-homework"
  | "lesson-14-part-1"
  | "lesson-14-part-2"
  | "lesson-14-appendix"
  | "lesson-14-homework"
  | "lesson-13-14-vocabulary"
  | "lesson-15-part-1"
  | "lesson-15-part-2"
  | "lesson-15-appendix"
  | "lesson-15-homework"
  | "lesson-16-part-1"
  | "lesson-16-part-2"
  | "lesson-16-appendix"
  | "lesson-16-homework"
  | "lesson-15-16-vocabulary"
  | "lesson-17-part-1"
  | "lesson-17-part-2"
  | "lesson-17-appendix"
  | "lesson-17-homework"
  | "lesson-18-part-1"
  | "lesson-18-part-2"
  | "lesson-18-appendix"
  | "lesson-18-homework"
  | "lesson-17-18-vocabulary"
  | "lesson-19-part-1"
  | "lesson-19-part-2"
  | "lesson-19-appendix"
  | "lesson-19-homework"
  | "lesson-20-part-1"
  | "lesson-20-part-2"
  | "lesson-20-appendix"
  | "lesson-20-homework"
  | "lesson-19-20-vocabulary"
  | "lesson-21-part-1"
  | "lesson-21-part-2"
  | "lesson-21-appendix"
  | "lesson-21-homework"
  | "lesson-22-part-1"
  | "lesson-22-part-2"
  | "lesson-22-appendix"
  | "lesson-22-homework"
  | "lesson-21-22-vocabulary"
  | "lesson-23-part-1"
  | "lesson-23-part-2"
  | "lesson-23-appendix"
  | "lesson-23-homework"
  | "lesson-24-part-1"
  | "lesson-24-part-2"
  | "lesson-24-appendix"
  | "lesson-24-homework"
  | "lesson-23-24-vocabulary"
  | "lesson-25-part-1"
  | "lesson-25-part-2"
  | "lesson-25-appendix"
  | "lesson-25-homework"
  | "lesson-26-part-1"
  | "lesson-26-part-2"
  | "lesson-26-appendix"
  | "lesson-26-homework"
  | "lesson-25-26-vocabulary"
  | "lesson-27-part-1"
  | "lesson-27-part-2"
  | "lesson-27-appendix"
  | "lesson-27-homework"
  | "lesson-28-part-1"
  | "lesson-28-part-2"
  | "lesson-28-appendix"
  | "lesson-28-homework"
  | "lesson-27-28-vocabulary"
  | "lesson-29-part-1"
  | "lesson-29-part-2"
  | "lesson-29-appendix"
  | "lesson-29-homework"
  | "lesson-30-part-1"
  | "lesson-30-part-2"
  | "lesson-30-appendix"
  | "lesson-30-homework"
  | "lesson-29-30-vocabulary"
  | "lesson-31-part-1"
  | "lesson-31-part-2"
  | "lesson-31-appendix"
  | "lesson-31-homework"
  | "lesson-32-part-1"
  | "lesson-32-part-2"
  | "lesson-32-appendix"
  | "lesson-32-homework"
  | "lesson-31-32-vocabulary";

export const intermediateToc: { id: IntermediateSectionId; title: string; headerTitle: string }[] =
  [
    { id: "lesson-01-part-1", title: "Урок 1. Часть 1", headerTitle: "Урок 1 · Часть 1" },
    { id: "lesson-01-part-2", title: "Урок 1. Часть 2", headerTitle: "Урок 1 · Часть 2" },
    {
      id: "lesson-01-appendix",
      title: "Приложение к уроку 1",
      headerTitle: "Приложение к уроку 1",
    },
    {
      id: "lesson-01-homework",
      title: "Домашнее задание к уроку 1",
      headerTitle: "Домашнее задание к уроку 1",
    },
    { id: "lesson-02-part-1", title: "Урок 2. Часть 1", headerTitle: "Урок 2 · Часть 1" },
    { id: "lesson-02-part-2", title: "Урок 2. Часть 2", headerTitle: "Урок 2 · Часть 2" },
    {
      id: "lesson-02-appendix",
      title: "Приложение к уроку 2",
      headerTitle: "Приложение к уроку 2",
    },
    {
      id: "lesson-02-homework",
      title: "Домашнее задание к уроку 2",
      headerTitle: "Домашнее задание к уроку 2",
    },
    {
      id: "lesson-01-02-vocabulary",
      title: "Словарь к урокам 1 и 2",
      headerTitle: "Словарь · Уроки 1–2",
    },
    { id: "lesson-03-part-1", title: "Урок 3. Часть 1", headerTitle: "Урок 3 · Часть 1" },
    { id: "lesson-03-part-2", title: "Урок 3. Часть 2", headerTitle: "Урок 3 · Часть 2" },
    {
      id: "lesson-03-appendix",
      title: "Приложение к уроку 3",
      headerTitle: "Приложение к уроку 3",
    },
    {
      id: "lesson-03-homework",
      title: "Домашнее задание к уроку 3",
      headerTitle: "Домашнее задание к уроку 3",
    },
    { id: "lesson-04-part-1", title: "Урок 4. Часть 1", headerTitle: "Урок 4 · Часть 1" },
    { id: "lesson-04-part-2", title: "Урок 4. Часть 2", headerTitle: "Урок 4 · Часть 2" },
    {
      id: "lesson-04-appendix",
      title: "Приложение к уроку 4",
      headerTitle: "Приложение к уроку 4",
    },
    {
      id: "lesson-04-homework",
      title: "Домашнее задание к уроку 4",
      headerTitle: "Домашнее задание к уроку 4",
    },
    {
      id: "lesson-03-04-vocabulary",
      title: "Словарь к урокам 3 и 4",
      headerTitle: "Словарь · Уроки 3–4",
    },
    { id: "lesson-05-part-1", title: "Урок 5. Часть 1", headerTitle: "Урок 5 · Часть 1" },
    { id: "lesson-05-part-2", title: "Урок 5. Часть 2", headerTitle: "Урок 5 · Часть 2" },
    {
      id: "lesson-05-appendix",
      title: "Приложение к уроку 5",
      headerTitle: "Приложение к уроку 5",
    },
    {
      id: "lesson-05-homework",
      title: "Домашнее задание к уроку 5",
      headerTitle: "Домашнее задание к уроку 5",
    },
    { id: "lesson-06-part-1", title: "Урок 6. Часть 1", headerTitle: "Урок 6 · Часть 1" },
    { id: "lesson-06-part-2", title: "Урок 6. Часть 2", headerTitle: "Урок 6 · Часть 2" },
    {
      id: "lesson-06-appendix",
      title: "Приложение к уроку 6",
      headerTitle: "Приложение к уроку 6",
    },
    {
      id: "lesson-06-homework",
      title: "Домашнее задание к уроку 6",
      headerTitle: "Домашнее задание к уроку 6",
    },
    {
      id: "lesson-05-06-vocabulary",
      title: "Словарь к урокам 5 и 6",
      headerTitle: "Словарь · Уроки 5–6",
    },
    { id: "lesson-07-part-1", title: "Урок 7. Часть 1", headerTitle: "Урок 7 · Часть 1" },
    { id: "lesson-07-part-2", title: "Урок 7. Часть 2", headerTitle: "Урок 7 · Часть 2" },
    {
      id: "lesson-07-appendix",
      title: "Приложение к уроку 7",
      headerTitle: "Приложение к уроку 7",
    },
    {
      id: "lesson-07-homework",
      title: "Домашнее задание к уроку 7",
      headerTitle: "Домашнее задание к уроку 7",
    },
    { id: "lesson-08-part-1", title: "Урок 8. Часть 1", headerTitle: "Урок 8 · Часть 1" },
    { id: "lesson-08-part-2", title: "Урок 8. Часть 2", headerTitle: "Урок 8 · Часть 2" },
    {
      id: "lesson-08-appendix",
      title: "Приложение к уроку 8",
      headerTitle: "Приложение к уроку 8",
    },
    {
      id: "lesson-08-homework",
      title: "Домашнее задание к уроку 8",
      headerTitle: "Домашнее задание к уроку 8",
    },
    {
      id: "lesson-07-08-vocabulary",
      title: "Словарь к урокам 7 и 8",
      headerTitle: "Словарь · Уроки 7–8",
    },
    { id: "lesson-09-part-1", title: "Урок 9. Часть 1", headerTitle: "Урок 9 · Часть 1" },
    { id: "lesson-09-part-2", title: "Урок 9. Часть 2", headerTitle: "Урок 9 · Часть 2" },
    {
      id: "lesson-09-appendix",
      title: "Приложение к уроку 9",
      headerTitle: "Приложение к уроку 9",
    },
    {
      id: "lesson-09-homework",
      title: "Домашнее задание к уроку 9",
      headerTitle: "Домашнее задание к уроку 9",
    },
    { id: "lesson-10-part-1", title: "Урок 10. Часть 1", headerTitle: "Урок 10 · Часть 1" },
    { id: "lesson-10-part-2", title: "Урок 10. Часть 2", headerTitle: "Урок 10 · Часть 2" },
    {
      id: "lesson-10-appendix",
      title: "Приложение к уроку 10",
      headerTitle: "Приложение к уроку 10",
    },
    {
      id: "lesson-10-homework",
      title: "Домашнее задание к уроку 10",
      headerTitle: "Домашнее задание к уроку 10",
    },
    {
      id: "lesson-09-10-vocabulary",
      title: "Словарь к урокам 9 и 10",
      headerTitle: "Словарь к урокам 9 и 10",
    },
    { id: "lesson-11-part-1", title: "Урок 11. Часть 1", headerTitle: "Урок 11 · Часть 1" },
    { id: "lesson-11-part-2", title: "Урок 11. Часть 2", headerTitle: "Урок 11 · Часть 2" },
    {
      id: "lesson-11-appendix",
      title: "Приложение к уроку 11",
      headerTitle: "Приложение к уроку 11",
    },
    {
      id: "lesson-11-homework",
      title: "Домашнее задание к уроку 11",
      headerTitle: "Домашнее задание к уроку 11",
    },
    { id: "lesson-12-part-1", title: "Урок 12. Часть 1", headerTitle: "Урок 12 · Часть 1" },
    { id: "lesson-12-part-2", title: "Урок 12. Часть 2", headerTitle: "Урок 12 · Часть 2" },
    {
      id: "lesson-12-appendix",
      title: "Приложение к уроку 12",
      headerTitle: "Приложение к уроку 12",
    },
    {
      id: "lesson-12-homework",
      title: "Домашнее задание к уроку 12",
      headerTitle: "Домашнее задание к уроку 12",
    },
    {
      id: "lesson-11-12-vocabulary",
      title: "Словарь к урокам 11 и 12",
      headerTitle: "Словарь · Уроки 11–12",
    },
    { id: "lesson-13-part-1", title: "Урок 13. Часть 1", headerTitle: "Урок 13 · Часть 1" },
    { id: "lesson-13-part-2", title: "Урок 13. Часть 2", headerTitle: "Урок 13 · Часть 2" },
    {
      id: "lesson-13-appendix",
      title: "Приложение к уроку 13",
      headerTitle: "Приложение к уроку 13",
    },
    {
      id: "lesson-13-homework",
      title: "Домашнее задание к уроку 13",
      headerTitle: "Домашнее задание к уроку 13",
    },
    { id: "lesson-14-part-1", title: "Урок 14. Часть 1", headerTitle: "Урок 14 · Часть 1" },
    { id: "lesson-14-part-2", title: "Урок 14. Часть 2", headerTitle: "Урок 14 · Часть 2" },
    {
      id: "lesson-14-appendix",
      title: "Приложение к уроку 14",
      headerTitle: "Приложение к уроку 14",
    },
    {
      id: "lesson-14-homework",
      title: "Домашнее задание к уроку 14",
      headerTitle: "Домашнее задание к уроку 14",
    },
    {
      id: "lesson-13-14-vocabulary",
      title: "Словарь к урокам 13 и 14",
      headerTitle: "Словарь · Уроки 13–14",
    },
    { id: "lesson-15-part-1", title: "Урок 15. Часть 1", headerTitle: "Урок 15 · Часть 1" },
    { id: "lesson-15-part-2", title: "Урок 15. Часть 2", headerTitle: "Урок 15 · Часть 2" },
    {
      id: "lesson-15-appendix",
      title: "Приложение к уроку 15",
      headerTitle: "Урок 15 · Приложение",
    },
    {
      id: "lesson-15-homework",
      title: "Домашняя работа 15",
      headerTitle: "Урок 15 · Домашняя работа",
    },
    { id: "lesson-16-part-1", title: "Урок 16. Часть 1", headerTitle: "Урок 16 · Часть 1" },
    { id: "lesson-16-part-2", title: "Урок 16. Часть 2", headerTitle: "Урок 16 · Часть 2" },
    {
      id: "lesson-16-appendix",
      title: "Приложение к уроку 16",
      headerTitle: "Урок 16 · Приложение",
    },
    {
      id: "lesson-16-homework",
      title: "Домашняя работа 16",
      headerTitle: "Урок 16 · Домашняя работа",
    },
    {
      id: "lesson-15-16-vocabulary",
      title: "Словарь к урокам 15 и 16",
      headerTitle: "Уроки 15–16 · Словарь",
    },
    { id: "lesson-17-part-1", title: "Урок 17. Часть 1", headerTitle: "Урок 17 · Часть 1" },
    { id: "lesson-17-part-2", title: "Урок 17. Часть 2", headerTitle: "Урок 17 · Часть 2" },
    {
      id: "lesson-17-appendix",
      title: "Приложение к уроку 17",
      headerTitle: "Урок 17 · Приложение",
    },
    {
      id: "lesson-17-homework",
      title: "Домашняя работа 17",
      headerTitle: "Урок 17 · Домашняя работа",
    },
    { id: "lesson-18-part-1", title: "Урок 18. Часть 1", headerTitle: "Урок 18 · Часть 1" },
    { id: "lesson-18-part-2", title: "Урок 18. Часть 2", headerTitle: "Урок 18 · Часть 2" },
    {
      id: "lesson-18-appendix",
      title: "Приложение к уроку 18",
      headerTitle: "Урок 18 · Приложение",
    },
    {
      id: "lesson-18-homework",
      title: "Домашняя работа 18",
      headerTitle: "Урок 18 · Домашняя работа",
    },
    {
      id: "lesson-17-18-vocabulary",
      title: "Словарь к урокам 17 и 18",
      headerTitle: "Словарь · Уроки 17 и 18",
    },
    { id: "lesson-19-part-1", title: "Урок 19. Часть 1", headerTitle: "Урок 19 · Часть 1" },
    { id: "lesson-19-part-2", title: "Урок 19. Часть 2", headerTitle: "Урок 19 · Часть 2" },
    {
      id: "lesson-19-appendix",
      title: "Приложение к уроку 19",
      headerTitle: "Урок 19 · Приложение",
    },
    {
      id: "lesson-19-homework",
      title: "Домашнее задание к уроку 19",
      headerTitle: "Урок 19 · Домашнее задание",
    },
    { id: "lesson-20-part-1", title: "Урок 20. Часть 1", headerTitle: "Урок 20 · Часть 1" },
    { id: "lesson-20-part-2", title: "Урок 20. Часть 2", headerTitle: "Урок 20 · Часть 2" },
    {
      id: "lesson-20-appendix",
      title: "Приложение к уроку 20",
      headerTitle: "Урок 20 · Приложение",
    },
    {
      id: "lesson-20-homework",
      title: "Домашнее задание к уроку 20",
      headerTitle: "Урок 20 · Домашнее задание",
    },
    {
      id: "lesson-19-20-vocabulary",
      title: "Словарь к урокам 19 и 20",
      headerTitle: "Уроки 19–20 · Словарь",
    },
    { id: "lesson-21-part-1", title: "Урок 21. Часть 1", headerTitle: "Урок 21 · Часть 1" },
    { id: "lesson-21-part-2", title: "Урок 21. Часть 2", headerTitle: "Урок 21 · Часть 2" },
    {
      id: "lesson-21-appendix",
      title: "Приложение к уроку 21",
      headerTitle: "Урок 21 · Приложение",
    },
    {
      id: "lesson-21-homework",
      title: "Домашнее задание к уроку 21",
      headerTitle: "Урок 21 · Домашнее задание",
    },
    { id: "lesson-22-part-1", title: "Урок 22. Часть 1", headerTitle: "Урок 22 · Часть 1" },
    { id: "lesson-22-part-2", title: "Урок 22. Часть 2", headerTitle: "Урок 22 · Часть 2" },
    {
      id: "lesson-22-appendix",
      title: "Приложение к уроку 22",
      headerTitle: "Урок 22 · Приложение",
    },
    {
      id: "lesson-22-homework",
      title: "Домашнее задание к уроку 22",
      headerTitle: "Урок 22 · Домашнее задание",
    },
    {
      id: "lesson-21-22-vocabulary",
      title: "Словарь к урокам 21 и 22",
      headerTitle: "Уроки 21–22 · Словарь",
    },
    { id: "lesson-23-part-1", title: "Урок 23. Часть 1", headerTitle: "Урок 23 · Часть 1" },
    { id: "lesson-23-part-2", title: "Урок 23. Часть 2", headerTitle: "Урок 23 · Часть 2" },
    {
      id: "lesson-23-appendix",
      title: "Приложение к уроку 23",
      headerTitle: "Урок 23 · Приложение",
    },
    {
      id: "lesson-23-homework",
      title: "Домашнее задание к уроку 23",
      headerTitle: "Урок 23 · Домашнее задание",
    },
    { id: "lesson-24-part-1", title: "Урок 24. Часть 1", headerTitle: "Урок 24 · Часть 1" },
    { id: "lesson-24-part-2", title: "Урок 24. Часть 2", headerTitle: "Урок 24 · Часть 2" },
    {
      id: "lesson-24-appendix",
      title: "Приложение к уроку 24",
      headerTitle: "Урок 24 · Приложение",
    },
    {
      id: "lesson-24-homework",
      title: "Домашнее задание к уроку 24",
      headerTitle: "Урок 24 · Домашнее задание",
    },
    {
      id: "lesson-23-24-vocabulary",
      title: "Словарик к урокам 23 и 24",
      headerTitle: "Уроки 23–24 · Словарик",
    },
    { id: "lesson-25-part-1", title: "Урок 25. Часть 1", headerTitle: "Урок 25 · Часть 1" },
    { id: "lesson-25-part-2", title: "Урок 25. Часть 2", headerTitle: "Урок 25 · Часть 2" },
    {
      id: "lesson-25-appendix",
      title: "Приложение к уроку 25",
      headerTitle: "Урок 25 · Приложение",
    },
    {
      id: "lesson-25-homework",
      title: "Домашнее задание к уроку 25",
      headerTitle: "Урок 25 · Домашнее задание",
    },
    { id: "lesson-26-part-1", title: "Урок 26. Часть 1", headerTitle: "Урок 26 · Часть 1" },
    { id: "lesson-26-part-2", title: "Урок 26. Часть 2", headerTitle: "Урок 26 · Часть 2" },
    {
      id: "lesson-26-appendix",
      title: "Приложение к уроку 26",
      headerTitle: "Урок 26 · Приложение",
    },
    {
      id: "lesson-26-homework",
      title: "Домашнее задание к уроку 26",
      headerTitle: "Урок 26 · Домашнее задание",
    },
    {
      id: "lesson-25-26-vocabulary",
      title: "Словарик к урокам 25 и 26",
      headerTitle: "Уроки 25–26 · Словарик",
    },
    { id: "lesson-27-part-1", title: "Урок 27. Часть 1", headerTitle: "Урок 27 · Часть 1" },
    { id: "lesson-27-part-2", title: "Урок 27. Часть 2", headerTitle: "Урок 27 · Часть 2" },
    {
      id: "lesson-27-appendix",
      title: "Приложение к уроку 27",
      headerTitle: "Урок 27 · Приложение",
    },
    {
      id: "lesson-27-homework",
      title: "Домашнее задание к уроку 27",
      headerTitle: "Урок 27 · Домашнее задание",
    },
    { id: "lesson-28-part-1", title: "Урок 28. Часть 1", headerTitle: "Урок 28 · Часть 1" },
    { id: "lesson-28-part-2", title: "Урок 28. Часть 2", headerTitle: "Урок 28 · Часть 2" },
    {
      id: "lesson-28-appendix",
      title: "Приложение к уроку 28",
      headerTitle: "Урок 28 · Приложение",
    },
    {
      id: "lesson-28-homework",
      title: "Домашнее задание к уроку 28",
      headerTitle: "Урок 28 · Домашнее задание",
    },
    {
      id: "lesson-27-28-vocabulary",
      title: "Словарик к урокам 27 и 28",
      headerTitle: "Уроки 27–28 · Словарик",
    },
    { id: "lesson-29-part-1", title: "Урок 29. Часть 1", headerTitle: "Урок 29 · Часть 1" },
    { id: "lesson-29-part-2", title: "Урок 29. Часть 2", headerTitle: "Урок 29 · Часть 2" },
    {
      id: "lesson-29-appendix",
      title: "Приложение к уроку 29",
      headerTitle: "Урок 29 · Приложение",
    },
    {
      id: "lesson-29-homework",
      title: "Домашнее задание к уроку 29",
      headerTitle: "Урок 29 · Домашнее задание",
    },
    { id: "lesson-30-part-1", title: "Урок 30. Часть 1", headerTitle: "Урок 30 · Часть 1" },
    { id: "lesson-30-part-2", title: "Урок 30. Часть 2", headerTitle: "Урок 30 · Часть 2" },
    {
      id: "lesson-30-appendix",
      title: "Приложение к уроку 30",
      headerTitle: "Урок 30 · Приложение",
    },
    {
      id: "lesson-30-homework",
      title: "Домашнее задание к уроку 30",
      headerTitle: "Урок 30 · Домашнее задание",
    },
    {
      id: "lesson-29-30-vocabulary",
      title: "Словарик к урокам 29 и 30",
      headerTitle: "Уроки 29–30 · Словарик",
    },
    { id: "lesson-31-part-1", title: "Урок 31. Часть 1", headerTitle: "Урок 31 · Часть 1" },
    { id: "lesson-31-part-2", title: "Урок 31. Часть 2", headerTitle: "Урок 31 · Часть 2" },
    {
      id: "lesson-31-appendix",
      title: "Приложение к уроку 31",
      headerTitle: "Урок 31 · Приложение",
    },
    {
      id: "lesson-31-homework",
      title: "Домашнее задание к уроку 31",
      headerTitle: "Урок 31 · Домашнее задание",
    },
    { id: "lesson-32-part-1", title: "Урок 32. Часть 1", headerTitle: "Урок 32 · Часть 1" },
    { id: "lesson-32-part-2", title: "Урок 32. Часть 2", headerTitle: "Урок 32 · Часть 2" },
    {
      id: "lesson-32-appendix",
      title: "Приложение к уроку 32",
      headerTitle: "Урок 32 · Приложение",
    },
    {
      id: "lesson-32-homework",
      title: "Домашнее задание к уроку 32",
      headerTitle: "Урок 32 · Домашнее задание",
    },
    {
      id: "lesson-31-32-vocabulary",
      title: "Словарик к урокам 31 и 32",
      headerTitle: "Уроки 31–32 · Словарик",
    },
  ];

export function isIntermediateSectionId(value: string): value is IntermediateSectionId {
  return intermediateToc.some((item) => item.id === value);
}

export function getIntermediateTocItem(id: IntermediateSectionId) {
  const item = intermediateToc.find((entry) => entry.id === id);
  if (!item) {
    throw new Error(`Unknown section: ${id}`);
  }
  return item;
}
