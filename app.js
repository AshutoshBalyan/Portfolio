(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const PANEL_ORDER = ["info", "skills", "certificates"];
  let activePanel = "info";
  let isStackedMode = false;
  let isTransitioning = false;
  let activeSkillCategory = "All";
  let activeCertCategory = "All";

  const el = {
    stage: document.getElementById("panels-stage"),
    glider: document.querySelector(".tab-glider"),
    tabs: Array.from(document.querySelectorAll(".tab-btn")),
    panels: {
      info: document.getElementById("panel-info"),
      skills: document.getElementById("panel-skills"),
      certificates: document.getElementById("panel-certificates")
    },
    prevBtn: document.getElementById("prev-panel-btn"),
    nextBtn: document.getElementById("next-panel-btn"),
    footer: document.getElementById("panel-footer"),
    viewModeToggle: document.getElementById("view-mode-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    skillFilters: document.getElementById("skill-filters"),
    skillsGrid: document.getElementById("skills-grid"),
    certFilters: document.getElementById("cert-filters"),
    certsGrid: document.getElementById("certificates-grid"),
    modal: document.getElementById("cert-modal"),
    modalClose: document.getElementById("modal-close-btn"),
    modalPreview: document.getElementById("modal-preview"),
    modalCategory: document.getElementById("modal-cert-category"),
    modalDate: document.getElementById("modal-cert-date"),
    modalTitle: document.getElementById("modal-cert-title"),
    modalIssuer: document.getElementById("modal-cert-issuer"),
    modalSummary: document.getElementById("modal-cert-summary"),
    modalCredId: document.getElementById("modal-cert-id"),
    modalVerifyLink: document.getElementById("modal-verify-link")
  };

  /* ------------------------------------------------------------------------
     Social Icon SVG Factory
     ------------------------------------------------------------------------ */
  function createIconSvg(type) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const paths = {
      github: [
        "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        "M9 18c-4.51 2-5-2-7-2"
      ],
      linkedin: [
        "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        "M2 9h4v12H2z",
        "M4 4a2 2 0 1 0 0 .01"
      ],
      mail: [
        "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
        "m22 6-10 7L2 6"
      ],
      file: [
        "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
        "M14 2v6h6",
        "M16 13H8M16 17H8M10 9H8"
      ],
      award: [
        "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",
        "M8.21 13.89 7 23l5-3 5 3-1.21-9.12"
      ]
    };

    (paths[type] || paths.file).forEach((d) => {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  /* ------------------------------------------------------------------------
     Render Panel 1: Basic Info
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const { profile, skills, certificates } = DATA;
    document.getElementById("nav-initials").textContent = profile.initials;
    document.getElementById("nav-name").textContent = profile.name;
    document.getElementById("nav-role").textContent = profile.role;

    document.getElementById("profile-initials").textContent = profile.initials;
    document.getElementById("profile-name").textContent = profile.name;
    document.getElementById("profile-role").textContent = profile.role;
    document.getElementById("profile-location").textContent = profile.location;
    document.getElementById("availability-text").textContent = profile.availability;
    document.getElementById("profile-tagline").textContent = profile.tagline;

    const bioContainer = document.getElementById("profile-bio");
    bioContainer.replaceChildren();
    profile.bio.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      bioContainer.appendChild(p);
    });

    const socialsContainer = document.getElementById("profile-socials");
    socialsContainer.replaceChildren();
    profile.socials.forEach((social) => {
      const a = document.createElement("a");
      a.className = "glass-chip social-link-btn";
      a.href = social.url;
      if (social.url.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.appendChild(createIconSvg(social.icon));
      const span = document.createElement("span");
      span.textContent = social.label;
      a.appendChild(span);
      socialsContainer.appendChild(a);
    });

    const totalSkills = skills.reduce((sum, group) => sum + group.items.length, 0);
    const snapshotItems = [
      { value: String(totalSkills), label: "Skills" },
      { value: String(certificates.length), label: "Certificates" },
      { value: String(skills.length), label: "Domains" }
    ];

    const snapshotContainer = document.getElementById("profile-snapshot");
    snapshotContainer.replaceChildren();
    snapshotItems.forEach((item) => {
      const tile = document.createElement("div");
      tile.className = "snapshot-tile";
      const val = document.createElement("span");
      val.className = "snapshot-value";
      val.textContent = item.value;
      const lbl = document.createElement("span");
      lbl.className = "snapshot-label";
      lbl.textContent = item.label;
      tile.append(val, lbl);
      snapshotContainer.appendChild(tile);
    });

    const highlightsContainer = document.getElementById("profile-highlights");
    highlightsContainer.replaceChildren();
    profile.highlights.forEach((item) => {
      const row = document.createElement("div");
      row.className = "details-row";
      const dt = document.createElement("dt");
      dt.textContent = item.label;
      const dd = document.createElement("dd");
      dd.textContent = item.value;
      row.append(dt, dd);
      highlightsContainer.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     Render Panel 2: Skills
     ------------------------------------------------------------------------ */
  function renderSkillFilters() {
    const categories = ["All", ...DATA.skills.map((group) => group.category)];
    el.skillFilters.replaceChildren();
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${cat === activeSkillCategory ? " is-active" : ""}`;
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeSkillCategory = cat;
        renderSkillFilters();
        renderSkillsGrid();
      });
      el.skillFilters.appendChild(btn);
    });
  }

  function renderSkillsGrid() {
    const filtered = activeSkillCategory === "All"
      ? DATA.skills
      : DATA.skills.filter((group) => group.category === activeSkillCategory);

    el.skillsGrid.replaceChildren();
    filtered.forEach((group, idx) => {
      const card = document.createElement("article");
      card.className = "glass-card interactive-glow skill-category-card";
      card.style.animationDelay = `${idx * 65}ms`;

      const header = document.createElement("div");
      header.className = "skill-cat-header";
      const title = document.createElement("h3");
      title.className = "skill-cat-title";
      title.textContent = group.category;
      const desc = document.createElement("p");
      desc.className = "skill-cat-desc";
      desc.textContent = group.description;
      header.append(title, desc);

      const list = document.createElement("div");
      list.className = "skill-items-list";
      group.items.forEach((skill) => {
        const item = document.createElement("div");
        item.className = "skill-item";

        const meta = document.createElement("div");
        meta.className = "skill-meta";
        const name = document.createElement("span");
        name.className = "skill-name";
        name.textContent = skill.name;
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = `${skill.tag} · ${skill.level}%`;
        meta.append(name, tag);

        const track = document.createElement("div");
        track.className = "skill-track";
        const fill = document.createElement("div");
        fill.className = "skill-fill";
        fill.dataset.level = String(skill.level);
        track.appendChild(fill);

        item.append(meta, track);
        list.appendChild(item);
      });

      card.append(header, list);
      el.skillsGrid.appendChild(card);
    });

    animateSkillBars();
  }

  function animateSkillBars() {
    requestAnimationFrame(() => {
      el.skillsGrid.querySelectorAll(".skill-fill").forEach((bar) => {
        bar.style.width = `${bar.dataset.level || 0}%`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Render Panel 3: Certificates & Preview Modal
     ------------------------------------------------------------------------ */
  function renderCertFilters() {
    const uniqueCats = Array.from(new Set(DATA.certificates.map((c) => c.category)));
    const categories = ["All", ...uniqueCats];
    el.certFilters.replaceChildren();
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${cat === activeCertCategory ? " is-active" : ""}`;
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCertCategory = cat;
        renderCertFilters();
        renderCertificatesGrid();
      });
      el.certFilters.appendChild(btn);
    });
  }

  function renderCertificatesGrid() {
    const filtered = activeCertCategory === "All"
      ? DATA.certificates
      : DATA.certificates.filter((cert) => cert.category === activeCertCategory);

    el.certsGrid.replaceChildren();
    filtered.forEach((cert, idx) => {
      const card = document.createElement("article");
      card.className = "glass-card interactive-glow cert-card";
      card.style.animationDelay = `${idx * 65}ms`;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Inspect certificate: ${cert.title}`);

      const visual = document.createElement("div");
      visual.className = "cert-visual";
      visual.dataset.accent = cert.accent || "cyan";

      if (cert.image) {
        const img = document.createElement("img");
        img.src = cert.image;
        img.alt = `${cert.title} certificate`;
        visual.appendChild(img);
      }

      const topRow = document.createElement("div");
      topRow.className = "cert-visual-top";
      const seal = document.createElement("span");
      seal.className = "cert-seal";
      seal.appendChild(createIconSvg("award"));
      const catBadge = document.createElement("span");
      catBadge.className = "cert-category-badge";
      catBadge.textContent = cert.category;
      topRow.append(seal, catBadge);

      const bottomLabel = document.createElement("span");
      bottomLabel.className = "cert-visual-label";
      bottomLabel.textContent = cert.credentialId;

      visual.append(topRow, bottomLabel);

      const content = document.createElement("div");
      content.className = "cert-content";
      const title = document.createElement("h3");
      title.className = "cert-title";
      title.textContent = cert.title;
      const issuer = document.createElement("p");
      issuer.className = "cert-issuer";
      issuer.textContent = cert.issuer;
      const summary = document.createElement("p");
      summary.className = "cert-summary";
      summary.textContent = cert.summary;
      content.append(title, issuer, summary);

      const footer = document.createElement("div");
      footer.className = "cert-card-footer";
      const dateSpan = document.createElement("span");
      dateSpan.textContent = cert.date;
      const inspectSpan = document.createElement("span");
      inspectSpan.className = "cert-inspect-hint";
      inspectSpan.textContent = "Preview →";
      footer.append(dateSpan, inspectSpan);

      card.append(visual, content, footer);

      const openHandler = () => openCertModal(cert);
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openHandler();
        }
      });

      el.certsGrid.appendChild(card);
    });
  }

  function openCertModal(cert) {
    el.modalPreview.replaceChildren();
    if (cert.image) {
      const img = document.createElement("img");
      img.src = cert.image;
      img.alt = `${cert.title} certificate preview`;
      el.modalPreview.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "modal-preview-placeholder";
      const iconWrap = document.createElement("span");
      iconWrap.className = "cert-seal";
      iconWrap.appendChild(createIconSvg("award"));
      const label = document.createElement("strong");
      label.textContent = cert.issuer;
      const sub = document.createElement("span");
      sub.style.fontSize = "0.82rem";
      sub.style.color = "var(--text-muted)";
      sub.textContent = "Verified Credential Record";
      placeholder.append(iconWrap, label, sub);
      el.modalPreview.appendChild(placeholder);
    }

    el.modalCategory.textContent = cert.category;
    el.modalDate.textContent = cert.date;
    el.modalTitle.textContent = cert.title;
    el.modalIssuer.textContent = cert.issuer;
    el.modalSummary.textContent = cert.summary;
    el.modalCredId.textContent = cert.credentialId;
    el.modalVerifyLink.href = cert.verifyUrl || "#";

    el.modal.hidden = false;
    el.modalClose.focus();
  }

  function closeCertModal() {
    el.modal.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Tab Glider & Separate Panel Transitions
     ------------------------------------------------------------------------ */
  function updateGlider() {
    const activeTab = el.tabs.find((tab) => tab.dataset.panel === activePanel);
    if (!activeTab || !el.glider) return;
    el.glider.style.width = `${activeTab.offsetWidth}px`;
    el.glider.style.transform = `translateX(${activeTab.offsetLeft - 5}px)`;
  }

  function updateFooterControls() {
    const idx = PANEL_ORDER.indexOf(activePanel);
    el.prevBtn.disabled = idx <= 0;
    el.nextBtn.disabled = idx >= PANEL_ORDER.length - 1;
    el.footer.classList.toggle("is-hidden", isStackedMode);
  }

  function clearAnimationClasses(panelEl) {
    panelEl.classList.remove(
      "enter-from-right",
      "enter-from-left",
      "leave-to-left",
      "leave-to-right"
    );
  }

  function switchPanel(targetPanel, { updateHash = true } = {}) {
    if (!PANEL_ORDER.includes(targetPanel)) return;

    if (isStackedMode) {
      activePanel = targetPanel;
      el.tabs.forEach((tab) => {
        const isTarget = tab.dataset.panel === targetPanel;
        tab.classList.toggle("is-active", isTarget);
        tab.setAttribute("aria-selected", String(isTarget));
      });
      updateGlider();
      el.panels[targetPanel].scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (targetPanel === activePanel || isTransitioning) return;

    const currentIdx = PANEL_ORDER.indexOf(activePanel);
    const nextIdx = PANEL_ORDER.indexOf(targetPanel);
    const movingForward = nextIdx > currentIdx;

    const leavingPanel = el.panels[activePanel];
    const enteringPanel = el.panels[targetPanel];

    isTransitioning = true;
    activePanel = targetPanel;

    if (updateHash) {
      history.replaceState(null, "", `#${targetPanel}`);
    }

    el.tabs.forEach((tab) => {
      const isTarget = tab.dataset.panel === targetPanel;
      tab.classList.toggle("is-active", isTarget);
      tab.setAttribute("aria-selected", String(isTarget));
    });
    updateGlider();
    updateFooterControls();

    clearAnimationClasses(leavingPanel);
    clearAnimationClasses(enteringPanel);
    leavingPanel.classList.add(movingForward ? "leave-to-left" : "leave-to-right");

    const finishTransition = () => {
      leavingPanel.hidden = true;
      leavingPanel.classList.remove("is-active");
      clearAnimationClasses(leavingPanel);

      enteringPanel.hidden = false;
      enteringPanel.classList.add("is-active", movingForward ? "enter-from-right" : "enter-from-left");

      if (targetPanel === "skills") {
        animateSkillBars();
      }

      setTimeout(() => {
        clearAnimationClasses(enteringPanel);
        isTransitioning = false;
      }, 480);
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(finishTransition, reducedMotion ? 0 : 210);
  }

  function toggleStackedView() {
    isStackedMode = !isStackedMode;
    el.viewModeToggle.setAttribute("aria-pressed", String(isStackedMode));
    el.stage.classList.toggle("is-stacked", isStackedMode);

    if (isStackedMode) {
      PANEL_ORDER.forEach((key) => {
        el.panels[key].hidden = false;
        clearAnimationClasses(el.panels[key]);
      });
      animateSkillBars();
    } else {
      PANEL_ORDER.forEach((key) => {
        const isCurrent = key === activePanel;
        el.panels[key].hidden = !isCurrent;
        el.panels[key].classList.toggle("is-active", isCurrent);
      });
    }

    updateFooterControls();
  }

  /* ------------------------------------------------------------------------
     Theme & Interactive Mouse Spotlight
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }

    el.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  function bindInteractiveSpotlight() {
    document.addEventListener("pointermove", (event) => {
      const card = event.target.closest(".interactive-glow");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  }

  /* ------------------------------------------------------------------------
     Event Listeners & Initialization
     ------------------------------------------------------------------------ */
  function bindNavigation() {
    el.tabs.forEach((tab) => {
      tab.addEventListener("click", () => switchPanel(tab.dataset.panel));
    });

    el.prevBtn.addEventListener("click", () => {
      const idx = PANEL_ORDER.indexOf(activePanel);
      if (idx > 0) switchPanel(PANEL_ORDER[idx - 1]);
    });

    el.nextBtn.addEventListener("click", () => {
      const idx = PANEL_ORDER.indexOf(activePanel);
      if (idx < PANEL_ORDER.length - 1) switchPanel(PANEL_ORDER[idx + 1]);
    });

    el.viewModeToggle.addEventListener("click", toggleStackedView);

    el.modalClose.addEventListener("click", closeCertModal);
    el.modal.addEventListener("click", (event) => {
      if (event.target === el.modal) closeCertModal();
    });

    document.addEventListener("keydown", (event) => {
      if (!el.modal.hidden && event.key === "Escape") {
        closeCertModal();
        return;
      }

      if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") return;

      if (event.key === "1") switchPanel("info");
      if (event.key === "2") switchPanel("skills");
      if (event.key === "3") switchPanel("certificates");

      if (!isStackedMode && el.modal.hidden) {
        const idx = PANEL_ORDER.indexOf(activePanel);
        if (event.key === "ArrowRight" && idx < PANEL_ORDER.length - 1) {
          switchPanel(PANEL_ORDER[idx + 1]);
        } else if (event.key === "ArrowLeft" && idx > 0) {
          switchPanel(PANEL_ORDER[idx - 1]);
        }
      }
    });

    window.addEventListener("resize", updateGlider);
  }

  function init() {
    initTheme();
    renderProfile();
    renderSkillFilters();
    renderSkillsGrid();
    renderCertFilters();
    renderCertificatesGrid();
    bindNavigation();
    bindInteractiveSpotlight();

    const hashPanel = window.location.hash.replace("#", "");
    if (PANEL_ORDER.includes(hashPanel) && hashPanel !== "info") {
      el.panels.info.hidden = true;
      el.panels.info.classList.remove("is-active");
      el.panels[hashPanel].hidden = false;
      el.panels[hashPanel].classList.add("is-active");
      activePanel = hashPanel;
      el.tabs.forEach((tab) => {
        const isTarget = tab.dataset.panel === hashPanel;
        tab.classList.toggle("is-active", isTarget);
        tab.setAttribute("aria-selected", String(isTarget));
      });
    }

    updateGlider();
    updateFooterControls();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateGlider);
    }
    if (activePanel === "skills") {
      animateSkillBars();
    }
  }

  init();
})();
