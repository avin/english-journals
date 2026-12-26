import styles from "./HomeworkAnswers.module.scss";

interface Props {
  items: string[];
}

export function HomeworkAnswers({ items }: Props) {
  return (
    <details className={styles.answers}>
      <summary className={styles.summary}>Ответы</summary>
      <ol className={styles.list}>
        {items.map((item, index) => (
          // oxlint-disable-next-line react/no-array-index-key -- The list is static, answers may repeat.
          <li key={index}>{item}</li>
        ))}
      </ol>
    </details>
  );
}
