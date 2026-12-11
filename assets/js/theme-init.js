(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var savedTheme = null;
  var savedLang = null;
  try {
    savedTheme = localStorage.getItem('gm-theme');
    savedLang = localStorage.getItem('portfolio-lang');
  } catch (e) {
    savedTheme = null;
    savedLang = null;
  }

  var prefersLight =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  var theme = savedTheme === 'light' || (!savedTheme && prefersLight) ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', theme);

  var metaTheme = document.getElementById('meta-theme-color');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#f6f7f8' : '#0b0d12');
  }

  var langMap = { pt: 'pt-BR', en: 'en', es: 'es' };
  var queryLang = '';
  try {
    queryLang = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
  } catch (e) {
    queryLang = '';
  }

  var browserLang = (navigator.language || '').toLowerCase().split('-')[0];
  var resolvedLang = langMap[queryLang]
    ? queryLang
    : langMap[savedLang]
      ? savedLang
      : langMap[browserLang]
        ? browserLang
        : 'pt';

  document.documentElement.lang = langMap[resolvedLang];
})();
