/* ==========================================================================
   AFTERGLOW UNIFIED STUDIO ENGINE (js/studio-engine.js)
   Single shared workbench engine for all 11 Afterglow studios.
   ========================================================================== */
(function (root) {
  'use strict';

  const escapeHtml = (s) => root.AfterglowUtils.escapeHtml(s);
  const el = (id) => document.getElementById(id);

  function sanitizePresetFields(raw, idFallback, titleFallback, subFallback, setObj) {
    return {
      id: typeof raw?.id === 'string' && raw.id ? raw.id : idFallback,
      title: String(raw?.title || raw?.name || titleFallback).slice(0, 80),
      sub: typeof raw?.sub === 'string' ? raw.sub : (typeof raw?.desc === 'string' ? raw.desc : subFallback),
      icon: typeof raw?.icon === 'string' ? raw.icon : '⭐',
      isCustom: true,
      ...(typeof raw?.wardrobeMode === 'string' ? { wardrobeMode: raw.wardrobeMode } : {}),
      ...(typeof raw?.hairMoisture === 'string' ? { hairMoisture: raw.hairMoisture } : {}),
      ...(typeof raw?.ratio === 'string' ? { ratio: raw.ratio } : {}),
      ...(typeof raw?.role === 'string' ? { role: raw.role } : {}),
      ...(typeof raw?.roleMode === 'string' ? { roleMode: raw.roleMode } : {}),
      ...(raw?.frames && Array.isArray(raw.frames) ? { frames: raw.frames } : {}),
      ...(raw?.locks && typeof raw.locks === 'object' && !Array.isArray(raw.locks) ? { locks: raw.locks } : {}),
      ...(typeof raw?.frameCount === 'number' ? { frameCount: raw.frameCount } : {}),
      ...(typeof raw?.lookbookFormat === 'string' ? { lookbookFormat: raw.lookbookFormat } : {}),
      set: setObj
    };
  }

  function makeRatioRegex(r) {
    const escR = r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[^0-9])${escR}(?:$|[^0-9])`);
  }

  let activeApi = null;
  const registries = {};

  function defaultFormatCat(cat) {
    if (!cat) return 'General';
    return cat.charAt(0).toUpperCase() + cat.slice(1).replace(/_/g, ' ');
  }

  function promptExportName(defaultTitle, studioTag, optName) {
    let title = '';
    if (typeof optName === 'string' && optName.trim()) {
      title = optName.trim();
    } else {
      const entered = root.prompt('Name this exported look / preset JSON:', defaultTitle);
      if (entered === null) return null;
      title = (entered || defaultTitle).trim();
    }
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'look';
    return { title, filename: `afterglow-${studioTag}-${slug}.json` };
  }

  function summarizePresetChanges(preset, prevValues, fieldDefs, ctx) {
    const changes = [], allSettings = [];
    if (!preset) return { changes, allSettings };
    const src = preset.set || preset.values || preset.edits || {};
    Object.entries(src).forEach(([k, val]) => {
      const fld = fieldDefs ? fieldDefs[k] : null;
      const newLbl = typeof val === 'object' && val !== null ? (val.label || val.text || '') : String(val || '').trim();
      if (!newLbl) return;
      const oldVal = prevValues ? prevValues[k] : null;
      const oldLbl = typeof oldVal === 'object' && oldVal !== null ? (oldVal.label || oldVal.text || '') : String(oldVal || '').trim();
      const rawLabel = typeof fld?.label === 'function'
        ? (() => { try { return fld.label(ctx); } catch (_) { return ''; } })()
        : fld?.label;
      const cleanName = (typeof rawLabel === 'string' ? rawLabel : '')
        .replace(/\s*\(.*?\)/, '')
        .replace(/^[^\w\s]+\s*/, '')
        .trim() || k;
      allSettings.push(`${cleanName}: “${newLbl}”`);
      if (!prevValues || newLbl !== oldLbl) changes.push(`${cleanName} → “${newLbl}”`);
    });
    if (preset.hairMoisture) {
      allSettings.push(`Hair Moisture: ${preset.hairMoisture}`);
      if (!prevValues || preset.hairMoisture !== prevValues._moisture) changes.push(`Hair Moisture → ${preset.hairMoisture}`);
    }
    if (preset.wardrobeMode) {
      allSettings.push(`Wardrobe: ${preset.wardrobeMode}`);
      if (!prevValues || preset.wardrobeMode !== prevValues._wardrobeMode) changes.push(`Wardrobe → ${preset.wardrobeMode}`);
    }
    if (preset.locks && typeof preset.locks === 'object') {
      const n = Object.values(preset.locks).filter(Boolean).length;
      allSettings.push(`${n} features locked`);
      changes.push(`${n} features locked`);
    }
    if (preset.frameCount) {
      allSettings.push(`Sequence: ${preset.frameCount} frames`);
      if (!prevValues || preset.frameCount !== prevValues._frameCount) changes.push(`Sequence → ${preset.frameCount} frames`);
    }
    return { changes, allSettings };
  }

  function showAppliedPresetBanner(presetTitle, diffResult, onSavePreset) {
    const host = el('appliedPresetBannerSlot') || document.querySelector('.builder');
    if (!host) return;
    document.querySelectorAll('.applied-preset-diff').forEach(n => n.remove());

    const changes = Array.isArray(diffResult) ? diffResult : (diffResult?.changes || []);
    const allSettings = Array.isArray(diffResult) ? diffResult : (diffResult?.allSettings || changes);
    const isMatching = changes.length === 0;
    const items = isMatching ? allSettings : changes;
    if (!items || !items.length) return;

    const banner = document.createElement('div');
    banner.className = 'applied-preset-diff';
    const shown = items.slice(0, 8);
    const rem = items.length - shown.length;
    const listHtml = shown.map(x => `<span>${escapeHtml(x)}</span>`).join(' &nbsp;·&nbsp; ') +
      (rem > 0 ? ` &nbsp;·&nbsp; <em>(+${rem} more)</em>` : '');
    const titleText = isMatching
      ? `Applied: ${presetTitle || 'Preset'} (All settings match current studio configuration)`
      : `Applied: ${presetTitle || 'Preset'} (${changes.length} setting${changes.length === 1 ? '' : 's'} updated)`;

    banner.innerHTML = `
      <span class="diff-icon">✦</span>
      <div class="diff-content">
        <div class="diff-title">${escapeHtml(titleText)}</div>
        <p class="diff-list">${listHtml}</p>
      </div>
      <div class="diff-actions">
        ${onSavePreset ? '<button type="button" class="diff-save-btn">★ Save to presets</button>' : ''}
        <button type="button" class="diff-close" title="Dismiss" aria-label="Dismiss diff banner">✕</button>
      </div>
    `;
    const saveBtn = banner.querySelector('.diff-save-btn');
    if (saveBtn && onSavePreset) {
      saveBtn.addEventListener('click', () => {
        if (onSavePreset()) {
          saveBtn.textContent = '✓ Saved to presets';
          saveBtn.classList.add('saved');
        }
      });
    }
    banner.querySelector('.diff-close')?.addEventListener('click', () => banner.remove());
    if (host.id === 'appliedPresetBannerSlot') {
      host.appendChild(banner);
    } else {
      const stepCard = host.querySelector('#stepCard');
      if (stepCard) host.insertBefore(banner, stepCard);
      else host.prepend(banner);
    }
  }

  function ensureWorkbenchDom(cfg) {
    const shell = document.querySelector('.shell');
    if (!shell || el('stepCard')) return;

    const ratios = cfg.ratios || ['9:16', '4:5', '3:4', '1:1', '3:2'];
    const defRatio = cfg.defaultRatio || (typeof ratios[0] === 'string' ? ratios[0] : ratios[0]?.ratio) || '4:5';
    const ratioHtml = ratios.map(r => {
      const val = typeof r === 'string' ? r : r.ratio;
      const lbl = typeof r === 'string' ? r : (r.label || r.ratio);
      return `<button type="button" class="ratio-chip ${val === defRatio ? 'active' : ''}" data-ratio="${escapeHtml(val)}">${escapeHtml(lbl)}</button>`;
    }).join('');

    let modeBtnsHtml = '';
    if (cfg.modeToggle) {
      const mt = cfg.modeToggle;
      const btns = mt.buttons || [
        { id: mt.idA || 'btnSingleMode', label: mt.labelA || 'Single shot', active: true },
        { id: mt.idB || 'btnLookbookMode', label: mt.labelB || '✦ 2×2 Collage', active: false },
        ...(mt.idC ? [{ id: mt.idC, label: mt.labelC, active: false }] : [])
      ];
      const hasExplicitActive = btns.some(b => b.active);
      modeBtnsHtml = `<div class="seg-control" id="modeSegControl">${btns.map((b, i) =>
        `<button type="button" class="seg-btn ${(hasExplicitActive ? b.active : i === 0) ? 'active' : ''}" id="${escapeHtml(b.id)}">${escapeHtml(b.label)}</button>`
      ).join('')}</div>`;
    }

    const fmtBarHtml = Array.isArray(cfg.lookbookFormats) ? `
      <div class="seg-control" id="lookbookFormatBar" style="display:none;margin-top:6px;width:100%;">
        ${cfg.lookbookFormats.map((f, i) => `<button type="button" class="seg-btn ${i === 0 ? 'active' : ''}" data-format="${escapeHtml(f.id)}">${escapeHtml(f.label)}</button>`).join('')}
      </div>` : '';

    const subToggleHtml = cfg.roleToggle?.subToggle ? `
      <div class="ag-role-subrow" id="agRoleSubRow">
        <span class="ag-role-subrow-label">${escapeHtml(cfg.roleToggle.subToggle.label || 'Style:')}</span>
        <div class="ag-role-subrow-pills" role="group" aria-label="${escapeHtml(cfg.roleToggle.subToggle.label || 'Role options')}">
          ${(cfg.roleToggle.subToggle.options || []).map(o => `
            <button type="button" class="ag-role-subbtn" data-sub-id="${escapeHtml(o.id)}" title="${escapeHtml(o.hint || '')}">
              ${escapeHtml(o.label)}
            </button>
          `).join('')}
        </div>
        <span class="ag-role-subrow-hint" id="agRoleSubHint"></span>
      </div>` : '';

    const evalNoteVal = (v, fb) => {
      if (typeof v === 'function') {
        try { return String(v() ?? fb); } catch (_) { return fb; }
      }
      return String(v ?? fb);
    };
    const roleNoteHtml = cfg.roleToggle?.clientNote ? `
      <div class="ag-role-note-wrap" id="agRoleNoteWrap">
        <label class="ag-role-note-label" for="agRoleNoteInput" id="agRoleNoteLabel">${escapeHtml(evalNoteVal(cfg.roleToggle.clientNote.label, 'Role / Client Note'))}</label>
        <input type="text" class="ag-role-note-input" id="agRoleNoteInput" placeholder="${escapeHtml(evalNoteVal(cfg.roleToggle.clientNote.placeholder, ''))}">
      </div>` : '';

    const roleBarHtml = cfg.roleToggle ? `
      <section class="ag-role-bar" id="agRoleBar" aria-label="${escapeHtml(cfg.roleToggle.title || 'Dual Role Selector')}">
        <div class="ag-role-bar-top">
          <div class="ag-role-bar-meta">
            <span class="ag-role-kicker">✦ Dual-Role Feature</span>
            <strong class="ag-role-title">${escapeHtml(cfg.roleToggle.title || 'Choose Model Role')}</strong>
            <span class="ag-role-sub">${escapeHtml(cfg.roleToggle.desc || 'Switch who leads the moment—always visible.')}</span>
          </div>
          <div class="ag-role-options" role="group" aria-label="Role options">
            ${(cfg.roleToggle.options || []).map(o => `
              <button type="button" class="ag-role-btn" data-role-id="${escapeHtml(o.id)}">
                <span class="ag-role-btn-main">${escapeHtml(o.label)}</span>
                ${o.sub ? `<span class="ag-role-btn-sub">${escapeHtml(o.sub)}</span>` : ''}
              </button>
            `).join('')}
          </div>
        </div>
        ${subToggleHtml}
        ${roleNoteHtml}
      </section>` : '';

    shell.innerHTML = `
      <div class="layout">
        <main class="builder">
          ${roleBarHtml}
          <section class="preset-strip" id="presetStrip">
            <div class="strip-head">
              <div>
                <h2>${escapeHtml(cfg.presetStripTitle || 'Creative presets & starter looks')}</h2>
                <p>${escapeHtml(cfg.presetStripDesc || 'Click a preset as a starting point, or save and export your own custom configurations.')}</p>
              </div>
              <div class="strip-actions">
                <button class="btn btn-secondary btn-small" id="saveCustomLook" type="button">⭐ Save look</button>
                <button class="btn btn-secondary btn-small" id="shuffleLooks" type="button">↻ Shuffle looks</button>
                <button class="btn btn-secondary btn-small" id="exportPresetsBtn" type="button">⬇ Export</button>
                <button class="btn btn-secondary btn-small" id="importPresetsBtn" type="button">⬆ Import</button>
                <input type="file" id="importPresetsInput" accept=".json,application/json" hidden>
              </div>
            </div>
            <div class="preset-grid" id="presets"></div>
          </section>
          <nav class="section-tabs" id="tabs" aria-label="Prompt builder sections"></nav>
          <div id="appliedPresetBannerSlot"></div>
          <section class="step-card" id="stepCard">
            <div class="step-head">
              <div>
                <div class="eyebrow" id="stepEyebrow">Direction · 01</div>
                <h2 id="stepTitle">Studio</h2>
                <p id="stepDescription"></p>
              </div>
              <div class="step-head-right" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
                ${cfg.roleToggle ? `<button type="button" class="ag-role-context-pill hidden" id="agRoleContextPill" title="Jump to role selector to change mode"></button>` : ''}
                <button type="button" class="btn btn-quiet btn-small ag-sec-lock-btn" id="sectionLockBtn" title="Lock or unlock all fields in this section (kept when applying presets)">🔓 Lock section</button>
                <div class="step-icon" id="stepIcon">✦</div>
              </div>
            </div>
            <div id="beforeFieldsSlot"></div>
            <div class="field-grid" id="fields"></div>
            <div id="fineTuneArea"></div>
            <div id="specialContent"></div>
            <div class="step-foot">
              <span class="step-count" id="stepCount">Step 1</span>
              <div class="step-buttons">
                <button class="btn btn-secondary" id="prevStep" type="button">← Previous</button>
                <button class="btn btn-primary" id="nextStep" type="button">Next step →</button>
              </div>
            </div>
          </section>
        </main>
        <aside class="preview" aria-label="Live prompt output">
          <div class="preview-head">
            <div class="preview-top">
              <div class="eyebrow">${escapeHtml(cfg.outputEyebrow || 'Live output')}</div>
              <div class="preview-top-actions">
                <button class="btn btn-secondary btn-small" id="openHistoryBtn" type="button" title="View prompt history">🕒 History <span class="badge" id="historyBadge">0</span></button>
                <button class="btn-quiet btn-small close-sheet hidden-desktop" id="closeDrawer" type="button">✕ Close</button>
              </div>
            </div>
            <h2>${escapeHtml(cfg.outputTitle || 'Your prompt, assembled')}</h2>
            <div class="summary" id="summary"></div>
          </div>
          <div class="preview-body">
            <div class="preview-toolbar">
              ${(modeBtnsHtml || cfg.refSectionId) ? `
                <div class="toolbar-row">
                  ${modeBtnsHtml || '<span></span>'}
                  ${cfg.refSectionId ? `<button class="btn btn-secondary btn-small" id="btnToggleRefPicker" type="button" title="Reference Image & Face Direction">📷 Ref Transfer</button>` : ''}
                </div>` : ''}
              ${fmtBarHtml}
              <div class="ratio-row">
                <span class="ratio-label">Ratio:</span>
                <div class="ratio-chips" id="ratioChips">${ratioHtml}</div>
              </div>
              <div class="ratio-row posture-row" id="agPostureRow">
                <span class="ratio-label">Posture:</span>
                <div class="ratio-chips" id="postureChips" role="group" aria-label="Subject posture">
                  <button type="button" class="ratio-chip posture-chip active" data-posture="auto" aria-pressed="true">Auto</button>
                  <button type="button" class="ratio-chip posture-chip" data-posture="sitting" aria-pressed="false">🪑 Sitting</button>
                  <button type="button" class="ratio-chip posture-chip" data-posture="standing" aria-pressed="false">🧍 Standing</button>
                  <button type="button" class="ratio-chip hide-face-chip" id="hideFaceToolbarBtn" aria-pressed="false" title="Intelligently hide the model's face in a way that fits the scene">🙈 Hide Face</button>
                </div>
              </div>
              ${cfg.hasFilmstrip ? `<div class="sb-filmstrip" id="sbFilmstrip"></div>` : ''}
              ${cfg.hasShotTabs ? `<div class="shot-tabs hidden" id="shotTabs"></div>` : ''}
            </div>
            <div class="prompt-meta">
              <span id="wordCount">Prompt ready</span>
              <button class="btn btn-quiet btn-small" id="selectPrompt" type="button">Select all text</button>
            </div>
            <textarea class="prompt-area" id="prompt" spellcheck="false" aria-label="Generated prompt"></textarea>
            <div class="preview-buttons">
              <button class="btn btn-primary span2" id="copy" type="button">▣ Copy prompt</button>
              <details class="ag-more-actions span2" id="moreActionsDrawer">
                <summary>⋯ More Actions</summary>
                <div class="ag-more-actions-grid">
                  <button class="btn btn-secondary btn-small" id="download" type="button">↓ Download .txt</button>
                  <button class="btn btn-secondary btn-small" id="copyPositive" type="button">Copy positive only</button>
                  <button class="btn btn-secondary btn-small" id="copyNegative" type="button">Copy exclusions only</button>
                  <button class="btn btn-secondary btn-small" id="shareLookBtn" type="button">🔗 Share look</button>
                </div>
              </details>
            </div>
            <div class="toast" id="toast" role="status" aria-live="polite"></div>
          </div>
          <div class="preview-help"><strong>Use it:</strong> attach your reference photo in your image editor, copy this prompt, and paste it. Runs offline in your browser.</div>
        </aside>
      </div>
      <div class="drawer-backdrop" id="drawerBackdrop"></div>
      <div class="history-modal" id="historyModal" role="dialog" aria-modal="true" aria-labelledby="historyModalTitle">
        <div class="history-head">
          <div>
            <h3 id="historyModalTitle">Prompt History</h3>
            <p>Recent prompts and looks from this session.</p>
          </div>
          <div class="history-head-actions">
            <button class="btn-quiet btn-small" id="clearHistoryBtn" type="button">Clear</button>
            <button class="btn-quiet btn-small" id="closeHistoryBtn" type="button">✕ Close</button>
          </div>
        </div>
        <div class="history-list" id="historyList"></div>
      </div>
      <div class="modal-backdrop" id="historyBackdrop"></div>
    `;
  }

  function createStudio(cfg) {
    if (!cfg || !cfg.id) throw new Error('AfterglowEngine.createStudio requires cfg.id');
    ensureWorkbenchDom(cfg);

    const fields = cfg.fields || {};
    const getSections = () => (typeof cfg.sections === 'function' ? cfg.sections(ctx) : (cfg.sections || []));
    const values = {};
    const lockedFields = new Set();
    const checkState = {};
    const undoStack = [];
    const redoStack = [];
    const MAX_UNDO = 50;
    let isRestoringUndo = false;
    let activeSection = getSections()[0]?.id || '';
    let activePreset = '';
    let customPresets = [];
    let promptHistory = [];
    let customDirection = '';
    let extraNegative = '';
    let roleNote = '';
    let hairMoisture = cfg.defaultMoisture || 'dry';
    let postureMode = 'auto'; // 'auto' | 'sitting' | 'standing'
    let hideFaceModel = false;
    let hideFaceStrategy = 'auto';
    let hideFaceInfo = null;
    let wardrobeMode = cfg.defaultWardrobeMode || 'ensemble';
    let outputType = cfg.defaultOutputType || 'single';
    let detailLevel = cfg.defaultDetailLevel || 'full';
    let lookbookMode = !!cfg.defaultLookbookMode;
    let lookbookFormat = cfg.defaultLookbookFormat || 'campaign_4';
    let activeShot = 'all';
    let lastFieldStatus = {};

    // Initialize default checkState & values
    if (Array.isArray(cfg.finishChecks)) {
      cfg.finishChecks.forEach(c => { checkState[c.id] = !!c.checked; });
    }
    Object.entries(fields).forEach(([id, f]) => {
      if (Array.isArray(f.opts) && f.opts.length) {
        values[id] = f.opts[f.def || 0] || f.opts[0];
      }
    });

    const formatCat = cfg.formatCat || defaultFormatCat;
    const getItemCategory = cfg.getItemCategory || ((id, item) => item?.cat || 'all');

    function toast(msg) {
      const t = el('toast');
      if (!t) return;
      t.textContent = msg;
      t.classList.remove('flash', 'show');
      void t.offsetWidth;
      t.classList.add('flash', 'show');
      clearTimeout(t._agTimer);
      t._agTimer = setTimeout(() => t.classList.remove('show'), 2400);
    }

    function val(id) { return values[id]?.text || ''; }
    function labelOf(id) { return values[id]?.label || ''; }

    function findOptFuzzy(fieldKey, target, strict = false) {
      const f = fields[fieldKey];
      if (!f || !Array.isArray(f.opts) || target == null) return null;
      const str = String(target).trim();
      if (!str) return null;
      const lower = str.toLowerCase();
      return f.opts.find(x => x.label === str)
        || f.opts.find(x => x.label && x.label.trim().toLowerCase() === lower)
        || f.opts.find(x => x.text && x.text.trim().toLowerCase() === lower)
        || f.opts.find(x => x.label && (x.label.toLowerCase().includes(lower) || lower.includes(x.label.toLowerCase())))
        || (strict ? null : { label: str, text: str });
    }

    function isFieldVisible(id) {
      const f = fields[id];
      if (!f) return false;
      return typeof f.isVisible === 'function' ? !!f.isVisible(ctx) : true;
    }

    function getVisibleOpts(id) {
      const f = fields[id];
      if (!f) return [];
      let opts = Array.isArray(f.opts) ? f.opts : [];
      if (typeof f.filterOpts === 'function') {
        opts = f.filterOpts(opts, ctx);
      }
      if (f.categoryField && values[f.categoryField]) {
        const cat = values[f.categoryField].text;
        if (cat && cat !== 'all') {
          opts = opts.filter(o => getItemCategory(id, o) === cat || o.cat === cat);
        }
      }
      return opts;
    }

    // --- Context passed to studio callbacks ---
    const ctx = {
      cfg, fields, values, lockedFields, checkState, el, escapeHtml, toast, val, labelOf, findOptFuzzy,
      isFieldVisible, getVisibleOpts,
      getActiveSection: () => activeSection,
      setActiveSection: (s) => { activeSection = s; },
      getActivePreset: () => activePreset,
      setActivePreset: (p) => { activePreset = p; },
      getCustomDirection: () => customDirection,
      setCustomDirection: (v) => { customDirection = String(v || ''); },
      getExtraNegative: () => extraNegative,
      setExtraNegative: (v) => { extraNegative = String(v || ''); },
      getRoleNote: () => roleNote,
      setRoleNote: (v) => { roleNote = String(v || ''); },
      getMoisture: () => hairMoisture,
      setMoisture: (m) => { hairMoisture = m; },
      getPostureMode: () => postureMode,
      setPostureMode: (m) => { postureMode = (m === 'standing' || m === 'sitting') ? m : 'auto'; syncPostureChips(); syncRoleBar(); },
      getHideFaceModel: () => hideFaceModel,
      setHideFaceModel: (on, strat) => {
        hideFaceModel = !!on;
        if (typeof strat === 'string' && strat) hideFaceStrategy = strat;
        syncHideFaceUi();
      },
      getHideFaceStrategy: () => hideFaceStrategy,
      setHideFaceStrategy: (strat) => { hideFaceStrategy = typeof strat === 'string' && strat ? strat : 'auto'; syncHideFaceUi(); },
      getHideFaceInfo: () => hideFaceInfo,
      getWardrobeMode: () => wardrobeMode,
      setWardrobeMode: (m) => { wardrobeMode = m; },
      getOutputType: () => outputType,
      setOutputType: (o) => { outputType = o; },
      getDetailLevel: () => detailLevel,
      setDetailLevel: (d) => { detailLevel = d; },
      getLookbookMode: () => lookbookMode,
      setLookbookMode: (b, shot) => { lookbookMode = !!b; if (shot !== undefined) activeShot = shot; },
      getLookbookFormat: () => lookbookFormat,
      setLookbookFormat: (fmt) => { lookbookFormat = fmt; },
      getActiveShot: () => activeShot,
      setActiveShot: (s) => { activeShot = s; },
      getCustomPresets: () => customPresets,
      getStarterPresets: () => (typeof cfg.starterPresets === 'function' ? cfg.starterPresets(ctx) : (cfg.starterPresets || [])),
      save, load, buildPrompt, renderFields, renderTabs, renderPresets, goSection, toggleLock, applyPreset, recordHistory, syncRoleBar
    };

    // Precompute ratio regexes once
    const ratioRegexMap = new Map();
    document.querySelectorAll('#ratioChips .ratio-chip').forEach(c => {
      const r = c.dataset.ratio || '';
      if (r && !ratioRegexMap.has(r)) ratioRegexMap.set(r, makeRatioRegex(r));
    });

    function syncRatioChips() {
      const cur = values.aspect?.label || values.aspect?.text || '';
      document.querySelectorAll('#ratioChips .ratio-chip').forEach(c => {
        const r = c.dataset.ratio || '';
        let rx = ratioRegexMap.get(r);
        if (r && !rx) { rx = makeRatioRegex(r); ratioRegexMap.set(r, rx); }
        const matched = cur === r || (!!rx && rx.test(cur));
        c.classList.toggle('active', matched);
        c.setAttribute('aria-pressed', String(matched));
      });
    }

    function getExtractedPositive() {
      const txt = el('prompt')?.value || '';
      if (root.AfterglowVeil?.extractPositivePrompt) return root.AfterglowVeil.extractPositivePrompt(txt);
      return root.AfterglowUtils.splitPositiveNegative(txt, true).positive;
    }

    function getExtractedNegative() {
      const txt = el('prompt')?.value || '';
      if (root.AfterglowVeil?.extractNegativePrompt) return root.AfterglowVeil.extractNegativePrompt(txt);
      return root.AfterglowUtils.splitPositiveNegative(txt, false).negative.trim();
    }

    function syncPostureChips() {
      document.querySelectorAll('#postureChips .posture-chip').forEach(c => {
        const active = (c.dataset.posture || 'auto') === postureMode;
        c.classList.toggle('active', active);
        c.setAttribute('aria-pressed', String(active));
      });
    }

    function syncHideFaceUi() {
      const tb = el('hideFaceToolbarBtn');
      if (tb) {
        tb.classList.toggle('active', hideFaceModel);
        tb.setAttribute('aria-pressed', String(hideFaceModel));
      }
      const card = el('hideFaceCard');
      if (card) card.classList.toggle('is-active', hideFaceModel);
      const chk = el('hideFaceModelToggle');
      if (chk) {
        chk.checked = hideFaceModel;
        chk.setAttribute('aria-checked', String(hideFaceModel));
      }
      const details = el('hideFaceActiveControls');
      if (details) details.style.display = hideFaceModel ? '' : 'none';
      const sel = el('hideFaceStrategySelect');
      if (sel && sel.value !== hideFaceStrategy) sel.value = hideFaceStrategy;
      const pill = el('hideFaceStatusPill');
      if (pill) {
        if (hideFaceModel && hideFaceInfo) {
          if (hideFaceStrategy !== 'auto') {
            pill.textContent = `✦ Locked: ${hideFaceInfo.strategy?.label || hideFaceStrategy}`;
          } else if (hideFaceInfo.panelCount >= 2) {
            pill.textContent = `✦ ${hideFaceInfo.panelCount} panels hidden · varied per panel`;
          } else {
            const sLbl = hideFaceInfo.strategy?.shortLabel || 'Smart Auto';
            const reason = hideFaceInfo.reason ? ` (${hideFaceInfo.reason})` : '';
            pill.textContent = `✦ Auto chose: ${sLbl}${reason}`;
          }
          pill.style.display = '';
        } else {
          pill.style.display = 'none';
        }
      }
    }

    function createHideFaceCard() {
      const card = document.createElement('div');
      card.className = 'collage-director-card ag-hide-face-card' + (hideFaceModel ? ' is-active' : '');
      card.id = 'hideFaceCard';
      const opts = root.AfterglowVeil?.getHideFaceStrategyOptions?.() || [
        { id: 'auto', label: 'Auto (Smart — matches scene & varies per panel)' }
      ];
      card.innerHTML = `
        <div class="ag-hide-face-head">
          <div class="ag-hide-face-meta">
            <label for="hideFaceModelToggle" class="ag-hide-face-title">🙈 Hide face of model</label>
            <p class="ag-hide-face-desc">Intelligently conceals the model's face in a natural way that fits your scene, posture, mirror reflection, collage panels, video timeline, or premade scene.</p>
          </div>
          <input type="checkbox" role="switch" class="switch" id="hideFaceModelToggle" aria-label="Hide face of model" aria-checked="${hideFaceModel}" ${hideFaceModel ? 'checked' : ''}>
        </div>
        <div class="ag-hide-face-controls" id="hideFaceActiveControls" style="${hideFaceModel ? '' : 'display:none;'}">
          <div class="ag-hide-face-status" id="hideFaceStatusPill" role="status" aria-live="polite"></div>
          <div class="ag-hide-face-select-row">
            <label for="hideFaceStrategySelect">Concealment method:</label>
            <div class="select-wrap">
              <select id="hideFaceStrategySelect" class="director-preset-select" aria-label="Hide face concealment method">
                ${opts.map(o => `<option value="${escapeHtml(o.id)}" ${hideFaceStrategy === o.id ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>
      `;
      card.querySelector('#hideFaceModelToggle')?.addEventListener('change', (e) => {
        pushUndoSnapshot();
        hideFaceModel = !!e.target.checked;
        buildPrompt();
        syncHideFaceUi();
        toast(hideFaceModel
          ? `🙈 Hide face of model ON (${hideFaceInfo?.strategy?.shortLabel || 'Smart Auto'})`
          : '👁️ Hide face of model OFF — normal visibility restored.');
      });
      card.querySelector('#hideFaceStrategySelect')?.addEventListener('change', (e) => {
        pushUndoSnapshot();
        hideFaceStrategy = e.target.value || 'auto';
        buildPrompt();
        syncHideFaceUi();
        toast(`🙈 Concealment method: ${hideFaceInfo?.strategy?.shortLabel || hideFaceStrategy}`);
      });
      return card;
    }

    function detectDualRoleActive() {
      const studioKey = document.body?.dataset?.studio || cfg.studioId || '';
      if (typeof cfg.roleToggle?.getValue === 'function') {
        const rv = String(cfg.roleToggle.getValue() || '');
        if (/grooming_men|barber|artist|mua|facialist/i.test(rv)) return true;
      }
      return false;
    }

    function buildPrompt() {
      const res = cfg.buildPrompt ? cfg.buildPrompt(ctx) : '';
      let text = (typeof res === 'string') ? res : (res?.text || '');
      const studioKey = document.body?.dataset?.studio || cfg.studioId || '';
      const hasFormatPicker = Array.isArray(cfg.finishConfig?.outputFormats) && cfg.finishConfig.outputFormats.length > 0;
      const shouldApplyScene = !hasFormatPicker || outputType === 'premade_scene';
      const sceneApplied = (shouldApplyScene && root.AfterglowScenes && typeof root.AfterglowScenes.applySceneToPrompt === 'function' && studioKey)
        ? root.AfterglowScenes.applySceneToPrompt(studioKey, text, { customDirection, extraNegative })
        : { text, active: null };
      text = sceneApplied.text;
      if ((postureMode === 'standing' || postureMode === 'sitting') && root.AfterglowCollages?.applyPostureToPrompt) {
        text = root.AfterglowCollages.applyPostureToPrompt(text, postureMode);
      }
      if (hideFaceModel && root.AfterglowVeil?.applySmartHideFace) {
        const manualObfEntry = Object.entries(values).find(([k]) => /ObfuscMode$/i.test(k));
        const manualObfMode = manualObfEntry?.[1]?.text || 'none';
        const hairEntry = Object.entries(values).find(([k, v]) => /hair(?:cut)?$/i.test(k) && v && v.text);
        const isDualRole = detectDualRoleActive();
        const hfRes = root.AfterglowVeil.applySmartHideFace(text, {
          studioId: studioKey,
          mode: outputType,
          strategyOverride: hideFaceStrategy,
          manualObfuscMode: manualObfMode,
          hairObj: hairEntry?.[1] || null,
          isDualRole
        });
        text = hfRes.text;
        hideFaceInfo = hfRes;
      } else {
        hideFaceInfo = null;
      }
      text = text.replace(/\.,(?=\s|$)/g, ',').replace(/(?<!\.)\.\.(?!\.)/g, '.');
      const promptEl = el('prompt');
      if (promptEl) {
        promptEl.value = text;
      }
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const tokens = root.AfterglowVeil?.estimateTokens ? root.AfterglowVeil.estimateTokens(text) : Math.ceil(text.length / 4);
      const suffix = (typeof res === 'object' && res?.wordCountSuffix) ? ` · ${res.wordCountSuffix}` : (cfg.studioLabel ? ` · ${cfg.studioLabel}` : '');
      const wc = el('wordCount');
      if (wc) wc.textContent = `${words.toLocaleString()} words · ${text.length.toLocaleString()} chars · ~${tokens.toLocaleString()} tokens${suffix}`;

      const summaryEl = el('summary');
      const baseTags = (typeof res === 'object' && Array.isArray(res?.summaryTags))
        ? res.summaryTags
        : (cfg.getSummaryTags ? cfg.getSummaryTags(ctx) : null);
      const tags = Array.isArray(baseTags) ? [...baseTags] : baseTags;
      if (Array.isArray(tags) && sceneApplied.active) {
        tags.unshift({
          label: sceneApplied.active.overrideAll ? 'Scene (Override)' : 'Scene (Mix)',
          value: sceneApplied.active.label
        });
      }
      if (Array.isArray(tags) && hideFaceModel && hideFaceInfo) {
        for (let ti = 0; ti < tags.length; ti++) {
          const t = tags[ti];
          if (t && typeof t === 'object' && !t.pill) {
            if (/\bexpression\b/i.test(String(t.label || '').trim())) {
              tags[ti] = { ...t, value: 'Hidden' };
            } else if (/veil\s+one\s+eye/i.test(String(t.value || ''))) {
              tags[ti] = { ...t, value: String(t.value).replace(/veil\s+one\s+eye/gi, 'face concealed') };
            }
          }
        }
        tags.unshift({
          label: 'Face',
          value: `Hidden (${hideFaceInfo.strategy?.shortLabel || 'Auto'})`
        });
      }
      lastFieldStatus = (typeof res === 'object' && res?.fieldStatus && typeof res.fieldStatus === 'object') ? res.fieldStatus : {};
      if (summaryEl && Array.isArray(tags)) {
        const findOverrideForTag = (lbl) => {
          const low = String(lbl || '').toLowerCase();
          for (const [fid, st] of Object.entries(lastFieldStatus)) {
            if (!st || !st.effectiveValue || st.status !== 'overridden') continue;
            if ((/hair/.test(low) && /hair/.test(fid)) || (/outfit|wardrobe/.test(low) && /outfit/.test(fid)) || (/cape/.test(low) && /cape/i.test(fid))) {
              return st;
            }
          }
          return null;
        };
        summaryEl.innerHTML = tags.map(t => {
          if (t && typeof t === 'object') {
            if (t.pill) return `<span class="pill ${escapeHtml(t.cls || '')}">${escapeHtml(t.pill)}</span>`;
            const ovSt = findOverrideForTag(t.label);
            if (ovSt) {
              return `<span class="summary-tag is-overridden" title="Overrides tab choice (${escapeHtml(t.value ?? '')}) — ${escapeHtml(ovSt.reason || '')}">⚡ ${escapeHtml(t.label ?? '')}: <strong>${escapeHtml(ovSt.effectiveValue)}</strong></span>`;
            }
            return `<span class="summary-tag">${escapeHtml(t.label ?? '')}: <strong>${escapeHtml(t.value ?? '')}</strong></span>`;
          }
          return `<span class="summary-tag">${escapeHtml(String(t ?? ''))}</span>`;
        }).join('');
      }
      syncRatioChips();
      syncPostureChips();
      syncHideFaceUi();
      syncPrivacyWarningBanner();
      syncMonoWarningBanner();
      if (!buildPrompt._skipSave) {
        save();
        document.dispatchEvent(new CustomEvent('afterglow:prompt-built', { detail: { rawText: text, studioId: cfg.id, fieldStatus: lastFieldStatus } }));
      }
      return text;
    }

    function syncUndoButtons() {
      const u = el('agUndoBtn');
      const r = el('agRedoBtn');
      const du = el('agDockUndo');
      if (u) u.disabled = undoStack.length === 0;
      if (r) r.disabled = redoStack.length === 0;
      if (du) du.disabled = undoStack.length === 0;
    }

    function pushUndoSnapshot() {
      if (isRestoringUndo) return;
      try {
        const snap = JSON.stringify(buildSavePayload(false));
        if (undoStack.length && undoStack[undoStack.length - 1] === snap) return;
        undoStack.push(snap);
        if (undoStack.length > MAX_UNDO) undoStack.shift();
        redoStack.length = 0;
        syncUndoButtons();
      } catch (e) {}
    }

    function undo() {
      if (!undoStack.length) return false;
      isRestoringUndo = true;
      try {
        const cur = JSON.stringify(buildSavePayload(false));
        const prev = undoStack[undoStack.length - 1];
        const parsed = JSON.parse(prev);
        applyStatePayload(parsed);
        undoStack.pop();
        redoStack.push(cur);
        renderTabs();
        renderPresets();
        syncRoleBar();
        goSection(activeSection, false);
        buildPrompt();
        syncUndoButtons();
        toast('↶ Undid last change.');
        return true;
      } catch (e) {
        return false;
      } finally {
        isRestoringUndo = false;
      }
    }

    function redo() {
      if (!redoStack.length) return false;
      isRestoringUndo = true;
      try {
        const cur = JSON.stringify(buildSavePayload(false));
        const next = redoStack[redoStack.length - 1];
        const parsed = JSON.parse(next);
        applyStatePayload(parsed);
        redoStack.pop();
        undoStack.push(cur);
        renderTabs();
        renderPresets();
        syncRoleBar();
        goSection(activeSection, false);
        buildPrompt();
        syncUndoButtons();
        toast('↷ Redid change.');
        return true;
      } catch (e) {
        return false;
      } finally {
        isRestoringUndo = false;
      }
    }

    let saveTimer = null;
    function scheduleSave() {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, 150);
    }

    function renderTabs() {
      const tabsEl = el('tabs');
      if (!tabsEl) return;
      const secs = getSections();
      tabsEl.innerHTML = secs.map((s, i) => `
        <button type="button" class="tab ${s.id === activeSection ? 'active' : ''}" data-section="${escapeHtml(s.id)}"${s.id === activeSection ? ' aria-current="step"' : ''}>
          <span class="tab-no">${String(i + 1).padStart(2, '0')}</span>
          <span class="tab-text-wrap">
            <span>${escapeHtml(s.name || s.label || s.id)}</span>
            ${s.sub ? `<span class="tab-sub">${escapeHtml(s.sub)}</span>` : ''}
          </span>
        </button>
      `).join('');
      tabsEl.querySelectorAll('.tab').forEach(btn => {
        btn.addEventListener('click', () => goSection(btn.dataset.section));
      });
    }

    function goSection(id, shouldScroll = false) {
      const secs = getSections();
      const sec = secs.find(s => s.id === id) || secs[0];
      if (!sec) return;
      activeSection = sec.id;
      document.querySelectorAll('#tabs .tab').forEach(b => {
        const act = b.dataset.section === activeSection;
        b.classList.toggle('active', act);
        if (act) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
      const idx = secs.indexOf(sec);
      if (el('stepEyebrow')) el('stepEyebrow').textContent = sec.eyebrow || (`Creative direction · ${String(idx + 1).padStart(2, '0')}`);
      if (el('stepTitle')) el('stepTitle').textContent = sec.title || sec.name || sec.label || sec.id;
      if (el('stepDescription')) el('stepDescription').textContent = sec.desc || '';
      if (el('stepIcon')) el('stepIcon').textContent = sec.icon || '✦';
      if (el('stepCount')) el('stepCount').textContent = `Step ${idx + 1} of ${secs.length}`;
      const prevBtn = el('prevStep');
      if (prevBtn) {
        prevBtn.disabled = idx === 0;
        prevBtn.style.opacity = idx === 0 ? '.42' : '1';
      }
      const nextBtn = el('nextStep');
      if (nextBtn) {
        nextBtn.textContent = idx === secs.length - 1 ? `Back to ${secs[0]?.short || secs[0]?.name || secs[0]?.label || 'start'} ↺` : 'Next step →';
      }
      renderFields();
      syncRoleBar();
      syncSectionLockBtn();
      if (shouldScroll && el('stepCard')) {
        window.scrollTo({ top: Math.max(0, el('stepCard').getBoundingClientRect().top + window.scrollY - 64), behavior: 'smooth' });
      }
    }

    function getActiveSectionFieldIds() {
      const sec = getSections().find(s => s.id === activeSection);
      if (!sec) return [];
      return getSectionFields(sec).map(([id]) => id);
    }

    function syncSectionLockBtn() {
      const btn = el('sectionLockBtn');
      if (!btn) return;
      const ids = getActiveSectionFieldIds();
      if (!ids.length) {
        btn.style.display = 'none';
        return;
      }
      btn.style.display = '';
      const lockedCount = ids.filter(id => lockedFields.has(id)).length;
      const allLocked = lockedCount === ids.length;
      btn.classList.toggle('locked', allLocked);
      btn.setAttribute('aria-pressed', String(allLocked));
      btn.textContent = allLocked ? `🔒 Unlock (${lockedCount})` : (lockedCount > 0 ? `🔒 Lock all (${lockedCount}/${ids.length})` : '🔓 Lock section');
    }

    function toggleSectionLock() {
      const ids = getActiveSectionFieldIds();
      if (!ids.length) return;
      pushUndoSnapshot();
      const allLocked = ids.every(id => lockedFields.has(id));
      if (allLocked) {
        ids.forEach(id => lockedFields.delete(id));
        toast(`Unlocked all ${ids.length} fields in this section.`);
      } else {
        ids.forEach(id => lockedFields.add(id));
        toast(`Locked ${ids.length} fields in this section (kept when applying presets).`);
      }
      save();
      renderFields();
      syncSectionLockBtn();
    }

    function toggleLock(id) {
      pushUndoSnapshot();
      const rawLbl = fields[id]?.label;
      const fLbl = String((typeof rawLbl === 'function' ? rawLbl(ctx) : rawLbl) || id);
      const isNowLocked = !lockedFields.has(id);
      if (isNowLocked) {
        lockedFields.add(id);
        toast(`Locked ${fLbl} (kept when applying presets)`);
      } else {
        lockedFields.delete(id);
        toast(`Unlocked ${fLbl}`);
      }
      const fieldWrap = document.querySelector(`.field[data-field-id="${(typeof CSS !== 'undefined' && typeof CSS.escape === 'function') ? CSS.escape(id) : String(id).replace(/["\\]/g, '\\$&')}"]`);
      const lockBtn = fieldWrap?.querySelector('.lock-btn');
      if (lockBtn) {
        lockBtn.classList.toggle('locked', isNowLocked);
        lockBtn.title = isNowLocked ? 'Locked (click to unlock)' : 'Lock choice (kept when applying presets)';
        lockBtn.setAttribute('aria-label', `${isNowLocked ? 'Unlock' : 'Lock'} ${fLbl}`);
        lockBtn.setAttribute('aria-pressed', String(isNowLocked));
        lockBtn.textContent = isNowLocked ? '🔒' : '🔓';
      } else {
        renderFields();
      }
      save();
      syncSectionLockBtn();
    }

    function filterChoices(menu, q, activeCat = 'all') {
      if (root.AfterglowOptionBrowser?.filterMenu) {
        root.AfterglowOptionBrowser.filterMenu(menu, q, activeCat);
        return;
      }
      const list = menu.querySelector('.option-list');
      if (!list) return;
      const choices = Array.from(list.querySelectorAll('.choice'));
      const query = (q || '').trim().toLowerCase();
      let shown = 0;
      choices.forEach(b => {
        const blob = b.dataset.searchBlob || b.textContent.toLowerCase();
        const ok = (!query || blob.includes(query)) && (activeCat === 'all' || b.dataset.cat === activeCat);
        b.classList.toggle('hidden', !ok);
        if (ok) shown++;
      });
      const cnt = menu.querySelector('.select-match-count');
      if (cnt) cnt.textContent = `${shown} / ${choices.length}`;
    }

    function updateCustom(custom, id) {
      const curr = custom.querySelector('.current');
      const isRefLocked = !!(root.AfterglowRefPicker?.isFieldLocked?.(id));
      const fOpts = fields[id]?.opts;
      if (curr) {
        curr.textContent = isRefLocked ? '📷 Preserved from Reference Photo' : (values[id]?.label || '');
      }
      custom.querySelectorAll('.choice').forEach(b => {
        const idx = Number(b.dataset.index);
        const active = !isRefLocked && idx >= 0 && Array.isArray(fOpts) && fOpts[idx] === values[id];
        b.classList.toggle('selected', active);
        b.setAttribute('aria-selected', String(active));
        b.querySelector('.checkmark')?.remove();
        if (active) {
          const sp = document.createElement('span');
          sp.className = 'checkmark';
          sp.textContent = '✓';
          b.appendChild(sp);
        }
      });
    }

    function createFieldElement(id, f) {
      const wrap = document.createElement('div');
      wrap.className = 'field' + (f.fullWidth || ['pose', 'background'].includes(id) ? ' full' : '');
      wrap.dataset.fieldId = id;

      const fieldLabel = String((typeof f.label === 'function' ? f.label(ctx) : f.label) || id);
      const lab = document.createElement('div');
      lab.className = 'label-row';
      const titleWrap = document.createElement('div');
      titleWrap.className = 'label-title-wrap';
      const label = document.createElement('label');
      label.textContent = fieldLabel;
      label.htmlFor = 'field-' + id;

      const isRefLocked = !!(root.AfterglowRefPicker?.isFieldLocked?.(id));
      const isExtraLocked = typeof f.isLockedByMode === 'function' ? f.isLockedByMode(ctx) : false;
      if (isRefLocked || isExtraLocked) wrap.classList.add('ref-locked');

      const isLocked = lockedFields.has(id);
      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = 'lock-btn' + (isLocked ? ' locked' : '');
      lockBtn.title = isLocked ? 'Locked (click to unlock)' : 'Lock choice (kept when applying presets)';
      lockBtn.setAttribute('aria-label', `${isLocked ? 'Unlock' : 'Lock'} ${fieldLabel}`);
      lockBtn.setAttribute('aria-pressed', String(isLocked));
      lockBtn.textContent = isLocked ? '🔒' : '🔓';
      lockBtn.addEventListener('click', () => toggleLock(id));
      titleWrap.append(label);

      if (isRefLocked) {
        const badge = document.createElement('span');
        badge.className = 'ref-locked-badge';
        badge.textContent = '📷 From Ref Photo';
        const unlockBtn = document.createElement('button');
        unlockBtn.type = 'button';
        unlockBtn.className = 'btn-ref-unlock';
        unlockBtn.textContent = '✕ Unlock';
        unlockBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const feat = root.AfterglowRefPicker?.getFeatureForField?.(id);
          if (feat) {
            root.AfterglowRefPicker?.setFeature?.(feat, false);
            renderFields();
            buildPrompt();
            toast(`Unlocked ${fieldLabel} from reference inheritance`);
          }
        });
        titleWrap.append(badge, unlockBtn);
      }

      const visibleOpts = getVisibleOpts(id);
      const totalOptsCount = Array.isArray(f.opts) ? f.opts.length : visibleOpts.length;
      const catFieldId = f.categoryField || f.filterCatField;
      const activeCatOpt = (catFieldId && values[catFieldId]?.text && values[catFieldId].text !== 'all') ? values[catFieldId] : null;
      const isCatFiltered = !!(activeCatOpt && visibleOpts.length < totalOptsCount);
      const currentVal = (visibleOpts.length && !visibleOpts.includes(values[id])) ? visibleOpts[0] : values[id];

      if (isCatFiltered) {
        const fBadge = document.createElement('span');
        fBadge.className = 'filter-active-badge';
        const catShort = String(activeCatOpt.label || activeCatOpt.text).replace(/^[^\w]+/, '').trim();
        fBadge.textContent = `Filtered: ${catShort}`;
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'btn-clear-cat-filter';
        clearBtn.textContent = `✕ Show all (${totalOptsCount})`;
        const catFld = fields[catFieldId];
        const catFldLabel = typeof catFld?.label === 'function' ? catFld.label(ctx) : catFld?.label;
        clearBtn.title = `Clear ${catFldLabel || 'category'} filter and show all ${totalOptsCount} options`;
        clearBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const catField = fields[catFieldId];
          if (!catField?.opts?.length) return;
          pushUndoSnapshot();
          values[catFieldId] = catField.opts.find(o => o.text === 'all') || catField.opts[0];
          renderFields();
          buildPrompt();
          toast(`Showing all ${totalOptsCount} ${fieldLabel.toLowerCase()} options`);
        });
        titleWrap.append(fBadge, clearBtn);
      }

      const count = document.createElement('span');
      count.className = 'option-count';
      count.textContent = isCatFiltered ? `${visibleOpts.length} / ${totalOptsCount} options` : `${visibleOpts.length} options`;
      const metaWrap = document.createElement('span');
      metaWrap.className = 'label-meta-wrap';
      metaWrap.append(lockBtn, count);
      lab.append(titleWrap, metaWrap);

      const custom = document.createElement('div');
      custom.className = 'custom-select';
      custom.dataset.id = id;

      const listboxId = 'listbox-' + id;
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'select-trigger';
      trigger.id = 'field-' + id;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-controls', listboxId);
      if (isExtraLocked) trigger.disabled = true;
      trigger.innerHTML = `<span class="current"></span><span class="chevron">⌄</span>`;

      const menu = document.createElement('div');
      menu.className = 'select-menu';
      menu.innerHTML = `<div class="select-menu-toolbar"><input class="select-search" type="search" aria-label="Search ${escapeHtml(fieldLabel)}" aria-controls="${escapeHtml(listboxId)}" placeholder="Search ${escapeHtml(fieldLabel.toLowerCase())}…"><span class="select-match-count"></span>${visibleOpts.length >= 25 ? `<button type="button" class="select-browse-btn" title="Open Option Browser">⤢ Browse</button>` : ''}</div><div class="option-list" id="${escapeHtml(listboxId)}" role="listbox" aria-label="${escapeHtml(fieldLabel)} options"></div>`;

      const list = menu.querySelector('.option-list');

      const applyChoice = (o) => {
        if (isRefLocked) {
          toast('Inherited from reference image. Click "Unlock" on the label to choose from menu.');
          return;
        }
        root.AfterglowOptionBrowser?.recordRecent?.(id, o.label);
        pushUndoSnapshot();
        values[id] = o;
        if (typeof f.onChange === 'function') f.onChange(o, ctx);
        if (typeof cfg.onFieldChange === 'function') cfg.onFieldChange(id, o, ctx);
        updateCustom(custom, id);
        custom.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        const inpEl = menu.querySelector('.select-search');
        if (inpEl) inpEl.removeAttribute('aria-activedescendant');
        if (f.rerenderOnChange || cfg.rerenderFieldIds?.has?.(id)) renderFields();
        buildPrompt();
        updateFineTuneBadge();
        if (typeof trigger.focus === 'function' && document.contains(trigger)) {
          try { trigger.focus({ preventScroll: true }); } catch (e) {}
        }
        document.dispatchEvent(new CustomEvent('afterglow:option-selected', {
          detail: { fieldId: id, option: o, sourceEl: wrap }
        }));
      };

      menu.querySelector('.select-browse-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        custom.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        root.AfterglowOptionBrowser?.open({
          fieldId: id,
          fieldLabel,
          opts: visibleOpts,
          currentOpt: currentVal,
          formatCat,
          getCat: (o) => getItemCategory(id, o),
          onSelect: applyChoice
        });
      });

      const catGroups = new Map();
      const ungroupedOpts = [];
      visibleOpts.forEach(opt => {
        if (opt.cat && opt.cat !== 'all' && opt.cat !== 'General') {
          let arr = catGroups.get(opt.cat);
          if (!arr) { arr = []; catGroups.set(opt.cat, arr); }
          arr.push(opt);
        } else {
          ungroupedOpts.push(opt);
        }
      });
      const cats = Array.from(catGroups.keys());

      if (cats.length >= 2) {
        const catBar = document.createElement('div');
        catBar.className = 'select-category-bar';
        catBar.innerHTML = `<button type="button" class="select-category-chip active" data-cat="all" aria-pressed="true">✦ All (${visibleOpts.length})</button>` +
          cats.map(c => `<button type="button" class="select-category-chip" data-cat="${escapeHtml(c)}" aria-pressed="false">${escapeHtml(formatCat(c))} (${catGroups.get(c).length})</button>`).join('');
        catBar.addEventListener('click', (e) => {
          const chip = e.target.closest('.select-category-chip');
          if (!chip) return;
          catBar.querySelectorAll('.select-category-chip').forEach(c => {
            const act = c === chip;
            c.classList.toggle('active', act);
            c.setAttribute('aria-pressed', String(act));
          });
          filterChoices(menu, menu.querySelector('.select-search')?.value || '', chip.dataset.cat || 'all');
        });
        menu.insertBefore(catBar, list);
      }

      let optSeq = 0;
      const makeChoiceBtn = (o) => {
        const lbl = String(o.label ?? '');
        const b = document.createElement('button');
        b.type = 'button';
        b.id = `${listboxId}-opt-${optSeq++}`;
        b.className = 'choice' + (currentVal === o ? ' selected' : '');
        b.setAttribute('role', 'option');
        b.setAttribute('aria-selected', String(currentVal === o));
        b.dataset.index = Array.isArray(f.opts) ? f.opts.indexOf(o) : -1;
        b.dataset.label = lbl;
        b.dataset.text = o.text || '';
        if (o.cat) b.dataset.cat = o.cat;
        b.dataset.searchBlob = `${lbl} ${o.text || ''} ${formatCat(o.cat || '')}`.toLowerCase();
        if (lbl.includes(' · ')) {
          const [t, ...sub] = lbl.split(' · ');
          b.innerHTML = `<span class="choice-title">${escapeHtml(t)}</span><span class="choice-subtitle">${escapeHtml(sub.join(' · '))}</span>`;
        } else if (lbl.includes(' — ')) {
          const [t, ...sub] = lbl.split(' — ');
          b.innerHTML = `<span class="choice-title">${escapeHtml(t)}</span><span class="choice-subtitle">${escapeHtml(sub.join(' — '))}</span>`;
        } else {
          b.innerHTML = `<span class="choice-title">${escapeHtml(lbl)}</span>`;
        }
        b.addEventListener('click', () => applyChoice(o));
        return b;
      };

      if (cats.length >= 2) {
        catGroups.forEach((cOpts, c) => {
          if (!cOpts.length) return;
          const grp = document.createElement('div');
          grp.className = 'choice-group-header';
          grp.dataset.cat = c;
          grp.textContent = formatCat(c);
          list.appendChild(grp);
          cOpts.forEach(o => list.appendChild(makeChoiceBtn(o)));
        });
        ungroupedOpts.forEach(o => list.appendChild(makeChoiceBtn(o)));
      } else {
        visibleOpts.forEach(o => list.appendChild(makeChoiceBtn(o)));
      }

      trigger.addEventListener('click', (e) => {
        if (isRefLocked) {
          toast('Inherited from reference image. Click "Unlock" on the label to choose from menu.');
          return;
        }
        if (visibleOpts.length >= 25 && root.AfterglowOptionBrowser?.open) {
          e.stopPropagation();
          root.AfterglowOptionBrowser.open({
            fieldId: id,
            fieldLabel,
            opts: visibleOpts,
            currentOpt: currentVal,
            formatCat,
            getCat: (o) => getItemCategory(id, o),
            onSelect: applyChoice
          });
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
            filterChoices(menu, '', chip ? chip.dataset.cat : 'all');
            inp.focus({ preventScroll: true });
          }
          menu.querySelector('.choice.selected:not(.hidden)')?.scrollIntoView({ block: 'nearest' });
        }
      });

      const inp = menu.querySelector('.select-search');
      inp.addEventListener('input', () => {
        const chip = menu.querySelector('.select-category-chip.active');
        filterChoices(menu, inp.value, chip ? chip.dataset.cat : 'all');
        inp.removeAttribute('aria-activedescendant');
      });
      inp.addEventListener('keydown', (e) => {
        const visible = Array.from(menu.querySelectorAll('.choice:not(.hidden)'));
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!visible.length) return;
          const cur = visible.findIndex(x => x.classList.contains('kbd-active'));
          const next = e.key === 'ArrowDown' ? (cur < 0 ? 0 : Math.min(visible.length - 1, cur + 1)) : (cur <= 0 ? 0 : cur - 1);
          visible.forEach(x => x.classList.remove('kbd-active'));
          visible[next].classList.add('kbd-active');
          if (visible[next].id) inp.setAttribute('aria-activedescendant', visible[next].id);
          visible[next].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
          e.preventDefault();
          (visible.find(x => x.classList.contains('kbd-active')) || visible[0])?.click();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          custom.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
          inp.removeAttribute('aria-activedescendant');
          trigger.focus({ preventScroll: true });
        }
      });

      custom.append(trigger, menu);
      wrap.append(lab, custom);
      updateCustom(custom, id);
      if (!isRefLocked && currentVal && currentVal !== values[id]) {
        const curr = custom.querySelector('.current');
        if (curr) curr.textContent = currentVal.label || '';
      }
      return wrap;
    }

    function createMoistureCard() {
      const card = document.createElement('div');
      card.className = 'moisture-toggle-card';
      card.id = 'moistureToggleCard';
      const opts = cfg.moistureOptions || [
        { id: 'dry', label: '💨 Dry & Blown-out' },
        { id: 'damp', label: '💦 Damp / Spray-Misted' },
        { id: 'wet', label: '🌊 Soaked / Wet-Look' }
      ];
      card.innerHTML = `
        <div class="moisture-header">
          <span class="moisture-label">💧 Hair Moisture State</span>
          <span class="moisture-hint">${escapeHtml(cfg.moistureHint || 'Dry airy blowout vs misted dampness vs soaked wet-look')}</span>
        </div>
        <div class="moisture-pills" role="radiogroup" aria-label="Hair moisture state">
          ${opts.map(o => `<button type="button" role="radio" class="moisture-pill ${hairMoisture === o.id ? 'active' : ''}" data-moisture="${escapeHtml(o.id)}" aria-checked="${hairMoisture === o.id}">${escapeHtml(o.label)}</button>`).join('')}
        </div>
      `;
      card.querySelectorAll('.moisture-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          pushUndoSnapshot();
          hairMoisture = btn.dataset.moisture;
          if (typeof cfg.onMoistureChange === 'function') cfg.onMoistureChange(hairMoisture, ctx);
          card.querySelectorAll('.moisture-pill').forEach(b => {
            const act = b.dataset.moisture === hairMoisture;
            b.classList.toggle('active', act);
            b.setAttribute('aria-checked', String(act));
          });
          buildPrompt();
          toast(`💧 Hair moisture set to: ${btn.textContent.trim()}`);
        });
      });
      return card;
    }

    function createSeparatesCard(ws) {
      const isSep = wardrobeMode === 'separates';
      const card = document.createElement('div');
      card.className = 'wardrobe-mode-card';
      card.innerHTML = `
        <div>
          <strong style="font-size:13px;display:block;">${escapeHtml(ws.title || 'Wardrobe Configuration')}</strong>
          <span style="font-size:11px;color:var(--muted);">${escapeHtml(ws.desc || 'Switch between a full one-piece outfit or modular tops & bottoms separates.')}</span>
        </div>
        <div class="seg-control">
          <button type="button" class="seg-btn ${!isSep ? 'active' : ''}" id="${escapeHtml(ws.ensembleId || 'btnEnsemble')}" aria-pressed="${!isSep}">${escapeHtml(ws.ensembleLabel || '👗 Full Ensemble')}</button>
          <button type="button" class="seg-btn ${isSep ? 'active' : ''}" id="${escapeHtml(ws.separatesId || 'btnSeparates')}" aria-pressed="${isSep}">${escapeHtml(ws.separatesLabel || '👚 Tops & Bottoms Separates')}</button>
        </div>
      `;
      const escId = (v) => (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') ? CSS.escape(v) : String(v).replace(/["\\]/g, '\\$&');
      card.querySelector('#' + escId(ws.ensembleId || 'btnEnsemble'))?.addEventListener('click', () => {
        pushUndoSnapshot();
        wardrobeMode = 'ensemble';
        if (typeof ws.onChange === 'function') ws.onChange('ensemble', ctx);
        renderFields();
        buildPrompt();
      });
      card.querySelector('#' + escId(ws.separatesId || 'btnSeparates'))?.addEventListener('click', () => {
        pushUndoSnapshot();
        wardrobeMode = 'separates';
        if (typeof ws.onChange === 'function') ws.onChange('separates', ctx);
        renderFields();
        buildPrompt();
      });
      return card;
    }

    function getSectionFields(sec) {
      const list = [];
      const explicitIds = sec.fields ? Array.from(new Set([...sec.fields, ...(sec.fineTuneFields || [])])) : null;
      const entries = explicitIds
        ? explicitIds.filter(id => fields[id]).map(id => [id, fields[id]])
        : Object.entries(fields).filter(([, f]) => f.section === sec.id);

      entries.forEach(([id, f]) => {
        if (typeof f.isVisible === 'function' && !f.isVisible(ctx)) return;
        if (cfg.wardrobeSeparates && sec.id === cfg.wardrobeSeparates.sectionId) {
          const ensIds = new Set(cfg.wardrobeSeparates.ensembleFields || ['outfitCategory', 'outfit']);
          const sepIds = new Set(cfg.wardrobeSeparates.separatesFields || ['topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling']);
          if (wardrobeMode === 'separates' && ensIds.has(id)) return;
          if (wardrobeMode !== 'separates' && sepIds.has(id)) return;
        }
        list.push([id, f]);
      });
      return list;
    }

    function updateFineTuneBadge() {
      const countEl = el('fineTuneActiveCount');
      if (!countEl) return;
      const sec = getSections().find(s => s.id === activeSection);
      if (!sec) return;
      const secFields = getSectionFields(sec);
      const fineSet = new Set(sec.fineTuneFields || []);
      let customized = 0;
      secFields.forEach(([id, f]) => {
        if (fineSet.has(id) || f.fineTune) {
          if (values[id] && values[id] !== f.opts[f.def || 0]) customized++;
        }
      });
      if (customized > 0) {
        countEl.textContent = `${customized} custom`;
        countEl.className = 'fine-tune-badge';
      } else {
        countEl.textContent = '';
        countEl.className = '';
      }
    }

    function renderDefaultFinish(host) {
      const fc = cfg.finishConfig || {};
      const checks = cfg.finishChecks || [];
      const wrap = document.createElement('div');
      wrap.className = 'field-grid';
      wrap.style.marginTop = '12px';

      const dirLabel = fc.customDirLabel || 'Your own creative direction';
      const negLabel = fc.negLabel || 'Extra exclusions / negative prompt';
      const studioKeyForOut = document.body?.dataset?.studio || cfg.studioId || '';
      const baseOutOpts = Array.isArray(fc.outputFormats) ? [...fc.outputFormats] : [];
      const hasStudioScenes = !!(root.AfterglowScenes && typeof root.AfterglowScenes.getScenes === 'function' && root.AfterglowScenes.getScenes(studioKeyForOut).length);
      if (baseOutOpts.length && hasStudioScenes && !baseOutOpts.some(o => o.value === 'premade_scene')) {
        baseOutOpts.push({ value: 'premade_scene', label: '🎬 Premade Single-Image Scene' });
      }
      const outOpts = baseOutOpts;
      const detOpts = fc.detailLevels || [
        { value: 'full', label: 'Highly detailed' },
        { value: 'balanced', label: 'Balanced detail' },
        { value: 'compact', label: 'Compact prompt' }
      ];

      wrap.innerHTML = `
        <div class="field full">
          <div class="label-row"><label for="customDirInput">${escapeHtml(dirLabel)}</label><span class="option-count">Optional</span></div>
          <textarea id="customDirInput" placeholder="${escapeHtml(fc.customDirPlaceholder || 'Add custom details, lighting, props, or composition notes…')}"></textarea>
        </div>
        <div class="field full">
          <div class="label-row"><label for="extraNegInput">${escapeHtml(negLabel)}</label><span class="option-count">Optional</span></div>
          <textarea id="extraNegInput" placeholder="${escapeHtml(fc.negPlaceholder || 'e.g. no mirror, no extra people, no artifacts…')}"></textarea>
        </div>
        ${checks.length ? `
          <div class="field full">
            <label>Realism and output safeguards</label>
            <div class="checks" id="finishChecks">
              ${checks.map(c => `<label class="check"><input type="checkbox" data-check="${escapeHtml(c.id)}" ${checkState[c.id] ? 'checked' : ''}><span>${escapeHtml(c.label)}${c.detail ? `<small>${escapeHtml(c.detail)}</small>` : ''}</span></label>`).join('')}
            </div>
          </div>` : ''}
        ${outOpts.length ? `
          <div class="field">
            <div class="label-row"><label for="numImages">Output format</label></div>
            <div class="select-wrap"><select id="numImages">${outOpts.map(o => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join('')}</select></div>
          </div>` : ''}
        ${!fc.hideDetailLevel ? `
          <div class="field">
            <div class="label-row"><label for="detailLevel">Prompt detail</label></div>
            <div class="select-wrap"><select id="detailLevel">${detOpts.map(o => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join('')}</select></div>
          </div>` : ''}
        <div class="premade-scene-wrap full" id="finishPremadeSceneWrap"></div>
        <div class="collage-director-wrap full" id="finishCollageDirectorWrap"></div>
      `;

      host.appendChild(wrap);
      const sceneHost = el('finishPremadeSceneWrap');
      const studioKey = document.body?.dataset?.studio || cfg.studioId || '';
      const syncFinishModePanels = () => {
        if (!sceneHost) return;
        const hasFormats = outOpts.length > 0;
        sceneHost.style.display = (!hasFormats || outputType === 'premade_scene') ? '' : 'none';
        const colHost = el('finishCollageDirectorWrap');
        if (colHost && outputType === 'premade_scene') colHost.style.display = 'none';
      };
      if (sceneHost && root.AfterglowScenes && typeof root.AfterglowScenes.renderSceneCard === 'function' && studioKey) {
        root.AfterglowScenes.renderSceneCard(sceneHost, studioKey, () => buildPrompt());
      }
      syncFinishModePanels();
      const cd = el('customDirInput');
      const en = el('extraNegInput');
      if (cd) {
        cd.value = customDirection;
        cd.addEventListener('input', e => {
          customDirection = e.target.value;
          try {
            buildPrompt._skipSave = true;
            buildPrompt();
          } finally {
            buildPrompt._skipSave = false;
          }
          scheduleSave();
        });
      }
      if (en) {
        en.value = extraNegative;
        en.addEventListener('input', e => {
          extraNegative = e.target.value;
          try {
            buildPrompt._skipSave = true;
            buildPrompt();
          } finally {
            buildPrompt._skipSave = false;
          }
          scheduleSave();
        });
      }
      wrap.querySelectorAll('#finishChecks input[data-check]').forEach(chk => {
        chk.addEventListener('change', () => {
          pushUndoSnapshot();
          checkState[chk.dataset.check] = chk.checked;
          if (typeof cfg.onCheckChange === 'function') cfg.onCheckChange(chk.dataset.check, chk.checked, ctx);
          buildPrompt();
        });
      });
      const ni = el('numImages');
      if (ni) {
        const hasOpt = Array.from(ni.options).some(opt => opt.value === outputType);
        ni.value = hasOpt ? outputType : (ni.options[0]?.value || outputType);
        if (!hasOpt && ni.options[0]) outputType = ni.options[0].value;
        ni.addEventListener('change', e => {
          pushUndoSnapshot();
          outputType = e.target.value;
          if (typeof cfg.onOutputTypeChange === 'function') cfg.onOutputTypeChange(outputType, ctx);
          renderFields();
          buildPrompt();
        });
      }
      const dl = el('detailLevel');
      if (dl) {
        const hasOpt = Array.from(dl.options).some(opt => opt.value === detailLevel);
        dl.value = hasOpt ? detailLevel : (dl.options[0]?.value || detailLevel);
        if (!hasOpt && dl.options[0]) detailLevel = dl.options[0].value;
        dl.addEventListener('change', e => { pushUndoSnapshot(); detailLevel = e.target.value; buildPrompt(); });
      }
    }

    function renderFields() {
      const host = el('fields');
      const fineArea = el('fineTuneArea');
      const specArea = el('specialContent');
      const beforeSlot = el('beforeFieldsSlot');
      if (!host) return;
      const wasFineTuneOpen = !!el('fineTuneDrawer')?.open;
      host.innerHTML = '';
      if (fineArea) fineArea.innerHTML = '';
      if (specArea) specArea.innerHTML = '';
      if (beforeSlot) beforeSlot.innerHTML = '';

      const sec = getSections().find(s => s.id === activeSection);
      if (!sec) return;

      // RefPicker card mount
      const isRefSec = Array.isArray(cfg.refSectionId) ? cfg.refSectionId.includes(activeSection) : (cfg.refSectionId === activeSection);
      if (isRefSec && root.AfterglowRefPicker?.createRefPickerCard) {
        host.appendChild(root.AfterglowRefPicker.createRefPickerCard(() => {
          if (root.AfterglowRefPicker.getFaceMode() === 'ai_generated' && 'identity' in checkState) {
            checkState.identity = false;
          }
          renderFields();
          buildPrompt();
        }));
      }

      if (cfg.wardrobeSeparates && activeSection === cfg.wardrobeSeparates.sectionId) {
        host.appendChild(createSeparatesCard(cfg.wardrobeSeparates));
      }

      if (typeof cfg.renderBeforeFields === 'function' && beforeSlot) {
        cfg.renderBeforeFields(activeSection, beforeSlot, ctx);
      }

      const secFields = getSectionFields(sec);
      const fineSet = new Set(sec.fineTuneFields || []);
      const primary = [];
      const secondary = [];

      secFields.forEach(([id, f]) => {
        if ((fineSet.has(id) || f.fineTune) && activeSection !== 'finish') secondary.push([id, f]);
        else primary.push([id, f]);
      });

      const moistMatch = typeof cfg.moistureSectionId === 'function'
        ? cfg.moistureSectionId(activeSection, ctx)
        : (cfg.moistureSectionId === activeSection);
      let moistureMounted = false;

      let lastGrp = '';
      primary.forEach(([id, f]) => {
        const grp = f.group || f._grp || '';
        if (grp && grp !== lastGrp) {
          lastGrp = grp;
          const h = document.createElement('h3');
          h.className = 'grp';
          h.textContent = grp;
          host.appendChild(h);
        }
        host.appendChild(createFieldElement(id, f));
        if (moistMatch && !moistureMounted && (id === cfg.moistureAfterFieldId || /hair/i.test(id))) {
          host.appendChild(createMoistureCard());
          moistureMounted = true;
        }
        if (typeof cfg.renderAfterField === 'function') {
          cfg.renderAfterField(id, host, ctx);
        }
      });

      if (moistMatch && !moistureMounted) {
        host.appendChild(createMoistureCard());
      }

      if (secondary.length && fineArea) {
        const det = document.createElement('details');
        det.className = 'fine-tune-drawer';
        det.id = 'fineTuneDrawer';
        if (wasFineTuneOpen) det.open = true;
        det.innerHTML = `
          <summary class="fine-tune-summary">
            <div class="fine-tune-title">
              <span class="fine-tune-icon">✦</span>
              <strong>Fine-tune &amp; micro-controls (${secondary.length} options)</strong>
              <span id="fineTuneActiveCount" aria-live="polite"></span>
            </div>
            <span class="fine-tune-chevron">⌄</span>
          </summary>
          <div class="field-grid fine-tune-grid"></div>
        `;
        const grid = det.querySelector('.fine-tune-grid');
        let secLastGrp = '';
        secondary.forEach(([id, f]) => {
          const grp = f.group || f._grp || '';
          if (grp && grp !== secLastGrp) {
            secLastGrp = grp;
            const h = document.createElement('h3');
            h.className = 'grp';
            h.textContent = grp;
            grid.appendChild(h);
          }
          grid.appendChild(createFieldElement(id, f));
        });
        fineArea.appendChild(det);
        updateFineTuneBadge();
      }

      if (specArea) {
        const isFinishSec = (activeSection === (cfg.finishConfig?.sectionId || 'finish'));
        if (isFinishSec && !cfg.customFinishOnly) {
          renderDefaultFinish(specArea);
        }
        if (typeof cfg.renderSpecialSection === 'function') {
          cfg.renderSpecialSection(activeSection, specArea, ctx);
        }
        if (isFinishSec) {
          specArea.appendChild(createHideFaceCard());
          syncHideFaceUi();
        }
      }
      if (root.AfterglowTools && typeof root.AfterglowTools.syncIgnoredOptionIndicators === 'function') {
        root.AfterglowTools.syncIgnoredOptionIndicators();
      }
    }

    // --- Presets ---
    function renderPresets() {
      const host = el('presets');
      if (!host) return;
      const starters = ctx.getStarterPresets();
      const all = [...customPresets.map(p => ({ ...p, isCustom: true })), ...starters];
      host.innerHTML = all.map(p => `
        <div class="preset-item" style="display:flex;align-items:stretch;gap:4px;">
          <button type="button" class="preset ${p.isCustom ? 'custom-preset' : ''} ${p.id === activePreset ? 'active' : ''}" data-preset="${escapeHtml(p.id)}" aria-pressed="${p.id === activePreset}" style="flex:1;">
            <div style="display:flex;align-items:center;gap:6px;width:100%;">
              <span class="preset-icon">${escapeHtml(p.icon || '✦')}</span>
              <strong>${escapeHtml(p.title)}</strong>
            </div>
            <small>${escapeHtml(p.sub || p.desc || '')}</small>
          </button>
          ${p.isCustom ? `<button type="button" class="preset-del" data-del="${escapeHtml(p.id)}" title="Delete preset" aria-label="Delete preset ${escapeHtml(p.title)}">✕</button>` : ''}
        </div>
      `).join('');

      host.querySelectorAll('.preset-del').forEach(del => {
        del.addEventListener('click', (e) => {
          e.stopPropagation();
          customPresets = customPresets.filter(x => x.id !== del.dataset.del);
          save();
          renderPresets();
        });
      });

      host.querySelectorAll('.preset').forEach(btn => {
        btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
      });
    }

    function applyPreset(id, presetObj, onSavePreset) {
      const starters = ctx.getStarterPresets();
      const p = presetObj || starters.find(x => x.id === id) || customPresets.find(x => x.id === id);
      if (!p) return;
      pushUndoSnapshot();
      recordHistory();
      const prevValues = Object.assign({ _moisture: hairMoisture, _wardrobeMode: wardrobeMode }, values);

      if (typeof cfg.onApplyPreset === 'function') {
        cfg.onApplyPreset(p, ctx);
      } else {
        const src = p.set || p.values || p.edits || {};
        Object.entries(src).forEach(([k, v]) => {
          if (lockedFields.has(k) || !fields[k]) return;
          const opt = (typeof v === 'object' && v !== null && fields[k].opts?.includes(v)) ? v : findOptFuzzy(k, typeof v === 'object' ? v?.label : v);
          if (opt) values[k] = opt;
        });
        if (p.ratio && fields.aspect?.opts && !lockedFields.has('aspect')) {
          const aspectOpt = findOptFuzzy('aspect', p.ratio);
          if (aspectOpt) values.aspect = aspectOpt;
        }
        if (p.hairMoisture) hairMoisture = p.hairMoisture;
        if (p.wardrobeMode) wardrobeMode = p.wardrobeMode;
      }

      activePreset = presetObj ? '' : id;
      renderPresets();
      syncRoleBar();
      renderFields();
      buildPrompt();

      const diffResult = summarizePresetChanges(p, prevValues, fields, ctx);
      showAppliedPresetBanner(p.title, diffResult, onSavePreset || null);
      if (diffResult.changes.length) {
        const sum = diffResult.changes.slice(0, 3).join(' · ') + (diffResult.changes.length > 3 ? ` (+${diffResult.changes.length - 3} more)` : '');
        toast(`✓ Applied “${p.title}”! Updated: ${sum}`);
      } else {
        toast(`Applied “${p.title}”. All settings match current studio configuration.`);
      }
    }

    function saveCustomPreset(optionalName) {
      const name = (typeof optionalName === 'string' && optionalName.trim())
        ? optionalName.trim()
        : root.prompt('Enter a name for this custom preset:', `Custom ${cfg.studioLabel || 'Look'} ${customPresets.length + 1}`);
      if (!name || !name.trim()) return null;
      const setCopy = {};
      Object.entries(values).forEach(([k, v]) => { if (v) setCopy[k] = v; });
      const newP = {
        id: 'user_' + Date.now(),
        title: name.trim(),
        sub: cfg.getPresetSub ? cfg.getPresetSub(ctx) : Object.values(values).slice(0, 2).map(x => x?.label).filter(Boolean).join(' · '),
        icon: '⭐',
        isCustom: true,
        wardrobeMode,
        hairMoisture,
        set: setCopy,
        ...(typeof cfg.serializePresetExtra === 'function' ? cfg.serializePresetExtra(ctx) : {})
      };
      customPresets.unshift(newP);
      save();
      renderPresets();
      toast(`Saved “${newP.title}” to presets.`);
      return newP;
    }

    function exportPresets(optName) {
      const defaultTitle = cfg.getExportDefaultTitle ? cfg.getExportDefaultTitle(ctx) : `${cfg.studioLabel || cfg.id} Look`;
      const naming = promptExportName(defaultTitle, cfg.exportSlug || cfg.id, optName);
      if (!naming) return null;
      const serSet = (src) => Object.fromEntries(Object.entries(src || {}).map(([k, v]) => [k, v?.label || (typeof v === 'string' ? v : '')]));
      const activeLook = {
        id: 'active_' + cfg.id + '_' + Date.now(),
        title: naming.title,
        sub: 'Snapshot of current studio configuration',
        icon: '✦',
        isCustom: true,
        wardrobeMode,
        hairMoisture,
        set: serSet(values),
        ...(typeof cfg.serializePresetExtra === 'function' ? cfg.serializePresetExtra(ctx) : {})
      };
      const payload = {
        version: 2,
        generator: 'Afterglow Prompt Studio',
        studio: cfg.id,
        title: naming.title,
        exportedAt: new Date().toISOString(),
        activeLook,
        customPresets: customPresets.map(p => ({ ...p, set: serSet(p.set || p.values) })),
        starterPresets: ctx.getStarterPresets().map(p => ({ ...p, set: serSet(p.set || p.values) }))
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      const a = document.createElement('a');
      const url = URL.createObjectURL(blob);
      a.href = url;
      a.download = naming.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast(`✓ Exported “${naming.title}” as .json.`);
      return { version: 2, title: naming.title, filename: naming.filename, activeLook, starterPresets: payload.starterPresets, payload };
    }

    function importPresetsFromData(parsed) {
      if (!parsed || typeof parsed !== 'object') throw new Error('Invalid preset JSON format');
      let rawList = [];
      if (Array.isArray(parsed.customPresets)) rawList = parsed.customPresets;
      else if (Array.isArray(parsed.presets)) rawList = parsed.presets;
      else if (Array.isArray(parsed) && parsed.length > 1) rawList = parsed;

      const realCustom = rawList.filter(p => p && !(p.sub && String(p.sub).includes('Snapshot of current')) && !(p.id && String(p.id).startsWith('active_')));
      const hydrateSet = (rawSet) => {
        const out = {};
        Object.entries(rawSet || {}).forEach(([k, valItem]) => {
          const lbl = typeof valItem === 'object' && valItem !== null ? (valItem.label || valItem.text || '') : valItem;
          const m = findOptFuzzy(k, lbl);
          if (m) out[k] = m;
        });
        return out;
      };

      let added = 0;
      realCustom.forEach(raw => {
        const title = raw.title || raw.name || ('Imported Look ' + (added + 1));
        const setObj = hydrateSet(raw.set || raw.values || raw.v || raw.edits);
        const hasExtra = !!(raw.frames || raw.locks);
        if (!Object.keys(setObj).length && !hasExtra) return;
        if (raw.id && customPresets.some(p => p.id === raw.id)) return;
        let finalTitle = String(title).slice(0, 80);
        if (customPresets.some(p => p.title === finalTitle)) finalTitle += ` (${added + 1})`;
        const np = sanitizePresetFields(
          raw,
          'user_' + Date.now() + '_' + added,
          finalTitle,
          'Imported look',
          setObj
        );
        np.title = finalTitle;
        customPresets.unshift(np);
        added++;
      });
      if (realCustom.length) {
        save();
        renderPresets();
        if (!parsed.activeLook) return added;
      }

      let lookSource = null;
      let isStandalone = false;
      if (parsed.activeLook) { lookSource = parsed.activeLook; isStandalone = true; }
      else if (Array.isArray(parsed.starterPresets) && parsed.starterPresets.length === 1) { lookSource = parsed.starterPresets[0]; isStandalone = true; }
      else if (parsed.set || parsed.values || parsed.v || parsed.edits || parsed.frames || parsed.locks) { lookSource = parsed; isStandalone = true; }
      else if (Array.isArray(parsed) && parsed.length === 1) { lookSource = parsed[0]; isStandalone = true; }

      if (!lookSource) {
        if (added > 0) return added;
        throw new Error('No valid look found in preset JSON');
      }

      const lookToApply = sanitizePresetFields(
        lookSource,
        'imported_' + Date.now(),
        parsed.title || 'Imported Look',
        'Imported look',
        hydrateSet(lookSource.set || lookSource.values || lookSource.v || lookSource.edits)
      );

      const onSave = isStandalone ? () => {
        const chosen = root.prompt('Save this imported look as a preset:', lookToApply.title);
        if (!chosen || !chosen.trim()) return false;
        customPresets.unshift(sanitizePresetFields({ ...lookToApply, title: chosen.trim() }, 'user_' + Date.now(), chosen.trim(), lookToApply.sub, lookToApply.set));
        save();
        renderPresets();
        toast(`Saved “${chosen.trim()}” to presets.`);
        return true;
      } : null;

      applyPreset(lookToApply.id, lookToApply, onSave);
      return realCustom.length > 0 ? added : 1;
    }

    // --- History ---
    function updateHistoryBadge() {
      const b = el('historyBadge');
      if (b) b.textContent = String(promptHistory.length);
    }

    function loadHistory() {
      try {
        const raw = JSON.parse(localStorage.getItem(cfg.historyKey) || '[]');
        promptHistory = Array.isArray(raw)
          ? raw.filter(item => item && typeof item === 'object' && !Array.isArray(item) && typeof item.text === 'string')
          : [];
      } catch (e) { promptHistory = []; }
      updateHistoryBadge();
    }

    function recordHistory() {
      const txt = (root.AfterglowTools?.getRawPrompt?.() || el('prompt')?.value || '').trim();
      if (!txt) return;
      if (promptHistory.length && promptHistory[0].text === txt) return;
      const entry = {
        id: Date.now(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        title: cfg.getHistoryTitle ? cfg.getHistoryTitle(ctx) : (Object.values(values).slice(0, 2).map(x => x?.label).filter(Boolean).join(' · ') || 'Look'),
        sub: cfg.getHistorySub ? cfg.getHistorySub(ctx) : (values.aspect?.label || ''),
        words: txt.split(/\s+/).length,
        text: txt,
        state: buildSavePayload(false)
      };
      promptHistory.unshift(entry);
      if (promptHistory.length > 20) promptHistory.pop();
      try { localStorage.setItem(cfg.historyKey, JSON.stringify(promptHistory)); }
      catch (e) {
        console.warn('[AfterglowEngine] History save failed (storage quota?):', e);
        toast('Could not save history (browser storage may be full).');
      }
      updateHistoryBadge();
    }

    function renderHistoryList() {
      const l = el('historyList');
      if (!l) return;
      if (!promptHistory.length) {
        l.innerHTML = '<div class="history-empty"><p>No saved history yet.</p><small>Prompts you copy or apply are automatically preserved here.</small></div>';
        return;
      }
      l.innerHTML = promptHistory.map((item, idx) => `
        <div class="history-item">
          <div class="history-item-top">
            <strong class="history-item-title">${escapeHtml(item.title)}</strong>
            <span class="history-item-time">${escapeHtml(item.time)}</span>
          </div>
          <div class="history-item-sub">${escapeHtml(item.sub)} · ${Number(item.words) || 0} words</div>
          <div class="history-item-actions">
            <button class="btn btn-secondary btn-small restore-hist" data-idx="${idx}" type="button">Restore ↺</button>
            <button class="btn btn-secondary btn-small diff-hist" data-idx="${idx}" type="button">⇄ Compare</button>
            <button class="btn btn-primary btn-small copy-hist" data-idx="${idx}" type="button">Copy ▣</button>
            <button class="btn-quiet btn-small del-hist" data-idx="${idx}" type="button" title="Delete" aria-label="Delete history entry">✕</button>
          </div>
          <div class="history-diff-box hidden" id="histDiff${idx}" style="margin-top:8px;padding:8px;border-radius:6px;background:var(--surface);border:1px solid var(--border);font:11px/1.45 ui-monospace,monospace;max-height:180px;overflow:auto;"></div>
        </div>
      `).join('');

      l.querySelectorAll('.restore-hist').forEach(b => b.addEventListener('click', () => {
        const item = promptHistory[Number(b.dataset.idx)];
        if (item?.state) {
          applyStatePayload(item.state);
          renderTabs();
          syncRoleBar();
          goSection(activeSection, false);
          buildPrompt();
          closeHistory();
          toast('Restored look from history!');
        }
      }));
      l.querySelectorAll('.diff-hist').forEach(b => b.addEventListener('click', () => {
        const box = el('histDiff' + b.dataset.idx);
        const item = promptHistory[Number(b.dataset.idx)];
        if (!item) return;
        const curText = root.AfterglowTools?.getRawPrompt?.() || el('prompt')?.value || '';
        if (root.AfterglowTools?.openDiffModal) {
          root.AfterglowTools.openDiffModal(item.text || '', curText, `History (${item.time})`, 'Current Prompt');
          return;
        }
        if (!box) return;
        if (!box.classList.contains('hidden')) { box.classList.add('hidden'); return; }
        const oldLines = new Set((item.text || '').split('\n').map(x => x.trim()).filter(Boolean));
        const curLines = new Set(curText.split('\n').map(x => x.trim()).filter(Boolean));
        const diffs = [];
        oldLines.forEach(line => { if (!curLines.has(line)) diffs.push(`<div class="hist-diff-del">- ${escapeHtml(line)}</div>`); });
        curLines.forEach(line => { if (!oldLines.has(line)) diffs.push(`<div class="hist-diff-add">+ ${escapeHtml(line)}</div>`); });
        box.innerHTML = diffs.length ? diffs.join('') : '<div style="color:var(--muted);">No differences from current prompt.</div>';
        box.classList.remove('hidden');
      }));
      l.querySelectorAll('.copy-hist').forEach(b => b.addEventListener('click', () => {
        const item = promptHistory[Number(b.dataset.idx)];
        if (item) copy(item.text, { skipHistory: true });
      }));
      l.querySelectorAll('.del-hist').forEach(b => b.addEventListener('click', () => {
        promptHistory.splice(Number(b.dataset.idx), 1);
        try { localStorage.setItem(cfg.historyKey, JSON.stringify(promptHistory)); } catch (e) {}
        updateHistoryBadge();
        renderHistoryList();
      }));
    }

    let _releaseHistoryFocus = null;
    function openHistory() {
      renderHistoryList();
      const modal = el('historyModal');
      modal?.classList.add('active');
      el('historyBackdrop')?.classList.add('active');
      if (modal && root.AfterglowUtils?.trapFocus) {
        if (_releaseHistoryFocus) _releaseHistoryFocus();
        _releaseHistoryFocus = root.AfterglowUtils.trapFocus(modal, closeHistory);
      }
    }
    function closeHistory() {
      el('historyModal')?.classList.remove('active');
      el('historyBackdrop')?.classList.remove('active');
      if (_releaseHistoryFocus) {
        const fn = _releaseHistoryFocus;
        _releaseHistoryFocus = null;
        fn();
      }
    }
    function clearHistory() {
      promptHistory = [];
      try { localStorage.removeItem(cfg.historyKey); } catch (e) {}
      updateHistoryBadge();
      renderHistoryList();
      toast('Prompt history cleared.');
    }

    // --- Clipboard, Download, Share ---
    function copy(text, opts) {
      if (!opts?.skipHistory) recordHistory();
      root.AfterglowUtils.copyText(text, opts?.msg || 'Copied to clipboard.');
    }

    function download() {
      const txt = el('prompt')?.value || '';
      if (!txt) return;
      const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      const url = URL.createObjectURL(blob);
      a.href = url;
      a.download = cfg.downloadFilename || `afterglow-${cfg.id}-prompt.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Prompt saved as a text file.');
    }

    function generateShareUrl() {
      try {
        const str = JSON.stringify(buildSavePayload(false));
        const b64 = btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode('0x' + p1)));
        const url = root.location.href.split('#')[0] + '#look=' + encodeURIComponent(b64);
        copy(url, { skipHistory: true, msg: '🔗 Shareable look link copied to clipboard!' });
      } catch (e) {
        toast('Could not generate share link.');
      }
    }

    function loadFromHash() {
      if (!root.location.hash.startsWith('#look=')) return;
      try {
        const raw = decodeURIComponent(root.location.hash.slice(6));
        const str = decodeURIComponent(Array.prototype.map.call(atob(raw), c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
        applyStatePayload(JSON.parse(str));
        toast('Shared look loaded from URL!');
      } catch (e) {
        console.warn('[AfterglowEngine] Invalid #look= URL payload:', e);
        toast('Could not load shared look link (invalid or corrupted URL).');
      }
    }

    // --- Persistence ---
    function buildSavePayload(includeCustomPresets = true) {
      const vMap = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v?.label || '']));
      const base = {
        v: vMap,
        c: { ...checkState },
        d: customDirection,
        n: extraNegative,
        rn: roleNote,
        hm: hairMoisture,
        pmode: postureMode,
        hf: hideFaceModel,
        hfs: hideFaceStrategy,
        wm: wardrobeMode,
        o: outputType,
        dl: detailLevel,
        lb: lookbookMode,
        lf: lookbookFormat,
        ap: activePreset,
        as: activeShot,
        sec: activeSection,
        k: [...lockedFields]
      };
      if (includeCustomPresets) {
        base.u = customPresets.map(p => ({
          ...p,
          set: Object.fromEntries(Object.entries(p.set || p.values || {}).map(([k, v]) => [k, v?.label || v || '']))
        }));
      }
      if (typeof cfg.serializeState === 'function') {
        Object.assign(base, cfg.serializeState(ctx, base) || {});
      }
      return base;
    }

    function applyStatePayload(o) {
      if (!o || typeof o !== 'object') return;
      if (o.v && typeof o.v === 'object' && !Array.isArray(o.v)) {
        Object.entries(o.v).forEach(([k, lbl]) => {
          if (!fields[k]) return;
          const m = fields[k].opts?.find(x => x.label === lbl) || findOptFuzzy(k, lbl, true);
          if (m) values[k] = m;
        });
      }
      if (o.c && typeof o.c === 'object' && !Array.isArray(o.c)) {
        Object.entries(o.c).forEach(([k, v]) => {
          if (Object.prototype.hasOwnProperty.call(checkState, k)) checkState[k] = !!v;
        });
      }
      if (typeof o.d === 'string') customDirection = o.d;
      if (typeof o.n === 'string') extraNegative = o.n;
      if (typeof o.rn === 'string') roleNote = o.rn;
      if (typeof o.hm === 'string') hairMoisture = o.hm;
      if (o.pmode === 'auto' || o.pmode === 'sitting' || o.pmode === 'standing') postureMode = o.pmode;
      if (typeof o.hf === 'boolean') hideFaceModel = o.hf;
      if (typeof o.hfs === 'string' && o.hfs) hideFaceStrategy = o.hfs;
      if (o.wm === 'ensemble' || o.wm === 'separates') wardrobeMode = o.wm;
      if (typeof o.o === 'string') outputType = o.o;
      if (typeof o.dl === 'string') detailLevel = o.dl;
      if (o.lb !== undefined) lookbookMode = !!o.lb;
      if (typeof o.lf === 'string') lookbookFormat = o.lf;
      if (typeof o.ap === 'string') activePreset = o.ap;
      if (typeof o.as === 'string') activeShot = o.as;
      if (o.sec && getSections().some(s => s.id === o.sec)) activeSection = o.sec;
      if (Array.isArray(o.k)) {
        lockedFields.clear();
        o.k.filter(k => typeof k === 'string' && fields[k]).forEach(k => lockedFields.add(k));
      }
      if (Array.isArray(o.u)) {
        customPresets = o.u.filter(p => p && typeof p === 'object' && !Array.isArray(p)).map((p, idx) => {
          const rec = {};
          Object.entries(p.set || {}).forEach(([k, lbl]) => {
            const m = findOptFuzzy(k, lbl, true);
            if (m) rec[k] = m;
          });
          return sanitizePresetFields(p, 'user_' + Date.now() + '_' + idx, 'Custom Look', '', rec);
        });
      }
      if (typeof cfg.deserializeState === 'function') cfg.deserializeState(o, ctx);
    }

    function save() {
      clearTimeout(saveTimer);
      saveTimer = null;
      try { localStorage.setItem(cfg.storageKey, JSON.stringify(buildSavePayload(true))); }
      catch (e) {
        console.warn('[AfterglowEngine] State save failed (storage quota?):', e);
        toast('Could not save settings (browser storage may be full).');
      }
    }

    function load() {
      try {
        const raw = localStorage.getItem(cfg.storageKey);
        if (raw) applyStatePayload(JSON.parse(raw));
      } catch (e) {}
    }

    const HIDDEN_FACE_RE = /shield\w*.*face|conceal\w*.*face|face\s+(?:is\s+)?(?:naturally\s+)?(?:hidden|concealed|shielded|obscured|turned away|not visible)|face.*hidden|hid\w*.*face|touching temple|zero\s+(?:direct\s+)?(?:frontal\s+)?face\s+view|zero facial exposure|looking away into shop|turned\s+(?:sideways\s+)?(?:facing\s+)?away\s+from\s+(?:the\s+)?(?:camera|lens)|face turned away/i;
    const MONO_FIELD_RE = /(?:quality|film|grade|stylelook)$/i;
    const MONO_OPT_RE = /black[- ]and[- ]white|b&w|monochrome|grayscale|greyscale|silver[- ]gelatin|tri-?x|ilford|double-x/i;

    function isMonoOpt(id, opt) {
      if (!opt || !MONO_FIELD_RE.test(id)) return false;
      return opt.cat === 'mono' || MONO_OPT_RE.test((opt.label || '') + ' ' + (opt.text || ''));
    }

    function getActivePrivacyReasons() {
      const reasons = [];
      if (hideFaceModel) {
        reasons.push({
          id: '__hideFaceModel__',
          text: `Hide face of model: ${hideFaceInfo?.strategy?.shortLabel || 'Smart Auto'}`
        });
      }
      Object.entries(fields).forEach(([id, f]) => {
        if (!f || !Array.isArray(f.opts) || !values[id]) return;
        const opt = values[id];
        const lbl = String(opt.label || '');
        const txt = String(opt.text || '');
        if (/ObfuscMode$/i.test(id)) {
          if (txt && txt !== 'none' && txt !== 'hair_veil') {
            reasons.push({ id, text: `Privacy: ${lbl.replace(/^[^\w]+/, '').trim()}` });
          }
        } else if (/(?:FaceCoverage|FaceHairCoverage|HairFaceCoverage|sbVeil)$/i.test(id)) {
          if (/^(?:40|50|65|80|95)[–%-]/i.test(lbl.trim())) {
            reasons.push({ id, text: `Hair veil: ${lbl.split('—')[0].trim()}` });
          }
        } else if (isFieldVisible(id) && (/concealed/i.test(opt.cat || '') || (/pose|posture|stage|cam/i.test(id) && HIDDEN_FACE_RE.test(lbl + ' ' + txt)))) {
          reasons.push({ id, text: `Pose hides face: ${lbl.replace(/^[^·]+·\s*/, '').trim()}` });
        }
      });
      return reasons;
    }

    function syncPrivacyWarningBanner() {
      const promptEl = el('prompt');
      if (!promptEl || !promptEl.parentNode) return;
      const reasons = getActivePrivacyReasons();
      let banner = el('agPrivacyBanner');
      if (!reasons.length) {
        if (banner) banner.remove();
        return;
      }
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'agPrivacyBanner';
        banner.className = 'ag-privacy-banner';
        banner.setAttribute('role', 'status');
        promptEl.parentNode.insertBefore(banner, promptEl);
      }
      const cleanReasons = reasons.map(r => String(r.text || '').trim()).filter(Boolean);
      banner.innerHTML = `
        <div class="ag-privacy-banner-text">
          <strong>🙈 Face is hidden by active setting${cleanReasons.length > 1 ? 's' : ''}:</strong>
          <span>${cleanReasons.map(t => escapeHtml(t)).join(' · ')}</span>
        </div>
        <button type="button" class="btn btn-small btn-secondary ag-privacy-clear-btn" id="agClearPrivacyBtn">Show Face</button>
      `;
      banner.querySelector('#agClearPrivacyBtn')?.addEventListener('click', () => {
        pushUndoSnapshot();
        reasons.forEach(({ id }) => {
          if (id === '__hideFaceModel__') {
            hideFaceModel = false;
            hideFaceStrategy = 'auto';
            return;
          }
          const f = fields[id];
          if (!f || !Array.isArray(f.opts) || !f.opts.length) return;
          const safe = f.opts[f.def || 0];
          const isSafeDef = safe && !/concealed/i.test(safe.cat || '');
          values[id] = isSafeDef ? safe : (f.opts.find(o => !/concealed/i.test(o.cat || '')) || f.opts[0]);
        });
        syncHideFaceUi();
        renderFields();
        buildPrompt();
        toast('👁️ Face concealment cleared — full face visible.');
      });
    }

    function syncMonoWarningBanner() {
      const promptEl = el('prompt');
      if (!promptEl || !promptEl.parentNode) return;
      const monoHits = [];
      Object.entries(fields).forEach(([id, f]) => {
        if (!f || !Array.isArray(f.opts) || !values[id]) return;
        if (isMonoOpt(id, values[id])) {
          monoHits.push({ id, label: String(values[id].label || '').replace(/^[^·]*·\s*/, '').trim() });
        }
      });
      let banner = el('agMonoBanner');
      if (!monoHits.length) {
        if (banner) banner.remove();
        return;
      }
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'agMonoBanner';
        banner.className = 'ag-privacy-banner';
        banner.setAttribute('role', 'status');
        promptEl.parentNode.insertBefore(banner, promptEl);
      }
      banner.innerHTML = `
        <div class="ag-privacy-banner-text">
          <strong>🖤 Black &amp; White mode is ON:</strong>
          <span>${monoHits.map(m => escapeHtml(m.label)).join(' · ')}</span>
        </div>
        <button type="button" class="btn btn-small btn-secondary ag-privacy-clear-btn" id="agClearMonoBtn">Switch to Color</button>
      `;
      banner.querySelector('#agClearMonoBtn')?.addEventListener('click', () => {
        pushUndoSnapshot();
        monoHits.forEach(({ id }) => {
          const f = fields[id];
          if (!f || !Array.isArray(f.opts) || !f.opts.length) return;
          const safe = f.opts[f.def || 0];
          values[id] = (safe && !isMonoOpt(id, safe)) ? safe : (f.opts.find(o => !isMonoOpt(id, o)) || f.opts[0]);
        });
        renderFields();
        buildPrompt();
        toast('🎨 Switched back to natural color.');
      });
    }

    function resetAll() {
      pushUndoSnapshot();
      recordHistory();
      Object.entries(fields).forEach(([id, f]) => {
        if (!lockedFields.has(id) && Array.isArray(f.opts) && f.opts.length) {
          values[id] = f.opts[f.def || 0] || f.opts[0];
        }
      });
      if (Array.isArray(cfg.finishChecks)) cfg.finishChecks.forEach(c => { checkState[c.id] = !!c.checked; });
      customDirection = '';
      extraNegative = '';
      roleNote = '';
      hairMoisture = cfg.defaultMoisture || 'dry';
      postureMode = 'auto';
      hideFaceModel = false;
      hideFaceStrategy = 'auto';
      hideFaceInfo = null;
      wardrobeMode = cfg.defaultWardrobeMode || 'ensemble';
      outputType = cfg.defaultOutputType || 'single';
      detailLevel = cfg.defaultDetailLevel || 'full';
      lookbookMode = !!cfg.defaultLookbookMode;
      lookbookFormat = cfg.defaultLookbookFormat || 'campaign_4';
      activeShot = 'all';
      activePreset = '';
      if (typeof cfg.onReset === 'function') cfg.onReset(ctx);
      document.dispatchEvent(new CustomEvent('afterglow:studio-reset', { detail: { studioId: cfg.id } }));
      renderPresets();
      syncRoleBar();
      renderFields();
      buildPrompt();
      toast(lockedFields.size > 0 ? '↺ Reset choices to defaults (locked choices kept).' : '↺ Studio reset to defaults.');
    }

    // --- Event Wire-Up ---
    function closeMobileDrawer() {
      document.querySelector('.preview')?.classList.remove('drawer-open');
      el('drawerBackdrop')?.classList.remove('active');
      document.body.style.overflow = '';
      document.querySelector('.atelier-mobile-tab[data-mtab="build"]')?.click();
    }

    const shellEl = document.querySelector('.shell');
    if (!shellEl || !shellEl.dataset.agBound) {
      if (shellEl) shellEl.dataset.agBound = '1';
      el('closeDrawer')?.addEventListener('click', closeMobileDrawer);
      el('drawerBackdrop')?.addEventListener('click', closeMobileDrawer);
      el('sectionLockBtn')?.addEventListener('click', toggleSectionLock);
      el('copy')?.addEventListener('click', () => copy(el('prompt')?.value || ''));
      el('copyPositive')?.addEventListener('click', () => {
        copy(getExtractedPositive() || el('prompt')?.value || '', { skipHistory: true, msg: '✓ Copied positive prompt only (exclusions omitted).' });
      });
      el('copyNegative')?.addEventListener('click', () => {
        const neg = getExtractedNegative();
        if (!neg) { toast('No negative guidance found.'); return; }
        copy(neg, { skipHistory: true, msg: '✓ Copied exclusions only to clipboard.' });
      });
      el('download')?.addEventListener('click', download);
      el('shareLookBtn')?.addEventListener('click', generateShareUrl);
      el('selectPrompt')?.addEventListener('click', () => {
        const p = el('prompt');
        if (p) { p.focus(); p.select(); toast('Prompt selected. Press Ctrl+C to copy.'); }
      });
      el('prevStep')?.addEventListener('click', () => {
        const secs = getSections();
        const i = secs.findIndex(s => s.id === activeSection);
        if (i > 0) goSection(secs[i - 1].id);
      });
      el('nextStep')?.addEventListener('click', () => {
        const secs = getSections();
        if (!secs.length) return;
        const i = secs.findIndex(s => s.id === activeSection);
        goSection(secs[(i + 1) % secs.length].id);
      });
      document.querySelectorAll('#ratioChips .ratio-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          pushUndoSnapshot();
          const r = chip.dataset.ratio || '';
          if (fields.aspect?.opts && r) {
            let rx = ratioRegexMap.get(r);
            if (!rx) { rx = makeRatioRegex(r); ratioRegexMap.set(r, rx); }
            const m = fields.aspect.opts.find(o => o.text === r || rx.test(o.label || ''));
            if (m) values.aspect = m;
            const aspectCustom = document.querySelector('.custom-select[data-id="aspect"]');
            if (aspectCustom) updateCustom(aspectCustom, 'aspect');
          }
          if (typeof cfg.onRatioChange === 'function') cfg.onRatioChange(r, ctx);
          buildPrompt();
          toast(`Aspect ratio set to ${r}.`);
        });
      });
      document.querySelectorAll('#postureChips .posture-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          const m = btn.dataset.posture || 'auto';
          pushUndoSnapshot();
          postureMode = (m === 'standing' || m === 'sitting') ? m : 'auto';
          cfg.onPostureChange?.(postureMode, ctx);
          syncPostureChips();
          syncRoleBar();
          renderFields();
          buildPrompt();
          toast(postureMode === 'auto' ? 'Posture set to Auto.' : `Posture locked to ${postureMode === 'standing' ? 'Standing' : 'Sitting'}.`);
        });
      });
      el('hideFaceToolbarBtn')?.addEventListener('click', () => {
        pushUndoSnapshot();
        hideFaceModel = !hideFaceModel;
        buildPrompt();
        syncHideFaceUi();
        toast(hideFaceModel
          ? `🙈 Hide face of model ON (${hideFaceInfo?.strategy?.shortLabel || 'Smart Auto'})`
          : '👁️ Hide face of model OFF — normal visibility restored.');
      });
      el('openHistoryBtn')?.addEventListener('click', openHistory);
      el('closeHistoryBtn')?.addEventListener('click', closeHistory);
      el('clearHistoryBtn')?.addEventListener('click', clearHistory);
      el('historyBackdrop')?.addEventListener('click', closeHistory);

      el('saveCustomLook')?.addEventListener('click', () => saveCustomPreset());
      const shuffleBtn = el('shuffleLooks');
      if (shuffleBtn) {
        if (typeof cfg.onShufflePresets === 'function') {
          shuffleBtn.addEventListener('click', () => cfg.onShufflePresets(ctx));
        } else {
          shuffleBtn.style.display = 'none';
        }
      }
      el('exportPresetsBtn')?.addEventListener('click', () => exportPresets());
      if (el('importPresetsBtn') && el('importPresetsInput')) {
        el('importPresetsBtn').addEventListener('click', () => el('importPresetsInput').click());
        el('importPresetsInput').addEventListener('change', (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try { importPresetsFromData(JSON.parse(String(reader.result || '{}'))); }
            catch (err) { toast('Could not import presets: invalid .json file.'); }
            finally { e.target.value = ''; }
          };
          reader.readAsText(file);
        });
      }

      el('btnToggleRefPicker')?.addEventListener('click', () => {
        if (document.querySelector('.preview.drawer-open')) closeMobileDrawer();
        const targetSec = Array.isArray(cfg.refSectionId) ? cfg.refSectionId[0] : cfg.refSectionId;
        if (targetSec && activeSection !== targetSec) goSection(targetSec);
        const card = el('refPickerCard');
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          card.classList.add('pulse-highlight');
          setTimeout(() => card.classList.remove('pulse-highlight'), 1200);
        }
      });
      root.addEventListener('pagehide', () => {
        if (saveTimer) {
          clearTimeout(saveTimer);
          saveTimer = null;
          save();
        }
      });
    }

    if (!root.__agGlobalSelectKeysBound) {
      root.__agGlobalSelectKeysBound = true;
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.custom-select')) {
          document.querySelectorAll('.custom-select.open').forEach(c => {
            c.classList.remove('open');
            c.querySelector('.select-trigger')?.setAttribute('aria-expanded', 'false');
          });
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (root.AfterglowUtils.hasOpenModal('#historyModal')) return;
          document.querySelectorAll('.custom-select.open').forEach(c => {
            c.classList.remove('open');
            c.querySelector('.select-trigger')?.setAttribute('aria-expanded', 'false');
          });
          if (el('historyModal')?.classList.contains('active')) closeHistory();
        }
      });
    }

    // --- Boot Sequence ---
    load();
    loadHistory();
    loadFromHash();
    function isRoleSectionActive() {
      const sid = cfg.roleToggle?.sectionId;
      if (!sid) return true;
      return Array.isArray(sid) ? sid.includes(activeSection) : activeSection === sid;
    }

    function syncRoleBar() {
      if (!cfg.roleToggle) return;
      const cur = typeof cfg.roleToggle.getValue === 'function' ? cfg.roleToggle.getValue() : '';
      const roleBar = el('agRoleBar');
      const onRoleTab = isRoleSectionActive();
      if (roleBar) roleBar.classList.toggle('hidden', !onRoleTab);

      document.querySelectorAll('#agRoleBar .ag-role-btn').forEach(btn => {
        const isAct = btn.dataset.roleId === cur;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });

      const sub = cfg.roleToggle.subToggle;
      const subRow = el('agRoleSubRow');
      let subLabel = '';
      if (sub && subRow) {
        const show = typeof sub.isVisible === 'function' ? !!sub.isVisible(ctx) : true;
        subRow.classList.toggle('hidden', !show);
        const subVal = typeof sub.getValue === 'function' ? sub.getValue() : '';
        subRow.querySelectorAll('.ag-role-subbtn').forEach(btn => {
          const isAct = btn.dataset.subId === subVal;
          btn.classList.toggle('active', isAct);
          btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        const hintEl = el('agRoleSubHint');
        const activeOpt = (sub.options || []).find(o => o.id === subVal);
        const resolvedHint = (typeof sub.getHint === 'function')
          ? sub.getHint(subVal, ctx)
          : (typeof activeOpt?.hint === 'function' ? activeOpt.hint(ctx) : (activeOpt?.hint || ''));
        if (hintEl) hintEl.textContent = resolvedHint;
        if (show && activeOpt) subLabel = activeOpt.label;
      }

      const pill = el('agRoleContextPill');
      if (pill) {
        const showPill = !onRoleTab && !!cfg.roleToggle.sectionId;
        pill.classList.toggle('hidden', !showPill);
        if (showPill) {
          const activeRole = (cfg.roleToggle.options || []).find(o => o.id === cur);
          const lbl = activeRole ? activeRole.label : cur;
          pill.textContent = `${lbl}${subLabel ? ' · ' + subLabel : ''} ⇄`;
        }
      }

      const noteInput = el('agRoleNoteInput');
      const noteLabel = el('agRoleNoteLabel');
      const noteCfg = cfg.roleToggle.clientNote;
      if (noteInput && noteCfg) {
        if (noteInput.value !== roleNote) noteInput.value = roleNote;
        if (typeof noteCfg.label === 'function' && noteLabel) noteLabel.textContent = noteCfg.label(ctx);
        if (typeof noteCfg.placeholder === 'function') noteInput.placeholder = noteCfg.placeholder(ctx);
      }
    }

    if (cfg.roleToggle) {
      document.querySelectorAll('#agRoleBar .ag-role-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const rid = btn.dataset.roleId;
          pushUndoSnapshot();
          if (typeof cfg.roleToggle.onSelect === 'function') cfg.roleToggle.onSelect(rid, ctx);
          syncRoleBar();
          renderFields();
          buildPrompt();
        });
      });
      if (cfg.roleToggle.subToggle) {
        document.querySelectorAll('#agRoleBar .ag-role-subbtn').forEach(btn => {
          btn.addEventListener('click', () => {
            const sid = btn.dataset.subId;
            pushUndoSnapshot();
            if (typeof cfg.roleToggle.subToggle.onSelect === 'function') cfg.roleToggle.subToggle.onSelect(sid, ctx);
            syncRoleBar();
            renderFields();
            buildPrompt();
          });
        });
      }
      el('agRoleContextPill')?.addEventListener('click', () => {
        const sid = Array.isArray(cfg.roleToggle.sectionId) ? cfg.roleToggle.sectionId[0] : cfg.roleToggle.sectionId;
        if (sid) goSection(sid, true);
      });
      let roleNoteTimer = null;
      let roleNoteUndoPushed = false;
      el('agRoleNoteInput')?.addEventListener('input', (e) => {
        if (!roleNoteUndoPushed) {
          pushUndoSnapshot();
          roleNoteUndoPushed = true;
        }
        roleNote = e.target.value;
        clearTimeout(roleNoteTimer);
        roleNoteTimer = setTimeout(() => {
          roleNoteUndoPushed = false;
          try {
            buildPrompt._skipSave = true;
            buildPrompt();
          } finally {
            buildPrompt._skipSave = false;
          }
          scheduleSave();
        }, 120);
      });
    }

    renderTabs();
    renderPresets();
    goSection(activeSection, false);
    syncRoleBar();
    buildPrompt();

    if (root.AfterglowRefPicker) {
      let identityAutoClearedByAi = false;
      if (root.AfterglowRefPicker.getFaceMode() === 'ai_generated' && 'identity' in checkState) {
        if (checkState.identity) identityAutoClearedByAi = true;
        checkState.identity = false;
      }
      root.AfterglowRefPicker.addListener?.(st => {
        if (!('identity' in checkState)) return;
        if (st?.faceMode === 'ai_generated') {
          if (checkState.identity) identityAutoClearedByAi = true;
          checkState.identity = false;
        } else if (st?.faceMode === 'reference' && identityAutoClearedByAi) {
          checkState.identity = true;
          identityAutoClearedByAi = false;
        }
      });
    }

    const extra = typeof cfg.extraApi === 'function' ? cfg.extraApi(ctx) : (cfg.extraApi || {});
    const api = {
      id: cfg.id,
      getFields: () => fields,
      getValues: () => values,
      isFieldVisible,
      getVisibleOpts,
      setValues: (patch) => {
        if (!patch || typeof patch !== 'object') return;
        pushUndoSnapshot();
        Object.entries(patch).forEach(([k, v]) => {
          if (!fields[k]) return;
          values[k] = typeof v === 'string' ? findOptFuzzy(k, v) : v;
        });
        renderFields();
        buildPrompt();
      },
      getSections,
      getLockedFields: () => lockedFields,
      getFieldStatus: () => lastFieldStatus,
      getCheckState: () => checkState,
      getMoisture: () => hairMoisture,
      setMoisture: (m) => { pushUndoSnapshot(); hairMoisture = m; cfg.onMoistureChange?.(m, ctx); renderFields(); buildPrompt(); },
      getPostureMode: () => postureMode,
      setPostureMode: (m) => {
        pushUndoSnapshot();
        postureMode = (m === 'standing' || m === 'sitting') ? m : 'auto';
        cfg.onPostureChange?.(postureMode, ctx);
        syncPostureChips();
        syncRoleBar();
        renderFields();
        buildPrompt();
      },
      getHideFaceModel: () => hideFaceModel,
      setHideFaceModel: (on, strat) => {
        pushUndoSnapshot();
        hideFaceModel = !!on;
        if (typeof strat === 'string' && strat) hideFaceStrategy = strat;
        syncHideFaceUi();
        renderFields();
        buildPrompt();
      },
      getHideFaceStrategy: () => hideFaceStrategy,
      setHideFaceStrategy: (strat) => {
        pushUndoSnapshot();
        hideFaceStrategy = typeof strat === 'string' && strat ? strat : 'auto';
        syncHideFaceUi();
        buildPrompt();
      },
      getHideFaceInfo: () => hideFaceInfo,
      getWardrobeMode: () => wardrobeMode,
      setWardrobeMode: (m) => { pushUndoSnapshot(); wardrobeMode = m; cfg.wardrobeSeparates?.onChange?.(m, ctx); renderFields(); buildPrompt(); },
      getOutputType: () => outputType,
      setOutputType: (t) => { pushUndoSnapshot(); outputType = t; cfg.onOutputTypeChange?.(t, ctx); renderFields(); buildPrompt(); },
      getItemCategory,
      formatCat,
      goSection,
      renderTabs,
      syncRoleBar,
      renderFields,
      renderPresets,
      buildPrompt,
      applyPreset,
      saveCustomPreset,
      exportPresets,
      importPresetsFromData,
      summarizePresetChanges: (p, prev) => summarizePresetChanges(p, prev, fields, ctx),
      showAppliedPresetBanner: (t, d, cb) => showAppliedPresetBanner(t, d, cb),
      getCustomPresets: () => customPresets,
      getStarterPresets: ctx.getStarterPresets,
      getExtractedPositive,
      getExtractedNegative,
      resetAll,
      copyPrompt: () => copy(el('prompt')?.value || ''),
      undo,
      redo,
      canUndo: () => undoStack.length > 0,
      canRedo: () => redoStack.length > 0,
      pushUndoSnapshot,
      save,
      load,
      toast,
      ctx,
      ...extra
    };

    activeApi = api;
    registries[cfg.id] = api;
    if (cfg.globalName) root[cfg.globalName] = api;
    if (Array.isArray(cfg.globalAliases)) cfg.globalAliases.forEach(a => { root[a] = api; });
    if (typeof cfg.onInit === 'function') cfg.onInit(api, ctx);

    return api;
  }

  root.AfterglowEngine = {
    createStudio,
    getActive: () => activeApi,
    getStudio: (id) => registries[id] || null,
    getAll: () => ({ ...registries }),
    summarizePresetChanges,
    showAppliedPresetBanner,
    promptExportName
  };
})(window);
