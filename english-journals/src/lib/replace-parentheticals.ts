export function replaceParentheticals(text: string, replace: (part: string) => string): string {
  let result = "";
  let offset = 0;
  let start = 0;
  let depth = 0;

  for (const { 0: bracket, index } of text.matchAll(/[()]/g)) {
    if (bracket === "(") {
      if (depth === 0) {
        start = index;
      }
      depth++;
    } else if (depth > 0) {
      depth--;
      if (depth === 0) {
        const end = index + 1;
        result += text.slice(offset, start) + replace(text.slice(start, end));
        offset = end;
      }
    }
  }

  return result + text.slice(offset);
}
