async function loadContent() {
  const res = await fetch("data/content.json", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load content.json");
  return res.json();
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((el) => (el.textContent = value));
}

function setHref(selector, value) {
  document.querySelectorAll(selector).forEach((el) => {
    if (!value) return;
    el.setAttribute("href", value);
  });
}

function ensureExternal(a) {
  a.target = "_blank";
  a.rel = "noreferrer";
}

function renderLinks(listEl, links) {
  listEl.innerHTML = "";
  links
    .filter((l) => l && l.label && l.url)
    .forEach((l) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = l.url;
      a.textContent = l.label;
      ensureExternal(a);
      li.appendChild(a);
      listEl.appendChild(li);
    });
}

function renderSkills(container, skills) {
  container.innerHTML = "";
  (skills || []).forEach((s) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = s;
    container.appendChild(span);
  });
}

function renderHighlights(listEl, highlights) {
  listEl.innerHTML = "";
  (highlights || []).forEach((h) => {
    const li = document.createElement("li");
    li.textContent = h;
    listEl.appendChild(li);
  });
}

function renderProjects(grid, projects) {
  grid.innerHTML = "";
  (projects || []).forEach((p) => {
    const article = document.createElement("article");
    article.className = "card project";

    const h3 = document.createElement("h3");
    h3.textContent = p.name || "Project";

    const desc = document.createElement("p");
    desc.textContent = p.description || "";

    const meta = document.createElement("div");
    meta.className = "meta";
    (p.tags || []).forEach((t) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = t;
      meta.appendChild(tag);
    });

    const actions = document.createElement("div");
    actions.className = "actions";

    if (p.links?.demo) {
      const a = document.createElement("a");
      a.href = p.links.demo;
      a.textContent = "Live demo";
      ensureExternal(a);
      actions.appendChild(a);
    }
    if (p.links?.repo) {
      const a = document.createElement("a");
      a.href = p.links.repo;
      a.textContent = "Source";
      ensureExternal(a);
      actions.appendChild(a);
    }

    article.appendChild(h3);
    article.appendChild(desc);
    if ((p.tags || []).length) article.appendChild(meta);
    if (actions.childElementCount) article.appendChild(actions);

    grid.appendChild(article);
  });
}

function renderExperience(container, experience) {
  container.innerHTML = "";
  (experience || []).forEach((r) => {
    const article = document.createElement("article");
    article.className = "card role";

    const top = document.createElement("div");
    top.className = "topline";

    const left = document.createElement("div");
    const where = document.createElement("div");
    where.className = "where";
    where.textContent = r.company || r.org || "Company";

    const title = document.createElement("div");
    title.className = "title";
    title.textContent = r.title || "Role";

    left.appendChild(where);
    left.appendChild(title);

    const dates = document.createElement("div");
    dates.className = "dates";
    dates.textContent = [r.start, r.end].filter(Boolean).join(" — ");

    top.appendChild(left);
    top.appendChild(dates);

    const ul = document.createElement("ul");
    (r.bullets || []).forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });

    article.appendChild(top);
    if (ul.childElementCount) article.appendChild(ul);

    container.appendChild(article);
  });
}

function setupNavToggle() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });

  // Close on nav click (mobile)
  nav.addEventListener("click", (e) => {
    if (e.target && e.target.tagName === "A") {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

function getSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function setTheme(theme) {
  const root = document.documentElement;
  if (theme === "light" || theme === "dark") {
    root.setAttribute("data-theme", theme);
  } else {
    root.removeAttribute("data-theme");
  }
  try {
    if (theme) localStorage.setItem("theme", theme);
  } catch {}
}

function setupThemeToggle() {
  const btn = document.querySelector(".theme-toggle");
  if (!btn) return;

  const saved = getSavedTheme();
  if (saved) setTheme(saved);

  const current = document.documentElement.getAttribute("data-theme") || "dark";
  btn.setAttribute("aria-pressed", current === "light" ? "true" : "false");

  btn.addEventListener("click", () => {
    const now = document.documentElement.getAttribute("data-theme") || "dark";
    const next = now === "dark" ? "light" : "dark";
    setTheme(next);
    btn.setAttribute("aria-pressed", next === "light" ? "true" : "false");
  });
}

function bindContent(data) {
  // Basic text binds
  setText('[data-bind="name"]', data.name || "Your Name");
  setText('[data-bind="role"]', data.role || "Software Developer");
  setText('[data-bind="tagline"]', data.tagline || "I build things for the web.");
  setText('[data-bind="aboutShort"]', data.aboutShort || "");
  setText('[data-bind="aboutLong"]', data.aboutLong || "");
  setText('[data-bind="contactBlurb"]', data.contactBlurb || "Want to collaborate?");

  // Links
  setHref('[data-bind-href="resumeUrl"]', data.resumeUrl || "");
  setHref('[data-bind-href="calendarUrl"]', data.calendarUrl || "");
  setHref('[data-bind-href="emailLink"]', data.email ? `mailto:${data.email}` : "");

  const heroLinks = document.getElementById("hero-links");
  const contactLinks = document.getElementById("contact-links");
  if (heroLinks) renderLinks(heroLinks, data.links || []);
  if (contactLinks) renderLinks(contactLinks, data.links || []);

  // Highlights + Skills
  const hl = document.getElementById("highlights-list");
  if (hl) renderHighlights(hl, data.highlights || []);

  const skills = document.getElementById("skills-tags");
  if (skills) renderSkills(skills, data.skills || []);

  // Projects + Experience
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) renderProjects(projectsGrid, data.projects || []);

  const exp = document.getElementById("experience-stack");
  if (exp) renderExperience(exp, data.experience || []);

  // Title
  document.title = `${data.name || "Portfolio"} — Portfolio`;
}

function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
}

(async function init() {
  setYear();
  setupNavToggle();
  setupThemeToggle();

  try {
    const data = await loadContent();
    bindContent(data);
  } catch (err) {
    console.error(err);
  }
})();