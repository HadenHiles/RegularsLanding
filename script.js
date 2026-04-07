const updateTopbarState = () => {
  document.body.classList.toggle("menu-scrolled", window.scrollY > 12);
};

const leadForm = document.querySelector(".lead-form");
const talkButton = document.querySelector("[data-talk-button='true']");

if (leadForm) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const feedback = leadForm.querySelector(".form-feedback");
    if (feedback) {
      feedback.textContent = "Got it. Hook this to your calendar or CRM when you're ready.";
    }
  });
}

if (leadForm && talkButton) {
  talkButton.addEventListener("click", () => {
    const feedback = leadForm.querySelector(".form-feedback");
    if (feedback) {
      feedback.textContent = "Ready to go. Link this button to your booking page or contact flow.";
    }
  });
}

updateTopbarState();
window.addEventListener("scroll", updateTopbarState, { passive: true });
