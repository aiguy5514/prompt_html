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
    { file: 'storyboard.html', label: '🎞️ Storyboarder' },
    { file: 'romance.html', label: '💕 Romance' },
    { file: 'gym.html', label: '🏋️ Gym & Fitness' },
    { file: 'beach_resort.html', label: '🏖️ Beach & Resort' },
    { file: 'transformation.html', label: '🪞 Before / After' },
    { file: 'image_doctor.html', label: '🔬 Image Doctor' }
  ];

  function getCurrentPageFile() {
    return (location.pathname.split('/').pop() || 'photoshoot.html').split('?')[0];
  }

  function getStudioLabel(file) {
    const found = STUDIO_LIST.find(s => s.file === file);
    return found ? found.label : file.replace('.html', '');
  }

  function readVisibleFields() {
    const out = {};
    document.querySelectorAll('#fields .field, .step-card .field').forEach(field => {
      const lbl = field.querySelector('.label-row label, :scope > label');
      const label = lbl ? lbl.textContent.trim() : '';
      if (!label) return;

      const trigger = field.querySelector('.custom-select-trigger');
      const sel = field.querySelector('select');
      let val = '';
      if (trigger) {
        val = trigger.textContent.replace(/[▾▼]$/, '').trim();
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
    if (!window.AfterglowStudio) return {};
    try {
      const mode = typeof window.AfterglowStudio.getMode === 'function' ? window.AfterglowStudio.getMode() : 'photoshoot';
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.includes('afterglow') && (k.includes(mode) || k.includes('studio'))) {
          const raw = localStorage.getItem(k);
          if (!raw || raw[0] !== '{') continue;
          const parsed = JSON.parse(raw);
          if (parsed && parsed.v && typeof parsed.v === 'object') {
            return parsed.v;
          }
        }
      }
    } catch (e) {}
    return {};
  }

  function captureLook() {
    const page = getCurrentPageFile();
    const activeRatio = document.querySelector('.ratio-chip.active')?.dataset?.ratio || '';
    const customDir = document.getElementById('customDirection')?.value || '';
    const negative = document.getElementById('negative')?.value || '';
    const summaryChips = Array.from(document.querySelectorAll('#summary .chip, #summary span'))
      .map(el => el.textContent.trim())
      .filter(Boolean)
      .slice(0, 8);

    const visible = readVisibleFields();
    const coreVals = readStudioCoreValues();

    const payload = {
      version: 1,
      timestamp: Date.now(),
      sourceFile: page,
      sourceLabel: getStudioLabel(page),
      aspectRatio: activeRatio,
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
    const choices = Array.from(fieldEl.querySelectorAll('.custom-select .choice'));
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
    banner.innerHTML = `
      <div>
        <strong>↗ Loaded look from ${sourceLabel}</strong>
        <span>${appliedCount ? `Matched ${appliedCount} setting(s) and carried over your notes.` : 'Carried over your look notes, ratio, and exclusions.'}</span>
      </div>
      <div class="ag-handoff-banner-actions">
        <button type="button" class="btn btn-quiet btn-small" id="agHandoffUndoBtn">Undo</button>
        <button type="button" class="btn btn-quiet btn-small" id="agHandoffCloseBtn">✕</button>
      </div>
    `;
    builder.insertBefore(banner, builder.firstChild);

    document.getElementById('agHandoffUndoBtn')?.addEventListener('click', () => {
      if (typeof undoFn === 'function') undoFn();
      banner.remove();
    });
    document.getElementById('agHandoffCloseBtn')?.addEventListener('click', () => banner.remove());
  }

  function applyPendingHandoff() {
    if (!location.hash.includes('handoff=1')) return;
    let payload = null;
    try {
      const raw = localStorage.getItem(HANDOFF_KEY);
      if (raw) payload = JSON.parse(raw);
    } catch (e) {}

    // Clean hash so manual reloads don't re-trigger
    try {
      const cleanHash = location.hash.replace(/#?handoff=1&?/, '').replace(/^&/, '');
      history.replaceState(null, '', location.pathname + location.search + (cleanHash ? '#' + cleanHash : ''));
    } catch (e) {}

    if (!payload || !payload.timestamp || (Date.now() - payload.timestamp > MAX_AGE_MS)) return;

    const customEl = document.getElementById('customDirection');
    const negEl = document.getElementById('negative');
    const prevCustom = customEl ? customEl.value : '';
    const prevNeg = negEl ? negEl.value : '';
    const prevRatio = document.querySelector('.ratio-chip.active')?.dataset?.ratio || '';

    let appliedCount = 0;

    // 1. Match aspect ratio
    if (payload.aspectRatio) {
      const chip = document.querySelector(`.ratio-chip[data-ratio="${payload.aspectRatio}"]`);
      if (chip) {
        chip.click();
        appliedCount++;
      }
    }

    // 2. Match visible fields by label similarity
    const sourceEntries = { ...(payload.coreValues || {}), ...(payload.visibleFields || {}) };
    const portableKeys = ['haircut', 'hairstyle', 'hair color', 'color', 'lighting', 'makeup', 'mood', 'accessories'];
    const fieldEls = Array.from(document.querySelectorAll('#fields .field, .step-card .field'));
    const unmappedSummary = [];

    Object.entries(sourceEntries).forEach(([k, val]) => {
      if (!val || typeof val !== 'string') return;
      const kLow = k.toLowerCase();
      const targetField = fieldEls.find(f => {
        const lbl = f.querySelector('.label-row label, :scope > label')?.textContent?.toLowerCase() || '';
        return lbl && (lbl === kLow || lbl.includes(kLow) || kLow.includes(lbl));
      });
      if (targetField && fuzzyMatchOption(targetField, val)) {
        appliedCount++;
      } else if (portableKeys.some(pk => kLow.includes(pk))) {
        unmappedSummary.push(`${k}: ${val}`);
      }
    });

    // 3. Carry over customDirection & unmapped portable look context
    if (customEl) {
      const additions = [];
      if (payload.customDirection && payload.customDirection.trim()) {
        additions.push(payload.customDirection.trim());
      }
      if (unmappedSummary.length) {
        additions.push(`[From ${payload.sourceLabel}] ${unmappedSummary.slice(0, 4).join('; ')}`);
      } else if (!appliedCount && payload.summaryChips && payload.summaryChips.length) {
        additions.push(`[From ${payload.sourceLabel}] ${payload.summaryChips.slice(0, 4).join(' · ')}`);
      }
      if (additions.length) {
        customEl.value = prevCustom ? `${prevCustom}\n${additions.join('\n')}` : additions.join('\n');
        customEl.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }

    if (negEl && payload.negative && payload.negative.trim() && !negEl.value.includes(payload.negative.trim())) {
      negEl.value = prevNeg ? `${prevNeg}, ${payload.negative.trim()}` : payload.negative.trim();
      negEl.dispatchEvent(new Event('input', { bubbles: true }));
    }

    showHandoffBanner(payload.sourceLabel || 'previous studio', appliedCount, () => {
      if (customEl) {
        customEl.value = prevCustom;
        customEl.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (negEl) {
        negEl.value = prevNeg;
        negEl.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (prevRatio) {
        document.querySelector(`.ratio-chip[data-ratio="${prevRatio}"]`)?.click();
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
