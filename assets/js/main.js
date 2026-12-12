/**
 * Global Persistent Header, Multi-Level Sub-Menu Controller, Theme Manager & CV Tabs
 * Automatically renders or upgrades `.site-header` on every page (including deep course chapters)
 * so the navigation bar stays pinned at the top with standardized Menu -> Sub-Menu -> Week Sub-Sub-Menu cascading navigation.
 */

(function () {
  // 1. Apply saved or system theme immediately (and sync system preference changes when no manual override is saved)
  const colorSchemeQuery = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
  const savedTheme = localStorage.getItem('suhermantom-theme') || localStorage.getItem('thermo-theme') ||
    (colorSchemeQuery && colorSchemeQuery.matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (colorSchemeQuery && colorSchemeQuery.addEventListener) {
    colorSchemeQuery.addEventListener('change', (e) => {
      if (!localStorage.getItem('suhermantom-theme') && !localStorage.getItem('thermo-theme')) {
        const next = e.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
      }
    });
  }

  /**
   * Compute relative path prefix (`./`, `../`, `../../`, `../../../`) back to site root
   * by inspecting how `assets/js/main.js` or `assets/css/main.css` is referenced on the page.
   */
  function getRootPrefix() {
    const scripts = document.querySelectorAll('script[src*="assets/js/main.js"]');
    if (scripts.length > 0) {
      const src = scripts[0].getAttribute('src').split('?')[0].split('#')[0];
      return src.replace('assets/js/main.js', '');
    }
    const links = document.querySelectorAll('link[href*="assets/css/main.css"]');
    if (links.length > 0) {
      const href = links[0].getAttribute('href').split('?')[0].split('#')[0];
      return href.replace('assets/css/main.css', '');
    }
    return './';
  }

  /**
   * Standardized Course + Week Sub-Sub-Menu data and renderer.
   * Each active course opens a right-side Sub-Sub-Menu on hover (desktop) or toggle (mobile)
   * listing consistent Week 1, Week 2, ... direct links.
   */
  const SOLAR_THERMAL_WEEKS = [
    ['Week 1', 'Solar Radiation', 'lesson_01.html'],
    ['Week 2', 'Tracking Kinematics', 'lesson_02.html'],
    ['Week 3', 'Radiometry & Attenuation', 'lesson_03.html'],
    ['Week 4', 'HDKR & Perez Models', 'lesson_04.html'],
    ['Week 5', 'Radiation Networks', 'lesson_05.html'],
    ['Week 6', 'Hollands Convection', 'lesson_06.html'],
    ['Week 7', 'Selective Coatings', 'lesson_07.html'],
    ['Week 8', 'Glazing & IAM', 'lesson_08.html'],
    ['Week 9', 'Klein Top Loss', 'lesson_09.html'],
    ['Week 10', 'Fin & HWB Model', 'lesson_10.html'],
    ['Week 11', 'Solar Air Heaters', 'lesson_11.html'],
    ['Week 12', 'CPCs & Concentration', 'lesson_12.html'],
    ['Week 13', 'Parabolic Troughs', 'lesson_13.html'],
    ['Week 14', 'Tanks & Packed Beds', 'lesson_14.html'],
    ['Week 15', 'PCM Latent Storage', 'lesson_15.html']
  ];

  function renderCourseWithWeeks(prefix, cfg) {
    const weeksHTML = cfg.weeks.map(([wk, topic, file]) => `
      <li>
        <a href="${prefix}${cfg.baseDir}${file}" class="dropdown-item dropdown-week-item">
          <span class="dropdown-week-label">${wk}</span>
          <span class="dropdown-week-topic">${topic}</span>
        </a>
      </li>
    `).join('');

    const extrasHTML = (cfg.extras || []).map(([label, file]) => `
      <li><a href="${prefix}${cfg.baseDir}${file}" class="dropdown-item">${label}</a></li>
    `).join('');

    return `
      <li class="dropdown-sub-submenu">
        <div class="dropdown-sub-row">
          <a href="${prefix}${cfg.hubHref}" class="dropdown-sub-link">
            <span>${cfg.title}</span>
          </a>
          <button type="button" class="dropdown-sub-caret-btn" data-subsubmenu-toggle aria-expanded="false" aria-label="Show weeks for ${cfg.ariaLabel}">
            <span class="caret-icon">▸</span>
          </button>
        </div>
        <ul class="dropdown-sub-submenu-list">
          <li><a href="${prefix}${cfg.bookHref}" class="dropdown-item">📖 Course Overview &amp; Syllabus</a></li>
          ${extrasHTML}
          <li class="dropdown-divider"></li>
          ${weeksHTML}
        </ul>
      </li>
    `;
  }

  function buildGlobalHeaderHTML(prefix) {
    const p = prefix || './';
    const path = window.location.pathname.toLowerCase();
    const isEng = path.includes('0-engineering');
    const isPro = path.includes('/professional/') || path.includes('professional/');
    const isPhoto = path.includes('suhermantom_creative');
    const isBlogs = path.includes('/blogs/') || path.endsWith('/blogs') || path.includes('blogs/index.html');
    const isHome = !isEng && !isPro && !isPhoto && !isBlogs;

    const mechCourses = [
      renderCourseWithWeeks(p, {
        title: '🔥 ME 200: Thermodynamics I',
        ariaLabel: 'ME 200 Thermodynamics I',
        hubHref: '0-engineering/0-mechEng/me200.html',
        bookHref: '0-engineering/0-mechEng/1-ME200-by-Herman/index.html',
        baseDir: '0-engineering/0-mechEng/1-ME200-by-Herman/',
        weeks: [
          ['Week 1', 'Ch. 1–3 · Systems & Work', 'chapter_01.html'],
          ['Week 2', 'Ch. 4–5 · Energy & Boundaries', 'chapter_04.html'],
          ['Week 3', 'Ch. 6–8 · First Law & Tables', 'chapter_06.html'],
          ['Week 4', 'Ch. 9–11 · Enthalpy & Ideal Gas', 'chapter_09.html'],
          ['Week 5', 'Ch. 12–14 · Mass & CV Energy', 'chapter_12.html'],
          ['Week 6', 'Ch. 15–16 · Steady-Flow Devices', 'chapter_15.html'],
          ['Week 7', 'Ch. 17–19 · Transient CV', 'chapter_17.html'],
          ['Week 8', 'Ch. 20–22 · 2nd Law & Reversible', 'chapter_20.html'],
          ['Week 9', 'Ch. 23–24 · Carnot & Kelvin', 'chapter_23.html'],
          ['Week 10', 'Ch. 25–27 · Clausius & Entropy', 'chapter_25.html'],
          ['Week 11', 'Ch. 28–30 · T ds & Ideal Gas s', 'chapter_28.html'],
          ['Week 12', 'Ch. 31–33 · Isentropic & Vapor', 'chapter_31.html'],
          ['Week 13', 'Ch. 34–35 · Rankine Cycles', 'chapter_34.html'],
          ['Week 14', 'Ch. 36–38 · Reheat & Brayton', 'chapter_36.html'],
          ['Week 15', 'Ch. 39–41 · Otto, Refrig & HP', 'chapter_39.html']
        ]
      }),
      renderCourseWithWeeks(p, {
        title: '🐍 Fundamental Python for Mech Eng',
        ariaLabel: 'Fundamental Python for Mech Eng',
        hubHref: '0-engineering/0-mechEng/course-3-python-me.html',
        bookHref: '0-engineering/0-mechEng/3-Fundamental_python-for-ME/index.html',
        baseDir: '0-engineering/0-mechEng/3-Fundamental_python-for-ME/',
        weeks: [
          ['Week 1', 'Setup & Jupyter', 'lesson_01.html'],
          ['Week 2', 'Variables & Strings', 'lesson_02.html'],
          ['Week 3', 'Control Flow', 'lesson_04.html'],
          ['Week 4', 'Functions & Modules', 'lesson_07.html'],
          ['Week 5', 'Data Structures', 'lesson_09.html'],
          ['Week 6', 'NumPy Arrays', 'lesson_10.html'],
          ['Week 7', 'Matplotlib Plots', 'lesson_13.html'],
          ['Week 8', 'File I/O & Data', 'lesson_16.html'],
          ['Week 9', 'SciPy & ODEs', 'lesson_19.html'],
          ['Week 10', 'SymPy Symbolic', 'lesson_22.html'],
          ['Week 11', 'Thermodynamic Cycles', 'lesson_25.html'],
          ['Week 12', 'Beam Deflection', 'lesson_26.html'],
          ['Week 13', 'Heat Exchangers', 'lesson_27.html'],
          ['Week 14', 'Vibrations & ML', 'lesson_28.html']
        ]
      })
    ].join('');

    const envCourses = [
      renderCourseWithWeeks(p, {
        title: '🐍 Fundamental Python for Env Eng',
        ariaLabel: 'Fundamental Python for Environmental Engineering',
        hubHref: '0-engineering/2-envEng/course-1-python-env.html',
        bookHref: '0-engineering/2-envEng/1-Fundamental_Python_for_Environmental_Eng_Students/index.html',
        baseDir: '0-engineering/2-envEng/1-Fundamental_Python_for_Environmental_Eng_Students/',
        weeks: [
          ['Week 1', 'Setup & Jupyter', 'lesson_01.html'],
          ['Week 2', 'Variables & Strings', 'lesson_04.html'],
          ['Week 3', 'Control Flow', 'lesson_07.html'],
          ['Week 4', 'Functions & Modules', 'lesson_10.html'],
          ['Week 5', 'Data Structures', 'lesson_13.html'],
          ['Week 6', 'NumPy Arrays', 'lesson_16.html'],
          ['Week 7', 'Matplotlib Plots', 'lesson_19.html'],
          ['Week 8', 'File I/O & Sensors', 'lesson_22.html'],
          ['Week 9', 'SciPy & ODEs', 'lesson_25.html'],
          ['Week 10', 'SymPy Symbolic', 'lesson_28.html'],
          ['Week 11', 'Pandas Env Data', 'lesson_31.html'],
          ['Week 12', 'Water & Air Modeling', 'lesson_34.html'],
          ['Weeks 13–14', 'Capstone Projects', 'lesson_37.html']
        ]
      })
    ].join('');

    const mathCourses = [
      renderCourseWithWeeks(p, {
        title: '📐 Pre-Calculus &amp; Calculus I',
        ariaLabel: 'Pre-Calculus and Calculus I for Engineering and Science Students',
        hubHref: '0-engineering/3-math-Eng-Sci/course-1-math.html',
        bookHref: '0-engineering/3-math-Eng-Sci/PreCalculus_and_Calculus_I_for_Engineering_and_Science_Students/index.html',
        baseDir: '0-engineering/3-math-Eng-Sci/PreCalculus_and_Calculus_I_for_Engineering_and_Science_Students/',
        weeks: [
          ['Week 1', 'Functions & Inverse Mappings', 'lesson_01.html'],
          ['Week 2', 'Unit-Circle Trig & Waves', 'lesson_02.html'],
          ['Week 3', 'Exponentials & Natural Logs', 'lesson_03.html'],
          ['Week 4', 'Limits, Secants & dx, dy', 'lesson_04.html'],
          ['Week 5', 'Power & Sum Rules', 'lesson_05.html'],
          ['Week 6', 'Product & Quotient Rules', 'lesson_06.html'],
          ['Week 7', 'The Chain Rule & Ripples', 'lesson_07.html'],
          ['Week 8', 'Trigonometric Derivatives', 'lesson_08.html'],
          ['Week 9', 'Exp & Log Master Rules', 'lesson_09.html'],
          ['Week 10', 'Concavity & Optimization', 'lesson_10.html'],
          ['Week 11', 'Linearization & Newton-Raphson', 'lesson_11.html'],
          ['Week 12', 'Anti-Derivatives (+C)', 'lesson_12.html'],
          ['Week 13', 'Definite Integrals & FTC', 'lesson_13.html'],
          ['Week 14', 'Substitution Rule (u-Sub)', 'lesson_14.html']
        ]
      })
    ].join('');

    const proCourses = [
      renderCourseWithWeeks(p, {
        title: '🌐 Personal Web, Dynamic CV &amp; Photo',
        ariaLabel: 'Personal Website, Dynamic CV and Photography Portfolio',
        hubHref: 'professional/12-student-web-training/index.html',
        bookHref: 'professional/12-student-web-training/presentation/index.html',
        baseDir: 'professional/12-student-web-training/',
        extras: [
          ['🏠 Course Hub', 'index.html'],
          ['🧩 Starter Website Template', 'student-starter-template/index.html'],
          ['📄 Typst CV Source (.typ)', 'student-starter-template/cv/cv_student.typ']
        ],
        weeks: [
          ['Session 1', 'Web &amp; Dynamic Typst CV', 'presentation/session1.html'],
          ['Session 2', 'Photo Portfolio &amp; WebP', 'presentation/session2.html'],
          ['Prep Deck', 'Narrative Photography', 'session2-narrative-photography-prep/index.html']
        ]
      })
    ].join('');

    return `
      <div class="container nav-container">
        <a href="${p}index.html" class="brand-logo">
          <span class="brand-mark">MS</span>
          <span>
            Mukhamad Suhermanto
            <span class="brand-sub">Engineering Sustainable Futures | Coding | AI-Accelerated</span>
          </span>
        </a>

        <nav aria-label="Primary">
          <ul class="nav-links" id="nav-links">
            <!-- 1. Home / CV -->
            <li class="nav-item-dropdown">
              <button type="button" class="nav-link ${isHome ? 'active' : ''}" ${isHome ? 'aria-current="page"' : ''} data-dropdown-toggle aria-expanded="false">
                <span>Home / CV</span> <span class="caret-icon">▾</span>
              </button>
              <ul class="dropdown-menu">
                <li><a href="${p}index.html" class="dropdown-item">🏠 Academic Profile &amp; Hero</a></li>
                <li><a href="${p}index.html#research-highlights" class="dropdown-item">🔬 Research &amp; Publications</a></li>
                <li class="dropdown-divider"></li>
                <li class="dropdown-submenu">
                  <button type="button" class="dropdown-sub-trigger" data-submenu-toggle aria-expanded="false">
                    <span>📜 Curriculum Vitae (CV)</span> <span class="caret-icon">▸</span>
                  </button>
                  <ul class="dropdown-submenu-list">
                    <li><a href="${p}index.html#cv-section" class="dropdown-item" data-activate-cv-tab="html-preview">📋 Interactive HTML CV</a></li>
                    <li><a href="${p}index.html#cv-section" class="dropdown-item" data-activate-cv-tab="pdf-viewer">📑 Embedded PDF Viewer</a></li>
                    <li><a href="${p}10-cv-packs-suhermantom/Mukhamad_Suhermanto_Purdue University_CV.pdf" class="dropdown-item" download>📥 Download CV (PDF)</a></li>
                    <li><a href="${p}10-cv-packs-suhermantom/cv_suhermantom.typ" class="dropdown-item" download>📄 Typst Source (.typ)</a></li>
                  </ul>
                </li>
              </ul>
            </li>

            <!-- 2. STEM -->
            <li class="nav-item-dropdown nav-item-stem">
              <button type="button" class="nav-link ${isEng ? 'active' : ''}" ${isEng ? 'aria-current="page"' : ''} data-dropdown-toggle aria-expanded="false">
                <span>STEM</span> <span class="caret-icon">▾</span>
              </button>
              <ul class="dropdown-menu">
                <li><a href="${p}0-engineering/index.html" class="dropdown-item">🎓 All STEM Portals</a></li>
                <li class="dropdown-divider"></li>

                <!-- Sub-menu 1: Mechanical Engineering -->
                <li class="dropdown-submenu">
                  <button type="button" class="dropdown-sub-trigger" data-submenu-toggle aria-expanded="false">
                    <span>⚙️ Mech Engineering</span> <span class="caret-icon">▸</span>
                  </button>
                  <ul class="dropdown-submenu-list">
                    <li><a href="${p}0-engineering/0-mechEng/index.html" class="dropdown-item">📂 Mech Engineering Overview</a></li>
                    <li class="dropdown-divider"></li>
                    ${mechCourses}
                  </ul>
                </li>

                <!-- Sub-menu 2: Environmental Engineering -->
                <li class="dropdown-submenu">
                  <button type="button" class="dropdown-sub-trigger" data-submenu-toggle aria-expanded="false">
                    <span>🌱 Env Engineering</span> <span class="caret-icon">▸</span>
                  </button>
                  <ul class="dropdown-submenu-list">
                    <li><a href="${p}0-engineering/2-envEng/index.html" class="dropdown-item">📂 Env Engineering Overview</a></li>
                    <li class="dropdown-divider"></li>
                    ${envCourses}
                  </ul>
                </li>

                <!-- Sub-menu 3: Math for Engineers & Scientists -->
                <li class="dropdown-submenu">
                  <button type="button" class="dropdown-sub-trigger" data-submenu-toggle aria-expanded="false">
                    <span>📐 Math</span> <span class="caret-icon">▸</span>
                  </button>
                  <ul class="dropdown-submenu-list">
                    <li><a href="${p}0-engineering/3-math-Eng-Sci/index.html" class="dropdown-item">📂 Math Portal Overview</a></li>
                    <li class="dropdown-divider"></li>
                    ${mathCourses}
                  </ul>
                </li>
              </ul>
            </li>

            <!-- 2b. Pro -->
            <li class="nav-item-dropdown">
              <button type="button" class="nav-link ${isPro ? 'active' : ''}" ${isPro ? 'aria-current="page"' : ''} data-dropdown-toggle aria-expanded="false">
                <span>Pro</span> <span class="caret-icon">▾</span>
              </button>
              <ul class="dropdown-menu">
                <li><a href="${p}professional/index.html" class="dropdown-item">💼 All Professional Courses</a></li>
                <li class="dropdown-divider"></li>
                ${proCourses}
                <li class="dropdown-divider"></li>
                <li class="dropdown-submenu">
                  <button type="button" class="dropdown-sub-trigger" data-submenu-toggle aria-expanded="false">
                    <span>🏛️ AAARCC</span> <span class="caret-icon">▸</span>
                  </button>
                  <ul class="dropdown-submenu-list">
                    <li><a href="${p}professional/aaarcc/index.html" class="dropdown-item">📂 AAARCC Overview</a></li>
                    <li class="dropdown-divider"></li>
                    <li><a href="${p}professional/aaarcc/multimedia_fall2026_documentation.html" class="dropdown-item">📊 Multimedia DataViz</a></li>
                  </ul>
                </li>
              </ul>
            </li>

            <!-- 3. Photo -->
            <li class="nav-item-dropdown">
              <button type="button" class="nav-link ${isPhoto ? 'active' : ''}" ${isPhoto ? 'aria-current="page"' : ''} data-dropdown-toggle aria-expanded="false">
                <span>Photo</span> <span class="caret-icon">▾</span>
              </button>
              <ul class="dropdown-menu">
                <li><a href="${p}suhermantom_creative/index.html" class="dropdown-item">🖼️ All Works (44)</a></li>
                <li class="dropdown-divider"></li>
                <li><a href="${p}suhermantom_creative/index.html?collection=personal_portraits" class="dropdown-item">👤 Portraits — Personal (3)</a></li>
                <li><a href="${p}suhermantom_creative/index.html?collection=family_portraits" class="dropdown-item">👨‍👩‍👧 Portraits — Family (3)</a></li>
                <li class="dropdown-divider"></li>
                <li><a href="${p}suhermantom_creative/index.html?collection=building" class="dropdown-item">🏛️ Art — Architecture (13)</a></li>
                <li><a href="${p}suhermantom_creative/index.html?collection=city_walk" class="dropdown-item">🚶 Art — City Walk (13)</a></li>
                <li><a href="${p}suhermantom_creative/index.html?collection=nature" class="dropdown-item">🌿 Art — Nature (6)</a></li>
                <li><a href="${p}suhermantom_creative/index.html?collection=two-tones" class="dropdown-item">◐ Art — Two-Tones (6)</a></li>
              </ul>
            </li>

            <!-- 4. Blogs -->
            <li>
              <a href="${p}blogs/index.html" class="nav-link ${isBlogs ? 'active' : ''}" ${isBlogs ? 'aria-current="page"' : ''}>Blogs</a>
            </li>

            <!-- 5. Contact -->
            <li class="nav-item-dropdown">
              <button type="button" class="nav-link" data-dropdown-toggle aria-expanded="false">
                <span>Contact</span> <span class="caret-icon">▾</span>
              </button>
              <ul class="dropdown-menu">
                <li><a href="mailto:msuherma@purdue.edu" class="dropdown-item">✉️ Email: msuherma@purdue.edu</a></li>
                <li><a href="https://scholar.google.com/citations?user=nMGxzLwAAAAJ&hl=en" target="_blank" rel="noopener" class="dropdown-item">🎓 Google Scholar Profile</a></li>
                <li><a href="https://orcid.org/0000-0003-1871-280X" target="_blank" rel="noopener" class="dropdown-item">🆔 ORCID: 0000-0003-1871-280X</a></li>
                <li><a href="https://github.com/suhermantom" target="_blank" rel="noopener" class="dropdown-item">💻 GitHub (@suhermantom)</a></li>
                <li class="dropdown-divider"></li>
                <li><a href="${p}index.html#contact" class="dropdown-item">📍 Footer &amp; Contact Card</a></li>
              </ul>
            </li>
          </ul>
        </nav>

        <div class="nav-actions">
          <button class="theme-toggle" id="theme-toggle-btn" type="button" aria-label="Toggle color theme">
            🌙 Dark
          </button>
          <button class="mobile-menu-toggle" id="mobile-menu-btn" type="button" aria-label="Toggle mobile navigation" aria-expanded="false">
            ☰
          </button>
        </div>
      </div>
    `;
  }

  /**
   * Global "Cite This Page (APA 7th)" box + automatic "Last updated" date.
   * Injected at the very bottom of every page (inside `.book-layout main` for
   * course books, otherwise after the site footer). Course titles are resolved
   * from COURSE_CITATION_MAP by URL path; the date comes from the server's
   * Last-Modified header (document.lastModified), so it updates automatically
   * whenever a file is re-deployed.
   */
  const SITE_BASE_URL = 'https://suhermantom.github.io/';
  const CITATION_AUTHOR = 'Suhermanto, M.';
  const COURSE_CITATION_MAP = [
    { match: ['1-ME200-by-Herman/', '0-mechEng/me200.html'], hub: ['0-mechEng/me200.html', '1-ME200-by-Herman/index.html'], title: 'ME 200: Thermodynamics I' },
    { match: ['ME300_Thermodynamics_II/', '0-mechEng/me300.html'], hub: ['0-mechEng/me300.html', 'ME300_Thermodynamics_II/index.html'], title: 'ME 300: Thermodynamics II' },
    { match: ['3-Fundamental_python-for-ME/', 'course-3-python-me.html'], hub: ['course-3-python-me.html', '3-Fundamental_python-for-ME/index.html'], title: 'Fundamental Python for Mechanical Engineers' },
    { match: ['Renewable_Energy_I_Solar_Thermal_Engineering/', 'course-5-solar-thermal.html'], hub: ['course-5-solar-thermal.html', 'Renewable_Energy_I_Solar_Thermal_Engineering/index.html'], title: 'Renewable Energy I: Solar Thermal Engineering' },
    { match: ['1-Fundamental_Python_for_Environmental_Eng_Students/', 'course-1-python-env.html'], hub: ['course-1-python-env.html', '1-Fundamental_Python_for_Environmental_Eng_Students/index.html'], title: 'Fundamental Python for Environmental Engineers and Scientists' },
    { match: ['Course_1_Undergraduate_Fundamentals_of_LCA/'], hub: ['Course_1_Undergraduate_Fundamentals_of_LCA/index.html'], title: 'Life Cycle Assessment I: Undergraduate Fundamentals of LCA' },
    { match: ['Course_2_Graduate_Computational_and_Advanced_LCA'], hub: ['Course_2_Graduate_Computational_and_Advanced_LCA_updated/index.html', 'Course_2_Graduate_Computational_and_Advanced_LCA/index.html'], title: 'Life Cycle Assessment II: Graduate Computational and Advanced LCA' },
    { match: ['course-2-lca.html'], hub: ['course-2-lca.html'], title: 'Life Cycle Assessment (LCA): Undergraduate and Graduate Tracks' },
    { match: ['PreCalculus_and_Calculus_I_for_Engineering_and_Science_Students/', 'course-1-math.html'], hub: ['course-1-math.html', 'PreCalculus_and_Calculus_I_for_Engineering_and_Science_Students/index.html'], title: 'Pre-Calculus and Calculus I for Engineering and Science Students' },
    { match: ['Heat_and_Mass_Transfer/', 'course-2-heat-transfer.html'], hub: ['Heat_and_Mass_Transfer/index.html', 'course-2-heat-transfer.html'], title: 'Heat and Mass Transfer' },
    { match: ['Fluid_Mechanics/', 'course-6-fluid-mechanics.html'], hub: ['course-6-fluid-mechanics.html', 'Fluid_Mechanics/index.html'], title: 'Fluid Mechanics' },
    { match: ['course-4-kilojoule.html'], hub: ['course-4-kilojoule.html'], title: 'Computational Thermodynamics with kilojoule' },
    { match: ['professional/12-student-web-training/'], hub: ['professional/12-student-web-training/index.html'], title: 'Personal Website, Dynamic CV & Photo Portfolio' },
    { match: ['professional/aaarcc/'], hub: ['professional/aaarcc/index.html'], title: 'AAARCC Creative Multimedia & Programs' },
    { match: ['professional/'], hub: ['professional/index.html'], title: 'Professional & Career Development Courses' }
  ];

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function formatLongDate(d) {
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function cleanTitle(s) {
    const TEX = { int: '∫', oint: '∮', sum: 'Σ', prod: 'Π', Delta: 'Δ', delta: 'δ', alpha: 'α', beta: 'β', gamma: 'γ', eta: 'η', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', omega: 'ω', nabla: '∇', partial: '∂', infty: '∞', cdot: '·', times: '×', le: '≤', ge: '≥', approx: '≈', to: '→', rightarrow: '→' };
    return (s || '')
      .replace(/\$\$?([^$]+)\$\$?/g, (_, tex) => tex)            // drop $...$ / $$...$$ delimiters
      .replace(/\\[()[\]]/g, '')                                 // drop \( \) \[ \] delimiters
      .replace(/\\([A-Za-z]+)/g, (m, cmd) => TEX[cmd] || '')    // \int -> ∫, unknown commands removed
      .replace(/[{}^_]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/[\s.:;,–—-]+$/, '')
      .trim();
  }

  function injectCitationFooter(prefix) {
    if (document.querySelector('.page-citation-footer')) return;

    // Canonical public URL of this page (works on localhost, file:// and GitHub Pages)
    const here = window.location.href.split('#')[0].split('?')[0];
    let rootHref;
    try { rootHref = new URL(prefix || './', here).href; } catch (e) { rootHref = here; }
    const relPath = here.startsWith(rootHref) ? here.slice(rootHref.length) : '';
    const canonicalUrl = SITE_BASE_URL + relPath.replace(/(^|\/)index\.html$/, '$1');

    // Automatic last-updated date (server Last-Modified header / file timestamp)
    let updated = new Date(document.lastModified);
    if (isNaN(updated.getTime())) updated = new Date();
    const updatedLong = formatLongDate(updated);
    const updatedISO = `${updated.getFullYear()}-${String(updated.getMonth() + 1).padStart(2, '0')}-${String(updated.getDate()).padStart(2, '0')}`;
    const apaDate = `${updated.getFullYear()}, ${updated.toLocaleDateString('en-US', { month: 'long' })} ${updated.getDate()}`;
    const retrieved = formatLongDate(new Date());

    // Page & course titles
    const layoutMain = document.querySelector('.book-layout main, .book-layout .main-content');
    const h1 = (layoutMain || document).querySelector('main h1, h1');
    const docTitle = cleanTitle((document.title || '').split('|')[0]);
    const isSiteHome = relPath === '' || relPath === 'index.html';
    const pageTitle = isSiteHome
      ? 'Academic profile, engineering course portal, and portfolio'
      : (cleanTitle(h1 ? h1.textContent : '') || docTitle || 'Mukhamad Suhermanto');
    const course = COURSE_CITATION_MAP.find(c => c.match.some(m => relPath.includes(m)));
    const isCourseRoot = course && (course.hub.some(h => relPath.endsWith(h)) || relPath.endsWith(course.match[0]));

    let citeHTML, citeText;
    const head = `${CITATION_AUTHOR} (${apaDate}).`;
    const tail = `Retrieved ${retrieved}, from ${canonicalUrl}`;
    if (course && isCourseRoot) {
      citeText = `${head} ${course.title} [Open courseware]. ${tail}`;
      citeHTML = `${escapeHTML(head)} <em>${escapeHTML(course.title)}</em> [Open courseware]. ${escapeHTML(tail)}`;
    } else if (course) {
      citeText = `${head} ${pageTitle}. In ${course.title} [Open courseware]. ${tail}`;
      citeHTML = `${escapeHTML(head)} ${escapeHTML(pageTitle)}. In <em>${escapeHTML(course.title)}</em> [Open courseware]. ${escapeHTML(tail)}`;
    } else {
      const kind = relPath.startsWith('blogs/') ? ' [Blog]' : '';
      citeText = `${head} ${pageTitle}${kind}. ${tail}`;
      citeHTML = `${escapeHTML(head)} <em>${escapeHTML(pageTitle)}</em>${kind}. ${escapeHTML(tail)}`;
    }

    const section = document.createElement('section');
    section.className = 'page-citation-footer tex2jax_ignore mathjax_ignore';
    section.setAttribute('aria-label', 'How to cite this page and last updated date');
    section.innerHTML = `
      <div class="citation-inner">
        <div class="citation-head">
          <span class="citation-label">📚 Cite this page (APA 7th edition)</span>
          <button type="button" class="citation-copy-btn" aria-label="Copy APA citation">📋 Copy</button>
        </div>
        <div class="citation-box" role="textbox" aria-readonly="true" tabindex="0">${citeHTML}</div>
        <p class="citation-note">${course ? `Course: <strong>${escapeHTML(course.title)}</strong> · ` : ''}Italics are preserved when pasting into Word or Google Docs.</p>
        <p class="page-updated">🕒 Last updated: <time datetime="${updatedISO}">${updatedLong}</time></p>
      </div>
    `;

    const copyBtn = section.querySelector('.citation-copy-btn');
    copyBtn.addEventListener('click', async () => {
      try {
        if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
          await navigator.clipboard.write([new ClipboardItem({
            'text/plain': new Blob([citeText], { type: 'text/plain' }),
            'text/html': new Blob([citeHTML], { type: 'text/html' })
          })]);
        } else {
          await navigator.clipboard.writeText(citeText);
        }
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = citeText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyBtn.classList.add('copied');
      copyBtn.textContent = '✓ Copied!';
      setTimeout(() => { copyBtn.classList.remove('copied'); copyBtn.textContent = '📋 Copy'; }, 2000);
    });

    // Placement: very bottom of the readable content area
    if (layoutMain) {
      layoutMain.appendChild(section);
    } else {
      const footer = document.querySelector('footer.site-footer');
      if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(section, footer.nextSibling);
      } else {
        document.body.appendChild(section);
      }
    }
  }

  let siteInitialized = false;
  function initGlobalSite() {
    if (siteInitialized) return;
    siteInitialized = true;
    const prefix = getRootPrefix();

    // 2. Inject or upgrade persistent `.site-header` at the very top of <body>
    let headerEl = document.querySelector('.site-header');
    if (!headerEl) {
      headerEl = document.createElement('header');
      headerEl.className = 'site-header';
      document.body.insertBefore(headerEl, document.body.firstChild);
    }
    headerEl.innerHTML = buildGlobalHeaderHTML(prefix);

    // 3. Theme Toggle Binding (Synchronized across all pages & course sidebars)
    const themeBtn = document.getElementById('theme-toggle-btn');
    const sidebarThemeBtn = document.getElementById('theme-toggle');

    function updateThemeLabels(theme) {
      if (themeBtn) {
        themeBtn.innerHTML = theme === 'dark'
          ? '<span aria-hidden="true">☀️</span> <span>Light</span>'
          : '<span aria-hidden="true">🌙</span> <span>Dark</span>';
      }
      if (sidebarThemeBtn) {
        sidebarThemeBtn.innerHTML = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
      }
    }
    updateThemeLabels(document.documentElement.getAttribute('data-theme') || 'light');

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('suhermantom-theme', next);
        localStorage.setItem('thermo-theme', next);
        updateThemeLabels(next);
      });
    }

    // 4. Multi-Level Dropdown, Sub-Menu & Week Sub-Sub-Menu Logic
    const dropdownToggles = headerEl.querySelectorAll('[data-dropdown-toggle]');
    const submenuToggles = headerEl.querySelectorAll('[data-submenu-toggle]');
    const subSubmenuItems = headerEl.querySelectorAll('.dropdown-sub-submenu');
    const subSubmenuToggles = headerEl.querySelectorAll('[data-subsubmenu-toggle]');

    function adjustFlyoutPosition(subSubLi) {
      const list = subSubLi.querySelector('.dropdown-sub-submenu-list');
      const row = subSubLi.querySelector('.dropdown-sub-row');
      if (!list || !row) return;
      if (window.innerWidth <= 860) {
        subSubLi.classList.remove('flip-left');
        list.style.top = '';
        return;
      }
      subSubLi.classList.remove('flip-left');
      list.style.top = '-0.45rem';

      const rowRect = row.getBoundingClientRect();
      const listWidth = Math.max(list.offsetWidth || 285, 285);
      if (rowRect.right + listWidth + 16 > window.innerWidth) {
        subSubLi.classList.add('flip-left');
      }

      const listHeight = Math.min(list.scrollHeight || 400, Math.min(window.innerHeight * 0.76, 600));
      const overflowBottom = (rowRect.top - 7 + listHeight) - (window.innerHeight - 12);
      if (overflowBottom > 0) {
        const shiftUp = Math.min(overflowBottom, Math.max(0, rowRect.top - 84));
        list.style.top = `calc(-0.45rem - ${Math.round(shiftUp)}px)`;
      }
    }

    function closeSubSubmenus(scope = headerEl) {
      scope.querySelectorAll('.dropdown-sub-submenu.open').forEach(el => {
        el.classList.remove('open');
        const btn = el.querySelector('[data-subsubmenu-toggle]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    function closeAllDropdowns() {
      headerEl.querySelectorAll('.nav-item-dropdown.open').forEach(el => {
        el.classList.remove('open');
        const btn = el.querySelector('[data-dropdown-toggle]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      headerEl.querySelectorAll('.dropdown-submenu.open').forEach(el => {
        el.classList.remove('open');
        const btn = el.querySelector('[data-submenu-toggle]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      closeSubSubmenus();
    }

    dropdownToggles.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const parentLi = btn.closest('.nav-item-dropdown');
        const wasOpen = parentLi.classList.contains('open');
        closeAllDropdowns();
        if (!wasOpen) {
          parentLi.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    submenuToggles.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const parentSub = btn.closest('.dropdown-submenu');
        const wasOpen = parentSub.classList.contains('open');
        parentSub.parentElement.querySelectorAll('.dropdown-submenu.open').forEach(sib => {
          sib.classList.remove('open');
          const sibBtn = sib.querySelector('[data-submenu-toggle]');
          if (sibBtn) sibBtn.setAttribute('aria-expanded', 'false');
          closeSubSubmenus(sib);
        });
        if (!wasOpen) {
          parentSub.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    subSubmenuItems.forEach(li => {
      li.addEventListener('mouseenter', () => adjustFlyoutPosition(li));
    });

    subSubmenuToggles.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const parentSubSub = btn.closest('.dropdown-sub-submenu');
        const wasOpen = parentSubSub.classList.contains('open');
        parentSubSub.parentElement.querySelectorAll('.dropdown-sub-submenu.open').forEach(sib => {
          sib.classList.remove('open');
          const sibBtn = sib.querySelector('[data-subsubmenu-toggle]');
          if (sibBtn) sibBtn.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          adjustFlyoutPosition(parentSubSub);
          parentSubSub.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!headerEl.contains(e.target)) {
        closeAllDropdowns();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns();
      }
    });

    // 5. Mobile Hamburger Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    if (mobileMenuBtn && navLinks) {
      mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navLinks.classList.toggle('open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        mobileMenuBtn.innerHTML = isOpen ? '✕' : '☰';
        if (!isOpen) closeAllDropdowns();
      });

      document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && e.target !== mobileMenuBtn) {
          navLinks.classList.remove('open');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
          mobileMenuBtn.innerHTML = '☰';
          closeAllDropdowns();
        }
      });
    }

    // 6. Interactive CV Tabs (HTML Preview vs Embedded PDF Viewer)
    const tabBtns = document.querySelectorAll('[data-cv-tab]');
    const tabPanes = document.querySelectorAll('[data-cv-pane]');
    function activateCvTab(targetName) {
      if (tabBtns.length === 0) return;
      tabBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-cv-tab') === targetName));
      tabPanes.forEach(p => p.classList.toggle('active', p.getAttribute('data-cv-pane') === targetName));
    }
    if (tabBtns.length > 0) {
      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => activateCvTab(btn.getAttribute('data-cv-tab')));
      });
    }

    headerEl.querySelectorAll('[data-activate-cv-tab]').forEach(link => {
      link.addEventListener('click', () => {
        const targetTab = link.getAttribute('data-activate-cv-tab');
        activateCvTab(targetTab);
        closeAllDropdowns();
      });
    });

    // 7. Course / Lecture Search Filter (if present on course pages)
    const courseSearch = document.getElementById('course-search-input');
    if (courseSearch) {
      const searchableCards = document.querySelectorAll('[data-searchable]');
      courseSearch.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        searchableCards.forEach(card => {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(q) ? '' : 'none';
        });
      });
    }

    // 7b. APA citation box + automatic last-updated date at the very bottom of every page
    injectCitationFooter(prefix);

    // 8. Global Code Copy Button Injection (for any page outside ME 200 chapters that has <pre> code blocks)
    const allPreBlocks = document.querySelectorAll('pre:not(.text)');
    allPreBlocks.forEach(pre => {
      if (pre.closest('div.sourceCode')?.querySelector('.code-copy-btn')) return;
      if (pre.querySelector('.code-copy-btn') || pre.querySelector('.global-copy-btn')) return;

      const targetContainer = pre.closest('div.sourceCode') || pre;
      const codeEl = pre.querySelector('code') || pre;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'global-copy-btn';
      btn.setAttribute('aria-label', 'Copy code to clipboard');
      btn.innerHTML = '📋 Copy';

      btn.addEventListener('click', async () => {
        const rawText = (codeEl.innerText || codeEl.textContent || '').trim();
        try {
          await navigator.clipboard.writeText(rawText);
        } catch (err) {
          const ta = document.createElement('textarea');
          ta.value = rawText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        btn.classList.add('copied');
        btn.innerHTML = '✓ Copied!';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '📋 Copy';
        }, 2000);
      });

      targetContainer.appendChild(btn);
    });
  }

  if (document.readyState !== 'loading' || (document.currentScript && document.body && document.body.contains(document.currentScript))) {
    initGlobalSite();
  } else {
    document.addEventListener('DOMContentLoaded', initGlobalSite);
  }
})();
