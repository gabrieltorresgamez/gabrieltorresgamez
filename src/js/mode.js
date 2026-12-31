// Runs before first paint: picks the theme, then desktop or stacked layout and whether to show the boot sequence.
(function () {
  var root = document.documentElement;
  var dark = matchMedia('(prefers-color-scheme: dark)');
  var more = matchMedia('(prefers-contrast: more)');
  function applyTheme() {
    var scheme = dark.matches ? 'dark' : 'light';
    var hc = more.matches ? 'hc-' : '';
    root.dataset.theme = hc + scheme;
    root.style.colorScheme = scheme;
    // The terminal and boot screen are dark in every theme. Their children only, so window edges follow the page.
    document.querySelectorAll('.term > *, .boot').forEach(function (el) { el.dataset.theme = hc + 'dark'; });
  }
  applyTheme();
  dark.addEventListener('change', applyTheme);
  more.addEventListener('change', applyTheme);
  addEventListener('DOMContentLoaded', applyTheme);
  if (document.currentScript.hasAttribute('data-theme-only')) return; // the privacy page is always stacked

  var c = document.documentElement.classList;
  c.add('js');
  if (matchMedia('(min-width: 900px) and (min-height: 560px) and (pointer: fine)').matches) c.add('os');
  try {
    if (!sessionStorage.getItem('booted') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem('booted', '1');
      c.add('booting');
    }
  } catch (e) { /* storage blocked: skip the boot sequence */ }
  // If os.js failed to load or crashed, fall back to the stacked page so the content stays reachable.
  addEventListener('load', function () { if (!c.contains('ready')) c.remove('os'); });
})();
