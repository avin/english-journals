import { replaceParentheticals } from "@/lib/replace-parentheticals";

interface TextRun {
  node: Text;
  start: number;
  end: number;
  hidden: boolean;
}

export interface SpeechRange {
  range: Range;
  text: string;
}

const sentenceSegmenter = new Intl.Segmenter("en", { granularity: "sentence" });
const excluded =
  "[data-transcription], button, a, input, textarea, select, [contenteditable], script, style";

// Ranges preserve React's DOM and native text selection, including across inline formatting.
export function getEnglishSpeechRanges(root: HTMLElement): SpeechRange[] {
  const result: SpeechRange[] = [];
  let text = "";
  let runs: TextRun[] = [];

  const flush = () => {
    // Blank parentheticals while keeping offsets into the original DOM text.
    const sentenceText = replaceParentheticals(text, (part) => " ".repeat(part.length));
    // Script changes and list separators separate English examples from translations.
    for (const match of sentenceText.matchAll(
      /[("'“‘]*[A-Za-z0-9](?:[A-Za-z0-9\s'’‘"“”(),.!?:\-–]*[A-Za-z0-9.!?"”')])?/g,
    )) {
      for (const sentence of sentenceSegmenter.segment(match[0])) {
        const spoken = sentence.segment.replace(/^\s*(?:\d+\.)*\d+[.)]\s+/, "").trim();
        if (!/[A-Za-z]/.test(spoken)) {
          continue;
        }
        const start = match.index + sentence.index + sentence.segment.indexOf(spoken);
        const end = start + spoken.length;
        // Hidden words establish sentence boundaries but make the whole sentence unavailable.
        if (runs.some((run) => run.hidden && run.start < end && run.end > start)) {
          continue;
        }
        const first = runs.find((run) => run.end > start);
        const last = runs.find((run) => run.end >= end);
        if (!first || !last) {
          continue;
        }
        const range = new Range();
        range.setStart(first.node, start - first.start);
        range.setEnd(last.node, end - last.start);
        result.push({ range, text: text.slice(start, end).replace(/\s+/g, " ") });
      }
    }
    text = "";
    runs = [];
  };

  const visit = (node: Node) => {
    if (node instanceof Text) {
      runs.push({
        node,
        start: text.length,
        end: text.length + node.length,
        hidden: !!node.parentElement?.closest("[data-speech-hidden]"),
      });
      text += node.data;
      return;
    }
    if (!(node instanceof HTMLElement)) {
      return;
    }
    // The mask overlay must not split the sentence containing its hidden text.
    if (
      node.tagName === "BUTTON" &&
      node.previousElementSibling?.hasAttribute("data-speech-hidden")
    ) {
      return;
    }
    if (node.matches(excluded) || node.tagName === "BR") {
      flush();
      return;
    }
    const display = getComputedStyle(node).display;
    if (
      display === "none" ||
      (getComputedStyle(node).visibility === "hidden" && !node.closest("[data-speech-hidden]"))
    ) {
      flush();
      return;
    }
    const block = !["inline", "inline-block", "contents"].includes(display);
    if (block) {
      flush();
    }
    node.childNodes.forEach(visit);
    if (block) {
      flush();
    }
  };

  visit(root);
  flush();
  return result;
}
