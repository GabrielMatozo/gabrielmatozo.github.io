(() => {
  'use strict';

  const THEME_KEY = 'gm-theme';
  const MOBILE_BREAKPOINT = 768;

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

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* ignore restricted storage */
    }
  }

  function t(key) {
    return window.i18n ? window.i18n.t(key) : key;
  }

  function withViewTransition(fn) {
    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  }

  // OS-aware shortcut label
  if (cmdKbd) {
    const isMac = /mac/i.test(navigator.platform || navigator.userAgent || '');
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
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
      if (ok) showToast(t('toast_copied'));
    } catch (e) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    let resetTimer = null;
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      const copied = await copyText(value);
      if (!copied) return;
      const labelEl = btn.querySelector('.copy-hint') || btn;
      labelEl.textContent = t('action_copied');
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        labelEl.textContent = t('action_copy');
      }, 1800);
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
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f6f7f8' : '#0b0d12');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    withViewTransition(() => {
      document.documentElement.setAttribute('data-theme', next);
      syncThemeColorMeta(next);
      safeStorageSet(THEME_KEY, next);
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  if (window.matchMedia) {
    const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleSchemeChange = (e) => {
      if (safeStorageGet(THEME_KEY)) return;
      const next = e.matches ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      syncThemeColorMeta(next);
    };
    if (typeof colorSchemeQuery.addEventListener === 'function') {
      colorSchemeQuery.addEventListener('change', handleSchemeChange);
    }
  }

  // Interactive Blueprint Tabs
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

  bpTabs.forEach((tab, idx) => {
    tab.tabIndex = idx === 0 ? 0 : -1;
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

  // Automatic GitHub Public Repositories (static snapshot + live refresh with sessionStorage cache)
  const projectsGrid = document.getElementById('projects-grid');

  function sanitizeUrl(url) {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '#';
    } catch (e) {
      return '#';
    }
  }

  function normalizeRepos(rawRepos, owner) {
    const ownerLower = String(owner || '').toLowerCase();
    const portfolioName = `${ownerLower}.github.io`;
    const clean = (Array.isArray(rawRepos) ? rawRepos : [])
      .filter((r) => r && !r.fork && !r.archived && !r.private)
      .filter((r) => String(r.name || '').toLowerCase() !== ownerLower)
      .map((r) => ({
        name: String(r.name || ''),
        html_url: sanitizeUrl(r.html_url || ''),
        homepage: r.homepage ? sanitizeUrl(r.homepage) : '',
        description: String(r.description || ''),
        language: String(r.language || ''),
        topics: Array.isArray(r.topics) ? r.topics.slice(0, 5).map(String) : [],
        stargazers_count: Number(r.stargazers_count) || 0,
        forks_count: Number(r.forks_count) || 0,
        pushed_at: String(r.pushed_at || r.updated_at || '').slice(0, 10)
      }));

    const others = clean
      .filter((r) => r.name.toLowerCase() !== portfolioName)
      .sort((a, b) => (b.stargazers_count - a.stargazers_count) || b.pushed_at.localeCompare(a.pushed_at));
    const siteRepo = clean.filter((r) => r.name.toLowerCase() === portfolioName);
    return others.concat(siteRepo).slice(0, 6);
  }

  let loadedRepos = null;
  let lastReposHash = '';

  function renderRepos(repos, force = false) {
    if (!projectsGrid || !Array.isArray(repos) || repos.length === 0) return;
    const nextHash = JSON.stringify(repos);
    if (!force && nextHash === lastReposHash) return;
    lastReposHash = nextHash;
    loadedRepos = repos;
    const ownerLower = String((window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.githubUser) || '').toLowerCase();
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
      const link = document.createElement('a');
      link.href = repo.html_url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = repo.name;
      title.appendChild(link);
      titleRow.appendChild(title);

      if (
        repo.homepage &&
        repo.homepage !== '#' &&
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
          stars.textContent = `${repo.stargazers_count} ${t('projects_stars')}`;
          meta.appendChild(stars);
        }
        if (repo.forks_count > 0) {
          const forks = document.createElement('span');
          forks.textContent = `${repo.forks_count} ${t('projects_forks')}`;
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
    if (!projectsGrid || !window.PORTFOLIO_CONFIG) return;
    const owner = window.PORTFOLIO_CONFIG.githubUser || 'GabrielMatozo';
    const snapshotUrl = window.PORTFOLIO_CONFIG.reposSnapshotUrl;
    const cacheKey = `gh-repos-v3-${owner}`;
    const cacheTtlMs = 15 * 60 * 1000;

    // 1. Fast static snapshot (generated by GitHub Actions, zero rate limit)
    if (snapshotUrl) {
      try {
        const snapRes = await fetch(snapshotUrl);
        if (snapRes.ok) {
          const snap = await snapRes.json();
          const snapRepos = normalizeRepos(snap.repos, owner);
          if (snapRepos.length > 0) renderRepos(snapRepos);
        }
      } catch (e) {
        /* keep pre-rendered HTML */
      }
    }

    // 2. Check session cache before hitting live GitHub API
    try {
      const rawCache = sessionStorage.getItem(cacheKey);
      if (rawCache) {
        const parsed = JSON.parse(rawCache);
        if (parsed && Array.isArray(parsed.repos) && (Date.now() - parsed.ts) < cacheTtlMs) {
          renderRepos(parsed.repos);
          return;
        }
      }
    } catch (e) {
      /* ignore restricted storage */
    }

    // 3. Live GitHub API refresh for newly created public repos
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(owner)}/repos?type=owner&sort=pushed&per_page=100`);
      if (!res.ok) return;
      const data = await res.json();
      const liveRepos = normalizeRepos(data, owner);
      if (liveRepos.length > 0) {
        renderRepos(liveRepos);
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), repos: liveRepos }));
        } catch (e) {
          /* ignore */
        }
      }
    } catch (e) {
      /* silently keep snapshot */
    }
  }

  initProjects();
  document.addEventListener('portfolio:langchange', () => {
    if (loadedRepos) renderRepos(loadedRepos, true);
  });

  // Mobile navigation drawer with accessible focus trap + inert
  if (navToggle && navDrawer) {
    const overlay = document.createElement('div');
    overlay.className = 'nav__overlay';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(overlay);

    let isMenuOpen = false;
    let lastFocused = null;

    const isMobileViewport = () => window.innerWidth <= MOBILE_BREAKPOINT;

    function syncDrawerInert() {
      navDrawer.inert = isMobileViewport() && !isMenuOpen;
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
      navToggle.classList.add('nav__toggle--active');
      navDrawer.classList.add('nav__drawer--open');
      overlay.classList.add('nav__overlay--visible');
      document.body.style.overflow = 'hidden';
      updateToggleAria();
      document.addEventListener('keydown', handleKeydown);
      const firstLink = navDrawer.querySelector('.nav__link');
      if (firstLink) firstLink.focus();
    }

    function closeMenu(restoreFocus = true) {
      if (!isMenuOpen) return;
      isMenuOpen = false;
      navToggle.classList.remove('nav__toggle--active');
      navDrawer.classList.remove('nav__drawer--open');
      overlay.classList.remove('nav__overlay--visible');
      document.body.style.overflow = '';
      updateToggleAria();
      document.removeEventListener('keydown', handleKeydown);
      syncDrawerInert();
      if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
      lastFocused = null;
    }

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

  // Native <dialog> Command Palette (Ctrl+K / Cmd+K)
  const cmdDialog = document.getElementById('cmd-dialog');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdClose = document.getElementById('cmd-close');

  if (cmdDialog && cmdInput && cmdList) {
    let activeCmdIndex = 0;
    let visibleCommands = [];

    function getActiveCvUrl() {
      const cfg = window.PORTFOLIO_CONFIG || {};
      const lang = window.i18n ? window.i18n.getLanguage() : 'pt';
      if (cfg.cvUrls) return cfg.cvUrls[lang] || cfg.cvUrls.pt;
      return '/assets/docs/gabriel-matozo-cv.pdf';
    }

    function buildCommands() {
      const cfg = window.PORTFOLIO_CONFIG || {};
      return [
        { label: t('nav_work'), hint: '#work', run: () => { location.hash = '#work'; } },
        { label: t('nav_projects'), hint: '#projects', run: () => { location.hash = '#projects'; } },
        { label: t('nav_experience'), hint: '#experience', run: () => { location.hash = '#experience'; } },
        { label: t('nav_skills'), hint: '#skills', run: () => { location.hash = '#skills'; } },
        { label: t('nav_contact'), hint: '#contact', run: () => { location.hash = '#contact'; } },
        { label: t('cmd_cv'), hint: 'PDF', run: () => window.open(getActiveCvUrl(), '_blank', 'noopener,noreferrer') },
        { label: t('cmd_copy_email'), hint: 'COPY', run: () => copyText(cfg.email || 'contato.gmatozo@gmail.com') },
        { label: t('cmd_toggle_theme'), hint: 'THEME', run: toggleTheme },
        { label: t('cmd_lang_pt'), hint: 'PT', run: () => window.i18n && window.i18n.setLanguage('pt') },
        { label: t('cmd_lang_en'), hint: 'EN', run: () => window.i18n && window.i18n.setLanguage('en') },
        { label: t('cmd_lang_es'), hint: 'ES', run: () => window.i18n && window.i18n.setLanguage('es') },
        { label: t('cmd_open_github'), hint: 'EXT', run: () => window.open(cfg.githubUrl || 'https://github.com/GabrielMatozo', '_blank', 'noopener,noreferrer') },
        { label: t('cmd_open_linkedin'), hint: 'EXT', run: () => window.open(cfg.linkedinUrl || 'https://www.linkedin.com/in/gabrielmatozo/', '_blank', 'noopener,noreferrer') }
      ];
    }

    function renderCommands(query = '') {
      const q = query.trim().toLowerCase();
      visibleCommands = buildCommands().filter(
        (cmd) => !q || cmd.label.toLowerCase().includes(q) || cmd.hint.toLowerCase().includes(q)
      );
      activeCmdIndex = 0;

      cmdList.textContent = '';

      if (visibleCommands.length === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.className = 'cmd-item';
        emptyLi.textContent = t('cmd_empty');
        cmdList.appendChild(emptyLi);
        return;
      }

      visibleCommands.forEach((cmd, idx) => {
        const li = document.createElement('li');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = idx === activeCmdIndex ? 'cmd-item cmd-item--active' : 'cmd-item';
        if (idx === activeCmdIndex) btn.setAttribute('aria-current', 'true');

        const labelSpan = document.createElement('span');
        labelSpan.textContent = cmd.label;
        const hintSpan = document.createElement('span');
        hintSpan.className = 'cmd-item__hint';
        hintSpan.textContent = cmd.hint;

        btn.appendChild(labelSpan);
        btn.appendChild(hintSpan);
        btn.addEventListener('click', () => {
          cmdDialog.close();
          cmd.run();
        });
        btn.addEventListener('mouseenter', () => {
          activeCmdIndex = idx;
          syncActiveCmdItem();
        });

        li.appendChild(btn);
        cmdList.appendChild(li);
      });
    }

    function syncActiveCmdItem() {
      const items = cmdList.querySelectorAll('.cmd-item');
      items.forEach((el, idx) => {
        const active = idx === activeCmdIndex;
        el.classList.toggle('cmd-item--active', active);
        if (active) {
          el.setAttribute('aria-current', 'true');
        } else {
          el.removeAttribute('aria-current');
        }
      });
      if (items[activeCmdIndex]) {
        items[activeCmdIndex].scrollIntoView({ block: 'nearest' });
      }
    }

    function openCmd() {
      if (cmdDialog.open) return;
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

  // Unified RAF-throttled scroll-spy (never conflicts or sticks on scroll up/down)
  const trackedSections = Array.from(document.querySelectorAll('main > section[id]'));
  if (trackedSections.length > 0 && navLinks.length > 0) {
    const linkById = new Map();
    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) linkById.set(href.slice(1), link);
    });

    function setActiveNav(id) {
      navLinks.forEach((link) => {
        link.classList.toggle('nav__link--active', linkById.get(id) === link);
      });
    }

    let spyRaf = null;
    function updateActiveSection() {
      spyRaf = null;
      const scrollY = window.scrollY;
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

    const scheduleSpy = () => {
      if (spyRaf === null) spyRaf = requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener('scroll', scheduleSpy, { passive: true });
    window.addEventListener('resize', scheduleSpy, { passive: true });
    updateActiveSection();
  }

  // Back to top button
  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.classList.toggle('back-to-top--visible', window.scrollY > 480);
    };
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Contact form (Formspree)
  if (contactForm && formStatus) {
    let lastStatusType = null;

    document.addEventListener('portfolio:langchange', () => {
      if (lastStatusType === 'success') formStatus.textContent = t('form_success');
      else if (lastStatusType === 'error') formStatus.textContent = t('form_error');
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('form-submit');
      const submitLabel = submitBtn ? submitBtn.querySelector('span') : null;

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = t('form_sending');

      lastStatusType = null;
      formStatus.textContent = '';
      formStatus.className = 'form-status';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Form submission failed');
        lastStatusType = 'success';
        formStatus.textContent = t('form_success');
        formStatus.classList.add('form-status--success');
        contactForm.reset();
      } catch (err) {
        lastStatusType = 'error';
        formStatus.textContent = t('form_error');
        formStatus.classList.add('form-status--error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = t('form_submit');
      }
    });
  }
})();
