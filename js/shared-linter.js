/* ==========================================================================
   AFTERGLOW LIVE PROMPT CONFLICT LINTER (js/shared-linter.js)
   Detects contradictory directives in the assembled prompt (excluding
   negatives/avoid clauses) and surfaces a compact status pill + drawer.
   ========================================================================== */
(function (root) {
  'use strict';

  function splitPositiveNegative(raw) {
    const text = String(raw || '');
    const negMarkers = [
      /\n\s*(?:Avoid|Negative(?:\s+prompt)?|Exclusions?|Strictly\s+avoid)\s*:/i,
      /\b(?:Avoid|Negative\s+prompt)\s*:/i
    ];
    let splitIdx = -1;
    for (const re of negMarkers) {
      const m = re.exec(text);
      if (m && (splitIdx === -1 || m.index < splitIdx)) {
        splitIdx = m.index;
      }
    }
    if (splitIdx === -1) {
      return { positive: text, negative: '' };
    }
    return {
      positive: text.slice(0, splitIdx),
      negative: text.slice(splitIdx)
    };
  }

  function isNegatedAt(text, index) {
    const prefix = text.slice(Math.max(0, index - 28), index);
    return /\b(?:zero|no|not|without|avoid|never|free\s+of|prevent)\s+(?:any\s+|or\s+)?$/i.test(prefix);
  }

  function findMatch(text, patterns) {
    for (const p of patterns) {
      const re = new RegExp(p.source, p.flags.includes('g') ? p.flags : p.flags + 'g');
      let m;
      while ((m = re.exec(text)) !== null) {
        if (!isNegatedAt(text, m.index)) {
          return m[0];
        }
      }
    }
    return null;
  }

  const LINT_RULES = [
    {
      id: 'moisture-vs-dry',
      severity: 'warn',
      title: 'Wet hair vs. dry blow-dry finish',
      detail: 'The prompt describes soaked/wet hair alongside a dry blow-dry or heat-styled finish.',
      fieldHints: ['moisture', 'hair finish', 'styling', 'haircut', 'hair'],
      check(pos) {
        const wet = findMatch(pos, [
          /\b(?:soaked|dripping\s+wet|water-clumped|wet\s+strand\s+physics|drenched\s+hair)\b/i
        ]);
        const dry = findMatch(pos, [
          /\b(?:fresh(?:ly)?\s+(?:salon\s+)?blow-?dry|blown-?out\s+salon\s+finish|flat[- ]ironed\s+sleek|dry\s+fluffy|bone-?dry)\b/i
        ]);
        if (wet && dry) return { foundA: wet, foundB: dry };
        return null;
      }
    },
    {
      id: 'hair-length-vs-style',
      severity: 'warn',
      title: 'Ultra-short cut vs. long-hair styling',
      detail: 'A buzz/pixie cut conflicts with long cascading hair, waist-length waves, or long ponytail directives.',
      fieldHints: ['haircut', 'hairstyle', 'hair', 'ponytail', 'fringe'],
      check(pos) {
        const ultraShort = findMatch(pos, [
          /\b(?:buzz\s*cut|closely\s+cropped\s+pixie|micro\s+pixie|shaved\s+head|0\.5\s*guard\s+buzz)\b/i
        ]);
        const longStyle = findMatch(pos, [
          /\b(?:waist[- ]length|mid[- ]back\s+length|long\s+cascading|flowing\s+down\s+her\s+back|high\s+ponytail|long\s+sleek\s+ponytail|long\s+braided\s+tail)\b/i
        ]);
        if (ultraShort && longStyle) return { foundA: ultraShort, foundB: longStyle };
        return null;
      }
    },
    {
      id: 'veil-vs-direct-gaze',
      severity: 'warn',
      title: 'Heavy face veil/concealment vs. clear gaze or lip detail',
      detail: 'Heavy hair veil or face concealment may hide the eyes or lips targeted by expression/makeup cues.',
      fieldHints: ['veil', 'concealment', 'obfuscation', 'eye-line', 'gaze', 'lip', 'expression'],
      check(pos) {
        const heavyVeil = findMatch(pos, [
          /\b(?:(?:75%|80%|90%|100%)\s+of\s+(?:her\s+)?face\s+(?:hidden|covered|veiled)|completely\s+obscur(?:ed|ing)\s+(?:her\s+)?face|full\s+face\s+concealment|opaque\s+face\s+mask)\b/i
        ]);
        const clearFace = findMatch(pos, [
          /\b(?:direct\s+eye\s+contact\s+with\s+the\s+lens|unobstructed\s+clear\s+eyes|classic\s+red\s+lip|glossy\s+lip\s+macro|playful\s+smirk\s+and\s+confident\s+eyes)\b/i
        ]);
        if (heavyVeil && clearFace) return { foundA: heavyVeil, foundB: clearFace };
        return null;
      }
    },
    {
      id: 'framing-vs-fullbody',
      severity: 'warn',
      title: 'Close-up framing vs. full-body / footwear',
      detail: 'Tight close-up or macro framing may crop out footwear or full-body pose details.',
      fieldHints: ['framing', 'shot', 'camera', 'pose', 'footwear'],
      check(pos) {
        const tight = findMatch(pos, [
          /\b(?:close-up\s+beauty\s+portrait|extreme\s+close-up|tight\s+headshot|macro\s+detail\s+shot|framed\s+tightly\s+around\s+the\s+face)\b/i
        ]);
        const lower = findMatch(pos, [
          /\b(?:full[- ]body|head-to-toe|pointed-toe\s+pumps|strappy\s+(?:evening\s+)?heels|sneakers|barefoot\s+on\s+the\s+floor|ankles\s+and\s+feet)\b/i
        ]);
        if (tight && lower) return { foundA: tight, foundB: lower };
        return null;
      }
    },
    {
      id: 'camera-angle-conflict',
      severity: 'warn',
      title: 'Conflicting camera angles',
      detail: 'Two opposing camera elevations (e.g. overhead top-down vs. low-angle upward) are combined.',
      fieldHints: ['angle', 'camera', 'framing'],
      check(pos) {
        const high = findMatch(pos, [/\b(?:overhead\s+bird'?s[- ]eye|top[- ]down\s+flat[- ]lay|directly\s+from\s+above)\b/i]);
        const low = findMatch(pos, [/\b(?:low[- ]angle\s+looking\s+up|worm'?s[- ]eye\s+angle|shot\s+from\s+floor\s+level\s+upward)\b/i]);
        if (high && low) return { foundA: high, foundB: low };
        return null;
      }
    },
    {
      id: 'seating-conflict',
      severity: 'error',
      title: 'Conflicting seating or posture',
      detail: 'Two incompatible chairs, equipment, or postures appear in the same scene.',
      fieldHints: ['chair', 'seating', 'stool', 'pose', 'stance', 'movement'],
      check(pos) {
        const stool = findMatch(pos, [/\b(?:backless\s+cutting\s+stool|low\s+cutting\s+stool)\b/i]);
        const belmont = findMatch(pos, [/\b(?:reclined\s+belmont|classic\s+belmont\s+chair|hydraulic\s+barber\s+chair)\b/i]);
        if (stool && belmont) return { foundA: stool, foundB: belmont };

        const standing = findMatch(pos, [/\b(?:standing\s+upright|full\s+standing\s+stance|standing\s+beside)\b/i]);
        const seated = findMatch(pos, [/\b(?:seated\s+in\s+(?:the\s+)?(?:salon|barber)\s+chair|sitting\s+on\s+(?:a|the)\s+stool|lying\s+supine\s+on)\b/i]);
        if (standing && seated) return { foundA: standing, foundB: seated };
        return null;
      }
    },
    {
      id: 'environment-conflict',
      severity: 'warn',
      title: 'Indoor vs. outdoor / water setting clash',
      detail: 'An enclosed indoor room or salon is combined with open outdoor beach, ocean, or sky cues.',
      fieldHints: ['background', 'setting', 'location', 'venue', 'weather'],
      check(pos) {
        const indoor = findMatch(pos, [
          /\b(?:pure-white\s+studio|charcoal\s+editorial\s+studio|enclosed\s+salon\s+interior|indoor\s+barbershop|windowless\s+gym\s+interior)\b/i
        ]);
        const outdoor = findMatch(pos, [
          /\b(?:open\s+sandy\s+beach|ocean\s+waves\s+crashing|submerged\s+underwater|infinite\s+coastal\s+horizon|sunny\s+outdoor\s+turf)\b/i
        ]);
        if (indoor && outdoor) return { foundA: indoor, foundB: outdoor };
        return null;
      }
    },
    {
      id: 'mirror-vs-no-mirror',
      severity: 'warn',
      title: 'Mirror reflection vs. mirror-free scene',
      detail: 'The prompt asks for a mirror reflection while also excluding mirrors.',
      fieldHints: ['mirror', 'setting', 'background', 'camera'],
      check(pos) {
        const hasMirror = findMatch(pos, [/\b(?:reflection\s+in\s+(?:the\s+)?(?:salon|vanity|gym)\s+mirror|mirror\s+selfie|facing\s+(?:the\s+)?vanity\s+mirror)\b/i]);
        const noMirror = findMatch(pos, [/\b(?:mirror[- ]free\s+room|completely\s+free\s+of\s+mirrors)\b/i]);
        if (hasMirror && noMirror) return { foundA: hasMirror, foundB: noMirror };
        return null;
      }
    },
    {
      id: 'lighting-conflict',
      severity: 'warn',
      title: 'Competing lighting / time-of-day cues',
      detail: 'Opposing light sources or times of day can cause muddy or surreal lighting.',
      fieldHints: ['lighting', 'time of day', 'ambience', 'mood'],
      check(pos) {
        const brightDay = findMatch(pos, [/\b(?:bright\s+noon\s+daylight|midday\s+sunlight|harsh\s+overhead\s+sun)\b/i]);
        const nightOnly = findMatch(pos, [/\b(?:pitch[- ]black\s+studio|midnight\s+darkness|pure\s+candlelight\s+only|neon[- ]lit\s+night)\b/i]);
        if (brightDay && nightOnly) return { foundA: brightDay, foundB: nightOnly };

        const flash = findMatch(pos, [/\b(?:bold\s+direct-?flash|direct\s+camera\s+flash)\b/i]);
        const candle = findMatch(pos, [/\b(?:pure\s+candlelight|soft\s+amber\s+candlelight\s+only)\b/i]);
        if (flash && candle) return { foundA: flash, foundB: candle };
        return null;
      }
    },
    {
      id: 'solo-vs-multiperson',
      severity: 'error',
      title: 'Solo-only frame vs. second person / crew',
      detail: 'The prompt specifies a solo-only frame while also describing a barber, stylist, or partner in frame.',
      fieldHints: ['barber', 'partner', 'crew', 'practitioner', 'interaction'],
      check(pos) {
        const solo = findMatch(pos, [/\b(?:solo\s+subject\s+alone\s+in\s+frame|strictly\s+one\s+person\s+only|completely\s+alone\s+with\s+no\s+other\s+people)\b/i]);
        const multi = findMatch(pos, [/\b(?:barber\s+standing\s+beside|stylist'?s\s+hands\s+snipping|male\s+partner\s+embracing|practitioner\s+applying)\b/i]);
        if (solo && multi) return { foundA: solo, foundB: multi };
        return null;
      }
    },
    {
      id: 'outfit-vs-coverage',
      severity: 'warn',
      title: 'Exposed skin / tattoo placement vs. heavy cover or cape',
      detail: 'A bare-skin placement (bikini, backless, shoulder/back tattoo) may be hidden by a full-coverage cape or heavy coat.',
      fieldHints: ['cape', 'layer', 'outfit', 'placement', 'robe', 'wardrobe'],
      check(pos) {
        const exposed = findMatch(pos, [
          /\b(?:tattoo\s+inked\s+across\s+(?:her\s+)?(?:upper\s+)?back|bare\s+shoulder\s+and\s+collarbone\s+tattoo|string\s+bikini|strapless\s+backless)\b/i
        ]);
        const covered = findMatch(pos, [
          /\b(?:full[- ]length\s+opaque\s+salon\s+cape\s+covering\s+shoulders|heavy\s+buttoned\s+winter\s+trench\s*coat|oversized\s+puffer\s+jacket\s+zipped)\b/i
        ]);
        if (exposed && covered) return { foundA: exposed, foundB: covered };
        return null;
      }
    },
    {
      id: 'helmet-vs-hair-styling',
      severity: 'warn',
      title: 'Full-face helmet vs. intricate hair styling',
      detail: 'Wearing a closed motorcycle helmet covers and flattens delicate hair styling or clips.',
      fieldHints: ['helmet', 'haircut', 'hair clips', 'accessories'],
      check(pos) {
        const helmet = findMatch(pos, [/\b(?:wearing\s+(?:a\s+)?full[- ]face\s+motorcycle\s+helmet|visor[- ]down\s+helmet\s+on\s+(?:her\s+)?head)\b/i]);
        const delicateHair = findMatch(pos, [/\b(?:voluminous\s+salon\s+blowout|intricate\s+pearl\s+hair\s+clips|high\s+sculpted\s+chignon)\b/i]);
        if (helmet && delicateHair) return { foundA: helmet, foundB: delicateHair };
        return null;
      }
    },
    {
      id: 'identity-mode-conflict',
      severity: 'error',
      title: 'Fresh AI Face vs. Reference Identity Lock',
      detail: 'Both fresh-face generation and reference-face preservation are active.',
      fieldHints: ['reference', 'face', 'identity'],
      check(pos) {
        const fresh = findMatch(pos, [/\b(?:fresh\s+ai-generated\s+face|generate\s+a\s+completely\s+new\s+face)\b/i]);
        const refLock = findMatch(pos, [/\b(?:preserve\s+(?:her\s+)?exact\s+face\s+from\s+(?:the\s+)?reference|identical\s+facial\s+features\s+from\s+the\s+reference)\b/i]);
        if (fresh && refLock) return { foundA: fresh, foundB: refLock };
        return null;
      }
    },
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

  function flashAndScroll(el) {
    if (!el) return false;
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

    // 1. Special UI controls (Ref Transfer button, Finish/Detail controls)
    for (const hint of hints) {
      const h = hint.toLowerCase();
      if (h === 'reference' || h === 'identity') {
        const refCard = document.querySelector('.ref-picker-card');
        if (refCard && refCard.offsetParent !== null) return flashAndScroll(refCard);
        const refBtn = document.getElementById('btnToggleRefPicker');
        if (refBtn) {
          refBtn.click();
          setTimeout(() => flashAndScroll(document.querySelector('.ref-picker-card') || refBtn), 80);
          return true;
        }
      }
      if (h === 'detail' || h === 'compact') {
        const detailEl = document.getElementById('detailLevel');
        if (detailEl && detailEl.offsetParent !== null) {
          return flashAndScroll(detailEl.closest('.field') || detailEl);
        }
        const finishBtn = document.getElementById('finishJump');
        if (finishBtn) {
          finishBtn.click();
          setTimeout(() => {
            const d = document.getElementById('detailLevel');
            flashAndScroll(d ? (d.closest('.field') || d) : document.getElementById('stepCard'));
          }, 80);
          return true;
        }
      }
    }

    // 2. Visible .field elements in current view (skip hidden display:none elements)
    const fields = Array.from(document.querySelectorAll('#fields .field, .step-card .field, #fineTuneArea .field, #specialContent .field, #specialContent .card'))
      .filter(f => f.offsetParent !== null);
    for (const hint of hints) {
      const h = hint.toLowerCase();
      const target = fields.find(f => {
        const lbl = f.querySelector('.label-row label, > label, strong, h3, h4');
        const txt = (lbl ? lbl.textContent : f.textContent || '').toLowerCase();
        return txt.includes(h);
      });
      if (target) return flashAndScroll(target);
    }

    // 3. Cross-section jump in studio-core.js (Photoshoot & Salon)
    if (window.AfterglowStudio && typeof window.AfterglowStudio.getSections === 'function') {
      const secs = window.AfterglowStudio.getSections() || [];
      const fieldDefs = typeof window.AfterglowStudio.getFields === 'function' ? window.AfterglowStudio.getFields() : {};
      for (const hint of hints) {
        const h = hint.toLowerCase();
        if (h === 'moisture') {
          const hairSec = secs.find(s => s.id === 'hair' || (s.name || '').toLowerCase().includes('hair'));
          if (hairSec) {
            window.AfterglowStudio.goSection(hairSec.id);
            setTimeout(() => {
              const el = document.querySelector('#specialContent .card, #field-hairFinish')?.closest('.field, .card')
                || document.getElementById('stepCard');
              flashAndScroll(el);
            }, 80);
            return true;
          }
        }
        for (const sec of secs) {
          const matchedFid = (sec.fields || []).find(fid => {
            const def = fieldDefs[fid];
            const lbl = (def && def.label ? def.label : fid).toLowerCase();
            return lbl.includes(h);
          });
          if (matchedFid) {
            window.AfterglowStudio.goSection(sec.id);
            setTimeout(() => {
              const el = document.querySelector(`[data-field-id="${matchedFid}"], #field-${matchedFid}`)?.closest('.field')
                || document.getElementById('stepCard');
              flashAndScroll(el);
            }, 80);
            return true;
          }
          if ((sec.name || '').toLowerCase().includes(h) || (sec.id || '').toLowerCase().includes(h)) {
            window.AfterglowStudio.goSection(sec.id);
            setTimeout(() => flashAndScroll(document.getElementById('stepCard')), 80);
            return true;
          }
        }
      }
    }

    // 4. Fallback: cycle #tabs .tab or open ⌘K search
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

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
        <button type="button" class="ag-linter-pill is-clean" id="agLinterPill" aria-expanded="false" title="Check prompt for contradictions or bloat">
          <span class="ag-linter-dot"></span>
          <span id="agLinterLabel">✓ Prompt clean</span>
          <span class="ag-linter-chev">▾</span>
        </button>
      </div>
      <div class="ag-linter-panel" id="agLinterPanel" hidden></div>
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

      pill.classList.remove('is-clean', 'is-warn', 'is-error');
      if (!findings.length) {
        pill.classList.add('is-clean');
        labelEl.textContent = '✓ No conflicts';
        panel.innerHTML = `<div class="ag-linter-empty">No contradictory lighting, framing, moisture, or posture cues detected.</div>`;
        return;
      }

      const hasError = findings.some(f => f.severity === 'error');
      pill.classList.add(hasError ? 'is-error' : 'is-warn');
      labelEl.textContent = `⚠ ${findings.length} ${findings.length === 1 ? 'conflict' : 'conflicts'}`;

      panel.innerHTML = findings.map((f, idx) => `
        <div class="ag-linter-item sev-${escapeHtml(f.severity)}">
          <div class="ag-linter-item-head">
            <strong>${escapeHtml(f.title)}</strong>
            <button type="button" class="btn btn-quiet btn-small ag-linter-jump" data-idx="${idx}">Locate ↗</button>
          </div>
          <p class="ag-linter-item-desc">${escapeHtml(f.detail)}</p>
          <div class="ag-linter-evidence">
            <code>${escapeHtml(f.foundA)}</code>
            <span>vs</span>
            <code>${escapeHtml(f.foundB)}</code>
          </div>
        </div>
      `).join('');

      panel.querySelectorAll('.ag-linter-jump').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = findings[Number(btn.dataset.idx)];
          if (item) jumpToHint(item.fieldHints);
        });
      });
    }

    pill.addEventListener('click', () => {
      isOpen = !isOpen;
      panel.hidden = !isOpen;
      pill.setAttribute('aria-expanded', String(isOpen));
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
    document.addEventListener('input', scheduleLint);
    document.addEventListener('click', (e) => {
      if (e.target.closest('.choice, .preset, .ratio-chip, .seg-btn, #randomTop, #resetTop, #shuffleLooks')) {
        scheduleLint();
      }
    });

    // Initial check + lightweight fallback for async studio initialization
    render();
    setTimeout(render, 350);
  }

  root.AfterglowLinter = { analyzePrompt, splitPositiveNegative };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLinter);
  } else {
    initLinter();
  }
})(window);
