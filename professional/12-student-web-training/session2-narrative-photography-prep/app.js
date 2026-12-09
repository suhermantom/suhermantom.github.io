/**
 * Presentation Controller — "Making Photographs That Speak"
 * Zero-dependency vanilla JS engine with 16:9 responsive scaling,
 * museum fallback placeholders, keyboard nav, 'R' prompt reveal,
 * 'N' presenter notes, 'G' slide index, and 'F' fullscreen.
 */
(function () {
  "use strict";

  const STAGE_W = 1600;
  const STAGE_H = 900;
  const slidesData = window.SLIDES_DATA || [];

  const stageEl = document.getElementById("stage");
  const progressBar = document.getElementById("progress-bar");
  const counterEl = document.getElementById("slide-counter");
  const labelEl = document.getElementById("slide-label");
  const notesDrawer = document.getElementById("notes-drawer");
  const notesBody = document.getElementById("notes-body");
  const indexOverlay = document.getElementById("index-overlay");
  const indexGrid = document.getElementById("index-grid");

  let currentIdx = 0;
  let revealStep = 0;
  let hudTimer = null;

  /* -------------------------------------------------------------------------
     Path Resolution (works identically on file:// and http://localhost)
     ------------------------------------------------------------------------- */
  function resolveAssetPath(src) {
    if (!src) return "";
    if (/^https?:\/\//i.test(src)) return src;
    if (window.location.protocol === "file:" && src.startsWith("/")) {
      return "." + src;
    }
    return src;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripTags(str) {
    return String(str || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }

  function attributionHtml(item) {
    const base = escapeHtml(item.attribution || "");
    if (item.sourceUrl) {
      const lbl = escapeHtml(item.sourceLabel || item.sourceUrl);
      return `${base} &bull; <a class="source-link" href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener">${lbl}</a>`;
    }
    return base;
  }

  /* -------------------------------------------------------------------------
     Photo Frame Component with Graceful Museum Fallback
     ------------------------------------------------------------------------- */
  function photoFrameHtml(src, rec, extraClass) {
    const resolved = resolveAssetPath(src);
    const cls = extraClass ? `photo-frame ${extraClass}` : "photo-frame";
    return `
      <div class="${cls}" data-expected="${escapeHtml(src)}" data-rec="${escapeHtml(rec)}">
        <img src="${escapeHtml(resolved)}" alt="${escapeHtml(rec)}" loading="eager">
      </div>
    `;
  }

  function attachImageFallbacks(root) {
    root.querySelectorAll(".photo-frame img").forEach((img) => {
      const activateFallback = () => {
        const frame = img.closest(".photo-frame");
        if (!frame || frame.querySelector(".museum-placeholder")) return;
        const expected = frame.getAttribute("data-expected") || "/assets/samples/image.jpg";
        const rec = frame.getAttribute("data-rec") || "Add photograph here";
        img.remove();
        const ph = document.createElement("div");
        ph.className = "museum-placeholder";
        ph.innerHTML = `
          <div class="museum-mat">
            <div class="museum-tag">Gallery Plate &bull; Image Slot</div>
            <div class="museum-filename">${escapeHtml(expected)}</div>
            <div class="museum-rec">${escapeHtml(rec)}</div>
          </div>
        `;
        frame.appendChild(ph);
      };

      img.addEventListener("error", activateFallback);
      if (img.complete && img.naturalWidth === 0) {
        activateFallback();
      }
    });
  }

  /* -------------------------------------------------------------------------
     Slide Template Renderers
     ------------------------------------------------------------------------- */
  function headerHtml(s) {
    return `
      <header class="slide-header">
        <div class="slide-header-left">
          <span class="eyebrow">${s.eyebrow}</span>
          <h2 class="slide-title">${s.title}</h2>
          ${s.subtitle ? `<p class="slide-subtitle">${s.subtitle}</p>` : ""}
        </div>
        <span class="slide-num-tag">${escapeHtml(s.number)} / 14</span>
      </header>
    `;
  }

  function renderSlideContent(s) {
    switch (s.layout) {
      case "title":
        return `
          <div class="cover-frame">
            <span class="eyebrow">${s.eyebrow}</span>
            <h1 class="cover-title">${s.title}</h1>
            <div class="cover-rule"></div>
            <p class="cover-subtitle">${s.subtitle}</p>
            <div class="cover-meta">
              ${s.meta.map((m, i) => `${i > 0 ? '<span class="dot"></span>' : ""}<span>${escapeHtml(m)}</span>`).join("")}
            </div>
          </div>
        `;

      case "hook":
        return `
          ${headerHtml(s)}
          <div class="split-photos">
            ${[s.left, s.right]
              .map(
                (side) => `
              <figure class="photo-plate">
                <div class="plate-badge ${side.isNarrative ? "is-narrative" : "is-snapshot"}">
                  <span>${escapeHtml(side.badge)}</span>
                </div>
                ${photoFrameHtml(side.src, side.rec, side.fit)}
                <figcaption class="photo-caption">
                  <span class="plate-note">${escapeHtml(side.caption)}</span>
                  <span class="photo-attribution">${attributionHtml(side)}</span>
                </figcaption>
              </figure>
            `
              )
              .join("")}
          </div>
        `;

      case "paradigm":
        return `
          ${headerHtml(s)}
          <div class="paradigm-body">
            <div class="paradigm-contrast">
              ${s.contrast
                .map(
                  (c) => `
                <div class="paradigm-card ${c.highlight ? "highlight" : ""}">
                  <h3>${escapeHtml(c.heading)}</h3>
                  <p>${escapeHtml(c.text)}</p>
                </div>
              `
                )
                .join("")}
            </div>
            <div class="narrative-diagram" role="img" aria-label="Iconic Narrative: Implied Before to Frozen Frame to Implied After">
              ${s.diagram
                .map(
                  (d, idx) => `
                ${idx > 0 ? '<div class="diagram-arrow" aria-hidden="true">&rarr;</div>' : ""}
                <div class="diagram-node ${d.center ? "is-center" : ""}">
                  <div class="node-step">${escapeHtml(d.step)}</div>
                  <h4>${escapeHtml(d.title)}</h4>
                  <p>${escapeHtml(d.text)}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;

      case "theory":
        return `
          ${headerHtml(s)}
          <div class="theory-grid">
            <div class="theory-col">
              <div class="theory-word">${escapeHtml(s.left.word)}</div>
              <p class="theory-def">${escapeHtml(s.left.definition)}</p>
              <ul class="theory-list">
                ${s.left.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>
            </div>
            <div class="theory-divider" aria-hidden="true"></div>
            <div class="theory-col is-punctum">
              <div class="theory-word">${escapeHtml(s.right.word)}</div>
              <p class="theory-def">${escapeHtml(s.right.definition)}</p>
              <ul class="theory-list">
                ${s.right.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>
            </div>
          </div>
          <footer class="barthes-quote">
            <span>${escapeHtml(s.quote)}</span>
            <span class="eyebrow">${escapeHtml(s.quoteAuthor)}</span>
          </footer>
        `;

      case "pillars":
        return `
          ${headerHtml(s)}
          <div class="pillars-grid">
            ${s.pillars
              .map(
                (p) => `
              <article class="pillar-card">
                <div class="pillar-num">${escapeHtml(p.num)}</div>
                <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
                <p class="pillar-desc">${escapeHtml(p.desc)}</p>
              </article>
            `
              )
              .join("")}
          </div>
        `;

      case "divider":
        return `
          <div class="divider-wrap">
            <span class="eyebrow">${s.eyebrow}</span>
            <h1 class="divider-title">${s.title}</h1>
            ${s.subtitle ? `<p class="divider-sub">${s.subtitle}</p>` : ""}
          </div>
        `;

      case "casestudy":
        return `
          ${headerHtml(s)}
          <div class="case-layout">
            <div class="case-sidebar">
              <div>
                <div class="creator-handle">${escapeHtml(s.handle)}</div>
                <ul class="callout-list">
                  ${s.callouts
                    .map(
                      (c) => `
                    <li class="callout-item">
                      <strong>${escapeHtml(c.heading)}</strong>
                      <span>${escapeHtml(c.detail)}</span>
                    </li>
                  `
                    )
                    .join("")}
                </ul>
              </div>
              <p class="case-takeaway">${escapeHtml(s.takeaway)}</p>
            </div>
            <div class="case-photos">
              ${s.photos
                .map(
                  (ph) => `
                <figure class="photo-plate">
                  ${photoFrameHtml(ph.src, ph.rec, ph.fit)}
                  <figcaption class="photo-caption">
                    <span class="photo-caption-title">${escapeHtml(ph.caption)}</span>
                    <span class="photo-attribution">${attributionHtml(ph)}</span>
                  </figcaption>
                </figure>
              `
                )
                .join("")}
            </div>
          </div>
        `;

      case "comparison":
        return `
          ${headerHtml(s)}
          <div class="compare-wrap">
            <table class="editorial-table">
              <thead>
                <tr>
                  <th class="col-label">Dimension</th>
                  <th>${escapeHtml(s.colA.name)}<span>${escapeHtml(s.colA.sub)}</span></th>
                  <th>${escapeHtml(s.colB.name)}<span>${escapeHtml(s.colB.sub)}</span></th>
                </tr>
              </thead>
              <tbody>
                ${s.rows
                  .map(
                    (r) => `
                  <tr>
                    <td class="row-label">${escapeHtml(r.label)}</td>
                    <td>${escapeHtml(r.a)}</td>
                    <td>${escapeHtml(r.b)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `;

      case "masters-duo":
        return `
          ${headerHtml(s)}
          <div class="masters-duo">
            ${s.masters
              .map(
                (m) => `
              <figure class="master-card">
                <div class="master-meta">
                  <span class="master-name">${escapeHtml(m.name)}</span>
                  <span class="master-mechanic">${escapeHtml(m.mechanic)}</span>
                </div>
                ${photoFrameHtml(m.src, m.rec, m.fit)}
                <figcaption class="photo-caption">
                  <span class="master-note">${escapeHtml(m.note)}</span>
                </figcaption>
                <div class="photo-attribution" style="text-align:left">${attributionHtml(m)}</div>
              </figure>
            `
              )
              .join("")}
          </div>
        `;

      case "masters-solo": {
        const m = s.master;
        return `
          ${headerHtml(s)}
          <div class="master-solo">
            <figure class="photo-plate">
              ${photoFrameHtml(m.src, m.rec, m.fit)}
              <figcaption class="photo-caption">
                <span class="photo-attribution" style="text-align:left">${attributionHtml(m)}</span>
              </figcaption>
            </figure>
            <div class="master-solo-copy">
              <span class="master-mechanic">${escapeHtml(m.mechanic)}</span>
              <h3 class="master-name">${escapeHtml(m.name)}</h3>
              <p>${escapeHtml(m.description)}</p>
              <p>${escapeHtml(m.lesson)}</p>
              <blockquote>${escapeHtml(m.quote)}</blockquote>
            </div>
          </div>
        `;
      }

      case "storyboard":
        return `
          ${headerHtml(s)}
          <div class="storyboard-grid">
            ${s.frames
              .map(
                (fr, idx) => `
              ${idx > 0 ? '<div class="story-arrow" aria-hidden="true">&rarr;</div>' : ""}
              <figure class="story-frame">
                <div class="story-step">
                  <span class="num">${escapeHtml(fr.num)}</span>
                  <span class="label">${escapeHtml(fr.title)}</span>
                </div>
                <span class="story-role">${escapeHtml(fr.role)}</span>
                ${photoFrameHtml(fr.src, fr.rec, fr.fit)}
                <figcaption>
                  <p class="story-desc">${escapeHtml(fr.desc)}</p>
                  <div class="photo-attribution" style="text-align:left;margin-top:6px">${attributionHtml(fr)}</div>
                </figcaption>
              </figure>
            `
              )
              .join("")}
          </div>
        `;

      case "exercise":
        return `
          <div class="exercise-wrap">
            <div class="exercise-photo">
              ${photoFrameHtml(s.src, s.rec, s.fit)}
            </div>
            <div class="exercise-scrim-top">
              <div class="exercise-title-group">
                <span class="eyebrow">${s.eyebrow}</span>
                <h2>${s.title}</h2>
              </div>
              <div class="exercise-controls">
                <button id="btn-reveal-prompt" class="reveal-btn" type="button">Reveal Prompt (R)</button>
                <span class="slide-num-tag">${escapeHtml(s.number)} / 14</span>
              </div>
            </div>
            <div class="exercise-dock">
              <div class="prompt-strip" id="exercise-prompts">
                ${s.prompts
                  .map(
                    (pr, i) => `
                  <div class="prompt-card" data-prompt-idx="${i}">
                    <div class="p-num">${escapeHtml(pr.num)}</div>
                    <div class="p-q">${escapeHtml(pr.question)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
              <div class="exercise-footer-line">
                <span>${attributionHtml(s)}</span>
                <span id="reveal-status">Press R to reveal discussion prompts (0 / 3)</span>
              </div>
            </div>
          </div>
        `;

      case "closing":
        return `
          <div class="cover-frame">
            <span class="eyebrow">${s.eyebrow}</span>
            <div class="challenge-lines">
              ${s.lines
                .map((l) => `<span class="${l.accent ? "accent-line" : ""}">${escapeHtml(l.text)}</span>`)
                .join("")}
            </div>
            <div class="challenge-footer">
              <span style="max-width:860px;line-height:1.45">${escapeHtml(s.footerLeft)}</span>
              <span class="challenge-qa">${escapeHtml(s.footerRight)}</span>
            </div>
          </div>
        `;

      default:
        return "";
    }
  }

  /* -------------------------------------------------------------------------
     Mount All Slides & Index
     ------------------------------------------------------------------------- */
  function buildDeck() {
    stageEl.innerHTML = "";
    indexGrid.innerHTML = "";

    slidesData.forEach((s, idx) => {
      const section = document.createElement("section");
      const fullBleed = s.layout === "exercise" ? " layout-fullbleed" : "";
      section.className = `slide theme-${s.theme}${fullBleed}`;
      section.dataset.slideId = s.id;
      section.innerHTML = renderSlideContent(s);
      stageEl.appendChild(section);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "index-item";
      btn.dataset.idx = String(idx);
      btn.innerHTML = `
        <div class="idx-num">Slide ${escapeHtml(s.number)}</div>
        <div class="idx-title">${escapeHtml(stripTags(s.title || (s.lines ? s.lines[0].text : "Closing")))}</div>
      `;
      btn.addEventListener("click", () => {
        goTo(idx);
        toggleIndex(false);
      });
      indexGrid.appendChild(btn);
    });

    attachImageFallbacks(stageEl);

    const revealBtn = document.getElementById("btn-reveal-prompt");
    if (revealBtn) {
      revealBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        stepExerciseReveal();
      });
    }
  }

  /* -------------------------------------------------------------------------
     Exercise Reveal Logic (Slide 13 — Press 'R')
     ------------------------------------------------------------------------- */
  function resetExerciseReveal() {
    revealStep = 0;
    syncExerciseUI();
  }

  function stepExerciseReveal() {
    const cards = stageEl.querySelectorAll("#exercise-prompts .prompt-card");
    if (!cards.length) return;
    if (revealStep >= cards.length) {
      revealStep = 0;
    } else {
      revealStep += 1;
    }
    syncExerciseUI();
  }

  function syncExerciseUI() {
    const cards = stageEl.querySelectorAll("#exercise-prompts .prompt-card");
    cards.forEach((c, i) => {
      c.classList.toggle("revealed", i < revealStep);
    });
    const status = document.getElementById("reveal-status");
    const btn = document.getElementById("btn-reveal-prompt");
    if (status) {
      status.textContent =
        revealStep === 0
          ? "Press R to reveal discussion prompts (0 / 3)"
          : revealStep < cards.length
            ? `Prompt ${revealStep} of ${cards.length} revealed • Press R for next`
            : `All ${cards.length} prompts revealed • Press R to reset`;
    }
    if (btn) {
      btn.textContent = revealStep >= cards.length ? "Reset Prompts (R)" : `Reveal Prompt ${revealStep + 1}/3 (R)`;
    }
  }

  /* -------------------------------------------------------------------------
     Navigation & State Sync
     ------------------------------------------------------------------------- */
  function goTo(idx) {
    const bounded = Math.max(0, Math.min(slidesData.length - 1, idx));
    currentIdx = bounded;

    const allSections = stageEl.querySelectorAll(".slide");
    allSections.forEach((sec, i) => {
      sec.classList.toggle("active", i === currentIdx);
    });

    const slide = slidesData[currentIdx];
    const pct = ((currentIdx + 1) / slidesData.length) * 100;
    progressBar.style.width = `${pct}%`;
    counterEl.textContent = `${slide.number} / 14`;
    labelEl.textContent = stripTags(slide.title || slide.eyebrow);

    const notes = slide.notes || [];
    notesBody.innerHTML = notes.length
      ? notes.map((n) => `<p>${escapeHtml(n)}</p>`).join("")
      : "<p>No presenter notes for this slide.</p>";

    indexGrid.querySelectorAll(".index-item").forEach((it, i) => {
      it.classList.toggle("current", i === currentIdx);
    });

    if (slide.layout === "exercise") {
      resetExerciseReveal();
    }

    history.replaceState(null, "", `#${slide.id}`);
  }

  function readInitialSlide() {
    const hash = window.location.hash.replace(/^#/, "").trim();
    if (!hash) return 0;
    const byId = slidesData.findIndex((s) => s.id.toLowerCase() === hash.toLowerCase());
    if (byId >= 0) return byId;
    const num = parseInt(hash, 10);
    if (!Number.isNaN(num)) return Math.max(0, Math.min(slidesData.length - 1, num - 1));
    return 0;
  }

  /* -------------------------------------------------------------------------
     Responsive 16:9 Scaling
     ------------------------------------------------------------------------- */
  function scaleStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / STAGE_W, vh / STAGE_H);
    stageEl.style.transform = `scale(${scale})`;
  }

  /* -------------------------------------------------------------------------
     Overlays & Fullscreen
     ------------------------------------------------------------------------- */
  function toggleNotes(force) {
    const open = typeof force === "boolean" ? force : !notesDrawer.classList.contains("open");
    notesDrawer.classList.toggle("open", open);
    notesDrawer.setAttribute("aria-hidden", String(!open));
  }

  function toggleIndex(force) {
    const open = typeof force === "boolean" ? force : !indexOverlay.classList.contains("open");
    indexOverlay.classList.toggle("open", open);
    indexOverlay.setAttribute("aria-hidden", String(!open));
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function wakeHud() {
    document.body.classList.add("hud-awake");
    clearTimeout(hudTimer);
    hudTimer = setTimeout(() => {
      document.body.classList.remove("hud-awake");
    }, 2200);
  }

  /* -------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------- */
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === "Escape") {
      toggleIndex(false);
      toggleNotes(false);
      return;
    }

    if (indexOverlay.classList.contains("open")) {
      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        toggleIndex(false);
      }
      return;
    }

    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
      case " ":
        e.preventDefault();
        goTo(currentIdx + 1);
        break;
      case "ArrowLeft":
      case "PageUp":
      case "Backspace":
        e.preventDefault();
        goTo(currentIdx - 1);
        break;
      case "Home":
        e.preventDefault();
        goTo(0);
        break;
      case "End":
        e.preventDefault();
        goTo(slidesData.length - 1);
        break;
      case "r":
      case "R":
        if (slidesData[currentIdx]?.layout === "exercise") {
          e.preventDefault();
          stepExerciseReveal();
        }
        break;
      case "n":
      case "N":
        e.preventDefault();
        toggleNotes();
        break;
      case "g":
      case "G":
        e.preventDefault();
        toggleIndex();
        break;
      case "f":
      case "F":
        e.preventDefault();
        toggleFullscreen();
        break;
      default:
        break;
    }
  });

  document.getElementById("btn-prev").addEventListener("click", () => goTo(currentIdx - 1));
  document.getElementById("btn-next").addEventListener("click", () => goTo(currentIdx + 1));
  document.getElementById("btn-notes").addEventListener("click", () => toggleNotes());
  document.getElementById("notes-close").addEventListener("click", () => toggleNotes(false));
  document.getElementById("btn-grid").addEventListener("click", () => toggleIndex());
  document.getElementById("index-close").addEventListener("click", () => toggleIndex(false));
  document.getElementById("btn-fullscreen").addEventListener("click", () => toggleFullscreen());

  indexOverlay.addEventListener("click", (e) => {
    if (e.target === indexOverlay) toggleIndex(false);
  });

  window.addEventListener("resize", scaleStage);
  window.addEventListener("mousemove", wakeHud, { passive: true });
  window.addEventListener("hashchange", () => goTo(readInitialSlide()));

  // Init
  buildDeck();
  scaleStage();
  goTo(readInitialSlide());
})();
