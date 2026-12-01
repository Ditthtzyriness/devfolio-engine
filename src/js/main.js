(async function () {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  document.title = `${cfg.name} — ${cfg.role}`;
  document.getElementById("brandHandle").textContent = cfg.handle;
  document.getElementById("heroStatus").textContent = cfg.availability;
  document.getElementById("heroName").textContent = cfg.name;
  document.getElementById("heroRole").textContent = cfg.role;
  document.getElementById("heroBio").textContent = cfg.bio;
  document.getElementById("footerCopy").textContent = `© ${new Date().getFullYear()} ${cfg.name} • Powered by DevFolio Engine (Open Source)`;

  const socialWrap = document.getElementById("heroSocials");
  Object.entries(cfg.socials).forEach(([key, url], idx) => {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = idx === 0 ? "btn primary" : "btn";
    a.textContent = key.charAt(0).toUpperCase() + key.slice(1);
    socialWrap.appendChild(a);
  });

  // Render Skills
  const skillsGrid = document.getElementById("skillsGrid");
  skillsGrid.innerHTML = cfg.skills
    .map(
      (group) => `
      <div class="card">
        <h3>${group.category}</h3>
        <div class="tag-list">
          ${group.items.map((item) => `<span class="tag">${item}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");

  // Render Projects + Tag Filter
  const allTags = ["All", ...new Set(cfg.projects.flatMap((p) => p.tags))];
  const filterBar = document.getElementById("filterBar");
  const projectsGrid = document.getElementById("projectsGrid");

  function renderProjects(selectedTag) {
    const filtered =
      selectedTag === "All"
        ? cfg.projects
        : cfg.projects.filter((p) => p.tags.includes(selectedTag));

    projectsGrid.innerHTML = filtered
      .map(
        (p) => `
        <article class="card">
          <div>
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <div class="tag-list">
              ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
          </div>
          <div class="card-links">
            <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">Source Code →</a>
            ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
          </div>
        </article>`
      )
      .join("");
  }

  filterBar.innerHTML = allTags
    .map(
      (tag, idx) =>
        `<button class="filter-btn ${idx === 0 ? "active" : ""}" data-tag="${tag}">${tag}</button>`
    )
    .join("");

  filterBar.addEventListener("click", (e) => {
    if (!e.target.matches(".filter-btn")) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    renderProjects(e.target.dataset.tag);
  });

  renderProjects("All");

  // Live GitHub Sync
  const liveGrid = document.getElementById("githubLiveGrid");
  const liveRepos = await window.GitHubSync.fetchPublicRepos(cfg.githubUsername);
  if (liveRepos.length > 0) {
    liveGrid.innerHTML = liveRepos
      .map(
        (r) => `
        <article class="card">
          <div>
            <h3>${r.name}</h3>
            <p>${r.description}</p>
          </div>
          <div class="card-links">
            <span class="tag">${r.language}</span>
            <span class="tag">★ ${r.stars}</span>
            <a href="${r.url}" target="_blank" rel="noopener noreferrer">View Repo →</a>
          </div>
        </article>`
      )
      .join("");
  } else {
    liveGrid.innerHTML = `<p class="section-sub">Unable to load live repositories right now.</p>`;
  }

  // Theme Toggle
  const themeBtn = document.getElementById("themeToggle");
  themeBtn.addEventListener("click", () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    document.documentElement.setAttribute("data-theme", isLight ? "dark" : "light");
    themeBtn.textContent = isLight ? "☀️ Light" : "🌙 Dark";
  });

  // Init Terminal
  window.DevTerminal.init(cfg);
})();
