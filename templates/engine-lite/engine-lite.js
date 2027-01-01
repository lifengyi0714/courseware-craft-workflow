(function () {
  const data = window.COURSEWARE_DATA;
  if (!data || !Array.isArray(data.slides) || data.slides.length === 0) return;

  const slides = data.slides;
  let currentIndex = 0;
  let currentStep = 0;
  let toastTimer = null;

  const stage = document.getElementById("stage");
  const header = document.getElementById("slide-header");
  const chapterLabel = document.getElementById("chapter-label");
  const pageIndicator = document.getElementById("page-indicator");
  const slideBody = document.getElementById("slide-body");
  const zoomOverlay = document.getElementById("zoom-overlay");
  const zoomContent = document.getElementById("zoom-content");
  const blackoutOverlay = document.getElementById("blackout-overlay");
  const proToast = document.getElementById("pro-toast");

  function fitStage() {
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `scale(${scale})`;
  }

  function isTypingContext(e) {
    const el = e.target;
    if (!el) return false;
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
  }

  function showProHint(featureName) {
    proToast.textContent = `「${featureName}」属于 Skill Pay Pro 商业授课底座能力（当前为开源 Lite 5 页样页引擎）。`;
    proToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => proToast.classList.add("hidden"), 3200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSlide(index, stepToEnd) {
    currentIndex = Math.max(0, Math.min(index, slides.length - 1));
    const slide = slides[currentIndex];

    if (slide.pureCover) {
      header.classList.add("hidden");
    } else {
      header.classList.remove("hidden");
      chapterLabel.textContent = slide.chapter || "";
      pageIndicator.textContent = `${currentIndex + 1} / ${slides.length}`;
    }

    let html = "";
    if (slide.type === "cover") {
      html = `
        <div class="layout-cover">
          <div class="cover-badge">${escapeHtml(slide.badge || "")}</div>
          <h1 class="cover-title">${escapeHtml(slide.title)}</h1>
          <p class="cover-subtitle">${escapeHtml(slide.subtitle || "")}</p>
        </div>`;
    } else if (slide.type === "chapter") {
      html = `
        <div class="layout-chapter">
          <div class="chapter-num">${escapeHtml(slide.number || "")}</div>
          <h1 class="chapter-title">${escapeHtml(slide.title)}</h1>
          <p class="chapter-desc">${escapeHtml(slide.description || "")}</p>
        </div>`;
    } else if (slide.type === "knowledge") {
      const items = (slide.steps || []).map((st, idx) => `
        <article class="pathway-step zoomable" data-step="${idx + 1}">
          <div class="step-index">${escapeHtml(st.index)}</div>
          <h2 class="step-heading">${escapeHtml(st.heading)}</h2>
          <p class="step-text">${escapeHtml(st.text)}</p>
        </article>`).join("");
      html = `
        <div class="layout-knowledge">
          <h1 class="slide-title">${escapeHtml(slide.title)}</h1>
          <p class="slide-lead">${escapeHtml(slide.lead || "")}</p>
          <div class="pathway-grid">${items}</div>
        </div>`;
    } else if (slide.type === "case") {
      const pts = (slide.points || []).map((p, idx) => `
        <li style="font-size:28px;line-height:1.65;margin-bottom:18px;" data-step="${idx + 1}">${escapeHtml(p)}</li>`).join("");
      const metrics = (slide.visualMetrics || []).map((m) => `
        <div style="border-left:4px solid #38bdf8;padding-left:20px;font-size:24px;line-height:1.55;">${escapeHtml(m)}</div>`).join("");
      html = `
        <div class="layout-case">
          <div>
            <h1 class="slide-title">${escapeHtml(slide.title)}</h1>
            <p class="slide-lead">${escapeHtml(slide.lead || "")}</p>
            <ul style="padding-left:28px;">${pts}</ul>
            <div class="case-quote">${escapeHtml(slide.quote || "")}</div>
          </div>
          <aside class="case-visual zoomable">
            <div style="font-size:32px;font-weight:800;color:#7dd3fc;">${escapeHtml(slide.visualTitle || "")}</div>
            <div style="display:flex;flex-direction:column;gap:26px;">${metrics}</div>
            <div style="font-size:20px;color:#94a3b8;">点击此区块可浮层放大查看</div>
          </aside>
        </div>`;
    } else if (slide.type === "practice") {
      const opts = (slide.options || []).map((o, idx) => `
        <div class="practice-item" data-step="${idx + 1}">${escapeHtml(o)}</div>`).join("");
      html = `
        <div class="layout-practice">
          <h1 class="slide-title">${escapeHtml(slide.title)}</h1>
          <div class="practice-question">${escapeHtml(slide.question || "")}</div>
          <div class="practice-list">${opts}</div>
          <div class="practice-answer" data-step="${(slide.options || []).length + 1}">${escapeHtml(slide.answer || "")}</div>
        </div>`;
    }

    slideBody.innerHTML = html;

    const stepNodes = slideBody.querySelectorAll("[data-step]");
    currentStep = stepToEnd ? stepNodes.length : 0;
    applyStepVisibility();

    slideBody.querySelectorAll(".zoomable").forEach((node) => {
      node.addEventListener("click", () => {
        zoomContent.innerHTML = node.innerHTML;
        zoomOverlay.classList.remove("hidden");
      });
    });

    history.replaceState(null, "", `#p=${currentIndex + 1}`);
  }

  function applyStepVisibility() {
    const stepNodes = slideBody.querySelectorAll("[data-step]");
    stepNodes.forEach((node) => {
      const s = Number(node.getAttribute("data-step"));
      if (s <= currentStep) {
        node.classList.remove("step-hidden");
      } else {
        node.classList.add("step-hidden");
      }
    });
  }

  function nextAction() {
    if (!zoomOverlay.classList.contains("hidden")) {
      zoomOverlay.classList.add("hidden");
      return;
    }
    const maxStep = slideBody.querySelectorAll("[data-step]").length;
    if (currentStep < maxStep) {
      currentStep += 1;
      applyStepVisibility();
    } else if (currentIndex < slides.length - 1) {
      renderSlide(currentIndex + 1, false);
    }
  }

  function prevAction() {
    if (!zoomOverlay.classList.contains("hidden")) {
      zoomOverlay.classList.add("hidden");
      return;
    }
    if (currentStep > 0) {
      currentStep -= 1;
      applyStepVisibility();
    } else if (currentIndex > 0) {
      renderSlide(currentIndex - 1, true);
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function toggleBlackout() {
    blackoutOverlay.classList.toggle("hidden");
  }

  function parseHashPage() {
    const match = window.location.hash.match(/^#p=(\d+)$/);
    if (!match) return 0;
    return Math.max(0, Math.min(Number(match[1]) - 1, slides.length - 1));
  }

  document.addEventListener("keydown", (e) => {
    if (isTypingContext(e)) return;

    if (e.key === "Escape") {
      zoomOverlay.classList.add("hidden");
      blackoutOverlay.classList.add("hidden");
      return;
    }

    if (!blackoutOverlay.classList.contains("hidden")) {
      if (e.key.toLowerCase() === "b" || e.key === ".") {
        toggleBlackout();
      }
      return;
    }

    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      nextAction();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      prevAction();
    } else if (e.key === "Home") {
      renderSlide(0, false);
    } else if (e.key === "End") {
      renderSlide(slides.length - 1, true);
    } else if (/^[1-9]$/.test(e.key)) {
      const target = Number(e.key) - 1;
      if (target < slides.length) renderSlide(target, false);
    } else if (e.key.toLowerCase() === "f") {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === "b" || e.key === ".") {
      toggleBlackout();
    } else if (["p", "h"].includes(e.key.toLowerCase())) {
      showProHint("备课台 / 备用知识库 / 方案管理 (P/H)");
    } else if (e.key.toLowerCase() === "e") {
      showProHint("现场文字修改后台 (E)");
    } else if (e.key.toLowerCase() === "d") {
      showProHint("客户常用定制：Logo 与二维码 (D)");
    } else if (["r", "c"].includes(e.key.toLowerCase())) {
      showProHint("双屏同步与讲师提词器 (R/C)");
    } else if (["n", "o"].includes(e.key.toLowerCase())) {
      showProHint("课程导航 / 缩略图总览 (N/O)");
    }
  });

  document.getElementById("btn-prev").addEventListener("click", prevAction);
  document.getElementById("btn-next").addEventListener("click", nextAction);
  document.getElementById("btn-fullscreen").addEventListener("click", toggleFullscreen);
  document.getElementById("btn-blackout").addEventListener("click", toggleBlackout);
  zoomOverlay.addEventListener("click", () => zoomOverlay.classList.add("hidden"));
  blackoutOverlay.addEventListener("click", toggleBlackout);
  window.addEventListener("resize", fitStage);
  window.addEventListener("hashchange", () => renderSlide(parseHashPage(), false));

  fitStage();
  renderSlide(parseHashPage(), false);
})();
