/* ==========================================================================
   AFTERGLOW UNIFIED CROSS-STUDIO PROMPT VAULT (js/shared-vault.js)
   Global localStorage prompt library across all 11 studios + index.html Hub.
   ========================================================================== */
(function (root) {
  'use strict';

  const VAULT_KEY = 'afterglow_prompt_vault_v1';
  const BOARDS_KEY = 'afterglow_vault_boards_v1';
  const POSE_MIXES_KEY = 'afterglow-saved-pose-mixes-v1';
  const LAST_EXPORT_KEY = 'afterglow_vault_last_export';

  function loadPoseMixes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(POSE_MIXES_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function savePoseMixes(mixes) {
    try {
      localStorage.setItem(POSE_MIXES_KEY, JSON.stringify(Array.isArray(mixes) ? mixes.slice(0, 24) : []));
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadBoards() {
    try {
      const parsed = JSON.parse(localStorage.getItem(BOARDS_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveBoards(boards) {
    try {
      localStorage.setItem(BOARDS_KEY, JSON.stringify(boards));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getLastExportLabel() {
    try {
      const ts = Number(localStorage.getItem(LAST_EXPORT_KEY) || '0');
      if (!ts) return { text: 'Backup: Never', warn: loadAll().length >= 5 };
      const days = Math.floor((Date.now() - ts) / (24 * 60 * 60 * 1000));
      if (days <= 0) return { text: 'Backup: Today', warn: false };
      return { text: `Backup: ${days}d ago`, warn: days >= 7 && loadAll().length >= 5 };
    } catch (e) {
      return { text: 'Backup: Unknown', warn: false };
    }
  }

  function downloadBlob(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function exportBoardMarkdown(board) {
    const allPrompts = new Map(loadAll().map(p => [p.id, p]));
    const lines = [
      `# ${board.name}`,
      ``,
      `_Exported from Afterglow Atelier on ${new Date().toLocaleDateString()} · ${board.shots.length} shot(s)_`,
      ``
    ];
    board.shots.forEach((shot, i) => {
      const entry = allPrompts.get(shot.promptId);
      if (!entry) return;
      lines.push(`## Shot ${i + 1}: ${entry.title}`);
      lines.push(`- **Studio:** ${entry.studioLabel}${entry.ratio ? ` · **Ratio:** ${entry.ratio}` : ''}${shot.status ? ` · **Status:** ${shot.status}` : ''}${shot.seed ? ` · **Seed:** \`${shot.seed}\`` : ''}`);
      if (shot.note) lines.push(`- **Notes / Ref:** ${shot.note}`);
      lines.push(``);
      lines.push('```text');
      lines.push(entry.prompt);
      lines.push('```');
      lines.push(``);
    });
    const safe = board.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'lookbook';
    downloadBlob(`afterglow-board-${safe}.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
  }

  function exportBoardJson(board) {
    const allPrompts = new Map(loadAll().map(p => [p.id, p]));
    const shots = board.shots.map((shot, i) => ({
      order: i + 1,
      status: shot.status || 'Planned',
      seed: shot.seed || '',
      note: shot.note || '',
      prompt: allPrompts.get(shot.promptId) || null
    })).filter(s => s.prompt);
    const safe = board.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'lookbook';
    downloadBlob(`afterglow-board-${safe}.json`, JSON.stringify({ version: 1, board: board.name, exportedAt: new Date().toISOString(), shots }, null, 2), 'application/json');
  }

  const STUDIO_LABELS = {
    'photoshoot.html': '📸 Photoshoot',
    'salon.html': '💈 Salon & Barbershop',
    'tattoo.html': '🖋️ Tattoo Studio',
    'makeup_spa.html': '💄 Makeup & Spa',
    'video.html': '🎬 Video Director',
    'storyboard.html': '🎞️ Storyboard Sequencer',
    'romance.html': '💕 Romance',
    'gym.html': '🏋️ Gym & Fitness',
    'beach_resort.html': '🏖️ Beach & Resort',
    'transformation.html': '🔄 Before / After',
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
      clearTimeout(toast._agT);
      toast._agT = setTimeout(() => toast.classList.remove('show'), 2600);
    }
  }

  function isValidStudioFile(file) {
    return typeof file === 'string' && Object.prototype.hasOwnProperty.call(STUDIO_LABELS, file);
  }

  function trimVault(items) {
    if (items.length <= 200) return items;
    let starredCount = 0;
    for (let i = 0; i < items.length; i++) {
      if (items[i] && items[i].starred) starredCount++;
    }
    const keepUnstarred = Math.max(0, 200 - starredCount);
    let keptUnstarred = 0;
    const kept = [];
    for (let i = 0; i < items.length; i++) {
      const x = items[i];
      if (!x) continue;
      if (x.starred) {
        kept.push(x);
      } else if (keptUnstarred < keepUnstarred) {
        keptUnstarred++;
        kept.push(x);
      }
    }
    return kept.slice(0, Math.max(200, starredCount));
  }

  function formatDateSafe(ts) {
    const d = new Date(ts);
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString();
  }

  const escapeHtml = (s) => root.AfterglowUtils.escapeHtml(s);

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
    const starredCount = items.reduce((n, x) => n + (x && x.starred ? 1 : 0), 0);
    if (starredCount >= 200) {
      showVaultNotice('Vault already has 200+ starred prompts. Unstar or delete one before saving an unstarred prompt.', true);
      return null;
    }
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
    if (!saveAll(items)) {
      showVaultNotice('Storage error — could not remove prompt from Vault.', true);
      return false;
    }
    updateVaultBadge();
    return true;
  }

  function toggleStar(id) {
    const items = loadAll();
    const target = items.find(x => x.id === id);
    if (target) {
      target.starred = !target.starred;
      if (!saveAll(items)) {
        showVaultNotice('Storage is full — could not update star status.', true);
        return false;
      }
    }
    return true;
  }

  function exportJson() {
    const items = loadAll();
    const boards = loadBoards();
    const poseMixes = loadPoseMixes();
    downloadBlob(
      `afterglow-prompt-vault-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), items, boards, poseMixes }, null, 2),
      'application/json'
    );
    if (!items.length && !boards.length && !poseMixes.length) {
      showVaultNotice('Exported empty Vault backup.', false);
      return;
    }
    try { localStorage.setItem(LAST_EXPORT_KEY, String(Date.now())); } catch (e) {}
    const statusEl = document.getElementById('agVaultBackupStatus');
    if (statusEl) {
      statusEl.textContent = 'Backup: Today';
      statusEl.classList.remove('warn');
    }
  }

  function previewImportData(parsed) {
    const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.items) ? parsed.items : []);
    const incomingBoards = Array.isArray(parsed?.boards) ? parsed.boards : [];
    const existing = loadAll();
    const seen = new Set(existing.map(x => x.prompt));
    let newCount = 0;
    let dupCount = 0;
    incoming.forEach(item => {
      if (!item || typeof item.prompt !== 'string' || !item.prompt.trim()) return;
      if (seen.has(item.prompt)) dupCount++;
      else {
        seen.add(item.prompt);
        newCount++;
      }
    });
    return { newCount, dupCount, boardCount: incomingBoards.length };
  }

  let lastImportSummary = { prompts: 0, boards: 0, mixes: 0 };

  function importJsonData(parsed) {
    lastImportSummary = { prompts: 0, boards: 0, mixes: 0 };
    const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.items) ? parsed.items : []);
    const incomingBoards = Array.isArray(parsed?.boards) ? parsed.boards : [];
    const incomingMixes = Array.isArray(parsed?.poseMixes) ? parsed.poseMixes : [];
    if (!incoming.length && !incomingBoards.length && !incomingMixes.length) return 0;
    const existing = loadAll();
    const promptToId = new Map(existing.map(x => [x.prompt, x.id]));
    const seen = new Set(existing.map(x => x.prompt));
    const seenIds = new Set(existing.map(x => x.id));
    const idRemap = new Map();
    let added = 0;
    for (let i = incoming.length - 1; i >= 0; i--) {
      const item = incoming[i];
      if (!item || typeof item.prompt !== 'string' || !item.prompt.trim()) continue;
      const oldId = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : '';
      if (seen.has(item.prompt)) {
        if (oldId && promptToId.has(item.prompt)) {
          idRemap.set(oldId, promptToId.get(item.prompt));
        }
        continue;
      }
      seen.add(item.prompt);
      const studioFile = isValidStudioFile(item.studioFile) ? item.studioFile : 'photoshoot.html';
      let id = oldId;
      if (!id || seenIds.has(id)) {
        id = 'v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      }
      if (oldId) idRemap.set(oldId, id);
      seenIds.add(id);
      promptToId.set(item.prompt, id);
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
    if (incoming.length && added > 0 && !saveAll(trimVault(existing))) {
      showVaultNotice('Storage quota exceeded while importing Vault prompts.', true);
      return 0;
    }
    if (incomingBoards.length) {
      const boards = loadBoards();
      const bNames = new Set(boards.map(b => String(b?.name || '').toLowerCase()));
      let boardsChanged = false;
  let boardsAdded = 0;
      incomingBoards.forEach(b => {
        if (!b || !b.name || !Array.isArray(b.shots)) return;
        const bKey = String(b.name).toLowerCase();
        if (!bNames.has(bKey)) {
          boards.push({
            id: 'b_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            name: String(b.name).slice(0, 80),
            shots: b.shots.filter(s => s && s.promptId).map(s => {
              const rawPid = String(s.promptId);
              return {
                promptId: idRemap.get(rawPid) || rawPid,
                status: ['Planned', 'Generated', 'Keeper', 'Redo'].includes(s.status) ? s.status : 'Planned',
                seed: String(s.seed || '').slice(0, 60),
                note: String(s.note || '').slice(0, 200)
              };
            })
          });
          bNames.add(bKey);
          boardsChanged = true;
          boardsAdded++;
        }
      });
      if (boardsChanged && !saveBoards(boards)) {
        showVaultNotice('Storage quota exceeded while importing Campaign Boards.', true);
      } else if (boardsChanged) {
        lastImportSummary.boards = boardsAdded;
      }
    }
    if (incomingMixes.length) {
      const existingMixes = loadPoseMixes();
      const mixNames = new Set(existingMixes.map(m => String(m?.name || '').toLowerCase()));
      let mixesAdded = 0;
      incomingMixes.forEach(m => {
        if (!m || !m.name || !Array.isArray(m.panels)) return;
        const k = String(m.name).toLowerCase();
        if (!mixNames.has(k)) {
          existingMixes.push({ name: String(m.name).slice(0, 60), grid: ['2x2', '2x3', 'triptych', 'set'].includes(m.grid) ? m.grid : '2x2', panels: m.panels });
          mixNames.add(k);
          mixesAdded++;
        }
      });
      if (mixesAdded && savePoseMixes(existingMixes)) lastImportSummary.mixes = mixesAdded;
    }
    lastImportSummary.prompts = added;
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
    root.AfterglowUtils.copyText(text, 'Copied prompt to clipboard.');
    if (btn) {
      if (!btn.dataset.origText) btn.dataset.origText = btn.textContent;
      btn.textContent = '✓ Copied';
      clearTimeout(btn._copyT);
      btn._copyT = setTimeout(() => { btn.textContent = btn.dataset.origText; }, 1200);
    }
  }

  function handleArmedDelete(btn, onConfirm) {
    if (!btn) return;
    if (btn.dataset.armed === 'true') {
      clearTimeout(btn._armTimer);
      delete btn.dataset.armed;
      onConfirm();
      return;
    }
    btn.dataset.armed = 'true';
    btn.dataset.origLabel = btn.textContent;
    btn.dataset.origAria = btn.getAttribute('aria-label') || '';
    btn.textContent = 'Confirm?';
    btn.setAttribute('aria-label', 'Click again to confirm delete');
    clearTimeout(btn._armTimer);
    btn._armTimer = setTimeout(() => {
      if (btn.dataset.armed === 'true') {
        delete btn.dataset.armed;
        btn.textContent = btn.dataset.origLabel || '🗑';
        if (btn.dataset.origAria) btn.setAttribute('aria-label', btn.dataset.origAria);
      }
    }, 3500);
  }

  let modalEls = null;
  let releaseVaultFocus = null;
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
          <p>Saved prompts &amp; multi-studio lookbook boards (stored locally).</p>
        </div>
        <div class="ag-vault-head-actions">
          <span class="ag-vault-backup-pill" id="agVaultBackupStatus" role="button" tabindex="0" title="Click to export Vault backup JSON">Backup: Never</span>
          <button type="button" class="btn btn-secondary btn-small" id="agVaultExportBtn">⬇ Export</button>
          <button type="button" class="btn btn-secondary btn-small" id="agVaultImportBtn">⬆ Import</button>
          <input type="file" id="agVaultImportInput" accept=".json,application/json" hidden>
          <button type="button" class="btn btn-quiet btn-small" id="agVaultCloseBtn" aria-label="Close Prompt Vault">✕ Close</button>
        </div>
      </div>

      <div class="ag-vault-tabs" role="tablist">
        <button type="button" class="ag-vault-tab active" data-vtab="prompts" role="tab" aria-selected="true">Saved Prompts</button>
        <button type="button" class="ag-vault-tab" data-vtab="boards" role="tab" aria-selected="false">Campaign Boards</button>
      </div>

      <div id="agVaultNotice" class="ag-vault-notice hidden" role="status" aria-live="polite"></div>
      <div id="agVaultImportPreview" class="ag-vault-import-preview hidden"></div>

      <div class="ag-vault-save-row" id="agVaultSaveRow">
        <input type="text" class="ag-vault-input" id="agVaultTitleInput" aria-label="Prompt name" placeholder="Name this prompt (auto-filled if blank)…">
        <input type="text" class="ag-vault-input ag-vault-tags-input" id="agVaultTagsInput" aria-label="Prompt tags" placeholder="Tags (comma-separated)">
        <button type="button" class="btn btn-primary btn-small" id="agVaultSaveNowBtn">⭐ Save Current Prompt</button>
      </div>

      <div class="ag-vault-filters" id="agVaultFiltersRow">
        <input type="search" class="ag-vault-input" id="agVaultSearchInput" aria-label="Search saved prompts" placeholder="🔍 Search saved prompts, titles, or tags…">
        <select class="ag-vault-select" id="agVaultStudioFilter" aria-label="Filter by studio">
          <option value="all">All Studios</option>
          ${Object.entries(STUDIO_LABELS).map(([k, v]) => `<option value="${escapeHtml(k)}">${escapeHtml(v)}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-secondary btn-small" id="agVaultStarFilter" data-active="false" aria-pressed="false">★ Starred</button>
      </div>

      <div class="ag-vault-list" id="agVaultList"></div>
      <div class="ag-vault-boards hidden" id="agVaultBoards"></div>
    `;

    document.body.append(backdrop, modal);

    const importPreviewEl = modal.querySelector('#agVaultImportPreview');
    let pendingImportData = null;

    const close = () => {
      pendingImportData = null;
      if (importPreviewEl) importPreviewEl.classList.add('hidden');
      backdrop.classList.remove('open');
      modal.classList.remove('open');
      if (releaseVaultFocus) {
        const fn = releaseVaultFocus;
        releaseVaultFocus = null;
        fn();
      }
    };

    backdrop.addEventListener('click', close);
    modal.querySelector('#agVaultCloseBtn').addEventListener('click', close);

    const searchInp = modal.querySelector('#agVaultSearchInput');
    const studioSel = modal.querySelector('#agVaultStudioFilter');
    const starBtn = modal.querySelector('#agVaultStarFilter');
    const listEl = modal.querySelector('#agVaultList');
    const boardsEl = modal.querySelector('#agVaultBoards');
    const filtersRow = modal.querySelector('#agVaultFiltersRow');
    const saveRow = modal.querySelector('#agVaultSaveRow');
    const titleInp = modal.querySelector('#agVaultTitleInput');
    const tagsInp = modal.querySelector('#agVaultTagsInput');
    const backupPill = modal.querySelector('#agVaultBackupStatus');
    let activeVaultTab = 'prompts';

    if (backupPill) {
      backupPill.addEventListener('click', exportJson);
      backupPill.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          exportJson();
        }
      });
    }

    function syncBackupPill() {
      if (!backupPill) return;
      const st = getLastExportLabel();
      backupPill.textContent = st.text;
      backupPill.classList.toggle('warn', !!st.warn);
    }

    function renderBoards() {
      const boards = loadBoards();
      const promptMap = new Map(loadAll().map(p => [p.id, p]));
      boardsEl.innerHTML = `
        <div class="ag-board-create">
          <input type="text" class="ag-vault-input" id="agBoardNameInp" placeholder="New campaign board name (e.g. Summer Shoot)…" aria-label="New board name">
          <button type="button" class="btn btn-primary btn-small" id="agBoardCreateBtn">+ Create Board</button>
        </div>
        ${boards.length ? boards.map(b => `
          <section class="ag-board-card" data-board-id="${escapeHtml(b.id)}">
            <div class="ag-board-head">
              <div>
                <strong>${escapeHtml(b.name)}</strong>
                <span class="ag-vault-badge">${b.shots.length} shot(s)</span>
              </div>
              <div class="ag-board-actions">
                <button type="button" class="btn btn-secondary btn-small ag-b-exp-md">⬇ .md</button>
                <button type="button" class="btn btn-secondary btn-small ag-b-exp-json">⬇ .json</button>
                <button type="button" class="btn btn-quiet btn-small ag-b-del" aria-label="Delete board">🗑</button>
              </div>
            </div>
            <div class="ag-board-shots">
              ${b.shots.length ? b.shots.map((s, idx) => {
                const entry = promptMap.get(s.promptId);
                return `
                  <div class="ag-board-shot" data-shot-idx="${idx}">
                    <div class="ag-board-shot-info">
                      <strong>#${idx + 1} ${escapeHtml(entry ? entry.title : 'Deleted prompt')}</strong>
                      ${entry ? `<span class="ag-vault-badge">${escapeHtml(entry.studioLabel)}</span>` : ''}
                      <select class="ag-shot-status" data-shot-idx="${idx}" aria-label="Shot status">
                        ${['Planned', 'Generated', 'Keeper', 'Redo'].map(st => `<option value="${st}" ${(s.status || 'Planned') === st ? 'selected' : ''}>${st}</option>`).join('')}
                      </select>
                      <input type="text" class="ag-shot-seed" data-shot-idx="${idx}" value="${escapeHtml(s.seed || '')}" placeholder="Seed…" aria-label="Seed">
                      <input type="text" class="ag-board-note" data-shot-idx="${idx}" value="${escapeHtml(s.note || '')}" placeholder="Shot note / reference label…" aria-label="Shot note">
                    </div>
                    <div class="ag-board-shot-btns">
                      <button type="button" class="btn btn-quiet btn-small ag-s-up" ${idx === 0 ? 'disabled' : ''} title="Move up">↑</button>
                      <button type="button" class="btn btn-quiet btn-small ag-s-dn" ${idx === b.shots.length - 1 ? 'disabled' : ''} title="Move down">↓</button>
                      <button type="button" class="btn btn-quiet btn-small ag-s-rm" title="Remove from board">✕</button>
                    </div>
                  </div>
                `;
              }).join('') : '<div class="ag-vault-empty">No shots yet. Switch to <strong>Saved Prompts</strong> and click <strong>+ Board</strong> on any card.</div>'}
            </div>
          </section>
        `).join('') : '<div class="ag-vault-empty">Create a Campaign Board above to group prompts across studios into a reorderable shot list.</div>'}
      `;
    }

    function switchVaultTab(tab) {
      activeVaultTab = tab;
      modal.querySelectorAll('.ag-vault-tab').forEach(btn => {
        const act = btn.dataset.vtab === tab;
        btn.classList.toggle('active', act);
        btn.setAttribute('aria-selected', String(act));
      });
      const isPrompts = tab === 'prompts';
      listEl.classList.toggle('hidden', !isPrompts);
      filtersRow.classList.toggle('hidden', !isPrompts);
      boardsEl.classList.toggle('hidden', isPrompts);
      saveRow.style.display = (isPrompts && !!(document.getElementById('prompt')?.value || '').trim()) ? 'flex' : 'none';
      if (!isPrompts) renderBoards();
    }

    modal.querySelectorAll('.ag-vault-tab').forEach(btn => {
      btn.addEventListener('click', () => switchVaultTab(btn.dataset.vtab));
    });

    boardsEl.addEventListener('click', (e) => {
      if (e.target.id === 'agBoardCreateBtn') {
        const inp = boardsEl.querySelector('#agBoardNameInp');
        const name = (inp?.value || '').trim();
        if (!name) { showVaultNotice('Enter a name for the new board.', true); return; }
        const boards = loadBoards();
        boards.unshift({ id: 'b_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), name, shots: [] });
        if (!saveBoards(boards)) {
          showVaultNotice('Storage is full — could not create board.', true);
          return;
        }
        renderBoards();
        showVaultNotice(`Created board "${name}".`, false);
        return;
      }
      const card = e.target.closest('.ag-board-card');
      if (!card) return;
      const bId = card.dataset.boardId;
      const boards = loadBoards();
      const bIdx = boards.findIndex(b => b.id === bId);
      if (bIdx < 0) return;
      const board = boards[bIdx];
      if (e.target.closest('.ag-b-exp-md')) { exportBoardMarkdown(board); return; }
      if (e.target.closest('.ag-b-exp-json')) { exportBoardJson(board); return; }
      if (e.target.closest('.ag-b-del')) {
        handleArmedDelete(e.target.closest('.ag-b-del'), () => {
          const latest = loadBoards().filter(b => b.id !== bId);
          if (!saveBoards(latest)) {
            showVaultNotice('Storage is full — could not update boards.', true);
          }
          renderBoards();
        });
        return;
      }
      const shotEl = e.target.closest('.ag-board-shot');
      if (!shotEl) return;
      const sIdx = Number(shotEl.dataset.shotIdx);
      if (e.target.closest('.ag-s-up') && sIdx > 0) {
        [board.shots[sIdx - 1], board.shots[sIdx]] = [board.shots[sIdx], board.shots[sIdx - 1]];
        if (!saveBoards(boards)) showVaultNotice('Storage is full — could not save board order.', true);
        renderBoards();
      } else if (e.target.closest('.ag-s-dn') && sIdx < board.shots.length - 1) {
        [board.shots[sIdx], board.shots[sIdx + 1]] = [board.shots[sIdx + 1], board.shots[sIdx]];
        if (!saveBoards(boards)) showVaultNotice('Storage is full — could not save board order.', true);
        renderBoards();
      } else if (e.target.closest('.ag-s-rm')) {
        board.shots.splice(sIdx, 1);
        if (!saveBoards(boards)) showVaultNotice('Storage is full — could not update board.', true);
        renderBoards();
      }
    });

    const saveShotField = (target) => {
      const card = target.closest('.ag-board-card');
      if (!card) return;
      const boards = loadBoards();
      const board = boards.find(b => b.id === card.dataset.boardId);
      const sIdx = Number(target.dataset.shotIdx);
      if (!board || !board.shots[sIdx]) return;
      if (target.classList.contains('ag-board-note')) {
        board.shots[sIdx].note = target.value.slice(0, 200);
        if (!saveBoards(boards)) showVaultNotice('Storage is full — could not save shot note.', true);
      } else if (target.classList.contains('ag-shot-status')) {
        board.shots[sIdx].status = target.value;
        if (!saveBoards(boards)) showVaultNotice('Storage is full — could not save shot status.', true);
      } else if (target.classList.contains('ag-shot-seed')) {
        board.shots[sIdx].seed = target.value.slice(0, 60);
        if (!saveBoards(boards)) showVaultNotice('Storage is full — could not save shot seed.', true);
      }
    };
    let boardInputTimer = null;
    boardsEl.addEventListener('input', (e) => {
      if (!e.target.classList.contains('ag-board-note') && !e.target.classList.contains('ag-shot-seed')) return;
      const target = e.target;
      clearTimeout(boardInputTimer);
      boardInputTimer = setTimeout(() => saveShotField(target), 200);
    });
    boardsEl.addEventListener('change', (e) => {
      clearTimeout(boardInputTimer);
      saveShotField(e.target);
    });

    function renderList(reload = true) {
      syncBackupPill();
      if (reload) cachedItems = loadAll();
      const hasPrompt = !!(document.getElementById('prompt')?.value || '').trim();
      saveRow.style.display = (activeVaultTab === 'prompts' && hasPrompt) ? 'flex' : 'none';
      const boards = loadBoards();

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
        const canSaveHere = !!document.getElementById('prompt');
        listEl.innerHTML = canSaveHere
          ? `<div class="ag-vault-empty">No saved prompts match your filter yet. Save any studio prompt with <strong>⭐ Save Current Prompt</strong> above.</div>`
          : `<div class="ag-vault-empty">No saved prompts yet. Open any studio, build a prompt, and click <strong>⭐ Vault</strong> → <strong>Save Current Prompt</strong>.</div>`;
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
              ${boards.length ? `<select class="ag-vault-board-add" aria-label="Add to board"><option value="">+ Board</option>${boards.map(b => `<option value="${escapeHtml(b.id)}">${escapeHtml(b.name)}</option>`).join('')}</select>` : ''}
              ${document.getElementById('prompt') ? `<button type="button" class="btn btn-secondary btn-small ag-v-diff" title="Compare against current prompt">⇄</button>` : ''}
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
      } else if (e.target.closest('.ag-v-diff')) {
        const curText = root.AfterglowTools?.getRawPrompt?.() || document.getElementById('prompt')?.value || '';
        if (root.AfterglowTools?.openDiffModal) {
          root.AfterglowTools.openDiffModal(entry.prompt, curText, `Vault: ${entry.title}`, 'Current Prompt');
        }
      } else if (e.target.closest('.ag-v-copy')) {
        copyText(entry.prompt, e.target.closest('.ag-v-copy'));
      } else if (e.target.closest('.ag-v-del')) {
        handleArmedDelete(e.target.closest('.ag-v-del'), () => {
          removeEntry(id);
          renderList(true);
        });
      }
    });

    listEl.addEventListener('change', (e) => {
      if (!e.target.classList.contains('ag-vault-board-add')) return;
      const bId = e.target.value;
      if (!bId) return;
      const card = e.target.closest('.ag-vault-card');
      const pId = card?.dataset.id;
      const boards = loadBoards();
      const board = boards.find(b => b.id === bId);
      if (board && pId) {
        if (!board.shots.some(s => s.promptId === pId)) {
          board.shots.push({ promptId: pId, status: 'Planned', seed: '', note: '' });
          if (saveBoards(boards)) {
            showVaultNotice(`Added to board "${board.name}".`, false);
          } else {
            showVaultNotice('Storage is full — could not add shot to board.', true);
          }
        } else {
          showVaultNotice(`Already in board "${board.name}".`, false);
        }
      }
      e.target.value = '';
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

    const formatImportResult = (added) => {
      const parts = [];
      if (added) parts.push(`${added} prompt(s)`);
      if (lastImportSummary.boards) parts.push(`${lastImportSummary.boards} board(s)`);
      if (lastImportSummary.mixes) parts.push(`${lastImportSummary.mixes} pose mix(es)`);
      return parts.length ? `Imported ${parts.join(', ')}.` : 'No new prompts, boards, or mixes found to import.';
    };

    modal.querySelector('#agVaultExportBtn').addEventListener('click', exportJson);
    const impInput = modal.querySelector('#agVaultImportInput');
    modal.querySelector('#agVaultImportBtn').addEventListener('click', () => impInput.click());
    impInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 10 * 1024 * 1024) {
        showVaultNotice('Import file is too large (max 10 MB).', true);
        impInput.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          const info = previewImportData(parsed);
          pendingImportData = parsed;
          if (importPreviewEl) {
            importPreviewEl.innerHTML = `
              <span><strong>Import preview:</strong> ${info.newCount} new · ${info.dupCount} duplicate(s) skipped${info.boardCount ? ` · ${info.boardCount} board(s)` : ''}</span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-primary btn-small" id="agVaultConfirmImport">Confirm Import</button>
                <button type="button" class="btn btn-quiet btn-small" id="agVaultCancelImport">Cancel</button>
              </div>
            `;
            importPreviewEl.classList.remove('hidden');
          } else {
            const added = importJsonData(parsed);
            showVaultNotice(formatImportResult(added), false);
            renderList(true);
          }
        } catch (err) {
          showVaultNotice('Invalid JSON file — could not import Vault prompts.', true);
        }
      };
      reader.onerror = () => showVaultNotice('Failed to read import file.', true);
      reader.readAsText(file);
      impInput.value = '';
    });

    importPreviewEl?.addEventListener('click', (e) => {
      if (e.target.id === 'agVaultConfirmImport' && pendingImportData) {
        const added = importJsonData(pendingImportData);
        pendingImportData = null;
        importPreviewEl.classList.add('hidden');
        showVaultNotice(formatImportResult(added), false);
        renderList(true);
        if (activeVaultTab === 'boards') renderBoards();
      } else if (e.target.id === 'agVaultCancelImport') {
        pendingImportData = null;
        importPreviewEl.classList.add('hidden');
      }
    });

    modalEls = { backdrop, modal, renderList, close, titleInp, searchInp };
    return modalEls;
  }

  function openVaultModal(focusSave, prefillQuery) {
    const els = ensureModal();
    els.backdrop.classList.add('open');
    els.modal.classList.add('open');
    if (releaseVaultFocus) releaseVaultFocus();
    releaseVaultFocus = root.AfterglowUtils.trapFocus(els.modal, els.close);
    if (typeof prefillQuery === 'string' && els.searchInp) {
      els.searchInp.value = prefillQuery;
    }
    els.renderList(true);
    if (focusSave && els.titleInp) {
      els.titleInp.value = autoTitle();
      setTimeout(() => els.titleInp.select(), 30);
    } else if (els.searchInp) {
      setTimeout(() => els.searchInp.focus(), 30);
    }
  }

  root.AfterglowVault = {
    getAll: loadAll,
    getBoards: loadBoards,
    getPoseMixes: loadPoseMixes,
    savePoseMixes,
    addEntry,
    removeEntry,
    toggleStar,
    exportJson,
    previewImportData,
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
