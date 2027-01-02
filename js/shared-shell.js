/* ==========================================================================
   AFTERGLOW ATELIER SHELL (js/shared-shell.js)
   Transforms any studio page into the 3-column Swiss Workbench + ⌘K Search
   while preserving 100% of existing DOM IDs and studio logic.
   ========================================================================== */
(function () {
  'use strict';

  const THEME_KEY = 'afterglow-atelier-theme';
  const UI_MODE_KEY = 'afterglow-ui-mode';

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
      return 'light';
    } catch (e) {
      return 'light';
    }
  }

  const THEME_SUN_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const THEME_MOON_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    const btn = document.getElementById('atelierThemeBtn');
    if (btn) btn.innerHTML = t === 'dark' ? THEME_SUN_SVG : THEME_MOON_SVG;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0c0d10' : '#f6f5f1');
  }

  function getSavedUiMode() {
    try {
      return localStorage.getItem(UI_MODE_KEY) === 'pro' ? 'pro' : 'simple';
    } catch (e) {
      return 'simple';
    }
  }

  function applyUiMode(mode) {
    const m = mode === 'pro' ? 'pro' : 'simple';
    document.documentElement.setAttribute('data-ui-mode', m);
    try { localStorage.setItem(UI_MODE_KEY, m); } catch (e) {}
    const btn = document.getElementById('atelierUiModeBtn');
    if (btn) {
      btn.classList.toggle('active', m === 'pro');
      btn.setAttribute('aria-pressed', String(m === 'pro'));
      btn.title = m === 'pro' ? 'Pro Mode active — click to switch to Simple Mode' : 'Switch to Pro Mode (Drafts, Adapters, Weights, Creative Controls)';
      btn.innerHTML = m === 'pro'
        ? `⚙ <span class="btn-label-hide-mobile">Pro</span>`
        : `⚙ <span class="btn-label-hide-mobile">Simple</span>`;
    }
  }

  function resolveLabel(fDef, ctx) {
    if (!fDef || !fDef.label) return '';
    if (typeof fDef.label === 'function') {
      try {
        const res = fDef.label(ctx);
        return typeof res === 'string' ? res : '';
      } catch (e) {
        return '';
      }
    }
    return typeof fDef.label === 'string' ? fDef.label : '';
  }

  const escapeHtml = (str) => window.AfterglowUtils.escapeHtml(str);

  function openAncestorDetails(node) {
    let cur = node ? node.parentElement : null;
    while (cur) {
      if (cur.tagName === 'DETAILS' && !cur.open) cur.open = true;
      cur = cur.parentElement;
    }
  }

  const getActiveStudioApi = () => window.AfterglowUtils.getActiveStudioApi();

  const FALLBACK_STUDIOS = [
    { file: 'photoshoot.html', label: '📸 Photoshoot' },
    { file: 'salon.html', label: '💈 Salon & Barbershop' },
    { file: 'tattoo.html', label: '🖋️ Tattoo Studio' },
    { file: 'makeup_spa.html', label: '💄 Makeup & Spa' },
    { file: 'video.html', label: '🎬 Video Director' },
    { file: 'storyboard.html', label: '🎞️ Storyboard Sequencer' },
    { file: 'romance.html', label: '💕 Romance' },
    { file: 'gym.html', label: '🏋️ Gym & Fitness' },
    { file: 'beach_resort.html', label: '🏖️ Beach & Resort' },
    { file: 'transformation.html', label: '🔄 Before / After' },
    { file: 'image_doctor.html', label: '🔬 Image Doctor' }
  ];

  function getStudioList() {
    return (window.AfterglowHandoff && Array.isArray(window.AfterglowHandoff.STUDIO_LIST))
      ? window.AfterglowHandoff.STUDIO_LIST
      : FALLBACK_STUDIOS;
  }

  function initAtelierShell() {
    const shell = document.querySelector('.shell');
    if (!shell || document.getElementById('atelierCmdBar')) return;

    applyTheme(getSavedTheme());
    applyUiMode(getSavedUiMode());

    // Remember last visited studio & restore/save active section tab
    const rawPath = (location.pathname.split('/').pop() || '').split('?')[0];
    const pageName = rawPath || 'index.html';
    const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    const kbdShortcutLabel = isMac ? '⌘K' : 'Ctrl+K';
    try { localStorage.setItem('afterglow-last-studio', pageName); } catch (e) {}
    const TAB_KEY = 'afterglow-last-tab-' + pageName;

    // 1. Build studio directory directly from AfterglowHandoff.STUDIO_LIST (+ Hub)
    const studioList = getStudioList();
    const activeEntry = studioList.find(s => s.file === pageName);
    const activeTitle = activeEntry ? activeEntry.label : (document.title.split('—')[0].trim() || 'Afterglow Studio');
    const engineActive = !!getActiveStudioApi();

    const hasPresets = !!(document.getElementById('presets') || engineActive);
    const hasReset = !!(engineActive && typeof getActiveStudioApi().resetAll === 'function') || !!document.getElementById('resetTop');

    // 2. Build Slim Command Bar
    const cmdbar = document.createElement('header');
    cmdbar.className = 'atelier-cmdbar';
    cmdbar.id = 'atelierCmdBar';
    cmdbar.innerHTML = `
      <div class="atelier-cmd-left">
        <a href="index.html?hub=1" class="atelier-brand-link" title="All Studios Directory">
          <span class="atelier-brand-dot">A</span>
          <span class="btn-label-hide-mobile">Atelier</span>
        </a>
        <div class="atelier-studio-switcher-wrap">
          <button type="button" class="atelier-studio-btn" id="atelierStudioSwitchBtn" aria-expanded="false">
            <span>${escapeHtml(activeTitle)}</span>
            <span style="opacity:.6">▾</span>
          </button>
          <div class="atelier-studio-popover" id="atelierStudioPopover" role="menu">
            <a href="index.html?hub=1" class="atelier-studio-item" role="menuitem">⊞ All Studios Hub</a>
            ${studioList.map(s => `
              <a href="${escapeHtml(s.file)}" class="atelier-studio-item ${s.file === pageName ? 'active' : ''}" role="menuitem">
                ${escapeHtml(s.label)}
              </a>
            `).join('')}
          </div>
        </div>
      </div>

      <button type="button" class="atelier-search-trigger" id="atelierSearchTrigger" title="Search studios, tabs, fields, options, or presets (${kbdShortcutLabel})">
        <span class="atelier-search-left">
          <span>🔍</span>
          <span>Search settings, haircuts, poses, presets…</span>
        </span>
        <span class="atelier-kbd">${kbdShortcutLabel}</span>
      </button>

      <div class="atelier-cmd-right">
        ${window.AfterglowVault ? `<button type="button" class="btn btn-secondary btn-small" id="atelierVaultBtn" title="Open Cross-Studio Prompt Vault">⭐ <span class="btn-label-hide-mobile">Vault</span> <span class="ag-vault-count"></span></button>` : ''}
        ${hasPresets ? `<button type="button" class="btn btn-secondary btn-small" id="atelierPresetsBtn" aria-expanded="false" aria-controls="presetStrip" title="Browse starter presets &amp; saved looks">🎨 <span class="btn-label-hide-mobile">Presets</span></button>` : ''}
        <button type="button" class="btn btn-secondary btn-small atelier-uimode-btn ${getSavedUiMode() === 'pro' ? 'active' : ''}" id="atelierUiModeBtn" aria-pressed="${getSavedUiMode() === 'pro'}" title="${getSavedUiMode() === 'pro' ? 'Pro Mode active — click to switch to Simple Mode' : 'Switch to Pro Mode (Drafts, Adapters, Weights, Creative Controls)'}">⚙ <span class="btn-label-hide-mobile">${getSavedUiMode() === 'pro' ? 'Pro' : 'Simple'}</span></button>
        <button type="button" class="btn btn-quiet btn-small ag-theme-btn" id="atelierThemeBtn" title="Toggle Daylight / Dark theme" aria-label="Toggle Daylight / Dark theme">${getSavedTheme() === 'dark' ? THEME_SUN_SVG : THEME_MOON_SVG}</button>
        <div class="atelier-overflow-wrap">
          <button type="button" class="btn btn-quiet btn-small" id="atelierOverflowBtn" aria-expanded="false" aria-label="More studio actions" title="More actions">⋯</button>
          <div class="atelier-overflow-popover" id="atelierOverflowPopover" role="menu">
            ${hasPresets ? `<button type="button" class="atelier-overflow-item atelier-overflow-mobile-only" id="atelierOverflowPresetsBtn" role="menuitem">🎨 Presets</button>` : ''}
            <button type="button" class="atelier-overflow-item atelier-overflow-mobile-only" id="atelierOverflowUiModeBtn" role="menuitem">⚙ Toggle Simple / Pro Mode</button>
            <div class="atelier-overflow-sep atelier-overflow-mobile-only"></div>
            ${hasReset ? `<button type="button" class="atelier-overflow-item" id="atelierResetBtn" role="menuitem">↺ Reset studio</button>` : ''}
            ${window.AfterglowHandoff ? `
              <div class="atelier-overflow-sep"></div>
              <div class="atelier-overflow-head">↗ Send look to…</div>
              ${studioList.filter(s => s.file !== pageName).map(s => `
                <button type="button" class="ag-handoff-item atelier-overflow-item" data-target="${escapeHtml(s.file)}" role="menuitem">${escapeHtml(s.label)}</button>
              `).join('')}
            ` : ''}
          </div>
        </div>
      </div>
    `;
    shell.insertBefore(cmdbar, shell.firstChild);
    if (window.AfterglowRefPicker && typeof window.AfterglowRefPicker.updateHeaderSessionPill === 'function') {
      window.AfterglowRefPicker.updateHeaderSessionPill();
    }

    // 3. Move #tabs into Left Vertical Outline Rail (if .layout & #tabs exist)
    const layout = shell.querySelector('.layout');
    const tabsEl = document.getElementById('tabs');
    let rail = null;
    if (layout && tabsEl) {
      rail = document.createElement('aside');
      rail.className = 'atelier-rail';
      rail.id = 'atelierRail';
      rail.setAttribute('aria-label', 'Studio sections');
      rail.innerHTML = `<div class="atelier-rail-label">Sections</div>`;
      tabsEl.classList.add('atelier-vertical-tabs');
      rail.appendChild(tabsEl);
      layout.insertBefore(rail, layout.firstChild);
      layout.classList.add('atelier-has-rail');
    }

    // 4. Backdrop & Global ⌘K Search Modal
    const backdrop = document.createElement('div');
    backdrop.className = 'atelier-search-backdrop';
    backdrop.id = 'atelierSearchBackdrop';

    const searchModal = document.createElement('div');
    searchModal.className = 'atelier-search-modal';
    searchModal.id = 'atelierSearchModal';
    searchModal.setAttribute('role', 'dialog');
    searchModal.setAttribute('aria-modal', 'true');
    searchModal.setAttribute('aria-label', 'Global Studio Search');
    searchModal.innerHTML = `
      <div class="atelier-search-input-wrap">
        <span>🔍</span>
        <input type="search" class="atelier-search-input" id="atelierSearchInput" aria-label="Search studios, sections, controls, or presets" placeholder="Jump to any section, field, option, or preset…" autocomplete="off">
        <button type="button" class="btn btn-quiet btn-small" id="atelierSearchCloseBtn">Esc</button>
      </div>
      <div class="atelier-search-results" id="atelierSearchResults"></div>
    `;
    document.body.append(backdrop, searchModal);

    const presetStrip = shell.querySelector('.preset-strip');
    const syncBackdrop = () => {
      const searchOpen = searchModal.classList.contains('open');
      const presetsOpen = !!(presetStrip && presetStrip.classList.contains('atelier-presets-open'));
      const railOpen = !!(rail && rail.classList.contains('mobile-open'));
      backdrop.classList.toggle('open', searchOpen || presetsOpen || railOpen);
      backdrop.classList.toggle('for-presets', !searchOpen && presetsOpen);
      backdrop.classList.toggle('for-rail', !searchOpen && !presetsOpen && railOpen);
    };

    // 5. Mobile 4-Tab Bottom Navigation
    let setMobileTab = null;
    const syncMobileNavTab = () => {
      const mobileNavEl = document.getElementById('atelierMobileNav');
      if (!mobileNavEl) return;
      const previewOpen = !!document.querySelector('.preview.drawer-open');
      const railOpen = !!(rail && rail.classList.contains('mobile-open'));
      const key = previewOpen ? 'output' : (railOpen ? 'sections' : 'build');
      mobileNavEl.querySelectorAll('.atelier-mobile-tab').forEach(b => b.classList.toggle('active', b.dataset.mtab === key));
    };

    if (layout) {
      const mobileNav = document.createElement('nav');
      mobileNav.className = 'atelier-mobile-nav';
      mobileNav.id = 'atelierMobileNav';
      mobileNav.setAttribute('aria-label', 'Mobile Studio Navigation');
      mobileNav.innerHTML = `
        <button type="button" class="atelier-mobile-tab" data-mtab="sections"><span>☰</span><span>Sections</span></button>
        <button type="button" class="atelier-mobile-tab active" data-mtab="build"><span>◫</span><span>Build</span></button>
        <button type="button" class="atelier-mobile-tab" data-mtab="search"><span>🔍</span><span>Search</span></button>
        <button type="button" class="atelier-mobile-tab" data-mtab="output"><span>▣</span><span>Prompt</span></button>
      `;
      document.body.appendChild(mobileNav);

      const previewEl = shell.querySelector('.preview');
      setMobileTab = (key) => {
        mobileNav.querySelectorAll('.atelier-mobile-tab').forEach(b => b.classList.toggle('active', b.dataset.mtab === key));
        const showRail = (key === 'sections');
        if (rail) rail.classList.toggle('mobile-open', showRail);
        if (previewEl) {
          const openOut = key === 'output';
          previewEl.classList.toggle('drawer-open', openOut);
          document.getElementById('drawerBackdrop')?.classList.toggle('active', openOut);
          if (openOut) {
            document.body.style.overflow = 'hidden';
          } else if (!window.AfterglowUtils?.hasOpenModal?.()) {
            document.body.style.overflow = '';
          }
        }
        if (key === 'search') {
          openSearch();
        } else {
          syncBackdrop();
        }
      };

      mobileNav.querySelectorAll('.atelier-mobile-tab').forEach(btn => {
        btn.addEventListener('click', () => setMobileTab(btn.dataset.mtab));
      });

      const closeDrawerBtn = document.getElementById('closeDrawer');
      if (closeDrawerBtn) {
        closeDrawerBtn.addEventListener('click', () => setMobileTab('build'));
      }
      const drawerBackdropBtn = document.getElementById('drawerBackdrop');
      if (drawerBackdropBtn) {
        drawerBackdropBtn.addEventListener('click', () => setMobileTab('build'));
      }

      if (rail) {
        rail.addEventListener('click', (e) => {
          const clickedTab = e.target.closest('.tab');
          if (clickedTab) {
            const tabKey = clickedTab.dataset.section || clickedTab.dataset.sec || clickedTab.textContent.trim();
            try { localStorage.setItem(TAB_KEY, tabKey); } catch (err) {}
          }
          if (clickedTab && window.innerWidth <= 960) {
            setMobileTab('build');
          }
        });
        // Restore last active tab on non-engine pages (studio-core / studio-engine restores its own via load())
        if (!getActiveStudioApi()) {
          try {
            const savedTab = localStorage.getItem(TAB_KEY);
            if (savedTab) {
              const targetTab = Array.from(rail.querySelectorAll('.tab')).find(t =>
                (t.dataset.section || t.dataset.sec || t.textContent.trim()) === savedTab
              );
              if (targetTab && !targetTab.classList.contains('active')) {
                targetTab.click();
              }
            }
          } catch (err) {}
        }
      }
      backdrop.addEventListener('click', () => {
        if (rail && rail.classList.contains('mobile-open')) {
          setMobileTab('build');
        }
      });
    }

    // 6. Wire Command Bar Actions
    const switchBtn = document.getElementById('atelierStudioSwitchBtn');
    const popover = document.getElementById('atelierStudioPopover');
    const overflowBtn = document.getElementById('atelierOverflowBtn');
    const overflowPop = document.getElementById('atelierOverflowPopover');
    const syncCmdbarPopoverState = () => {
      const anyOpen = !!(popover?.classList.contains('open') || overflowPop?.classList.contains('open'));
      cmdbar.classList.toggle('has-open-popover', anyOpen);
    };
    const closeOverflow = () => {
      if (overflowPop) overflowPop.classList.remove('open');
      if (overflowBtn) overflowBtn.setAttribute('aria-expanded', 'false');
      syncCmdbarPopoverState();
    };
    const closeStudioPopover = () => {
      if (popover) popover.classList.remove('open');
      if (switchBtn) switchBtn.setAttribute('aria-expanded', 'false');
      syncCmdbarPopoverState();
    };
    if (switchBtn && popover) {
      switchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeOverflow();
        const open = popover.classList.toggle('open');
        switchBtn.setAttribute('aria-expanded', String(open));
        syncCmdbarPopoverState();
      });
      popover.addEventListener('keydown', (e) => {
        const items = Array.from(popover.querySelectorAll('.atelier-studio-item'));
        if (!items.length) return;
        const idx = items.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          items[(idx + 1) % items.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          items[(idx - 1 + items.length) % items.length].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          items[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeStudioPopover();
          switchBtn.focus();
        }
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.atelier-studio-switcher-wrap')) closeStudioPopover();
      });
    }
    if (overflowBtn && overflowPop) {
      overflowBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeStudioPopover();
        const open = overflowPop.classList.toggle('open');
        overflowBtn.setAttribute('aria-expanded', String(open));
        syncCmdbarPopoverState();
      });
      overflowPop.addEventListener('click', (e) => {
        if (e.target.closest('.atelier-overflow-item')) closeOverflow();
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.atelier-overflow-wrap')) closeOverflow();
      });
      document.getElementById('atelierOverflowPresetsBtn')?.addEventListener('click', () => {
        document.getElementById('atelierPresetsBtn')?.click();
      });
      document.getElementById('atelierOverflowUiModeBtn')?.addEventListener('click', () => {
        document.getElementById('atelierUiModeBtn')?.click();
      });
    }

    const presetsBtn = document.getElementById('atelierPresetsBtn');
    let releasePresetsFocus = null;
    const closePresetsDrawer = () => {
      const wasOpen = !!(presetStrip && presetStrip.classList.contains('atelier-presets-open'));
      if (presetStrip) presetStrip.classList.remove('atelier-presets-open');
      if (presetsBtn) presetsBtn.setAttribute('aria-expanded', 'false');
      if (releasePresetsFocus) {
        const fn = releasePresetsFocus;
        releasePresetsFocus = null;
        fn();
      }
      syncBackdrop();
      if (wasOpen && presetsBtn && typeof presetsBtn.focus === 'function') {
        try { presetsBtn.focus(); } catch (e) {}
      }
    };
    if (presetsBtn && presetStrip) {
      // Add close button inside preset strip header if not present
      const stripActions = presetStrip.querySelector('.strip-actions');
      if (stripActions && !document.getElementById('atelierClosePresetsBtn')) {
        const cBtn = document.createElement('button');
        cBtn.type = 'button';
        cBtn.id = 'atelierClosePresetsBtn';
        cBtn.className = 'btn btn-quiet btn-small';
        cBtn.textContent = '✕';
        cBtn.title = 'Close presets';
        cBtn.setAttribute('aria-label', 'Close presets');
        cBtn.addEventListener('click', closePresetsDrawer);
        stripActions.appendChild(cBtn);
      }
      presetsBtn.addEventListener('click', () => {
        const willOpen = !presetStrip.classList.contains('atelier-presets-open');
        if (willOpen) {
          if (rail && rail.classList.contains('mobile-open')) {
            rail.classList.remove('mobile-open');
            syncMobileNavTab();
          }
          presetStrip.classList.add('atelier-presets-open');
          presetsBtn.setAttribute('aria-expanded', 'true');
          syncBackdrop();
          if (window.AfterglowUtils && typeof window.AfterglowUtils.trapFocus === 'function') {
            if (releasePresetsFocus) releasePresetsFocus();
            releasePresetsFocus = window.AfterglowUtils.trapFocus(presetStrip, closePresetsDrawer);
          }
          const firstPreset = presetStrip.querySelector('#atelierClosePresetsBtn, .preset');
          if (firstPreset && typeof firstPreset.focus === 'function') {
            try { firstPreset.focus(); } catch (e) {}
          }
        } else {
          closePresetsDrawer();
        }
      });
      presetStrip.addEventListener('click', (e) => {
        if (e.target.closest('.preset') && !e.target.closest('.preset-del')) {
          closePresetsDrawer();
        }
      });
    }

    const bindAction = (newId, apiMethod, fallbackIds) => {
      const elBtn = document.getElementById(newId);
      if (!elBtn) return;
      elBtn.addEventListener('click', () => {
        const api = getActiveStudioApi();
        if (api && typeof api[apiMethod] === 'function') {
          api[apiMethod]();
          return;
        }
        for (const tid of fallbackIds) {
          const target = document.getElementById(tid);
          if (target) { target.click(); return; }
        }
      });
    };
    bindAction('atelierResetBtn', 'resetAll', ['resetTop']);

    const uiModeBtn = document.getElementById('atelierUiModeBtn');
    if (uiModeBtn) {
      uiModeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-ui-mode') === 'pro' ? 'pro' : 'simple';
        applyUiMode(cur === 'pro' ? 'simple' : 'pro');
      });
    }

    const themeBtn = document.getElementById('atelierThemeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }

    // Wire Cross-Studio Look Handoff items inside overflow menu
    if (overflowPop && window.AfterglowHandoff) {
      overflowPop.querySelectorAll('.ag-handoff-item').forEach(item => {
        item.addEventListener('click', () => {
          closeOverflow();
          window.AfterglowHandoff.sendToStudio(item.dataset.target);
        });
      });
    }

    // Wire Unified Prompt Vault button
    const vaultBtn = document.getElementById('atelierVaultBtn');
    if (vaultBtn && window.AfterglowVault) {
      vaultBtn.addEventListener('click', () => window.AfterglowVault.openVaultModal(false));
      window.AfterglowVault.updateVaultBadge();
    }

    // Batch Series Exporter button inside .preview-buttons (.ag-more-actions-grid when present)
    const previewBtns = shell.querySelector('.preview-buttons');
    if (previewBtns && !document.getElementById('atelierExportSeriesBtn')) {
      const moreGrid = previewBtns.querySelector('.ag-more-actions-grid');
      const expBtn = document.createElement('button');
      expBtn.type = 'button';
      expBtn.id = 'atelierExportSeriesBtn';
      expBtn.className = moreGrid ? 'btn btn-secondary btn-small' : 'btn btn-secondary span2';
      expBtn.textContent = '📦 Export Series (.txt)';
      expBtn.title = 'Export Multi-Shot Series (.txt)';
      expBtn.addEventListener('click', () => {
        const promptEl = document.getElementById('prompt');
        const txt = promptEl ? promptEl.value : '';
        if (!txt.trim()) {
          window.AfterglowUtils.toast('Nothing to export — prompt is empty.');
          return;
        }
        const panelMatches = txt.match(/^(?:•\s*PANEL \d+|PANEL \d+|•\s*FRAME \d+|SHOT \d+|(?:REFERENCE-IMAGE EDIT|AI-GENERATED FACE[^\n]*)\s*—\s*STORYBOARD SHOT \d+)[\s\S]*?(?=^(?:•\s*PANEL \d+|PANEL \d+|•\s*FRAME \d+|SHOT \d+|(?:REFERENCE-IMAGE EDIT|AI-GENERATED FACE[^\n]*)\s*—\s*STORYBOARD SHOT \d+|CONTINUITY LOCK|CONTINUITY & REALISM SAFEGUARDS|COLOR HARMONY|AVOID \/ NEGATIVE GUIDANCE|OUTPUT INSTRUCTIONS|FINAL FACE-NOVELTY CHECK|-{10,})|(?![\s\S]))/gm);
        let out = txt;
        if (panelMatches && panelMatches.length > 1) {
          const baseHeader = txt.split(/COLLAGE PANEL CHOREOGRAPHY|4-SHOT EDITORIAL SET CHOREOGRAPHY|2×2 EDITORIAL COLLAGE(?: COMPOSITION & PANEL BLUEPRINT)?|6-FRAME 2×3 SALON CONTACT SHEET|3-PANEL SALON TRIPTYCH|4-IMAGE SALON EDITORIAL SET|PANEL-BY-PANEL PROGRESSION/)[0]
            .replace(/^(?:Create|Generate)[^\n]*(?:2×2 collage|contact sheet|triptych|four separate|composite sheet)[^\n]*/gim, 'Create one single standalone photorealistic frame matching the shared subject, haircut, outfit, and scene continuity.')
            .trim();
          out = panelMatches.map((p, idx) => `================ SHOT ${idx + 1} ================\n${baseHeader}\n\nACTIVE SHOT:\n${p.trim()}\n`).join('\n');
        }
        const blob = new Blob([out], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `afterglow-series-${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        window.AfterglowUtils.toast(panelMatches && panelMatches.length > 1
          ? `✓ Exported ${panelMatches.length}-shot series (.txt).`
          : '✓ Exported series prompt (.txt).');
      });
      (moreGrid || previewBtns).appendChild(expBtn);
    }

    // 7. Global Search Engine (Tabs + Visible Fields + Presets + Options)
    const searchInput = document.getElementById('atelierSearchInput');
    const searchResults = document.getElementById('atelierSearchResults');
    const searchTrigger = document.getElementById('atelierSearchTrigger');
    const searchCloseBtn = document.getElementById('atelierSearchCloseBtn');

    function collectSearchItems(query) {
      const q = (query || '').trim().toLowerCase();
      const hits = { studios: [], sections: [], fields: [], presets: [], vault: [] };

      // Studios (from AfterglowHandoff.STUDIO_LIST + Hub)
      const dir = [{ file: 'index.html?hub=1', label: '⊞ All Studios Hub' }, ...studioList];
      dir.forEach(s => {
        if (!q || s.label.toLowerCase().includes(q) || s.file.toLowerCase().includes(q)) {
          hits.studios.push(s);
        }
      });

      // Sections (#tabs .tab)
      document.querySelectorAll('#tabs .tab').forEach(tab => {
        const label = tab.textContent.replace(/\s+/g, ' ').trim();
        if (!q || label.toLowerCase().includes(q)) {
          hits.sections.push({ label, el: tab });
        }
      });

      // Fields: index across ALL sections if active studio API is available, otherwise current DOM
      const seenFieldIds = new Set();
      const studioApi = getActiveStudioApi();
      if (studioApi && typeof studioApi.getSections === 'function' && typeof studioApi.getFields === 'function') {
        const allSecs = studioApi.getSections() || [];
        const allFields = studioApi.getFields() || {};
        allSecs.forEach(sec => {
          const secFids = []
            .concat(Array.isArray(sec.fields) ? sec.fields : [])
            .concat(Array.isArray(sec.fineTuneFields) ? sec.fineTuneFields : []);
          secFids.forEach(fid => {
            if (seenFieldIds.has(fid)) return;
            if (typeof studioApi.isFieldVisible === 'function' && !studioApi.isFieldVisible(fid)) return;
            const fDef = allFields[fid];
            const fLabel = resolveLabel(fDef, studioApi.ctx);
            if (!fDef || !fLabel) return;
            seenFieldIds.add(fid);
            let matchedOpt = '';
            const searchableOpts = typeof studioApi.getVisibleOpts === 'function'
              ? studioApi.getVisibleOpts(fid)
              : (Array.isArray(fDef.opts) ? fDef.opts : []);
            if (q && Array.isArray(searchableOpts)) {
              const found = searchableOpts.find(o => (o.label || '').toLowerCase().includes(q) || (o.text || '').toLowerCase().includes(q));
              if (found) matchedOpt = found.label;
            }
            if (!q || fLabel.toLowerCase().includes(q) || matchedOpt) {
              hits.fields.push({ label: fLabel, secId: sec.id, secName: sec.name || sec.label || '', fieldId: fid, matchedOpt });
            }
          });
        });
      }

      document.querySelectorAll('#fields .field, #fineTuneArea .field').forEach(field => {
        const lbl = field.querySelector('.label-row label, :scope > label');
        const label = lbl ? lbl.textContent.trim() : '';
        if (!label) return;
        const forAttr = lbl.getAttribute('for') || '';
        const fid = forAttr.replace(/^field-/, '');
        if (fid && seenFieldIds.has(fid)) return;
        let matchedOpt = '';
        if (q) {
          field.querySelectorAll('option, .choice').forEach(opt => {
            if (!matchedOpt && opt.textContent.toLowerCase().includes(q)) {
              matchedOpt = opt.textContent.trim();
            }
          });
        }
        if (!q || label.toLowerCase().includes(q) || matchedOpt) {
          hits.fields.push({ label, matchedOpt, el: field });
        }
      });

      // Presets (#presets .preset)
      document.querySelectorAll('#presets .preset').forEach(preset => {
        const title = (preset.querySelector('strong')?.textContent || preset.textContent || '').trim();
        const sub = (preset.querySelector('small')?.textContent || '').trim();
        if (!q || title.toLowerCase().includes(q) || sub.toLowerCase().includes(q)) {
          hits.presets.push({ label: title, sub, el: preset });
        }
      });

      // Vault saved prompts
      hits.vault = [];
      if (window.AfterglowVault && typeof window.AfterglowVault.getAll === 'function') {
        window.AfterglowVault.getAll().forEach(v => {
          const hay = `${v.title} ${v.studioLabel} ${(v.tags || []).join(' ')} ${v.prompt}`.toLowerCase();
          if (!q || hay.includes(q)) {
            hits.vault.push(v);
          }
        });
      }

      return hits;
    }

    function renderSearchResults(query) {
      const q = (query || '').trim().toLowerCase();
      const hits = collectSearchItems(query);
      const parts = [];

      if (hits.studios.length && (q || !hits.fields.length)) {
        parts.push(`<div class="atelier-search-group">Studios (${hits.studios.length})</div>`);
        hits.studios.slice(0, 6).forEach((s, i) => {
          parts.push(`<button type="button" class="atelier-search-hit" data-kind="studio" data-idx="${i}"><span><strong>${escapeHtml(s.label)}</strong></span><span class="atelier-search-hit-tag">Studio</span></button>`);
        });
      }
      if (hits.sections.length) {
        parts.push(`<div class="atelier-search-group">Sections (${hits.sections.length})</div>`);
        hits.sections.slice(0, 8).forEach((h, i) => {
          parts.push(`<button type="button" class="atelier-search-hit" data-kind="section" data-idx="${i}"><span><strong>${escapeHtml(h.label)}</strong></span><span class="atelier-search-hit-tag">Section</span></button>`);
        });
      }
      if (hits.fields.length) {
        parts.push(`<div class="atelier-search-group">Controls (${hits.fields.length})</div>`);
        hits.fields.slice(0, 12).forEach((h, i) => {
          const sub = [h.secName ? `in ${h.secName}` : '', h.matchedOpt ? `Matches: ${h.matchedOpt}` : ''].filter(Boolean).join(' · ');
          parts.push(`<button type="button" class="atelier-search-hit" data-kind="field" data-idx="${i}"><span><strong>${escapeHtml(h.label)}</strong>${sub ? `<small>${escapeHtml(sub)}</small>` : ''}</span><span class="atelier-search-hit-tag">Control</span></button>`);
        });
      }
      if (hits.presets.length) {
        parts.push(`<div class="atelier-search-group">Presets (${hits.presets.length})</div>`);
        hits.presets.slice(0, 8).forEach((h, i) => {
          parts.push(`<button type="button" class="atelier-search-hit" data-kind="preset" data-idx="${i}"><span><strong>${escapeHtml(h.label)}</strong>${h.sub ? `<small>${escapeHtml(h.sub)}</small>` : ''}</span><span class="atelier-search-hit-tag">Preset</span></button>`);
        });
      }
      if (hits.vault && hits.vault.length) {
        parts.push(`<div class="atelier-search-group">Prompt Vault (${hits.vault.length})</div>`);
        hits.vault.slice(0, 6).forEach((v, i) => {
          parts.push(`<button type="button" class="atelier-search-hit" data-kind="vault" data-idx="${i}"><span><strong>${escapeHtml(v.title)}</strong><small>${escapeHtml(v.studioLabel)}${v.ratio ? ' · ' + escapeHtml(v.ratio) : ''}</small></span><span class="atelier-search-hit-tag">Vault</span></button>`);
        });
      }

      if (!parts.length) {
        parts.push(`<div style="padding:18px;text-align:center;color:var(--muted);font-size:13px;">No matching studios, sections, controls, or presets found for "${escapeHtml(query)}".</div>`);
      }

      searchResults.innerHTML = parts.join('');
      searchResults.querySelectorAll('.atelier-search-hit').forEach(btn => {
        btn.addEventListener('click', () => {
          const kind = btn.dataset.kind;
          const idx = Number(btn.dataset.idx);
          if (rail) rail.classList.remove('mobile-open');
          document.querySelector('.preview.drawer-open')?.classList.remove('drawer-open');
          document.getElementById('drawerBackdrop')?.classList.remove('active');
          if (!window.AfterglowUtils?.hasOpenModal?.('#atelierSearchModal')) {
            document.body.style.overflow = '';
          }
          if (typeof setMobileTab === 'function') setMobileTab('build');
          closeSearch();
          if (kind === 'studio' && hits.studios[idx]) {
            window.location.href = hits.studios[idx].file;
          } else if (kind === 'section' && hits.sections[idx]) {
            hits.sections[idx].el.click();
          } else if (kind === 'field' && hits.fields[idx]) {
            const h = hits.fields[idx];
            const api = getActiveStudioApi();
            if (h.secId && api && typeof api.goSection === 'function') {
              api.goSection(h.secId);
            }
            const esc = (v) => (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') ? CSS.escape(v) : String(v).replace(/["\\]/g, '\\$&');
            const target = h.el || (h.fieldId ? document.querySelector(`[data-field-id="${esc(h.fieldId)}"], #field-${esc(h.fieldId)}`)?.closest('.field') : null);
            if (target) {
              openAncestorDetails(target);
              target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              target.classList.add('atelier-flash');
              setTimeout(() => target.classList.remove('atelier-flash'), 1400);
            }
          } else if (kind === 'preset' && hits.presets[idx]) {
            hits.presets[idx].el.click();
          } else if (kind === 'vault' && hits.vault && hits.vault[idx] && window.AfterglowVault) {
            const prefillQuery = (searchInput.value || '').trim();
            window.AfterglowVault.openVaultModal(false);
            if (prefillQuery) {
              const vSearch = document.getElementById('agVaultSearchInput');
              if (vSearch) {
                vSearch.value = prefillQuery;
                vSearch.dispatchEvent(new Event('input', { bubbles: true }));
              }
            }
          }
        });
      });
    }

    let releaseSearchFocus = null;
    let searchFocusTimer = null;
    let searchTimer = null;

    function openSearch() {
      closePresetsDrawer();
      if (rail && rail.classList.contains('mobile-open')) {
        rail.classList.remove('mobile-open');
        syncMobileNavTab();
      }
      searchModal.classList.add('open');
      syncBackdrop();
      searchInput.value = '';
      renderSearchResults('');
      if (releaseSearchFocus) { releaseSearchFocus(); releaseSearchFocus = null; }
      if (window.AfterglowUtils && typeof window.AfterglowUtils.trapFocus === 'function') {
        releaseSearchFocus = window.AfterglowUtils.trapFocus(searchModal, closeSearch);
      }
      clearTimeout(searchFocusTimer);
      searchFocusTimer = setTimeout(() => {
        try { searchInput.focus(); } catch (e) {}
      }, 20);
    }

    function closeSearch() {
      clearTimeout(searchFocusTimer);
      searchFocusTimer = null;
      clearTimeout(searchTimer);
      searchTimer = null;
      if (!searchModal.classList.contains('open')) return;
      searchModal.classList.remove('open');
      if (releaseSearchFocus) { releaseSearchFocus(); releaseSearchFocus = null; }
      syncBackdrop();
      syncMobileNavTab();
    }

    if (searchTrigger) searchTrigger.addEventListener('click', openSearch);
    if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);
    backdrop.addEventListener('click', () => { closeSearch(); closePresetsDrawer(); });
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => renderSearchResults(searchInput.value), 40);
    });
    searchInput.addEventListener('keydown', (e) => {
      const hits = Array.from(searchResults.querySelectorAll('.atelier-search-hit'));
      if (!hits.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const cur = hits.findIndex(h => h.classList.contains('kbd-active'));
        const next = e.key === 'ArrowDown'
          ? (cur < 0 ? 0 : Math.min(hits.length - 1, cur + 1))
          : (cur <= 0 ? 0 : cur - 1);
        hits.forEach(h => h.classList.remove('kbd-active'));
        hits[next].classList.add('kbd-active');
        hits[next].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        const active = hits.find(h => h.classList.contains('kbd-active')) || hits[0];
        if (active) {
          e.preventDefault();
          active.click();
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (searchModal.classList.contains('open')) closeSearch();
        else openSearch();
      } else if (e.key === 'Escape') {
        if (window.AfterglowUtils.hasOpenModal('#atelierSearchModal')) return;
        closeOverflow();
        closeStudioPopover();
        if (searchModal.classList.contains('open')) closeSearch();
        else if (presetStrip && presetStrip.classList.contains('atelier-presets-open')) closePresetsDrawer();
        else if (typeof setMobileTab === 'function' && ((rail && rail.classList.contains('mobile-open')) || document.querySelector('.preview.drawer-open'))) {
          setMobileTab('build');
        }
      }
    });

    // Clear stale mobile drawer/backdrop states when crossing the 960px breakpoint
    let wasMobile = window.innerWidth <= 960;
    window.addEventListener('resize', () => {
      const isMobile = window.innerWidth <= 960;
      if (isMobile === wasMobile) return;
      wasMobile = isMobile;
      if (!isMobile) {
        if (rail) rail.classList.remove('mobile-open');
        const previewEl = shell.querySelector('.preview');
        if (previewEl) previewEl.classList.remove('drawer-open');
        document.getElementById('drawerBackdrop')?.classList.remove('active');
        syncBackdrop();
        if (!window.AfterglowUtils?.hasOpenModal?.()) {
          document.body.style.overflow = '';
        }
        syncMobileNavTab();
      }
    });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  window.AfterglowShell = {
    init: initAtelierShell,
    applyTheme,
    applyUiMode,
    openAncestorDetails
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAtelierShell);
  } else {
    initAtelierShell();
  }
})();
