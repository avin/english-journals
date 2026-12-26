interface Props {
  text: string;
}

export function TranscriptionText({ text }: Props) {
  return text.split(/(\[[^[\]]+\])/g).map((part, index) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <span data-transcription key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
