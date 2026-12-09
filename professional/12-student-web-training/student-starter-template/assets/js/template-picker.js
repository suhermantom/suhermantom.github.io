/**
 * Template Showroom (preview only).
 * Adds a "Template" dropdown at the bottom-right so you can try every look instantly.
 * To make a template PERMANENT: edit the <link id="theme-css"> line in index.html AND creative/index.html.
 * When you are happy, delete the <script ...template-picker.js> line to remove this dropdown.
 */
(function () {
  const link = document.getElementById('theme-css');
  if (!link) return;
  const base = link.getAttribute('href').replace(/[^\/]+\.css$/, '');
  const fileDefault = link.getAttribute('href');
  const names = { classic: 'Classic Sky', minimal: 'Minimal Editorial', midnight: 'Midnight Tech', sunset: 'Warm Sunset', forest: 'Forest Green' };
  const saved = sessionStorage.getItem('template-preview');
  if (saved) link.setAttribute('href', base + saved + '.css');

  document.addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:9999;background:#111;color:#fff;padding:8px 12px;border-radius:10px;font:600 13px sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.35)';
    const sel = document.createElement('select');
    sel.style.cssText = 'margin-left:6px;font:inherit;padding:2px 4px;border-radius:6px';
    sel.innerHTML = '<option value="">Default (from file)</option>' +
      Object.keys(names).map(k => '<option value="' + k + '">' + names[k] + '</option>').join('');
    sel.value = saved || '';
    sel.addEventListener('change', () => {
      if (sel.value) { sessionStorage.setItem('template-preview', sel.value); link.setAttribute('href', base + sel.value + '.css'); }
      else { sessionStorage.removeItem('template-preview'); link.setAttribute('href', fileDefault); }
    });
    box.append('Template (preview):', sel);
    document.body.appendChild(box);
  });
})();