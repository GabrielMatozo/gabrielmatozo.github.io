(function () {
  'use strict';

  var saved = null;
  try {
    saved = localStorage.getItem('gm-theme');
  } catch (e) {
    saved = null;
  }

  var prefersLight =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  var theme = saved === 'light' || (!saved && prefersLight) ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', theme);

  var metaTheme = document.getElementById('meta-theme-color');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#f6f7f8' : '#0b0d12');
  }
})();
