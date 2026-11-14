import type { TextPart } from "@/lib/lesson-text";
import { isFmtPart, isMaskPart, text } from "@/lib/lesson-text";
import { FormattedRun } from "../FormattedRun/FormattedRun";
import { MaskedText } from "../MaskedText/MaskedText";
import { TranscriptionText } from "../TranscriptionText/TranscriptionText";

interface Props {
  text: string;
  unmasked?: boolean;
}

export function EnLine({ text: source, unmasked = false }: Props) {
  return <>{renderTextParts(text(source), unmasked)}</>;
}

/** Отрисовка уже разобранных фрагментов без повторного разбора разметки. */
export function renderTextParts(parts: TextPart[], unmasked = false) {
  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === "string") {
          return (
            <span key={index}>
              <TranscriptionText text={part} />
            </span>
          );
        }
        if (isMaskPart(part)) {
          const content = (
            <FormattedRun bold={part.bold} italic={part.italic} underline={part.underline}>
              {part.mask}
            </FormattedRun>
          );
          return unmasked ? (
            <span key={index}>{content}</span>
          ) : (
            <MaskedText key={index}>{content}</MaskedText>
          );
        }
        if (isFmtPart(part)) {
          return (
            <FormattedRun
              key={index}
              bold={part.bold}
              italic={part.italic}
              underline={part.underline}
            >
              {part.text}
            </FormattedRun>
          );
        }
        return null;
      })}
    </>
  );
}
