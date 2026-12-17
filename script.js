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

  function renderFrame(frameValue) {
    const baseIndex = Math.max(0, Math.min(FRAME_COUNT - 1, Math.floor(frameValue)));
    const nextIndex = Math.min(FRAME_COUNT - 1, baseIndex + 1);
    const blend = frameValue - baseIndex;

    const primaryIndex = findNearestLoaded(baseIndex);
    if (primaryIndex === -1) return;

    ctx.globalAlpha = 1;
    drawImageCover(frames[primaryIndex], 1);

    if (blend > 0.001 && nextIndex !== baseIndex && loaded[nextIndex]) {
      drawImageCover(frames[nextIndex], blend);
    }

    ctx.globalAlpha = 1;
  }

  function updateTargetFromScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) {
      targetFrame = 0;
      return;
    }
    const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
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

    if (needsRedraw || Math.abs(currentFrame - lastRenderedFrame) > 0.0005) {
      renderFrame(currentFrame);
      lastRenderedFrame = currentFrame;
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

  resizeCanvas();
  updateTargetFromScroll();
  currentFrame = targetFrame;
  preloadFrames();
  requestAnimationFrame(tick);
})();
