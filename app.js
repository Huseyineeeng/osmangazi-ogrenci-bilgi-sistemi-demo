const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const breadcrumbTitle = document.getElementById("breadcrumbTitle");
const sidebar = document.getElementById("sidebar");

const viewTitles = {
  overview: "Genel Bakış",
  profile: "Özlük Bilgilerim",
  academic: "Akademik Bilgiler",
  advisor: "Danışmanım",
  schedule: "Ders Programım",
  announcements: "Duyurular",
};

function showView(viewName) {
  if (!viewTitles[viewName]) return;

  views.forEach((view) => {
    view.classList.toggle("active", view.id === `view-${viewName}`);
  });
  navItems.forEach((item) => {
    const active = item.dataset.view === viewName;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  breadcrumbTitle.textContent = viewTitles[viewName];
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => showView(item.dataset.view));
});

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.go));
});

document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});
