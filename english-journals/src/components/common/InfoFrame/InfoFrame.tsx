import type { ReactNode } from "react";
import styles from "./InfoFrame.module.scss";

interface Props {
  children: ReactNode;
}

export function InfoFrame({ children }: Props) {
  return <div className={styles.frame}>{children}</div>;
}
