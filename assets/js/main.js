(() => {
  'use strict';

  const THEME_KEY = 'gm-theme';
  const MOBILE_BREAKPOINT = 920;
  const cfg = window.PORTFOLIO_CONFIG || {};
  const storage = cfg.storage || {
    get(key, area = 'local') {
      try {
        return (area === 'session' ? window.sessionStorage : window.localStorage).getItem(key);
      } catch (e) {
        return null;
      }
    },
    set(key, value, area = 'local') {
      try {
        (area === 'session' ? window.sessionStorage : window.localStorage).setItem(key, value);
      } catch (e) {
        /* ignore restricted storage */
      }
    }
  };

  const navToggle = document.getElementById('nav-toggle');
  const navDrawer = document.getElementById('nav-drawer');
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const langSelect = document.getElementById('lang-select');
  const themeToggle = document.getElementById('theme-toggle');
  const backToTop = document.getElementById('back-to-top');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const toastEl = document.getElementById('toast');
  const cmdKbd = document.getElementById('cmd-kbd');

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function t(key) {
    return window.i18n ? window.i18n.t(key) : key;
  }

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[-_./]+/g, ' ')
      .trim();
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  function withViewTransition(fn) {
    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
      try {
        const vt = document.startViewTransition(fn);
        if (vt && vt.ready && typeof vt.ready.catch === 'function') vt.ready.catch(() => {});
        if (vt && vt.finished && typeof vt.finished.catch === 'function') vt.finished.catch(() => {});
      } catch (e) {
        fn();
      }
    } else {
      fn();
    }
  }

  // OS-aware shortcut label (exclude iPhone/iPad/iPod)
  if (cmdKbd) {
    const uaDataPlatform = navigator.userAgentData && navigator.userAgentData.platform;
    const ua = navigator.userAgent || '';
    const isAppleMobile = /iphone|ipad|ipod/i.test(ua);
    const isMac = uaDataPlatform
      ? /mac/i.test(uaDataPlatform)
      : !isAppleMobile && /macintosh|mac os x/i.test(ua);
    cmdKbd.textContent = isMac ? '⌘K' : 'Ctrl K';
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(t('toast_copied'));
        return true;
      }
    } catch (e) {
      /* fallback below */
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus({ preventScroll: true });
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    ta.remove();
    showToast(t(ok ? 'toast_copied' : 'toast_copy_error'));
    return ok;
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    let resetTimer = null;
    btn.dataset.copied = 'false';

    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      const copied = await copyText(value);
      if (!copied) return;
      const labelEl = btn.querySelector('.copy-hint') || btn;
      btn.dataset.copied = 'true';
      labelEl.textContent = t('action_copied');
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.dataset.copied = 'false';
        labelEl.textContent = t('action_copy');
      }, 1800);
    });
  });

  document.addEventListener('portfolio:langchange', () => {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      const labelEl = btn.querySelector('.copy-hint') || btn;
      labelEl.textContent = t(btn.dataset.copied === 'true' ? 'action_copied' : 'action_copy');
    });
  });

  // Language selector
  if (langSelect && window.i18n) {
    langSelect.value = window.i18n.getLanguage();
    langSelect.addEventListener('change', (e) => {
      window.i18n.setLanguage(e.target.value);
    });
    document.addEventListener('portfolio:langchange', (e) => {
      if (e.detail && e.detail.lang) {
        langSelect.value = e.detail.lang;
      }
    });
  }

  // Theme toggle with View Transitions API + mobile browser theme-color sync
  function syncThemeColorMeta(theme) {
    const metaTheme = document.getElementById('meta-theme-color');
    const colors = cfg.themeColors || { dark: '#0b0d12', light: '#f6f7f8' };
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? colors.light : colors.dark);
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    withViewTransition(() => {
      document.documentElement.setAttribute('data-theme', next);
      syncThemeColorMeta(next);
      storage.set(THEME_KEY, next, 'local');
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  if (window.matchMedia) {
    const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleSchemeChange = (e) => {
      if (storage.get(THEME_KEY, 'local')) return;
      const next = e.matches ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      syncThemeColorMeta(next);
    };
    if (typeof colorSchemeQuery.addEventListener === 'function') {
      colorSchemeQuery.addEventListener('change', handleSchemeChange);
    }
  }

  // Interactive Blueprint Tabs (progressive enhancement: panels start visible without JS)
  const bpTabs = Array.from(document.querySelectorAll('.blueprint__node[role="tab"]'));
  const bpPanels = Array.from(document.querySelectorAll('.blueprint__panel[role="tabpanel"]'));

  function selectBlueprintTab(index, moveFocus = false) {
    bpTabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('blueprint__node--active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (bpPanels[i]) bpPanels[i].hidden = !active;
    });
    if (moveFocus && bpTabs[index]) {
      bpTabs[index].focus();
    }
  }

  if (bpTabs.length > 0) {
    selectBlueprintTab(0);
    bpTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectBlueprintTab(idx));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          selectBlueprintTab((idx + 1) % bpTabs.length, true);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          selectBlueprintTab((idx - 1 + bpTabs.length) % bpTabs.length, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          selectBlueprintTab(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          selectBlueprintTab(bpTabs.length - 1, true);
        }
      });
    });
  }

  // Automatic GitHub Public Repositories (static snapshot + session cache + live refresh)
  const projectsGrid = document.getElementById('projects-grid');

  function sanitizeUrl(url) {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
    } catch (e) {
      return '';
    }
  }

  function normalizeRepos(rawRepos, owner) {
    const ownerLower = String(owner || '').toLowerCase();
    const portfolioName = `${ownerLower}.github.io`;
    const clean = (Array.isArray(rawRepos) ? rawRepos : [])
      .filter((r) => r && !r.fork && !r.archived && !r.private)
      .filter((r) => String(r.name || '').toLowerCase() !== ownerLower)
      .map((r) => {
        const pushedFull = String(r.pushed_at || r.updated_at || '');
        return {
          name: String(r.name || ''),
          html_url: sanitizeUrl(r.html_url || ''),
          homepage: r.homepage ? sanitizeUrl(r.homepage) : '',
          description: String(r.description || '').trim(),
          language: String(r.language || ''),
          topics: Array.isArray(r.topics) ? r.topics.slice(0, 5).map(String) : [],
          stargazers_count: Number(r.stargazers_count) || 0,
          forks_count: Number(r.forks_count) || 0,
          pushed_at: pushedFull.slice(0, 10),
          _pushed_full: pushedFull
        };
      });

    const others = clean
      .filter((r) => r.name.toLowerCase() !== portfolioName)
      .sort(
        (a, b) =>
          (b.stargazers_count - a.stargazers_count) ||
          b._pushed_full.localeCompare(a._pushed_full) ||
          a.name.localeCompare(b.name)
      );
    const siteRepo = clean.filter((r) => r.name.toLowerCase() === portfolioName);
    return others
      .concat(siteRepo)
      .slice(0, 6)
      .map(({ _pushed_full, ...rest }) => rest);
  }

  let loadedRepos = null;
  let lastReposHash = '';

  function formatRepoCount(count, oneKey, manyKey) {
    return `${count} ${t(count === 1 ? oneKey : manyKey)}`;
  }

  function renderRepos(repos, force = false) {
    if (!projectsGrid || !Array.isArray(repos) || repos.length === 0) return;
    const nextHash = JSON.stringify(repos);
    if (!force && nextHash === lastReposHash) return;
    lastReposHash = nextHash;
    loadedRepos = repos;
    projectsGrid.dataset.count = String(repos.length);

    const ownerLower = String(cfg.githubUser || '').toLowerCase();
    const portfolioName = `${ownerLower}.github.io`;

    projectsGrid.textContent = '';

    repos.forEach((repo) => {
      const card = document.createElement('article');
      card.className = 'repo-card';

      const head = document.createElement('div');
      head.className = 'repo-card__head';

      if (repo.language) {
        const lang = document.createElement('span');
        lang.className = 'repo-card__lang';
        const dot = document.createElement('span');
        dot.className = 'repo-card__dot';
        dot.setAttribute('data-lang', repo.language);
        dot.setAttribute('aria-hidden', 'true');
        const langText = document.createElement('span');
        langText.textContent = repo.language;
        lang.appendChild(dot);
        lang.appendChild(langText);
        head.appendChild(lang);
      }

      if (repo.pushed_at) {
        const dateEl = document.createElement('span');
        dateEl.className = 'mono-muted';
        dateEl.textContent = repo.pushed_at;
        head.appendChild(dateEl);
      }

      const titleRow = document.createElement('div');
      titleRow.className = 'repo-card__title-row';

      const title = document.createElement('h3');
      title.className = 'repo-card__title';
      if (repo.html_url) {
        const link = document.createElement('a');
        link.href = repo.html_url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = repo.name;
        title.appendChild(link);
      } else {
        const nameSpan = document.createElement('span');
        nameSpan.textContent = repo.name;
        title.appendChild(nameSpan);
      }
      titleRow.appendChild(title);

      if (
        repo.homepage &&
        repo.homepage !== repo.html_url &&
        repo.name.toLowerCase() !== portfolioName
      ) {
        const demoLink = document.createElement('a');
        demoLink.className = 'repo-card__demo';
        demoLink.href = repo.homepage;
        demoLink.target = '_blank';
        demoLink.rel = 'noopener noreferrer';
        demoLink.textContent = t('projects_demo');
        titleRow.appendChild(demoLink);
      }

      const desc = document.createElement('p');
      desc.className = 'repo-card__desc';
      if (repo.name.toLowerCase() === portfolioName) {
        desc.textContent = t('repo_portfolio_desc');
      } else {
        desc.textContent = repo.description || t('projects_no_description');
      }

      card.appendChild(head);
      card.appendChild(titleRow);
      card.appendChild(desc);

      if (repo.stargazers_count > 0 || repo.forks_count > 0) {
        const meta = document.createElement('div');
        meta.className = 'repo-card__meta';
        if (repo.stargazers_count > 0) {
          const stars = document.createElement('span');
          stars.textContent = formatRepoCount(repo.stargazers_count, 'projects_star_one', 'projects_star_many');
          meta.appendChild(stars);
        }
        if (repo.forks_count > 0) {
          const forks = document.createElement('span');
          forks.textContent = formatRepoCount(repo.forks_count, 'projects_fork_one', 'projects_fork_many');
          meta.appendChild(forks);
        }
        card.appendChild(meta);
      }

      if (repo.topics && repo.topics.length > 0) {
        const tags = document.createElement('ul');
        tags.className = 'chip-row';
        repo.topics.forEach((topic) => {
          const li = document.createElement('li');
          li.textContent = topic;
          tags.appendChild(li);
        });
        card.appendChild(tags);
      }

      projectsGrid.appendChild(card);
    });
  }

  async function initProjects() {
    if (!projectsGrid || !cfg.githubUser) return;
    const owner = cfg.githubUser;
    const snapshotUrl = cfg.reposSnapshotUrl;
    const cacheKey = `gh-repos-v3-${owner}`;
    const cacheTtlMs = 15 * 60 * 1000;

    // 1. Check session cache first to avoid unnecessary network fetches
    const rawCache = storage.get(cacheKey, 'session');
    if (rawCache) {
      try {
        const parsed = JSON.parse(rawCache);
        if (parsed && Array.isArray(parsed.repos) && (Date.now() - parsed.ts) < cacheTtlMs) {
          renderRepos(parsed.repos);
          return;
        }
      } catch (e) {
        /* ignore malformed cache */
      }
    }

    // 2. Fast static snapshot (generated by GitHub Actions, zero rate limit)
    if (snapshotUrl) {
      try {
        const snapRes = await fetchWithTimeout(snapshotUrl, {}, 6000);
        if (snapRes.ok) {
          const snap = await snapRes.json();
          const snapRepos = normalizeRepos(snap.repos, owner);
          if (snapRepos.length > 0) renderRepos(snapRepos);
        }
      } catch (e) {
        /* keep pre-rendered HTML */
      }
    }

    // 3. Live GitHub API refresh for newly created public repos
    try {
      const res = await fetchWithTimeout(
        `https://api.github.com/users/${encodeURIComponent(owner)}/repos?type=owner&sort=pushed&per_page=100`,
        {},
        8000
      );
      if (!res.ok) return;
      const data = await res.json();
      const liveRepos = normalizeRepos(data, owner);
      if (liveRepos.length > 0) {
        renderRepos(liveRepos);
        storage.set(cacheKey, JSON.stringify({ ts: Date.now(), repos: liveRepos }), 'session');
      }
    } catch (e) {
      /* silently keep snapshot */
    }
  }

  initProjects();
  document.addEventListener('portfolio:langchange', () => {
    if (loadedRepos) renderRepos(loadedRepos, true);
  });

  // Mobile navigation drawer with accessible focus trap + inert on background
  let closeMenuIfOpen = () => {};
  if (navToggle && navDrawer) {
    const siteHeader = document.getElementById('header');
    const overlay = document.createElement('div');
    overlay.className = 'nav__overlay';
    overlay.setAttribute('aria-hidden', 'true');
    if (siteHeader) {
      siteHeader.appendChild(overlay);
    } else {
      document.body.appendChild(overlay);
    }

    const bgRegions = [
      document.querySelector('main'),
      document.querySelector('footer'),
      backToTop
    ].filter(Boolean);

    let isMenuOpen = false;
    let lastFocused = null;

    const isMobileViewport = () => window.innerWidth <= MOBILE_BREAKPOINT;

    function syncDrawerInert() {
      navDrawer.inert = isMobileViewport() && !isMenuOpen;
    }

    function setBackgroundInert(state) {
      bgRegions.forEach((el) => {
        el.inert = state;
      });
    }

    function getTrapElements() {
      const inside = Array.from(
        navDrawer.querySelectorAll('a[href], button:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      return [navToggle, ...inside];
    }

    function handleKeydown(e) {
      if (e.key === 'Escape') {
        closeMenu();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusable = getTrapElements();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    function updateToggleAria() {
      navToggle.setAttribute('aria-expanded', String(isMenuOpen));
      navToggle.setAttribute('aria-label', t(isMenuOpen ? 'aria_close_menu' : 'aria_open_menu'));
    }

    function openMenu() {
      isMenuOpen = true;
      lastFocused = document.activeElement;
      navDrawer.inert = false;
      setBackgroundInert(true);
      navToggle.classList.add('nav__toggle--active');
      navDrawer.classList.add('nav__drawer--open');
      overlay.classList.add('nav__overlay--visible');
      document.documentElement.style.overflow = 'hidden';
      updateToggleAria();
      document.addEventListener('keydown', handleKeydown);
      const firstLink = navDrawer.querySelector('.nav__link');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }

    function closeMenu(restoreFocus = true) {
      if (!isMenuOpen) return;
      isMenuOpen = false;
      navToggle.classList.remove('nav__toggle--active');
      navDrawer.classList.remove('nav__drawer--open');
      overlay.classList.remove('nav__overlay--visible');
      document.documentElement.style.overflow = '';
      setBackgroundInert(false);
      updateToggleAria();
      document.removeEventListener('keydown', handleKeydown);
      syncDrawerInert();
      if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
      lastFocused = null;
    }

    closeMenuIfOpen = () => {
      if (isMenuOpen) closeMenu(false);
    };

    navToggle.addEventListener('click', () => (isMenuOpen ? closeMenu() : openMenu()));
    overlay.addEventListener('click', () => closeMenu());
    navLinks.forEach((link) => link.addEventListener('click', () => closeMenu(false)));

    window.addEventListener('resize', () => {
      if (!isMobileViewport() && isMenuOpen) {
        closeMenu(false);
      } else {
        syncDrawerInert();
      }
    });

    document.addEventListener('portfolio:langchange', updateToggleAria);
    syncDrawerInert();
  }

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    if (window.history && typeof window.history.replaceState === 'function') {
      window.history.replaceState(null, '', `#${id}`);
    }
  }

  // Native <dialog> Command Palette (Ctrl+K / Cmd+K) with ARIA Combobox
  const cmdDialog = document.getElementById('cmd-dialog');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdClose = document.getElementById('cmd-close');
  const cmdCount = document.getElementById('cmd-count');

  if (cmdDialog && cmdInput && cmdList) {
    let activeCmdIndex = 0;
    let visibleCommands = [];

    function getActiveCvUrl() {
      const lang = window.i18n ? window.i18n.getLanguage() : 'pt';
      if (cfg.cvUrls) return cfg.cvUrls[lang] || cfg.cvUrls.pt;
      return '/assets/docs/gabriel-matozo-cv.pdf';
    }

    function buildCommands() {
      const currentLang = window.i18n ? window.i18n.getLanguage() : 'pt';
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const emailAddr = cfg.email || 'contato.gmatozo@gmail.com';
      const ghUser = cfg.githubUser || 'GabrielMatozo';

      return [
        { label: t('nav_work'), hint: '#work', keywords: 'atuacao work actuacion trabalho', run: () => scrollToSection('work') },
        { label: t('nav_projects'), hint: '#projects', keywords: 'projetos projects repos github', run: () => scrollToSection('projects') },
        { label: t('nav_experience'), hint: '#experience', keywords: 'experiencia experience formacao education', run: () => scrollToSection('experience') },
        { label: t('nav_skills'), hint: '#skills', keywords: 'competencias skills stack python', run: () => scrollToSection('skills') },
        { label: t('nav_contact'), hint: '#contact', keywords: 'contato contact contacto form', run: () => scrollToSection('contact') },
        { label: t('cmd_cv'), hint: 'PDF', keywords: 'cv curriculo resume pdf download baixar', run: () => window.open(getActiveCvUrl(), '_blank', 'noopener,noreferrer') },
        { label: `${t('cmd_copy_email')} (${emailAddr})`, hint: 'COPY', keywords: 'email e-mail correo copiar copy', run: () => copyText(emailAddr) },
        { label: t('cmd_toggle_theme'), hint: currentTheme.toUpperCase(), keywords: 'tema theme dark light claro escuro', run: toggleTheme },
        { label: t('cmd_lang_pt'), hint: 'PT', active: currentLang === 'pt', keywords: 'idioma language portugues pt', run: () => window.i18n && window.i18n.setLanguage('pt') },
        { label: t('cmd_lang_en'), hint: 'EN', active: currentLang === 'en', keywords: 'idioma language english ingles en', run: () => window.i18n && window.i18n.setLanguage('en') },
        { label: t('cmd_lang_es'), hint: 'ES', active: currentLang === 'es', keywords: 'idioma language espanol espanhol es', run: () => window.i18n && window.i18n.setLanguage('es') },
        { label: `${t('cmd_open_github')} (${ghUser})`, hint: 'EXT', keywords: 'github repositorios codigo', run: () => window.open(cfg.githubUrl || 'https://github.com/GabrielMatozo', '_blank', 'noopener,noreferrer') },
        { label: t('cmd_open_linkedin'), hint: 'EXT', keywords: 'linkedin perfil rede', run: () => window.open(cfg.linkedinUrl || 'https://www.linkedin.com/in/gabrielmatozo/', '_blank', 'noopener,noreferrer') }
      ];
    }

    function updateCmdCount(count) {
      if (!cmdCount) return;
      if (count === 0) {
        cmdCount.textContent = '';
      } else if (count === 1) {
        cmdCount.textContent = t('cmd_count_one');
      } else {
        cmdCount.textContent = t('cmd_count_many').replace('{n}', String(count));
      }
    }

    function syncActiveCmdItem() {
      const items = cmdList.querySelectorAll('.cmd-item');
      let activeId = '';
      items.forEach((el, idx) => {
        const active = idx === activeCmdIndex;
        el.classList.toggle('cmd-item--active', active);
        el.setAttribute('aria-selected', String(active));
        if (active) activeId = el.id;
      });
      cmdInput.setAttribute('aria-activedescendant', activeId);
      if (items[activeCmdIndex]) {
        items[activeCmdIndex].scrollIntoView({ block: 'nearest' });
      }
    }

    function renderCommands(query = '') {
      const q = normalizeText(query);
      visibleCommands = buildCommands().filter((cmd) => {
        if (!q) return true;
        const haystack = normalizeText(`${cmd.label} ${cmd.hint} ${cmd.keywords || ''}`);
        return haystack.includes(q);
      });
      activeCmdIndex = 0;

      cmdList.textContent = '';
      updateCmdCount(visibleCommands.length);

      if (visibleCommands.length === 0) {
        cmdInput.setAttribute('aria-activedescendant', '');
        const emptyLi = document.createElement('li');
        emptyLi.className = 'cmd-empty';
        emptyLi.setAttribute('role', 'status');
        emptyLi.textContent = t('cmd_empty');
        cmdList.appendChild(emptyLi);
        return;
      }

      visibleCommands.forEach((cmd, idx) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'presentation');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = `cmd-opt-${idx}`;
        btn.setAttribute('role', 'option');
        btn.className = idx === activeCmdIndex ? 'cmd-item cmd-item--active' : 'cmd-item';
        btn.setAttribute('aria-selected', String(idx === activeCmdIndex));

        const labelSpan = document.createElement('span');
        labelSpan.textContent = cmd.label;

        const rightWrap = document.createElement('span');
        rightWrap.className = 'cmd-item__meta';
        if (cmd.active) {
          const activeBadge = document.createElement('span');
          activeBadge.className = 'cmd-item__badge';
          activeBadge.textContent = t('cmd_active_badge');
          rightWrap.appendChild(activeBadge);
        }

        const hintSpan = document.createElement('span');
        hintSpan.className = 'cmd-item__hint';
        hintSpan.textContent = cmd.hint;
        rightWrap.appendChild(hintSpan);

        btn.appendChild(labelSpan);
        btn.appendChild(rightWrap);
        btn.addEventListener('click', () => {
          cmdDialog.close();
          cmd.run();
        });
        btn.addEventListener('mouseenter', () => {
          activeCmdIndex = idx;
          syncActiveCmdItem();
        });
        btn.addEventListener('focus', () => {
          activeCmdIndex = idx;
          syncActiveCmdItem();
        });

        li.appendChild(btn);
        cmdList.appendChild(li);
      });

      cmdInput.setAttribute('aria-activedescendant', 'cmd-opt-0');
    }

    function openCmd() {
      if (cmdDialog.open) return;
      closeMenuIfOpen();
      cmdInput.value = '';
      renderCommands('');
      cmdDialog.showModal();
      cmdInput.focus();
    }

    if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);
    if (cmdClose) cmdClose.addEventListener('click', () => cmdDialog.close());

    cmdDialog.addEventListener('click', (e) => {
      if (e.target === cmdDialog) cmdDialog.close();
    });

    cmdInput.addEventListener('input', () => renderCommands(cmdInput.value));

    cmdDialog.addEventListener('keydown', (e) => {
      if (visibleCommands.length === 0) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeCmdIndex = (activeCmdIndex + 1) % visibleCommands.length;
        syncActiveCmdItem();
        if (document.activeElement !== cmdInput) {
          const items = cmdList.querySelectorAll('.cmd-item');
          if (items[activeCmdIndex]) items[activeCmdIndex].focus();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeCmdIndex = (activeCmdIndex - 1 + visibleCommands.length) % visibleCommands.length;
        syncActiveCmdItem();
        if (document.activeElement !== cmdInput) {
          const items = cmdList.querySelectorAll('.cmd-item');
          if (items[activeCmdIndex]) items[activeCmdIndex].focus();
        }
      } else if (e.key === 'Enter' && document.activeElement === cmdInput) {
        e.preventDefault();
        const selected = visibleCommands[activeCmdIndex];
        if (selected) {
          cmdDialog.close();
          selected.run();
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdDialog.open) {
          cmdDialog.close();
        } else {
          openCmd();
        }
      }
    });
  }

  // Unified RAF-throttled scroll-spy + back-to-top visibility
  const trackedSections = Array.from(document.querySelectorAll('main > section[id]'));
  const hasScrollSpy = trackedSections.length > 0 && navLinks.length > 0;
  if (hasScrollSpy || backToTop) {
    const linkById = new Map();
    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) linkById.set(href.slice(1), link);
    });

    function setActiveNav(id) {
      navLinks.forEach((link) => {
        const isCurrent = linkById.get(id) === link;
        link.classList.toggle('nav__link--active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    let spyRaf = null;
    function updateScrollState() {
      spyRaf = null;
      if (document.documentElement.style.overflow === 'hidden') return;
      const scrollY = window.scrollY;

      if (backToTop) {
        backToTop.classList.toggle('back-to-top--visible', scrollY > 480);
      }

      if (!hasScrollSpy) return;

      const atBottom = scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        const last = trackedSections[trackedSections.length - 1];
        setActiveNav(last ? last.id : '');
        return;
      }

      if (scrollY < 100) {
        setActiveNav('top');
        return;
      }

      const triggerY = scrollY + Math.min(220, window.innerHeight * 0.3);
      let activeId = 'top';
      trackedSections.forEach((section) => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (top <= triggerY) {
          activeId = section.id;
        }
      });
      setActiveNav(activeId);
    }

    const scheduleScrollUpdate = () => {
      if (spyRaf === null) spyRaf = requestAnimationFrame(updateScrollState);
    };

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
    updateScrollState();
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      const brand = document.querySelector('.nav__brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  // Contact form (Formspree) with trim validation, live char count, timeout & error parsing
  if (contactForm && formStatus) {
    contactForm.setAttribute('novalidate', '');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');
    const messageCountEl = document.getElementById('form-message-count');
    const submitBtn = document.getElementById('form-submit');
    let lastStatusType = null;
    let cooldownTimer = null;

    function updateMessageCount() {
      if (!messageInput || !messageCountEl) return;
      const len = messageInput.value.length;
      const max = messageInput.getAttribute('maxlength') || '2000';
      messageCountEl.textContent = `${len} / ${max}`;
    }

    if (messageInput) {
      messageInput.addEventListener('input', updateMessageCount);
      updateMessageCount();
    }

    [nameInput, emailInput, messageInput].filter(Boolean).forEach((field) => {
      field.addEventListener('input', () => {
        field.removeAttribute('aria-invalid');
      });
    });

    function setFormFeedback(type, message) {
      lastStatusType = type;
      formStatus.textContent = message;
      formStatus.className = type === 'success'
        ? 'form-status form-status--success'
        : type === 'error'
          ? 'form-status form-status--error'
          : 'form-status';
      formStatus.setAttribute('role', type === 'error' ? 'alert' : 'status');
    }

    document.addEventListener('portfolio:langchange', () => {
      if (lastStatusType === 'success') formStatus.textContent = t('form_success');
      else if (lastStatusType === 'error') formStatus.textContent = t('form_error');
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (contactForm.dataset.submitting === 'true') return;

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const msgVal = messageInput ? messageInput.value.trim() : '';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      let invalidField = null;
      let errorKey = '';

      if (nameVal.length < 2) {
        if (nameInput) nameInput.setAttribute('aria-invalid', 'true');
        invalidField = nameInput;
        errorKey = 'form_validation_empty';
      } else if (!emailRegex.test(emailVal)) {
        if (emailInput) emailInput.setAttribute('aria-invalid', 'true');
        invalidField = emailInput;
        errorKey = 'form_validation_email';
      } else if (msgVal.length < 10) {
        if (messageInput) messageInput.setAttribute('aria-invalid', 'true');
        invalidField = messageInput;
        errorKey = 'form_validation_message_short';
      }

      if (invalidField) {
        setFormFeedback('error', t(errorKey));
        invalidField.focus();
        return;
      }

      const submitLabel = submitBtn ? submitBtn.querySelector('span') : null;
      contactForm.dataset.submitting = 'true';
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = t('form_sending');
      setFormFeedback(null, '');

      const endpoint = cfg.formspreeUrl || contactForm.action;
      let sentOk = false;

      try {
        const response = await fetchWithTimeout(
          endpoint,
          {
            method: 'POST',
            body: new FormData(contactForm),
            headers: { Accept: 'application/json' }
          },
          12000
        );

        if (!response.ok) {
          let serverMsg = '';
          try {
            const payload = await response.json();
            if (payload && Array.isArray(payload.errors) && payload.errors.length > 0) {
              serverMsg = payload.errors.map((err) => err.message).filter(Boolean).join(' ');
            }
          } catch (parseErr) {
            serverMsg = '';
          }
          setFormFeedback('error', serverMsg || t('form_error'));
          return;
        }

        sentOk = true;
        setFormFeedback('success', t('form_success'));
        contactForm.reset();
        updateMessageCount();
      } catch (err) {
        const isTimeout = err && err.name === 'AbortError';
        setFormFeedback('error', t(isTimeout ? 'form_timeout' : 'form_error'));
      } finally {
        contactForm.dataset.submitting = 'false';
        if (submitLabel) submitLabel.textContent = t('form_submit');
        if (submitBtn) {
          if (sentOk) {
            if (cooldownTimer) clearTimeout(cooldownTimer);
            cooldownTimer = setTimeout(() => {
              submitBtn.disabled = false;
            }, 3000);
          } else {
            submitBtn.disabled = false;
          }
        }
      }
    });
  }
})();
