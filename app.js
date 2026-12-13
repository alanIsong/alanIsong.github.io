document.addEventListener("DOMContentLoaded", () => {
  const gradesTableBody = document.getElementById("gradesTableBody");
  const gradesChartContainer = document.getElementById("gradesChartContainer");
  const chartTitle = document.getElementById("chartTitle");
  const chartSubtitle = document.getElementById("chartSubtitle");
  const yearFilterButtons = document.querySelectorAll(".btn-filter");

  const projectsGrid = document.getElementById("projectsGrid");
  const projectFilterButtons = document.querySelectorAll(".btn-project-filter");

  const skillsContainer = document.getElementById("skillsContainer");
  const skillSearchInput = document.getElementById("skillSearchInput");
  const clearSkillSearch = document.getElementById("clearSkillSearch");

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");

  // 1. Render Academic Transcript Table & SVG Chart
  function renderGrades(selectedYear) {
    const filtered = selectedYear === "all"
      ? PORTFOLIO_DATA.modules
      : PORTFOLIO_DATA.modules.filter(m => String(m.year) === String(selectedYear));

    gradesTableBody.innerHTML = filtered.map(mod => {
      let resultDisplay = "";
      if (mod.status === "pending") {
        resultDisplay = '<span class="badge bg-secondary-subtle text-secondary-light">Pending</span>';
      } else if (mod.mark === null) {
        resultDisplay = `<span class="text-accent fw-semibold">${mod.grade}</span>`;
      } else {
        resultDisplay = `<strong class="text-ink">${mod.mark}%</strong> <span class="text-accent small">(${mod.grade})</span>`;
      }

      return `
        <tr>
          <td class="text-secondary-light">Yr ${mod.year}</td>
          <td class="text-secondary-light font-monospace small">${mod.code}</td>
          <td>${mod.name}</td>
          <td class="text-center text-secondary-light">${mod.credits}</td>
          <td class="text-end">${resultDisplay}</td>
        </tr>
      `;
    }).join("");

    renderSvgChart(selectedYear, filtered);
  }

  function renderSvgChart(selectedYear, modulesList) {
    let bars = [];
    if (selectedYear === "all") {
      chartTitle.textContent = "Year Averages (Years 1–4)";
      chartSubtitle.textContent = "Years 1 and 2 passed · Year 3 average 55.1% · Year 4 in progress.";
      bars = PORTFOLIO_DATA.yearSummaries.map(y => ({
        label: y.label,
        value: y.avg,
        display: y.display || (y.avg > 0 ? `${y.avg}%` : "Pending")
      }));
    } else {
      chartTitle.textContent = `Year ${selectedYear} Module Marks`;
      const gradedCount = modulesList.filter(m => m.mark !== null).length;
      chartSubtitle.textContent = gradedCount > 0
        ? `Showing percentage marks for Year ${selectedYear} modules.`
        : `Year ${selectedYear} module results are currently pending.`;
      bars = modulesList.map(m => ({
        label: m.name.length > 26 ? m.name.slice(0, 24) + "..." : m.name,
        value: m.mark !== null ? m.mark : 0,
        display: m.mark !== null ? `${m.mark}%` : m.grade
      }));
    }

    const rowHeight = 38;
    const width = 460;
    const height = Math.max(170, bars.length * rowHeight + 24);
    const labelWidth = 175;
    const barMaxWidth = 210;

    const svgRows = bars.map((bar, idx) => {
      const y = 14 + idx * rowHeight;
      const barW = Math.round((bar.value / 100) * barMaxWidth);
      const fill = bar.value > 0 ? "#0071e3" : "#d2d2d7";
      return `
        <g transform="translate(0, ${y})">
          <text x="0" y="16" fill="#1d1d1f" font-size="12" font-family="-apple-system, BlinkMacSystemFont, system-ui, sans-serif">${bar.label}</text>
          <rect x="${labelWidth}" y="4" width="${barMaxWidth}" height="16" rx="8" fill="#e8e8ed"></rect>
          <rect x="${labelWidth}" y="4" width="${barW}" height="16" rx="8" fill="${fill}"></rect>
          <text x="${labelWidth + barMaxWidth + 10}" y="16" fill="#1d1d1f" font-size="12" font-weight="600" font-family="system-ui, sans-serif">${bar.display}</text>
        </g>
      `;
    }).join("");

    gradesChartContainer.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="Academic performance bar chart">
        ${svgRows}
      </svg>
    `;
  }

  yearFilterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      yearFilterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGrades(btn.dataset.year);
    });
  });

  // 2. Render Projects & Case Study Modal
  function renderProjects(category) {
    const list = category === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter(p => p.category === category);

    projectsGrid.innerHTML = list.map(project => `
      <div class="col-md-6">
        <article class="project-card p-4 h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
              <span class="small text-secondary-light">${project.period}</span>
              <span class="badge ${project.status === "In Progress" ? "bg-warning-subtle text-warning" : "bg-accent-subtle text-accent"}">
                ${project.status}
              </span>
            </div>
            <h3 class="h5 text-ink mb-2">${project.title}</h3>
            <p class="small text-light-muted mb-3">${project.summary}</p>
          </div>
          <div>
            <div class="d-flex flex-wrap gap-1 mb-3">
              ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
            </div>
            <button type="button" class="btn btn-sm btn-outline-ink open-project-btn" data-project-id="${project.id}">
              View Case Study <i class="bi bi-arrow-up-right ms-1"></i>
            </button>
          </div>
        </article>
      </div>
    `).join("");

    document.querySelectorAll(".open-project-btn").forEach(btn => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
  }

  function openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
    if (!project) return;

    document.getElementById("projectModalMeta").textContent = `${project.period} · ${project.status}`;
    document.getElementById("projectModalLabel").textContent = project.title;
    document.getElementById("projectModalBody").innerHTML = `
      <p class="text-light-muted mb-3">${project.summary}</p>
      <div class="mb-3">
        <h6 class="text-accent small text-uppercase mb-1">Problem Context</h6>
        <p class="small text-light-muted mb-0">${project.problem}</p>
      </div>
      <div class="mb-3">
        <h6 class="text-accent small text-uppercase mb-1">Architecture &amp; Implementation</h6>
        <p class="small text-light-muted mb-0">${project.architecture}</p>
      </div>
      <div class="mb-3">
        <h6 class="text-accent small text-uppercase mb-1">Outcome</h6>
        <p class="small text-light-muted mb-0">${project.outcome}</p>
      </div>
      <div class="pt-2 border-top border-subtle d-flex flex-wrap gap-2">
        ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
      </div>
    `;

    const modalEl = document.getElementById("projectModal");
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
  }

  projectFilterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      projectFilterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.category);
    });
  });

  // 3. Render & Search Skills
  function renderSkills(query = "") {
    const q = query.trim().toLowerCase();
    const sections = PORTFOLIO_DATA.skills.map(group => {
      const matched = q
        ? group.items.filter(item => item.toLowerCase().includes(q))
        : group.items;

      if (matched.length === 0) return "";

      return `
        <div class="col-md-6">
          <div class="clean-panel p-4 h-100">
            <h3 class="h6 text-ink mb-3">
              <i class="bi ${group.icon} text-accent me-2"></i>${group.category}
            </h3>
            <div class="d-flex flex-wrap gap-2">
              ${matched.map(skill => `<span class="skill-pill">${skill}</span>`).join("")}
            </div>
          </div>
        </div>
      `;
    }).join("");

    skillsContainer.innerHTML = sections || `
      <div class="col-12">
        <p class="text-secondary-light small mb-0">No matching skills found for "${query}".</p>
      </div>
    `;
  }

  skillSearchInput.addEventListener("input", e => renderSkills(e.target.value));
  clearSkillSearch.addEventListener("click", () => {
    skillSearchInput.value = "";
    renderSkills("");
    skillSearchInput.focus();
  });

  // 4. Copy Email & Contact Form Validation
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("x00212756@mytudublin.ie");
      copyEmailBtn.innerHTML = '<i class="bi bi-check2 me-1"></i>Copied';
      setTimeout(() => {
        copyEmailBtn.innerHTML = '<i class="bi bi-clipboard me-1"></i>Copy Email';
      }, 2000);
    } catch (err) {
      copyEmailBtn.textContent = "x00212756@mytudublin.ie";
    }
  });

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      return;
    }

    const name = document.getElementById("senderName").value.trim();
    const topic = document.getElementById("inquiryTopic").value;
    contactFeedback.textContent = `Thanks, ${name}. Your message regarding "${topic}" has been prepared. You can also reach Alan directly at x00212756@mytudublin.ie.`;
    contactFeedback.classList.remove("d-none");
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });

  // Initial Renders
  renderGrades("all");
  renderProjects("all");
  renderSkills("");
});
