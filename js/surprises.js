document.addEventListener("DOMContentLoaded", () => {
  const output = document.querySelector("#surpriseOutput");
  const cards = document.querySelectorAll(".surprise-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(item => item.classList.remove("is-active"));
      card.classList.add("is-active");
      if (output) {
        output.classList.remove("message-in");
        output.textContent = card.dataset.message || "Agrega tu mensaje en el atributo data-message.";
        void output.offsetWidth;
        output.classList.add("message-in");
      }
    });
  });
});
