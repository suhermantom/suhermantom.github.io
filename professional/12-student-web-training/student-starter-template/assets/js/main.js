/**
 * Student Starter Portfolio Controller
 * Handles Dark/Light Theme, CV Preview Tabs, Creative Gallery Layout Switcher (4 Samples), and Lightbox
 */
(function () {
  const savedTheme = localStorage.getItem('student-portfolio-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark / Light Theme Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    function updateThemeBtn(theme) {
      if (!themeBtn) return;
      themeBtn.innerHTML = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
    }
    updateThemeBtn(document.documentElement.getAttribute('data-theme'));

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const curr = document.documentElement.getAttribute('data-theme') || 'light';
        const next = curr === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('student-portfolio-theme', next);
        updateThemeBtn(next);
      });
    }

    // 2. Interactive CV Tabs (HTML Preview vs Embedded PDF Viewer)
    const cvTabBtns = document.querySelectorAll('[data-cv-tab]');
    const cvPanes = document.querySelectorAll('[data-cv-pane]');
    cvTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-cv-tab');
        cvTabBtns.forEach(b => b.classList.toggle('active', b === btn));
        cvPanes.forEach(p => p.classList.toggle('active', p.getAttribute('data-cv-pane') === target));
      });
    });

    // 3. Creative Gallery Sample Switcher (4 Distinct Layout Samples)
    const sampleBtns = document.querySelectorAll('[data-gallery-sample]');
    const galleryContainer = document.getElementById('creative-gallery');
    const sampleDesc = document.getElementById('sample-layout-desc');

    const descriptions = {
      'gallery-masonry': 'Sample 1 (Masonry Columns): Preserves natural vertical and horizontal photo aspect ratios—ideal for street, travel, and architectural photography.',
      'gallery-bento': 'Sample 2 (Uniform Bento Grid): Crops thumbnails into clean, equal-height cards—ideal for engineering lab prototypes, CAD renders, and campus club events.',
      'gallery-story': 'Sample 3 (Editorial Story Feed): Places each photograph side-by-side with a reflection paragraph and camera/project metadata—ideal for field trips and study abroad.',
      'gallery-polaroid': 'Sample 4 (Polaroid Print Cards): Frames every photo inside a classic white print border with centered caption below—ideal for art, film photography, and hobby collections.'
    };

    sampleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const styleClass = btn.getAttribute('data-gallery-sample');
        sampleBtns.forEach(b => b.classList.toggle('active', b === btn));
        if (galleryContainer) {
          galleryContainer.className = styleClass;
        }
        if (sampleDesc && descriptions[styleClass]) {
          sampleDesc.textContent = descriptions[styleClass];
        }
      });
    });

    // 4. Category Filter Pills on Creative Page
    const filterBtns = document.querySelectorAll('[data-category-filter]');
    const photoCards = document.querySelectorAll('.photo-card[data-category]');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category-filter');
        filterBtns.forEach(b => b.classList.toggle('btn-primary', b === btn));
        filterBtns.forEach(b => b.classList.toggle('btn-secondary', b !== btn));
        photoCards.forEach(card => {
          const match = cat === 'all' || card.getAttribute('data-category') === cat;
          card.style.display = match ? '' : 'none';
        });
      });
    });

    // 5. Fullscreen Lightbox Modal
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const modalTitle = document.getElementById('lightbox-title');
    const modalMeta = document.getElementById('lightbox-meta');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    let currentIdx = 0;
    const cardsArray = Array.from(photoCards);

    function openLightbox(idx) {
      if (!modal || cardsArray.length === 0) return;
      currentIdx = (idx + cardsArray.length) % cardsArray.length;
      const card = cardsArray[currentIdx];
      const img = card.querySelector('img');
      const title = card.querySelector('.photo-title');
      const meta = card.querySelector('.photo-meta');
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      if (modalTitle && title) modalTitle.textContent = title.textContent;
      if (modalMeta && meta) modalMeta.textContent = meta.textContent;
      modal.classList.add('open');
    }

    cardsArray.forEach((card, i) => {
      card.addEventListener('click', () => openLightbox(i));
    });

    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(currentIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(currentIdx + 1); });
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    }
    document.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('open')) return;
      if (e.key === 'Escape') modal.classList.remove('open');
      if (e.key === 'ArrowLeft') openLightbox(currentIdx - 1);
      if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
    });
  });
})();
