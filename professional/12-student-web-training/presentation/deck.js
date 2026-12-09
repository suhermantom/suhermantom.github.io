/* ==========================================================================
   Personal Website, Dynamic CV & Photo Portfolio Presentation Controller
   Floating Pill Bar (Hub, Prev/Next, Counter, Grid, Notes, PDF, Fullscreen),
   Top Progress Bar, Overview Grid (G), Notes Drawer (N), Print/PDF (P)
   ========================================================================== */
(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  if (!slides.length) return;

  const total = slides.length;
  const deckTitle = document.title || 'Workshop Slides';
  let current = 0;

  // Top progress bar
  const progress = document.createElement('div');
  progress.className = 'deck-progress';
  document.body.appendChild(progress);

  // Speaker notes drawer (bottom-right)
  const notesDrawer = document.createElement('div');
  notesDrawer.className = 'notes-drawer';
  notesDrawer.innerHTML =
    '<div class="notes-drawer-title">Presenter Notes (Press N to toggle)</div><div class="notes-body"></div>';
  document.body.appendChild(notesDrawer);
  const notesBody = notesDrawer.querySelector('.notes-body');

  // Overview grid overlay
  const overview = document.createElement('div');
  overview.className = 'overview-overlay';
  overview.innerHTML =
    '<div class="overview-header"><strong>Slide Overview — ' +
    deckTitle.replace(/</g, '&lt;') +
    ' (Click a slide or press G / Esc)</strong><button type="button" id="closeOverview" style="background:#CFB991;color:#141414;border:none;padding:6px 12px;border-radius:6px;font-weight:700;cursor:pointer;">Close</button></div><div class="overview-grid"></div>';
  document.body.appendChild(overview);
  const ovGrid = overview.querySelector('.overview-grid');

  slides.forEach((slide, idx) => {
    const h = slide.querySelector('h1, h2');
    const title = h ? h.textContent.trim() : 'Slide ' + (idx + 1);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'overview-card';
    btn.innerHTML =
      '<div class="ov-num">SLIDE ' + (idx + 1) + '</div><div class="ov-title">' + title.replace(/</g, '&lt;') + '</div>';
    btn.addEventListener('click', () => {
      overview.classList.remove('open');
      showSlide(idx);
    });
    ovGrid.appendChild(btn);
  });

  document.getElementById('closeOverview').addEventListener('click', () => {
    overview.classList.remove('open');
  });

  // Bottom floating pill controls (matching spring2027_MultimediaTeam)
  const ui = document.createElement('div');
  ui.className = 'deck-ui';
  ui.innerHTML = [
    '<a href="./index.html" title="Back to Workshop Hub">Hub</a>',
    '<button type="button" id="btnPrev" title="Previous Slide (Left Arrow)">&#9664;</button>',
    '<span class="deck-counter" id="slideCounter">1 / ' + total + '</span>',
    '<button type="button" id="btnNext" title="Next Slide (Right Arrow / Space)">&#9654;</button>',
    '<button type="button" id="btnGrid" title="Slide Overview (G)">Grid</button>',
    '<button type="button" id="btnNotes" title="Presenter Notes (N)">Notes</button>',
    '<button type="button" id="btnPrint" title="Print / Save as 16:9 PDF (P)">PDF</button>',
    '<button type="button" id="btnFull" title="Fullscreen (F)">Full</button>'
  ].join('');
  document.body.appendChild(ui);

  const counter = document.getElementById('slideCounter');

  function showSlide(index) {
    current = Math.max(0, Math.min(total - 1, index));
    slides.forEach((s, i) => s.classList.toggle('active', i === current));

    const ovCards = ovGrid.querySelectorAll('.overview-card');
    ovCards.forEach((c, i) => c.classList.toggle('current', i === current));

    counter.textContent = (current + 1) + ' / ' + total;
    progress.style.width = ((current + 1) / total) * 100 + '%';

    const noteEl = slides[current].querySelector('.notes');
    notesBody.innerHTML = noteEl
      ? noteEl.innerHTML
      : '<em>No presenter notes for this slide.</em>';

    if (history.replaceState) {
      history.replaceState(null, '', '#slide-' + (current + 1));
    }
  }

  // Controls listeners
  document.getElementById('btnPrev').addEventListener('click', () => showSlide(current - 1));
  document.getElementById('btnNext').addEventListener('click', () => showSlide(current + 1));
  document.getElementById('btnGrid').addEventListener('click', () => overview.classList.toggle('open'));
  document.getElementById('btnNotes').addEventListener('click', () => notesDrawer.classList.toggle('open'));
  document.getElementById('btnPrint').addEventListener('click', () => window.print());
  document.getElementById('btnFull').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      showSlide(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
      e.preventDefault();
      showSlide(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      showSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      showSlide(total - 1);
    } else if (e.key === 'g' || e.key === 'G') {
      e.preventDefault();
      overview.classList.toggle('open');
    } else if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      notesDrawer.classList.toggle('open');
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      document.getElementById('btnFull').click();
    } else if (e.key === 'p' || e.key === 'P') {
      e.preventDefault();
      window.print();
    } else if (e.key === 'Escape') {
      overview.classList.remove('open');
      notesDrawer.classList.remove('open');
    }
  });

  // Initial hash check (supports both #slide-N and legacy #N)
  const m = window.location.hash.match(/^#(?:slide-)?(\d+)$/);
  const startIdx = m ? parseInt(m[1], 10) - 1 : 0;
  showSlide(isNaN(startIdx) ? 0 : startIdx);
})();
