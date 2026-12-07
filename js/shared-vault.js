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
    } catch (e) {}
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
    saveAll(items.slice(0, 200));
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
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function importJsonData(parsed) {
    const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.items) ? parsed.items : []);
    if (!incoming.length) return 0;
    const existing = loadAll();
    const seen = new Set(existing.map(x => x.prompt));
    let added = 0;
    for (const item of incoming) {
      if (!item || typeof item.prompt !== 'string' || !item.prompt.trim()) continue;
      if (seen.has(item.prompt)) continue;
      seen.add(item.prompt);
      existing.unshift({
        id: item.id || ('v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
        title: String(item.title || 'Imported Prompt').slice(0, 120),
        studioFile: item.studioFile || 'photoshoot.html',
        studioLabel: item.studioLabel || STUDIO_LABELS[item.studioFile] || '✦ Studio',
        ratio: item.ratio || '',
        prompt: item.prompt,
        tags: Array.isArray(item.tags) ? item.tags : [],
        starred: !!item.starred,
        createdAt: item.createdAt || Date.now()
      });
      added++;
    }
    saveAll(existing.slice(0, 200));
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
    const done = () => {
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = '✓ Copied';
        setTimeout(() => { btn.textContent = orig; }, 1200);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => done());
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove();
      done();
    }
  }

  let modalEls = null;

  function ensureModal() {
    if (modalEls) return modalEls;
    const backdrop = document.createElement('div');
    backdrop.className = 'ag-vault-backdrop';
    backdrop.id = 'agVaultBackdrop';

    const modal = document.createElement('div');
    modal.className = 'ag-vault-modal';
    modal.id = 'agVaultModal';
    modal.setAttribute('role', 'dialog');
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
          <button type="button" class="btn btn-quiet btn-small" id="agVaultCloseBtn">✕ Close</button>
        </div>
      </div>

      <div class="ag-vault-save-row" id="agVaultSaveRow">
        <input type="text" class="ag-vault-input" id="agVaultTitleInput" placeholder="Name this prompt (auto-filled if blank)…">
        <input type="text" class="ag-vault-input ag-vault-tags-input" id="agVaultTagsInput" placeholder="Tags (comma-separated)">
        <button type="button" class="btn btn-primary btn-small" id="agVaultSaveNowBtn">⭐ Save Current Prompt</button>
      </div>

      <div class="ag-vault-filters">
        <input type="search" class="ag-vault-input" id="agVaultSearchInput" placeholder="🔍 Search saved prompts, titles, or tags…">
        <select class="ag-vault-select" id="agVaultStudioFilter">
          <option value="all">All Studios</option>
          ${Object.entries(STUDIO_LABELS).map(([k, v]) => `<option value="${escapeHtml(k)}">${escapeHtml(v)}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-secondary btn-small" id="agVaultStarFilter" data-active="false">★ Starred</button>
      </div>

      <div class="ag-vault-list" id="agVaultList"></div>
    `;

    document.body.append(backdrop, modal);

    const close = () => {
      backdrop.classList.remove('open');
      modal.classList.remove('open');
    };

    backdrop.addEventListener('click', close);
    modal.querySelector('#agVaultCloseBtn').addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });

    const searchInp = modal.querySelector('#agVaultSearchInput');
    const studioSel = modal.querySelector('#agVaultStudioFilter');
    const starBtn = modal.querySelector('#agVaultStarFilter');
    const listEl = modal.querySelector('#agVaultList');
    const saveRow = modal.querySelector('#agVaultSaveRow');
    const titleInp = modal.querySelector('#agVaultTitleInput');
    const tagsInp = modal.querySelector('#agVaultTagsInput');

    function renderList() {
      const hasPrompt = !!(document.getElementById('prompt')?.value || '').trim();
      saveRow.style.display = hasPrompt ? 'flex' : 'none';

      const q = (searchInp.value || '').trim().toLowerCase();
      const studioFilter = studioSel.value;
      const starOnly = starBtn.dataset.active === 'true';

      const items = loadAll().filter(item => {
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

      listEl.innerHTML = items.map(item => `
        <article class="ag-vault-card" data-id="${escapeHtml(item.id)}">
          <div class="ag-vault-card-head">
            <div class="ag-vault-card-title-wrap">
              <strong>${escapeHtml(item.title)}</strong>
              <div class="ag-vault-card-meta">
                <span class="ag-vault-badge">${escapeHtml(item.studioLabel)}</span>
                ${item.ratio ? `<span class="ag-vault-badge">${escapeHtml(item.ratio)}</span>` : ''}
                ${(item.tags || []).map(t => `<span class="ag-vault-tag">#${escapeHtml(t)}</span>`).join('')}
                <span class="ag-vault-date">${new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            <div class="ag-vault-card-actions">
              <button type="button" class="btn btn-quiet btn-small ag-v-star ${item.starred ? 'is-starred' : ''}" title="Star">${item.starred ? '★' : '☆'}</button>
              <button type="button" class="btn btn-primary btn-small ag-v-copy">▣ Copy</button>
              ${item.studioFile && item.studioFile !== 'index.html' ? `<a href="${escapeHtml(item.studioFile)}" class="btn btn-secondary btn-small">Open ↗</a>` : ''}
              <button type="button" class="btn btn-quiet btn-small ag-v-del" title="Delete">🗑</button>
            </div>
          </div>
          <pre class="ag-vault-prompt-preview">${escapeHtml(item.prompt)}</pre>
        </article>
      `).join('');

      listEl.querySelectorAll('.ag-vault-card').forEach(card => {
        const id = card.dataset.id;
        const entry = items.find(x => x.id === id);
        if (!entry) return;
        card.querySelector('.ag-v-star')?.addEventListener('click', () => { toggleStar(id); renderList(); });
        card.querySelector('.ag-v-copy')?.addEventListener('click', (e) => copyText(entry.prompt, e.currentTarget));
        card.querySelector('.ag-v-del')?.addEventListener('click', () => { removeEntry(id); renderList(); });
      });
    }

    modal.querySelector('#agVaultSaveNowBtn').addEventListener('click', () => {
      const added = addEntry({ title: titleInp.value, tags: tagsInp.value });
      if (added) {
        titleInp.value = '';
        tagsInp.value = '';
        renderList();
      }
    });

    searchInp.addEventListener('input', renderList);
    studioSel.addEventListener('change', renderList);
    starBtn.addEventListener('click', () => {
      const next = starBtn.dataset.active !== 'true';
      starBtn.dataset.active = String(next);
      starBtn.classList.toggle('btn-primary', next);
      renderList();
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
          importJsonData(JSON.parse(String(reader.result || '{}')));
          renderList();
        } catch (err) {}
      };
      reader.readAsText(file);
      impInput.value = '';
    });

    modalEls = { backdrop, modal, renderList, close, titleInp };
    return modalEls;
  }

  function openVaultModal(focusSave) {
    const els = ensureModal();
    els.backdrop.classList.add('open');
    els.modal.classList.add('open');
    if (focusSave && els.titleInp) {
      els.titleInp.value = autoTitle();
      setTimeout(() => els.titleInp.select(), 30);
    }
    els.renderList();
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
