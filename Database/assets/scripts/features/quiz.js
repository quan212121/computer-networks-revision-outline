(function (root, factory) {
  const quiz = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = quiz;
  }

  if (root) {
    root.DatabaseQuiz = quiz;
  }
})(typeof globalThis === "undefined" ? this : globalThis, function () {
  function isCorrectChoice(selected, expected) {
    if (selected == null || expected == null) {
      return false;
    }

    if (typeof selected === "string" && selected.trim() === "") {
      return false;
    }

    if (typeof expected === "string" && expected.trim() === "") {
      return false;
    }

    return selected === expected;
  }

  return { isCorrectChoice };
});
