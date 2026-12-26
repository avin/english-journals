import { useEffect, useLayoutEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { getEnglishSpeechRanges } from "@/lib/english-speech-ranges";
import type { SpeechRange } from "@/lib/english-speech-ranges";
import styles from "./LessonSpeech.module.scss";

interface Props {
  children: ReactNode;
  className: string;
  style?: CSSProperties;
  enabled: boolean;
  showUnderlines: boolean;
  speak: (text: string) => void;
}

export function LessonSpeech({
  children,
  className,
  style,
  enabled,
  showUnderlines,
  speak,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rangesRef = useRef<SpeechRange[]>([]);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  const getSpeechRange = (target: Element, x: number, y: number) => {
    if (
      target.closest(
        "button, a, input, textarea, select, [contenteditable], [data-transcription], [data-speech-hidden]",
      )
    ) {
      return;
    }
    return rangesRef.current.find(
      ({ range }) =>
        range.intersectsNode(target) &&
        Array.from(range.getClientRects()).some(
          (rect) => x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom,
        ),
    );
  };

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  useLayoutEffect(() => {
    if (!showUnderlines) {
      rootRef.current!.style.cursor = "";
    }
  }, [showUnderlines]);

  useLayoutEffect(() => {
    if (!enabled) {
      return;
    }
    const root = rootRef.current!;
    const update = () => {
      const ranges = getEnglishSpeechRanges(root);
      rangesRef.current = ranges;
      CSS.highlights.set("english-speech", new Highlight(...ranges.map(({ range }) => range)));
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["data-speech-hidden"],
    });
    return () => {
      observer.disconnect();
      rangesRef.current = [];
      root.style.cursor = "";
      CSS.highlights.delete("english-speech");
    };
  }, [enabled]);

  return (
    <div
      ref={rootRef}
      className={cn(className, showUnderlines && styles.marked)}
      style={style}
      onPointerMove={(event) => {
        event.currentTarget.style.cursor =
          enabled &&
          showUnderlines &&
          getSpeechRange(event.target as Element, event.clientX, event.clientY)
            ? "pointer"
            : "";
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.cursor = "";
      }}
      onPointerDownCapture={(event) => {
        pointerStart.current = { x: event.clientX, y: event.clientY };
      }}
      onClickCapture={(event) => {
        if (
          !enabled ||
          event.button !== 0 ||
          event.detail > 1 ||
          !window.getSelection()?.isCollapsed
        ) {
          return;
        }
        const start = pointerStart.current;
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) {
          return;
        }
        const match = getSpeechRange(event.target as Element, event.clientX, event.clientY);
        if (match) {
          speak(match.text);
        }
      }}
    >
      {children}
    </div>
  );
}
