document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightboxImage");
  const closeButton = document.querySelector("#lightboxClose");
  if (!lightbox || !lightboxImage) return;

  const close = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    lightboxImage.src = "";
  };

  document.querySelectorAll(".gallery-card").forEach(card => {
    card.addEventListener("click", () => {

        const imageElement = card.querySelector("img");
        const image = imageElement?.getAttribute("src");

        if (!image) return;

        lightboxImage.src = image;

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    });
});

  closeButton?.addEventListener("click", close);
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") close();
  });
});
