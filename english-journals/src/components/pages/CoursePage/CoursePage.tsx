import { useLayoutEffect, useRef } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { advancedToc } from "@/constants/advanced-toc";
import { beginnerToc } from "@/constants/beginner-toc";
import { courses } from "@/constants/courses";
import type { CourseId } from "@/constants/courses";
import { intermediateToc } from "@/constants/intermediate-toc";
import { sectionPath } from "@/constants/routes";
import { cn } from "@/lib/cn";
import { lastVisitedSectionStorageKey } from "@/lib/last-visited-section";
import styles from "./CoursePage.module.scss";

function isCourseId(value: string): value is CourseId {
  return value in courses;
}

export function CoursePage() {
  const { courseId = "" } = useParams();
  const lastVisitedSectionId = localStorage.getItem(lastVisitedSectionStorageKey(courseId));
  const lastVisitedLink = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const link = lastVisitedLink.current;
    if (!link) {
      return;
    }

    // Wait for the browser to restore scroll on history navigation.
    const frame = requestAnimationFrame(() => {
      link.scrollIntoView({ block: "center", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [courseId, lastVisitedSectionId]);

  if (!isCourseId(courseId)) {
    return <Navigate to="/" replace />;
  }

  const course = courses[courseId];

  const tocItems = { advanced: advancedToc, beginner: beginnerToc, intermediate: intermediateToc }[
    courseId
  ];
  const groupStarts = tocItems.flatMap((item, index) => {
    const match = /^lesson-(\d+)-part-1$/.exec(item.id);
    return match && Number(match[1]) % 2 === 1 ? [index] : [];
  });

  return (
    <main className={styles.page}>
      <title>Оглавление</title>
      <p>
        <Link to="/">← Курсы</Link>
      </p>
      <h1 className={styles.title}>{course.title}</h1>
      {tocItems.length > 0 ? (
        <div className={styles.toc}>
          {groupStarts.map((start, index) => {
            const lessonNumber = Number(tocItems[start].id.split("-")[1]);

            return (
              <div key={tocItems[start].id} className={styles.tocGroup}>
                <div className={styles.groupTitle}>
                  Урок {lessonNumber} и {lessonNumber + 1}
                </div>
                <ol className={styles.groupItems}>
                  {tocItems.slice(start, groupStarts[index + 1]).map((item) => {
                    const isLastVisited = item.id === lastVisitedSectionId;

                    return (
                      <li key={item.id} className={styles.tocItem}>
                        <Link
                          ref={isLastVisited ? lastVisitedLink : null}
                          to={sectionPath(courseId, item.id)}
                          className={cn(styles.tocLink, isLastVisited && styles.lastVisited)}
                        >
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </div>
      ) : (
        <p className={styles.empty}>Уроки этого курса пока не добавлены.</p>
      )}
    </main>
  );
}
