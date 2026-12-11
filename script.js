const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

// The CV link becomes a real download once the PDF is added to assets/.
fetch("assets/Dominic-Kariuki-CV.pdf", { method: "HEAD" })
  .then(response => {
    if (response.ok) {
      const link = document.getElementById("cv-link");
      const note = document.getElementById("cv-note");
      link.href = "assets/Dominic-Kariuki-CV.pdf";
      link.download = "Dominic-Kariuki-CV.pdf";
      note.textContent = "Download my CV in PDF format.";
    }
  })
  .catch(() => {});
