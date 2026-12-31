import { text } from "@/lib/lesson-text";

export interface PracticePair {
  en: string;
  ru: string;
}

function plainText(source: string) {
  return text(source)
    .map((part) => {
      if (typeof part === "string") {
        return part;
      }
      return "mask" in part ? part.mask : part.text;
    })
    .join("")
    .trim();
}

/** Пара без разметки урока; null, если одной из сторон нет. */
export function toPracticePair(item: PracticePair): PracticePair | null {
  const en = plainText(item.en);
  const ru = plainText(item.ru);
  return en && ru ? { en, ru } : null;
}

export function collectPracticePairs(groups: Iterable<PracticePair[]>) {
  const pairs = new Map<string, PracticePair>();
  for (const group of groups) {
    for (const item of group) {
      const pair = toPracticePair(item);
      if (pair) {
        pairs.set(JSON.stringify([pair.en, pair.ru]), pair);
      }
    }
  }
  return [...pairs.values()];
}

export function shufflePracticePairs(pairs: PracticePair[]) {
  const shuffled = [...pairs];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}
