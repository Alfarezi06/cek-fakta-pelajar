const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const factSearch = document.getElementById("factSearch");
if (factSearch) {
  factSearch.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = document.getElementById("factQuery").value.trim();
    if (query) {
      const url = "https://search.turnbackhoax.id/?s=" + encodeURIComponent(query);
      window.open(url, "_blank", "noopener,noreferrer");
    }
  });
}
