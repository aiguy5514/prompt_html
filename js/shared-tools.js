/* ==========================================================================
   AFTERGLOW ATELIER POWER TOOLS (js/shared-tools.js)
   Cross-studio utilities mounted cleanly on every workbench:
   - Target-Model Output Adapters (Raw, Flux, Midjourney, SDXL, Veo / Kling)
   - Prompt Token Budget Meter & Reversible Compressor ("Tighten")
   - Controlled Batch / Variation Pack Generator (respects locked fields)
   - Side-by-Side Word-Level Prompt Diff Modal
   - Pinned Mini-Snippets Library (cross-studio localStorage)
   - Keyboard Shortcuts Overlay (?)
   - Mobile Quick-Action Dock (<= 900px)
   ========================================================================== */
(function (root) {
  'use strict';

  const ADAPTER_KEY_PREFIX = 'afterglow_adapter_v1_';
  const BUDGET_KEY = 'afterglow_budget_v1';
  const SNIPPETS_KEY = 'afterglow_snippets_v1';
  const SNIPPETS_ACTIVE_PREFIX = 'afterglow_snippets_active_v1_';
  const IDENTITY_KEY = 'afterglow_identity_v1';
  const IDENTITY_ON_PREFIX = 'afterglow_identity_on_v1_';
  const HAIR_CONT_KEY = 'afterglow_hair_continuity_v1';
  const FAV_OPTS_KEY = 'afterglow_fav_opts_v1';
  const LEGACY_FAV_OPTS_KEY = 'afterglow_dropdown_favs_v1';

  const registeredLayers = [];
  function registerLayer(id, fn) {
    if (typeof fn !== 'function') return;
    const idx = registeredLayers.findIndex(l => l.id === id);
    if (idx >= 0) registeredLayers[idx] = { id, fn };
    else registeredLayers.push({ id, fn });
  }

  // --- Global Model Identity Card ---
  function loadIdentity() {
    try {
      const obj = JSON.parse(localStorage.getItem(IDENTITY_KEY) || '{}');
      return obj && typeof obj === 'object' ? obj : {};
    } catch (e) { return {}; }
  }
  function saveIdentity(obj) {
    try { localStorage.setItem(IDENTITY_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function isIdentityEnabled() {
    try { return localStorage.getItem(IDENTITY_ON_PREFIX + pageKey()) === '1'; } catch (e) { return false; }
  }
  function setIdentityEnabled(on) {
    try { localStorage.setItem(IDENTITY_ON_PREFIX + pageKey(), on ? '1' : '0'); } catch (e) {}
  }
  function buildIdentityText() {
    const id = loadIdentity();
    const parts = [
      id.age ? `age ${id.age}` : '',
      id.skin ? `skin: ${id.skin}` : '',
      id.eyes ? `eyes: ${id.eyes}` : '',
      id.build ? `build: ${id.build}` : '',
      id.marks ? `signature details: ${id.marks}` : ''
    ].filter(Boolean);
    return parts.length ? `Model Identity Anchor (maintain consistency): ${parts.join(', ')}.` : '';
  }

  // --- Hair Continuity Sync ---
  function loadHairContinuity() {
    try {
      const obj = JSON.parse(localStorage.getItem(HAIR_CONT_KEY) || 'null');
      return obj && typeof obj === 'object' ? obj : null;
    } catch (e) { return null; }
  }
  function saveHairContinuity(data) {
    try { localStorage.setItem(HAIR_CONT_KEY, JSON.stringify({ ...data, ts: Date.now(), from: pageKey() })); } catch (e) {}
  }
  function findHairKeys(fields) {
    const fObj = fields || {};
    const catIds = new Set();
    Object.values(fObj).forEach(def => {
      if (def?.categoryField) catIds.add(def.categoryField);
    });
    const isCatField = (k) => {
      const def = fObj[k];
      const lbl = typeof def?.label === 'function' ? '' : String(def?.label || '');
      return def?.kind === 'cat' || catIds.has(k) || /category|family/i.test(k) || /category|family/i.test(lbl);
    };
    const keys = Object.keys(fObj).filter(k => !isCatField(k));
    const cutKey = keys.find(k => /^(?:haircut|hair|hairstyle|cut)$/i.test(k) || /hair.?cut|hair.?style/i.test(k));
    const colKey = keys.find(k => /hair.?col|hair.?tone|hair.?dye/i.test(k));
    return { cutKey, colKey };
  }
  function captureCurrentHair() {
    const api = getApi();
    const vals = api?.getValues?.() || {};
    const fields = api?.getFields?.() || {};
    const { cutKey, colKey } = findHairKeys(fields);
    const cut = cutKey ? vals[cutKey]?.label : '';
    const color = colKey ? vals[colKey]?.label : '';
    if (cut || color) saveHairContinuity({ cut: cut || '', color: color || '' });
  }
  function syncHairFromContinuity() {
    const saved = loadHairContinuity();
    const api = getApi();
    if (!saved || !api?.getFields) { toast('No saved hair state yet — pick a haircut in any studio first.'); return; }
    const fields = api.getFields();
    const patch = {};
    const { cutKey, colKey } = findHairKeys(fields);
    if (cutKey && saved.cut) patch[cutKey] = saved.cut;
    if (colKey && saved.color) patch[colKey] = saved.color;
    if (!Object.keys(patch).length) { toast('No matching hair controls in this studio.'); return; }
    api.pushUndoSnapshot?.();
    api.setValues(patch);
    toast(`Synced hair from ${saved.from}: ${[saved.cut, saved.color].filter(Boolean).join(' · ')}`);
  }

  // --- Favorite Options Starring (unified with Option Browser key) ---
  let favMigrated = false;
  function loadFavOpts() {
    try {
      const obj = JSON.parse(localStorage.getItem(FAV_OPTS_KEY) || '{}');
      const unified = obj && typeof obj === 'object' ? obj : {};
      if (!favMigrated) {
        favMigrated = true;
        const legacyRaw = localStorage.getItem(LEGACY_FAV_OPTS_KEY);
        if (legacyRaw) {
          try {
            const legacy = JSON.parse(legacyRaw);
            if (legacy && typeof legacy === 'object') {
              let changed = false;
              Object.entries(legacy).forEach(([fid, arr]) => {
                if (!Array.isArray(arr) || !arr.length) return;
                const cur = Array.isArray(unified[fid]) ? unified[fid] : [];
                arr.forEach(lbl => {
                  if (lbl && !cur.includes(lbl)) { cur.push(lbl); changed = true; }
                });
                unified[fid] = cur.slice(0, 30);
              });
              if (changed) saveFavOpts(unified);
            }
          } catch (_) {}
          try { localStorage.removeItem(LEGACY_FAV_OPTS_KEY); } catch (_) {}
        }
      }
      return unified;
    } catch (e) { return {}; }
  }
  function saveFavOpts(obj) {
    try { localStorage.setItem(FAV_OPTS_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function toggleFavOpt(fieldId, label) {
    const favs = loadFavOpts();
    const list = Array.isArray(favs[fieldId]) ? favs[fieldId] : [];
    const idx = list.indexOf(label);
    if (idx >= 0) list.splice(idx, 1);
    else list.unshift(label);
    favs[fieldId] = list.slice(0, 30);
    saveFavOpts(favs);
  }
  function enhanceDropdownFavorites(customEl) {
    if (!customEl) return;
    const fieldId = customEl.dataset.id || '';
    const list = customEl.querySelector('.option-list');
    if (!fieldId || !list) return;
    const favs = new Set(loadFavOpts()[fieldId] || []);
    const choices = Array.from(list.querySelectorAll('.choice'));
    choices.forEach(btn => {
      const lbl = btn.dataset.label || '';
      const isFav = favs.has(lbl);
      if (!btn.querySelector('.ag-fav-star')) {
        const star = document.createElement('span');
        star.className = 'ag-fav-star' + (isFav ? ' active' : '');
        star.setAttribute('role', 'button');
        star.setAttribute('tabindex', '0');
        star.setAttribute('aria-label', isFav ? `Remove ${lbl} from favorites` : `Star ${lbl} as favorite`);
        star.setAttribute('aria-pressed', String(isFav));
        star.title = 'Star favorite option';
        star.textContent = isFav ? '★' : '☆';
        const onToggleFav = (e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavOpt(fieldId, lbl);
          enhanceDropdownFavorites(customEl);
        };
        star.addEventListener('click', onToggleFav);
        star.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') onToggleFav(e);
        });
        btn.insertBefore(star, btn.firstChild);
      } else {
        const st = btn.querySelector('.ag-fav-star');
        st.classList.toggle('active', isFav);
        st.setAttribute('aria-label', isFav ? `Remove ${lbl} from favorites` : `Star ${lbl} as favorite`);
        st.setAttribute('aria-pressed', String(isFav));
        st.textContent = isFav ? '★' : '☆';
      }
      btn.classList.toggle('ag-choice-fav', isFav);
    });
    // Float starred options to top of list
    const starredBtns = choices.filter(b => favs.has(b.dataset.label || ''));
    if (starredBtns.length) {
      const anchor = list.firstChild;
      starredBtns.reverse().forEach(b => list.insertBefore(b, anchor));
    }
  }

  // --- Prompt Health / Duplication Checker ---
  function analyzePromptHealth(text) {
    const notes = [];
    const raw = String(text || '');
    if (!raw.trim()) return notes;
    if (/\[TBD\]|\[INSERT|\bTODO\b|\bundefined\b|\[object Object\]/i.test(raw)) {
      notes.push('Contains unresolved placeholder text.');
    }
    const words = raw.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').split(/\s+/).filter(Boolean);
    const seen = new Map();
    for (let i = 0; i <= words.length - 5; i++) {
      const gram = words.slice(i, i + 5).join(' ');
      if (gram.length < 22) continue;
      seen.set(gram, (seen.get(gram) || 0) + 1);
    }
    let dupCount = 0;
    seen.forEach((cnt, gram) => {
      if (cnt >= 2 && dupCount < 3) {
        dupCount++;
        notes.push(`Repeated phrase (${cnt}×): "${gram}…"`);
      }
    });
    return notes;
  }

  const ADAPTERS = [
    { id: 'raw', label: 'Raw' },
    { id: 'flux', label: 'Flux' },
    { id: 'mj', label: 'Midjourney' },
    { id: 'sdxl', label: 'SDXL' },
    { id: 'video', label: 'Veo / Kling' }
  ];

  const BUDGETS = [
    { id: 0, label: '∞' },
    { id: 75, label: '75t' },
    { id: 200, label: '200t' },
    { id: 500, label: '500t' }
  ];

  let activeAdapter = 'raw';
  let activeBudget = 0;
  let tightenOn = false;
  let lastRawPrompt = '';
  let isApplyingDisplay = false;
  let suppressHairCapture = false;

  function pageKey() {
    return (location.pathname.split('/').pop() || 'photoshoot.html').split('?')[0].replace(/\.html$/i, '');
  }

  const escapeHtml = (s) => root.AfterglowUtils.escapeHtml(s);

  function estimateTokens(text) {
    if (!text) return 0;
    if (root.AfterglowVeil?.estimateTokens) return root.AfterglowVeil.estimateTokens(text);
    return Math.ceil(String(text).length / 4);
  }

  const getApi = () => root.AfterglowUtils.getActiveStudioApi();
  const toast = (msg) => root.AfterglowUtils.toast(msg);
  const copyText = (text, msg) => root.AfterglowUtils.copyText(text, msg);
  const splitPositiveNegative = (raw) => root.AfterglowUtils.splitPositiveNegative(raw, true);

  function getActiveRatio() {
    const chip = document.querySelector('.ratio-chip.active');
    if (chip && chip.dataset.ratio) return chip.dataset.ratio.trim();
    const api = getApi();
    const lbl = api?.getValues?.()?.aspect?.label || '';
    const m = lbl.match(/\b(\d{1,2}:\d{1,2})\b/);
    return m ? m[1] : '';
  }

  function flattenProse(text) {
    return String(text || '')
      .replace(/^[ \t]*[=\-_*]{4,}[ \t]*$/gm, '')
      .replace(/^[ \t]*[•\-*]\s+/gm, '')
      .replace(/^[ \t]*[A-Z][A-Z0-9 /&\-]{3,}:\s*/gm, '')
      .replace(/\s*\n+\s*/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function compressPrompt(text, targetTokens, opts) {
    const keepStructure = !!(opts && opts.keepStructure);
    let out = String(text || '');
    const fillerPatterns = [
      /\b(?:ultra-detailed|hyper-detailed|highly detailed|extremely realistic|photorealistic masterpiece|stunning editorial quality|editorial-grade|magazine-quality|award-winning|breathtaking|seamless photographic realism|authentic photographic realism|natural lived-in realism|rich tactile micro-detail|impeccable composition)\b[,\s]*/gi,
      /\b(?:captured with extraordinary clarity|rendered in lifelike fidelity|with meticulous attention to detail|zero synthetic artifacts|no AI gloss)\b[,\s]*/gi,
      /\b(?:IMPORTANT|MANDATORY|NOTE|REMINDER):\s*/g
    ];
    fillerPatterns.forEach(re => { out = out.replace(re, ' '); });
    out = (keepStructure ? out.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n') : flattenProse(out))
      .replace(/[ \t]+([,.;:])/g, '$1')
      .replace(/,\s*,+/g, ',')
      .replace(/\.\s*\.+/g, '.')
      .trim();

    if (targetTokens && targetTokens > 0) {
      const approxChars = targetTokens * 4;
      if (out.length > approxChars) {
        const clauses = out.split(/(?<=[.;,])\s+/);
        let kept = '';
        for (const c of clauses) {
          if ((kept + ' ' + c).trim().length <= approxChars) {
            kept = (kept ? kept + ' ' : '') + c;
          } else {
            break;
          }
        }
        if (kept.length >= Math.min(80, approxChars * 0.45)) {
          out = kept.trim();
        } else {
          out = out.slice(0, approxChars).replace(/\s+\S*$/, '').trim();
        }
      }
    }
    return out;
  }

  function getActiveSnippetsText() {
    const all = loadSnippets();
    const activeIds = new Set(loadActiveSnippetIds());
    const parts = all.filter(s => activeIds.has(s.id)).map(s => s.text.trim()).filter(Boolean);
    return parts.join(', ');
  }

  function formatPrompt(rawText, adapterId, opts) {
    const o = opts || {};
    const useTighten = o.tighten !== undefined ? o.tighten : tightenOn;
    const budget = o.budget !== undefined ? o.budget : activeBudget;
    const mode = adapterId || activeAdapter || 'raw';
    const baseRaw = String(rawText || '').trim();
    if (!baseRaw) return '';

    const snippetTail = getActiveSnippetsText();
    let { positive, negative } = splitPositiveNegative(baseRaw);
    if (snippetTail) {
      positive = positive ? `${positive}\n\nPinned kit: ${snippetTail}` : snippetTail;
    }

    function cleanNegItems(rawNeg, opts) {
      const nOpts = opts || {};
      const arr = String(rawNeg || '')
        .split(/[,;\n]+/)
        .map(x => {
          let item = x.replace(/^[•\-*]\s*/, '').trim();
          if (nOpts.stripLeadWords) item = item.replace(/^(?:zero|no|avoid|never|strictly avoid)\s+/i, '').trim();
          return item;
        })
        .filter(Boolean);
      return nOpts.limit ? arr.slice(0, nOpts.limit) : arr;
    }

    if (useTighten) {
      positive = compressPrompt(
        positive,
        budget > 0 ? Math.max(40, budget - (negative && mode !== 'flux' ? 20 : 0)) : 0,
        { keepStructure: mode === 'raw' }
      );
      if (negative) {
        negative = cleanNegItems(negative, { limit: 14 }).join(', ');
      }
    }

    const ratio = getActiveRatio();
    if (mode === 'raw') {
      if (!useTighten && !snippetTail) return baseRaw;
      return negative ? `${positive}\n\nAVOID / NEGATIVE GUIDANCE:\n${negative}` : positive;
    }
    if (mode === 'flux') {
      return flattenProse(positive);
    }
    if (mode === 'mj') {
      let line = flattenProse(positive);
      if (ratio) line += ` --ar ${ratio}`;
      if (negative) {
        const negList = cleanNegItems(negative, { stripLeadWords: true, limit: 18 }).join(', ');
        if (negList) line += ` --no ${negList}`;
      }
      return line;
    }
    if (mode === 'sdxl') {
      const posLine = flattenProse(positive);
      const negLine = negative ? cleanNegItems(negative).join(', ') : 'blurry, low quality, deformed hands, extra fingers, watermark';
      return `POSITIVE:\n${posLine}\n\nNEGATIVE:\n${negLine}`;
    }
    if (mode === 'video') {
      const posLine = flattenProse(positive);
      const negLine = negative ? cleanNegItems(negative, { limit: 12 }).join(', ') : '';
      const ratioNote = ratio ? `Aspect: ${ratio}. ` : '';
      return `[SHOT DIRECTION]\n${ratioNote}${posLine}` + (negLine ? `\n\n[AVOID]\n${negLine}` : '');
    }
    return baseRaw;
  }

  // --- Snippets Storage ---
  function loadSnippets() {
    try {
      const arr = JSON.parse(localStorage.getItem(SNIPPETS_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveSnippets(arr) {
    try { localStorage.setItem(SNIPPETS_KEY, JSON.stringify(arr.slice(0, 60))); } catch (e) {}
  }
  function loadActiveSnippetIds() {
    try {
      const arr = JSON.parse(localStorage.getItem(SNIPPETS_ACTIVE_PREFIX + pageKey()) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveActiveSnippetIds(arr) {
    try { localStorage.setItem(SNIPPETS_ACTIVE_PREFIX + pageKey(), JSON.stringify(arr)); } catch (e) {}
  }

  // --- Load Persisted Tool Preferences ---
  function loadPrefs() {
    try {
      const savedAdapter = localStorage.getItem(ADAPTER_KEY_PREFIX + pageKey());
      if (savedAdapter && ADAPTERS.some(a => a.id === savedAdapter)) activeAdapter = savedAdapter;
      const savedBudget = Number(localStorage.getItem(BUDGET_KEY) || '0');
      if (BUDGETS.some(b => b.id === savedBudget)) activeBudget = savedBudget;
    } catch (e) {}
  }

  function updateBudgetMeter(text) {
    const meter = document.getElementById('agBudgetFill');
    const lbl = document.getElementById('agBudgetLabel');
    const tokens = estimateTokens(text);
    if (lbl) {
      lbl.textContent = activeBudget > 0 ? `${tokens} / ${activeBudget}t` : `${tokens}t`;
    }
    if (meter) {
      if (activeBudget <= 0) {
        meter.style.width = Math.min(100, Math.round(tokens / 6)) + '%';
        meter.className = 'ag-budget-fill ok';
      } else {
        const pct = Math.min(100, Math.round((tokens / activeBudget) * 100));
        meter.style.width = pct + '%';
        meter.className = 'ag-budget-fill ' + (tokens > activeBudget ? 'over' : (tokens > activeBudget * 0.85 ? 'warn' : 'ok'));
      }
    }
  }

  function runPipeline(base) {
    let staged = String(base || '');
    if (isIdentityEnabled()) {
      const idText = buildIdentityText();
      if (idText) {
        const sp = splitPositiveNegative(staged);
        staged = sp.negative
          ? `${idText}\n\n${sp.positive}\n\nAVOID / NEGATIVE GUIDANCE:\n${sp.negative}`
          : `${idText}\n\n${sp.positive}`;
      }
    }
    registeredLayers.forEach(layer => {
      try {
        const next = layer.fn(staged, { adapter: activeAdapter, tighten: tightenOn, budget: activeBudget });
        if (typeof next === 'string') staged = next;
      } catch (e) {}
    });
    return { staged, changed: staged !== base };
  }

  function applyDisplayTransform(sourceRaw) {
    const promptEl = document.getElementById('prompt');
    if (!promptEl || isApplyingDisplay) return;
    if (typeof sourceRaw === 'string') lastRawPrompt = sourceRaw;
    const base = typeof sourceRaw === 'string' ? sourceRaw : lastRawPrompt;
    const activeSnipCount = loadActiveSnippetIds().filter(id => loadSnippets().some(s => s.id === id)).length;
    const snipBadge = document.getElementById('agPinsBadge');
    if (snipBadge) {
      snipBadge.textContent = activeSnipCount ? String(activeSnipCount) : '';
      snipBadge.classList.toggle('hidden', activeSnipCount === 0);
    }

    // Unified deterministic pipeline: raw -> Identity -> registered layers -> Adapter + Tighten
    const { staged } = runPipeline(base);

    const formatted = formatPrompt(staged, activeAdapter, { tighten: tightenOn, budget: activeBudget });
    isApplyingDisplay = true;
    try {
      promptEl.value = formatted;
    } finally {
      isApplyingDisplay = false;
    }
    updateBudgetMeter(formatted);
    syncProActivePill();
    const healthEl = document.getElementById('agHealthPill');
    if (healthEl) {
      const notes = analyzePromptHealth(formatted);
      healthEl.textContent = notes.length ? `⚠ ${notes.length}` : '✓ Clean';
      healthEl.classList.toggle('warn', notes.length > 0);
      healthEl.title = notes.length ? notes.join('\n') : 'No duplicate phrases or unresolved placeholders detected.';
    }
    syncIgnoredOptionIndicators();
    const wc = document.getElementById('wordCount');
    if (wc) {
      const words = formatted.trim() ? formatted.trim().split(/\s+/).length : 0;
      const toks = estimateTokens(formatted);
      const tag = [
        activeAdapter !== 'raw' ? ADAPTERS.find(a => a.id === activeAdapter)?.label : '',
        tightenOn ? 'Tight' : '',
        activeSnipCount ? `+${activeSnipCount} pin` : '',
        isIdentityEnabled() ? 'ID' : ''
      ].filter(Boolean).join(' · ');
      wc.textContent = `${words.toLocaleString()} words · ${formatted.length.toLocaleString()} chars · ~${toks.toLocaleString()} tokens${tag ? ' · ' + tag : ''}`;
    }
  }

  // --- Side-by-Side Word-Level Prompt Diff ---
  function computeWordDiff(oldStr, newStr) {
    const a = String(oldStr || '').split(/(\s+)/);
    const b = String(newStr || '').split(/(\s+)/);
    // Keep diff fast for very long prompts via bounded prefix/suffix + LCS
    let start = 0;
    while (start < a.length && start < b.length && a[start] === b[start]) start++;
    let endA = a.length - 1;
    let endB = b.length - 1;
    while (endA >= start && endB >= start && a[endA] === b[endB]) { endA--; endB--; }

    const prefix = a.slice(0, start);
    const suffix = a.slice(endA + 1);
    const midA = a.slice(start, endA + 1);
    const midB = b.slice(start, endB + 1);

    const removed = [];
    const added = [];
    if (midA.length * midB.length > 40000) {
      midA.forEach(tok => removed.push({ type: 'del', text: tok }));
      midB.forEach(tok => added.push({ type: 'add', text: tok }));
    } else {
      const m = midA.length, n = midB.length;
      const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
      for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
          dp[i][j] = midA[i] === midB[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
      let i = 0, j = 0;
      while (i < m && j < n) {
        if (midA[i] === midB[j]) {
          removed.push({ type: 'eq', text: midA[i] });
          added.push({ type: 'eq', text: midB[j] });
          i++; j++;
        } else if (dp[i + 1][j] >= dp[i][j + 1]) {
          removed.push({ type: 'del', text: midA[i++] });
        } else {
          added.push({ type: 'add', text: midB[j++] });
        }
      }
      while (i < m) removed.push({ type: 'del', text: midA[i++] });
      while (j < n) added.push({ type: 'add', text: midB[j++] });
    }

    const eqStart = prefix.map(t => ({ type: 'eq', text: t }));
    const eqEnd = suffix.map(t => ({ type: 'eq', text: t }));
    return {
      left: [...eqStart, ...removed, ...eqEnd],
      right: [...eqStart, ...added, ...eqEnd]
    };
  }

  function renderDiffTokens(tokens) {
    return tokens.map(t => {
      if (t.type === 'add') return `<mark class="ag-diff-add">${escapeHtml(t.text)}</mark>`;
      if (t.type === 'del') return `<mark class="ag-diff-del">${escapeHtml(t.text)}</mark>`;
      return escapeHtml(t.text);
    }).join('');
  }

  function ensureModalShell(id, title, subtitle) {
    let modal = document.getElementById(id);
    if (modal) return modal;
    const backdrop = document.createElement('div');
    backdrop.className = 'ag-tool-backdrop';
    backdrop.id = id + 'Backdrop';
    modal = document.createElement('div');
    modal.className = 'ag-tool-modal';
    modal.id = id;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', title);
    modal.innerHTML = `
      <div class="ag-tool-head">
        <div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(subtitle || '')}</p>
        </div>
        <button type="button" class="btn btn-quiet btn-small ag-tool-close" aria-label="Close">✕ Close</button>
      </div>
      <div class="ag-tool-body"></div>
    `;
    document.body.append(backdrop, modal);
    let releaseFocus = null;
    const close = () => {
      backdrop.classList.remove('open');
      modal.classList.remove('open');
      if (releaseFocus) { const fn = releaseFocus; releaseFocus = null; fn(); }
    };
    backdrop.addEventListener('click', close);
    modal.querySelector('.ag-tool-close').addEventListener('click', close);
    modal._agClose = close;
    modal._agOpen = () => {
      backdrop.classList.add('open');
      modal.classList.add('open');
      if (root.AfterglowUtils?.trapFocus) {
        if (releaseFocus) releaseFocus();
        releaseFocus = root.AfterglowUtils.trapFocus(modal, close);
      }
    };
    return modal;
  }

  function openDiffModal(oldText, newText, oldLabel, newLabel) {
    const modal = ensureModalShell('agDiffModal', '⇄ Prompt Diff Comparison', 'Word-level side-by-side diff highlighting removed and added phrases.');
    const body = modal.querySelector('.ag-tool-body');
    const diff = computeWordDiff(oldText || '', newText || '');
    const addedCount = diff.right.filter(t => t.type === 'add' && t.text.trim()).length;
    const removedCount = diff.left.filter(t => t.type === 'del' && t.text.trim()).length;
    body.innerHTML = `
      <div class="ag-diff-stats">
        <span class="ag-diff-stat-del">− ${removedCount} removed</span>
        <span class="ag-diff-stat-add">+ ${addedCount} added</span>
      </div>
      <div class="ag-diff-grid">
        <div class="ag-diff-col">
          <div class="ag-diff-col-head">${escapeHtml(oldLabel || 'Saved / Previous')}</div>
          <div class="ag-diff-pane">${renderDiffTokens(diff.left)}</div>
        </div>
        <div class="ag-diff-col">
          <div class="ag-diff-col-head">${escapeHtml(newLabel || 'Current Prompt')}</div>
          <div class="ag-diff-pane">${renderDiffTokens(diff.right)}</div>
        </div>
      </div>
    `;
    modal._agOpen();
  }

  // --- Variation Pack Generator ---
  function pickVariationAxes(api) {
    const fields = api?.getFields?.() || {};
    const locked = api?.getLockedFields?.() || new Set();
    const axes = [
      { id: 'mixed', label: 'Mixed (all unlocked fields)', match: () => true },
      { id: 'lighting', label: 'Lighting only', match: k => /light|mood|glow|grade/i.test(k) },
      { id: 'camera', label: 'Camera / Lens / Angle', match: k => /cam|lens|angle|shot|fram|comp/i.test(k) },
      { id: 'expression', label: 'Expression / Pose', match: k => /expr|pose|gaze|smile|posture/i.test(k) },
      { id: 'hair', label: 'Hair Color / Styling', match: k => /hair.?col|hair.?tone|dye|gloss|color/i.test(k) }
    ];
    return axes.map(a => {
      const keys = Object.keys(fields).filter(k => {
        if (locked.has(k)) return false;
        if (api?.isFieldVisible && !api.isFieldVisible(k)) return false;
        const opts = (api?.getVisibleOpts ? api.getVisibleOpts(k) : fields[k]?.opts) || [];
        if (!Array.isArray(opts) || opts.length < 2) return false;
        return a.match(k);
      });
      return { ...a, count: keys.length, keys };
    });
  }

  function generateVariations(count, axisId) {
    const api = getApi();
    if (!api || !api.ctx) return [];
    const fields = api.getFields() || {};
    const values = api.getValues() || {};
    const locked = api.getLockedFields() || new Set();
    const axes = pickVariationAxes(api);
    const axis = axes.find(a => a.id === axisId) || axes[0];
    const getOpts = (k) => (api?.getVisibleOpts ? api.getVisibleOpts(k) : fields[k]?.opts) || [];
    const targetKeys = axis.keys.filter(k => {
      if (locked.has(k)) return false;
      if (api?.isFieldVisible && !api.isFieldVisible(k)) return false;
      const opts = getOpts(k);
      return Array.isArray(opts) && opts.length > 1;
    });
    if (!targetKeys.length) return [];

    // Save original values
    const orig = { ...values };
    const results = [];
    const seenPrompts = new Set();
    const oldSkip = api.buildPrompt._skipSave;
    api.buildPrompt._skipSave = true;
    suppressHairCapture = true;
    try {
      const baseRaw = api.buildPrompt();
      const baseStaged = runPipeline(baseRaw).staged;
      const baseFormatted = formatPrompt(baseStaged, activeAdapter, { tighten: tightenOn, budget: activeBudget });
      seenPrompts.add(baseFormatted);

      for (let i = 0; i < count; i++) {
        // Restore baseline before applying variation
        Object.keys(orig).forEach(k => { values[k] = orig[k]; });
        const changes = [];
        if (axisId === 'mixed') {
          const sample = targetKeys.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(3, targetKeys.length));
          sample.forEach(k => {
            const opts = getOpts(k);
            const candidates = opts.filter(o => o !== orig[k]);
            const pick = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;
            if (pick) {
              values[k] = pick;
              const fLbl = String((typeof fields[k]?.label === 'function' ? fields[k].label(api?.ctx) : fields[k]?.label) || k);
              changes.push(`${fLbl}: ${pick.label}`);
            }
          });
        } else {
          targetKeys.forEach(k => {
            const opts = getOpts(k);
            const candidates = opts.filter(o => o !== orig[k]);
            if (!candidates.length) return;
            const pick = candidates[i % candidates.length];
            if (pick) {
              values[k] = pick;
              const fLbl = String((typeof fields[k]?.label === 'function' ? fields[k].label(api?.ctx) : fields[k]?.label) || k);
              changes.push(`${fLbl}: ${pick.label}`);
            }
          });
        }
        const raw = api.buildPrompt();
        const { staged } = runPipeline(raw);
        const formatted = formatPrompt(staged, activeAdapter, { tighten: tightenOn, budget: activeBudget });
        if (seenPrompts.has(formatted)) continue;
        seenPrompts.add(formatted);
        results.push({
          index: results.length + 1,
          label: changes.slice(0, 3).join(' · ') || `Variation ${results.length + 1}`,
          prompt: formatted
        });
      }
    } finally {
      Object.keys(orig).forEach(k => { values[k] = orig[k]; });
      api.buildPrompt._skipSave = oldSkip;
      api.buildPrompt();
      suppressHairCapture = false;
    }
    return results;
  }

  function openVariationsModal() {
    const api = getApi();
    if (!api) { toast('Variations are available inside studio workbenches.'); return; }
    const modal = ensureModalShell('agVariationsModal', '✦ Batch / Variation Pack', 'Generate controlled prompt variations while holding locked fields constant.');
    const body = modal.querySelector('.ag-tool-body');
    const axes = pickVariationAxes(api);
    let lastPack = [];

    body.innerHTML = `
      <div class="ag-var-controls">
        <label class="ag-var-label">Vary:
          <select id="agVarAxis" class="ag-vault-select">
            ${axes.map(a => `<option value="${escapeHtml(a.id)}" ${a.count === 0 ? 'disabled' : ''}>${escapeHtml(a.label)} (${a.count})</option>`).join('')}
          </select>
        </label>
        <label class="ag-var-label">Count:
          <select id="agVarCount" class="ag-vault-select">
            <option value="4" selected>4 variations</option>
            <option value="6">6 variations</option>
            <option value="8">8 variations</option>
          </select>
        </label>
        <button type="button" class="btn btn-primary btn-small" id="agVarGenBtn">⚡ Generate Pack</button>
      </div>
      <div class="ag-var-actions hidden" id="agVarActions">
        <button type="button" class="btn btn-secondary btn-small" id="agVarCopyAllBtn">▣ Copy All Numbered</button>
        <button type="button" class="btn btn-secondary btn-small" id="agVarExpJsonBtn">⬇ JSON</button>
        <button type="button" class="btn btn-secondary btn-small" id="agVarExpCsvBtn">⬇ CSV</button>
      </div>
      <div class="ag-var-list" id="agVarList">
        <div class="ag-vault-empty">Choose an axis and click <strong>⚡ Generate Pack</strong>. Any locked fields stay fixed across every shot.</div>
      </div>
    `;

    const listEl = body.querySelector('#agVarList');
    const actEl = body.querySelector('#agVarActions');

    function downloadFile(name, content, type) {
      const blob = new Blob([content], { type });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }

    body.querySelector('#agVarGenBtn').addEventListener('click', () => {
      const axisId = body.querySelector('#agVarAxis').value;
      const count = Number(body.querySelector('#agVarCount').value) || 4;
      lastPack = generateVariations(count, axisId);
      if (!lastPack.length) {
        listEl.innerHTML = `<div class="ag-vault-empty">No unlocked fields available for that axis. Unlock a field or pick another axis.</div>`;
        actEl.classList.add('hidden');
        return;
      }
      actEl.classList.remove('hidden');
      listEl.innerHTML = lastPack.map((v, idx) => `
        <article class="ag-var-card">
          <div class="ag-var-card-head">
            <strong>#${v.index} — ${escapeHtml(v.label)}</strong>
            <button type="button" class="btn btn-secondary btn-small ag-var-copy-one" data-idx="${idx}">Copy</button>
          </div>
          <pre class="ag-vault-prompt-preview">${escapeHtml(v.prompt)}</pre>
        </article>
      `).join('');
    });

    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.ag-var-copy-one');
      if (!btn) return;
      const item = lastPack[Number(btn.dataset.idx)];
      if (item) copyText(item.prompt, `Copied variation #${item.index}.`);
    });

    body.querySelector('#agVarCopyAllBtn').addEventListener('click', () => {
      const text = lastPack.map(v => `=== VARIATION #${v.index}: ${v.label} ===\n${v.prompt}`).join('\n\n');
      copyText(text, `Copied ${lastPack.length} variations.`);
    });
    body.querySelector('#agVarExpJsonBtn').addEventListener('click', () => {
      downloadFile(`afterglow-${pageKey()}-variations.json`, JSON.stringify({ studio: pageKey(), adapter: activeAdapter, variations: lastPack }, null, 2), 'application/json');
    });
    body.querySelector('#agVarExpCsvBtn').addEventListener('click', () => {
      const csvEsc = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
      const rows = ['index,label,prompt', ...lastPack.map(v => [v.index, csvEsc(v.label), csvEsc(v.prompt)].join(','))];
      downloadFile(`afterglow-${pageKey()}-variations.csv`, rows.join('\n'), 'text/csv;charset=utf-8');
    });

    modal._agOpen();
  }

  // --- Pinned Mini-Snippets Modal ---
  function openPinsModal() {
    const modal = ensureModalShell('agPinsModal', '📌 Pinned Mini-Snippets', 'Reusable camera, lighting, or styling phrases you can toggle onto any studio prompt.');
    const body = modal.querySelector('.ag-tool-body');

    function render() {
      const items = loadSnippets();
      const activeSet = new Set(loadActiveSnippetIds());
      body.innerHTML = `
        <div class="ag-pins-add">
          <input type="text" id="agPinTitle" class="ag-vault-input" placeholder="Label (e.g. My lighting rig)" aria-label="Snippet label">
          <input type="text" id="agPinCat" class="ag-vault-input ag-pins-cat" placeholder="Tag (e.g. Lighting)" aria-label="Snippet tag">
          <input type="text" id="agPinText" class="ag-vault-input ag-pins-text" placeholder="Prompt phrase to append…" aria-label="Snippet text">
          <button type="button" class="btn btn-primary btn-small" id="agPinAddBtn">+ Pin</button>
        </div>
        <div class="ag-pins-list">
          ${items.length ? items.map(s => `
            <div class="ag-pin-card ${activeSet.has(s.id) ? 'active' : ''}" data-id="${escapeHtml(s.id)}">
              <label class="ag-pin-toggle">
                <input type="checkbox" class="ag-pin-chk" ${activeSet.has(s.id) ? 'checked' : ''}>
                <div>
                  <strong>${escapeHtml(s.title)}</strong>
                  ${s.cat ? `<span class="ag-vault-badge">${escapeHtml(s.cat)}</span>` : ''}
                  <div class="ag-pin-phrase">${escapeHtml(s.text)}</div>
                </div>
              </label>
              <div class="ag-pin-actions">
                <button type="button" class="btn btn-secondary btn-small ag-pin-copy">Copy</button>
                <button type="button" class="btn btn-quiet btn-small ag-pin-del" aria-label="Delete snippet">🗑</button>
              </div>
            </div>
          `).join('') : '<div class="ag-vault-empty">No pinned snippets yet. Add your favorite lighting rig, lens combo, or texture phrase above.</div>'}
        </div>
      `;
    }

    if (!modal._agPinsBound) {
      modal._agPinsBound = true;
      body.addEventListener('click', (e) => {
        if (e.target.id === 'agPinAddBtn') {
          const title = (body.querySelector('#agPinTitle').value || '').trim();
          const cat = (body.querySelector('#agPinCat').value || '').trim();
          const text = (body.querySelector('#agPinText').value || '').trim();
          if (!text) { toast('Enter a snippet phrase to pin.'); return; }
          const items = loadSnippets();
          const id = 'pin_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
          items.unshift({ id, title: title || text.slice(0, 32), cat, text });
          saveSnippets(items);
          const act = loadActiveSnippetIds();
          act.push(id);
          saveActiveSnippetIds(act);
          applyDisplayTransform();
          render();
          toast('Pinned snippet and enabled for this studio.');
          return;
        }
        const card = e.target.closest('.ag-pin-card');
        if (!card) return;
        const id = card.dataset.id;
        const items = loadSnippets();
        const target = items.find(x => x.id === id);
        if (e.target.closest('.ag-pin-copy') && target) {
          copyText(target.text, 'Copied snippet.');
        } else if (e.target.closest('.ag-pin-del')) {
          saveSnippets(items.filter(x => x.id !== id));
          saveActiveSnippetIds(loadActiveSnippetIds().filter(x => x !== id));
          applyDisplayTransform();
          render();
        }
      });

      body.addEventListener('change', (e) => {
        if (!e.target.classList.contains('ag-pin-chk')) return;
        const card = e.target.closest('.ag-pin-card');
        if (!card) return;
        const id = card.dataset.id;
        const act = new Set(loadActiveSnippetIds());
        if (e.target.checked) act.add(id);
        else act.delete(id);
        saveActiveSnippetIds([...act]);
        card.classList.toggle('active', e.target.checked);
        applyDisplayTransform();
      });
    }

    render();
    modal._agOpen();
  }

  // --- Keyboard Shortcuts Overlay (?) ---
  function openShortcutsModal() {
    const modal = ensureModalShell('agShortcutsModal', '⌨ Keyboard Shortcuts', 'Quick commands available across Afterglow Atelier.');
    const body = modal.querySelector('.ag-tool-body');
    const rows = [
      ['Ctrl / ⌘ + K', 'Open global search across studios, controls, presets & vault'],
      ['Ctrl / ⌘ + Z', 'Undo last studio change'],
      ['Ctrl / ⌘ + Shift + Z', 'Redo last undone change'],
      ['Ctrl / ⌘ + Shift + C', 'Copy current formatted prompt'],
      ['[ / ]', 'Previous / next studio section'],
      ['?', 'Open this keyboard shortcuts guide'],
      ['Esc', 'Close active modal or dropdown']
    ];
    body.innerHTML = `
      <div class="ag-shortcuts-grid">
        ${rows.map(([k, desc]) => `
          <div class="ag-shortcut-row">
            <kbd class="ag-kbd">${escapeHtml(k)}</kbd>
            <span>${escapeHtml(desc)}</span>
          </div>
        `).join('')}
      </div>
    `;
    modal._agOpen();
  }

  // --- Global Model Identity Modal ---
  function openIdentityModal() {
    const modal = ensureModalShell('agIdentityModal', '👤 Global Model Identity Card', 'Permanent anchor traits shared across all 11 studios. Only injected when toggled ON.');
    const body = modal.querySelector('.ag-tool-body');
    const id = loadIdentity();
    const on = isIdentityEnabled();
    body.innerHTML = `
      <label class="ag-pin-toggle" style="align-items:center;">
        <input type="checkbox" id="agIdEnableChk" ${on ? 'checked' : ''}>
        <strong>Inject Identity Anchor into this studio</strong>
      </label>
      <div class="ag-id-grid">
        <input type="text" id="agIdAge" class="ag-vault-input" placeholder="Age range (e.g. mid-20s)" value="${escapeHtml(id.age || '')}">
        <input type="text" id="agIdSkin" class="ag-vault-input" placeholder="Skin tone & texture" value="${escapeHtml(id.skin || '')}">
        <input type="text" id="agIdEyes" class="ag-vault-input" placeholder="Eye color & shape" value="${escapeHtml(id.eyes || '')}">
        <input type="text" id="agIdBuild" class="ag-vault-input" placeholder="Height / build" value="${escapeHtml(id.build || '')}">
        <input type="text" id="agIdMarks" class="ag-vault-input" style="grid-column:1 / -1;" placeholder="Signature marks (moles, dimples, jawline, freckles…)" value="${escapeHtml(id.marks || '')}">
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button type="button" class="btn btn-primary btn-small" id="agIdSaveBtn">Save Identity Card</button>
        <button type="button" class="btn btn-secondary btn-small" id="agIdSyncHairBtn">💇 Sync Hair Continuity</button>
      </div>
    `;
    body.querySelector('#agIdSaveBtn').addEventListener('click', () => {
      saveIdentity({
        age: body.querySelector('#agIdAge').value.trim(),
        skin: body.querySelector('#agIdSkin').value.trim(),
        eyes: body.querySelector('#agIdEyes').value.trim(),
        build: body.querySelector('#agIdBuild').value.trim(),
        marks: body.querySelector('#agIdMarks').value.trim()
      });
      setIdentityEnabled(body.querySelector('#agIdEnableChk').checked);
      const idBtn = document.getElementById('agIdentityBtn');
      if (idBtn) idBtn.classList.toggle('active', isIdentityEnabled());
      applyDisplayTransform();
      toast('Saved Global Model Identity Card.');
    });
    body.querySelector('#agIdSyncHairBtn').addEventListener('click', syncHairFromContinuity);
    modal._agOpen();
  }

  // --- Mount UI inside Studio Preview Panel ---
  function mountToolsUI() {
    loadPrefs();
    const promptEl = document.getElementById('prompt');
    if (!promptEl || document.getElementById('agAdapterBar')) return;
    lastRawPrompt = promptEl.value || '';
    promptEl.addEventListener('input', () => {
      if (!isApplyingDisplay && activeAdapter === 'raw' && !tightenOn) {
        lastRawPrompt = promptEl.value;
      }
    });

    // 1. Insert Adapter + Budget + Tighten bar right before .prompt-meta
    const metaEl = promptEl.parentElement?.querySelector('.prompt-meta');
    const bar = document.createElement('div');
    bar.className = 'ag-adapter-bar';
    bar.id = 'agAdapterBar';
    bar.innerHTML = `
      <div class="ag-adapter-pills" role="group" aria-label="Target model format">
        ${ADAPTERS.map(a => `<button type="button" class="ag-adapter-pill ${a.id === activeAdapter ? 'active' : ''}" data-adapter="${a.id}">${escapeHtml(a.label)}</button>`).join('')}
      </div>
      <div class="ag-budget-row">
        <div class="ag-budget-meter" title="Estimated prompt tokens vs target budget">
          <div class="ag-budget-fill ok" id="agBudgetFill"></div>
        </div>
        <span class="ag-budget-label" id="agBudgetLabel">0t</span>
        <select id="agBudgetSelect" class="ag-budget-select" aria-label="Token budget preset" title="Token budget target">
          ${BUDGETS.map(b => `<option value="${b.id}" ${b.id === activeBudget ? 'selected' : ''}>${escapeHtml(b.label)}</option>`).join('')}
        </select>
        <button type="button" class="ag-tighten-btn" id="agTightenBtn" aria-pressed="false" title="Reversibly tighten redundant filler phrases">Tighten</button>
        <button type="button" class="ag-health-pill" id="agHealthPill" title="Prompt health check">✓ Clean</button>
      </div>
    `;
    if (metaEl) metaEl.parentElement.insertBefore(bar, metaEl);
    else promptEl.parentElement.insertBefore(bar, promptEl);

    bar.addEventListener('click', (e) => {
      const pill = e.target.closest('.ag-adapter-pill');
      if (pill) {
        activeAdapter = pill.dataset.adapter;
        try { localStorage.setItem(ADAPTER_KEY_PREFIX + pageKey(), activeAdapter); } catch (err) {}
        bar.querySelectorAll('.ag-adapter-pill').forEach(p => p.classList.toggle('active', p === pill));
        applyDisplayTransform();
        toast(`Format: ${ADAPTERS.find(a => a.id === activeAdapter)?.label}`);
      } else if (e.target.closest('#agTightenBtn')) {
        tightenOn = !tightenOn;
        const b = e.target.closest('#agTightenBtn');
        b.classList.toggle('active', tightenOn);
        b.setAttribute('aria-pressed', String(tightenOn));
        b.textContent = tightenOn ? 'Tight ✓' : 'Tighten';
        b.title = tightenOn ? 'Tightened — click to restore full prompt' : 'Reversibly tighten redundant filler phrases';
        applyDisplayTransform();
        toast(tightenOn ? 'Prompt tightened (reversible).' : 'Restored full prompt.');
      }
    });

    bar.querySelector('#agBudgetSelect').addEventListener('change', (e) => {
      activeBudget = Number(e.target.value) || 0;
      try { localStorage.setItem(BUDGET_KEY, String(activeBudget)); } catch (err) {}
      applyDisplayTransform();
    });

    // 2. Add Variations, Pins, Shortcuts buttons to More Actions drawer
    const moreGrid = document.querySelector('.ag-more-actions-grid');
    if (moreGrid && !document.getElementById('agVariationsBtn')) {
      moreGrid.insertAdjacentHTML('beforeend', `
        <button class="btn btn-secondary btn-small" id="agVariationsBtn" type="button">✦ Variations</button>
        <button class="btn btn-secondary btn-small" id="agPinsBtn" type="button">📌 Pins <span class="badge hidden" id="agPinsBadge"></span></button>
        <button class="btn btn-secondary btn-small" id="agShortcutsBtn" type="button">⌨ Shortcuts</button>
      `);
      document.getElementById('agVariationsBtn')?.addEventListener('click', openVariationsModal);
      document.getElementById('agPinsBtn')?.addEventListener('click', openPinsModal);
      document.getElementById('agShortcutsBtn')?.addEventListener('click', openShortcutsModal);
      moreGrid.insertAdjacentHTML('beforeend', `
        <button class="btn btn-secondary btn-small ${isIdentityEnabled() ? 'active' : ''}" id="agIdentityBtn" type="button">👤 Identity</button>
        <button class="btn btn-secondary btn-small" id="agSyncHairBtn" type="button">💇 Sync Hair</button>
      `);
      document.getElementById('agIdentityBtn')?.addEventListener('click', openIdentityModal);
      document.getElementById('agSyncHairBtn')?.addEventListener('click', syncHairFromContinuity);
    }
    bar.querySelector('#agHealthPill')?.addEventListener('click', () => {
      const notes = analyzePromptHealth(document.getElementById('prompt')?.value || '');
      toast(notes.length ? notes[0] : 'Prompt health: clean — no duplicates or placeholders.');
    });

    // ("Continue in..." bar removed — consolidated into the top bar ⋯ overflow menu)

    // 4. Add Undo / Redo buttons to preview-top-actions
    const topAct = document.querySelector('.preview-top-actions');
    if (topAct && !document.getElementById('agUndoBtn')) {
      const wrap = document.createElement('span');
      wrap.className = 'ag-undo-group';
      wrap.innerHTML = `
        <button type="button" class="btn btn-quiet btn-small" id="agUndoBtn" title="Undo (Ctrl+Z)" aria-label="Undo" disabled>↩</button>
        <button type="button" class="btn btn-quiet btn-small" id="agRedoBtn" title="Redo (Ctrl+Shift+Z)" aria-label="Redo" disabled>↪</button>
      `;
      topAct.insertBefore(wrap, topAct.firstChild);
      document.getElementById('agUndoBtn')?.addEventListener('click', () => getApi()?.undo?.());
      document.getElementById('agRedoBtn')?.addEventListener('click', () => getApi()?.redo?.());
    }

    // 5. Skip dead mobile dock when the studio already mounts .atelier-mobile-nav
    if (!document.getElementById('agMobileDock') && !document.querySelector('.atelier-mobile-nav')) {
      const dock = document.createElement('nav');
      dock.className = 'ag-mobile-dock';
      dock.id = 'agMobileDock';
      dock.setAttribute('aria-label', 'Quick actions');
      dock.innerHTML = `
        <button type="button" class="ag-dock-btn ag-dock-primary" id="agDockCopy">▣ Copy</button>
        <button type="button" class="ag-dock-btn" id="agDockUndo">↶ Undo</button>
        <button type="button" class="ag-dock-btn" id="agDockLint">✓ Lint</button>
        <button type="button" class="ag-dock-btn" id="agDockVault">⭐ Vault</button>
      `;
      document.body.appendChild(dock);
      document.getElementById('agDockCopy')?.addEventListener('click', () => {
        const txt = document.getElementById('prompt')?.value || '';
        copyText(txt, 'Copied to clipboard.');
      });
      document.getElementById('agDockUndo')?.addEventListener('click', () => getApi()?.undo?.());
      document.getElementById('agDockLint')?.addEventListener('click', () => {
        const pill = document.getElementById('agLinterPill') || document.querySelector('.ag-linter-pill');
        if (pill) pill.click();
        else toast('No linter warnings.');
      });
      document.getElementById('agDockVault')?.addEventListener('click', () => root.AfterglowVault?.openVaultModal?.(false));
    }

    // Capture hair continuity only when the user actually changes hair selection (not on initial load)
    const readHairSig = () => {
      const api = getApi();
      const vals = api?.getValues?.() || {};
      const fields = api?.getFields?.() || {};
      const { cutKey, colKey } = findHairKeys(fields);
      return `${cutKey ? (vals[cutKey]?.label || '') : ''}|${colKey ? (vals[colKey]?.label || '') : ''}`;
    };
    let lastHairSig = readHairSig();

    // Hook into Afterglow:prompt-built event emitted by studio-engine.js
    document.addEventListener('afterglow:prompt-built', (e) => {
      if (!suppressHairCapture) {
        const curHairSig = readHairSig();
        if (curHairSig !== lastHairSig) {
          lastHairSig = curHairSig;
          captureCurrentHair();
        }
      }
      applyDisplayTransform(typeof e.detail?.rawText === 'string' ? e.detail.rawText : undefined);
    });

    // Enhance inline dropdowns with favorite starring (★)
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.select-trigger');
      if (!trigger) return;
      const cs = trigger.closest('.custom-select');
      if (cs) setTimeout(() => enhanceDropdownFavorites(cs), 0);
    });

    // Also refresh ignored/overridden badges when navigating tabs or toggling scene overrides
    document.addEventListener('change', (e) => {
      if (e.target?.id === 'agPremadeSceneSel' || e.target?.id === 'agSceneOverrideChk' || e.target?.classList?.contains('ag-scene-ov-item')) {
        setTimeout(syncIgnoredOptionIndicators, 30);
      }
    });
    document.getElementById('tabs')?.addEventListener('click', () => setTimeout(syncIgnoredOptionIndicators, 50));

    // Apply initial transform
    applyDisplayTransform(lastRawPrompt);
  }

  // --- Live Ignored / Overridden Option Indicators ---
  const FIELD_CAT_MAP = [
    { key: 'hair', re: /\b(?:hair|cut|bangs|fringe|braid|bob|pixie|moisture|veil|ponytail|curl|wave)\b/i },
    { key: 'wardrobe', re: /\b(?:wardrobe|outfit|dress|gown|top|bottom|skirt|pants|jeans|swimwear|bikini|robe|cape|shoe|boot|heel|accessories|jewelry|garment|separates|attire|clothing)\b/i },
    { key: 'pose', re: /\b(?:pose|posture|expression|smile|gaze|action|stance|gesture|hand|seated|standing|leaning|looking)\b/i },
    { key: 'setting', re: /\b(?:setting|background|environment|location|room|scene|backdrop|salon|beach|pool|gym|studio|street|cafe|props?|interior|exterior)\b/i },
    { key: 'lighting', re: /\b(?:light|lighting|shadow|sun|glow|mood|tone|grade|color|palette|hour|ambient|key|rim|flash)\b/i },
    { key: 'camera', re: /\b(?:camera|lens|mm\b|shot|angle|framing|composition|crop|aspect|ratio|depth|focus|aperture|film|optic)\b/i },
    { key: 'makeup', re: /\b(?:makeup|glam|lip|eye(?:shadow|liner)|brow|blush|mascara|skin|glow|sweat|sheen|pore|freckle)\b/i }
  ];

  function classifyFieldCategory(fieldId, fieldLabel) {
    const blob = `${fieldId || ''} ${fieldLabel || ''}`;
    for (const c of FIELD_CAT_MAP) {
      if (c.re.test(blob)) return c.key;
    }
    return '';
  }

  function syncIgnoredOptionIndicators() {
    const api = getApi();
    const studioKey = document.body?.dataset?.studio || api?.id || '';
    const activeScene = root.AfterglowScenes?.getActiveScene?.(studioKey) || null;
    const ov = activeScene?.overrides || null;
    const isFlux = activeAdapter === 'flux';
    const locked = api?.getLockedFields?.() || new Set();
    const studioStatus = (api?.getFieldStatus && api.getFieldStatus()) || {};

    // Remove previous badges
    document.querySelectorAll('.ag-ignored-badge, .ag-field-override-note, .tab-override-pill, .fine-tune-override-badge').forEach(el => el.remove());
    document.querySelectorAll('.ag-field-ignored, .ag-field-rewritten').forEach(el => {
      el.classList.remove('ag-field-ignored', 'ag-field-rewritten');
    });
    document.getElementById('agSecOverrideBanner')?.remove();
    document.getElementById('agModeContextBar')?.remove();

    const hasFormatPicker = Array.isArray(api?.ctx?.cfg?.finishConfig?.outputFormats) && api.ctx.cfg.finishConfig.outputFormats.length > 0;
    const sceneApplies = !!(activeScene && (!hasFormatPicker || api?.getOutputType?.() === 'premade_scene'));
    const secIssues = [];

    // 0. Build cross-section counts & update left-rail #tabs badges
    const allSections = (typeof api?.getSections === 'function' ? api.getSections() : []) || [];
    const totalCounts = { ignored: 0, overridden: 0, rewritten: 0 };
    const seenGlobalIds = new Set();
    allSections.forEach(sec => {
      const fids = []
        .concat(Array.isArray(sec.fields) ? sec.fields : [])
        .concat(Array.isArray(sec.fineTuneFields) ? sec.fineTuneFields : []);
      let sIgn = 0, sOv = 0, sRw = 0;
      const hitNames = [];
      fids.forEach(fid => {
        const entry = studioStatus[fid];
        const fDef = api?.getFields?.()?.[fid];
        const fLbl = (typeof fDef?.label === 'function' ? '' : fDef?.label) || fid;
        const cat = classifyFieldCategory(fid, fLbl);
        const sceneHit = !!(sceneApplies && ov && cat && ov[cat]);
        const effStatus = entry?.status || (sceneHit ? 'overridden' : '');
        if (!effStatus) return;
        // Skip ensemble/separates inactive wardrobe noise from tab badge unless explicitly overridden by Collage/Scene/Ref/Veil
        if (entry?.source === 'wardrobe') return;
        if (effStatus === 'ignored') { sIgn++; if (!seenGlobalIds.has(fid)) { seenGlobalIds.add(fid); totalCounts.ignored++; } }
        else if (effStatus === 'overridden') { sOv++; if (!seenGlobalIds.has(fid)) { seenGlobalIds.add(fid); totalCounts.overridden++; } }
        else if (effStatus === 'rewritten') { sRw++; if (!seenGlobalIds.has(fid)) { seenGlobalIds.add(fid); totalCounts.rewritten++; } }
        hitNames.push(`${fLbl}: ${entry?.reason || `Overridden by Scene (${cat})`}`);
      });
      if (sIgn + sOv + sRw > 0) {
        const tabBtn = Array.from(document.querySelectorAll('#tabs .tab')).find(t =>
          (t.dataset.section || t.dataset.sec || '') === sec.id
        );
        if (tabBtn) {
          const pill = document.createElement('span');
          const hard = sIgn + sOv;
          pill.className = 'tab-override-pill ' + (sIgn > 0 ? 'is-ignored' : (sOv > 0 ? 'is-overridden' : 'is-rewritten'));
          pill.textContent = hard > 0 ? `⚡${hard}` : `↻${sRw}`;
          pill.title = hitNames.join('\n');
          pill.setAttribute('aria-label', `${hard > 0 ? hard + ' overridden/ignored' : sRw + ' rewritten'} in this section`);
          tabBtn.appendChild(pill);
        }
      }
    });

    // 0b. Persistent Active Mode Context Bar (visible in BOTH Simple & Pro Modes)
    const activeModes = [];
    const curOutType = api?.getOutputType?.() || '';
    if (curOutType === 'collage') activeModes.push({ label: '🧩 Collage Mode', target: 'finish' });
    else if (curOutType === 'single_pack') activeModes.push({ label: '🖼 Single Hero Pack', target: 'finish' });
    if (sceneApplies && activeScene?.label) activeModes.push({ label: `🎬 Scene: ${activeScene.label}`, target: 'finish' });
    if (root.AfterglowRefPicker?.getFaceMode?.() === 'ai_generated') activeModes.push({ label: '✨ AI Fresh Face', target: '' });
    if (api?.getPostureMode?.() === 'standing') activeModes.push({ label: '🧍 Standing Lock', target: '' });
    if (api?.getHideFaceModel?.()) activeModes.push({ label: `🙈 Hide Face (${api?.getHideFaceInfo?.()?.strategy?.shortLabel || 'Auto'})`, target: api?.ctx?.cfg?.finishConfig?.sectionId || 'finish' });
    if (isFlux) activeModes.push({ label: '⚠ Flux (no negatives)', target: '' });

    const stepCardEl = document.getElementById('stepCard');
    const fieldsHost = document.getElementById('fields');
    if (stepCardEl && fieldsHost && (activeModes.length > 0 && (totalCounts.overridden + totalCounts.ignored + totalCounts.rewritten > 0))) {
      const ctxBar = document.createElement('div');
      ctxBar.id = 'agModeContextBar';
      ctxBar.className = 'ag-mode-context-bar';
      ctxBar.setAttribute('role', 'status');
      const parts = [
        totalCounts.overridden ? `${totalCounts.overridden} overridden` : '',
        totalCounts.ignored ? `${totalCounts.ignored} ignored` : '',
        totalCounts.rewritten ? `${totalCounts.rewritten} rewritten` : ''
      ].filter(Boolean).join(' · ');
      const jumpTarget = activeModes.find(m => m.target)?.target || '';
      const activeSecId = api?.ctx?.getActiveSection?.() || '';
      ctxBar.innerHTML =
        `<div class="ag-mode-ctx-main">` +
        `<span class="ag-mode-ctx-chips">${activeModes.map(m => `<span class="ag-mode-ctx-chip">${escapeHtml(m.label)}</span>`).join('')}</span>` +
        `<span class="ag-mode-ctx-counts">${escapeHtml(parts)}</span>` +
        `</div>` +
        (jumpTarget && activeSecId !== jumpTarget ? `<button type="button" class="btn btn-quiet btn-small ag-mode-ctx-jump" data-jump-sec="${escapeHtml(jumpTarget)}">Review Overrides →</button>` : '');
      ctxBar.querySelector('.ag-mode-ctx-jump')?.addEventListener('click', () => {
        api?.goSection?.(jumpTarget);
        setTimeout(syncIgnoredOptionIndicators, 40);
      });
      fieldsHost.parentElement.insertBefore(ctxBar, fieldsHost);
    }

    // 1. Mark fields in the active step-card (authoritative studio fieldStatus first, then outer layers)
    let hiddenFtCount = 0;
    document.querySelectorAll('#fields .field, .fine-tune-grid .field').forEach(wrap => {
      const fid = wrap.dataset.fieldId || '';
      const lblEl = wrap.querySelector('.label-row label');
      const lblText = lblEl ? lblEl.textContent.trim() : fid;
      const cat = classifyFieldCategory(fid, lblText);
      const badges = [];

      const exact = studioStatus[fid];
      const hasRefBadge = !!wrap.querySelector('.ref-locked-badge');
      if (exact && typeof exact === 'object' && exact.status && !(hasRefBadge && /inherited from ref/i.test(exact.reason || ''))) {
        badges.push({
          status: exact.status,
          text: exact.status === 'ignored' ? `⊘ ${exact.reason || 'Ignored'}` : (exact.status === 'overridden' ? `⚡ ${exact.reason || 'Overridden'}` : `↻ ${exact.reason || 'Rewritten'}`),
          reason: exact.reason || exact.status,
          effectiveValue: exact.effectiveValue || '',
          targetSection: exact.targetSection || ''
        });
      }

      if (sceneApplies && ov && cat && ov[cat]) {
        const msg = `Overridden by Scene (${cat})`;
        badges.push({ status: 'overridden', text: `⚡ ${msg}`, reason: msg, effectiveValue: '', targetSection: 'finish' });
      }
      if (locked.has(fid)) {
        badges.push({ status: 'locked', text: '🔒 Locked', reason: 'Locked (kept when applying presets)' });
      }

      if (badges.length) {
        const titleWrap = wrap.querySelector('.label-title-wrap') || wrap.querySelector('.label-row');
        if (titleWrap) {
          badges.forEach(item => {
            const b = document.createElement('span');
            b.className = 'ag-ignored-badge is-' + item.status;
            b.textContent = item.text;
            b.title = item.reason;
            titleWrap.appendChild(b);
          });
        }
        const effBadge = badges.find(x => x.effectiveValue && (x.status === 'overridden' || x.status === 'ignored' || x.status === 'rewritten'));
        if (effBadge) {
          const note = document.createElement('div');
          note.className = 'ag-field-override-note';
          note.innerHTML = `<span>↳ Using: <strong>${escapeHtml(effBadge.effectiveValue)}</strong></span>` +
            (effBadge.targetSection ? ` <button type="button" class="ag-note-jump-btn" data-jump-sec="${escapeHtml(effBadge.targetSection)}">Edit</button>` : '');
          note.querySelector('.ag-note-jump-btn')?.addEventListener('click', () => {
            api?.goSection?.(effBadge.targetSection);
            setTimeout(syncIgnoredOptionIndicators, 40);
          });
          const lblRow = wrap.querySelector('.label-row');
          if (lblRow && lblRow.nextSibling) wrap.insertBefore(note, lblRow.nextSibling);
          else wrap.appendChild(note);
        }
        const hasDrop = badges.some(x => x.status === 'ignored' || x.status === 'overridden');
        const hasRewrite = badges.some(x => x.status === 'rewritten');
        if (hasDrop) {
          wrap.classList.add('ag-field-ignored');
          secIssues.push({ label: lblText, badge: badges.find(x => x.status === 'ignored' || x.status === 'overridden') });
          if (wrap.closest('.fine-tune-grid')) hiddenFtCount++;
        } else if (hasRewrite) {
          wrap.classList.add('ag-field-rewritten');
          secIssues.push({ label: lblText, badge: badges.find(x => x.status === 'rewritten') });
          if (wrap.closest('.fine-tune-grid')) hiddenFtCount++;
        }
      }
    });

    // 1b. Fine-tune drawer summary badge if overridden/ignored fields sit inside it
    if (hiddenFtCount > 0) {
      const ftSum = document.querySelector('.fine-tune-drawer .fine-tune-summary');
      if (ftSum) {
        const fb = document.createElement('span');
        fb.className = 'fine-tune-override-badge';
        fb.textContent = `⚡ ${hiddenFtCount} affected inside`;
        ftSum.appendChild(fb);
      }
    }

    // 2. Section-level summary banner (auto-opened when fields are ignored or overridden!)
    if (secIssues.length > 0) {
      const stepCard = document.getElementById('stepCard');
      const fieldsEl = document.getElementById('fields');
      if (stepCard && fieldsEl) {
        const nIgn = secIssues.filter(x => x.badge.status === 'ignored').length;
        const nOv = secIssues.filter(x => x.badge.status === 'overridden').length;
        const nRw = secIssues.filter(x => x.badge.status === 'rewritten').length;
        const summary = [
          nIgn ? `${nIgn} ignored` : '',
          nOv ? `${nOv} overridden` : '',
          nRw ? `${nRw} rewritten` : ''
        ].filter(Boolean).join(' · ');
        const banner = document.createElement('details');
        banner.id = 'agSecOverrideBanner';
        banner.className = 'ag-sec-override-banner';
        if (nIgn + nOv > 0) banner.open = true;
        banner.innerHTML = `<summary>⚡ <strong>${summary}</strong> in this section <small>(toggle details)</small></summary>` +
          `<div class="ag-sec-ov-list">${secIssues.map(x => `<div><strong>${escapeHtml(x.label)}</strong>: ${escapeHtml(x.badge.reason)}${x.badge.effectiveValue ? ` → <em>${escapeHtml(x.badge.effectiveValue)}</em>` : ''}</div>`).join('')}</div>`;
        fieldsEl.parentElement.insertBefore(banner, fieldsEl);
      }
    }

    // 3. Mark Negative / Exclusion inputs when Flux adapter is active or Scene overrides Exclusions
    const negInput = document.getElementById('extraNegInput') || document.getElementById('negative');
    if (negInput) {
      const negHost = negInput.closest('.field') || negInput.parentElement;
      if (isFlux) {
        const b = document.createElement('span');
        b.className = 'ag-ignored-badge is-flux';
        b.textContent = '⚠ Ignored by Flux';
        negHost?.insertBefore(b, negInput);
        negHost?.classList.add('ag-field-ignored');
      } else if (sceneApplies && ov?.exclusions) {
        const b = document.createElement('span');
        b.className = 'ag-ignored-badge is-override';
        b.textContent = '⚡ Replaces studio exclusions';
        negHost?.insertBefore(b, negInput);
      }
    }

    // 4. Mark Custom Direction textarea when Scene overrides custom direction
    const customDir = document.getElementById('customDirInput') || document.getElementById('customDirection');
    if (customDir && sceneApplies && ov?.custom) {
      const cdHost = customDir.closest('.field') || customDir.parentElement;
      const b = document.createElement('span');
      b.className = 'ag-ignored-badge is-override';
      b.textContent = '⚡ Overridden by Scene';
      cdHost?.insertBefore(b, customDir);
      cdHost?.classList.add('ag-field-ignored');
    }

    // 5. Mark "Avoid" negative chips row in Creative Controls when Flux is active
    document.querySelectorAll('#agFeaturesDrawer .ag-feat-row').forEach(row => {
      const t = row.querySelector('.ag-feat-title');
      if (!t || !/avoid/i.test(t.textContent)) return;
      row.classList.toggle('ag-field-ignored', isFlux);
      if (isFlux) {
        const b = document.createElement('span');
        b.className = 'ag-ignored-badge is-flux';
        b.textContent = 'Ignored by Flux';
        const strip = row.querySelector('.ag-chip-strip');
        if (strip && strip.parentElement) strip.parentElement.insertBefore(b, strip);
        else row.appendChild(b);
      }
    });

    // 6. Mark "Copy exclusions only" button when Flux is active
    const copyNegBtn = document.getElementById('copyNegative');
    if (copyNegBtn) {
      copyNegBtn.title = isFlux ? 'Flux ignores negative prompts (switch to Raw/SDXL/Midjourney to use exclusions)' : '';
      copyNegBtn.style.opacity = isFlux ? '0.55' : '';
    }
  }

  // --- Global Keyboard Shortcuts ---
  function bindGlobalShortcuts() {
    if (root.__agToolsKeysBound) return;
    root.__agToolsKeysBound = true;
    document.addEventListener('keydown', (e) => {
      const tag = (e.target?.tagName || '').toUpperCase();
      const inEditable = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable;

      if (e.key === 'Escape') {
        ['agDiffModal', 'agVariationsModal', 'agPinsModal', 'agShortcutsModal', 'agIdentityModal', 'agParserModal'].forEach(id => {
          const m = document.getElementById(id);
          if (m && m.classList.contains('open')) {
            if (typeof m._agClose === 'function') m._agClose();
            else {
              m.classList.remove('open');
              document.getElementById(id.replace(/Modal$/, 'Backdrop'))?.classList.remove('open');
            }
          }
        });
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'c') {
        const txt = document.getElementById('prompt')?.value || '';
        if (txt) { e.preventDefault(); copyText(txt, 'Copied formatted prompt.'); }
        return;
      }

      if (inEditable) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        const api = getApi();
        if (!api) return;
        if (e.shiftKey) {
          if (api.redo?.()) e.preventDefault();
        } else {
          if (api.undo?.()) e.preventDefault();
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        const api = getApi();
        if (api?.redo?.()) e.preventDefault();
        return;
      }
      if (e.key === '?') {
        e.preventDefault();
        openShortcutsModal();
        return;
      }
      if ((e.key === '[' || e.key === ']') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const api = getApi();
        const secs = api?.getSections?.() || [];
        if (!secs.length) return;
        const cur = api.ctx?.getActiveSection?.();
        const i = secs.findIndex(s => s.id === cur);
        if (i >= 0) {
          const next = e.key === ']' ? (i + 1) % secs.length : (i - 1 + secs.length) % secs.length;
          api.goSection?.(secs[next].id);
        }
      }
    });
  }

  function registerPwa() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  function init() {
    bindGlobalShortcuts();
    mountToolsUI();
    registerPwa();
  }

  function getActiveProTransformLabels() {
    const out = [];
    if (activeAdapter && activeAdapter !== 'raw') {
      const lbl = ADAPTERS.find(a => a.id === activeAdapter)?.label || activeAdapter;
      out.push(`Format: ${lbl}`);
    }
    if (tightenOn) out.push('Tighten');
    if (isIdentityEnabled()) out.push('Identity');
    const featLabels = root.AfterglowFeatures?.getActiveProLabels?.() || [];
    return out.concat(featLabels);
  }

  function syncProActivePill() {
    let pill = document.getElementById('agProActivePill');
    const labels = getActiveProTransformLabels();
    if (!labels.length) {
      if (pill) pill.classList.add('hidden');
      return;
    }
    if (!pill) {
      const metaEl = document.querySelector('.preview-body .prompt-meta');
      if (!metaEl) return;
      pill = document.createElement('button');
      pill.type = 'button';
      pill.id = 'agProActivePill';
      pill.className = 'ag-pro-active-pill';
      pill.title = 'Hidden Pro transforms are active on this prompt — click to switch to Pro Mode';
      pill.addEventListener('click', () => {
        if (root.AfterglowShell?.applyUiMode) root.AfterglowShell.applyUiMode('pro');
      });
      metaEl.parentElement.insertBefore(pill, metaEl);
    }
    pill.classList.remove('hidden');
    pill.textContent = `⚙ Pro active: ${labels.slice(0, 3).join(' · ')}${labels.length > 3 ? ` +${labels.length - 3}` : ''}`;
  }

  root.AfterglowTools = {
    init,
    registerLayer,
    runPipeline,
    formatPrompt,
    compressPrompt,
    computeWordDiff,
    analyzePromptHealth,
    buildIdentityText,
    getActiveProTransformLabels,
    syncProActivePill,
    syncIgnoredOptionIndicators,
    openDiffModal,
    openVariationsModal,
    openPinsModal,
    openShortcutsModal,
    openIdentityModal,
    applyDisplayTransform,
    getActiveAdapter: () => activeAdapter,
    getRawPrompt: () => lastRawPrompt
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
