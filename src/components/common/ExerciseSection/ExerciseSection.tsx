import type { ReactNode } from "react";
import styles from "./ExerciseSection.module.scss";

interface Props {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

export function ExerciseSection({ title, intro, children }: Props) {
  return (
    <section className={styles.section}>
      <h3 className={styles.title}>{title}</h3>
      {intro ? <div className={styles.intro}>{intro}</div> : null}
      {children}
    </section>
  );
}
