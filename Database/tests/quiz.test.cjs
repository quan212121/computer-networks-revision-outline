const assert = require("node:assert/strict");
const test = require("node:test");

const { isCorrectChoice } = require("../assets/scripts/features/quiz.js");

test("isCorrectChoice is available to grade a selected answer", () => {
  assert.equal(typeof isCorrectChoice, "function");
});

test("isCorrectChoice accepts only the expected choice", () => {
  assert.equal(isCorrectChoice("overdue", "overdue"), true);
  assert.equal(isCorrectChoice("returned", "overdue"), false);
});

test("isCorrectChoice rejects an unanswered choice", () => {
  assert.equal(isCorrectChoice("", "overdue"), false);
  assert.equal(isCorrectChoice("  ", "  "), false);
  assert.equal(isCorrectChoice(null, null), false);
  assert.equal(isCorrectChoice(undefined, undefined), false);
});
