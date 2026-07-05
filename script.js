const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const licenseSearch = document.querySelector("#licenseSearch");
const filterButtons = document.querySelectorAll(".filter-button");
const rows = document.querySelectorAll("#licenseTable tbody tr");
let currentFilter = "all";

function filterRows() {
  const term = licenseSearch?.value.toLowerCase() || "";
  rows.forEach(row => {
    const rowText = row.textContent.toLowerCase();
    const statusMatch = currentFilter === "all" || row.dataset.status === currentFilter;
    const searchMatch = rowText.includes(term);
    row.style.display = statusMatch && searchMatch ? "" : "none";
  });
}

licenseSearch?.addEventListener("input", filterRows);

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active-filter"));
    button.classList.add("active-filter");
    currentFilter = button.dataset.filter;
    filterRows();
  });
});

const runSearch = document.querySelector("#runSearch");
const searchResult = document.querySelector("#searchResult");

runSearch?.addEventListener("click", () => {
  const range = document.querySelector("#frequencyRange").value || "selected range";
  const region = document.querySelector("#regionSelect").value;
  const service = document.querySelector("#serviceSelect").value;
  searchResult.textContent = `Concept result: showing available spectrum for ${range}, ${region}, ${service}. No live database is connected in this prototype.`;
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active-tab"));
    document.querySelectorAll(".tab-panel").forEach(panel => panel.classList.add("hidden"));
    tab.classList.add("active-tab");
    document.querySelector(`#${tab.dataset.tab}`).classList.remove("hidden");
  });
});




// USA map page hotspot information
const mapInfoTitle = document.querySelector("#mapInfoTitle");
const mapInfoText = document.querySelector("#mapInfoText");

document.querySelectorAll(".map-hotspot").forEach(hotspot => {
  const updateMapInfo = () => {
    if (!mapInfoTitle || !mapInfoText) return;
    mapInfoTitle.textContent = hotspot.dataset.title || "Coordination Area";
    mapInfoText.textContent = hotspot.dataset.text || "This marker represents a sample RF coordination area in the SCOPE prototype.";
  };

  hotspot.addEventListener("mouseenter", updateMapInfo);
  hotspot.addEventListener("focus", updateMapInfo);
  hotspot.addEventListener("click", updateMapInfo);
});
