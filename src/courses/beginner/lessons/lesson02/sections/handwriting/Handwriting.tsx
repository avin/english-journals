import alphabet from "./alphabet.png";
import practice from "./practice.png";
import styles from "./Handwriting.module.scss";

export function BeginnerHandwriting() {
  return (
    <>
      <h2>АНГЛИЙСКИЙ АЛФАВИТ И ПРОПИСИ</h2>
      <img
        className={styles.image}
        src={alphabet}
        alt="Рукописный английский алфавит, цифры и пример соединения букв"
      />
      <img
        className={styles.image}
        src={practice}
        alt="Образцы написания строчных английских букв для тренировки"
      />
    </>
  );
}
