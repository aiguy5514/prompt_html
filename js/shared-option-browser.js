/* ==========================================================================
   AFTERGLOW SHARED OPTION BROWSER & SMART SEARCH (js/shared-option-browser.js)
   Provides multi-token full-text search, Starred/Recent persistence, and a
   spacious two-pane Option Browser modal for 30+ / 100+ option menus.
   ========================================================================== */
(function () {
  'use strict';

  const FAV_KEY = 'afterglow_fav_opts_v1';
  const RECENT_KEY = 'afterglow_recent_opts_v1';
  const VIEW_KEY = 'afterglow_ob_view_v1';

  // Share Starred & Recently Used across equivalent studio-aliased fields
  const SHARED_FIELD_KEYS = {
    hair: '__shared_hair__',
    salonHaircut: '__shared_hair__',
    tattooHair: '__shared_hair__',
    prepHair: '__shared_hair__',
    vidHair: '__shared_hair__',
    sbHair: '__shared_hair__',
    romanceHair: '__shared_hair__',
    gymHair: '__shared_hair__',
    beachHair: '__shared_hair__',
    tfAfterHair: '__shared_hair__',
    haircut: '__shared_hair__',
    outfit: '__shared_outfit__',
    vidOutfit: '__shared_outfit__',
    sbOutfit: '__shared_outfit__',
    romanceOutfit: '__shared_outfit__',
    tfAfterOutfit: '__shared_outfit__',
    lighting: '__shared_lighting__',
    romanceLighting: '__shared_lighting__',
    gymLighting: '__shared_lighting__',
    beachLighting: '__shared_lighting__',
    tfLighting: '__shared_lighting__',
    expression: '__shared_expression__',
    romanceExpression: '__shared_expression__',
    gymExpression: '__shared_expression__',
    beachExpression: '__shared_expression__',
    maleInteraction: '__shared_touch__',
    romanceTouch: '__shared_touch__'
  };
  function canonicalFieldKey(fieldId) {
    return SHARED_FIELD_KEYS[fieldId] || fieldId;
  }

  function loadViewMode() {
    try { return localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid'; } catch (e) { return 'grid'; }
  }
  function saveViewMode(mode) {
    try { localStorage.setItem(VIEW_KEY, mode === 'list' ? 'list' : 'grid'); } catch (e) {}
  }

  // Auto-categorize flat lists (like Quick Storyboard Preset) so the left sidebar
  // and grid group headers are always rich and scannable even when options lack explicit cats.
  const AUTO_CAT_RULES = [
    ['💧 Basin & Wash', /\b(?:basin|shampoo|scalp massage|rinse|wash|hydro|wet[- ]to[- ]dry)\b/i],
    ['🪑 Low Stool & Intimate', /\b(?:stool|low stool|intimate|whisper|chin[- ]tilt)\b/i],
    ['♨️ Cape & Towel Prep', /\b(?:cape|hot towel|towel|neck strip|collarbone duster|unfasten)\b/i],
    ['💨 Blowout & Styling', /\b(?:blowout|dryer|breeze|hair[- ]toss|ear[- ]tuck|tail[- ]comb|round[- ]brush|comb)\b/i],
    ['🌙 After-Hours & Mood', /\b(?:after[- ]hours|chai|candle|evening|night|sunset|golden|dusk|moon|rain)\b/i],
    ['💈 Chair & Mirror', /\b(?:chair|mirror|barber|salon|vanity|station|spin|lean)\b/i],
    ['👥 2-Person & Couple', /\b(?:2[- ]?person|couple|duo|partner|artist|mua|coach|trainer|barber)\b/i],
    ['💋 Solo & Editorial', /\b(?:solo|editorial|portrait|selfie|lookbook|glamour|close[- ]up)\b/i]
  ];

  const MAKEOVER_CAT_RULES = [
    ['✂️ Fresh Cut & Shape', /\b(?:cut|chop|trim|bob|lob|pixie|shag|layer|bangs|fringe|shear|clipper|fade|buzz|reveal)\b/i],
    ['🎨 Color & Gloss', /\b(?:color|colour|balayage|highlight|gloss|glaze|tint|dye|blonde|brunette|copper|red|root|toner|shadow)\b/i],
    ['💧 Wash & Treatment', /\b(?:wash|rinse|shampoo|basin|mask|steam|hydration|keratin|scalp|oil|conditioning|wet)\b/i],
    ['💨 Blowout & Styling', /\b(?:blowout|blow-?dry|curl|wave|flat-?iron|straight|roller|set|volume|flip|part|brush|comb|tuck)\b/i],
    ['💄 Glam & Finish', /\b(?:makeup|glam|lip|brow|lash|blush|glow|touch[- ]up|finish|polish|spray|serum)\b/i]
  ];

  // Clean visual sub-group headers when browsing a single oversized category (36+ items)
  const SUBGROUP_RULES = {
    bob: [
      ['French & Italian', /\b(?:french|italian|bixie)\b/i],
      ['Lob & Shoulder-Length', /\b(?:lob|long bob|collarbone|shoulder)\b/i],
      ['Angled & Asymmetric', /\b(?:angled|asymmetric|a-line|graduated|inverted)\b/i],
      ['Blunt, Sleek & Glass', /\b(?:blunt|sleek|glass|sculpted|polished|straight|box)\b/i],
      ['Shaggy, Layered & Wavy', /\b(?:shag|shaggy|layered|airy|textured|wave|wavy|choppy|tousled|wolf)\b/i],
      ['With Bangs / Fringe', /\b(?:bangs|fringe|curtain|wispy)\b/i]
    ],
    separates: [
      ['Denim & Shorts', /\b(?:denim|jeans|cutoffs|shorts|acid-wash|levi)\b/i],
      ['Skirts & Satin', /\b(?:skirt|satin|silk|slip|pleat|midi|mini)\b/i],
      ['Blazers & Tailored Trousers', /\b(?:blazer|trouser|pants|waistcoat|tailored|suit)\b/i],
      ['Corsets & Bustiers', /\b(?:corset|bustier|breastplate|halter|cami|lace-trim)\b/i],
      ['Shirts, Blouses & Knits', /\b(?:shirt|blouse|knit|tee|tank|crop|top|sweater|cardigan)\b/i]
    ],
    beauty: [
      ['Hair Touch & Movement', /\b(?:hair|ends|crown|tendril|flip|tuck|comb|brush|mid-turn)\b/i],
      ['Jewelry & Wardrobe Adjust', /\b(?:earring|bracelet|collar|lapel|sleeve|cuff|necklace|ring|watch|adjusting)\b/i],
      ['Face, Chin & Neckline', /\b(?:chin|cheek|jaw|neck|neckline|collarbone|lip|brow|profile)\b/i],
      ['Seated & Leaning', /\b(?:sit|sitting|seated|chair|stool|lean|leaning)\b/i]
    ],
    smiling: [
      ['Big Laugh & Toothy Grin', /\b(?:laugh|laughing|laughter|toothy|excited|joyful|beam|grin)\b/i],
      ['Subtle, Closed-Lip & Half-Smile', /\b(?:subtle|closed-lip|half-smile|smirk|soft|gentle|tiny|shy)\b/i],
      ['Playful & Cheeky', /\b(?:mischievous|playful|tongue|wink|raised eyebrow|cheeky|flirty|teasing)\b/i],
      ['Composed & Serene', /\b(?:composed|elegant|relaxed|daydream|serene|calm|poised|warm)\b/i]
    ],
    cutting: [
      ['Face-Frame & Bangs', /\b(?:bang|fringe|tendril|cheek|face-fram|front)\b/i],
      ['Nape & Perimeter', /\b(?:nape|perimeter|neck|base|weight line|blunt|guide)\b/i],
      ['Scissor-Over-Comb & Blending', /\b(?:scissor-over-comb|comb|blend|taper|fade|graduation|over-direct)\b/i],
      ['Point-Cutting & Texture', /\b(?:point-cut|thinning|texture|feather|chip|channel|carv|slid|razor|dry visual)\b/i],
      ['Layers & Bulk Removal', /\b(?:layer|bulk|occipital|club-cut|ribbon|section|elevation)\b/i]
    ],
    gown: [
      ['Slip, Silk & Satin', /\b(?:slip|silk|satin|cowl|bias)\b/i],
      ['Structured & Sculptural', /\b(?:sculpt|origami|pleat|column|architectural|corset)\b/i],
      ['Illusion, Lace & Backless', /\b(?:illusion|tulle|lace|backless|cutout|sheer|open-back|slit)\b/i],
      ['Draped & Grecian', /\b(?:drape|grecian|cape|asymmetric|one-shoulder|halter)\b/i]
    ],
    layer: [
      ['Butterfly & Feather', /\b(?:butterfly|feather|farrah|flick|flip)\b/i],
      ['Hush, Ghost & Airy', /\b(?:hush|ghost|airy|invisible|internal|soft|wispy)\b/i],
      ['Blowout & Volume', /\b(?:blowout|blow-dry|bouncy|90s|volume|roller|round-brush)\b/i],
      ['Face-Framing & Curtain', /\b(?:face-fram|curtain|cheek|money piece|bang|fringe)\b/i]
    ]
  };

  function resolveCategories(opts, fieldId, customGetCat) {
    if (CATEGORY_BROWSE_IDS.has(fieldId)) {
      return { cats: [], getCat: () => 'all' };
    }
    const rawCat = (o) => {
      const c = typeof customGetCat === 'function' ? customGetCat(o) : (o && o.cat);
      return (c && c !== 'all' && c !== 'General') ? c : '';
    };
    const explicitCats = [];
    const seenExplicit = new Set();
    let uncatCount = 0;
    opts.forEach(o => {
      const c = rawCat(o);
      if (c) {
        if (!seenExplicit.has(c)) {
          seenExplicit.add(c);
          explicitCats.push(c);
        }
      } else {
        uncatCount++;
      }
    });

    if (explicitCats.length >= 2 && uncatCount < Math.max(12, opts.length * 0.35)) {
      return {
        cats: uncatCount > 0 ? [...explicitCats, '__other__'] : explicitCats,
        getCat: (o) => rawCat(o) || '__other__'
      };
    }

    // Semantic auto-categorization for flat lists or fields with large uncategorized dumps
    const rules = (fieldId === 'makeover') ? MAKEOVER_CAT_RULES : AUTO_CAT_RULES;
    if (opts.length >= 8 && (uncatCount >= 8 || explicitCats.length < 2)) {
      const catMap = new Map();
      const bucketCounts = new Map();
      opts.forEach(o => {
        const existing = rawCat(o);
        if (existing) {
          catMap.set(o, existing);
          bucketCounts.set(existing, (bucketCounts.get(existing) || 0) + 1);
          return;
        }
        const hay = `${o.label || ''} ${o.text || ''}`;
        let matched = null;
        for (const [catName, rx] of rules) {
          if (rx.test(hay)) { matched = catName; break; }
        }
        const key = matched || '__other__';
        catMap.set(o, key);
        bucketCounts.set(key, (bucketCounts.get(key) || 0) + 1);
      });
      const orderedCats = [];
      for (const c of explicitCats) {
        if (bucketCounts.get(c)) orderedCats.push(c);
      }
      for (const [catName] of rules) {
        if (!seenExplicit.has(catName) && bucketCounts.get(catName)) orderedCats.push(catName);
      }
      if (bucketCounts.get('__other__')) orderedCats.push('__other__');
      if (orderedCats.length >= 2) {
        return {
          cats: orderedCats,
          getCat: (o) => catMap.get(o) || '__other__'
        };
      }
    }

    if (explicitCats.length >= 2) {
      return {
        cats: uncatCount > 0 ? [...explicitCats, '__other__'] : explicitCats,
        getCat: (o) => rawCat(o) || '__other__'
      };
    }

    return { cats: [], getCat: () => 'all' };
  }

  function extractMetaBadges(o) {
    const badges = [];
    const lbl = String(o.label || '');
    const txt = String(o.text || '');
    const full = `${lbl} ${txt}`;

    // Grid layout badge (2×2, 2×3, 1×3, 2×1)
    const gridM = full.match(/\b([123])\s*[x×]\s*([123])\b/i);
    if (gridM) badges.push({ label: `${gridM[1]}×${gridM[2]}`, cls: 'is-grid' });

    // Subject count badge (only on collage / storyboard / multi-person style lists)
    if (/\b(?:2[- ]?person|couple|duo|partner|barber\s*&\s*client|artist\s*&\s*client|coach|trainer|mua)\b/i.test(full)) {
      badges.push({ label: '2-Person', cls: 'is-duo' });
    } else if (/\bsolo\b/i.test(lbl)) {
      badges.push({ label: 'Solo', cls: 'is-solo' });
    }

    // Moisture state badge
    if (/\b(?:wet[- ]to[- ]dry)\b/i.test(full)) badges.push({ label: 'Wet→Dry', cls: 'is-wet' });
    else if (/\b(?:soaked|wet[- ]look|drenched|basin|rinse)\b/i.test(lbl)) badges.push({ label: 'Wet', cls: 'is-wet' });
    else if (/\b(?:damp|mist|spray)\b/i.test(lbl)) badges.push({ label: 'Damp', cls: 'is-wet' });

    return badges.slice(0, 3);
  }

  function getOptKey(o) {
    if (!o) return '';
    if (o.value !== undefined && o.value !== null && String(o.value) !== '') return String(o.value);
    return `${o.cat || 'all'}::${o.label || ''}`;
  }

  function loadMap(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveMap(key, map) {
    try { localStorage.setItem(key, JSON.stringify(map)); } catch (e) {}
  }

  function mergeUnique(primary, secondary, limit) {
    const out = [];
    const seen = new Set();
    for (const arr of [primary, secondary]) {
      if (!Array.isArray(arr)) continue;
      for (const item of arr) {
        if (!item || seen.has(item)) continue;
        seen.add(item);
        out.push(item);
        if (out.length >= limit) return out;
      }
    }
    return out;
  }

  function getFavorites(fieldId) {
    const m = loadMap(FAV_KEY);
    const ck = canonicalFieldKey(fieldId);
    if (ck !== fieldId) return mergeUnique(m[ck], m[fieldId], 50);
    return Array.isArray(m[ck]) ? m[ck] : [];
  }
  function toggleFavorite(fieldId, label) {
    const m = loadMap(FAV_KEY);
    const ck = canonicalFieldKey(fieldId);
    const arr = ck !== fieldId ? mergeUnique(m[ck], m[fieldId], 50) : (Array.isArray(m[ck]) ? [...m[ck]] : []);
    const idx = arr.indexOf(label);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.unshift(label);
    m[ck] = arr.slice(0, 50);
    if (ck !== fieldId && m[fieldId]) delete m[fieldId];
    saveMap(FAV_KEY, m);
    return idx < 0;
  }

  function getRecents(fieldId) {
    const m = loadMap(RECENT_KEY);
    const ck = canonicalFieldKey(fieldId);
    if (ck !== fieldId) return mergeUnique(m[ck], m[fieldId], 10);
    return Array.isArray(m[ck]) ? m[ck] : [];
  }
  function recordRecent(fieldId, label) {
    if (!fieldId || !label) return;
    const m = loadMap(RECENT_KEY);
    const ck = canonicalFieldKey(fieldId);
    const base = ck !== fieldId ? mergeUnique(m[ck], m[fieldId], 10) : (Array.isArray(m[ck]) ? m[ck] : []);
    const arr = base.filter(x => x !== label);
    arr.unshift(label);
    m[ck] = arr.slice(0, 10);
    if (ck !== fieldId && m[fieldId]) delete m[fieldId];
    saveMap(RECENT_KEY, m);
  }

  function matchesTokens(blob, query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    const hay = (blob || '').toLowerCase();
    return tokens.every(t => hay.includes(t));
  }

  const escapeHtml = (s) => window.AfterglowUtils.escapeHtml(s);

  const QUICK_PILL_DEFS = [
    // Tools & Grooming
    { label: 'Razor', q: 'razor', re: /\brazors?\b/ },
    { label: 'Foil Shaver', q: 'foil', re: /\b(?:foil|shaver)\b/ },
    { label: 'Trimmer', q: 'trimmer', re: /\btrimmers?\b/ },
    { label: 'Clipper', q: 'clipper', re: /\bclippers?\b/ },
    { label: 'Scissors', q: 'scissor', re: /\b(?:scissors?|shears?)\b/ },
    { label: 'Combing', q: 'comb', re: /\bcomb(?:ing|s)?\b/ },
    { label: 'Lather / Foam', q: 'lather', re: /\b(?:lather|foam)\b/ },
    { label: 'Steam Towel', q: 'towel', re: /\btowels?\b/ },
    // Anatomy & Zones
    { label: 'Nape', q: 'nape', re: /\bnape\b/ },
    { label: 'Cheek / Jaw', q: 'jawline', re: /\b(?:jawline|jaw|cheekbone|cheek)\b/ },
    { label: 'Behind Ear', q: 'ear', re: /\bbehind[- ]the[- ]ear|\bbehind[- ]ear|\bearlobe\b/ },
    { label: 'Temples', q: 'temple', re: /\btemples?\b/ },
    { label: 'Sideburns', q: 'sideburn', re: /\bsideburns?\b/ },
    { label: 'Crown', q: 'crown', re: /\bcrown\b/ },
    { label: 'Bangs', q: 'bangs', re: /\b(?:bangs|fringe)\b/ },
    { label: 'Layers', q: 'layer', re: /\b(?:layers?|layered)\b/ },
    { label: 'Ends / Tips', q: 'ends', re: /\b(?:ends|tips)\b/ },
    // Haircuts & Moisture
    { label: 'Bob', q: 'bob', re: /\bbobs?\b/ },
    { label: 'Pixie', q: 'pixie', re: /\bpixie\b/ },
    { label: 'Ponytail', q: 'pony', re: /\bponytail\b/ },
    { label: 'Blowout / Dry', q: 'blow', re: /\b(?:blowout|blow-?dry|blown-?out)\b/ },
    { label: 'Wet / Mist', q: 'wet', re: /\b(?:wet|mist|soaked|damp)\b/ },
    // Pose, Camera & Wardrobe
    { label: 'Mirror', q: 'mirror', re: /\bmirrors?\b/ },
    { label: 'Profile', q: 'profile', re: /\bprofile\b/ },
    { label: 'Over-Shoulder', q: 'over-the-shoulder', re: /\bover[- ](?:the[- ])?shoulder\b/ },
    { label: 'Seated', q: 'seated', re: /\b(?:seated|sitting|stool|chair)\b/ },
    { label: 'Standing', q: 'standing', re: /\bstanding\b/ },
    { label: 'Walking', q: 'walking', re: /\b(?:walking|stride|stroll)\b/ },
    { label: 'Close-Up', q: 'close-up', re: /\bclose[- ]up\b/ },
    { label: 'Wide Shot', q: 'wide', re: /\bwide[- ](?:shot|angle|leg)\b/ },
    { label: 'Macro', q: 'macro', re: /\bmacro\b/ },
    { label: 'Low Angle', q: 'low-angle', re: /\blow[- ]angle\b/ },
    { label: 'Sunset', q: 'sunset', re: /\b(?:sunset|golden[- ]hour|dusk)\b/ },
    { label: 'Neon', q: 'neon', re: /\bneon\b/ },
    { label: 'Daylight', q: 'daylight', re: /\bdaylight\b/ },
    { label: 'Saree', q: 'saree', re: /\bsaree\b/ },
    { label: 'Denim', q: 'denim', re: /\b(?:denim|jeans)\b/ },
    { label: 'Bikini', q: 'bikini', re: /\bbikini\b/ },
    { label: 'Linen', q: 'linen', re: /\blinen\b/ },
    { label: 'Leather', q: 'leather', re: /\bleather\b/ }
  ];

  const STOP_WORDS = new Set([
    'with', 'from', 'that', 'this', 'into', 'over', 'your', 'just', 'very', 'more',
    'some', 'only', 'both', 'each', 'hair', 'model', 'woman', 'female', 'adult',
    'look', 'style', 'scene', 'frame', 'panel', 'clean', 'soft', 'warm', 'natural',
    'authentic', 'subtle', 'gentle', 'client', 'male', 'barber', 'active', 'length',
    'finish', 'sheen', 'light', 'texture', 'front', 'back', 'side', 'wearing'
  ]);

  function computePillsForPool(pool) {
    if (!pool || pool.length < 6) return [];
    const blobs = pool.map(o => `${o.label || ''} ${o.text || ''}`.toLowerCase());
    const curated = [];
    const usedQ = new Set();

    QUICK_PILL_DEFS.forEach(p => {
      const cnt = blobs.filter(b => p.re.test(b)).length;
      if (cnt >= 2 && cnt < pool.length) {
        const ratio = cnt / pool.length;
        const score = 1 - Math.abs(ratio - 0.3);
        curated.push({ label: p.label, q: p.q, cnt, score });
        usedQ.add(p.q);
      }
    });
    curated.sort((a, b) => b.score - a.score);

    // Always extract dynamic frequent words from the active pool so filters adapt to any menu/category
    const wordCounts = new Map();
    blobs.forEach(b => {
      const words = new Set(b.replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w.length >= 4 && !STOP_WORDS.has(w) && !usedQ.has(w)));
      words.forEach(w => wordCounts.set(w, (wordCounts.get(w) || 0) + 1));
    });
    const dynamic = [];
    wordCounts.forEach((cnt, w) => {
      if (cnt >= 2 && cnt < pool.length) {
        const ratio = cnt / pool.length;
        dynamic.push({ label: w.charAt(0).toUpperCase() + w.slice(1), q: w, cnt, score: 0.85 - Math.abs(ratio - 0.28) });
      }
    });
    dynamic.sort((a, b) => b.score - a.score);

    // Blend top 5 curated + top 3 dynamic (or fill up to 8)
    const merged = [];
    const seenLabels = new Set();
    for (const item of [...curated.slice(0, 5), ...dynamic.slice(0, 4), ...curated.slice(5), ...dynamic.slice(4)]) {
      if (seenLabels.has(item.label.toLowerCase()) || usedQ.has(item.label.toLowerCase()) && !curated.includes(item)) continue;
      seenLabels.add(item.label.toLowerCase());
      merged.push(item);
      if (merged.length >= 8) break;
    }
    return merged;
  }

  let activeModal = null;
  let focusTimer = null;
  let searchDebounceTimer = null;
  let releaseModalFocus = null;
  let activeReturnFocus = null;

  function closeModal() {
    clearTimeout(focusTimer);
    focusTimer = null;
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = null;
    const returnEl = activeReturnFocus;
    activeReturnFocus = null;
    if (releaseModalFocus) {
      const fn = releaseModalFocus;
      releaseModalFocus = null;
      fn();
    }
    if (activeModal) {
      activeModal.remove();
      activeModal = null;
      document.removeEventListener('keydown', onModalKeyDown, true);
    }
    if (returnEl && typeof returnEl.focus === 'function' && document.contains(returnEl)) {
      try { returnEl.focus(); } catch (e) {}
    }
  }

  function onModalKeyDown(e) {
    if (!activeModal) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
      return;
    }
    const activeEl = document.activeElement;
    const isSearchFocused = activeEl?.classList?.contains('ag-ob-search');
    const isCardFocused = !!(activeEl && activeEl.closest && activeEl.closest('.ag-ob-card'));
    if (!isSearchFocused && !isCardFocused) return;
    const cards = Array.from(activeModal.querySelectorAll('.ag-ob-card:not(.ag-ob-card-blocked)'));
    if (!cards.length) return;
    const curIdx = cards.findIndex(c => c.classList.contains('kbd-active'));
    const getCols = () => {
      const g = activeModal.querySelector('.ag-ob-grid');
      if (!g || g.classList.contains('is-list')) return 1;
      const tpl = getComputedStyle(g).gridTemplateColumns || '';
      const n = tpl.split(' ').filter(Boolean).length;
      return Math.max(1, n);
    };
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      if (isSearchFocused && e.key === 'ArrowRight') return;
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? getCols() : 1;
      const next = curIdx < 0 ? 0 : Math.min(cards.length - 1, curIdx + step);
      cards.forEach(c => c.classList.remove('kbd-active'));
      cards[next].classList.add('kbd-active');
      cards[next].scrollIntoView({ block: 'nearest' });
      const titleBtn = cards[next].querySelector('.ag-ob-card-titles');
      if (titleBtn && typeof titleBtn.focus === 'function') {
        try { titleBtn.focus({ preventScroll: true }); } catch (_) { titleBtn.focus(); }
      }
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      if (isSearchFocused && e.key === 'ArrowLeft') return;
      e.preventDefault();
      const step = e.key === 'ArrowUp' ? getCols() : 1;
      const prev = curIdx <= 0 ? 0 : Math.max(0, curIdx - step);
      cards.forEach(c => c.classList.remove('kbd-active'));
      cards[prev].classList.add('kbd-active');
      cards[prev].scrollIntoView({ block: 'nearest' });
      const titleBtn = cards[prev].querySelector('.ag-ob-card-titles');
      if (titleBtn && typeof titleBtn.focus === 'function') {
        try { titleBtn.focus({ preventScroll: true }); } catch (_) { titleBtn.focus(); }
      }
    } else if (e.key === 'Enter' && isSearchFocused) {
      e.preventDefault();
      const target = cards[curIdx >= 0 ? curIdx : 0];
      if (target) target.click();
    }
  }

  function open(cfg) {
    closeModal();
    const {
      fieldId = 'field',
      fieldLabel = 'Options',
      opts = [],
      currentOpt = null,
      formatCat: rawFormatCat = null,
      getCat: customGetCat = null,
      returnFocusEl = null,
      onSelect = () => {}
    } = cfg || {};
    const formatCat = typeof rawFormatCat === 'function'
      ? rawFormatCat
      : (c) => (c ? String(c).charAt(0).toUpperCase() + String(c).slice(1).replace(/_/g, ' ') : 'General');

    if (!opts.length) return;
    activeReturnFocus = returnFocusEl || null;

    let activeCat = 'all';
    let query = '';
    const activePills = new Set();
    let onlySynergy = false;
    let viewMode = loadViewMode();

    // Resolve explicit or semantic auto-categories so the sidebar & group headers are populated
    const { cats, getCat } = resolveCategories(opts, fieldId, customGetCat);

    // Per-open caches for search blobs, stable keys, and synergy evaluations
    const optKeyCache = new Map();
    const optBlobCache = new Map();
    const optSynergyCache = new Map();
    const currentKey = currentOpt ? getOptKey(currentOpt) : '';
    const getCachedKey = (o) => {
      if (!optKeyCache.has(o)) optKeyCache.set(o, getOptKey(o));
      return optKeyCache.get(o);
    };
    const getCachedSynergy = (o) => {
      if (!optSynergyCache.has(o)) {
        const res = (window.AfterglowSynergy && typeof window.AfterglowSynergy.getOptionSynergy === 'function')
          ? window.AfterglowSynergy.getOptionSynergy(fieldId, o)
          : null;
        optSynergyCache.set(o, res);
      }
      return optSynergyCache.get(o);
    };

    const backdrop = document.createElement('div');
    backdrop.className = 'ag-opt-browser-backdrop';
    backdrop.innerHTML = `
      <div class="ag-opt-browser" role="dialog" aria-modal="true" aria-label="Browse ${escapeHtml(fieldLabel)}">
        <div class="ag-ob-header">
          <div class="ag-ob-title-row">
            <div>
              <h3 class="ag-ob-title">${escapeHtml(fieldLabel)}</h3>
              <span class="ag-ob-count"></span>
            </div>
            <button type="button" class="btn btn-quiet btn-small ag-ob-close" title="Close (Esc)" aria-label="Close">✕</button>
          </div>
          <div class="ag-ob-search-row">
            <input type="search" class="ag-ob-search" placeholder="Search by name, tool, or prompt keyword…" autocomplete="off">
            ${currentOpt ? `<button type="button" class="btn btn-quiet btn-small ag-ob-jump-btn" title="Jump to currently selected option" aria-label="Jump to currently selected option">◎ <span class="ag-ob-jump-label">Active</span></button>` : ''}
            <div class="ag-ob-view-toggle" role="group" aria-label="Layout view">
              <button type="button" class="ag-ob-view-btn ${viewMode === 'grid' ? 'active' : ''}" data-view="grid" aria-pressed="${viewMode === 'grid'}" title="Grid view" aria-label="Grid view">⊞</button>
              <button type="button" class="ag-ob-view-btn ${viewMode === 'list' ? 'active' : ''}" data-view="list" aria-pressed="${viewMode === 'list'}" title="Compact list view" aria-label="Compact list view">☰</button>
            </div>
          </div>
          <div class="ag-ob-pills" style="display:none;"></div>
        </div>
        <div class="ag-ob-body">
          <aside class="ag-ob-sidebar" aria-label="Categories"></aside>
          <div class="ag-ob-grid-wrap">
            <div class="ag-ob-grid ${viewMode === 'list' ? 'is-list' : ''}"></div>
          </div>
        </div>
      </div>
    `;

    const sidebar = backdrop.querySelector('.ag-ob-sidebar');
    const grid = backdrop.querySelector('.ag-ob-grid');
    const countEl = backdrop.querySelector('.ag-ob-count');
    const searchEl = backdrop.querySelector('.ag-ob-search');
    const pillsEl = backdrop.querySelector('.ag-ob-pills');
    const viewBtns = backdrop.querySelectorAll('.ag-ob-view-btn');

    viewBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        viewMode = btn.dataset.view === 'list' ? 'list' : 'grid';
        saveViewMode(viewMode);
        viewBtns.forEach(b => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });
        grid.classList.toggle('is-list', viewMode === 'list');
      });
    });

    function getCategoryPool() {
      const favs = new Set(getFavorites(fieldId));
      const recs = new Set(getRecents(fieldId));
      return opts.filter(o => {
        const k = getCachedKey(o);
        if (activeCat === '__fav__') return favs.has(k);
        if (activeCat === '__rec__') return recs.has(k);
        if (activeCat !== 'all' && getCat(o) !== activeCat) return false;
        return true;
      });
    }

    function renderPills() {
      const pool = getCategoryPool();
      const pills = computePillsForPool(pool);
      const synCount = pool.filter(o => getCachedSynergy(o)).length;
      if (synCount < 1 && onlySynergy) onlySynergy = false;
      const activeCount = activePills.size + (onlySynergy ? 1 : 0);
      if (!pills.length && synCount < 1 && activeCount === 0) {
        pillsEl.style.display = 'none';
        pillsEl.innerHTML = '';
        return;
      }
      pillsEl.style.display = 'flex';
      const synPillHtml = synCount >= 1
        ? `<button type="button" class="ag-ob-pill ag-ob-pill-syn ${onlySynergy ? 'active' : ''}" data-syn="1" aria-pressed="${onlySynergy}">✨ Enhances Look (${synCount})</button>`
        : '';
      const clearHtml = activeCount > 0
        ? `<button type="button" class="ag-ob-pill ag-ob-pill-clear" data-clear="1">✕ Clear (${activeCount})</button>`
        : '';
      pillsEl.innerHTML = `<span class="ag-ob-pills-lbl">Quick filters:</span>` +
        synPillHtml +
        pills.map(p => `<button type="button" class="ag-ob-pill ${activePills.has(p.q) ? 'active' : ''}" data-q="${escapeHtml(p.q)}" aria-pressed="${activePills.has(p.q)}">${escapeHtml(p.label)}</button>`).join('') +
        clearHtml;
      pillsEl.querySelectorAll('.ag-ob-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          if (pill.dataset.clear) {
            activePills.clear();
            onlySynergy = false;
          } else if (pill.dataset.syn) {
            onlySynergy = !onlySynergy;
          } else {
            const pq = pill.dataset.q || '';
            if (activePills.has(pq)) activePills.delete(pq);
            else activePills.add(pq);
          }
          renderPills();
          renderGrid();
        });
      });
    }

    function getOptBlob(o) {
      if (!optBlobCache.has(o)) {
        optBlobCache.set(o, `${o.label || ''} ${o.text || ''} ${o.desc || ''} ${formatCat(getCat(o) || '')}`.toLowerCase());
      }
      return optBlobCache.get(o);
    }

    function renderSidebar() {
      const favs = new Set(getFavorites(fieldId));
      const recs = new Set(getRecents(fieldId));
      const topItems = [
        { id: 'all', label: '✦ All Options', count: opts.length },
        { id: '__fav__', label: '★ Starred', count: opts.filter(o => favs.has(getCachedKey(o))).length },
        { id: '__rec__', label: '🕒 Recently Used', count: opts.filter(o => recs.has(getCachedKey(o))).length }
      ];
      const catItems = cats.map(c => ({
        id: c,
        label: c === '__other__' ? '✦ More Options' : formatCat(c),
        count: opts.filter(o => getCat(o) === c).length
      }));
      const renderBtn = (it) => `
        <button type="button" class="ag-ob-cat-btn ${activeCat === it.id ? 'active' : ''}" data-cat="${escapeHtml(it.id)}"${activeCat === it.id ? ' aria-current="true"' : ''}>
          <span class="ag-ob-cat-name">${escapeHtml(it.label)}</span>
          <span class="ag-ob-cat-cnt">${it.count}</span>
        </button>
      `;

      sidebar.innerHTML = topItems.map(renderBtn).join('') +
        (catItems.length ? `<div class="ag-ob-sidebar-divider" aria-hidden="true"></div>` + catItems.map(renderBtn).join('') : '');

      sidebar.querySelectorAll('.ag-ob-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.cat || 'all';
          activePills.clear();
          renderSidebar();
          renderPills();
          renderGrid();
          const activeBtn = sidebar.querySelector('.ag-ob-cat-btn.active');
          if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
            try { activeBtn.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (_) {}
          }
        });
      });
    }

    function makeCard(o, favs, currentFieldText) {
      const key = getCachedKey(o);
      const isSel = currentOpt && (currentOpt === o || currentKey === key);
      const isFav = favs.has(key);
      const conflict = (!isSel && window.AfterglowLinter && typeof window.AfterglowLinter.getOptionConflict === 'function')
        ? window.AfterglowLinter.getOptionConflict(`${o.label || ''} ${o.text || ''}`, currentFieldText)
        : null;
      const synergy = (!isSel && !conflict) ? getCachedSynergy(o) : null;
      let title = o.label || '';
      let kicker = '';
      if (title.includes(' · ')) {
        const parts = title.split(' · ');
        kicker = parts[0];
        title = parts.slice(1).join(' · ');
      } else if (title.includes(' — ')) {
        const parts = title.split(' — ');
        kicker = parts[0];
        title = parts.slice(1).join(' — ');
      }
      const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      const rawPreview = (o.text && o.text.length > 8) ? o.text : ((o.desc && o.desc.length > 8) ? o.desc : '');
      const showPreview = rawPreview && norm(rawPreview) !== norm(title) && !norm(rawPreview).startsWith(norm(title).slice(0, 28));
      const preview = showPreview ? rawPreview : '';
      const badges = extractMetaBadges(o);
      const badgesHtml = badges.map(b => `<span class="ag-ob-tag ${b.cls}">${escapeHtml(b.label)}</span>`).join('');
      const hasMeta = !!(badgesHtml || isSel || conflict || synergy);

      const isDisabled = !!o.disabled;
      const isBlocked = !!(conflict || isDisabled);
      const card = document.createElement('div');
      card.className = 'ag-ob-card' + (isSel ? ' selected' : '') + (isBlocked ? ' ag-ob-card-blocked' : '') + (synergy ? ' ag-ob-card-synergy' : '');
      if (conflict) {
        card.title = `${conflict.title} (conflicts with: ${conflict.conflictingPhrase})`;
      } else if (isDisabled) {
        card.title = o.text || 'This option is currently unavailable.';
      } else if (synergy) {
        card.title = synergy.reason;
      }
      card.innerHTML = `
        <div class="ag-ob-card-top">
          <div class="ag-ob-card-titles" role="button" tabindex="${isBlocked ? '-1' : '0'}" aria-disabled="${isBlocked ? 'true' : 'false'}">
            ${kicker ? `<div class="ag-ob-card-sub">${escapeHtml(kicker)}</div>` : ''}
            <div class="ag-ob-card-title">${escapeHtml(title)}</div>
          </div>
          <button type="button" class="ag-ob-star ${isFav ? 'fav' : ''}" aria-pressed="${isFav}" title="${isFav ? 'Remove from Starred' : 'Add to Starred'}" aria-label="${isFav ? 'Remove from Starred' : 'Add to Starred'}">${isFav ? '★' : '☆'}</button>
        </div>
        ${preview ? `<div class="ag-ob-card-preview">${escapeHtml(preview)}</div>` : ''}
        ${hasMeta || isDisabled ? `
          <div class="ag-ob-card-meta">
            <span class="ag-ob-tags">${badgesHtml}</span>
            ${conflict ? `<span class="ag-ob-block-badge">🚫 ${escapeHtml(conflict.conflictingPhrase)}</span>` : (isDisabled ? `<span class="ag-ob-block-badge">Unavailable</span>` : (isSel ? `<span class="ag-ob-card-sel">✓ Active</span>` : (synergy ? `<span class="ag-ob-synergy-badge" title="${escapeHtml(synergy.reason)}">✨ Pairs w/ ${escapeHtml(synergy.shortTarget)}</span>` : '')))}
          </div>
        ` : ''}
      `;

      const starBtn = card.querySelector('.ag-ob-star');
      starBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nowFav = toggleFavorite(fieldId, key);
        starBtn.classList.toggle('fav', nowFav);
        starBtn.textContent = nowFav ? '★' : '☆';
        starBtn.setAttribute('aria-pressed', String(nowFav));
        const starLabel = nowFav ? 'Remove from Starred' : 'Add to Starred';
        starBtn.title = starLabel;
        starBtn.setAttribute('aria-label', starLabel);
        const updatedFavs = new Set(getFavorites(fieldId));
        const favCntEl = sidebar.querySelector('.ag-ob-cat-btn[data-cat="__fav__"] .ag-ob-cat-cnt');
        if (favCntEl) favCntEl.textContent = String(opts.filter(item => updatedFavs.has(getCachedKey(item))).length);
        if (activeCat === '__fav__') {
          renderPills();
          renderGrid();
        }
      });

      card.addEventListener('click', (e) => {
        if (e.target.closest('.ag-ob-star')) return;
        if (isBlocked) {
          e.preventDefault();
          e.stopPropagation();
          const reason = conflict
            ? `Blocked: conflicts with "${conflict.conflictingPhrase}"`
            : (o.text || 'This option is currently disabled.');
          window.AfterglowUtils.toast(reason);
          return;
        }
        closeModal();
        onSelect(o);
      });
      card.addEventListener('keydown', (e) => {
        if (e.target.closest('.ag-ob-star')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
      return card;
    }

    function renderGrid() {
      const favs = new Set(getFavorites(fieldId));
      const recs = getRecents(fieldId);
      const effectiveQ = [query, ...activePills].filter(Boolean).join(' ').trim();

      let filtered = opts.filter(o => {
        const k = getCachedKey(o);
        if (activeCat === '__fav__' && !favs.has(k)) return false;
        if (activeCat === '__rec__' && !recs.includes(k)) return false;
        if (activeCat !== 'all' && activeCat !== '__fav__' && activeCat !== '__rec__' && getCat(o) !== activeCat) return false;
        if (onlySynergy && !getCachedSynergy(o)) return false;
        return matchesTokens(getOptBlob(o), effectiveQ);
      });

      if (activeCat === '__rec__') {
        filtered.sort((a, b) => recs.indexOf(getCachedKey(a)) - recs.indexOf(getCachedKey(b)));
      }

      const activeFilterTotal = activePills.size + (onlySynergy ? 1 : 0) + (query.trim() ? 1 : 0);
      countEl.textContent = `${filtered.length} of ${opts.length} options` + (activeFilterTotal ? ` · ${activeFilterTotal} filter${activeFilterTotal > 1 ? 's' : ''}` : '');

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="ag-ob-empty">
            <p>No matching options${activeCat !== 'all' ? ' in this category' : ''}.</p>
            <button type="button" class="btn btn-secondary btn-small ag-ob-reset-cat">Reset filters &amp; show All (${opts.length})</button>
          </div>
        `;
        grid.querySelector('.ag-ob-reset-cat')?.addEventListener('click', () => {
          activeCat = 'all';
          query = '';
          searchEl.value = '';
          activePills.clear();
          onlySynergy = false;
          renderSidebar();
          renderPills();
          renderGrid();
        });
        return;
      }

      grid.innerHTML = '';
      grid.classList.toggle('is-list', viewMode === 'list');
      const currentFieldText = currentOpt ? `${currentOpt.label || ''} ${currentOpt.text || ''}`.trim() : '';

      // Show clean grouped section headers inside the grid when viewing All Options with 2+ categories
      if (activeCat === 'all' && cats.length >= 2) {
        const grouped = new Map();
        filtered.forEach(o => {
          const c = getCat(o);
          if (!grouped.has(c)) grouped.set(c, []);
          grouped.get(c).push(o);
        });
        cats.forEach(c => {
          const groupItems = grouped.get(c);
          if (!groupItems || !groupItems.length) return;
          const hdr = document.createElement('div');
          hdr.className = 'ag-ob-group-header';
          const hdrLabel = c === '__other__' ? '✦ More Options' : formatCat(c);
          hdr.innerHTML = `<span>${escapeHtml(hdrLabel)}</span><span class="ag-ob-group-cnt">${groupItems.length}</span>`;
          grid.appendChild(hdr);
          groupItems.forEach(o => grid.appendChild(makeCard(o, favs, currentFieldText)));
        });
        return;
      }

      // Show clean sub-group headers inside a single giant category (36+ items)
      const subRules = (activeCat !== 'all' && activeCat !== '__fav__' && activeCat !== '__rec__' && filtered.length >= 36)
        ? SUBGROUP_RULES[activeCat]
        : null;
      if (subRules) {
        const subMap = new Map();
        const subOrder = subRules.map(([n]) => n);
        subOrder.push('More');
        filtered.forEach(o => {
          const hay = `${o.label || ''} ${o.text || ''}`;
          let bucket = 'More';
          for (const [name, rx] of subRules) {
            if (rx.test(hay)) { bucket = name; break; }
          }
          if (!subMap.has(bucket)) subMap.set(bucket, []);
          subMap.get(bucket).push(o);
        });
        const nonEmpty = subOrder.filter(k => subMap.has(k));
        if (nonEmpty.length >= 2) {
          nonEmpty.forEach(k => {
            const items = subMap.get(k);
            const hdr = document.createElement('div');
            hdr.className = 'ag-ob-group-header';
            hdr.innerHTML = `<span>${escapeHtml(k)}</span><span class="ag-ob-group-cnt">${items.length}</span>`;
            grid.appendChild(hdr);
            items.forEach(o => grid.appendChild(makeCard(o, favs, currentFieldText)));
          });
          return;
        }
      }

      filtered.forEach(o => grid.appendChild(makeCard(o, favs, currentFieldText)));
    }

    const jumpBtn = backdrop.querySelector('.ag-ob-jump-btn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        activeCat = 'all';
        query = '';
        searchEl.value = '';
        activePills.clear();
        onlySynergy = false;
        renderSidebar();
        renderPills();
        renderGrid();
        const selCard = grid.querySelector('.ag-ob-card.selected');
        if (selCard) {
          selCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          selCard.classList.remove('is-jumped');
          void selCard.offsetWidth;
          selCard.classList.add('is-jumped');
          setTimeout(() => selCard.classList.remove('is-jumped'), 1200);
        }
      });
    }

    backdrop.querySelector('.ag-ob-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    searchEl.addEventListener('input', () => {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        searchDebounceTimer = null;
        query = searchEl.value;
        renderGrid();
      }, 80);
    });

    document.body.appendChild(backdrop);
    activeModal = backdrop;
    renderSidebar();
    renderPills();
    renderGrid();
    // Focus searchEl before trapFocus schedules its focus fallback so focus never flickers to the close button
    try { searchEl.focus(); } catch (e) {}
    releaseModalFocus = window.AfterglowUtils.trapFocus(backdrop.querySelector('.ag-opt-browser'), closeModal);
    document.addEventListener('keydown', onModalKeyDown, true);
  }

  function filterMenu(menu, q, activeCat = 'all') {
    let shown = 0;
    const list = menu.querySelector('.option-list');
    if (!list) return;
    const allChoices = Array.from(list.querySelectorAll('.choice'));
    allChoices.forEach(b => {
      b.classList.remove('kbd-active');
      const blob = b.dataset.searchBlob || b.textContent;
      const textOk = matchesTokens(blob, q);
      const catOk = (activeCat === 'all') || (b.dataset.cat === activeCat);
      const ok = textOk && catOk;
      b.classList.toggle('hidden', !ok);
      if (ok) shown++;
    });
    const cntEl = menu.querySelector('.select-match-count');
    if (cntEl) cntEl.textContent = `${shown} / ${allChoices.length}`;
    list.querySelectorAll('.choice-group-header').forEach(header => {
      let next = header.nextElementSibling;
      let hasVisible = false;
      while (next && !next.classList.contains('choice-group-header')) {
        if (next.classList.contains('choice') && !next.classList.contains('hidden')) {
          hasVisible = true;
          break;
        }
        next = next.nextElementSibling;
      }
      header.classList.toggle('hidden', !hasVisible);
    });
    let no = menu.querySelector('.no-results');
    if (!shown) {
      if (!no) {
        no = document.createElement('div');
        no.className = 'no-results';
        list.appendChild(no);
      }
      no.innerHTML = '<span>No matching options' + (activeCat !== 'all' ? ' in this category' : '') + '.</span>' +
        (activeCat !== 'all' ? '<button type="button" class="btn btn-secondary btn-small select-reset-cat">Search across All</button>' : '');
      no.querySelector('.select-reset-cat')?.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.querySelector('.select-category-chip[data-cat="all"]')?.click();
      });
    } else if (no) {
      no.remove();
    }
  }

  const NATIVE_BROWSE_THRESHOLD = 25;
  const CATEGORY_BROWSE_IDS = new Set(['collagePresetCatSelect', 'psCollageCatSelect', 'studioCollageCatSel']);
  const ALWAYS_BROWSE_SELECT_IDS = new Set([
    'collagePresetSelect',
    'psCollagePackSelect',
    'studioCollagePresetSel',
    'agPremadeSceneSel',
    'selectCollageFrame1',
    'selectCollageFrame2',
    'selectCollageFrame3',
    'selectCollageFrame4',
    'selectCollageFrame5',
    'selectCollageFrame6',
    'salonCollageUploadedHairSel',
    'salonCollageUploadedOutfitSel',
    'salonCollageUploadedGlassesSel',
    'psCollageUploadedHairSelect',
    'psCollageUploadedOutfitSelect',
    'studioCollageUploadedHairSel',
    'studioCollageUploadedOutfitSel'
  ]);

  function shouldBrowseNativeSelect(sel) {
    if (!sel || !sel.options || sel.dataset?.noBrowser) return false;
    if (sel.options.length >= NATIVE_BROWSE_THRESHOLD) return true;
    if (ALWAYS_BROWSE_SELECT_IDS.has(sel.id)) return sel.options.length >= 2;
    if (CATEGORY_BROWSE_IDS.has(sel.id)) return sel.options.length >= 10;
    if (sel.classList && sel.classList.contains('quadrant-select') && sel.options.length >= 8) return true;
    return false;
  }

  function openAncestorDetails(node) {
    let cur = node ? node.parentElement : null;
    while (cur) {
      if (cur.tagName === 'DETAILS' && !cur.open) cur.open = true;
      cur = cur.parentElement;
    }
  }

  function openForNativeSelect(selectEl) {
    if (!selectEl || !selectEl.options) return false;
    openAncestorDetails(selectEl);
    const opts = Array.from(selectEl.options).map((opt, idx) => {
      const grp = opt.parentElement && opt.parentElement.tagName === 'OPTGROUP' ? opt.parentElement.label : 'all';
      return {
        label: opt.textContent.trim(),
        value: opt.value,
        index: idx,
        cat: grp || 'all',
        text: opt.title || '',
        disabled: !!opt.disabled
      };
    });
    const escId = (v) => (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') ? CSS.escape(v) : String(v).replace(/["\\]/g, '\\$&');
    const labelEl = selectEl.id ? document.querySelector(`label[for="${escId(selectEl.id)}"]`) : null;
    const fieldLabel = selectEl.getAttribute('aria-label')
      || (labelEl ? labelEl.textContent.replace(/:\s*$/, '').trim() : 'Select Option');
    const currentOpt = opts[selectEl.selectedIndex] || null;
    const fieldId = selectEl.id || 'native-select';
    open({
      fieldId,
      fieldLabel,
      opts,
      currentOpt,
      returnFocusEl: selectEl,
      onSelect: (picked) => {
        if (typeof picked.index === 'number') {
          recordRecent(fieldId, getOptKey(picked));
          selectEl.selectedIndex = picked.index;
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    });
    return true;
  }

  function openForDomCustomSelect(customEl) {
    if (!customEl) return false;
    openAncestorDetails(customEl);
    const choices = Array.from(customEl.querySelectorAll('.choice'));
    if (choices.length < NATIVE_BROWSE_THRESHOLD) return false;
    const fieldEl = customEl.closest('.field');
    const labelEl = fieldEl?.querySelector('.label-row label, .field-label > span, :scope > label');
    const fieldLabel = labelEl ? labelEl.textContent.trim() : 'Options';
    const api = window.AfterglowUtils?.getActiveStudioApi?.();
    const fieldId = customEl.dataset.id || fieldEl?.dataset?.fieldId || 'field';
    const realFieldId = fieldEl?.dataset?.fieldId || fieldId;
    const isFieldCatAware = !!(api && typeof api.getItemCategory === 'function');
    let currentOpt = null;
    const opts = choices.map((btn, idx) => {
      const titleEl = btn.querySelector('.choice-title');
      const subEl = btn.querySelector('.choice-subtitle');
      const reconstructedLabel = titleEl
        ? (subEl ? `${titleEl.textContent.trim()} · ${subEl.textContent.trim()}` : titleEl.textContent.trim())
        : (btn.textContent || '').trim();
      const o = {
        label: (btn.dataset.label || reconstructedLabel).trim(),
        text: btn.dataset.text || '',
        cat: btn.dataset.cat || 'all',
        index: idx,
        _btn: btn
      };
      if (btn.classList.contains('selected')) currentOpt = o;
      return o;
    });
    open({
      fieldId: realFieldId,
      fieldLabel,
      opts,
      currentOpt,
      formatCat: (api && typeof api.formatCat === 'function') ? api.formatCat : null,
      getCat: isFieldCatAware ? (o) => api.getItemCategory(realFieldId, o) : null,
      onSelect: (picked) => {
        if (picked && picked._btn) {
          recordRecent(realFieldId, getOptKey(picked));
          picked._btn.click();
        }
      }
    });
    return true;
  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function' && !window.__agBrowseInterceptorBound) {
    window.__agBrowseInterceptorBound = true;
    document.addEventListener('mousedown', (e) => {
      const sel = e.target.closest ? e.target.closest('select') : null;
      if (sel && !sel.disabled && !sel.closest('.field.ref-locked') && shouldBrowseNativeSelect(sel)) {
        e.preventDefault();
        e.stopPropagation();
        openForNativeSelect(sel);
      }
    }, true);
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const sel = e.target.closest ? e.target.closest('select') : null;
      if (sel && !sel.disabled && !sel.closest('.field.ref-locked') && shouldBrowseNativeSelect(sel)) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
          e.preventDefault();
          e.stopPropagation();
          openForNativeSelect(sel);
        }
      }
    }, true);
    document.addEventListener('click', (e) => {
      const trig = e.target.closest ? e.target.closest('.custom-select-trigger, .select-trigger') : null;
      if (!trig || trig.disabled) return;
      if (trig.closest('.field')?.classList.contains('ref-locked')) return;
      const customEl = trig.closest('.custom-select');
      if (customEl && customEl.querySelectorAll('.choice').length >= NATIVE_BROWSE_THRESHOLD) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        openForDomCustomSelect(customEl);
      }
    }, true);
  }

  window.AfterglowOptionBrowser = {
    NATIVE_BROWSE_THRESHOLD,
    shouldBrowseNativeSelect,
    matchesTokens,
    filterMenu,
    openForNativeSelect,
    openForDomCustomSelect,
    getFavorites,
    toggleFavorite,
    getRecents,
    recordRecent,
    open,
    close: closeModal
  };
})();
