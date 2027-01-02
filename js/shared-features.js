/* ==========================================================================
   AFTERGLOW ATELIER ADVANCED FEATURES (js/shared-features.js)
   10 pure workbench features mounted non-destructively across all 11 studios:
   1. Multiple Workspace Drafts (Draft A / B / C)
   2. Aspect-Ratio Live Frame Guide
   3. Slot-Machine / Lock-and-Roll Strip
   4. Color Palette / Grade Swatch Picker
   5. Auto-Time-of-Day & Weather Sync
   6. Negative Prompt Preset Chips
   7. Prompt Translator / Rewriter Modes
   8. Weighted Emphasis Mode (0.7x / 1.0x / 1.3x)
   9. Natural-Language Prompt Parser ("Paste & Hydrate")
   10. "Why Did It Output That?" X-Ray View
   ========================================================================== */
(function (root) {
  'use strict';

  const DRAFT_KEY_PREFIX = 'afterglow_drafts_v1_';
  const FEAT_STATE_PREFIX = 'afterglow_feat_state_v1_';

  const PALETTES = [
    { id: 'none', label: 'Auto', colors: [], directive: '' },
    { id: 'warm_gold', label: 'Warm Film Gold', colors: ['#d8a962', '#a86b3a', '#f2dfc1', '#4a3525'], directive: 'Color palette & grade: warm golden film tones, honey highlights, soft amber skin warmth, deep espresso shadows.' },
    { id: 'cool_slate', label: 'Cool Editorial', colors: ['#7d8e9f', '#364554', '#d9e1e8', '#1b232b'], directive: 'Color palette & grade: cool editorial slate and steel blue undertones, crisp neutral whites, muted desaturated shadows.' },
    { id: 'coastal_teal', label: 'Coastal Teal', colors: ['#2f8f9d', '#7dc4cb', '#f1e5d1', '#1a424a'], directive: 'Color palette & grade: coastal teal highlights, airy sea-glass midtones, warm sunlit sand skin accents.' },
    { id: 'moody_espresso', label: 'Moody Espresso', colors: ['#5c3d2e', '#b88c66', '#241914', '#d4b89c'], directive: 'Color palette & grade: moody dark espresso shadows, warm bronze rim light, rich low-key contrast.' },
    { id: 'soft_linen', label: 'Soft Linen', colors: ['#e8dfd3', '#c8b8a6', '#8d8074', '#ffffff'], directive: 'Color palette & grade: soft linen ivory, muted oat beige, gentle airy pastel highlights, natural low contrast.' },
    { id: 'neon_velvet', label: 'Neon Velvet', colors: ['#c83e87', '#3f48cc', '#120d1d', '#f29bc1'], directive: 'Color palette & grade: cinematic magenta-violet and electric blue practical lighting reflecting off skin and hair.' }
  ];

  const TIMES = [
    { id: 'none', label: 'Auto', directive: '' },
    { id: 'golden', label: '🌅 Golden Hour', directive: 'Time & atmosphere: late golden hour sunlight raking from a low 15–20° angle, warm long shadows, soft backlit hair rim glow.' },
    { id: 'blue', label: '🌆 Blue Hour', directive: 'Time & atmosphere: twilight blue hour ambient sky, cool indigo fill balanced by subtle warm practical lights.' },
    { id: 'overcast', label: '☁ Overcast', directive: 'Time & atmosphere: soft diffused overcast daylight, shadowless even skin rendering, gentle sky catchlights.' },
    { id: 'rainy_night', label: '🌧 Rainy Night', directive: 'Time & atmosphere: rainy night atmosphere, damp reflective surfaces, slight atmospheric mist, soft wet hair sheen and glistening highlights.' },
    { id: 'noon', label: '☀ Harsh Noon', directive: 'Time & atmosphere: crisp high-noon direct sun, defined geometric shadows, vivid natural contrast and realistic squinting softness.' },
    { id: 'candle', label: '🕯 Candlelit', directive: 'Time & atmosphere: intimate candlelit warmth, soft flickering amber key close to the face, deep velvet falloff.' }
  ];

  const NEG_PRESETS = [
    { id: 'hands', label: 'Clean Hands', text: 'extra fingers, fused fingers, mutated hands, distorted wrists, awkward hand grip' },
    { id: 'skin', label: 'Real Skin', text: 'plastic skin, airbrushed wax texture, over-smoothed pores, heavy beauty filter, uncanny valley' },
    { id: 'people', label: 'No Extra People', text: 'extra people in frame, background photobombers, duplicate faces, crowd distractions' },
    { id: 'backdrop', label: 'No Studio BG', text: 'sterile white seamless backdrop, artificial studio void, flat fake background' },
    { id: 'hair', label: 'Clean Hairlines', text: 'floating stray hair blobs, helmet hair, unnatural wig hairline, blurred hair edges' },
    { id: 'text', label: 'No Text/Marks', text: 'watermark, signature, logo, random gibberish text, UI overlay, frame border' }
  ];

  const TONES = [
    { id: 'standard', label: 'Standard' },
    { id: 'tags', label: 'Tag List' },
    { id: 'editorial', label: 'Editorial' },
    { id: 'script', label: 'Cinematic' },
    { id: 'callsheet', label: 'Call-Sheet' },
    { id: 'camera', label: 'Camera Notes' }
  ];

  const MOMENT_TONES = [
    { id: 'none', label: 'Auto', directive: '' },
    { id: 'candid', label: 'Candid & Craft', directive: 'MOMENT TONE (Candid & Craft): Prioritize genuine unposed documentary realism, focused hands at work, natural quiet smiles, and unhurried authentic body language—zero forced posing or theatrical glamour.' },
    { id: 'balanced', label: 'Balanced Mix', directive: 'MOMENT TONE (Balanced Mix): Blend focused artisan craft with warm approachable charm—soft genuine half-smiles, comfortable shared presence, and effortless natural beauty in the moment.' },
    { id: 'warm', label: 'Warm & Playful', directive: 'MOMENT TONE (Warm & Playful): Capture light affectionate warmth, coy knowing half-smiles, playful glance through the mirror or across the frame, and relaxed breezy chemistry.' },
    { id: 'intimate', label: 'Intimate & Moody', directive: 'MOMENT TONE (Intimate & Moody): Lean into tender magnetic closeness, soft heavy-lidded eye contact, quiet breathy stillness, and velvety shadow depth with authentic skin texture.' }
  ];

  const PROXIMITIES = [
    { id: 'none', label: 'Auto', directive: '' },
    { id: 'wide', label: 'Spacious / Wide', directive: 'PROXIMITY & FRAMING (Spacious Environmental): Maintain generous breathing room showing full room architecture, surroundings, and natural distance (35mm environmental documentary perspective).' },
    { id: 'standard', label: 'Working Distance', directive: 'PROXIMITY & FRAMING (Natural Working Distance): Frame at a comfortable natural waist-up or chest-up distance keeping both posture and craft clearly legible (50mm candid perspective).' },
    { id: 'close', label: 'Close & Attentive', directive: 'PROXIMITY & FRAMING (Close & Attentive): Frame closely at shoulder-level leaning-in proximity, highlighting facial expressions, eyes, hair strands, and active hands with shallow depth of field (50mm–85mm f/1.8).' },
    { id: 'macro', label: 'Ultra-Close / Macro', directive: 'PROXIMITY & FRAMING (Ultra-Close Macro Detail): Tight intimate macro framing focused razor-sharp on hands, tools, skin micro-pores, and subtle nearby gaze with creamy bokeh falloff (85mm–100mm macro f/2.0–2.8).' }
  ];

  const SLOT_RULES = [
    { key: 'hair', label: 'Hair', re: /hair(?:cut|style|len)?|cut\b/i },
    { key: 'outfit', label: 'Outfit', re: /outfit|wardrobe|dress|gown|top\b|garment|look\b/i },
    { key: 'pose', label: 'Pose', re: /pose|posture|action|stance/i },
    { key: 'light', label: 'Light', re: /light|mood|glow/i },
    { key: 'lens', label: 'Lens', re: /lens|cam|shot|angle|fram/i },
    { key: 'place', label: 'Place', re: /bg|background|set\b|loc|place|env|scene/i }
  ];

  let state = {
    activeDraft: 'A',
    palette: 'none',
    time: 'none',
    negPresets: [],
    tone: 'standard',
    momentTone: 'none',
    proximity: 'none',
    weights: {}, // fieldId -> 0.7 | 1 | 1.3
    xray: false
  };

  function pageKey() {
    return (location.pathname.split('/').pop() || 'photoshoot.html').split('?')[0].replace(/\.html$/i, '');
  }

  const escapeHtml = (s) => root.AfterglowUtils.escapeHtml(s);
  const getApi = () => root.AfterglowUtils.getActiveStudioApi();
  const toast = (msg) => root.AfterglowUtils.toast(msg);

  function sanitizeWeights(rawWeights) {
    const out = {};
    if (!rawWeights || typeof rawWeights !== 'object' || Array.isArray(rawWeights)) return out;
    Object.entries(rawWeights).forEach(([k, v]) => {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 0.5 && n <= 1.5 && Math.abs(n - 1) >= 0.01) {
        out[k] = n;
      }
    });
    return out;
  }

  function loadFeatState() {
    try {
      const raw = JSON.parse(localStorage.getItem(FEAT_STATE_PREFIX + pageKey()) || 'null');
      if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
        state = {
          activeDraft: ['A', 'B', 'C'].includes(raw.activeDraft) ? raw.activeDraft : 'A',
          palette: PALETTES.some(p => p.id === raw.palette) ? raw.palette : 'none',
          time: TIMES.some(t => t.id === raw.time) ? raw.time : 'none',
          negPresets: Array.isArray(raw.negPresets) ? raw.negPresets.filter(id => NEG_PRESETS.some(n => n.id === id)) : [],
          tone: TONES.some(t => t.id === raw.tone) ? raw.tone : 'standard',
          momentTone: MOMENT_TONES.some(m => m.id === raw.momentTone) ? raw.momentTone : 'none',
          proximity: PROXIMITIES.some(p => p.id === raw.proximity) ? raw.proximity : 'none',
          weights: sanitizeWeights(raw.weights),
          xray: false
        };
      }
    } catch (e) {}
  }

  function resetState() {
    state.palette = 'none';
    state.time = 'none';
    state.negPresets = [];
    state.tone = 'standard';
    state.momentTone = 'none';
    state.proximity = 'none';
    state.weights = {};
    saveFeatState();
    syncFeatureControls();
  }

  function saveFeatState() {
    try {
      const copy = { ...state, xray: false };
      localStorage.setItem(FEAT_STATE_PREFIX + pageKey(), JSON.stringify(copy));
    } catch (e) {}
  }

  function getActiveRatio() {
    const chip = document.querySelector('.ratio-chip.active');
    if (chip?.dataset?.ratio) return chip.dataset.ratio.trim();
    const lbl = getApi()?.getValues?.()?.aspect?.label || '';
    const m = lbl.match(/\b(\d{1,2}:\d{1,2})\b/);
    return m ? m[1] : '4:5';
  }

  function splitPosNeg(text) {
    const r = root.AfterglowUtils.splitPositiveNegative(text, true);
    return { pos: r.positive, neg: r.negative };
  }

  // --- Weighted Emphasis Helper ---
  function getWeightedDirectives(api, adapter) {
    const fields = api?.getFields?.() || {};
    const values = api?.getValues?.() || {};
    const out = [];
    Object.entries(state.weights || {}).forEach(([k, w]) => {
      const num = Number(w);
      if (!num || Math.abs(num - 1) < 0.01) return;
      const valLabel = values[k]?.label || '';
      const fld = fields[k];
      const fLabel = String((typeof fld?.label === 'function' ? fld.label(api?.ctx) : fld?.label) || k);
      if (!valLabel) return;
      if (adapter === 'sdxl') {
        out.push(`(${valLabel}:${num.toFixed(1)})`);
      } else if (num > 1) {
        out.push(`Strongly emphasize ${fLabel.toLowerCase()}: ${valLabel}`);
      } else {
        out.push(`Keep ${fLabel.toLowerCase()} subtle/understated: ${valLabel}`);
      }
    });
    return out;
  }

  // --- Tone Rewriter ---
  function rewriteTone(pos, toneId) {
    const clean = String(pos || '').trim();
    if (!clean || toneId === 'standard') return clean;
    const flat = clean.replace(/^[ \t]*[•\-*]\s+/gm, '').replace(/\s*\n+\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
    if (toneId === 'tags') {
      return flat.split(/[.;,]+/).map(s => s.trim()).filter(s => s.length > 2 && s.length < 70).slice(0, 32).join(', ');
    }
    if (toneId === 'editorial') {
      return `EDITORIAL PORTRAIT — ${flat}`;
    }
    if (toneId === 'script') {
      const sentences = flat.split(/(?<=[.!?])\s+/).filter(Boolean);
      const head = sentences[0] || flat;
      const rest = sentences.slice(1).join(' ');
      return `SCENE DIRECTION\n${head}\n\nCAMERA & ACTION:\n${rest || head}`;
    }
    if (toneId === 'callsheet') {
      const items = flat.split(/(?<=[.!?])\s+/).filter(Boolean);
      return `PRODUCTION CALL-SHEET\n` + items.map((x, i) => `${String(i + 1).padStart(2, '0')}. ${x}`).join('\n');
    }
    if (toneId === 'camera') {
      const ratio = getActiveRatio();
      return `CAM/OPTICS NOTES [${ratio}]: ${flat}`;
    }
    return clean;
  }

  // --- Feature Layer (runs inside unified AfterglowTools pipeline) ---
  function isSceneFullOverrideActive() {
    const api = getApi();
    const studioKey = document.body?.dataset?.studio || api?.id || '';
    const activeScene = root.AfterglowScenes?.getActiveScene?.(studioKey) || null;
    if (!activeScene || !activeScene.overrideAll) return false;
    const hasFormatPicker = Array.isArray(api?.ctx?.cfg?.finishConfig?.outputFormats) && api.ctx.cfg.finishConfig.outputFormats.length > 0;
    return !hasFormatPicker || api?.getOutputType?.() === 'premade_scene';
  }

  function applyFeatureLayer(source) {
    const api = getApi();
    const adapter = root.AfterglowTools?.getActiveAdapter?.() || 'raw';
    const hasWeights = Object.values(state.weights || {}).some(w => Number(w) && Math.abs(Number(w) - 1) >= 0.01);
    if (state.palette === 'none' && state.time === 'none' && state.tone === 'standard' && state.momentTone === 'none' && state.proximity === 'none' && !state.negPresets.length && !hasWeights) {
      return source;
    }
    const suppressCreative = isSceneFullOverrideActive();
    let { pos, neg } = splitPosNeg(source);

    if (!suppressCreative) {
      const extraPos = [];
      const mt = MOMENT_TONES.find(m => m.id === state.momentTone);
      if (mt?.directive) extraPos.push(mt.directive);
      const pr = PROXIMITIES.find(p => p.id === state.proximity);
      if (pr?.directive) extraPos.push(pr.directive);
      const pal = PALETTES.find(p => p.id === state.palette);
      if (pal?.directive) extraPos.push(pal.directive);
      const tm = TIMES.find(t => t.id === state.time);
      if (tm?.directive) extraPos.push(tm.directive);
      const wDirs = getWeightedDirectives(api, adapter);
      if (wDirs.length) extraPos.push(adapter === 'sdxl' ? `Emphasis: ${wDirs.join(', ')}` : wDirs.join('. ') + '.');

      if (state.tone === 'tags' && extraPos.length) {
        const extraTags = extraPos
          .flatMap(d => String(d || '')
            .replace(/^[•\-*]\s*/, '')
            .replace(/^[A-Z0-9 /&()-]+:\s*/i, '')
            .split(/[.,;]+/))
          .map(s => s.replace(/\s+/g, ' ').trim())
          .filter(s => s.length > 2 && s.length <= 42)
          .slice(0, 12);
        const baseTags = rewriteTone(pos, 'tags')
          .split(',')
          .map(s => s.trim())
          .filter(Boolean)
          .slice(0, Math.max(8, 32 - extraTags.length));
        pos = Array.from(new Set([...baseTags, ...extraTags])).join(', ');
      } else {
        if (extraPos.length) {
          pos = pos ? `${pos}\n\n${extraPos.join('\n')}` : extraPos.join('\n');
        }
        pos = rewriteTone(pos, state.tone);
      }

      const negExtras = state.negPresets
        .map(id => NEG_PRESETS.find(n => n.id === id)?.text || '')
        .filter(Boolean);
      if (negExtras.length) {
        neg = neg ? `${neg}, ${negExtras.join(', ')}` : negExtras.join(', ');
      }
    }
    return neg ? `${pos}\n\nAVOID / NEGATIVE GUIDANCE:\n${neg}` : pos;
  }

  function applyFeatureTransforms() {
    if (root.AfterglowTools?.applyDisplayTransform) {
      root.AfterglowTools.applyDisplayTransform();
    }
    if (state.xray) renderXray();
  }

  // --- Feature 1: Drafts A / B / C ---
  function loadDrafts() {
    try {
      const obj = JSON.parse(localStorage.getItem(DRAFT_KEY_PREFIX + pageKey()) || '{}');
      return obj && typeof obj === 'object' ? obj : {};
    } catch (e) { return {}; }
  }
  function saveDrafts(obj) {
    try {
      localStorage.setItem(DRAFT_KEY_PREFIX + pageKey(), JSON.stringify(obj));
    } catch (e) {
      toast('Storage full — could not save draft.');
    }
  }
  function captureCurrentDraftSnapshot() {
    const api = getApi();
    if (!api?.getValues) return null;
    const vals = {};
    Object.entries(api.getValues()).forEach(([k, v]) => { if (v?.label) vals[k] = v.label; });
    const ctx = api.ctx;
    return {
      vals,
      aspectRatio: getActiveRatio(),
      customDirection: ctx?.getCustomDirection?.() || '',
      extraNegative: ctx?.getExtraNegative?.() || '',
      roleNote: ctx?.getRoleNote?.() || '',
      checkState: ctx?.checkState && typeof ctx.checkState === 'object' ? { ...ctx.checkState } : {},
      hairMoisture: ctx?.getMoisture?.() || 'dry',
      hideFaceModel: !!(ctx?.getHideFaceModel?.()),
      hideFaceStrategy: ctx?.getHideFaceStrategy?.() || 'auto',
      wardrobeMode: ctx?.getWardrobeMode?.() || 'ensemble',
      outputType: ctx?.getOutputType?.() || 'single',
      detailLevel: ctx?.getDetailLevel?.() || 'full',
      lookbookMode: !!(ctx?.getLookbookMode?.()),
      lookbookFormat: ctx?.getLookbookFormat?.() || 'campaign_4',
      activeShot: ctx?.getActiveShot?.() || 'all',
      lockedFields: Array.from(api.getLockedFields?.() || []),
      palette: state.palette,
      time: state.time,
      negPresets: [...state.negPresets],
      tone: state.tone,
      momentTone: state.momentTone,
      proximity: state.proximity,
      weights: { ...state.weights }
    };
  }
  function switchDraft(targetId) {
    if (!['A', 'B', 'C'].includes(targetId) || targetId === state.activeDraft) return;
    const api = getApi();
    const drafts = loadDrafts();
    const prevId = state.activeDraft;
    const curSnap = captureCurrentDraftSnapshot();
    if (curSnap) drafts[prevId] = curSnap;
    state.activeDraft = targetId;
    const next = drafts[targetId];
    let initializedFromPrev = false;
    if (next && api?.setValues) {
      state.palette = PALETTES.some(p => p.id === next.palette) ? next.palette : 'none';
      state.time = TIMES.some(t => t.id === next.time) ? next.time : 'none';
      state.negPresets = Array.isArray(next.negPresets) ? next.negPresets.filter(id => NEG_PRESETS.some(n => n.id === id)) : [];
      state.tone = TONES.some(t => t.id === next.tone) ? next.tone : 'standard';
      state.momentTone = MOMENT_TONES.some(m => m.id === next.momentTone) ? next.momentTone : 'none';
      state.proximity = PROXIMITIES.some(p => p.id === next.proximity) ? next.proximity : 'none';
      state.weights = sanitizeWeights(next.weights);
      const ctx = api.ctx;
      const fields = api.getFields?.() || {};
      if (ctx) {
        if (typeof next.customDirection === 'string') ctx.setCustomDirection?.(next.customDirection);
        if (typeof next.extraNegative === 'string') ctx.setExtraNegative?.(next.extraNegative);
        if (typeof next.roleNote === 'string') ctx.setRoleNote?.(next.roleNote);
        if (next.checkState && typeof next.checkState === 'object' && !Array.isArray(next.checkState) && ctx.checkState) {
          Object.entries(next.checkState).forEach(([k, v]) => {
            if (Object.prototype.hasOwnProperty.call(ctx.checkState, k)) ctx.checkState[k] = !!v;
          });
        }
        if (typeof next.hairMoisture === 'string') {
          ctx.setMoisture?.(next.hairMoisture);
          ctx.cfg?.onMoistureChange?.(next.hairMoisture, ctx);
        }
        if (typeof next.hideFaceModel === 'boolean' || Object.prototype.hasOwnProperty.call(next, 'vals')) {
          ctx.setHideFaceModel?.(next.hideFaceModel === true, typeof next.hideFaceStrategy === 'string' ? next.hideFaceStrategy : 'auto');
        }
        if (next.wardrobeMode === 'ensemble' || next.wardrobeMode === 'separates') {
          ctx.setWardrobeMode?.(next.wardrobeMode);
          ctx.cfg?.wardrobeSeparates?.onChange?.(next.wardrobeMode, ctx);
        }
        if (typeof next.outputType === 'string') {
          ctx.setOutputType?.(next.outputType);
          ctx.cfg?.onOutputTypeChange?.(next.outputType, ctx);
        }
        if (typeof next.detailLevel === 'string') ctx.setDetailLevel?.(next.detailLevel);
        if (typeof next.lookbookMode === 'boolean') ctx.setLookbookMode?.(next.lookbookMode, typeof next.activeShot === 'string' ? next.activeShot : undefined);
        if (typeof next.lookbookFormat === 'string') ctx.setLookbookFormat?.(next.lookbookFormat);
        if (typeof next.activeShot === 'string') ctx.setActiveShot?.(next.activeShot);
      }
      if (Array.isArray(next.lockedFields) && api.getLockedFields) {
        const locked = api.getLockedFields();
        locked.clear();
        next.lockedFields.filter(k => typeof k === 'string' && fields[k]).forEach(k => locked.add(k));
      }
      const patch = { ...(next.vals && typeof next.vals === 'object' && !Array.isArray(next.vals) ? next.vals : {}) };
      if (next.aspectRatio && fields.aspect?.opts) {
        const escR = String(next.aspectRatio).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const rx = new RegExp(`(?:^|[^0-9])${escR}(?:$|[^0-9])`);
        const aspectOpt = fields.aspect.opts.find(o => o.text === next.aspectRatio || rx.test(o.label || ''));
        if (aspectOpt) patch.aspect = aspectOpt;
        ctx?.cfg?.onRatioChange?.(next.aspectRatio, ctx);
      }
      api.setValues(patch);
      api.syncRoleBar?.();
    } else if (!next && curSnap) {
      drafts[targetId] = JSON.parse(JSON.stringify(curSnap));
      initializedFromPrev = true;
    }
    saveDrafts(drafts);
    saveFeatState();
    syncFeatureControls();
    toast(initializedFromPrev
      ? `Draft ${targetId} initialized from Draft ${prevId}.`
      : `Switched to Draft ${targetId}.`);
  }

  // --- Feature 2: Aspect-Ratio Live Frame Guide ---
  function updateFrameGuide() {
    const box = document.getElementById('agFrameGuideRect');
    const lbl = document.getElementById('agFrameGuideLabel');
    if (!box) return;
    const ratio = getActiveRatio();
    const [wRaw, hRaw] = ratio.split(':').map(Number);
    const w = wRaw > 0 ? wRaw : 4;
    const h = hRaw > 0 ? hRaw : 5;
    const maxDim = 28;
    if (w >= h) {
      box.style.width = maxDim + 'px';
      box.style.height = Math.max(12, Math.round(maxDim * (h / w))) + 'px';
    } else {
      box.style.height = maxDim + 'px';
      box.style.width = Math.max(12, Math.round(maxDim * (w / h))) + 'px';
    }
    if (lbl) lbl.textContent = ratio;
  }

  // --- Feature 3: Slot-Machine / Lock-and-Roll Strip ---
  function resolveSlots() {
    const api = getApi();
    const fields = api?.getFields?.() || {};
    const keys = Object.keys(fields);
    const used = new Set();
    return SLOT_RULES.map(rule => {
      const k = keys.find(key => {
        if (used.has(key)) return false;
        if (api?.isFieldVisible && !api.isFieldVisible(key)) return false;
        const opts = (api?.getVisibleOpts ? api.getVisibleOpts(key) : fields[key]?.opts) || [];
        return Array.isArray(opts) && opts.length > 1 && rule.re.test(key);
      });
      if (!k) return null;
      used.add(k);
      return { ...rule, fieldId: k, field: fields[k] };
    }).filter(Boolean);
  }

  function rollSingleSlot(fieldId) {
    const api = getApi();
    if (!api) return;
    const locked = api.getLockedFields?.() || new Set();
    const fld = api.getFields()?.[fieldId];
    const fldLabel = String((typeof fld?.label === 'function' ? fld.label(api?.ctx) : fld?.label) || fieldId);
    if (locked.has(fieldId)) {
      toast(`${fldLabel} is locked — unlock to roll.`);
      return;
    }
    const f = fld;
    const opts = (api?.getVisibleOpts ? api.getVisibleOpts(fieldId) : f?.opts) || [];
    if (!f || !Array.isArray(opts) || opts.length < 2) return;
    const cur = api.getValues()?.[fieldId];
    let pick = opts[Math.floor(Math.random() * opts.length)];
    if (pick === cur) pick = opts[(opts.indexOf(cur) + 1) % opts.length];
    api.setValues({ [fieldId]: pick });
    toast(`🎲 ${fldLabel}: ${pick.label}`);
  }

  // --- Feature 9: Natural-Language Prompt Parser ("Paste & Hydrate") ---
  function parsePromptIntoStudio(rawText) {
    const text = String(rawText || '').trim().toLowerCase();
    const api = getApi();
    if (!text || !api?.getFields) return { matched: 0, fields: [] };
    const fields = api.getFields();
    const locked = api.getLockedFields?.() || new Set();
    const patch = {};
    const matchedLabels = [];

    Object.entries(fields).forEach(([id, f]) => {
      if (locked.has(id)) return;
      if (api.isFieldVisible && !api.isFieldVisible(id)) return;
      const opts = (api.getVisibleOpts ? api.getVisibleOpts(id) : f.opts) || [];
      if (!Array.isArray(opts) || !opts.length) return;
      let best = null;
      let bestScore = 0;
      opts.forEach(o => {
        const lbl = String(o.label || '').toLowerCase().trim();
        if (lbl.length < 4 || /^keep reference|^auto\b|^none\b/.test(lbl)) return;
        const cleanLbl = lbl.split(/[·—(]/)[0].trim();
        if (cleanLbl.length >= 4 && text.includes(cleanLbl)) {
          const score = cleanLbl.length;
          if (score > bestScore) { bestScore = score; best = o; }
        }
      });
      if (best && bestScore >= 4) {
        patch[id] = best;
        const fLbl = String((typeof f?.label === 'function' ? f.label(api?.ctx) : f?.label) || id);
        matchedLabels.push(`${fLbl}: ${best.label}`);
      }
    });

    if (matchedLabels.length) {
      api.setValues(patch);
    }
    return { matched: matchedLabels.length, fields: matchedLabels };
  }

  function openParserModal() {
    let modal = document.getElementById('agParserModal');
    if (!modal) {
      const backdrop = document.createElement('div');
      backdrop.className = 'ag-tool-backdrop';
      backdrop.id = 'agParserBackdrop';
      modal = document.createElement('div');
      modal.className = 'ag-tool-modal';
      modal.id = 'agParserModal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Paste and Hydrate Prompt');
      modal.innerHTML = `
        <div class="ag-tool-head">
          <div>
            <h3>⤵ Paste &amp; Hydrate Prompt</h3>
            <p>Paste any existing prompt to auto-detect matching options and sync studio dropdowns.</p>
          </div>
          <button type="button" class="btn btn-quiet btn-small ag-parser-close">✕ Close</button>
        </div>
        <div class="ag-tool-body">
          <textarea id="agParserInput" class="prompt-area" style="min-height:140px;" placeholder="Paste an existing prompt here (e.g., chin-length french bob, golden hour, 85mm lens, satin slip dress)…"></textarea>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="btn btn-primary btn-small" id="agParserRunBtn">⚡ Match &amp; Hydrate</button>
            <span id="agParserResult" style="font-size:12px;color:var(--muted);"></span>
          </div>
          <div id="agParserMatches" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px;"></div>
        </div>
      `;
      document.body.append(backdrop, modal);
      let releaseFocus = null;
      const close = () => {
        backdrop.classList.remove('open');
        modal.classList.remove('open');
        if (releaseFocus) { const fn = releaseFocus; releaseFocus = null; fn(); }
      };
      backdrop.addEventListener('click', close);
      modal.querySelector('.ag-parser-close').addEventListener('click', close);
      modal.querySelector('#agParserRunBtn').addEventListener('click', () => {
        const res = parsePromptIntoStudio(modal.querySelector('#agParserInput').value);
        const rEl = modal.querySelector('#agParserResult');
        const mEl = modal.querySelector('#agParserMatches');
        rEl.textContent = res.matched ? `Matched ${res.matched} field(s).` : 'No exact option matches found — try including haircut, lens, or lighting terms.';
        mEl.innerHTML = res.fields.map(lbl => `<span class="ag-vault-badge">${escapeHtml(lbl)}</span>`).join('');
      });
      modal._agOpen = () => {
        backdrop.classList.add('open');
        modal.classList.add('open');
        if (root.AfterglowUtils?.trapFocus) {
          if (releaseFocus) releaseFocus();
          releaseFocus = root.AfterglowUtils.trapFocus(modal, close);
        }
        setTimeout(() => {
          try { modal.querySelector('#agParserInput')?.focus(); } catch (e) {}
        }, 10);
      };
    }
    modal._agOpen();
  }

  // --- Feature 10: X-Ray View ("Why Did It Output That?") ---
  function buildFieldSectionMap(api) {
    const map = {};
    const secs = api?.getSections?.() || [];
    secs.forEach(sec => {
      if (!sec?.id) return;
      []
        .concat(Array.isArray(sec.fields) ? sec.fields : [])
        .concat(Array.isArray(sec.fineTuneFields) ? sec.fineTuneFields : [])
        .forEach(fid => { if (fid && !map[fid]) map[fid] = sec.id; });
    });
    return map;
  }

  function renderXray() {
    const host = document.getElementById('agXrayPanel');
    if (!host) return;
    if (!state.xray) { host.classList.add('hidden'); return; }
    const api = getApi();
    const fields = api?.getFields?.() || {};
    const values = api?.getValues?.() || {};
    const locked = api?.getLockedFields?.() || new Set();
    const fStatus = (api?.getFieldStatus && api.getFieldStatus()) || {};
    const secMap = buildFieldSectionMap(api);
    const chips = [];
    Object.entries(values).forEach(([k, v]) => {
      if (!v?.label || /^auto\b|^none\b|^keep reference/i.test(v.label)) return;
      const w = state.weights[k] && Number(state.weights[k]) !== 1 ? ` · ${Number(state.weights[k]).toFixed(1)}×` : '';
      const lk = locked.has(k) ? '🔒 ' : '';
      const st = fStatus[k];
      const stTag = st?.status === 'ignored' ? ' ⊘' : (st?.status === 'overridden' ? ' ⚡' : (st?.status === 'rewritten' ? ' ↻' : ''));
      const stTitle = st?.reason ? `${st.status}: ${st.reason}` : 'Active in prompt';
      const fDef = fields[k];
      const fLbl = String((typeof fDef?.label === 'function' ? fDef.label(api?.ctx) : fDef?.label) || k);
      chips.push({ label: fLbl, val: `${lk}${v.label}${w}${stTag}`, fieldId: k, sec: secMap[k] || fDef?.section || '', cls: st?.status || 'active', title: stTitle });
    });
    if (state.palette !== 'none') chips.push({ label: 'Palette', val: PALETTES.find(p => p.id === state.palette)?.label || '', fieldId: '', cls: 'active', title: 'Active palette grade' });
    if (state.time !== 'none') chips.push({ label: 'Time', val: TIMES.find(t => t.id === state.time)?.label || '', fieldId: '', cls: 'active', title: 'Active time/atmosphere' });
    if (state.negPresets.length) chips.push({ label: 'Neg Bundles', val: state.negPresets.join(', '), fieldId: '', cls: 'active', title: 'Active negative presets' });

    host.innerHTML = `
      <div class="ag-xray-head"><strong>🔍 X-Ray Source Map (${chips.length})</strong><small>⊘ ignored · ⚡ overridden · ↻ rewritten</small></div>
      <div class="ag-xray-chips">
        ${chips.slice(0, 26).map(c => `<button type="button" class="ag-xray-chip is-${escapeHtml(c.cls)}" title="${escapeHtml(c.title)}" data-field="${escapeHtml(c.fieldId)}" data-sec="${escapeHtml(c.sec || '')}"><span>${escapeHtml(c.label)}:</span> <strong>${escapeHtml(c.val.slice(0, 32))}</strong></button>`).join('')}
      </div>
    `;
    host.classList.remove('hidden');
  }

  // --- Feature 8: Inject Weight Cycler onto Field Labels ---
  function enhanceFieldWeights() {
    document.querySelectorAll('#fields .field, .fine-tune-grid .field').forEach(wrap => {
      const id = wrap.dataset.fieldId;
      if (!id) return;
      const w = Number(state.weights[id] || 1);
      const existing = wrap.querySelector('.ag-weight-btn');
      if (existing) {
        existing.textContent = w === 1 ? '1.0×' : `${w.toFixed(1)}×`;
        existing.classList.toggle('active', w !== 1);
        return;
      }
      const titleWrap = wrap.querySelector('.label-title-wrap');
      if (!titleWrap) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ag-weight-btn' + (w !== 1 ? ' active' : '');
      btn.title = 'Cycle prompt emphasis weight (0.7× / 1.0× / 1.3×)';
      btn.textContent = w === 1 ? '1.0×' : `${w.toFixed(1)}×`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cur = Number(state.weights[id] || 1);
        const next = cur === 1 ? 1.3 : (cur > 1 ? 0.7 : 1);
        if (next === 1) delete state.weights[id];
        else state.weights[id] = next;
        btn.textContent = `${next.toFixed(1)}×`;
        btn.classList.toggle('active', next !== 1);
        saveFeatState();
        applyFeatureTransforms();
      });
      titleWrap.appendChild(btn);
    });
  }

  function syncFeatureControls() {
    const setPressed = (b, act) => {
      b.classList.toggle('active', act);
      b.setAttribute('aria-pressed', String(act));
    };
    document.querySelectorAll('.ag-draft-tab').forEach(b => setPressed(b, b.dataset.draft === state.activeDraft));
    document.querySelectorAll('.ag-palette-swatch').forEach(b => setPressed(b, b.dataset.palette === state.palette));
    document.querySelectorAll('.ag-time-chip[data-time]').forEach(b => setPressed(b, b.dataset.time === state.time));
    document.querySelectorAll('.ag-moment-tone-chip').forEach(b => setPressed(b, b.dataset.momentTone === state.momentTone));
    document.querySelectorAll('.ag-proximity-chip').forEach(b => setPressed(b, b.dataset.proximity === state.proximity));
    const moodSum = document.getElementById('agMoodSummary');
    if (moodSum) {
      const mt = MOMENT_TONES.find(m => m.id === state.momentTone)?.label || 'Auto';
      const pr = PROXIMITIES.find(p => p.id === state.proximity)?.label || 'Auto';
      const isCustom = state.momentTone !== 'none' || state.proximity !== 'none';
      moodSum.textContent = isCustom ? `${mt} · ${pr}` : 'Auto · Auto';
      moodSum.classList.toggle('is-custom', isCustom);
    }
    document.querySelectorAll('.ag-neg-chip').forEach(b => setPressed(b, state.negPresets.includes(b.dataset.neg)));
    const toneSel = document.getElementById('agToneSelect');
    if (toneSel) toneSel.value = state.tone;
    const xBtn = document.getElementById('agXrayBtn');
    if (xBtn) setPressed(xBtn, state.xray);
    updateFrameGuide();
    enhanceFieldWeights();
    applyFeatureTransforms();
  }

  function mountUI() {
    loadFeatState();
    const promptEl = document.getElementById('prompt');
    if (!promptEl || document.getElementById('agFeaturesDrawer')) return;

    // 1. Draft Tabs + Frame Guide right in preview toolbar
    const ratioRow = document.querySelector('.ratio-row');
    if (ratioRow && !document.getElementById('agFrameGuide')) {
      const guide = document.createElement('div');
      guide.className = 'ag-frame-guide';
      guide.id = 'agFrameGuide';
      guide.title = 'Live aspect ratio frame guide';
      guide.innerHTML = `<div class="ag-frame-guide-rect" id="agFrameGuideRect"><span class="ag-frame-guide-thirds"></span></div><span id="agFrameGuideLabel">4:5</span>`;
      ratioRow.appendChild(guide);
    }

    const previewToolbar = document.querySelector('.preview-toolbar');
    if (previewToolbar && !document.getElementById('agDraftBar')) {
      const draftBar = document.createElement('div');
      draftBar.className = 'ag-draft-bar';
      draftBar.id = 'agDraftBar';
      draftBar.innerHTML = `
        <span class="ag-draft-label">Draft:</span>
        ${['A', 'B', 'C'].map(d => `<button type="button" class="ag-draft-tab ${d === state.activeDraft ? 'active' : ''}" data-draft="${d}" aria-pressed="${d === state.activeDraft}">${d}</button>`).join('')}
        <button type="button" class="ag-feat-mini-btn" id="agParserOpenBtn" title="Paste any prompt to auto-fill controls">⤵ Hydrate</button>
        <button type="button" class="ag-feat-mini-btn" id="agXrayBtn" aria-pressed="${state.xray}" title="Inspect what generated each part of the prompt">🔍 X-Ray</button>
      `;
      previewToolbar.insertBefore(draftBar, previewToolbar.firstChild);
      draftBar.addEventListener('click', (e) => {
        const dt = e.target.closest('.ag-draft-tab');
        if (dt) switchDraft(dt.dataset.draft);
        else if (e.target.closest('#agParserOpenBtn')) openParserModal();
        else if (e.target.closest('#agXrayBtn')) {
          state.xray = !state.xray;
          const xb = e.target.closest('#agXrayBtn');
          xb.classList.toggle('active', state.xray);
          xb.setAttribute('aria-pressed', String(state.xray));
          renderXray();
        }
      });
    }

    // 2. X-Ray panel below prompt textarea
    if (!document.getElementById('agXrayPanel')) {
      const xray = document.createElement('div');
      xray.id = 'agXrayPanel';
      xray.className = 'ag-xray-panel hidden';
      promptEl.parentElement.insertBefore(xray, promptEl.nextSibling);
      xray.addEventListener('click', (e) => {
        const chip = e.target.closest('.ag-xray-chip');
        if (!chip) return;
        const sec = chip.dataset.sec;
        const fid = chip.dataset.field;
        if (sec) getApi()?.goSection?.(sec);
        if (fid) {
          const esc = (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') ? CSS.escape(fid) : String(fid).replace(/["\\]/g, '\\$&');
          const el = document.querySelector(`[data-field-id="${esc}"]`);
          if (el) {
            root.AfterglowShell?.openAncestorDetails?.(el);
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('atelier-flash');
            setTimeout(() => el.classList.remove('atelier-flash'), 1200);
          }
        }
      });
    }

    // 3. Compact collapsible Mood / Vibe & Proximity strip (Simple + Pro modes)
    const adapterBar = document.getElementById('agAdapterBar');
    const mountAnchor = adapterBar || promptEl;
    if (!document.getElementById('agQuickMoodBar')) {
      const mtCur = MOMENT_TONES.find(m => m.id === state.momentTone)?.label || 'Auto';
      const prCur = PROXIMITIES.find(p => p.id === state.proximity)?.label || 'Auto';
      const isCustom = state.momentTone !== 'none' || state.proximity !== 'none';
      const quickBar = document.createElement('details');
      quickBar.className = 'ag-quick-mood-bar';
      quickBar.id = 'agQuickMoodBar';
      if (isCustom) quickBar.open = true;
      quickBar.innerHTML = `
        <summary class="ag-mood-summary-row">
          <span class="ag-feat-title">Mood &amp; Proximity</span>
          <small class="ag-mood-summary-val ${isCustom ? 'is-custom' : ''}" id="agMoodSummary">${escapeHtml(isCustom ? `${mtCur} · ${prCur}` : 'Auto · Auto')}</small>
        </summary>
        <div class="ag-mood-body">
          <div class="ag-feat-row">
            <span class="ag-feat-title">Mood / Vibe</span>
            <div class="ag-chip-strip">
              ${MOMENT_TONES.map(m => `<button type="button" class="ag-time-chip ag-moment-tone-chip ${m.id === state.momentTone ? 'active' : ''}" data-moment-tone="${m.id}" aria-pressed="${m.id === state.momentTone}">${escapeHtml(m.label)}</button>`).join('')}
            </div>
          </div>
          <div class="ag-feat-row">
            <span class="ag-feat-title">Proximity</span>
            <div class="ag-chip-strip">
              ${PROXIMITIES.map(p => `<button type="button" class="ag-time-chip ag-proximity-chip ${p.id === state.proximity ? 'active' : ''}" data-proximity="${p.id}" aria-pressed="${p.id === state.proximity}">${escapeHtml(p.label)}</button>`).join('')}
            </div>
          </div>
        </div>
      `;
      quickBar.addEventListener('click', (e) => {
        const mtBtn = e.target.closest('.ag-moment-tone-chip');
        if (mtBtn) {
          state.momentTone = mtBtn.dataset.momentTone;
          saveFeatState();
          syncFeatureControls();
          toast(`Mood / Vibe: ${MOMENT_TONES.find(m => m.id === state.momentTone)?.label}`);
          return;
        }
        const prBtn = e.target.closest('.ag-proximity-chip');
        if (prBtn) {
          state.proximity = prBtn.dataset.proximity;
          saveFeatState();
          syncFeatureControls();
          toast(`Proximity: ${PROXIMITIES.find(p => p.id === state.proximity)?.label}`);
        }
      });
      mountAnchor.parentElement.insertBefore(quickBar, mountAnchor);
    }

    // 4. Collapsible Pro Creative Strip (Slots · Palette · Time/Weather · Neg Bundles · Tone)
    const slots = resolveSlots();
    const drawer = document.createElement('details');
    drawer.className = 'ag-features-drawer';
    drawer.id = 'agFeaturesDrawer';
    drawer.innerHTML = `
      <summary>⚙ Creative Controls <small>Slots · Palette · Time · Tone · Exclusions</small></summary>
      <div class="ag-features-body">
        ${slots.length ? `
          <div class="ag-feat-row">
            <span class="ag-feat-title">Slot Roll</span>
            <div class="ag-slot-strip">
              ${slots.map(s => `<button type="button" class="ag-slot-btn" data-field="${escapeHtml(s.fieldId)}" title="Roll ${escapeHtml(s.label)} only">🎲 ${escapeHtml(s.label)}</button>`).join('')}
            </div>
          </div>` : ''}
        <div class="ag-feat-row">
          <span class="ag-feat-title">Palette</span>
          <div class="ag-palette-strip">
            ${PALETTES.map(p => `
              <button type="button" class="ag-palette-swatch ${p.id === state.palette ? 'active' : ''}" data-palette="${p.id}" aria-pressed="${p.id === state.palette}" title="${escapeHtml(p.label)}">
                ${p.colors.length ? p.colors.map(c => `<i style="background:${c}"></i>`).join('') : `<span>${escapeHtml(p.label)}</span>`}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="ag-feat-row">
          <span class="ag-feat-title">Time</span>
          <div class="ag-chip-strip">
            ${TIMES.map(t => `<button type="button" class="ag-time-chip ${t.id === state.time ? 'active' : ''}" data-time="${t.id}" aria-pressed="${t.id === state.time}">${escapeHtml(t.label)}</button>`).join('')}
          </div>
        </div>
        <div class="ag-feat-row">
          <span class="ag-feat-title">Avoid</span>
          <div class="ag-chip-strip">
            ${NEG_PRESETS.map(n => `<button type="button" class="ag-neg-chip ${state.negPresets.includes(n.id) ? 'active' : ''}" data-neg="${n.id}" aria-pressed="${state.negPresets.includes(n.id)}">${escapeHtml(n.label)}</button>`).join('')}
          </div>
        </div>
        <div class="ag-feat-row">
          <span class="ag-feat-title">Tone</span>
          <select id="agToneSelect" class="ag-budget-select" aria-label="Prompt tone rewriter">
            ${TONES.map(t => `<option value="${t.id}" ${t.id === state.tone ? 'selected' : ''}>${escapeHtml(t.label)}</option>`).join('')}
          </select>
        </div>
      </div>
    `;
    mountAnchor.parentElement.insertBefore(drawer, mountAnchor);

    drawer.addEventListener('click', (e) => {
      const slotBtn = e.target.closest('.ag-slot-btn');
      if (slotBtn) { rollSingleSlot(slotBtn.dataset.field); return; }
      const palBtn = e.target.closest('.ag-palette-swatch');
      if (palBtn) {
        state.palette = palBtn.dataset.palette;
        saveFeatState();
        syncFeatureControls();
        toast(`Palette: ${PALETTES.find(p => p.id === state.palette)?.label}`);
        return;
      }
      const tmBtn = e.target.closest('.ag-time-chip[data-time]');
      if (tmBtn) {
        state.time = tmBtn.dataset.time;
        saveFeatState();
        syncFeatureControls();
        toast(`Atmosphere: ${TIMES.find(t => t.id === state.time)?.label}`);
        return;
      }
      const negBtn = e.target.closest('.ag-neg-chip');
      if (negBtn) {
        const id = negBtn.dataset.neg;
        if (state.negPresets.includes(id)) state.negPresets = state.negPresets.filter(x => x !== id);
        else state.negPresets.push(id);
        saveFeatState();
        syncFeatureControls();
      }
    });

    drawer.querySelector('#agToneSelect')?.addEventListener('change', (e) => {
      state.tone = e.target.value;
      saveFeatState();
      applyFeatureTransforms();
      toast(`Tone: ${TONES.find(t => t.id === state.tone)?.label}`);
    });

    // Register cleanly inside the unified AfterglowTools prompt pipeline
    if (root.AfterglowTools?.registerLayer) {
      root.AfterglowTools.registerLayer('features', applyFeatureLayer);
    }

    // React to prompt rebuilds, studio reset, and section navigation
    document.addEventListener('afterglow:prompt-built', () => {
      updateFrameGuide();
      enhanceFieldWeights();
      if (state.xray) renderXray();
    });
    document.addEventListener('afterglow:studio-reset', resetState);
    document.querySelector('#tabs')?.addEventListener('click', () => setTimeout(enhanceFieldWeights, 40));

    updateFrameGuide();
    enhanceFieldWeights();
    if (state.palette !== 'none' || state.time !== 'none' || state.negPresets.length || state.tone !== 'standard' || state.momentTone !== 'none' || state.proximity !== 'none' || Object.keys(state.weights).length) {
      applyFeatureTransforms();
    }
  }

  function getActiveProLabels() {
    const out = [];
    if (state.palette !== 'none') out.push(`Palette: ${PALETTES.find(p => p.id === state.palette)?.label || state.palette}`);
    if (state.time !== 'none') out.push(`Time: ${TIMES.find(t => t.id === state.time)?.label || state.time}`);
    if (state.negPresets.length) out.push(`Avoid ×${state.negPresets.length}`);
    if (state.tone !== 'standard') out.push(`Tone: ${TONES.find(t => t.id === state.tone)?.label || state.tone}`);
    const wc = Object.values(state.weights || {}).filter(w => Number(w) && Math.abs(Number(w) - 1) >= 0.01).length;
    if (wc) out.push(`Weights ×${wc}`);
    return out;
  }

  root.AfterglowFeatures = {
    init: mountUI,
    parsePromptIntoStudio,
    rewriteTone,
    applyFeatureTransforms,
    switchDraft,
    resetState,
    getActiveProLabels,
    PALETTES,
    TIMES,
    NEG_PRESETS,
    TONES,
    MOMENT_TONES,
    PROXIMITIES,
    getMomentTone: () => state.momentTone,
    getProximity: () => state.proximity
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountUI);
  } else {
    mountUI();
  }
})(window);
