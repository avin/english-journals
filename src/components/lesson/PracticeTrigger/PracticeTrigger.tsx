import styles from "./PracticeTrigger.module.scss";

interface Props {
  label?: string;
  title?: string;
  disabled?: boolean;
  onClick: () => void;
}

export function PracticeTrigger({
  label = "Тренировка перевода",
  title,
  disabled,
  onClick,
}: Props) {
  return (
    <button
      type="button"
      className={styles.trigger}
      aria-label={label}
      title={title}
      disabled={disabled}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3h14v14H7zM3 7v14h14M10 8h8M10 12h5" />
      </svg>
    </button>
  );
}
