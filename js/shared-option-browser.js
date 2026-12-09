/* ==========================================================================
   AFTERGLOW SHARED OPTION BROWSER & SMART SEARCH (js/shared-option-browser.js)
   Provides multi-token full-text search, Starred/Recent persistence, and a
   spacious two-pane Option Browser modal for 30+ / 100+ option menus.
   ========================================================================== */
(function () {
  'use strict';

  const FAV_KEY = 'afterglow_fav_opts_v1';
  const RECENT_KEY = 'afterglow_recent_opts_v1';

  function loadMap(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveMap(key, map) {
    try { localStorage.setItem(key, JSON.stringify(map)); } catch (e) {}
  }

  function getFavorites(fieldId) {
    const m = loadMap(FAV_KEY);
    return Array.isArray(m[fieldId]) ? m[fieldId] : [];
  }
  function toggleFavorite(fieldId, label) {
    const m = loadMap(FAV_KEY);
    const arr = Array.isArray(m[fieldId]) ? m[fieldId] : [];
    const idx = arr.indexOf(label);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.unshift(label);
    m[fieldId] = arr.slice(0, 30);
    saveMap(FAV_KEY, m);
    return idx < 0;
  }

  function getRecents(fieldId) {
    const m = loadMap(RECENT_KEY);
    return Array.isArray(m[fieldId]) ? m[fieldId] : [];
  }
  function recordRecent(fieldId, label) {
    if (!fieldId || !label) return;
    const m = loadMap(RECENT_KEY);
    const arr = Array.isArray(m[fieldId]) ? m[fieldId].filter(x => x !== label) : [];
    arr.unshift(label);
    m[fieldId] = arr.slice(0, 6);
    saveMap(RECENT_KEY, m);
  }

  function matchesTokens(blob, query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    const hay = (blob || '').toLowerCase();
    return tokens.every(t => hay.includes(t));
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const QUICK_PILL_DEFS = [
    // Tools & Grooming
    { label: 'Razor', q: 'razor', re: /\brazors?\b/ },
    { label: 'Foil Shaver', q: 'foil', re: /\b(?:foil|shaver)\b/ },
    { label: 'Trimmer', q: 'trimmer', re: /\btrimmers?\b/ },
    { label: 'Clipper', q: 'clipper', re: /\bclippers?\b/ },
    { label: 'Scissors', q: 'scissor', re: /\b(?:scissors?|shears?)\b/ },
    { label: 'Combing', q: 'comb', re: /\bcomb(?:ing|s)?\b/ },
    { label: 'Lather / Foam', q: 'lather', re: /\b(?:lather|foam)\b/ },
    { label: 'Steam Towel', q: 'towel', re: /\btowels?\b/ },
    // Anatomy & Zones
    { label: 'Nape', q: 'nape', re: /\bnape\b/ },
    { label: 'Cheek / Jaw', q: 'jawline', re: /\b(?:jawline|jaw|cheekbone|cheek)\b/ },
    { label: 'Behind Ear', q: 'ear', re: /\bbehind[- ]the[- ]ear|\bbehind[- ]ear|\bearlobe\b/ },
    { label: 'Temples', q: 'temple', re: /\btemples?\b/ },
    { label: 'Sideburns', q: 'sideburn', re: /\bsideburns?\b/ },
    { label: 'Crown', q: 'crown', re: /\bcrown\b/ },
    { label: 'Bangs', q: 'bangs', re: /\b(?:bangs|fringe)\b/ },
    { label: 'Layers', q: 'layer', re: /\blayers?|layered\b/ },
    { label: 'Ends / Tips', q: 'ends', re: /\b(?:ends|tips)\b/ },
    // Haircuts & Moisture
    { label: 'Bob', q: 'bob', re: /\bbobs?\b/ },
    { label: 'Pixie', q: 'pixie', re: /\bpixie\b/ },
    { label: 'Ponytail', q: 'pony', re: /\bponytail\b/ },
    { label: 'Blowout / Dry', q: 'blow', re: /\b(?:blowout|blow-?dry|blown-?out)\b/ },
    { label: 'Wet / Mist', q: 'wet', re: /\b(?:wet|mist|soaked|damp)\b/ },
    // Pose, Camera & Wardrobe
    { label: 'Mirror', q: 'mirror', re: /\bmirrors?\b/ },
    { label: 'Profile', q: 'profile', re: /\bprofile\b/ },
    { label: 'Over-Shoulder', q: 'over-the-shoulder', re: /\bover[- ](?:the[- ])?shoulder\b/ },
    { label: 'Seated', q: 'seated', re: /\b(?:seated|sitting|stool|chair)\b/ },
    { label: 'Standing', q: 'standing', re: /\bstanding\b/ },
    { label: 'Walking', q: 'walking', re: /\b(?:walking|stride|stroll)\b/ },
    { label: 'Close-Up', q: 'close-up', re: /\bclose[- ]up\b/ },
    { label: 'Wide Shot', q: 'wide', re: /\bwide[- ](?:shot|angle|leg)\b/ },
    { label: 'Macro', q: 'macro', re: /\bmacro\b/ },
    { label: 'Low Angle', q: 'low-angle', re: /\blow[- ]angle\b/ },
    { label: 'Sunset', q: 'sunset', re: /\b(?:sunset|golden[- ]hour|dusk)\b/ },
    { label: 'Neon', q: 'neon', re: /\bneon\b/ },
    { label: 'Daylight', q: 'daylight', re: /\bdaylight\b/ },
    { label: 'Saree', q: 'saree', re: /\bsaree\b/ },
    { label: 'Denim', q: 'denim', re: /\b(?:denim|jeans)\b/ },
    { label: 'Bikini', q: 'bikini', re: /\bbikini\b/ },
    { label: 'Linen', q: 'linen', re: /\blinen\b/ },
    { label: 'Leather', q: 'leather', re: /\bleather\b/ }
  ];

  const STOP_WORDS = new Set([
    'with', 'from', 'that', 'this', 'into', 'over', 'your', 'just', 'very', 'more',
    'some', 'only', 'both', 'each', 'hair', 'model', 'woman', 'female', 'adult',
    'look', 'style', 'scene', 'frame', 'panel', 'clean', 'soft', 'warm', 'natural',
    'authentic', 'subtle', 'gentle', 'client', 'male', 'barber', 'active', 'length',
    'finish', 'sheen', 'light', 'texture', 'front', 'back', 'side', 'wearing'
  ]);

  function computePillsForPool(pool) {
    if (!pool || pool.length < 6) return [];
    const blobs = pool.map(o => `${o.label || ''} ${o.text || ''}`.toLowerCase());
    const curated = [];
    const usedQ = new Set();

    QUICK_PILL_DEFS.forEach(p => {
      const cnt = blobs.filter(b => p.re.test(b)).length;
      if (cnt >= 2 && cnt < pool.length) {
        const ratio = cnt / pool.length;
        const score = 1 - Math.abs(ratio - 0.3);
        curated.push({ label: p.label, q: p.q, cnt, score });
        usedQ.add(p.q);
      }
    });
    curated.sort((a, b) => b.score - a.score);

    // Always extract dynamic frequent words from the active pool so filters adapt to any menu/category
    const wordCounts = new Map();
    blobs.forEach(b => {
      const words = new Set(b.replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w.length >= 4 && !STOP_WORDS.has(w) && !usedQ.has(w)));
      words.forEach(w => wordCounts.set(w, (wordCounts.get(w) || 0) + 1));
    });
    const dynamic = [];
    wordCounts.forEach((cnt, w) => {
      if (cnt >= 2 && cnt < pool.length) {
        const ratio = cnt / pool.length;
        dynamic.push({ label: w.charAt(0).toUpperCase() + w.slice(1), q: w, cnt, score: 0.85 - Math.abs(ratio - 0.28) });
      }
    });
    dynamic.sort((a, b) => b.score - a.score);

    // Blend top 5 curated + top 3 dynamic (or fill up to 8)
    const merged = [];
    const seenLabels = new Set();
    for (const item of [...curated.slice(0, 5), ...dynamic.slice(0, 4), ...curated.slice(5), ...dynamic.slice(4)]) {
      if (seenLabels.has(item.label.toLowerCase()) || usedQ.has(item.label.toLowerCase()) && !curated.includes(item)) continue;
      seenLabels.add(item.label.toLowerCase());
      merged.push(item);
      if (merged.length >= 8) break;
    }
    return merged;
  }

  let activeModal = null;

  function closeModal() {
    if (activeModal) {
      activeModal.remove();
      activeModal = null;
      document.removeEventListener('keydown', onModalKeyDown, true);
    }
  }

  function onModalKeyDown(e) {
    if (!activeModal) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
      return;
    }
    const cards = Array.from(activeModal.querySelectorAll('.ag-ob-card'));
    if (!cards.length) return;
    const curIdx = cards.findIndex(c => c.classList.contains('kbd-active'));
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      if (document.activeElement?.classList.contains('ag-ob-search') && e.key === 'ArrowRight') return;
      e.preventDefault();
      const next = curIdx < 0 ? 0 : Math.min(cards.length - 1, curIdx + (e.key === 'ArrowDown' ? 2 : 1));
      cards.forEach(c => c.classList.remove('kbd-active'));
      cards[next].classList.add('kbd-active');
      cards[next].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      if (document.activeElement?.classList.contains('ag-ob-search') && e.key === 'ArrowLeft') return;
      e.preventDefault();
      const prev = curIdx <= 0 ? 0 : Math.max(0, curIdx - (e.key === 'ArrowUp' ? 2 : 1));
      cards.forEach(c => c.classList.remove('kbd-active'));
      cards[prev].classList.add('kbd-active');
      cards[prev].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && document.activeElement?.classList.contains('ag-ob-search')) {
      e.preventDefault();
      const target = cards[curIdx >= 0 ? curIdx : 0];
      if (target) target.click();
    }
  }

  function open(cfg) {
    closeModal();
    const {
      fieldId = 'field',
      fieldLabel = 'Options',
      opts = [],
      currentOpt = null,
      formatCat = (c) => c,
      onSelect = () => {}
    } = cfg || {};

    if (!opts.length) return;

    let activeCat = 'all';
    let query = '';
    let activePillQ = '';
    let onlySynergy = false;

    // Collect unique categories
    const cats = [];
    const seen = new Set();
    opts.forEach(o => {
      if (o.cat && o.cat !== 'all' && !seen.has(o.cat)) {
        seen.add(o.cat);
        cats.push(o.cat);
      }
    });

    const backdrop = document.createElement('div');
    backdrop.className = 'ag-opt-browser-backdrop';
    backdrop.innerHTML = `
      <div class="ag-opt-browser" role="dialog" aria-modal="true" aria-label="Browse ${escapeHtml(fieldLabel)}">
        <div class="ag-ob-header">
          <div class="ag-ob-title-row">
            <div>
              <h3 class="ag-ob-title">${escapeHtml(fieldLabel)}</h3>
              <span class="ag-ob-count"></span>
            </div>
            <button type="button" class="btn btn-quiet btn-small ag-ob-close" title="Close (Esc)">✕</button>
          </div>
          <div class="ag-ob-search-row">
            <input type="search" class="ag-ob-search" placeholder="Search by name, tool, or prompt keyword (e.g. foil nape, wide-tooth, blowout)…" autocomplete="off">
          </div>
          <div class="ag-ob-pills" style="display:none;"></div>
        </div>
        <div class="ag-ob-body">
          <aside class="ag-ob-sidebar"></aside>
          <div class="ag-ob-grid-wrap">
            <div class="ag-ob-grid"></div>
          </div>
        </div>
      </div>
    `;

    const sidebar = backdrop.querySelector('.ag-ob-sidebar');
    const grid = backdrop.querySelector('.ag-ob-grid');
    const countEl = backdrop.querySelector('.ag-ob-count');
    const searchEl = backdrop.querySelector('.ag-ob-search');
    const pillsEl = backdrop.querySelector('.ag-ob-pills');

    function getCategoryPool() {
      const favs = new Set(getFavorites(fieldId));
      const recs = new Set(getRecents(fieldId));
      return opts.filter(o => {
        if (activeCat === '__fav__') return favs.has(o.label);
        if (activeCat === '__rec__') return recs.has(o.label);
        if (activeCat !== 'all' && o.cat !== activeCat) return false;
        return true;
      });
    }

    function renderPills() {
      const pool = getCategoryPool();
      const pills = computePillsForPool(pool);
      const synCount = (window.AfterglowSynergy && typeof window.AfterglowSynergy.getOptionSynergy === 'function')
        ? pool.filter(o => !currentOpt || currentOpt.label !== o.label).filter(o => window.AfterglowSynergy.getOptionSynergy(fieldId, o)).length
        : 0;
      if (!pills.length && synCount < 1) {
        pillsEl.style.display = 'none';
        pillsEl.innerHTML = '';
        return;
      }
      pillsEl.style.display = 'flex';
      const synPillHtml = synCount >= 1
        ? `<button type="button" class="ag-ob-pill ag-ob-pill-syn ${onlySynergy ? 'active' : ''}" data-syn="1">✨ Enhances Look (${synCount})</button>`
        : '';
      pillsEl.innerHTML = `<span class="ag-ob-pills-lbl">Quick filters:</span>` +
        synPillHtml +
        pills.map(p => `<button type="button" class="ag-ob-pill ${activePillQ === p.q ? 'active' : ''}" data-q="${escapeHtml(p.q)}">${escapeHtml(p.label)}</button>`).join('');
      pillsEl.querySelectorAll('.ag-ob-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          if (pill.dataset.syn) {
            onlySynergy = !onlySynergy;
          } else {
            const pq = pill.dataset.q || '';
            activePillQ = (activePillQ === pq) ? '' : pq;
          }
          renderPills();
          renderGrid();
        });
      });
    }

    function getOptBlob(o) {
      return `${o.label || ''} ${o.text || ''} ${formatCat(o.cat || '')}`.toLowerCase();
    }

    function renderSidebar() {
      const favs = new Set(getFavorites(fieldId));
      const recs = new Set(getRecents(fieldId));
      const items = [
        { id: 'all', label: '✦ All Options', count: opts.length },
        { id: '__fav__', label: '★ Starred', count: opts.filter(o => favs.has(o.label)).length },
        { id: '__rec__', label: '🕒 Recently Used', count: opts.filter(o => recs.has(o.label)).length }
      ];
      cats.forEach(c => {
        items.push({ id: c, label: formatCat(c), count: opts.filter(o => o.cat === c).length });
      });

      sidebar.innerHTML = items.map(it => `
        <button type="button" class="ag-ob-cat-btn ${activeCat === it.id ? 'active' : ''}" data-cat="${escapeHtml(it.id)}">
          <span class="ag-ob-cat-name">${escapeHtml(it.label)}</span>
          <span class="ag-ob-cat-cnt">${it.count}</span>
        </button>
      `).join('');

      sidebar.querySelectorAll('.ag-ob-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.cat || 'all';
          activePillQ = '';
          renderSidebar();
          renderPills();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const favs = new Set(getFavorites(fieldId));
      const recs = getRecents(fieldId);
      const effectiveQ = [query, activePillQ].filter(Boolean).join(' ').trim();

      let filtered = opts.filter(o => {
        if (activeCat === '__fav__' && !favs.has(o.label)) return false;
        if (activeCat === '__rec__' && !recs.includes(o.label)) return false;
        if (activeCat !== 'all' && activeCat !== '__fav__' && activeCat !== '__rec__' && o.cat !== activeCat) return false;
        if (onlySynergy && window.AfterglowSynergy?.getOptionSynergy) {
          if (!window.AfterglowSynergy.getOptionSynergy(fieldId, o)) return false;
        }
        return matchesTokens(getOptBlob(o), effectiveQ);
      });

      if (activeCat === '__rec__') {
        filtered.sort((a, b) => recs.indexOf(a.label) - recs.indexOf(b.label));
      }

      countEl.textContent = `${filtered.length} of ${opts.length} options`;

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="ag-ob-empty">
            <p>No matching options${activeCat !== 'all' ? ' in this category' : ''}.</p>
            ${activeCat !== 'all' ? `<button type="button" class="btn btn-secondary btn-small ag-ob-reset-cat">Search across All (${opts.length})</button>` : ''}
          </div>
        `;
        grid.querySelector('.ag-ob-reset-cat')?.addEventListener('click', () => {
          activeCat = 'all';
          activePillQ = '';
          renderSidebar();
          renderPills();
          renderGrid();
        });
        return;
      }

      grid.innerHTML = '';
      const currentFieldText = currentOpt ? `${currentOpt.label || ''} ${currentOpt.text || ''}`.trim() : '';
      filtered.forEach(o => {
        const isSel = currentOpt && (currentOpt === o || currentOpt.label === o.label);
        const isFav = favs.has(o.label);
        const conflict = (!isSel && window.AfterglowLinter && typeof window.AfterglowLinter.getOptionConflict === 'function')
          ? window.AfterglowLinter.getOptionConflict(`${o.label || ''} ${o.text || ''}`, currentFieldText)
          : null;
        const synergy = (!isSel && !conflict && window.AfterglowSynergy && typeof window.AfterglowSynergy.getOptionSynergy === 'function')
          ? window.AfterglowSynergy.getOptionSynergy(fieldId, o)
          : null;
        let title = o.label || '';
        let kicker = '';
        if (title.includes(' · ')) {
          const parts = title.split(' · ');
          kicker = parts[0];
          title = parts.slice(1).join(' · ');
        } else if (title.includes(' — ')) {
          const parts = title.split(' — ');
          kicker = parts[0];
          title = parts.slice(1).join(' — ');
        }
        const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const showPreview = o.text && o.text.length > 8 && norm(o.text) !== norm(title) && !norm(o.text).startsWith(norm(title).slice(0, 28));
        const preview = showPreview ? o.text : '';
        const catText = (o.cat && o.cat !== 'all' && activeCat === 'all' && !kicker) ? formatCat(o.cat) : '';

        const card = document.createElement('div');
        card.className = 'ag-ob-card' + (isSel ? ' selected' : '') + (conflict ? ' ag-ob-card-blocked' : '') + (synergy ? ' ag-ob-card-synergy' : '');
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', conflict ? '-1' : '0');
        if (conflict) {
          card.setAttribute('aria-disabled', 'true');
          card.title = `${conflict.title} (conflicts with: ${conflict.conflictingPhrase})`;
        } else if (synergy) {
          card.title = synergy.reason;
        }
        card.innerHTML = `
          <div class="ag-ob-card-top">
            <div class="ag-ob-card-titles">
              ${kicker ? `<div class="ag-ob-card-sub">${escapeHtml(kicker)}</div>` : ''}
              <div class="ag-ob-card-title">${escapeHtml(title)}</div>
            </div>
            <button type="button" class="ag-ob-star ${isFav ? 'fav' : ''}" title="${isFav ? 'Remove from Starred' : 'Add to Starred'}">${isFav ? '★' : '☆'}</button>
          </div>
          ${preview ? `<div class="ag-ob-card-preview">${escapeHtml(preview)}</div>` : ''}
          ${(catText || isSel || conflict || synergy) ? `
            <div class="ag-ob-card-meta">
              ${catText ? `<span class="ag-ob-card-cat">${escapeHtml(catText)}</span>` : '<span></span>'}
              ${conflict ? `<span class="ag-ob-block-badge">🚫 ${escapeHtml(conflict.conflictingPhrase)}</span>` : (isSel ? `<span class="ag-ob-card-sel">✓ Active</span>` : (synergy ? `<span class="ag-ob-synergy-badge" title="${escapeHtml(synergy.reason)}">✨ Pairs w/ ${escapeHtml(synergy.shortTarget)}</span>` : ''))}
            </div>
          ` : ''}
        `;

        card.querySelector('.ag-ob-star').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFavorite(fieldId, o.label);
          renderSidebar();
          renderGrid();
        });

        card.addEventListener('click', (e) => {
          if (conflict) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          recordRecent(fieldId, o.label);
          closeModal();
          onSelect(o);
        });
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.click();
          }
        });
        grid.appendChild(card);
      });
    }

    backdrop.querySelector('.ag-ob-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    searchEl.addEventListener('input', () => {
      query = searchEl.value;
      renderGrid();
    });

    document.body.appendChild(backdrop);
    activeModal = backdrop;
    renderSidebar();
    renderPills();
    renderGrid();
    document.addEventListener('keydown', onModalKeyDown, true);
    setTimeout(() => searchEl.focus(), 10);
  }

  function filterMenu(menu, q, activeCat = 'all') {
    let shown = 0;
    const list = menu.querySelector('.option-list');
    if (!list) return;
    const allChoices = Array.from(list.querySelectorAll('.choice'));
    allChoices.forEach(b => {
      b.classList.remove('kbd-active');
      const blob = b.dataset.searchBlob || b.textContent;
      const textOk = matchesTokens(blob, q);
      const catOk = (activeCat === 'all') || (b.dataset.cat === activeCat);
      const ok = textOk && catOk;
      b.classList.toggle('hidden', !ok);
      if (ok) shown++;
    });
    const cntEl = menu.querySelector('.select-match-count');
    if (cntEl) cntEl.textContent = `${shown} / ${allChoices.length}`;
    list.querySelectorAll('.choice-group-header').forEach(header => {
      let next = header.nextElementSibling;
      let hasVisible = false;
      while (next && !next.classList.contains('choice-group-header')) {
        if (next.classList.contains('choice') && !next.classList.contains('hidden')) {
          hasVisible = true;
          break;
        }
        next = next.nextElementSibling;
      }
      header.classList.toggle('hidden', !hasVisible);
    });
    let no = menu.querySelector('.no-results');
    if (!shown) {
      if (!no) {
        no = document.createElement('div');
        no.className = 'no-results';
        list.appendChild(no);
      }
      no.innerHTML = '<span>No matching options' + (activeCat !== 'all' ? ' in this category' : '') + '.</span>' +
        (activeCat !== 'all' ? '<button type="button" class="btn btn-secondary btn-small select-reset-cat">Search across All</button>' : '');
      no.querySelector('.select-reset-cat')?.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.querySelector('.select-category-chip[data-cat="all"]')?.click();
      });
    } else if (no) {
      no.remove();
    }
  }

  function createCustomSelect(cfg) {
    const {
      id,
      label = '',
      opts = [],
      activeOpt = null,
      isLocked = false,
      lockTitle = '',
      onToggleLock = () => {},
      onSelect = () => {},
      formatCat = (c) => c
    } = cfg || {};

    const wrap = document.createElement('div');
    wrap.className = 'field';
    wrap.dataset.fieldId = id;

    const lab = document.createElement('div');
    lab.className = 'field-label';
    lab.innerHTML = `<span>${escapeHtml(label)}</span><div style="display:flex;align-items:center;gap:6px;"><span class="field-count" style="font-size:11px;color:var(--muted);">${opts.length} options</span><button type="button" class="lock-btn ${isLocked ? 'locked' : ''}" title="${escapeHtml(lockTitle)}">${isLocked ? '🔒' : '🔓'}</button></div>`;
    lab.querySelector('.lock-btn').addEventListener('click', onToggleLock);

    const custom = document.createElement('div');
    custom.className = 'custom-select';
    custom.dataset.id = id;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'select-trigger';
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `<span class="current">${escapeHtml(activeOpt?.label || '')}</span><span class="chevron">⌄</span>`;

    const menu = document.createElement('div');
    menu.className = 'select-menu';
    menu.innerHTML = `<div class="select-menu-toolbar"><input class="select-search" type="search" placeholder="Search ${escapeHtml(label.toLowerCase())}…"><span class="select-match-count"></span>${opts.length >= 25 ? `<button type="button" class="select-browse-btn" title="Open Option Browser">⤢ Browse</button>` : ''}</div><div class="option-list"></div>`;

    const list = menu.querySelector('.option-list');

    let currentActiveOpt = activeOpt;
    const pickOption = (o) => {
      currentActiveOpt = o;
      recordRecent(id, o.label);
      custom.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.querySelector('.current').textContent = o.label;
      onSelect(o);
      document.dispatchEvent(new CustomEvent('afterglow:option-selected', {
        detail: { fieldId: id, option: o, sourceEl: wrap }
      }));
    };

    menu.querySelector('.select-browse-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      custom.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      open({ fieldId: id, fieldLabel: label, opts, currentOpt: currentActiveOpt, formatCat, onSelect: pickOption });
    });

    const cats = [];
    const seen = new Set();
    opts.forEach(o => {
      if (o.cat && o.cat !== 'all' && !seen.has(o.cat)) {
        seen.add(o.cat);
        cats.push(o.cat);
      }
    });

    if (cats.length >= 2) {
      const catBar = document.createElement('div');
      catBar.className = 'select-category-bar';
      const allChip = document.createElement('button');
      allChip.type = 'button';
      allChip.className = 'select-category-chip active';
      allChip.dataset.cat = 'all';
      allChip.textContent = `✦ All (${opts.length})`;
      catBar.appendChild(allChip);

      cats.forEach(c => {
        const cnt = opts.filter(o => o.cat === c).length;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'select-category-chip';
        chip.dataset.cat = c;
        chip.textContent = `${formatCat(c)} (${cnt})`;
        catBar.appendChild(chip);
      });

      catBar.addEventListener('click', (e) => {
        const chip = e.target.closest('.select-category-chip');
        if (!chip) return;
        catBar.querySelectorAll('.select-category-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const inp = menu.querySelector('.select-search');
        filterMenu(menu, inp ? inp.value : '', chip.dataset.cat || 'all');
      });
      menu.insertBefore(catBar, list);
    }

    const makeBtn = (o) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice' + (activeOpt && activeOpt.label === o.label ? ' selected' : '');
      if (o.cat) b.dataset.cat = o.cat;
      b.dataset.searchBlob = `${o.label || ''} ${o.text || ''} ${formatCat(o.cat || '')}`.toLowerCase();
      if (o.label.includes(' · ')) {
        const [t, ...sub] = o.label.split(' · ');
        b.innerHTML = `<span class="choice-title">${escapeHtml(t)}</span><span class="choice-subtitle">${escapeHtml(sub.join(' · '))}</span>`;
      } else if (o.label.includes(' — ')) {
        const [t, ...sub] = o.label.split(' — ');
        b.innerHTML = `<span class="choice-title">${escapeHtml(t)}</span><span class="choice-subtitle">${escapeHtml(sub.join(' — '))}</span>`;
      } else {
        b.innerHTML = `<span class="choice-title">${escapeHtml(o.label)}</span>`;
      }
      b.addEventListener('click', () => pickOption(o));
      return b;
    };

    if (cats.length >= 2) {
      cats.forEach(c => {
        const cOpts = opts.filter(o => o.cat === c);
        if (!cOpts.length) return;
        const grp = document.createElement('div');
        grp.className = 'choice-group-header';
        grp.dataset.cat = c;
        grp.textContent = formatCat(c);
        list.appendChild(grp);
        cOpts.forEach(o => list.appendChild(makeBtn(o)));
      });
      opts.filter(o => !o.cat || o.cat === 'all').forEach(o => list.appendChild(makeBtn(o)));
    } else {
      opts.forEach(o => list.appendChild(makeBtn(o)));
    }

    trigger.addEventListener('click', (e) => {
      if (opts.length >= NATIVE_BROWSE_THRESHOLD) {
        e.stopPropagation();
        open({ fieldId: id, fieldLabel: label, opts, currentOpt: currentActiveOpt, formatCat, onSelect: pickOption });
        return;
      }
      const was = custom.classList.contains('open');
      document.querySelectorAll('.custom-select.open').forEach(x => {
        x.classList.remove('open');
        x.querySelector('.select-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!was) {
        custom.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        const inp = menu.querySelector('.select-search');
        if (inp) {
          inp.value = '';
          const chip = menu.querySelector('.select-category-chip.active');
          filterMenu(menu, '', chip ? chip.dataset.cat : 'all');
          inp.focus({ preventScroll: true });
        }
        const sel = menu.querySelector('.choice.selected:not(.hidden)');
        if (sel) sel.scrollIntoView({ block: 'nearest' });
      }
    });

    const inp = menu.querySelector('.select-search');
    inp.addEventListener('input', () => {
      const chip = menu.querySelector('.select-category-chip.active');
      filterMenu(menu, inp.value, chip ? chip.dataset.cat : 'all');
    });
    inp.addEventListener('keydown', (e) => {
      const visible = Array.from(menu.querySelectorAll('.choice:not(.hidden)'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!visible.length) return;
        const cur = visible.findIndex(x => x.classList.contains('kbd-active'));
        const next = e.key === 'ArrowDown'
          ? (cur < 0 ? 0 : Math.min(visible.length - 1, cur + 1))
          : (cur <= 0 ? 0 : cur - 1);
        visible.forEach(x => x.classList.remove('kbd-active'));
        visible[next].classList.add('kbd-active');
        visible[next].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const target = visible.find(x => x.classList.contains('kbd-active')) || visible[0];
        if (target) target.click();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        custom.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    if (!window.__agOutsideSelectBound) {
      window.__agOutsideSelectBound = true;
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.custom-select')) {
          document.querySelectorAll('.custom-select.open').forEach(c => {
            c.classList.remove('open');
            c.querySelector('.select-trigger')?.setAttribute('aria-expanded', 'false');
          });
        }
      });
    }

    custom.append(trigger, menu);
    wrap.append(lab, custom);
    return wrap;
  }

  const NATIVE_BROWSE_THRESHOLD = 25;
  const ALWAYS_BROWSE_SELECT_IDS = new Set([
    'collagePresetSelect',
    'psCollagePackSelect',
    'studioCollagePresetSel',
    'selectCollageFrame1',
    'selectCollageFrame2',
    'selectCollageFrame3',
    'selectCollageFrame4',
    'salonCollageUploadedHairSel',
    'salonCollageUploadedOutfitSel',
    'psCollageUploadedHairSelect',
    'psCollageUploadedOutfitSelect',
    'studioCollageUploadedHairSel',
    'studioCollageUploadedOutfitSel'
  ]);

  function shouldBrowseNativeSelect(sel) {
    if (!sel || !sel.options || sel.dataset?.noBrowser) return false;
    if (sel.options.length >= NATIVE_BROWSE_THRESHOLD) return true;
    if (ALWAYS_BROWSE_SELECT_IDS.has(sel.id)) return sel.options.length >= 2;
    if (sel.classList && sel.classList.contains('quadrant-select') && sel.options.length >= 8) return true;
    return false;
  }

  function openForNativeSelect(selectEl) {
    if (!selectEl || !selectEl.options) return false;
    const opts = Array.from(selectEl.options).map((opt, idx) => {
      const grp = opt.parentElement && opt.parentElement.tagName === 'OPTGROUP' ? opt.parentElement.label : 'all';
      return {
        label: opt.textContent.trim(),
        value: opt.value,
        index: idx,
        cat: grp || 'all',
        text: opt.title || ''
      };
    });
    const labelEl = selectEl.id ? document.querySelector(`label[for="${selectEl.id}"]`) : null;
    const fieldLabel = selectEl.getAttribute('aria-label')
      || (labelEl ? labelEl.textContent.replace(/:\s*$/, '').trim() : 'Select Option');
    const currentOpt = opts[selectEl.selectedIndex] || null;
    open({
      fieldId: selectEl.id || 'native-select',
      fieldLabel,
      opts,
      currentOpt,
      onSelect: (picked) => {
        if (typeof picked.index === 'number') {
          selectEl.selectedIndex = picked.index;
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    });
    return true;
  }

  function openForDomCustomSelect(customEl) {
    if (!customEl) return false;
    const choices = Array.from(customEl.querySelectorAll('.choice'));
    if (choices.length < NATIVE_BROWSE_THRESHOLD) return false;
    const fieldEl = customEl.closest('.field');
    const labelEl = fieldEl?.querySelector('.label-row label, .field-label > span, :scope > label');
    const fieldLabel = labelEl ? labelEl.textContent.trim() : 'Options';
    const fieldId = customEl.dataset.id || fieldEl?.dataset?.fieldId || 'field';
    let currentOpt = null;
    const opts = choices.map((btn, idx) => {
      const titleEl = btn.querySelector('.choice-title');
      const subEl = btn.querySelector('.choice-subtitle');
      const reconstructedLabel = titleEl
        ? (subEl ? `${titleEl.textContent.trim()} · ${subEl.textContent.trim()}` : titleEl.textContent.trim())
        : (btn.textContent || '').trim();
      const o = {
        label: (btn.dataset.label || reconstructedLabel).trim(),
        text: btn.dataset.text || '',
        cat: btn.dataset.cat || 'all',
        index: idx,
        _btn: btn
      };
      if (btn.classList.contains('selected')) currentOpt = o;
      return o;
    });
    open({
      fieldId,
      fieldLabel,
      opts,
      currentOpt,
      onSelect: (picked) => {
        if (picked && picked._btn) picked._btn.click();
      }
    });
    return true;
  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function' && !window.__agBrowseInterceptorBound) {
    window.__agBrowseInterceptorBound = true;
    document.addEventListener('mousedown', (e) => {
      const sel = e.target.closest ? e.target.closest('select') : null;
      if (shouldBrowseNativeSelect(sel)) {
        e.preventDefault();
        openForNativeSelect(sel);
      }
    }, true);
    document.addEventListener('keydown', (e) => {
      const sel = e.target.closest ? e.target.closest('select') : null;
      if (shouldBrowseNativeSelect(sel)) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
          e.preventDefault();
          openForNativeSelect(sel);
        }
      }
    }, true);
    document.addEventListener('click', (e) => {
      const trig = e.target.closest ? e.target.closest('.custom-select-trigger, .select-trigger') : null;
      if (!trig) return;
      const customEl = trig.closest('.custom-select');
      if (customEl && customEl.querySelectorAll('.choice').length >= NATIVE_BROWSE_THRESHOLD) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        openForDomCustomSelect(customEl);
      }
    }, true);
  }

  window.AfterglowOptionBrowser = {
    NATIVE_BROWSE_THRESHOLD,
    shouldBrowseNativeSelect,
    matchesTokens,
    filterMenu,
    createCustomSelect,
    openForNativeSelect,
    openForDomCustomSelect,
    getFavorites,
    toggleFavorite,
    getRecents,
    recordRecent,
    open,
    close: closeModal
  };
})();
