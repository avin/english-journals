import { TranscriptionText } from "../TranscriptionText/TranscriptionText";
import styles from "./MultipleChoice.module.scss";

export interface MultipleChoiceItem {
  prompt: string;
  options: string[];
}

interface Props {
  items: MultipleChoiceItem[];
}

export function MultipleChoice({ items }: Props) {
  return (
    <ol className={styles.list}>
      {items.map((item, index) => (
        <li key={index}>
          <p className={styles.prompt}>
            <TranscriptionText text={item.prompt} />
          </p>
          <ul className={styles.options}>
            {item.options.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
