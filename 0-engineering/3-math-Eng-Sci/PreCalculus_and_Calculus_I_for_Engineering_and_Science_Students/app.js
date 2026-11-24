// ME 200 Web Book Interactive Features
document.addEventListener('DOMContentLoaded', () => {
  // 1. Reading Progress Bar
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      progressBar.style.width = scrolled + '%';
    });
  }

  // 2. Dark Mode Toggle (Synced with global site theme)
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('suhermantom-theme') || localStorage.getItem('thermo-theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('suhermantom-theme', next);
      localStorage.setItem('thermo-theme', next);
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeBtn) return;
    themeBtn.innerHTML = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }

  // 3. Live Sidebar Search Filter
  const searchInput = document.getElementById('sidebar-search-input');
  const navItems = document.querySelectorAll('.nav-item');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      navItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(q)) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // 4. Mobile Sidebar Drawer Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const sidebar = document.querySelector('.sidebar');
  if (mobileBtn && sidebar) {
    mobileBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
    // Close sidebar on clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (sidebar.classList.contains('open') && 
          !sidebar.contains(e.target) && 
          e.target !== mobileBtn) {
        sidebar.classList.remove('open');
      }
    });
  }

  // 5. Copy Code Buttons on all Code Blocks
  const codeContainers = document.querySelectorAll('div.sourceCode, pre:not(.text)');
  codeContainers.forEach(container => {
    // Avoid duplicate copy buttons if pre is inside div.sourceCode
    if (container.tagName === 'PRE' && container.closest('div.sourceCode')) return;
    if (container.querySelector('.code-copy-btn')) return;

    const codeEl = container.querySelector('code') || container;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.setAttribute('aria-label', 'Copy code to clipboard');
    btn.innerHTML = '📋 Copy';

    btn.addEventListener('click', async () => {
      const rawText = codeEl.innerText || codeEl.textContent || '';
      try {
        await navigator.clipboard.writeText(rawText.trim());
        btn.classList.add('copied');
        btn.innerHTML = '✓ Copied!';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '📋 Copy';
        }, 2000);
      } catch (err) {
        // Fallback for older browsers / file:// protocol
        const ta = document.createElement('textarea');
        ta.value = rawText.trim();
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        btn.classList.add('copied');
        btn.innerHTML = '✓ Copied!';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '📋 Copy';
        }, 2000);
      }
    });

    container.appendChild(btn);
  });
});
