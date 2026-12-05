const feedback = document.querySelector("#feedback");
const feedbackStatus = document.querySelector("#feedback-status");

feedback.addEventListener("submit", (event) => {
  event.preventDefault();
  feedbackStatus.textContent = "Demo complete. Your feedback was not sent or saved.";
});

feedback.querySelector('button[type="submit"]').disabled = false;
