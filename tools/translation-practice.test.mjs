import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createServer } from "vite";

let server;
let collectPracticePairs;
let shufflePracticePairs;

before(async () => {
  server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
  ({ collectPracticePairs, shufflePracticePairs } = await server.ssrLoadModule(
    "/src/lib/translation-practice.ts",
  ));
});

after(async () => {
  await server?.close();
});

test("practice removes lesson formatting and reveals masks, preserving escaped symbols", () => {
  assert.deepEqual(
    collectPracticePairs([
      [
        {
          en: String.raw` **I** {{see}} __a__ *train* and \*stars\*. `,
          ru: " *Я* {{вижу}} __поезд__ и **звёзды**. ",
        },
      ],
    ]),
    [{ en: "I see a train and *stars*.", ru: "Я вижу поезд и звёзды." }],
  );
});

test("practice excludes incomplete pairs and deduplicates after removing formatting", () => {
  assert.deepEqual(
    collectPracticePairs([
      [
        { en: "**Hello!**", ru: "Привет!" },
        { en: "English only.", ru: "  " },
        { en: " ", ru: "Только русский." },
      ],
      [
        { en: "Hello!", ru: "*Привет!*" },
        { en: "Hi!", ru: "Привет!" },
      ],
    ]),
    [
      { en: "Hello!", ru: "Привет!" },
      { en: "Hi!", ru: "Привет!" },
    ],
  );
  assert.deepEqual(collectPracticePairs([]), []);
});

test("shuffling changes order without losing pairs or modifying the source", (context) => {
  context.mock.method(Math, "random", () => 0);
  const pairs = [
    { en: "One", ru: "Один" },
    { en: "Two", ru: "Два" },
    { en: "Three", ru: "Три" },
  ];
  const original = [...pairs];
  const shuffled = shufflePracticePairs(pairs);
  assert.notDeepEqual(shuffled, original);
  assert.deepEqual(new Set(shuffled), new Set(original));
  assert.deepEqual(pairs, original);
  assert.deepEqual(shufflePracticePairs([]), []);
  assert.deepEqual(shufflePracticePairs([pairs[0]]), [pairs[0]]);
});
