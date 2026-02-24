document.addEventListener("DOMContentLoaded", () => {
  const promptText = document.getElementById("promptText");
  const copyPromptButton = document.getElementById("copyPromptButton");
  const statusBadge = document.getElementById("statusBadge");
  const progressIndicator = document.getElementById("progressIndicator");
  const feedbackArea = document.getElementById("feedbackArea");
  const itWorkedButton = document.getElementById("itWorkedButton");
  const errorButton = document.getElementById("errorButton");

  function setStatus(status) {
    statusBadge.classList.remove(
      "kn-badge--status--in-progress",
      "kn-badge--status--shipped"
    );

    if (status === "Not Started") {
      statusBadge.textContent = "Not Started";
    } else if (status === "In Progress") {
      statusBadge.textContent = "In Progress";
      statusBadge.classList.add("kn-badge--status--in-progress");
    } else if (status === "Shipped") {
      statusBadge.textContent = "Shipped";
      statusBadge.classList.add("kn-badge--status--shipped");
    }
  }

  function setFeedback(type, title, message) {
    feedbackArea.className = "kn-feedback";

    if (type === "success") {
      feedbackArea.classList.add("kn-feedback--success");
    } else if (type === "error") {
      feedbackArea.classList.add("kn-feedback--error");
    } else {
      feedbackArea.classList.add("kn-feedback--empty");
    }

    feedbackArea.innerHTML = `
      <h3 class="kn-feedback__title">${title}</h3>
      <p class="kn-feedback__body">${message}</p>
    `;
  }

  if (copyPromptButton && promptText) {
    copyPromptButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(promptText.value);
        setStatus("In Progress");
        setFeedback(
          "success",
          "Prompt copied",
          "The prompt has been copied to your clipboard. Use it to build this step without changing the layout structure."
        );
      } catch {
        setFeedback(
          "error",
          "Could not copy prompt",
          "Your browser blocked clipboard access. Please select the text manually and copy it."
        );
      }
    });
  }

  if (itWorkedButton) {
    itWorkedButton.addEventListener("click", () => {
      setStatus("Shipped");
      setFeedback(
        "success",
        "Step confirmed",
        "You indicated that this step worked as intended. Capture any proof in the footer so others can trust this state."
      );
      progressIndicator.textContent = "Step 4 / 4";
    });
  }

  if (errorButton) {
    errorButton.addEventListener("click", () => {
      setStatus("In Progress");
      setFeedback(
        "error",
        "Something is off",
        "Describe what did not match your expectation and adjust the prompt or implementation. The system is at fault, not you."
      );
      progressIndicator.textContent = "Step 2 / 4";
    });
  }

  // Initial state
  setStatus("Not Started");
})

