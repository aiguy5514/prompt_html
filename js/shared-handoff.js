/* ==========================================================================
   AFTERGLOW CROSS-STUDIO LOOK HANDOFF (js/shared-handoff.js)
   Serializes portable look attributes (haircut, color, moisture, ratio,
   custom direction, negative) and hydrates them in another studio via #handoff=1.
   ========================================================================== */
(function (root) {
  'use strict';

  const HANDOFF_KEY = 'afterglow_handoff_v1';
  const MAX_AGE_MS = 10 * 60 * 1000;

  const STUDIO_LIST = [
    { file: 'photoshoot.html', label: '📸 Photoshoot' },
    { file: 'salon.html', label: '💈 Salon & Barbershop' },
    { file: 'tattoo.html', label: '🖋️ Tattoo Studio' },
    { file: 'makeup_spa.html', label: '💄 Makeup & Spa' },
    { file: 'video.html', label: '🎬 Video Director' },
    { file: 'storyboard.html', label: '🎞️ Storyboard Sequencer' },
    { file: 'romance.html', label: '💕 Romance' },
    { file: 'gym.html', label: '🏋️ Gym & Fitness' },
    { file: 'beach_resort.html', label: '🏖️ Beach & Resort' },
    { file: 'transformation.html', label: '🪞 Before / After' },
    { file: 'image_doctor.html', label: '🔬 Image Doctor' }
  ];

  const escapeHtml = (s) => root.AfterglowUtils.escapeHtml(s);

  function escSel(v) {
    const s = String(v ?? '');
    return (typeof CSS !== 'undefined' && typeof CSS.escape === 'function')
      ? CSS.escape(s)
      : s.replace(/["\\]/g, '\\$&');
  }

  function getCurrentPageFile() {
    return (location.pathname.split('/').pop() || 'photoshoot.html').split('?')[0];
  }

  function getStudioLabel(file) {
    const found = STUDIO_LIST.find(s => s.file === file);
    return found ? found.label : file.replace('.html', '');
  }

  function openAncestorDetails(node) {
    let cur = node ? node.parentElement : null;
    while (cur) {
      if (cur.tagName === 'DETAILS' && !cur.open) cur.open = true;
      cur = cur.parentElement;
    }
  }

  function readVisibleFields() {
    const out = {};
    document.querySelectorAll('#fields .field, #fineTuneArea .field, .step-card .field').forEach(field => {
      const lbl = field.querySelector('.label-row label, :scope > label');
      const label = lbl ? lbl.textContent.trim() : '';
      if (!label) return;

      const trigger = field.querySelector('.select-trigger, .custom-select-trigger');
      const sel = field.querySelector('select');
      let val = '';
      if (trigger) {
        const cur = trigger.querySelector('.current');
        val = (cur ? cur.textContent : trigger.textContent).replace(/[▾▼⌄]$/, '').trim();
      } else if (sel && sel.selectedIndex >= 0) {
        val = (sel.options[sel.selectedIndex]?.textContent || sel.value || '').trim();
      }
      if (val && !/^keep reference/i.test(val)) {
        out[label] = val;
      }
    });
    return out;
  }

  function readStudioCoreValues() {
    const activeApi = (root.AfterglowEngine && typeof root.AfterglowEngine.getActive === 'function' && root.AfterglowEngine.getActive())
      || root.AfterglowStudio || null;
    if (activeApi && typeof activeApi.getValues === 'function') {
      try {
        const vals = activeApi.getValues() || {};
        const out = {};
        Object.entries(vals).forEach(([k, v]) => {
          const lbl = typeof v === 'object' && v !== null ? (v.label || '') : String(v || '');
          if (lbl && !/^keep reference/i.test(lbl)) out[k] = lbl;
        });
        if (Object.keys(out).length) return out;
      } catch (e) {}
    }
    return {};
  }

  function captureLook() {
    const page = getCurrentPageFile();
    const activeApi = (root.AfterglowEngine && typeof root.AfterglowEngine.getActive === 'function' && root.AfterglowEngine.getActive())
      || root.AfterglowStudio || null;
    const activeRatio = document.querySelector('.ratio-chip.active')?.dataset?.ratio || '';
    const customDirEl = document.getElementById('customDirInput') || document.getElementById('customDirection');
    const negEl = document.getElementById('extraNegInput') || document.getElementById('negative');
    const customDir = customDirEl ? (customDirEl.value || '') : (activeApi?.ctx?.getCustomDirection?.() || '');
    const negative = negEl ? (negEl.value || '') : (activeApi?.ctx?.getExtraNegative?.() || '');
    const summaryChips = Array.from(document.querySelectorAll('#summary .chip, #summary span'))
      .map(el => el.textContent.trim())
      .filter(Boolean)
      .slice(0, 8);

    const visible = readVisibleFields();
    const coreVals = readStudioCoreValues();
    const moisture = (typeof activeApi?.ctx?.getMoisture === 'function' ? activeApi.ctx.getMoisture() : '') || '';

    const payload = {
      version: 1,
      timestamp: Date.now(),
      sourceFile: page,
      sourceLabel: getStudioLabel(page),
      aspectRatio: activeRatio,
      moisture,
      customDirection: customDir,
      negative,
      visibleFields: visible,
      coreValues: coreVals,
      summaryChips
    };

    try {
      localStorage.setItem(HANDOFF_KEY, JSON.stringify(payload));
    } catch (e) {}
    return payload;
  }

  function sendToStudio(targetFile) {
    if (!targetFile) return;
    captureLook();
    location.href = `${targetFile}#handoff=1`;
  }

  function fuzzyMatchOption(fieldEl, targetText) {
    if (!targetText) return false;
    const norm = targetText.toLowerCase().trim();
    const tokens = norm.split(/[\s,/()-]+/).filter(t => t.length >= 3);

    // 1. Custom select (.choice)
    const choices = Array.from(fieldEl.querySelectorAll('.custom-select .choice'))
      .filter(c => !c.classList.contains('ag-opt-blocked'));
    if (choices.length) {
      let best = choices.find(c => c.textContent.trim().toLowerCase() === norm);
      if (!best && tokens.length) {
        let bestScore = 0;
        for (const c of choices) {
          const txt = c.textContent.toLowerCase();
          const score = tokens.filter(t => txt.includes(t)).length;
          if (score > bestScore && score >= Math.min(2, tokens.length)) {
            bestScore = score;
            best = c;
          }
        }
      }
      if (best) {
        best.click();
        return true;
      }
    }

    // 2. Native <select>
    const sel = fieldEl.querySelector('select');
    if (sel) {
      const opts = Array.from(sel.options);
      let idx = opts.findIndex(o => o.textContent.trim().toLowerCase() === norm);
      if (idx < 0 && tokens.length) {
        let bestScore = 0;
        opts.forEach((o, i) => {
          const txt = o.textContent.toLowerCase();
          const score = tokens.filter(t => txt.includes(t)).length;
          if (score > bestScore && score >= Math.min(2, tokens.length)) {
            bestScore = score;
            idx = i;
          }
        });
      }
      if (idx >= 0) {
        sel.selectedIndex = idx;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }
    }
    return false;
  }

  function showHandoffBanner(sourceLabel, appliedCount, undoFn) {
    const builder = document.querySelector('.builder') || document.querySelector('main');
    if (!builder) return;
    const existing = document.getElementById('agHandoffBanner');
    if (existing) existing.remove();

    const banner = document.createElement('div');
    banner.className = 'ag-handoff-banner';
    banner.id = 'agHandoffBanner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');
    banner.innerHTML = `
      <div>
        <strong>↗ Loaded look from ${escapeHtml(sourceLabel)}</strong>
        <span>${appliedCount ? `Matched ${appliedCount} setting(s) and carried over your notes.` : 'Carried over your look notes, ratio, and exclusions.'}</span>
      </div>
      <div class="ag-handoff-banner-actions">
        <button type="button" class="btn btn-quiet btn-small" id="agHandoffUndoBtn">Undo</button>
        <button type="button" class="btn btn-quiet btn-small" id="agHandoffCloseBtn" aria-label="Dismiss handoff banner">✕</button>
      </div>
    `;
    builder.insertBefore(banner, builder.firstChild);

    document.getElementById('agHandoffUndoBtn')?.addEventListener('click', () => {
      if (typeof undoFn === 'function') undoFn();
      banner.remove();
    });
    document.getElementById('agHandoffCloseBtn')?.addEventListener('click', () => banner.remove());
  }

  function findRealOptMatch(opts, target) {
    if (!Array.isArray(opts) || !opts.length || target == null) return null;
    const str = String(target).trim();
    if (!str) return null;
    const lower = str.toLowerCase();
    return opts.find(x => x.label === str)
      || opts.find(x => x.label && x.label.trim().toLowerCase() === lower)
      || opts.find(x => x.text && x.text.trim().toLowerCase() === lower)
      || (lower.length >= 4 ? opts.find(x => {
          const xLbl = (x.label || '').trim().toLowerCase();
          return xLbl.length >= 4 && (xLbl.includes(lower) || lower.includes(xLbl));
        }) : null)
      || null;
  }

  function applyPendingHandoff(attempt = 0) {
    if (!location.hash.includes('handoff=1')) return;
    const activeApi = (root.AfterglowEngine && typeof root.AfterglowEngine.getActive === 'function' && root.AfterglowEngine.getActive())
      || root.AfterglowStudio || null;
    const hasDomFields = document.querySelectorAll('#fields .field, #fineTuneArea .field, .step-card .field').length > 0;
    if (!activeApi && !hasDomFields && attempt < 15) {
      setTimeout(() => applyPendingHandoff(attempt + 1), 100);
      return;
    }

    let payload = null;
    try {
      const raw = localStorage.getItem(HANDOFF_KEY);
      if (raw) payload = JSON.parse(raw);
      localStorage.removeItem(HANDOFF_KEY);
    } catch (e) {}

    // Clean hash so manual reloads don't re-trigger
    try {
      const rawHash = location.hash.replace(/^#/, '');
      const parts = rawHash.split('&').filter(p => p && p !== 'handoff=1');
      history.replaceState(null, '', location.pathname + location.search + (parts.length ? '#' + parts.join('&') : ''));
    } catch (e) {}

    if (!payload || !payload.timestamp || (Date.now() - payload.timestamp > MAX_AGE_MS)) return;

    const customEl = document.getElementById('customDirInput') || document.getElementById('customDirection');
    const negEl = document.getElementById('extraNegInput') || document.getElementById('negative');
    const prevCustom = customEl ? customEl.value : (activeApi?.ctx?.getCustomDirection?.() || '');
    const prevNeg = negEl ? negEl.value : (activeApi?.ctx?.getExtraNegative?.() || '');
    const prevRatio = document.querySelector('.ratio-chip.active')?.dataset?.ratio || '';
    const prevEngineValues = activeApi && typeof activeApi.getValues === 'function'
      ? { ...(activeApi.getValues() || {}) }
      : null;

    activeApi?.pushUndoSnapshot?.();
    let appliedCount = 0;

    // 1. Match aspect ratio
    if (payload.aspectRatio) {
      const chip = document.querySelector(`.ratio-chip[data-ratio="${escSel(payload.aspectRatio)}"]`);
      if (chip) {
        chip.click();
        appliedCount++;
      }
    }
    if (payload.moisture && typeof activeApi?.ctx?.setMoisture === 'function') {
      try {
        activeApi.ctx.setMoisture(payload.moisture);
        appliedCount++;
      } catch (e) {}
    }

    // 2. Match visible fields by label similarity (or via AfterglowEngine active studio fields across tabs)
    const sourceEntries = { ...(payload.coreValues || {}), ...(payload.visibleFields || {}) };
    const portableKeys = ['haircut', 'hairstyle', 'hair color', 'hair texture', 'hair length', 'fringe', 'parting', 'color', 'lighting', 'makeup', 'mood', 'accessories', 'outfit', 'moisture', 'veil', 'expression'];
    const fieldEls = Array.from(document.querySelectorAll('#fields .field, #fineTuneArea .field, .step-card .field'));
    const unmappedSummary = [];
    const engineFields = activeApi && typeof activeApi.getFields === 'function' ? activeApi.getFields() : null;
    const enginePatch = {};
    const matchedTargets = new Set();

    const categoryFilterIds = new Set();
    if (engineFields) {
      Object.values(engineFields).forEach(def => {
        if (def?.categoryField) categoryFilterIds.add(def.categoryField);
      });
    }
    const resolveFieldLabel = (def, fallback) => {
      const raw = typeof def?.label === 'function' ? def.label() : def?.label;
      return String(raw || fallback || '');
    };
    const isCategoryFilterField = (fid) => {
      const def = engineFields?.[fid];
      const fLbl = resolveFieldLabel(def, fid).toLowerCase();
      return fid.endsWith('Category') || def?.kind === 'cat' || categoryFilterIds.has(fid) || /category|family/i.test(fLbl);
    };
    const engineCandidateFids = engineFields
      ? Object.keys(engineFields).filter(fid => !isCategoryFilterField(fid) && Array.isArray(engineFields[fid]?.opts) && engineFields[fid].opts.length > 0)
      : [];
    const HAIR_FIELD_IDS = ['hair', 'haircut', 'salonHaircut', 'tattooHair', 'prepHair', 'vidHair', 'sbHair', 'gymHair', 'beachHair', 'tfAfterHair', 'romanceHair'];
    const CROSS_STUDIO_GROUPS = [
      HAIR_FIELD_IDS,
      ['hairColor', 'sbHairColor'],
      ['hairTexture', 'salonHairTexture'],
      ['hairLength'],
      ['lighting', 'salonLighting', 'gymLighting', 'beachLighting', 'prepLighting', 'tattooLighting', 'tfLighting', 'romanceLighting', 'sbGlobalLight', 'vidLightingShift'],
      ['makeup', 'tfAfterMakeup', 'romanceMakeup'],
      ['accessories', 'beachAccessory'],
      ['outfit', 'tfAfterOutfit', 'beachOutfit', 'gymOutfit', 'prepOutfit', 'romanceOutfit', 'sbOutfit', 'vidOutfit'],
      ['expression', 'salonExpression', 'prepExpression', 'romanceExpression', 'beachExpression', 'gymExpression', 'tattooExpression', 'tfExpressionShift'],
      ['hairFaceCoverage', 'salonFaceHairCoverage', 'prepHairFaceCoverage', 'gymHairFaceCoverage', 'beachHairFaceCoverage', 'romanceHairFaceCoverage', 'tattooHairFaceCoverage', 'sbVeil', 'tfHairFaceCoverage', 'vidHairFaceCoverage']
    ];
    const findEngineFieldMatch = (kLow) => {
      if (!engineCandidateFids.length) return null;
      const exact = engineCandidateFids.find(fid => {
        const fLbl = resolveFieldLabel(engineFields[fid], '').trim().toLowerCase();
        return fid.toLowerCase() === kLow || (fLbl && fLbl === kLow);
      });
      if (exact) return exact;
      if (kLow === 'hair' || kLow === 'haircut' || kLow === 'hairstyle') {
        const hairMatch = HAIR_FIELD_IDS.find(hf => engineCandidateFids.includes(hf));
        if (hairMatch) return hairMatch;
      }
      for (const grp of CROSS_STUDIO_GROUPS) {
        if (grp.some(g => g.toLowerCase() === kLow)) {
          const hit = grp.find(g => engineCandidateFids.includes(g));
          if (hit) return hit;
        }
      }
      if (kLow.length < 3) return null;
      const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const kRe = new RegExp(`\\b${escRe(kLow)}\\b`, 'i');
      return engineCandidateFids.find(fid => {
        const fLbl = resolveFieldLabel(engineFields[fid], fid).trim().toLowerCase();
        if (fLbl.length < 3) return false;
        const fRe = new RegExp(`\\b${escRe(fLbl)}\\b`, 'i');
        return kRe.test(fLbl) || fRe.test(kLow);
      }) || null;
    };

    const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    Object.entries(sourceEntries).forEach(([k, val]) => {
      if (!val || typeof val !== 'string') return;
      const kLow = k.toLowerCase();
      if (k.endsWith('Category') || /category|family/i.test(kLow)) return;
      const kRe = kLow.length >= 3 ? new RegExp(`\\b${escRe(kLow)}\\b`, 'i') : null;
      const targetField = fieldEls.find(f => {
        const csId = f.querySelector('.custom-select')?.dataset?.id || f.dataset?.fieldId || '';
        if (csId && isCategoryFilterField(csId)) return false;
        const lbl = (f.querySelector('.label-row label, :scope > label')?.textContent || '').trim().toLowerCase();
        if (!lbl || /category|family/i.test(lbl)) return false;
        if (lbl === kLow) return true;
        if (!kRe || lbl.length < 3) return false;
        const fRe = new RegExp(`\\b${escRe(lbl)}\\b`, 'i');
        return kRe.test(lbl) || fRe.test(kLow);
      });
      if (targetField) {
        const tfKey = targetField.querySelector('.custom-select')?.dataset?.id || targetField.dataset?.fieldId || targetField.querySelector('label')?.textContent || '';
        if (matchedTargets.has(tfKey)) return;
        if (fuzzyMatchOption(targetField, val)) {
          matchedTargets.add(tfKey);
          openAncestorDetails(targetField);
          appliedCount++;
          return;
        }
      }
      if (engineFields && typeof activeApi.setValues === 'function') {
        const matchedFid = findEngineFieldMatch(kLow);
        if (matchedFid && matchedTargets.has(matchedFid)) return;
        const matchedOpt = matchedFid ? findRealOptMatch(engineFields[matchedFid].opts, val) : null;
        if (matchedFid && matchedOpt) {
          matchedTargets.add(matchedFid);
          enginePatch[matchedFid] = matchedOpt;
          appliedCount++;
        } else if (portableKeys.some(pk => kLow.includes(pk))) {
          unmappedSummary.push(`${k}: ${val}`);
        }
      } else if (portableKeys.some(pk => kLow.includes(pk))) {
        unmappedSummary.push(`${k}: ${val}`);
      }
    });
    if (activeApi && Object.keys(enginePatch).length && typeof activeApi.setValues === 'function') {
      activeApi.setValues(enginePatch);
    }

    // 3. Carry over customDirection & unmapped portable look context
    const additions = [];
    if (payload.customDirection && payload.customDirection.trim()) {
      additions.push(payload.customDirection.trim());
    }
    const cleanPromptText = (s) => String(s ?? '').replace(/^[^\p{L}\p{N}]+/gu, '').replace(/\s+/g, ' ').trim();
    if (unmappedSummary.length) {
      additions.push(unmappedSummary.slice(0, 4).map(cleanPromptText).filter(Boolean).join('; '));
    } else if (!appliedCount && payload.summaryChips && payload.summaryChips.length) {
      additions.push(payload.summaryChips.slice(0, 4).map(cleanPromptText).filter(Boolean).join(' · '));
    }
    let needsBuildPrompt = false;
    if (additions.length) {
      const nextCustom = prevCustom ? `${prevCustom}\n${additions.join('\n')}` : additions.join('\n');
      if (customEl) {
        customEl.value = nextCustom;
        customEl.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (typeof activeApi?.ctx?.setCustomDirection === 'function') {
        activeApi.ctx.setCustomDirection(nextCustom);
        needsBuildPrompt = true;
      }
    }

    if (payload.negative && payload.negative.trim() && !prevNeg.includes(payload.negative.trim())) {
      const nextNeg = prevNeg ? `${prevNeg}, ${payload.negative.trim()}` : payload.negative.trim();
      if (negEl) {
        negEl.value = nextNeg;
        negEl.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (typeof activeApi?.ctx?.setExtraNegative === 'function') {
        activeApi.ctx.setExtraNegative(nextNeg);
        needsBuildPrompt = true;
      }
    }

    if (needsBuildPrompt && typeof activeApi?.buildPrompt === 'function') {
      activeApi.buildPrompt();
    }

    showHandoffBanner(payload.sourceLabel || 'previous studio', appliedCount, () => {
      let undoBuild = false;
      if (prevEngineValues && activeApi && typeof activeApi.setValues === 'function') {
        activeApi.setValues(prevEngineValues);
        undoBuild = true;
      }
      if (customEl) {
        customEl.value = prevCustom;
        customEl.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (typeof activeApi?.ctx?.setCustomDirection === 'function') {
        activeApi.ctx.setCustomDirection(prevCustom);
        undoBuild = true;
      }
      if (negEl) {
        negEl.value = prevNeg;
        negEl.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (typeof activeApi?.ctx?.setExtraNegative === 'function') {
        activeApi.ctx.setExtraNegative(prevNeg);
        undoBuild = true;
      }
      if (undoBuild && typeof activeApi?.buildPrompt === 'function') {
        activeApi.buildPrompt();
      }
      if (prevRatio) {
        document.querySelector(`.ratio-chip[data-ratio="${escSel(prevRatio)}"]`)?.click();
      } else {
        document.querySelectorAll('.ratio-chip.active').forEach(c => c.classList.remove('active'));
        if (activeApi?.ctx?.cfg?.onRatioChange) {
          try { activeApi.ctx.cfg.onRatioChange('', activeApi.ctx); } catch (e) {}
        }
        if (prevEngineValues && Object.prototype.hasOwnProperty.call(prevEngineValues, 'aspect') && typeof activeApi?.setValues === 'function') {
          activeApi.setValues({ aspect: prevEngineValues.aspect });
        }
      }
    });
  }

  root.AfterglowHandoff = {
    STUDIO_LIST,
    getCurrentPageFile,
    captureLook,
    sendToStudio,
    applyPendingHandoff
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(applyPendingHandoff, 120));
  } else {
    setTimeout(applyPendingHandoff, 120);
  }
})(window);
