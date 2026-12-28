document.addEventListener("DOMContentLoaded", () => {
  const loadingEl = document.getElementById("loading-state");
  const errorEl = document.getElementById("error-state");
  const containerSelector = "#paypal-container-PB3YR9C5ZJR7S";

  if (typeof paypal === "undefined" || !paypal.HostedButtons) {
    loadingEl.classList.add("hidden");
    errorEl.classList.remove("hidden");
    return;
  }

  try {
    paypal
      .HostedButtons({
        hostedButtonId: "PB3YR9C5ZJR7S",
      })
      .render(containerSelector)
      .then(() => {
        loadingEl.classList.add("hidden");
      })
      .catch(() => {
        loadingEl.classList.add("hidden");
        errorEl.classList.remove("hidden");
      });
  } catch (err) {
    loadingEl.classList.add("hidden");
    errorEl.classList.remove("hidden");
  }
});
