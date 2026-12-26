import assert from "node:assert/strict";
import { test } from "node:test";
// oxlint-disable-next-line import/extensions -- Node executes this TypeScript test directly.
import { fmt, mask, text } from "../src/lib/lesson-text.ts";

test("lesson sentences preserve spaces, punctuation and separate masks", () => {
  assert.deepEqual(text("Let me sit {{by}} the window."), [
    "Let me sit ",
    mask("by"),
    " the window.",
  ]);
  assert.deepEqual(text("We {{are}} not too late, {{are}} we?"), [
    "We ",
    mask("are"),
    " not too late, ",
    mask("are"),
    " we?",
  ]);
  assert.deepEqual(text("{{You can and must tell us.}}"), [mask("You can and must tell us.")]);
  assert.deepEqual(text("Have they forgotten their books?"), ["Have they forgotten their books?"]);
  assert.deepEqual(text(""), []);
});

test("visible formatting and nested styles use the existing run model", () => {
  assert.deepEqual(text("Does the **turntable turn** at the right speed?"), [
    "Does the ",
    fmt("turntable turn", { bold: true }),
    " at the right speed?",
  ]);
  assert.deepEqual(text("**can** and **must** __do__ it. *Могут.*"), [
    fmt("can", { bold: true }),
    " and ",
    fmt("must", { bold: true }),
    " ",
    fmt("do", { underline: true }),
    " it. ",
    fmt("Могут.", { italic: true }),
  ]);
  assert.deepEqual(text("**bold *italic* bold**"), [
    fmt("bold ", { bold: true }),
    fmt("italic", { bold: true, italic: true }),
    fmt(" bold", { bold: true }),
  ]);
  assert.deepEqual(text("*italic **bold** italic*"), [
    fmt("italic ", { italic: true }),
    fmt("bold", { italic: true, bold: true }),
    fmt(" italic", { italic: true }),
  ]);
  assert.deepEqual(text("***__all styles__***"), [
    fmt("all styles", { bold: true, italic: true, underline: true }),
  ]);
});

test("formatting around a mask keeps one clickable answer", () => {
  assert.deepEqual(text("**{{answer}}**"), [mask("answer", { bold: true })]);
  assert.deepEqual(text("*__{{answer}}__*"), [mask("answer", { italic: true, underline: true })]);
  assert.deepEqual(text("**before {{answer}} after**"), [
    fmt("before ", { bold: true }),
    mask("answer", { bold: true }),
    fmt(" after", { bold: true }),
  ]);
  assert.deepEqual(text("{{**literal answer**}}"), [mask("**literal answer**")]);
});

test("escaped markers are literal and HTML is plain text", () => {
  assert.deepEqual(text(String.raw`\*x\* \_\_x\_\_ \{\{x\}\} \\`), ["*x* __x__ {{x}} \\"]);
  assert.deepEqual(text(String.raw`{{answer \}\} \\}}`), [mask("answer }} \\")]);
  assert.deepEqual(text('<img src=x onerror="alert(1)">'), ['<img src=x onerror="alert(1)">']);
});

test("broken markup fails explicitly instead of silently changing the lesson", () => {
  for (const source of [
    "{{answer",
    "answer}}",
    "{{}}",
    "**bold",
    "*italic",
    "__under",
    "**bold __crossed**__",
    "trailing\\",
    String.raw`bad\q`,
  ]) {
    assert.throws(() => text(source), { name: "SyntaxError" }, source);
  }
});
