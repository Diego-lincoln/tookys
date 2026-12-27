/* TOOKYS — appearance preference only. No profile, network or database changes. */
(() => {
  'use strict';
  const key = 'tookys-ui-theme';
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const darkMeta = meta?.getAttribute('content') || '#10141d';
  function storedTheme() {
    try { return localStorage.getItem(key) === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  }
  let theme = storedTheme();

  function refreshButton() {
    const btn = document.getElementById('tkThemeToggle');
    const status = document.getElementById('tkThemeStatus');
    if (!btn || !status || typeof T !== 'function') return;
    const light = theme === 'light';
    btn.textContent = T(light ? 'Ativar modo escuro' : 'Ativar modo claro');
    status.textContent = T(light ? 'Modo claro' : 'Modo escuro');
  }

  function apply(themeValue, persist = false) {
    theme = themeValue === 'light' ? 'light' : 'dark';
    if (theme === 'light') root.setAttribute('data-tookys-theme', 'light');
    else root.removeAttribute('data-tookys-theme');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f8fa' : darkMeta);
    if (persist) {
      try { localStorage.setItem(key, theme); } catch {}
    }
    refreshButton();
  }

  // The head script restores the appearance before the first page render.
  apply(theme);

  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(storedTheme());
  });

  function install() {
    if (typeof renderSettings !== 'function' || typeof I18N === 'undefined' || typeof T !== 'function') return;
    Object.assign(I18N, {
      'Aparência': ['Appearance', 'Apariencia', 'Оформление', '外观'],
      'Modo claro': ['Light mode', 'Modo claro', 'Светлый режим', '浅色模式'],
      'Modo escuro': ['Dark mode', 'Modo oscuro', 'Тёмный режим', '深色模式'],
      'Ativar modo claro': ['Switch to light mode', 'Activar modo claro', 'Включить светлый режим', '切换到浅色模式'],
      'Ativar modo escuro': ['Switch to dark mode', 'Activar modo oscuro', 'Включить тёмный режим', '切换到深色模式']
    });

    function mount(main) {
      if (!main || main.querySelector('#tkAppearanceCard')) return;
      const card = document.createElement('section');
      card.className = 'card panel';
      card.id = 'tkAppearanceCard';
      card.setAttribute('aria-labelledby', 'tkAppearanceTitle');
      card.innerHTML = '<h2 id="tkAppearanceTitle"></h2><div class="tk-appearance-row"><p class="sub" id="tkThemeStatus" role="status"></p><button class="secondary" id="tkThemeToggle" type="button"></button></div>';
      card.querySelector('#tkAppearanceTitle').textContent = T('Aparência');
      card.querySelector('#tkThemeToggle').addEventListener('click', () => apply(theme === 'light' ? 'dark' : 'light', true));
      const heading = main.querySelector('.sectionhead');
      if (heading) heading.after(card); else main.prepend(card);
      refreshButton();
    }

    // Compose with all existing Settings extensions, without modifying them.
    const before = renderSettings;
    renderSettings = function(main, ...args) {
      const result = before.call(this, main, ...args);
      mount(main);
      return result;
    };
    if (typeof current !== 'undefined' && current === 'settings') mount(document.getElementById('content'));
  }

  // This script runs in the head; all existing defer scripts run before this event.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once:true});
  else install();
})();
