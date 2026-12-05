
/* =====================================================
   THE CINEMA ARCHIVE — HOMEPAGE V2.0
   JavaScript
   ===================================================== */


/* MOBILE NAVIGATION */

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});


/* SEARCH — filters the sample article list on this homepage */

const searchButton = document.getElementById("searchButton");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

searchButton.addEventListener("click", () => {
  const isActive = searchPanel.classList.toggle("active");

  if (isActive) {
    searchInput.focus();
  } else {
    searchInput.value = "";
    searchResults.textContent = "";

    document.querySelectorAll("[data-search]").forEach(item => {
      item.style.display = "";
    });
  }
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLocaleLowerCase("vi").trim();
  const articles = [...document.querySelectorAll("[data-search]")];

  articles.forEach(article => {
    const text = article.dataset.search.toLocaleLowerCase("vi");

    article.style.display = !query || text.includes(query) ? "" : "none";
  });

  const count = articles.filter(
    article => article.style.display !== "none"
  ).length;

  searchResults.textContent = query
    ? `${count} kết quả trong danh sách bài viết mẫu`
    : "";
});
