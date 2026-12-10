document.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-quiz-form]");
  if (!form) {
    return;
  }

  event.preventDefault();

  const selected = new FormData(form).get("answer");
  const correct = window.DatabaseQuiz.isCorrectChoice(
    selected,
    form.dataset.expected
  );
  const feedback = form.querySelector("[data-quiz-feedback]");

  feedback.textContent = correct
    ? form.dataset.correctMessage
    : form.dataset.tryMessage;
  feedback.classList.toggle("quiz-feedback-correct", correct);
  feedback.classList.toggle("quiz-feedback-try", !correct);
});

document.addEventListener("click", async (event) => {
  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) {
    const source = document.querySelector(copyButton.dataset.copy);
    const status = document.querySelector(copyButton.dataset.status);

    try {
      await navigator.clipboard.writeText(source.textContent);
      status.textContent = "Đã sao chép câu lệnh.";
    } catch {
      status.textContent = "Không thể sao chép tự động. Hãy chọn và sao chép đoạn SQL.";
    }

    return;
  }

  const clearButton = event.target.closest("[data-clear]");
  if (clearButton) {
    const scratchpad = document.querySelector(clearButton.dataset.clear);
    scratchpad.value = "";
    scratchpad.focus();
  }
});
