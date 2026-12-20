/* ==========================================================================
   AFTERGLOW UNIFIED CROSS-STUDIO PROMPT VAULT (js/shared-vault.js)
   Global localStorage prompt library across all 11 studios + index.html Hub.
   ========================================================================== */
(function (root) {
  'use strict';

  const VAULT_KEY = 'afterglow_prompt_vault_v1';

  const STUDIO_LABELS = {
    'photoshoot.html': '📸 Photoshoot',
    'salon.html': '💈 Salon & Barbershop',
    'tattoo.html': '🖋️ Tattoo Studio',
    'makeup_spa.html': '💄 Makeup & Spa',
    'video.html': '🎬 Video Director',
    'storyboard.html': '🎞️ Storyboarder',
    'romance.html': '💕 Romance',
    'gym.html': '🏋️ Gym & Fitness',
    'beach_resort.html': '🏖️ Beach & Resort',
    'transformation.html': '🪞 Before / After',
    'image_doctor.html': '🔬 Image Doctor'
  };

  function getCurrentFile() {
    return (location.pathname.split('/').pop() || 'index.html').split('?')[0];
  }

  function loadAll() {
    try {
      const parsed = JSON.parse(localStorage.getItem(VAULT_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveAll(items) {
    try {
      localStorage.setItem(VAULT_KEY, JSON.stringify(items));
      return true;
    } catch (e) {
      return false;
    }
  }

  function showVaultNotice(msg, isError) {
    const el = document.getElementById('agVaultNotice');
    if (el) {
      el.textContent = msg;
      el.classList.toggle('is-error', !!isError);
      el.classList.remove('hidden');
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.add('hidden'), 3200);
    }
    const toast = document.getElementById('toast');
    if (toast && isError) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toast._t);
      toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
    }
  }

  function isValidStudioFile(file) {
    return typeof file === 'string' && Object.prototype.hasOwnProperty.call(STUDIO_LABELS, file);
  }

  function trimVault(items) {
    if (items.length <= 200) return items;
    const starred = items.filter(x => x && x.starred);
    const unstarred = items.filter(x => x && !x.starred);
    const keepUnstarred = Math.max(0, 200 - starred.length);
    return items.filter(x => {
      if (x && x.starred) return true;
      return unstarred.indexOf(x) < keepUnstarred;
    }).slice(0, Math.max(200, starred.length));
  }

  function formatDateSafe(ts) {
    const d = new Date(ts);
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString();
  }

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function autoTitle() {
    const chips = Array.from(document.querySelectorAll('#summary .chip, #summary span'))
      .map(el => el.textContent.trim())
      .filter(Boolean)
      .slice(0, 3);
    if (chips.length) return chips.join(' · ');
    const file = getCurrentFile();
    return (STUDIO_LABELS[file] || 'Saved Prompt') + ' · ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function addEntry({ title, tags, promptText }) {
    const promptVal = (promptText !== undefined ? promptText : (document.getElementById('prompt')?.value || '')).trim();
    if (!promptVal) return null;
    const file = getCurrentFile();
    const ratio = document.querySelector('.ratio-chip.active')?.dataset?.ratio || '';
    const entry = {
      id: 'v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      title: (title || '').trim() || autoTitle(),
      studioFile: file,
      studioLabel: STUDIO_LABELS[file] || '✦ Studio',
      ratio,
      prompt: promptVal,
      tags: Array.isArray(tags) ? tags : String(tags || '').split(',').map(t => t.trim()).filter(Boolean),
      starred: false,
      createdAt: Date.now()
    };
    const items = loadAll();
    items.unshift(entry);
    if (!saveAll(trimVault(items))) {
      showVaultNotice('Storage is full — could not save prompt to Vault.', true);
      return null;
    }
    updateVaultBadge();
    return entry;
  }

  function removeEntry(id) {
    const items = loadAll().filter(x => x.id !== id);
    saveAll(items);
    updateVaultBadge();
  }

  function toggleStar(id) {
    const items = loadAll();
    const target = items.find(x => x.id === id);
    if (target) {
      target.starred = !target.starred;
      saveAll(items);
    }
  }

  function exportJson() {
    const items = loadAll();
    const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), items }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `afterglow-prompt-vault-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function importJsonData(parsed) {
    const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.items) ? parsed.items : []);
    if (!incoming.length) return 0;
    const existing = loadAll();
    const seen = new Set(existing.map(x => x.prompt));
    const seenIds = new Set(existing.map(x => x.id));
    let added = 0;
    for (let i = incoming.length - 1; i >= 0; i--) {
      const item = incoming[i];
      if (!item || typeof item.prompt !== 'string' || !item.prompt.trim()) continue;
      if (seen.has(item.prompt)) continue;
      seen.add(item.prompt);
      const studioFile = isValidStudioFile(item.studioFile) ? item.studioFile : 'photoshoot.html';
      let id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : '';
      if (!id || seenIds.has(id)) {
        id = 'v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      }
      seenIds.add(id);
      const createdAtNum = Number(item.createdAt);
      existing.unshift({
        id,
        title: String(item.title || 'Imported Prompt').slice(0, 120),
        studioFile,
        studioLabel: String(item.studioLabel || STUDIO_LABELS[studioFile] || '✦ Studio').slice(0, 60),
        ratio: typeof item.ratio === 'string' ? item.ratio.slice(0, 20) : '',
        prompt: item.prompt,
        tags: Array.isArray(item.tags) ? item.tags.map(t => String(t ?? '').trim()).filter(Boolean).slice(0, 20) : [],
        starred: !!item.starred,
        createdAt: Number.isFinite(createdAtNum) && createdAtNum > 0 ? createdAtNum : Date.now()
      });
      added++;
    }
    if (!saveAll(trimVault(existing))) {
      showVaultNotice('Storage quota exceeded while importing Vault prompts.', true);
      return 0;
    }
    updateVaultBadge();
    return added;
  }

  function updateVaultBadge() {
    const count = loadAll().length;
    document.querySelectorAll('.ag-vault-count').forEach(el => {
      el.textContent = String(count);
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  }

  function copyText(text, btn) {
    const flash = (label) => {
      if (!btn) return;
      if (!btn.dataset.origText) btn.dataset.origText = btn.textContent;
      btn.textContent = label;
      clearTimeout(btn._copyT);
      btn._copyT = setTimeout(() => { btn.textContent = btn.dataset.origText; }, 1200);
    };
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      flash(ok ? '✓ Copied' : '⚠ Copy failed');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => flash('✓ Copied')).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  let modalEls = null;
  let lastFocused = null;
  let cachedItems = [];

  function ensureModal() {
    if (modalEls) return modalEls;
    const backdrop = document.createElement('div');
    backdrop.className = 'ag-vault-backdrop';
    backdrop.id = 'agVaultBackdrop';

    const modal = document.createElement('div');
    modal.className = 'ag-vault-modal';
    modal.id = 'agVaultModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Prompt Vault');
    modal.innerHTML = `
      <div class="ag-vault-head">
        <div>
          <h3>⭐ Prompt Vault</h3>
          <p>Saved prompts across all Afterglow studios (stored locally in this browser).</p>
        </div>
        <div class="ag-vault-head-actions">
          <button type="button" class="btn btn-secondary btn-small" id="agVaultExportBtn">⬇ Export</button>
          <button type="button" class="btn btn-secondary btn-small" id="agVaultImportBtn">⬆ Import</button>
          <input type="file" id="agVaultImportInput" accept=".json,application/json" hidden>
          <button type="button" class="btn btn-quiet btn-small" id="agVaultCloseBtn" aria-label="Close Prompt Vault">✕ Close</button>
        </div>
      </div>

      <div id="agVaultNotice" class="ag-vault-notice hidden" role="status" aria-live="polite"></div>

      <div class="ag-vault-save-row" id="agVaultSaveRow">
        <input type="text" class="ag-vault-input" id="agVaultTitleInput" aria-label="Prompt name" placeholder="Name this prompt (auto-filled if blank)…">
        <input type="text" class="ag-vault-input ag-vault-tags-input" id="agVaultTagsInput" aria-label="Prompt tags" placeholder="Tags (comma-separated)">
        <button type="button" class="btn btn-primary btn-small" id="agVaultSaveNowBtn">⭐ Save Current Prompt</button>
      </div>

      <div class="ag-vault-filters">
        <input type="search" class="ag-vault-input" id="agVaultSearchInput" aria-label="Search saved prompts" placeholder="🔍 Search saved prompts, titles, or tags…">
        <select class="ag-vault-select" id="agVaultStudioFilter" aria-label="Filter by studio">
          <option value="all">All Studios</option>
          ${Object.entries(STUDIO_LABELS).map(([k, v]) => `<option value="${escapeHtml(k)}">${escapeHtml(v)}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-secondary btn-small" id="agVaultStarFilter" data-active="false" aria-pressed="false">★ Starred</button>
      </div>

      <div class="ag-vault-list" id="agVaultList"></div>
    `;

    document.body.append(backdrop, modal);

    const close = () => {
      backdrop.classList.remove('open');
      modal.classList.remove('open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        try { lastFocused.focus(); } catch (e) {}
      }
      lastFocused = null;
    };

    backdrop.addEventListener('click', close);
    modal.querySelector('#agVaultCloseBtn').addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') {
        e.stopPropagation();
        close();
      } else if (e.key === 'Tab') {
        const focusables = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input:not([hidden]):not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter(el => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }, true);

    const searchInp = modal.querySelector('#agVaultSearchInput');
    const studioSel = modal.querySelector('#agVaultStudioFilter');
    const starBtn = modal.querySelector('#agVaultStarFilter');
    const listEl = modal.querySelector('#agVaultList');
    const saveRow = modal.querySelector('#agVaultSaveRow');
    const titleInp = modal.querySelector('#agVaultTitleInput');
    const tagsInp = modal.querySelector('#agVaultTagsInput');

    function renderList(reload = true) {
      if (reload) cachedItems = loadAll();
      const hasPrompt = !!(document.getElementById('prompt')?.value || '').trim();
      saveRow.style.display = hasPrompt ? 'flex' : 'none';

      const q = (searchInp.value || '').trim().toLowerCase();
      const studioFilter = studioSel.value;
      const starOnly = starBtn.dataset.active === 'true';

      const items = cachedItems.filter(item => {
        if (studioFilter !== 'all' && item.studioFile !== studioFilter) return false;
        if (starOnly && !item.starred) return false;
        if (!q) return true;
        const hay = `${item.title} ${item.studioLabel} ${(item.tags || []).join(' ')} ${item.prompt}`.toLowerCase();
        return q.split(/\s+/).every(tok => hay.includes(tok));
      });

      if (!items.length) {
        listEl.innerHTML = `<div class="ag-vault-empty">No saved prompts match your filter yet. Save any studio prompt with <strong>⭐ Save Current Prompt</strong> above.</div>`;
        return;
      }

      listEl.innerHTML = items.map(item => {
        const safeFile = isValidStudioFile(item.studioFile) ? item.studioFile : '';
        const dateStr = formatDateSafe(item.createdAt);
        return `
        <article class="ag-vault-card" data-id="${escapeHtml(item.id)}">
          <div class="ag-vault-card-head">
            <div class="ag-vault-card-title-wrap">
              <strong>${escapeHtml(item.title)}</strong>
              <div class="ag-vault-card-meta">
                <span class="ag-vault-badge">${escapeHtml(item.studioLabel)}</span>
                ${item.ratio ? `<span class="ag-vault-badge">${escapeHtml(item.ratio)}</span>` : ''}
                ${(item.tags || []).map(t => `<span class="ag-vault-tag">#${escapeHtml(t)}</span>`).join('')}
                ${dateStr ? `<span class="ag-vault-date">${escapeHtml(dateStr)}</span>` : ''}
              </div>
            </div>
            <div class="ag-vault-card-actions">
              <button type="button" class="btn btn-quiet btn-small ag-v-star ${item.starred ? 'is-starred' : ''}" title="${item.starred ? 'Unstar' : 'Star'}" aria-label="${item.starred ? 'Unstar prompt' : 'Star prompt'}" aria-pressed="${item.starred ? 'true' : 'false'}">${item.starred ? '★' : '☆'}</button>
              <button type="button" class="btn btn-primary btn-small ag-v-copy">▣ Copy</button>
              ${safeFile ? `<a href="${escapeHtml(safeFile)}" class="btn btn-secondary btn-small">Open ↗</a>` : ''}
              <button type="button" class="btn btn-quiet btn-small ag-v-del" title="Delete" aria-label="Delete prompt">🗑</button>
            </div>
          </div>
          <pre class="ag-vault-prompt-preview">${escapeHtml(item.prompt)}</pre>
        </article>`;
      }).join('');
    }

    listEl.addEventListener('click', (e) => {
      const card = e.target.closest('.ag-vault-card');
      if (!card) return;
      const id = card.dataset.id;
      const entry = cachedItems.find(x => x.id === id);
      if (!entry) return;
      if (e.target.closest('.ag-v-star')) {
        toggleStar(id);
        renderList(true);
      } else if (e.target.closest('.ag-v-copy')) {
        copyText(entry.prompt, e.target.closest('.ag-v-copy'));
      } else if (e.target.closest('.ag-v-del')) {
        removeEntry(id);
        renderList(true);
      }
    });

    modal.querySelector('#agVaultSaveNowBtn').addEventListener('click', () => {
      const added = addEntry({ title: titleInp.value, tags: tagsInp.value });
      if (added) {
        titleInp.value = '';
        tagsInp.value = '';
        showVaultNotice('Saved prompt to Vault.', false);
        renderList(true);
      }
    });

    let searchTimer = null;
    searchInp.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => renderList(false), 120);
    });
    studioSel.addEventListener('change', () => renderList(false));
    starBtn.addEventListener('click', () => {
      const next = starBtn.dataset.active !== 'true';
      starBtn.dataset.active = String(next);
      starBtn.setAttribute('aria-pressed', String(next));
      starBtn.classList.toggle('btn-primary', next);
      renderList(false);
    });

    modal.querySelector('#agVaultExportBtn').addEventListener('click', exportJson);
    const impInput = modal.querySelector('#agVaultImportInput');
    modal.querySelector('#agVaultImportBtn').addEventListener('click', () => impInput.click());
    impInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const added = importJsonData(JSON.parse(String(reader.result || '{}')));
          showVaultNotice(added ? `Imported ${added} prompt(s).` : 'No new prompts found to import.', false);
          renderList(true);
        } catch (err) {
          showVaultNotice('Invalid JSON file — could not import Vault prompts.', true);
        }
      };
      reader.onerror = () => showVaultNotice('Failed to read import file.', true);
      reader.readAsText(file);
      impInput.value = '';
    });

    modalEls = { backdrop, modal, renderList, close, titleInp };
    return modalEls;
  }

  function openVaultModal(focusSave) {
    lastFocused = document.activeElement;
    const els = ensureModal();
    els.backdrop.classList.add('open');
    els.modal.classList.add('open');
    els.renderList(true);
    if (focusSave && els.titleInp) {
      els.titleInp.value = autoTitle();
      setTimeout(() => els.titleInp.select(), 30);
    } else {
      const s = els.modal.querySelector('#agVaultSearchInput');
      if (s) setTimeout(() => s.focus(), 30);
    }
  }

  root.AfterglowVault = {
    getAll: loadAll,
    addEntry,
    removeEntry,
    toggleStar,
    exportJson,
    importJsonData,
    openVaultModal,
    updateVaultBadge
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateVaultBadge);
  } else {
    updateVaultBadge();
  }
})(window);
