const projectsGrid = document.getElementById("projectsGrid");
const certsGrid = document.getElementById("certsGrid");
const projectCount = document.getElementById("projectCount");
const certCount = document.getElementById("certCount");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll("#filterPills button");

// Read from localStorage first, then fall back to js/data.js
const ALL_PROJECTS = JSON.parse(localStorage.getItem("showroom_projects")) || PROJECTS;
const ALL_CERTS = JSON.parse(localStorage.getItem("showroom_certs")) || CERTIFICATES;

let activeCategory = "All";

function renderProjects(items) {
  projectsGrid.innerHTML = "";
  projectCount.textContent = `${items.length} project${items.length === 1 ? "" : "s"}`;

  if (items.length === 0) {
    projectsGrid.innerHTML = `<div class="col-12 text-muted">No matching projects found.</div>`;
    return;
  }

  items.forEach((p) => {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4";
    col.innerHTML = `
      <div class="card h-100 shadow-sm border-0 project-card">
        <div class="card-body d-flex flex-column">
          <div class="d-flex align-items-center gap-3 mb-3">
            <div class="rounded-3 bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center" style="width: 48px; height: 48px; font-size: 1.25rem;">
              <i class="fa-solid ${p.icon}"></i>
            </div>
            <div>
              <h3 class="h6 fw-bold mb-0">${p.title}</h3>
              <span class="badge bg-light text-secondary border mt-1">${p.category}</span>
            </div>
          </div>
          <p class="card-text text-muted small flex-grow-1">${p.description}</p>
          <div class="d-flex flex-wrap gap-1 mb-3">
            ${p.tech.map((t) => `<span class="badge bg-primary bg-opacity-10 text-primary">${t}</span>`).join("")}
          </div>
          <button class="btn btn-sm btn-outline-primary w-100 mt-auto" onclick="openProjectModal(${p.id})">
            View Details
          </button>
        </div>
      </div>
    `;
    projectsGrid.appendChild(col);
  });
}

function renderCertificates(items) {
  certsGrid.innerHTML = "";
  certCount.textContent = `${items.length} certificate${items.length === 1 ? "" : "s"}`;

  if (items.length === 0) {
    certsGrid.innerHTML = `<div class="col-12 text-muted">No matching certificates found.</div>`;
    return;
  }

  items.forEach((c) => {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4";
    col.innerHTML = `
      <div class="card h-100 shadow-sm border-0">
        <div class="card-body d-flex flex-column">
          <div class="d-flex align-items-start gap-3 mb-2">
            <i class="fa-solid fa-certificate text-warning fs-4 mt-1"></i>
            <div>
              <h3 class="h6 fw-bold mb-1">${c.title}</h3>
              <div class="small text-muted">${c.issuer} &middot; ${c.date}</div>
            </div>
          </div>
          <a href="${c.verifyUrl}" target="_blank" class="btn btn-sm btn-link px-0 mt-auto text-decoration-none">
            Verify Credential <i class="fa-solid fa-arrow-up-right-from-square ms-1 small"></i>
          </a>
        </div>
      </div>
    `;
    certsGrid.appendChild(col);
  });
}

function applyFilters() {
  const query = searchInput.value.toLowerCase().trim();

  const filteredProjects = ALL_PROJECTS.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesQuery =
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tech.some((t) => t.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  const filteredCerts = ALL_CERTS.filter((c) => {
    return (
      c.title.toLowerCase().includes(query) ||
      c.issuer.toLowerCase().includes(query)
    );
  });

  renderProjects(filteredProjects);
  renderCertificates(filteredCerts);
}

function openProjectModal(id) {
  const p = ALL_PROJECTS.find((item) => item.id === id);
  if (!p) return;

  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalCategory").textContent = p.category;
  document.getElementById("modalDescription").textContent = p.description;
  document.getElementById("modalIcon").innerHTML = `<i class="fa-solid ${p.icon}"></i>`;
  document.getElementById("modalTech").innerHTML = p.tech
    .map((t) => `<span class="badge bg-primary bg-opacity-10 text-primary">${t}</span>`)
    .join("");
  document.getElementById("modalRepoLink").href = p.repoUrl;
  document.getElementById("modalDemoLink").href = p.demoUrl;

  const modal = new bootstrap.Modal(document.getElementById("projectModal"));
  modal.show();
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("btn-primary", "active");
      b.classList.add("btn-outline-secondary");
    });
    btn.classList.remove("btn-outline-secondary");
    btn.classList.add("btn-primary", "active");
    activeCategory = btn.dataset.category;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

// Initial render
applyFilters();
