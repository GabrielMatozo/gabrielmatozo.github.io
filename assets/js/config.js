(() => {
  'use strict';

  function safeGet(key, area = 'local') {
    try {
      const store = area === 'session' ? window.sessionStorage : window.localStorage;
      return store.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, value, area = 'local') {
    try {
      const store = area === 'session' ? window.sessionStorage : window.localStorage;
      store.setItem(key, value);
    } catch (e) {
      /* ignore restricted storage */
    }
  }

  window.PORTFOLIO_CONFIG = {
    cvUrls: {
      pt: '/assets/docs/gabriel-matozo-cv.pdf',
      en: '/assets/docs/gabriel-matozo-cv-en.pdf',
      es: '/assets/docs/gabriel-matozo-cv-es.pdf'
    },
    cvFilenames: {
      pt: 'gabriel-matozo-cv.pdf',
      en: 'gabriel-matozo-cv-en.pdf',
      es: 'gabriel-matozo-cv-es.pdf'
    },
    githubUser: 'GabrielMatozo',
    reposSnapshotUrl: '/assets/data/repos.json',
    formspreeUrl: 'https://formspree.io/f/myklyogo',
    email: 'contato.gmatozo@gmail.com',
    githubUrl: 'https://github.com/GabrielMatozo',
    linkedinUrl: 'https://www.linkedin.com/in/gabrielmatozo/',
    themeColors: {
      dark: '#0b0d12',
      light: '#f6f7f8'
    },
    storage: {
      get: safeGet,
      set: safeSet
    }
  };
})();
