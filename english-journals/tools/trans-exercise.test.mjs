import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let server;
let TransExercise;
let VocabList;
let EnLine;

before(async () => {
  server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
  ({ TransExercise } = await server.ssrLoadModule(
    "/src/components/common/TransExercise/TransExercise.tsx",
  ));
  ({ VocabList } = await server.ssrLoadModule("/src/components/common/VocabList/VocabList.tsx"));
  ({ EnLine } = await server.ssrLoadModule("/src/components/common/EnLine/EnLine.tsx"));
});

after(async () => {
  await server?.close();
});

test("en-ru puts English on the left and leaves its answers visible", () => {
  const html = renderToStaticMarkup(
    createElement(TransExercise, {
      direction: "en-ru",
      items: [{ en: "**{{English answer}}**", ru: "*Русский перевод*" }],
    }),
  );
  assert.ok(html.indexOf("English answer") < html.indexOf("Русский перевод"));
  assert.ok(html.includes("<strong>English answer</strong>"));
  assert.ok(html.includes("<em>Русский перевод</em>"));
  assert.ok(!html.includes("data-speech-hidden"));
  assert.ok(!html.includes('aria-label="Показать скрытый ответ"'));
  assert.ok(html.includes("data-columns"));
});

test("ru-en puts Russian on the left and masks the formatted English answer", () => {
  const html = renderToStaticMarkup(
    createElement(TransExercise, {
      direction: "ru-en",
      items: [{ en: "Before **{{English answer}}** after.", ru: "Русский перевод" }],
    }),
  );
  assert.ok(html.indexOf("Русский перевод") < html.indexOf("English answer"));
  assert.ok(html.includes("<strong>English answer</strong>"));
  assert.equal(html.match(/data-speech-hidden/g)?.length, 1);
  assert.equal(html.match(/aria-label="Показать скрытый ответ"/g)?.length, 1);
});

test("en-en2 keeps the English question on the left and masks its English answer", () => {
  const html = renderToStaticMarkup(
    createElement(TransExercise, {
      direction: "en-en2",
      items: [
        { en: "**What has Adam done this week?**", en2: "*{{He has cracked his head twice.}}*" },
      ],
    }),
  );
  assert.ok(
    html.indexOf("What has Adam done this week?") < html.indexOf("He has cracked his head twice."),
  );
  assert.ok(html.includes("<strong>What has Adam done this week?</strong>"));
  assert.ok(html.includes("<em>He has cracked his head twice.</em>"));
  assert.equal(html.match(/data-speech-hidden/g)?.length, 1);
  assert.equal(html.match(/aria-label="Показать скрытый ответ"/g)?.length, 1);
});

test("VocabList keeps literal dictionary text, bold English and the dash layout", () => {
  const html = renderToStaticMarkup(
    createElement(VocabList, {
      items: [{ en: "**literal word**", ru: "словарное значение" }],
    }),
  );
  assert.ok(html.includes("<strong>**literal word**</strong>"));
  assert.ok(html.indexOf("**literal word**") < html.indexOf(" — "));
  assert.ok(html.indexOf(" — ") < html.indexOf("словарное значение"));
  assert.ok(html.includes("data-vocabulary"));
  assert.ok(!html.includes("data-columns"));
});

test("TransExercise parses escaped markup once and preserves literal symbols", () => {
  const html = renderToStaticMarkup(
    createElement(TransExercise, {
      direction: "ru-en",
      items: [{ en: String.raw`\*literal\* {{answer}}`, ru: "Перевод" }],
    }),
  );
  assert.ok(html.includes("*literal* "));
  assert.ok(!html.includes("<em>literal</em>"));
  assert.equal(html.match(/aria-label="Показать скрытый ответ"/g)?.length, 1);
});

test("EnLine parses formatting and a styled mask directly from a string", () => {
  const html = renderToStaticMarkup(
    createElement(EnLine, {
      text: "Before **{{answer}}** *after* __underlined__.",
    }),
  );
  assert.ok(html.includes("<strong>answer</strong>"));
  assert.ok(html.includes("<em>after</em>"));
  assert.ok(html.includes("<u>underlined</u>"));
  assert.equal(html.match(/aria-label="Показать скрытый ответ"/g)?.length, 1);
});

test("EnLine keeps escapes and IPA and can show answers immediately", () => {
  const html = renderToStaticMarkup(
    createElement(EnLine, {
      text: String.raw`\*literal\* [tə θɪŋk] — [θɪŋk] {{answer}}`,
      unmasked: true,
    }),
  );
  assert.ok(html.includes("*literal* "));
  assert.ok(!html.includes("<em>literal</em>"));
  assert.equal(html.match(/data-transcription/g)?.length, 2);
  assert.ok(html.includes("[tə θɪŋk]"));
  assert.ok(html.includes("[θɪŋk]"));
  assert.ok(html.includes("answer"));
  assert.ok(!html.includes("data-speech-hidden"));
  assert.ok(!html.includes('aria-label="Показать скрытый ответ"'));
});
