/**
 * Vocat365 Paginated Job Board (20 per page x 5 pages = 100 preloaded jobs + employer ads)
 */
(function initVocatJobs() {
  const cfg = window.VOCAT_CONFIG;
  let currentPage = 1;

  function getCustomJobs() {
    try {
      return JSON.parse(localStorage.getItem(cfg.storageKeys.customJobs) || "[]");
    } catch {
      return [];
    }
  }

  function getAllJobs() {
    return [...getCustomJobs(), ...window.VOCAT_PRELOADED_JOBS];
  }

  function getFilteredJobs() {
    const query = (document.getElementById("jobSearchInput")?.value || "").toLowerCase().trim();
    const loc = document.getElementById("jobLocationFilter")?.value || "all";
    const type = document.getElementById("jobTypeFilter")?.value || "all";
    const source = document.getElementById("jobSourceFilter")?.value || "all";

    return getAllJobs().filter((job) => {
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.skills.some((s) => s.toLowerCase().includes(query));

      const matchesLoc = loc === "all" || job.location.toLowerCase().includes(loc.toLowerCase());
      const matchesType = type === "all" || job.type === type;
      const matchesSource = source === "all" || job.source === source;

      return matchesQuery && matchesLoc && matchesType && matchesSource;
    });
  }

  function renderPagination(totalItems, totalPages) {
    const pagEl = document.getElementById("jobPagination");
    if (!pagEl) return;

    if (totalPages <= 1) {
      pagEl.innerHTML = "";
      return;
    }

    let html = `<button class="page-btn" ${currentPage === 1 ? "disabled" : ""} data-page="${currentPage - 1}">&larr; Prev</button>`;

    for (let p = 1; p <= totalPages; p++) {
      html += `<button class="page-btn ${p === currentPage ? "active" : ""}" data-page="${p}">Page ${p}</button>`;
    }

    html += `<button class="page-btn" ${currentPage === totalPages ? "disabled" : ""} data-page="${currentPage + 1}">Next &rarr;</button>`;
    pagEl.innerHTML = html;

    pagEl.querySelectorAll(".page-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.page);
        if (target >= 1 && target <= totalPages) {
          currentPage = target;
          renderJobBoard();
          document.getElementById("jobBoardAnchor")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  window.renderJobBoard = function renderJobBoard(resetPage = false) {
    if (resetPage) currentPage = 1;

    const container = document.getElementById("jobListContainer");
    const countBadge = document.getElementById("jobCountBadge");
    if (!container) return;

    const filtered = getFilteredJobs();
    const perPage = cfg.jobsPerPage; // 20
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const startIdx = (currentPage - 1) * perPage;
    const pageSlice = filtered.slice(startIdx, startIdx + perPage);

    if (countBadge) {
      countBadge.textContent = `Showing ${startIdx + 1}–${startIdx + pageSlice.length} of ${filtered.length} jobs (Page ${currentPage} of ${totalPages})`;
    }

    if (pageSlice.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:32px;">
          <p style="color:var(--text-muted); margin-bottom:12px;">No jobs matched your current filters.</p>
          <button class="btn btn-outline btn-sm" onclick="resetJobFilters()">Clear All Filters</button>
        </div>
      `;
      renderPagination(0, 0);
      return;
    }

    container.innerHTML = pageSlice
      .map(
        (job) => `
        <article class="job-card">
          <div>
            <div class="job-card-header">
              <div>
                <h3 class="job-title">${job.title}</h3>
                <div class="job-company">${job.company} &bull; ${job.location}</div>
              </div>
              <span class="job-salary">${job.salary}</span>
            </div>

            <p style="font-size:0.84rem; color:var(--text-muted); margin:10px 0 12px;">
              ${job.description}
            </p>

            <div class="job-meta-row">
              <span class="pill-badge badge-forest">${job.type}</span>
              ${job.skills.map((skill) => `<span class="skill-chip">${skill}</span>`).join("")}
            </div>
          </div>

          <div class="job-footer">
            <span>Source: <strong>${job.source}</strong></span>
            <button class="btn btn-forest btn-sm" onclick="openApplyModal('${job.title.replace(/'/g, "\\'")}', '${job.company.replace(/'/g, "\\'")}', '${job.salary.replace(/'/g, "\\'")}')">
              Quick Apply
            </button>
          </div>
        </article>
      `
      )
      .join("");

    renderPagination(filtered.length, totalPages);
  };

  window.resetJobFilters = function () {
    const s = document.getElementById("jobSearchInput");
    const l = document.getElementById("jobLocationFilter");
    const t = document.getElementById("jobTypeFilter");
    const src = document.getElementById("jobSourceFilter");
    if (s) s.value = "";
    if (l) l.value = "all";
    if (t) t.value = "all";
    if (src) src.value = "all";
    renderJobBoard(true);
  };

  window.openApplyModal = function (title, company, salary) {
    const modal = document.getElementById("quickApplyModal");
    if (!modal) return;
    document.getElementById("applyRoleLabel").textContent = `${title} at ${company} (${salary})`;
    document.getElementById("applySuccessMsg").style.display = "none";
    document.getElementById("quickApplyForm").style.display = "block";
    modal.classList.add("open");
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderJobBoard(true);
  });
})();
