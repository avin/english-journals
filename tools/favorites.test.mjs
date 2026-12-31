import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let server;
let favorites;
let TransExercise;
let groupFavorites;
let escapeText;
let toPracticePair;
const stored = new Map();

before(async () => {
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => stored.get(key) ?? null,
      setItem: (key, value) => stored.set(key, value),
    },
  });
  server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
  ({ TransExercise } = await server.ssrLoadModule(
    "/src/components/common/TransExercise/TransExercise.tsx",
  ));
  ({ escapeText } = await server.ssrLoadModule("/src/lib/lesson-text.ts"));
  ({ toPracticePair } = await server.ssrLoadModule("/src/lib/translation-practice.ts"));
  ({ groupFavorites } = await server.ssrLoadModule("/src/lib/favorite-groups.ts"));
  favorites = await server.ssrLoadModule("/src/lib/favorites.ts");
});

beforeEach(() => {
  for (const pair of favorites.getFavorites()) {
    favorites.toggleFavorite(pair, null);
  }
});

after(async () => {
  await server?.close();
});

test("toggling adds a pair once with its lesson and removes it again", () => {
  const section = "advanced/lesson-32-part-1";
  const first = { en: "One", ru: "Один" };
  const second = { en: "One", ru: "Раз" };
  favorites.toggleFavorite(first, section);
  favorites.toggleFavorite(second, section);
  const expected = [
    { ...first, section },
    { ...second, section },
  ];
  assert.deepEqual(favorites.getFavorites(), expected);
  assert.deepEqual(JSON.parse(stored.get("english-journals-favorites")), expected);
  favorites.toggleFavorite({ ...first }, null);
  assert.deepEqual(favorites.getFavorites(), [expected[1]]);
  favorites.toggleFavorite(first, null);
  assert.deepEqual(favorites.getFavorites(), [expected[1], expected[0]]);
});

test("favorites are grouped by lesson in course order", () => {
  const pair = (en, section) => ({ en, ru: "Перевод", section });
  const groups = groupFavorites([
    pair("Unknown", undefined),
    pair("A", "advanced/lesson-10-part-1"),
    pair("B", "advanced/lesson-2-homework"),
    pair("C", "beginner/lesson-5-appendix"),
    pair("D", "advanced/lesson-10-part-2"),
  ]);
  assert.deepEqual(
    groups.map(({ title, pairs }) => [title, pairs.map(({ en }) => en)]),
    [
      ["Для начинающих · Урок 5", ["C"]],
      ["Для высшего уровня · Урок 2", ["B"]],
      ["Для высшего уровня · Урок 10", ["A", "D"]],
      ["Без урока", ["Unknown"]],
    ],
  );
});

test("a stored pair survives escaping for the favorites page", () => {
  const pair = { en: String.raw`Use *stars*, {braces}, __ and \ here.`, ru: "Перевод [ə]" };
  assert.deepEqual(toPracticePair({ en: escapeText(pair.en), ru: escapeText(pair.ru) }), pair);
});

test("only sentence pairs for translation get a favorite button", () => {
  const items = [{ en: "One", ru: "Один" }];
  const count = (props) =>
    renderToStaticMarkup(createElement(TransExercise, props)).split("Добавить в избранное").length -
    1;
  assert.equal(count({ direction: "ru-en", items }), 1);
  assert.equal(count({ direction: "en-ru", items, vocabulary: true }), 0);
  assert.equal(count({ direction: "en-ru", items, excludeFromPractice: true }), 0);
  assert.equal(count({ direction: "en-en2", items: [{ en: "One", en2: "Two" }] }), 0);
});
