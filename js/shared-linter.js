/* ==========================================================================
   AFTERGLOW LIVE PROMPT CONFLICT LINTER & PROACTIVE OPTION GUARD
   (js/shared-linter.js)
   1. Detects contradictory directives in the assembled prompt (excluding
      negatives/avoid clauses) and surfaces a compact status pill + drawer.
   2. Exposes getOptionConflict() and guards inline .custom-select menus and
      native <select> elements so conflicting options cannot be clicked.
   ========================================================================== */
(function (root) {
  'use strict';

  const splitPositiveNegative = (raw) => root.AfterglowUtils.splitPositiveNegative(raw, false);
  const isNegatedAt = (text, index) => root.AfterglowUtils.isNegatedAt(text, index);
  const escapeHtml = (s) => root.AfterglowUtils.escapeHtml(s);

  const COMPILED_CACHE = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  function getGlobalRe(p) {
    if (COMPILED_CACHE && COMPILED_CACHE.has(p)) return COMPILED_CACHE.get(p);
    const compiled = new RegExp(p.source, p.flags.includes('g') ? p.flags : p.flags + 'g');
    if (COMPILED_CACHE) COMPILED_CACHE.set(p, compiled);
    return compiled;
  }

  function findMatch(text, patterns) {
    for (const p of patterns) {
      const re = getGlobalRe(p);
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(text)) !== null) {
        if (!isNegatedAt(text, m.index)) {
          return m[0];
        }
        if (m[0].length === 0) re.lastIndex++;
      }
    }
    return null;
  }

  function pairRule(cfg) {
    return {
      id: cfg.id,
      severity: cfg.severity,
      title: cfg.title,
      detail: cfg.detail,
      fieldHints: cfg.fieldHints,
      pairs: cfg.pairs,
      check(pos) {
        for (const pair of cfg.pairs) {
          const a = findMatch(pos, pair.sideA);
          const b = findMatch(pos, pair.sideB);
          if (a && b) return { foundA: a, foundB: b };
        }
        return null;
      }
    };
  }

  const LINT_RULES = [
    pairRule({
      id: 'moisture-vs-dry',
      severity: 'warn',
      title: 'Wet hair vs. dry blow-dry finish',
      detail: 'The prompt describes soaked/wet hair alongside a dry blow-dry or heat-styled finish.',
      fieldHints: ['moisture', 'hair finish', 'styling'],
      pairs: [{
        sideA: [/\b(?:soaked|dripping\s+wet|water-clumped|wet\s+strand\s+physics|drenched\s+hair)\b/i],
        sideB: [/\b(?:fresh(?:ly)?\s+(?:salon\s+)?blow-?dry|blown-?out\s+salon\s+finish|flat[- ]ironed\s+sleek|dry\s+fluffy|bone-?dry)\b/i]
      }]
    }),
    pairRule({
      id: 'hair-length-vs-style',
      severity: 'warn',
      title: 'Ultra-short cut vs. long-hair styling',
      detail: 'A buzz/pixie cut conflicts with long cascading hair, waist-length waves, or long ponytail directives.',
      fieldHints: ['haircut', 'hairstyle', 'hair', 'ponytail', 'fringe'],
      pairs: [{
        sideA: [/\b(?:buzz\s*cut|closely\s+cropped\s+pixie|micro\s+pixie|shaved\s+head|0\.5\s*guard\s+buzz)\b/i],
        sideB: [/\b(?:waist[- ]length|mid[- ]back\s+length|long\s+cascading|flowing\s+down\s+her\s+back|high\s+ponytail|long\s+sleek\s+ponytail|long\s+braided\s+tail)\b/i]
      }]
    }),
    pairRule({
      id: 'veil-vs-direct-gaze',
      severity: 'warn',
      title: 'Heavy face veil/concealment vs. clear gaze or lip detail',
      detail: 'Heavy hair veil or face concealment may hide the eyes or lips targeted by expression/makeup cues.',
      fieldHints: ['veil', 'concealment', 'obfuscation', 'eye-line', 'gaze', 'lip', 'expression'],
      pairs: [{
        sideA: [/\b(?:(?:75%|80%|80[–-]85%|90%|95[–-]100%|100%)\s+of\s+(?:her\s+)?face\s+(?:hidden|covered|veiled)|80[–-]85%\s+UPPER-FACE\s+LOCKDOWN|95[–-]100%\s+FULL\s+SILHOUETTE|completely\s+obscur(?:ed|ing)\s+(?:her\s+)?face|full\s+face\s+concealment|opaque\s+face\s+mask)\b/i],
        sideB: [/\b(?:direct\s+eye\s+contact\s+with\s+the\s+lens|unobstructed\s+clear\s+eyes|classic\s+red\s+lip|glossy\s+lip\s+macro|playful\s+smirk\s+and\s+confident\s+eyes)\b/i]
      }]
    }),
    pairRule({
      id: 'framing-vs-fullbody',
      severity: 'warn',
      title: 'Close-up framing vs. full-body / footwear',
      detail: 'Tight close-up or macro framing may crop out footwear or full-body pose details.',
      fieldHints: ['framing', 'shot', 'camera', 'pose', 'footwear'],
      pairs: [{
        sideA: [/\b(?:close-up\s+beauty\s+portrait|extreme\s+close-up|tight\s+headshot|macro\s+detail\s+shot|framed\s+tightly\s+around\s+the\s+face)\b/i],
        sideB: [/\b(?:full[- ]body|head-to-toe|pointed-toe\s+pumps|strappy\s+(?:evening\s+)?heels|sneakers|barefoot\s+on\s+the\s+floor|ankles\s+and\s+feet)\b/i]
      }]
    }),
    pairRule({
      id: 'camera-angle-conflict',
      severity: 'warn',
      title: 'Conflicting camera angles',
      detail: 'Two opposing camera elevations (e.g. overhead top-down vs. low-angle upward) are combined.',
      fieldHints: ['angle', 'camera', 'framing'],
      pairs: [{
        sideA: [/\b(?:overhead\s+bird'?s[- ]eye|top[- ]down\s+flat[- ]lay|directly\s+from\s+above)\b/i],
        sideB: [/\b(?:low[- ]angle\s+looking\s+up|worm'?s[- ]eye\s+angle|shot\s+from\s+floor\s+level\s+upward)\b/i]
      }]
    }),
    pairRule({
      id: 'seating-conflict',
      severity: 'error',
      title: 'Conflicting seating or posture',
      detail: 'Two incompatible chairs, equipment, or postures appear in the same scene.',
      fieldHints: ['chair', 'seating', 'stool', 'pose', 'stance', 'movement'],
      pairs: [
        {
          sideA: [/\b(?:backless\s+cutting\s+stool|low\s+cutting\s+stool)\b/i],
          sideB: [/\b(?:reclined\s+belmont|classic\s+belmont\s+chair|hydraulic\s+barber\s+chair)\b/i]
        },
        {
          sideA: [/\b(?:standing\s+upright|full\s+standing\s+stance)\b/i],
          sideB: [/\b(?:seated\s+in\s+(?:the\s+)?(?:salon|barber)\s+chair|sitting\s+on\s+(?:a|the)\s+stool|lying\s+supine\s+on)\b/i]
        }
      ]
    }),
    pairRule({
      id: 'environment-conflict',
      severity: 'warn',
      title: 'Indoor vs. outdoor / water setting clash',
      detail: 'An enclosed indoor room or salon is combined with open outdoor beach, ocean, or sky cues.',
      fieldHints: ['background', 'setting', 'location', 'venue', 'weather'],
      pairs: [{
        sideA: [/\b(?:pure-white\s+studio|charcoal\s+editorial\s+studio|enclosed\s+salon\s+interior|indoor\s+barbershop|windowless\s+gym\s+interior)\b/i],
        sideB: [/\b(?:open\s+sandy\s+beach|ocean\s+waves\s+crashing|submerged\s+underwater|infinite\s+coastal\s+horizon|sunny\s+outdoor\s+turf)\b/i]
      }]
    }),
    pairRule({
      id: 'mirror-vs-no-mirror',
      severity: 'warn',
      title: 'Mirror reflection vs. mirror-free scene',
      detail: 'The prompt asks for a mirror reflection while also excluding mirrors.',
      fieldHints: ['mirror', 'setting', 'background', 'camera'],
      pairs: [{
        sideA: [/\b(?:reflection\s+in\s+(?:the\s+)?(?:salon|vanity|gym)\s+mirror|mirror\s+selfie|facing\s+(?:the\s+)?vanity\s+mirror)\b/i],
        sideB: [/\b(?:mirror[- ]free\s+room|completely\s+free\s+of\s+mirrors)\b/i]
      }]
    }),
    pairRule({
      id: 'lighting-conflict',
      severity: 'warn',
      title: 'Competing lighting / time-of-day cues',
      detail: 'Opposing light sources or times of day can cause muddy or surreal lighting.',
      fieldHints: ['lighting', 'time of day', 'ambience', 'mood'],
      pairs: [
        {
          sideA: [/\b(?:bright\s+noon\s+daylight|midday\s+sunlight|harsh\s+overhead\s+sun)\b/i],
          sideB: [/\b(?:pitch[- ]black\s+studio|midnight\s+darkness|pure\s+candlelight\s+only|neon[- ]lit\s+night)\b/i]
        },
        {
          sideA: [/\b(?:bold\s+direct-?flash|direct\s+camera\s+flash)\b/i],
          sideB: [/\b(?:pure\s+candlelight|soft\s+amber\s+candlelight\s+only)\b/i]
        }
      ]
    }),
    pairRule({
      id: 'solo-vs-multiperson',
      severity: 'error',
      title: 'Solo-only frame vs. second person / crew',
      detail: 'The prompt specifies a solo-only frame while also describing a barber, stylist, or partner in frame.',
      fieldHints: ['barber', 'partner', 'crew', 'practitioner', 'interaction'],
      pairs: [{
        sideA: [/\b(?:solo\s+subject\s+alone\s+in\s+frame|strictly\s+one\s+person\s+only|completely\s+alone\s+with\s+no\s+other\s+people)\b/i],
        sideB: [/\b(?:barber\s+standing\s+beside|stylist'?s\s+hands\s+snipping|male\s+partner\s+embracing|practitioner\s+applying)\b/i]
      }]
    }),
    pairRule({
      id: 'outfit-vs-coverage',
      severity: 'warn',
      title: 'Exposed skin / tattoo placement vs. heavy cover or cape',
      detail: 'A bare-skin placement (bikini, backless, shoulder/back tattoo) may be hidden by a full-coverage cape or heavy coat.',
      fieldHints: ['cape', 'layer', 'outfit', 'placement', 'robe', 'wardrobe'],
      pairs: [{
        sideA: [/\b(?:tattoo\s+inked\s+across\s+(?:her\s+)?(?:upper\s+)?back|bare\s+shoulder\s+and\s+collarbone\s+tattoo|string\s+bikini|strapless\s+backless)\b/i],
        sideB: [/\b(?:full[- ]length\s+opaque\s+salon\s+cape\s+covering\s+shoulders|heavy\s+buttoned\s+winter\s+trench\s*coat|oversized\s+puffer\s+jacket\s+zipped)\b/i]
      }]
    }),
    pairRule({
      id: 'helmet-vs-hair-styling',
      severity: 'warn',
      title: 'Full-face helmet vs. intricate hair styling',
      detail: 'Wearing a closed motorcycle helmet covers and flattens delicate hair styling or clips.',
      fieldHints: ['helmet', 'haircut', 'hair clips', 'accessories'],
      pairs: [{
        sideA: [/\b(?:wearing\s+(?:a\s+)?full[- ]face\s+motorcycle\s+helmet|visor[- ]down\s+helmet\s+on\s+(?:her\s+)?head)\b/i],
        sideB: [/\b(?:voluminous\s+salon\s+blowout|intricate\s+pearl\s+hair\s+clips|high\s+sculpted\s+chignon)\b/i]
      }]
    }),
    pairRule({
      id: 'identity-mode-conflict',
      severity: 'error',
      title: 'Fresh AI Face vs. Reference Identity Lock',
      detail: 'Both fresh-face generation and reference-face preservation are active.',
      fieldHints: ['reference', 'face', 'identity'],
      pairs: [{
        sideA: [/\b(?:fresh\s+ai-generated\s+face|generate\s+a\s+completely\s+new\s+face)\b/i],
        sideB: [/\b(?:preserve\s+(?:her\s+)?exact\s+face\s+from\s+(?:the\s+)?reference|identical\s+facial\s+features\s+from\s+the\s+reference)\b/i]
      }]
    }),
    {
      id: 'prompt-bloat',
      severity: 'info',
      title: 'Long prompt / repeated clauses',
      detail: 'Very long prompts can dilute key subject details in some image models.',
      fieldHints: ['detail', 'compact'],
      check(pos) {
        const words = pos.trim().split(/\s+/).filter(Boolean);
        if (words.length > 650) {
          return { foundA: `${words.length} words`, foundB: 'Consider "Balanced" or "Compact" detail' };
        }
        const sentences = pos.split(/[.!?\n]+/).map(s => s.trim().toLowerCase()).filter(s => s.split(/\s+/).length >= 6);
        const seen = new Set();
        for (const s of sentences) {
          if (seen.has(s)) {
            return { foundA: 'Duplicate sentence', foundB: s.slice(0, 60) + (s.length > 60 ? '…' : '') };
          }
          seen.add(s);
        }
        return null;
      }
    },
    {
      id: 'collage-panel-duplicate',
      severity: 'info',
      title: 'Duplicate collage panel description',
      detail: 'Two or more collage panels share identical text, which can cause models to repeat the same pose/frame.',
      fieldHints: ['Collage', 'Panel'],
      check(pos) {
        const lines = pos.split('\n').map(l => l.trim());
        const seen = new Map();
        for (const ln of lines) {
          const m = ln.match(/^(?:•\s*)?(?:PANEL|Panel|FRAME|Frame)\s*(\d+)\s*(?:\([^)]*\))?\s*:\s*(.+)$/);
          if (!m) continue;
          const body = m[2].trim().toLowerCase().replace(/\s+/g, ' ');
          if (body.length < 24) continue;
          if (seen.has(body)) {
            return { foundA: `Panel ${seen.get(body)}`, foundB: `Panel ${m[1]}` };
          }
          seen.set(body, m[1]);
        }
        return null;
      }
    }
  ];

  function analyzePrompt(rawText) {
    const { positive, negative } = splitPositiveNegative(rawText);
    if (!positive.trim()) return [];
    const findings = [];
    for (const rule of LINT_RULES) {
      const match = rule.check(positive, negative);
      if (match) {
        findings.push({
          id: rule.id,
          severity: rule.severity,
          title: rule.title,
          detail: rule.detail,
          fieldHints: rule.fieldHints,
          foundA: match.foundA,
          foundB: match.foundB
        });
      }
    }
    return findings;
  }

  function stripCurrentField(pos, currentFieldText) {
    const cur = String(currentFieldText || '').trim();
    if (!cur || cur.length < 3) return pos;
    const esc = cur.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`, 'gi');
    return pos.replace(re, ' ');
  }

  let _ctxCacheKey = '';
  let _ctxCacheSideMatches = null;

  function getOptionConflict(candidateText, currentFieldText, overridePromptText) {
    const cand = String(candidateText || '').trim();
    if (!cand) return null;
    const rawPrompt = overridePromptText !== undefined
      ? overridePromptText
      : (document.getElementById('prompt')?.value || '');
    if (!rawPrompt.trim()) return null;

    const curKey = String(currentFieldText || '').trim();
    let h = 2166136261;
    for (let i = 0; i < rawPrompt.length; i++) {
      h ^= rawPrompt.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const cacheKey = (h >>> 0).toString(36) + ':' + rawPrompt.length + '|' + curKey;
    let sideMatches;
    if (cacheKey === _ctxCacheKey && _ctxCacheSideMatches) {
      sideMatches = _ctxCacheSideMatches;
    } else {
      const { positive } = splitPositiveNegative(rawPrompt);
      const otherContext = stripCurrentField(positive, curKey);
      sideMatches = [];
      for (const rule of LINT_RULES) {
        if (!rule.pairs) continue;
        for (const pair of rule.pairs) {
          const ctxA = findMatch(otherContext, pair.sideA);
          const ctxB = findMatch(otherContext, pair.sideB);
          if (ctxA || ctxB) {
            sideMatches.push({ rule, pair, ctxA, ctxB });
          }
        }
      }
      _ctxCacheKey = cacheKey;
      _ctxCacheSideMatches = sideMatches;
    }

    for (const sm of sideMatches) {
      if (sm.ctxB && findMatch(cand, sm.pair.sideA)) {
        return { ruleId: sm.rule.id, title: sm.rule.title, conflictingPhrase: sm.ctxB };
      }
      if (sm.ctxA && findMatch(cand, sm.pair.sideB)) {
        return { ruleId: sm.rule.id, title: sm.rule.title, conflictingPhrase: sm.ctxA };
      }
    }
    return null;
  }

  function showBlockedToast(reason) {
    root.AfterglowUtils.toast(`🚫 Blocked: conflicts with "${reason}"`);
  }

  function guardCustomSelectMenu(customSelectEl) {
    if (!customSelectEl) return;
    const trigger = customSelectEl.querySelector('.select-trigger, .custom-select-trigger');
    const activeChoice = customSelectEl.querySelector('.choice.selected');
    const currentText = activeChoice
      ? (activeChoice.dataset.text || activeChoice.dataset.label || '').trim()
      : (trigger ? (trigger.querySelector('.current')?.textContent || trigger.textContent).replace(/[▾▼⌄]$/, '').trim() : '');

    const rawPrompt = typeof root.AfterglowTools?.getRawPrompt === 'function'
      ? root.AfterglowTools.getRawPrompt()
      : undefined;
    customSelectEl.querySelectorAll('.choice').forEach(btn => {
      btn.querySelectorAll('.ag-opt-block-badge').forEach(b => b.remove());
      const candText = [btn.textContent || '', btn.dataset.text || ''].join(' ');
      const conflict = btn.classList.contains('selected') ? null : getOptionConflict(candText, currentText, rawPrompt);
      if (conflict) {
        btn.classList.add('ag-opt-blocked');
        btn.setAttribute('aria-disabled', 'true');
        btn.dataset.blockedReason = conflict.conflictingPhrase;
        const badge = document.createElement('span');
        badge.className = 'ag-opt-block-badge';
        badge.textContent = `🚫 ${conflict.conflictingPhrase}`;
        badge.title = `${conflict.title} (active: ${conflict.conflictingPhrase})`;
        btn.appendChild(badge);
      } else {
        btn.classList.remove('ag-opt-blocked');
        btn.removeAttribute('aria-disabled');
        delete btn.dataset.blockedReason;
      }
    });
  }

  function guardNativeSelect(selectEl) {
    if (!selectEl) return;
    const selOpt = selectEl.options[selectEl.selectedIndex];
    const currentText = selOpt ? selOpt.textContent : '';
    Array.from(selectEl.options).forEach((opt, i) => {
      if (i === selectEl.selectedIndex) {
        opt.disabled = false;
        return;
      }
      const conflict = getOptionConflict(opt.textContent, currentText);
      opt.disabled = !!conflict;
      if (conflict) {
        if (opt.dataset.origTitle === undefined) {
          opt.dataset.origTitle = opt.title || '';
        }
        opt.title = `Blocked: conflicts with "${conflict.conflictingPhrase}"`;
      } else if (opt.dataset.origTitle !== undefined) {
        opt.title = opt.dataset.origTitle;
        delete opt.dataset.origTitle;
      }
    });
  }

  function openAncestorDetails(node) {
    let cur = node ? node.parentElement : null;
    while (cur) {
      if (cur.tagName === 'DETAILS' && !cur.open) cur.open = true;
      cur = cur.parentElement;
    }
  }

  function flashAndScroll(el) {
    if (!el) return false;
    openAncestorDetails(el);
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('atelier-flash');
    setTimeout(() => el.classList.remove('atelier-flash'), 1600);
    return true;
  }

  function closeMobilePreviewIfOpen() {
    const preview = document.querySelector('.preview.drawer-open');
    if (preview) {
      document.getElementById('closeDrawer')?.click();
      document.querySelector('.atelier-mobile-tab[data-mtab="build"]')?.click();
    }
  }

  function jumpToHint(hints) {
    if (!hints || !hints.length) return false;
    closeMobilePreviewIfOpen();
    const studioApi = (window.AfterglowEngine && typeof window.AfterglowEngine.getActive === 'function' && window.AfterglowEngine.getActive())
      || window.AfterglowStudio || null;

    for (const hint of hints) {
      const h = hint.toLowerCase();
      if (h === 'reference' || h === 'identity') {
        const refCard = document.querySelector('.ref-picker-card');
        if (refCard && (refCard.offsetParent !== null || refCard.closest('details'))) return flashAndScroll(refCard);
        const refBtn = document.getElementById('btnToggleRefPicker');
        if (refBtn) {
          refBtn.click();
          setTimeout(() => flashAndScroll(document.querySelector('.ref-picker-card') || refBtn), 80);
          return true;
        }
      }
      if (h === 'detail' || h === 'compact') {
        const detailEl = document.getElementById('detailLevel');
        if (detailEl && (detailEl.offsetParent !== null || detailEl.closest('details'))) {
          return flashAndScroll(detailEl.closest('.field') || detailEl);
        }
        const finishBtn = document.getElementById('finishJump') || document.querySelector('#tabs .tab[data-section="finish"]');
        if (finishBtn) {
          finishBtn.click();
          setTimeout(() => {
            const d = document.getElementById('detailLevel') || document.querySelector('[data-field-id="detail"]');
            flashAndScroll(d ? (d.closest('.field') || d) : document.getElementById('stepCard'));
          }, 80);
          return true;
        }
      }
      if (h === 'custom' || h === 'direction' || h === 'notes') {
        const customEl = document.getElementById('customDirInput') || document.getElementById('customDirection');
        if (customEl && (customEl.offsetParent !== null || customEl.closest('details'))) {
          return flashAndScroll(customEl.closest('.field') || customEl);
        }
        const finSec = studioApi?.getSections?.()?.find(s => s.id === 'finish' || /finish/i.test(s.id));
        const finishBtn = document.getElementById('finishJump') || document.querySelector(`#tabs .tab[data-section="${finSec?.id || 'finish'}"]`);
        if (studioApi?.goSection && finSec) {
          studioApi.goSection(finSec.id);
          setTimeout(() => {
            const el = document.getElementById('customDirInput') || document.getElementById('customDirection');
            flashAndScroll(el ? (el.closest('.field') || el) : document.getElementById('stepCard'));
          }, 80);
          return true;
        } else if (finishBtn) {
          finishBtn.click();
          setTimeout(() => {
            const el = document.getElementById('customDirInput') || document.getElementById('customDirection');
            flashAndScroll(el ? (el.closest('.field') || el) : document.getElementById('stepCard'));
          }, 80);
          return true;
        }
      }
      if (h === 'negative' || h === 'exclusion' || h === 'avoid') {
        const negEl = document.getElementById('extraNegInput') || document.getElementById('negative');
        if (negEl && (negEl.offsetParent !== null || negEl.closest('details'))) {
          return flashAndScroll(negEl.closest('.field') || negEl);
        }
        const finSec = studioApi?.getSections?.()?.find(s => s.id === 'finish' || /finish/i.test(s.id));
        const finishBtn = document.getElementById('finishJump') || document.querySelector(`#tabs .tab[data-section="${finSec?.id || 'finish'}"]`);
        if (studioApi?.goSection && finSec) {
          studioApi.goSection(finSec.id);
          setTimeout(() => {
            const el = document.getElementById('extraNegInput') || document.getElementById('negative');
            flashAndScroll(el ? (el.closest('.field') || el) : document.getElementById('stepCard'));
          }, 80);
          return true;
        } else if (finishBtn) {
          finishBtn.click();
          setTimeout(() => {
            const el = document.getElementById('extraNegInput') || document.getElementById('negative');
            flashAndScroll(el ? (el.closest('.field') || el) : document.getElementById('stepCard'));
          }, 80);
          return true;
        }
      }
    }

    const fields = Array.from(document.querySelectorAll('#fields .field, .step-card .field, #fineTuneArea .field, #specialContent .field, #specialContent .card'))
      .filter(f => f.offsetParent !== null || !!f.closest('details'));
    for (const hint of hints) {
      const h = hint.toLowerCase();
      const target = fields.find(f => {
        const lbl = f.querySelector('.label-row label, :scope > label, strong, h3, h4');
        const txt = (lbl ? lbl.textContent : f.textContent || '').toLowerCase();
        return txt.includes(h);
      });
      if (target) return flashAndScroll(target);
    }

    if (studioApi && typeof studioApi.getSections === 'function') {
      const secs = studioApi.getSections() || [];
      const fieldDefs = typeof studioApi.getFields === 'function' ? studioApi.getFields() : {};
      for (const hint of hints) {
        const h = hint.toLowerCase();
        if (h === 'moisture') {
          const curMoistCard = document.querySelector('#moistureToggleCard, .moisture-toggle-card');
          if (curMoistCard && curMoistCard.offsetParent !== null) {
            return flashAndScroll(curMoistCard);
          }
          const hairSec = secs.find(s => s.id === 'hair' || /hair/i.test(s.id) || (s.name || s.label || '').toLowerCase().includes('hair'));
          if (hairSec) {
            studioApi.goSection(hairSec.id);
            setTimeout(() => {
              const el = document.querySelector('#moistureToggleCard, .moisture-toggle-card')
                || document.querySelector('#specialContent .card, #field-hairFinish')?.closest('.field, .card')
                || document.getElementById('stepCard');
              flashAndScroll(el);
            }, 80);
            return true;
          }
        }
        for (const sec of secs) {
          const allFids = [].concat(sec.fields || [], sec.fineTuneFields || []);
          const matchedFid = allFids.find(fid => {
            const def = fieldDefs[fid];
            const lbl = (def && def.label ? def.label : fid).toLowerCase();
            return lbl.includes(h);
          });
          if (matchedFid) {
            studioApi.goSection(sec.id);
            setTimeout(() => {
              const el = document.querySelector(`[data-field-id="${matchedFid}"], #field-${matchedFid}`)?.closest('.field')
                || document.getElementById('stepCard');
              flashAndScroll(el);
            }, 80);
            return true;
          }
          if ((sec.name || sec.label || '').toLowerCase().includes(h) || (sec.id || '').toLowerCase().includes(h)) {
            studioApi.goSection(sec.id);
            setTimeout(() => flashAndScroll(document.getElementById('stepCard')), 80);
            return true;
          }
        }
      }
    }

    const searchTrigger = document.getElementById('atelierSearchTrigger');
    const searchInput = document.getElementById('atelierSearchInput');
    if (searchTrigger && searchInput) {
      searchTrigger.click();
      setTimeout(() => {
        searchInput.value = hints[0];
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      }, 60);
      return true;
    }
    return false;
  }

  function resolveFieldLabel(f, fallback, api) {
    const raw = typeof f?.label === 'function' ? f.label(api?.ctx) : f?.label;
    return String(raw || fallback || '');
  }

  function findAutoFixField(item) {
    const api = root.AfterglowUtils.getActiveStudioApi();
    if (!api || typeof api.setValues !== 'function') return null;
    const fields = api.getFields?.() || {};
    const hints = Array.isArray(item?.fieldHints) ? item.fieldHints : [];
    const locked = api.getLockedFields?.() || new Set();
    for (const h of hints) {
      const hl = String(h || '').toLowerCase();
      const found = Object.keys(fields).find(k => !locked.has(k) && (k.toLowerCase() === hl || resolveFieldLabel(fields[k], k, api).toLowerCase().includes(hl)));
      if (found && Array.isArray(fields[found]?.opts) && fields[found].opts.length) {
        return { api, fields, key: found };
      }
    }
    return null;
  }

  function initLinter() {
    const promptEl = document.getElementById('prompt');
    const previewHead = document.querySelector('.preview-head');
    if (!promptEl || !previewHead || document.getElementById('agLinterWrap')) return;

    const wrap = document.createElement('div');
    wrap.className = 'ag-linter-wrap';
    wrap.id = 'agLinterWrap';
    wrap.innerHTML = `
      <div class="ag-linter-bar">
        <button type="button" class="ag-linter-pill is-clean" id="agLinterPill" aria-expanded="false" aria-controls="agLinterPanel" title="Check prompt for contradictions or bloat">
          <span class="ag-linter-dot"></span>
          <span id="agLinterLabel">✓ Prompt clean</span>
          <span class="ag-linter-chev">▾</span>
        </button>
      </div>
      <div class="ag-linter-panel" id="agLinterPanel" role="region" aria-label="Prompt conflict warnings" hidden></div>
    `;
    previewHead.appendChild(wrap);

    const pill = document.getElementById('agLinterPill');
    const labelEl = document.getElementById('agLinterLabel');
    const panel = document.getElementById('agLinterPanel');
    let isOpen = false;
    let lastText = null;

    function render() {
      const text = promptEl.value || '';
      if (text === lastText) return;
      lastText = text;
      const findings = analyzePrompt(text);

      pill.classList.remove('is-clean', 'is-info', 'is-warn', 'is-error');
      if (!findings.length) {
        pill.classList.add('is-clean');
        labelEl.textContent = '✓ No conflicts';
        panel.innerHTML = `<div class="ag-linter-empty">No contradictory lighting, framing, moisture, or posture cues detected.</div>`;
        return;
      }

      const conflicts = findings.filter(f => f.severity !== 'info');
      const tips = findings.filter(f => f.severity === 'info');
      if (!conflicts.length) {
        pill.classList.add('is-info');
        labelEl.textContent = `✓ No conflicts · ${tips.length} ${tips.length === 1 ? 'tip' : 'tips'}`;
      } else {
        const hasError = conflicts.some(f => f.severity === 'error');
        pill.classList.add(hasError ? 'is-error' : 'is-warn');
        labelEl.textContent = `⚠ ${conflicts.length} ${conflicts.length === 1 ? 'conflict' : 'conflicts'}` +
          (tips.length ? ` · ${tips.length} ${tips.length === 1 ? 'tip' : 'tips'}` : '');
      }

      panel.innerHTML = findings.map((f, idx) => {
        const canFix = !!findAutoFixField(f);
        return `
        <div class="ag-linter-item sev-${escapeHtml(f.severity)}">
          <div class="ag-linter-item-head">
            <strong>${escapeHtml(f.title)}</strong>
            <div style="display:flex;gap:4px;">
              ${canFix ? `<button type="button" class="btn btn-secondary btn-small ag-linter-fix" data-idx="${idx}" title="Reset hinted field to default">Auto-fix</button>` : ''}
              <button type="button" class="btn btn-quiet btn-small ag-linter-jump" data-idx="${idx}">Locate ↗</button>
            </div>
          </div>
          <p class="ag-linter-item-desc">${escapeHtml(f.detail)}</p>
          <div class="ag-linter-evidence">
            <code>${escapeHtml(f.foundA)}</code>
            <span>vs</span>
            <code>${escapeHtml(f.foundB)}</code>
          </div>
        </div>
      `;
      }).join('');

      panel.querySelectorAll('.ag-linter-jump').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = findings[Number(btn.dataset.idx)];
          if (item) jumpToHint(item.fieldHints);
        });
      });

      panel.querySelectorAll('.ag-linter-fix').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = findings[Number(btn.dataset.idx)];
          const match = item ? findAutoFixField(item) : null;
          if (match) {
            const { api, fields, key } = match;
            api.pushUndoSnapshot?.();
            const defOpt = fields[key].opts[fields[key].def || 0] || fields[key].opts[0];
            api.setValues({ [key]: defOpt });
            root.AfterglowUtils.toast(`Auto-fixed: reset ${resolveFieldLabel(fields[key], key, api)} to default.`);
            setTimeout(render, 60);
          } else if (item) {
            jumpToHint(item.fieldHints);
          }
        });
      });
    }

    pill.addEventListener('click', () => {
      isOpen = !isOpen;
      panel.hidden = !isOpen;
      pill.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        isOpen = false;
        panel.hidden = true;
        pill.setAttribute('aria-expanded', 'false');
        pill.focus();
      }
    });

    // Proactive click blocker & menu guard (capture phase)
    document.addEventListener('click', (e) => {
      const blocked = e.target.closest('.ag-opt-blocked');
      if (blocked) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        showBlockedToast(blocked.dataset.blockedReason || 'active setting');
        return;
      }
      const trigger = e.target.closest('.select-trigger, .custom-select-trigger');
      if (trigger) {
        const cs = trigger.closest('.custom-select');
        if (cs) setTimeout(() => guardCustomSelectMenu(cs), 0);
      }
    }, true);

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const blocked = e.target.closest?.('.ag-opt-blocked');
      if (blocked) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        showBlockedToast(blocked.dataset.blockedReason || 'active setting');
      }
    }, true);

    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.tagName === 'SELECT') {
        guardNativeSelect(e.target);
      }
    });
    document.addEventListener('mousedown', (e) => {
      if (e.target && e.target.tagName === 'SELECT') {
        guardNativeSelect(e.target);
      }
    });

    let timer = null;
    const scheduleLint = () => {
      clearTimeout(timer);
      timer = setTimeout(render, 80);
    };

    const wordCountEl = document.getElementById('wordCount');
    if (wordCountEl) {
      new MutationObserver(scheduleLint).observe(wordCountEl, { childList: true, characterData: true, subtree: true });
    }
    document.addEventListener('change', scheduleLint);
    const IGNORED_INPUT_IDS = new Set([
      'atelierSearchInput', 'agVaultSearchInput', 'agVaultTitleInput', 'agVaultTagsInput',
      'agPinTitle', 'agPinCat', 'agPinText',
      'agIdAge', 'agIdSkin', 'agIdEyes', 'agIdBuild', 'agIdMarks',
      'agParserInput', 'agBoardNameInp'
    ]);
    document.addEventListener('input', (e) => {
      const t = e.target;
      if (t && (t.classList?.contains('select-search') || t.classList?.contains('ag-ob-search') || IGNORED_INPUT_IDS.has(t.id))) return;
      scheduleLint();
    });
    document.addEventListener('click', (e) => {
      if (e.target.closest('.choice, .preset, .ratio-chip, .seg-btn, #randomTop, #resetTop, #atelierSurpriseBtn, #atelierResetBtn, #shuffleLooks')) {
        scheduleLint();
      }
    });

    render();
    setTimeout(render, 350);
  }

  root.AfterglowLinter = {
    analyzePrompt,
    splitPositiveNegative,
    getOptionConflict,
    guardCustomSelectMenu,
    guardNativeSelect
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLinter);
  } else {
    initLinter();
  }
})(window);
