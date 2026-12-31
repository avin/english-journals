import type { ReactNode, Ref } from "react";
import { Link } from "react-router-dom";
import styles from "./SectionChrome.module.scss";

export interface SectionLink {
  path: string;
  title: string;
}

interface Props {
  ref?: Ref<HTMLElement>;
  sectionTitle: string;
  backPath: string;
  backLabel: string;
  previousSection?: SectionLink;
  nextSection?: SectionLink;
  settings?: ReactNode;
}

export function SectionChrome({
  ref,
  sectionTitle,
  backPath,
  backLabel,
  previousSection,
  nextSection,
  settings,
}: Props) {
  return (
    <header ref={ref} className={styles.bar}>
      <div className={styles.inner}>
        <Link className={styles.back} to={backPath}>
          {backLabel}
        </Link>
        <div className={styles.controls}>
          <nav className={styles.navigation} aria-label="Навигация по разделам">
            {previousSection ? (
              <Link
                className={styles.arrow}
                to={previousSection.path}
                aria-label={`Предыдущий раздел: ${previousSection.title}`}
                title={previousSection.title}
              >
                ←
              </Link>
            ) : (
              nextSection && (
                <span className={styles.disabledArrow} aria-hidden="true">
                  ←
                </span>
              )
            )}
            <p className={styles.title}>{sectionTitle}</p>
            {nextSection ? (
              <Link
                className={styles.arrow}
                to={nextSection.path}
                aria-label={`Следующий раздел: ${nextSection.title}`}
                title={nextSection.title}
              >
                →
              </Link>
            ) : (
              previousSection && (
                <span className={styles.disabledArrow} aria-hidden="true">
                  →
                </span>
              )
            )}
          </nav>
          {settings}
        </div>
      </div>
    </header>
  );
}
