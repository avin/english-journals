import { Link } from "react-router-dom";
import { courses } from "@/constants/courses";
import { coursePath, routes } from "@/constants/routes";
import styles from "./HomePage.module.scss";

export function HomePage() {
  return (
    <main className={styles.page}>
      <title>Курсы</title>
      <p className={styles.lead}>Выберите курс:</p>
      <ul className={styles.list}>
        {Object.values(courses).map((course) => (
          <li key={course.id}>
            <Link className={styles.link} to={coursePath(course.id)}>
              {course.title}
            </Link>
          </li>
        ))}
        <li>
          <Link className={styles.link} to={routes.favorites}>
            Избранное
          </Link>
        </li>
      </ul>
    </main>
  );
}
