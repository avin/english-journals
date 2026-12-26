import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./DictionaryLookup.module.scss";

interface Point {
  x: number;
  y: number;
}

interface Hold extends Point {
  container: Element;
}

interface Lookup extends Hold {
  query: string;
}

const holdDuration = 500;
const progressDelay = 200;
const progressWidth = 36;
const progressHeight = 6;
const progressGap = 36;
const movementTolerance = 5;
const wordSegmenter = new Intl.Segmenter(undefined, { granularity: "word" });

function rangeContainsPoint(range: Range, { x, y }: Point) {
  return Array.from(range.getClientRects()).some(
    (rect) => x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom,
  );
}

function getLookupText(point: Point) {
  const selection = window.getSelection();
  if (selection && !selection.isCollapsed && rangeContainsPoint(selection.getRangeAt(0), point)) {
    return selection.toString().trim().replace(/\s+/g, " ");
  }

  const caret = document.caretPositionFromPoint?.(point.x, point.y);
  if (!caret || !(caret.offsetNode instanceof Text)) {
    return;
  }

  const node = caret.offsetNode;
  const words = wordSegmenter.segment(node.data);
  const range = document.createRange();
  for (const offset of [caret.offset, caret.offset - 1]) {
    const word = words.containing(offset);
    if (word?.isWordLike) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word.segment.length);
      if (rangeContainsPoint(range, point)) {
        return word.segment;
      }
    }
  }
}

function dictionaryLinks(query: string) {
  const entry = encodeURIComponent(query.toLowerCase());
  const search = new URLSearchParams({ q: query });
  const isWord = /^[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*$/u.test(query);

  return [
    {
      label: "Cambridge Dictionary",
      href: isWord
        ? `https://dictionary.cambridge.org/dictionary/english/${entry}`
        : `https://dictionary.cambridge.org/search/english/direct/?${search}`,
    },
    {
      label: "Oxford Dictionary",
      href: isWord
        ? `https://www.oxfordlearnersdictionaries.com/definition/english/${entry}`
        : `https://www.oxfordlearnersdictionaries.com/search/english/?${search}`,
    },
    {
      label: "Lingvo Live",
      href: `https://www.lingvolive.com/ru-ru/translate/en-ru/${encodeURIComponent(query)}`,
    },
    {
      label: "Reverso Context",
      href: `https://context.reverso.net/translation/english-russian/${encodeURIComponent(query).replaceAll("%20", "+")}`,
    },
    {
      label: "YouGlish",
      href: `https://youglish.com/pronounce/${encodeURIComponent(query)}/english`,
    },
  ];
}

export function DictionaryLookup() {
  const [progress, setProgress] = useState<Hold | null>(null);
  const [menu, setMenu] = useState<Lookup | null>(null);
  const menuRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = menuRef.current;
    if (!menu || !element) {
      return;
    }

    const inset = 8;
    const { width, height } = element.getBoundingClientRect();
    element.style.left = `${Math.max(inset, Math.min(menu.x, window.innerWidth - width - inset))}px`;
    element.style.top = `${Math.max(inset, Math.min(menu.y + inset, window.innerHeight - height - inset))}px`;
    element.querySelector("a")?.focus({ preventScroll: true });
  }, [menu]);

  useEffect(() => {
    let pending: { timer: number; progressTimer: number; pointerId: number; point: Hold } | null =
      null;
    let suppressClick = false;

    const cancelHold = () => {
      if (pending) {
        window.clearTimeout(pending.timer);
        window.clearTimeout(pending.progressTimer);
        pending = null;
        setProgress(null);
      }
    };

    const startHold = (event: PointerEvent) => {
      cancelHold();
      suppressClick = false;
      if (!(event.target instanceof Element) || menuRef.current?.contains(event.target)) {
        return;
      }

      setMenu(null);
      if (
        event.pointerType !== "mouse" ||
        event.button !== 0 ||
        event.target.closest("input, textarea, select, [contenteditable], [data-speech-hidden]")
      ) {
        return;
      }

      const point = { x: event.clientX, y: event.clientY };
      const query = getLookupText(point);
      if (!query) {
        return;
      }

      const container = event.target.closest("dialog:modal") ?? document.body;
      const hold = { ...point, container };
      const progressTimer = window.setTimeout(() => setProgress(hold), progressDelay);
      const timer = window.setTimeout(() => {
        cancelHold();
        suppressClick = true;
        setMenu({ ...hold, query });
      }, holdDuration);
      pending = { timer, progressTimer, pointerId: event.pointerId, point: hold };
    };

    const trackMovement = (event: PointerEvent) => {
      if (
        pending?.pointerId === event.pointerId &&
        Math.hypot(event.clientX - pending.point.x, event.clientY - pending.point.y) >
          movementTolerance
      ) {
        cancelHold();
      }
    };

    const endHold = (event: PointerEvent) => {
      if (pending?.pointerId === event.pointerId) {
        cancelHold();
      }
    };

    const consumeLongClick = (event: MouseEvent) => {
      if (suppressClick && event.detail > 0 && event.button === 0) {
        suppressClick = false;
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        cancelHold();
        if (menuRef.current) {
          event.preventDefault();
          event.stopPropagation();
          setMenu(null);
        }
      }
    };

    const closeWithDialog = (event: Event) => {
      if (pending?.point.container === event.target) {
        cancelHold();
      }
      if (event.target instanceof HTMLDialogElement && event.target.contains(menuRef.current)) {
        setMenu(null);
      }
    };

    const events = new AbortController();
    const options = { capture: true, signal: events.signal };
    window.addEventListener("pointerdown", startHold, options);
    window.addEventListener("pointermove", trackMovement, options);
    window.addEventListener("pointerup", endHold, options);
    window.addEventListener("pointercancel", endHold, options);
    window.addEventListener("dragstart", cancelHold, options);
    window.addEventListener("scroll", cancelHold, options);
    window.addEventListener("blur", cancelHold, { signal: events.signal });
    window.addEventListener("click", consumeLongClick, options);
    window.addEventListener("keydown", onEscape, options);
    window.addEventListener("close", closeWithDialog, options);
    return () => {
      events.abort();
      window.clearTimeout(pending?.timer);
      window.clearTimeout(pending?.progressTimer);
    };
  }, []);

  const container = (menu ?? progress)?.container;
  if (!container) {
    return null;
  }

  return createPortal(
    <>
      {progress && (
        <div
          aria-hidden="true"
          className={styles.progress}
          style={{
            width: progressWidth,
            height: progressHeight,
            left: Math.max(0, Math.min(progress.x, window.innerWidth - progressWidth)),
            top:
              progress.y + progressGap + progressHeight <= window.innerHeight
                ? progress.y + progressGap
                : progress.y - progressGap - progressHeight,
          }}
        >
          <div
            className={styles.fill}
            style={{ animationDuration: `${holdDuration - progressDelay}ms` }}
          />
        </div>
      )}
      {menu && (
        <nav ref={menuRef} className={styles.menu} aria-label="Поиск в словарях">
          <div className={styles.query} title={menu.query}>
            {menu.query}
          </div>
          {dictionaryLinks(menu.query).map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenu(null)}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </>,
    container,
  );
}
