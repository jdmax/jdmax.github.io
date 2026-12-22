/*
  jdmax pages — light/dark switching for every site under jmaxwell.org
  Master copy: https://github.com/jdmax/jdmax.github.io/blob/main/theme.js

  Load in <head>, right after theme.css and without defer or async, so a saved
  choice is applied before the page paints:
    <script src="https://jmaxwell.org/theme.js"></script>

  - The visitor's choice is saved as "jdmax-theme" in localStorage. Every site
    shares the jmaxwell.org origin, so the choice follows them between sites.
  - Without a saved choice the page opens in the theme named on <html> with
    data-default-theme="dark" or "light", the theme the site had before it
    took on this look, or follows the system setting when there is none.
  - If the page has a .site-footer and no .theme-toggle anywhere, a button is
    added on its own line at the end of the footer. A site may instead place
    its own <button class="theme-toggle" type="button"></button>.
  - Code that draws its own colors (canvas, Plotly, SVG built in script) can
    listen for the change and redraw:
      document.addEventListener('jdmax:themechange', e => redraw(e.detail.theme));
    and read colors with getComputedStyle(document.documentElement).getPropertyValue('--accent').
*/
(function () {
  var KEY = 'jdmax-theme';
  var root = document.documentElement;

  // 1. Before paint: apply a saved choice.
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (e) {}
  // 1b. No saved choice: the site's own default, if it names one.
  if (!root.dataset.theme) {
    var def = root.getAttribute('data-default-theme');
    if (def === 'light' || def === 'dark') root.dataset.theme = def;
  }

  var sys = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

  function current() {
    return root.dataset.theme || (sys && sys.matches ? 'dark' : 'light');
  }

  function announce() {
    document.dispatchEvent(new CustomEvent('jdmax:themechange', { detail: { theme: current() } }));
  }

  function label(btn) {
    var dark = current() === 'dark';
    btn.textContent = dark ? '\u25D0 Light' : '\u25D1 Dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  function set(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    document.querySelectorAll('.theme-toggle').forEach(label);
    announce();
  }

  // Small API for site scripts.
  window.jdmaxTheme = { current: current, set: set };

  // 2. After the page loads: find or add the button, wire it up.
  function init() {
    var footer = document.querySelector('.site-footer');
    if (footer && !document.querySelector('.theme-toggle')) {
      var p = document.createElement('p');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'theme-toggle';
      p.appendChild(b);
      footer.appendChild(p);
    }
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      label(btn);
      btn.addEventListener('click', function () { set(current() === 'dark' ? 'light' : 'dark'); });
    });
    if (sys) {
      var onSys = function () {
        if (!root.dataset.theme) {
          document.querySelectorAll('.theme-toggle').forEach(label);
          announce();
        }
      };
      if (sys.addEventListener) sys.addEventListener('change', onSys);
      else if (sys.addListener) sys.addListener(onSys);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
