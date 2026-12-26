import type { ReactNode } from "react";
import styles from "./Group.module.scss";

interface Props {
  children: ReactNode;
}

export function Group({ children }: Props) {
  return <div className={styles.group}>{children}</div>;
}
