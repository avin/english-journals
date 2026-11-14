import type { ReactNode, Ref } from "react";
import { Link } from "react-router-dom";
import { coursePath, sectionPath } from "@/constants/routes";
import styles from "./SectionChrome.module.scss";

interface Props {
  ref?: Ref<HTMLElement>;
  courseId: string;
  courseTitle: string;
  sectionTitle: string;
  previousSection?: { id: string; title: string };
  nextSection?: { id: string; title: string };
  settings?: ReactNode;
}

export function SectionChrome({
  ref,
  courseId,
  courseTitle,
  sectionTitle,
  previousSection,
  nextSection,
  settings,
}: Props) {
  return (
    <header ref={ref} className={styles.bar}>
      <div className={styles.inner}>
        <Link className={styles.back} to={coursePath(courseId)}>
          ← Оглавление · {courseTitle}
        </Link>
        <div className={styles.controls}>
          <nav className={styles.navigation} aria-label="Навигация по разделам">
            {previousSection ? (
              <Link
                className={styles.arrow}
                to={sectionPath(courseId, previousSection.id)}
                aria-label={`Предыдущий раздел: ${previousSection.title}`}
                title={previousSection.title}
              >
                ←
              </Link>
            ) : (
              <span className={styles.disabledArrow} aria-hidden="true">
                ←
              </span>
            )}
            <p className={styles.title}>{sectionTitle}</p>
            {nextSection ? (
              <Link
                className={styles.arrow}
                to={sectionPath(courseId, nextSection.id)}
                aria-label={`Следующий раздел: ${nextSection.title}`}
                title={nextSection.title}
              >
                →
              </Link>
            ) : (
              <span className={styles.disabledArrow} aria-hidden="true">
                →
              </span>
            )}
          </nav>
          {settings}
        </div>
      </div>
    </header>
  );
}
