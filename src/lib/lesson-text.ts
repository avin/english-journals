export type RunStyle = {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
};

export type TextPart = string | ({ mask: string } & RunStyle) | ({ text: string } & RunStyle);

export function mask(value: string, style: RunStyle = {}): TextPart {
  return { mask: value, ...style };
}

/** Видимый фрагмент с форматированием (не маска). */
export function fmt(value: string, style: RunStyle): TextPart {
  return { text: value, ...style };
}

/** Экранирует разметку, чтобы строка вывелась буквально. */
export function escapeText(value: string) {
  return value.replace(/[\\*_{}]/g, "\\$&");
}

const styleMarkers = [
  ["**", "bold"],
  ["__", "underline"],
  ["*", "italic"],
] as const;

/** Разметка строки урока: {{маска}}, **жирный**, *курсив*, __подчёркнутый__. */
export function text(source: string): TextPart[] {
  const parts: TextPart[] = [];
  let position = 0;

  const fail = (message: string): never => {
    throw new SyntaxError(`${message} at position ${position} in lesson text: ${source}`);
  };

  const readCharacter = (): string => {
    const character = source[position++];
    if (character !== "\\") {
      return character;
    }
    const escaped = source[position];
    if (escaped === undefined || !"\\*_{}".includes(escaped)) {
      return fail("Expected an escaped markup character");
    }
    position++;
    return escaped;
  };

  const read = (style: RunStyle, closing?: string) => {
    let plain = "";
    const flush = () => {
      if (plain) {
        parts.push(Object.keys(style).length ? fmt(plain, style) : plain);
      }
      plain = "";
    };

    while (position < source.length) {
      const startsNestedBold = closing === "*" && !style.bold && source.startsWith("**", position);
      if (closing && source.startsWith(closing, position) && !startsNestedBold) {
        flush();
        position += closing.length;
        return;
      }
      if (source.startsWith("{{", position)) {
        flush();
        position += 2;
        let answer = "";
        while (position < source.length && !source.startsWith("}}", position)) {
          answer += readCharacter();
        }
        if (position === source.length) {
          fail("Unclosed mask");
        }
        if (!answer) {
          fail("Empty mask");
        }
        position += 2;
        parts.push(mask(answer, style));
        continue;
      }
      if (source.startsWith("}}", position)) {
        fail("Unexpected mask closing marker");
      }
      const marker = styleMarkers.find(([token]) => source.startsWith(token, position));
      if (marker) {
        flush();
        const [token, property] = marker;
        if (style[property]) {
          fail("Crossed style markers");
        }
        position += token.length;
        read({ ...style, [property]: true }, token);
        continue;
      }
      plain += readCharacter();
    }
    if (closing) {
      fail(`Unclosed ${closing} style marker`);
    }
    flush();
  };

  read({});
  return parts;
}

export function isMaskPart(part: TextPart): part is { mask: string } & RunStyle {
  return typeof part === "object" && "mask" in part;
}

export function isFmtPart(part: TextPart): part is { text: string } & RunStyle {
  return typeof part === "object" && "text" in part;
}
