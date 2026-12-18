(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const canvasConfig = config.canvas || {};

  const SOCIAL_ICONS = {
    github:
      '<svg class="profile-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" /></svg>',
    linkedin:
      '<svg class="profile-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" /></svg>',
    leetcode:
      '<svg class="profile-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0Zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382h-10.173Z" /></svg>'
  };

  const SKILL_ICONS = {
    frontend:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>',
    backend:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg>',
    database:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    cloud:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    architecture:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 4.5-9 4.5-9-4.5L12 2Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 17.5 9 4.5 9-4.5"/></svg>',
    ai:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><path d="M9.5 14 11 10h2l1.5 4m-4-1.2h3"/></svg>',
    tools:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    integrations:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>'
  };

  const SUB_LAYERS_ICON =
    '<svg class="skill-panel-sub-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 9 4.5-9 4.5-9-4.5L12 2Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 17.5 9 4.5 9-4.5"/></svg>';

  /**
   * Calculate completed age in years from a structured { day, month, year } birth object.
   */
  function calculateAge(birth, referenceDate = new Date()) {
    if (!birth || !birth.year || !birth.month || !birth.day) return "";
    let age = referenceDate.getFullYear() - birth.year;
    const currentMonth = referenceDate.getMonth() + 1;
    const currentDay = referenceDate.getDate();
    if (currentMonth < birth.month || (currentMonth === birth.month && currentDay < birth.day)) {
      age -= 1;
    }
    return age;
  }

  /**
   * Format structured { day, month, year } birth object as "27 March 1999".
   */
  function formatBirthDate(birth) {
    if (!birth || !birth.year || !birth.month || !birth.day) return "";
    const date = new Date(birth.year, birth.month - 1, birth.day);
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  /**
   * Format structured { district, state, country } location object.
   */
  function formatLocation(location, includeDistrict = false) {
    if (!location) return "";
    const parts = includeDistrict
      ? [location.district, location.state, location.country]
      : [location.state, location.country];
    return parts.filter(Boolean).join(", ");
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function setMultilineText(el, text) {
    if (!el || typeof text !== "string") return;
    el.textContent = "";
    const lines = text.split("\n");
    lines.forEach((line, idx) => {
      if (idx > 0) el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(line));
    });
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  }

  function renderPortfolio(cfg) {
    if (!cfg) return;

    // Meta & Header
    if (cfg.meta) {
      if (cfg.meta.title) document.title = cfg.meta.title;
      setText("brand-logo", cfg.meta.brandName);
    }

    // Hero
    if (cfg.hero) {
      setText("hero-eyebrow", cfg.hero.eyebrow);
      setMultilineText(document.getElementById("hero-title"), cfg.hero.title);
      setMultilineText(document.getElementById("hero-subtitle"), cfg.hero.subtitle);
      setText("hero-description", cfg.hero.description);

      const highlightsStrip = document.getElementById("highlights-strip");
      if (highlightsStrip && Array.isArray(cfg.hero.highlights)) {
        highlightsStrip.textContent = "";
        cfg.hero.highlights.forEach((item, idx) => {
          const card = createEl("div", "highlight-item");
          card.appendChild(createEl("span", "highlight-num", `#${String(idx + 1).padStart(2, "0")}`));
          card.appendChild(createEl("span", "highlight-value", item.value));
          card.appendChild(createEl("span", "highlight-name", item.label));
          highlightsStrip.appendChild(card);
        });
      }
    }

    // Social Profiles Strip & Contact Social Chips
    if (Array.isArray(cfg.socials)) {
      const profilesList = document.getElementById("profiles-list");
      if (profilesList) {
        profilesList.textContent = "";
        cfg.socials.forEach((social) => {
          const li = document.createElement("li");
          const a = createEl("a", "profile-link");
          a.href = social.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          if (SOCIAL_ICONS[social.id]) {
            a.innerHTML = SOCIAL_ICONS[social.id];
          }
          a.appendChild(createEl("span", "", social.label));
          li.appendChild(a);
          profilesList.appendChild(li);
        });
      }

      const contactSocials = document.getElementById("contact-socials");
      if (contactSocials) {
        contactSocials.textContent = "";
        const contactOrder = ["linkedin", "github", "leetcode"];
        const orderedSocials = [...cfg.socials].sort((a, b) => {
          const ai = contactOrder.indexOf(a.id);
          const bi = contactOrder.indexOf(b.id);
          return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
        });
        orderedSocials.forEach((social) => {
          const chip = createEl("a", "social-chip", `${social.label} \u2197`);
          chip.href = social.url;
          chip.target = "_blank";
          chip.rel = "noopener noreferrer";
          contactSocials.appendChild(chip);
        });
      }
    }

    // Personal Facts & Contact Details
    if (cfg.personal) {
      const p = cfg.personal;
      setText("fact-birthday", formatBirthDate(p.birth));
      setText("fact-age", String(calculateAge(p.birth)));
      setText("fact-phone", p.phone && p.phone.display);
      setText("fact-email", p.email);
      setText("fact-place", formatLocation(p.location, false));
      setText("fact-education", p.educationSummary);

      if (p.availability) {
        setMultilineText(document.getElementById("about-cta-note"), p.availability.focusNote);
        setText("contact-status-text", p.availability.badge);
      }

      const emailLink = document.getElementById("contact-email-link");
      if (emailLink && p.email) {
        emailLink.href = `mailto:${p.email}`;
        setText("contact-email-value", `${p.email} \u2197`);
      }

      const phoneLink = document.getElementById("contact-phone-link");
      if (phoneLink && p.phone) {
        phoneLink.href = p.phone.href;
        setText("contact-phone-value", `${p.phone.display} \u2197`);
      }

      if (p.location) {
        setText("contact-location-value", formatLocation(p.location, true));
      }
    }

    // About
    if (cfg.about) {
      setText("about-eyebrow", cfg.about.eyebrow);
      setMultilineText(document.getElementById("about-title"), cfg.about.title);

      const paragraphsWrap = document.getElementById("about-paragraphs");
      if (paragraphsWrap && Array.isArray(cfg.about.paragraphs)) {
        paragraphsWrap.textContent = "";
        cfg.about.paragraphs.forEach((para) => {
          paragraphsWrap.appendChild(createEl("p", para.className || "", para.text));
        });
      }

      const interestsList = document.getElementById("interests-list");
      if (interestsList && Array.isArray(cfg.about.interests)) {
        interestsList.textContent = "";
        cfg.about.interests.forEach((interest) => {
          interestsList.appendChild(createEl("span", "interest-pill", interest));
        });
      }
    }

    // Services
    const servicesGrid = document.getElementById("services-grid");
    if (servicesGrid && Array.isArray(cfg.services)) {
      servicesGrid.textContent = "";
      cfg.services.forEach((service, idx) => {
        const card = createEl("article", "glass-card");
        card.appendChild(createEl("span", "card-num", `#${String(idx + 1).padStart(2, "0")}`));
        card.appendChild(createEl("h3", "card-title", service.title));
        card.appendChild(createEl("p", "card-text", service.description));
        servicesGrid.appendChild(card);
      });
    }

    // Resume
    if (cfg.resume) {
      const resumeBtn = document.getElementById("resume-download-btn");
      if (resumeBtn && cfg.resume.filePath) {
        resumeBtn.href = cfg.resume.filePath;
        if (cfg.resume.fileName) {
          resumeBtn.setAttribute("download", cfg.resume.fileName);
        }
      }

      const expList = document.getElementById("experience-list");
      if (expList && Array.isArray(cfg.resume.experience)) {
        expList.querySelectorAll(".timeline-card").forEach((n) => n.remove());
        cfg.resume.experience.forEach((item) => {
          const card = createEl("article", "glass-card timeline-card");
          const head = createEl("div", "timeline-head");
          head.appendChild(createEl("h4", "card-title", item.role));
          head.appendChild(createEl("span", "timeline-date", item.period));
          card.appendChild(head);
          card.appendChild(createEl("p", "timeline-org", item.organization));
          if (Array.isArray(item.bullets) && item.bullets.length) {
            const ul = createEl("ul", "timeline-list");
            item.bullets.forEach((b) => ul.appendChild(createEl("li", "", b)));
            card.appendChild(ul);
          }
          expList.appendChild(card);
        });
      }

      const eduList = document.getElementById("education-list");
      if (eduList && Array.isArray(cfg.resume.education)) {
        eduList.querySelectorAll(".timeline-card").forEach((n) => n.remove());
        cfg.resume.education.forEach((item) => {
          const card = createEl("article", "glass-card timeline-card");
          const head = createEl("div", "timeline-head");
          head.appendChild(createEl("h4", "card-title", item.degree));
          head.appendChild(createEl("span", "timeline-date", item.period));
          card.appendChild(head);
          card.appendChild(createEl("p", "timeline-org", item.institution));
          if (item.description) {
            card.appendChild(createEl("p", "card-text", item.description));
          }
          eduList.appendChild(card);
        });
      }
    }

    // Technical Skills (Orbital Nodes + Panels + Stepper)
    if (Array.isArray(cfg.skills)) {
      const orbitalNodes = document.getElementById("orbital-nodes");
      const panelsWrap = document.getElementById("skills-panel-wrap");
      const stepper = document.getElementById("skills-stepper");

      if (orbitalNodes) orbitalNodes.textContent = "";
      if (panelsWrap) panelsWrap.textContent = "";
      if (stepper) stepper.querySelectorAll(".stepper-item").forEach((n) => n.remove());

      cfg.skills.forEach((cat, idx) => {
        const iconSvg = SKILL_ICONS[cat.icon] || "";

        if (orbitalNodes) {
          const node = createEl("button", idx === 0 ? "dial-node is-active" : "dial-node");
          node.type = "button";
          node.dataset.skillIndex = String(idx);
          node.setAttribute("aria-label", cat.name);
          node.innerHTML = iconSvg;
          orbitalNodes.appendChild(node);
        }

        if (panelsWrap) {
          const panel = createEl("div", idx === 0 ? "skill-panel is-active" : "skill-panel");
          panel.dataset.categoryName = cat.name;
          panel.dataset.categoryDesc = cat.shortDesc;

          const watermark = createEl("div", "skill-panel-watermark");
          watermark.setAttribute("aria-hidden", "true");
          watermark.innerHTML = iconSvg;
          panel.appendChild(watermark);

          const head = createEl("div", "skill-panel-head");
          const iconBox = createEl("div", "skill-panel-icon-box");
          const iconEl = createEl("div", "skill-panel-icon");
          iconEl.setAttribute("aria-hidden", "true");
          iconEl.innerHTML = iconSvg;
          iconBox.appendChild(iconEl);
          head.appendChild(iconBox);

          const titleWrap = createEl("div", "skill-panel-title-wrap");
          titleWrap.appendChild(createEl("h3", "skill-panel-title", cat.name));
          titleWrap.appendChild(createEl("p", "skill-panel-desc", cat.description));
          head.appendChild(titleWrap);
          panel.appendChild(head);

          const divider = createEl("div", "skill-panel-divider");
          divider.setAttribute("aria-hidden", "true");
          panel.appendChild(divider);

          const subRow = createEl("div", "skill-panel-sub-row");
          subRow.innerHTML = SUB_LAYERS_ICON;
          subRow.appendChild(createEl("h4", "skill-panel-sub", "Skills & Tools"));
          panel.appendChild(subRow);

          const tagsWrap = createEl("div", "skill-panel-tags");
          (cat.tags || []).forEach((tag) => {
            tagsWrap.appendChild(createEl("span", tag.primary ? "tag tag--primary" : "tag", tag.name));
          });
          panel.appendChild(tagsWrap);
          panelsWrap.appendChild(panel);
        }

        if (stepper) {
          const btn = createEl("button", idx === 0 ? "stepper-item is-active" : "stepper-item");
          btn.type = "button";
          btn.dataset.skillIndex = String(idx);
          btn.appendChild(createEl("span", "stepper-label", cat.stepperLabel || cat.name));
          const dot = createEl("span", "stepper-dot");
          dot.setAttribute("aria-hidden", "true");
          btn.appendChild(dot);
          stepper.appendChild(btn);
        }
      });
    }

    // Portfolio Projects
    const projectsGrid = document.getElementById("projects-grid");
    if (projectsGrid && Array.isArray(cfg.projects)) {
      projectsGrid.textContent = "";
      const totalStr = String(cfg.projects.length).padStart(2, "0");

      cfg.projects.forEach((proj, idx) => {
        const isOffset = idx % 2 === 1;
        const card = createEl("article", isOffset ? "glass-card project-card project-card--offset" : "glass-card project-card");
        card.dataset.category = proj.category;

        const preview = createEl("div", "project-preview");
        const img = createEl("img", "project-preview__img");
        img.src = proj.image;
        img.alt = proj.imageAlt || proj.title;
        img.loading = "lazy";
        preview.appendChild(img);

        const bar = createEl("div", "project-preview__bar");
        const badgeClass = proj.category === "labs" ? "project-badge project-badge--labs" : "project-badge";
        bar.appendChild(createEl("span", badgeClass, proj.badge));
        bar.appendChild(createEl("span", "project-index", `${String(idx + 1).padStart(2, "0")} / ${totalStr}`));
        preview.appendChild(bar);
        card.appendChild(preview);

        const body = createEl("div", "project-body");
        const head = createEl("div", "project-card__head");
        const titleBox = document.createElement("div");
        titleBox.appendChild(createEl("span", "project-card__tag", proj.tagline));
        titleBox.appendChild(createEl("h3", "project-card__title", proj.title));
        head.appendChild(titleBox);

        const links = createEl("div", "project-links");
        if (proj.liveUrl) {
          const liveLink = createEl("a", "project-action", "Live \u2197");
          liveLink.href = proj.liveUrl;
          liveLink.target = "_blank";
          liveLink.rel = "noopener noreferrer";
          links.appendChild(liveLink);
        }
        if (proj.repoUrl) {
          const repoLink = createEl("a", "project-action project-action--ghost", "Code \u2197");
          repoLink.href = proj.repoUrl;
          repoLink.target = "_blank";
          repoLink.rel = "noopener noreferrer";
          links.appendChild(repoLink);
        }
        head.appendChild(links);
        body.appendChild(head);

        body.appendChild(createEl("p", "project-card__desc", proj.description));

        const tagList = createEl("div", "tag-list");
        (proj.tags || []).forEach((tagName) => {
          tagList.appendChild(createEl("span", "tag", tagName));
        });
        body.appendChild(tagList);
        card.appendChild(body);
        projectsGrid.appendChild(card);
      });
    }

    // Contact Copy
    if (cfg.contact) {
      setText("contact-eyebrow", cfg.contact.eyebrow);
      setMultilineText(document.getElementById("contact-title"), cfg.contact.title);
      setText("contact-subtitle", cfg.contact.subtitle);
    }
  }

  renderPortfolio(config);

  const FRAME_COUNT = canvasConfig.frameCount || 97;
  const FRAME_DIR = canvasConfig.frameDir || "character_video_enhanced_1080p-jpg-frames";
  const FRAME_PREFIX = canvasConfig.framePrefix || "ezgif-frame-";
  const FRAME_EXT = canvasConfig.frameExt || "jpg";
  const SMOOTHING_SPEED = canvasConfig.smoothingSpeed || 12; // Higher = tighter tracking, lower = floatier inertia

  const canvas = document.getElementById("sequence-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });

  const frames = new Array(FRAME_COUNT);
  const loaded = new Array(FRAME_COUNT).fill(false);

  let currentFrame = 0;
  let targetFrame = 0;
  let lastRenderedFrame = -1;
  let needsRedraw = true;
  let lastTimestamp = performance.now();

  let viewportWidth = 0;
  let viewportHeight = 0;

  function getFramePath(index) {
    const num = String(index + 1).padStart(3, "0");
    return `${FRAME_DIR}/${FRAME_PREFIX}${num}.${FRAME_EXT}`;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;

    canvas.width = Math.round(viewportWidth * dpr);
    canvas.height = Math.round(viewportHeight * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    needsRedraw = true;
  }

  function drawImageCover(img, alpha = 1) {
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    if (!imgWidth || !imgHeight) return;

    const scale = Math.max(viewportWidth / imgWidth, viewportHeight / imgHeight);
    const drawWidth = imgWidth * scale;
    const drawHeight = imgHeight * scale;
    const offsetX = (viewportWidth - drawWidth) * 0.5;
    const offsetY = (viewportHeight - drawHeight) * 0.5;

    ctx.globalAlpha = alpha;
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }

  function findNearestLoaded(index) {
    if (loaded[index]) return index;
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      if (index - offset >= 0 && loaded[index - offset]) return index - offset;
      if (index + offset < FRAME_COUNT && loaded[index + offset]) return index + offset;
    }
    return -1;
  }

  function renderFrame(frameIndex) {
    const index = Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex));
    const primaryIndex = findNearestLoaded(index);
    if (primaryIndex === -1) return;

    ctx.globalAlpha = 1;
    drawImageCover(frames[primaryIndex], 1);
  }

  function updateTargetFromScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) {
      targetFrame = 0;
      return;
    }

    let effectiveScrollY = window.scrollY;
    let effectiveMaxScroll = maxScroll;

    const track = document.getElementById("skills-track");
    if (track && window.innerWidth > 960) {
      const trackStart = track.getBoundingClientRect().top + window.scrollY;
      const pausedDistance = Math.max(0, track.offsetHeight - window.innerHeight);

      if (pausedDistance > 0 && maxScroll > pausedDistance) {
        effectiveMaxScroll = maxScroll - pausedDistance;
        if (window.scrollY > trackStart) {
          if (window.scrollY < trackStart + pausedDistance) {
            effectiveScrollY = trackStart;
          } else {
            effectiveScrollY = window.scrollY - pausedDistance;
          }
        }
      }
    }

    const progress = Math.max(0, Math.min(1, effectiveScrollY / effectiveMaxScroll));
    targetFrame = progress * (FRAME_COUNT - 1);
  }

  function preloadFrames() {
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(i);

      const markReady = () => {
        loaded[i] = true;
        if (i === 0 || Math.abs(currentFrame - i) < 1.5) {
          needsRedraw = true;
        }
      };

      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(markReady, markReady);
        } else {
          markReady();
        }
      };

      frames[i] = img;
    }
  }

  function tick(now) {
    const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
    lastTimestamp = now;

    const diff = targetFrame - currentFrame;
    if (Math.abs(diff) > 0.0005) {
      const ease = 1 - Math.exp(-SMOOTHING_SPEED * dt);
      currentFrame += diff * ease;
    } else {
      currentFrame = targetFrame;
    }

    const frameIndex = Math.round(currentFrame);
    if (needsRedraw || frameIndex !== lastRenderedFrame) {
      renderFrame(frameIndex);
      lastRenderedFrame = frameIndex;
      needsRedraw = false;
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
  window.addEventListener("load", updateTargetFromScroll);
  window.addEventListener("resize", () => {
    resizeCanvas();
    updateTargetFromScroll();
  });

  if (typeof ResizeObserver === "function") {
    new ResizeObserver(updateTargetFromScroll).observe(document.body);
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });

      updateTargetFromScroll();
    });
  });

  // Smart interactive header visibility
  const header = document.getElementById("site-header");
  const hoverZone = document.querySelector(".header-hover-zone");
  let isPointerInTopZone = false;
  let hideHeaderTimer = null;

  function syncHeaderState() {
    if (!header) return;
    const scrolled = window.scrollY >= 40;
    header.classList.toggle("is-scrolled", scrolled);

    if (!scrolled || isPointerInTopZone || header.matches(":focus-within")) {
      clearTimeout(hideHeaderTimer);
      header.classList.remove("is-hidden");
    } else {
      header.classList.add("is-hidden");
    }
  }

  function scheduleHideIfNeeded() {
    clearTimeout(hideHeaderTimer);
    hideHeaderTimer = setTimeout(() => {
      if (!isPointerInTopZone && window.scrollY >= 40 && header && !header.matches(":focus-within")) {
        header.classList.add("is-hidden");
      }
    }, 220);
  }

  window.addEventListener("scroll", syncHeaderState, { passive: true });

  window.addEventListener(
    "mousemove",
    (e) => {
      const nearTop = e.clientY <= 84;
      if (nearTop !== isPointerInTopZone) {
        isPointerInTopZone = nearTop;
        if (isPointerInTopZone) {
          syncHeaderState();
        } else {
          scheduleHideIfNeeded();
        }
      }
    },
    { passive: true }
  );

  if (hoverZone) {
    hoverZone.addEventListener("mouseenter", () => {
      isPointerInTopZone = true;
      syncHeaderState();
    });
  }

  if (header) {
    header.addEventListener("mouseenter", () => {
      isPointerInTopZone = true;
      syncHeaderState();
    });
    header.addEventListener("mouseleave", () => {
      isPointerInTopZone = false;
      scheduleHideIfNeeded();
    });
    header.addEventListener("focusin", syncHeaderState);
    header.addEventListener("focusout", scheduleHideIfNeeded);
  }

  // Contact form mailto action
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const recipientEmail = (config.personal && config.personal.email) || "jomijoseph087@gmail.com";
      window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.textContent = "Opening your email client...";
      }
      contactForm.reset();
    });
  }

  // Liquid glass specular highlight tracking
  document.querySelectorAll(".liquid-glass").forEach((panel) => {
    panel.addEventListener(
      "mousemove",
      (e) => {
        const rect = panel.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        panel.style.setProperty("--mx", `${x.toFixed(1)}%`);
        panel.style.setProperty("--my", `${y.toFixed(1)}%`);
      },
      { passive: true }
    );
  });

  // Scroll-driven orbital skills showcase
  const skillsTrack = document.getElementById("skills-track");
  const dialProgress = document.getElementById("dial-progress");
  const stepperFill = document.getElementById("stepper-fill");
  const dialCounter = document.getElementById("dial-counter");
  const dialTitle = document.getElementById("dial-title");
  const orbDesc = document.getElementById("orb-desc");
  const orbIcon = document.getElementById("orb-icon");
  const dialNodes = Array.from(document.querySelectorAll(".dial-node"));
  const stepperItems = Array.from(document.querySelectorAll(".stepper-item"));
  const skillPanels = Array.from(document.querySelectorAll(".skill-panel"));
  const ARC_RADIUS = 160;
  const ARC_START_DEG = -76;
  const ARC_END_DEG = 76;
  const ARC_LENGTH = ((ARC_END_DEG - ARC_START_DEG) / 180) * Math.PI * ARC_RADIUS;

  let activeSkillIndex = -1;

  function positionDialNodes() {
    const total = dialNodes.length;
    const cx = 144;
    const cy = 180;
    const startAngle = (ARC_START_DEG * Math.PI) / 180;
    const endAngle = (ARC_END_DEG * Math.PI) / 180;

    dialNodes.forEach((node, idx) => {
      const t = total > 1 ? idx / (total - 1) : 0;
      const angle = startAngle + t * (endAngle - startAngle);
      const x = ((cx + ARC_RADIUS * Math.cos(angle)) / 360) * 100;
      const y = ((cy + ARC_RADIUS * Math.sin(angle)) / 360) * 100;
      node.style.left = `${x.toFixed(2)}%`;
      node.style.top = `${y.toFixed(2)}%`;
    });
  }

  function setActiveSkill(index, arcFraction) {
    const total = skillPanels.length;
    if (!total) return;

    const clamped = Math.max(0, Math.min(total - 1, index));
    const defaultFraction = total > 1 ? clamped / (total - 1) : 1;
    const fraction = typeof arcFraction === "number" ? Math.max(0, Math.min(1, arcFraction)) : defaultFraction;

    if (dialProgress) {
      dialProgress.style.strokeDasharray = ARC_LENGTH.toFixed(2);
      dialProgress.style.strokeDashoffset = (ARC_LENGTH * (1 - fraction)).toFixed(2);
    }

    if (stepperFill) {
      stepperFill.style.width = `${(fraction * 100).toFixed(2)}%`;
    }

    if (clamped === activeSkillIndex) return;
    activeSkillIndex = clamped;

    const panel = skillPanels[clamped];
    const name = panel.dataset.categoryName || "";
    const desc = panel.dataset.categoryDesc || "";
    const panelIcon = panel.querySelector(".skill-panel-icon");

    if (dialCounter) {
      dialCounter.textContent = `${String(clamped + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (dialTitle) dialTitle.textContent = name;
    if (orbDesc) orbDesc.textContent = desc;
    if (orbIcon && panelIcon) {
      orbIcon.innerHTML = panelIcon.innerHTML;
    }

    dialNodes.forEach((node, i) => {
      const isActive = i === clamped;
      node.classList.toggle("is-active", isActive);
      node.classList.toggle("is-passed", i < clamped);
      node.setAttribute("aria-selected", String(isActive));
    });

    stepperItems.forEach((item, i) => {
      const isActive = i === clamped;
      item.classList.toggle("is-active", isActive);
      item.classList.toggle("is-passed", i < clamped);
      item.setAttribute("aria-selected", String(isActive));
    });

    skillPanels.forEach((p, i) => {
      p.classList.toggle("is-active", i === clamped);
    });

    if (window.innerWidth <= 960 && stepperItems[clamped]) {
      stepperItems[clamped].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }

  function updateSkillsFromScroll() {
    if (!skillsTrack || window.innerWidth <= 960) return;

    const rect = skillsTrack.getBoundingClientRect();
    const scrollable = skillsTrack.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
    const total = skillPanels.length;
    const index = Math.min(total - 1, Math.floor(progress * total));
    setActiveSkill(index, progress);
  }

  function jumpToSkill(index) {
    const total = skillPanels.length;
    if (skillsTrack && window.innerWidth > 960) {
      const trackTop = skillsTrack.getBoundingClientRect().top + window.scrollY;
      const scrollable = skillsTrack.offsetHeight - window.innerHeight;
      const targetProgress = total > 1 ? (index + 0.5) / total : 0;
      const clampedProgress = index === 0 ? 0 : index === total - 1 ? 1 : targetProgress;
      window.scrollTo({
        top: trackTop + scrollable * clampedProgress,
        behavior: "smooth"
      });
    } else {
      setActiveSkill(index);
    }
  }

  positionDialNodes();
  setActiveSkill(0, 0);

  dialNodes.forEach((node) => {
    node.addEventListener("click", () => {
      jumpToSkill(Number(node.dataset.skillIndex));
    });
  });

  stepperItems.forEach((item) => {
    item.addEventListener("click", () => {
      jumpToSkill(Number(item.dataset.skillIndex));
    });
  });

  window.addEventListener("scroll", updateSkillsFromScroll, { passive: true });
  window.addEventListener("resize", updateSkillsFromScroll);
  window.addEventListener("load", updateSkillsFromScroll);

  syncHeaderState();
  resizeCanvas();
  updateTargetFromScroll();
  currentFrame = targetFrame;
  preloadFrames();
  requestAnimationFrame(tick);
})();
