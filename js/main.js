document.addEventListener("DOMContentLoaded", () => {
  // Preloader
  const preloader = document.querySelector("#preloader");
  window.addEventListener("load", () => {
    window.setTimeout(() => preloader?.classList.add("is-hidden"), 350);
  });

  // Menú móvil
  const menuToggle = document.querySelector("#menuToggle");
  const mainNav = document.querySelector("#mainNav");
  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Aparición progresiva al hacer scroll
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("is-visible"));
  }

  // Música: el navegador requiere una acción del usuario.
  const audio = document.querySelector("#backgroundMusic");
  const musicButton = document.querySelector("#musicToggle");
  const musicLabel = musicButton?.querySelector(".music-label");
  musicButton?.addEventListener("click", async () => {
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        musicLabel.textContent = "PAUSAR";
        musicButton.setAttribute("aria-label", "Pausar música");
      } catch (error) {
        musicLabel.textContent = "AÑADE MP3";
      }
    } else {
      audio.pause();
      musicLabel.textContent = "MÚSICA";
      musicButton.setAttribute("aria-label", "Reproducir música");
    }
  });
});
