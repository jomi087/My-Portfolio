(() => {
  const FRAME_COUNT = 97;
  const FRAME_DIR = "character_video_enhanced_1080p-jpg-frames";
  const SMOOTHING_SPEED = 12; // Higher = tighter tracking, lower = floatier inertia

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
    return `${FRAME_DIR}/ezgif-frame-${num}.jpg`;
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
      window.location.href = `mailto:jomijoseph087@gmail.com?subject=${subject}&body=${body}`;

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
