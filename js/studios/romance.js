(function () {
  'use strict';
  const D = window.AfterglowDatasets;
  const V = window.AfterglowVeil;
  const R = window.AfterglowRealism;
  const {
    O, expandOpts, HAIR_FAMILIES, hair, hairFaceCoverageOpts, OUTFIT_FAMILIES, outfit,
    TOP_FAMILIES, topPieces, BOTTOM_FAMILIES, bottomPieces, midriffStylings,
    faceObfuscModeOpts, bikeScenes, dateVenues, coupleInteractions,
    malePresenceOpts, maleInteractionOpts, expression, makeup, lighting,
    framing, angle, lens, aspect
  } = D;
  const {
    parseVeilTier, detectHairArchitecture, getVeilRule, sanitizeHairForVeil,
    sanitizeMakeupForVeil, sanitizeHiddenFaceText, dedupeNegatives,
    buildObfuscClause, getObfuscNegatives, sanitizeForAiFace, neutralizeHeritageForAiFace
  } = V;

  const CATS = {
    all: '✦ All Options', bike: '🏍️ Motorcycle & Highway', date: '🕯️ Bistro, Cafe & Date',
    intimate: '💞 Intimate & Tender', casual: '🌿 Casual & Candid'
  };

  const helmetModeOpts = [
    { id: 'none', label: '💨 Windblown hair (No helmet on head)', text: 'bareheaded with natural windblown hair flowing freely in the breeze', cat: 'open' },
    { id: 'resting', label: '🛵 Helmets resting on bike mirrors (Scenic stop / Diner)', text: 'helmets resting securely on handlebar mirrors while both riders stand bareheaded', cat: 'stopped' },
    { id: 'open_face', label: '🪖 Retro open-face helmet with front hair bangs exposed', text: 'wearing a cream open-face retro 3/4 helmet with front bangs and side hair flowing naturally underneath', cat: 'riding' },
    { id: 'carried', label: '✋ Holding helmet lightly against hip standing beside bike', text: 'standing beside the parked bike cradling a matte retro helmet loosely against her hip', cat: 'stopped' },
    { id: 'tinted_visor', label: '🕶️ Tinted visor pushed up revealing eyes & hair wisps', text: 'wearing a matte jet-black helmet with clear/tinted visor flipped upward showing warm eyes and loose hair wisps', cat: 'riding' }
  ];

  const allDynamicOpts = [
    ...bikeScenes.map(b => ({ ...b, cat: 'bike' })),
    ...dateVenues.map(d => ({ ...d, cat: 'date' })),
    ...coupleInteractions.map(c => ({ ...c, cat: (c.cat || 'casual').toLowerCase() }))
  ];

  const settingOpts = [
    ...bikeScenes.map(b => ({ ...b, cat: 'bike' })),
    ...dateVenues.map(d => ({ ...d, cat: 'date' }))
  ];

  const dateInteractions = expandOpts([
    ['Candlelit across-table toast with soft warm laughter', 'seated across a candlelit linen bistro table raising glasses softly mid-conversation with warm effortless eye contact', 'date'],
    ['Sharing one clear umbrella down a rain-slicked street', 'walking closely tucked shoulder-to-shoulder beneath a shared clear bubble umbrella as city neon shimmers on wet cobblestones', 'date'],
    ['Morning espresso counter leaning in close over croissants', 'perched beside a sunlit cafe counter leaning close together over porcelain espresso cups in easy morning banter', 'date'],
    ['Rooftop terrace twilight standing arm-in-arm facing city glow', 'standing side-by-side at a warm rooftop balustrade, his arm draped gently around her shoulders overlooking dusk skyline lights', 'date'],
    ['Dim velvet jazz booth whispering playfully behind cocktail glass', 'tucked close inside a warm velvet corner booth leaning in to whisper over candlelight and vintage glassware', 'date'],
    ['Late-night corner bookstore aisle browsing shoulder-to-shoulder', 'standing close beside tall wooden shelves sharing a quiet look while flipping through an art monograph together', 'date'],
    ['Sunset coastal cliff pullover leaning together against parked bike', 'resting shoulder-to-shoulder against the warm fuel tank watching rose-gold horizon light spill over ocean cliffs', 'bike'],
    ['Slow golden-hour highway lean with arms wrapped warmly around waist', 'seated pillion leaning close into his back with wind lifting loose strands in crisp sunset rim light', 'bike'],
    ['Midnight empty parking-lot headlights slow dance', 'swaying close together in soft golden twin headlight beams after a late evening ride', 'intimate'],
    ['Sunday balcony brunch sharing warm pastries in breezy linen', 'seated side-by-side at a sunlit wrought-iron balcony table laughing softly over coffee and morning light', 'casual'],
    ['Rain-speckled car passenger window hand-hold at dusk', 'quiet drive-home moment with his hand resting lightly over hers near warm dashboard amber glow', 'intimate'],
    ['Quiet riverside park bench forehead-to-temple pause', 'sitting tucked into his side overlooking glistening evening water ripples with effortless calm warmth', 'casual']
  ]);

  const dynamicOpts = [
    ...coupleInteractions.map(c => ({ ...c, cat: (c.cat || 'casual').toLowerCase() })),
    ...dateInteractions
  ];

  const storyCategoryOpts = [
    O('✦ All Couple Stories (Bike & Date)', 'all'),
    O('🏍️ Motorcycle Touring & Highway Stops', 'bike'),
    O('🕯️ Rooftop Dinners, Cafes & Monsoon Dates', 'date'),
    O('💞 Intimate Moments & Slow Chemistry', 'intimate'),
    O('🌿 Everyday Candid Togetherness', 'casual')
  ];

  const sceneTypeOpts = [
    O('✦ All Venues & Open Roads', 'all'),
    O('🏍️ Scenic Highways, Pillion Rides & Bike Stops', 'bike'),
    O('🕯️ Cafes, Jazz Bars, Rain Walks & Rooftops', 'date')
  ];

  let reelMode = false;
  let romCollageMode = false;
  const col = {
    gridLayout: '2x2', packKey: 'romance_pillion_sunset', hideBust: false,
    lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false,
    overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames'
  };

  const partnerOpts = malePresenceOpts.filter(o => o.text !== 'solo');
  const partnerTouchOpts = maleInteractionOpts.filter(o => o.text !== 'none');
  const PARTNER_PROSE = {
    romantic: 'a well-groomed handsome male partner sharing authentic romantic chemistry',
    romantic_bike: 'a handsome male rider in a tailored riding jacket sharing the motorcycle journey',
    romantic_date: 'a stylish, sharply groomed male date in relaxed evening attire',
    candid_colleague: 'a friendly, well-dressed male colleague in candid natural proximity',
    crew_prep: 'a professional male stylist or creative crew member assisting smoothly in frame',
    bts_shaving: 'a male partner seated in an intimate behind-the-scenes grooming moment',
    female_grooming_men: 'a relaxed male partner being attentively groomed and styled'
  };

  const fields = {
    romanceStoryCategory: { label: 'Story Mood Filter', kind: 'cat', target: 'romanceDynamic', opts: storyCategoryOpts, rerenderOnChange: true },
    romancePartner: { label: 'Partner Styling & Presence', opts: partnerOpts },
    romanceDynamic: { label: 'Couple Chemistry & Moment', opts: dynamicOpts, hasCats: true, categoryField: 'romanceStoryCategory' },
    romanceTouch: { label: 'Physical Touch & Body Language', opts: partnerTouchOpts, hasCats: true, def: Math.max(0, partnerTouchOpts.findIndex(o => /embrace from behind|arms wrapped/i.test(o.label))) },
    romanceExpression: { label: 'Her Gaze & Expression', opts: expression, hasCats: true },

    romanceOutfitCategory: { label: 'Outfit Family', kind: 'cat', target: 'romanceOutfit', opts: OUTFIT_FAMILIES, rerenderOnChange: true },
    romanceOutfit: { label: 'Her Full Outfit / Ensemble', opts: outfit, hasCats: true, categoryField: 'romanceOutfitCategory' },
    topCategory: { label: 'Top Category', kind: 'cat', target: 'topPiece', opts: TOP_FAMILIES, rerenderOnChange: true },
    topPiece: { label: 'Top Garment', opts: topPieces, hasCats: true, categoryField: 'topCategory' },
    bottomCategory: { label: 'Bottom Category', kind: 'cat', target: 'bottomPiece', opts: BOTTOM_FAMILIES, rerenderOnChange: true },
    bottomPiece: { label: 'Bottom Garment', opts: bottomPieces, hasCats: true, categoryField: 'bottomCategory' },
    midriffStyling: { label: 'Midriff & Waistline Cut', opts: midriffStylings },
    romanceMakeup: { label: 'Cosmetic Finish', opts: makeup, hasCats: true, fineTune: true },

    romanceHairCategory: { label: 'Haircut Family', kind: 'cat', target: 'romanceHair', opts: HAIR_FAMILIES, rerenderOnChange: true },
    romanceHair: { label: 'Her Hairstyle & Cut', opts: hair, hasCats: true, categoryField: 'romanceHairCategory' },
    romanceHairFaceCoverage: { label: 'Hair Face Coverage / Veil', opts: hairFaceCoverageOpts },
    romanceHelmetMode: { label: 'Motorcycle Helmet Continuity', opts: helmetModeOpts },
    romanceFaceObfuscMode: { label: 'Privacy & Face Obfuscation', opts: faceObfuscModeOpts, fineTune: true },

    romanceSceneType: { label: 'Setting Filter', kind: 'cat', target: 'romanceSetting', opts: sceneTypeOpts, rerenderOnChange: true },
    romanceSetting: { label: 'Location / Highway / Date Venue', opts: settingOpts, hasCats: true, categoryField: 'romanceSceneType' },
    romanceLighting: { label: 'Lighting & Golden Hour', opts: lighting, hasCats: true },
    romanceFraming: { label: 'Shot Framing', opts: framing, hasCats: true },
    romanceAngle: { label: 'Camera Angle', opts: angle, fineTune: true },
    romanceLens: { label: 'Optical Lens', opts: lens, fineTune: true },
    aspect: { label: 'Aspect Ratio', opts: aspect, fineTune: true }
  };

  const sections = [
    { id: 'romanceCoupleSec', label: 'Couple & Chemistry', icon: '💕', title: 'Couple & Chemistry', desc: 'Define partner styling, shared moment, physical touch, and candid chemistry.', fields: ['romanceStoryCategory', 'romancePartner', 'romanceDynamic', 'romanceTouch', 'romanceExpression'] },
    { id: 'romanceWardrobeSec', label: 'Her Wardrobe & Makeup', icon: '👗', title: 'Her Wardrobe & Makeup', desc: 'Choose full ensembles or custom separates, plus subtle evening or daylight makeup.', fields: ['romanceOutfitCategory', 'romanceOutfit', 'topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling', 'romanceMakeup'], fineTuneFields: ['romanceMakeup'] },
    { id: 'romanceHairSec', label: 'Her Hair, Moisture & Privacy', icon: '✂', title: 'Her Hair, Moisture & Privacy', desc: 'Style her hair silhouette, windblown moisture, helmet continuity, or privacy framing.', fields: ['romanceHairCategory', 'romanceHair', 'romanceHairFaceCoverage', 'romanceHelmetMode', 'romanceFaceObfuscMode'], fineTuneFields: ['romanceFaceObfuscMode'] },
    { id: 'romanceSceneSec', label: 'Setting, Lighting & Optics', icon: '🌅', title: 'Setting, Lighting & Optics', desc: 'Pick scenic motorcycle stops, monsoon streets, candlelit bistros, and 35mm film optics.', fields: ['romanceSceneType', 'romanceSetting', 'romanceLighting', 'romanceFraming', 'romanceAngle', 'romanceLens', 'aspect'], fineTuneFields: ['romanceAngle', 'romanceLens', 'aspect'] },
    { id: 'finish', label: 'Finish & Safeguards', icon: '✦', title: 'Finish & Safeguards', desc: 'Switch between Single shot, 2×2 Couple Collage, or 2-Shot Video Reel, and inspect safeguards.', fields: [] }
  ];

  const starterPresets = [
    { id: 'rom_coastal_pillion', title: 'Coastal Highway Pillion', badge: 'Bike', desc: 'Sunset cliffs, windblown hair & leather pillion ride', ratio: '3:4', hairMoisture: 'dry', set: { romanceSetting: 'Coastal cliffside turnoff', romanceDynamic: 'Pillion motorcycle embrace', romanceHelmetMode: 'Windblown hair', romanceLighting: 'Golden-hour side light' } },
    { id: 'rom_diner_stop', title: 'Retro Diner Helmet Stop', badge: 'Bike Stop', desc: 'Bareheaded by chrome cruiser with helmets on mirrors', ratio: '3:4', hairMoisture: 'dry', set: { romanceSetting: 'Roadside retro diner stop', romanceDynamic: 'Chin resting softly on his shoulder', romanceHelmetMode: 'Helmets resting', romanceLighting: 'Dim warm tungsten' } },
    { id: 'rom_monsoon_umbrella', title: 'Monsoon Shared Umbrella', badge: 'Rain Date', desc: 'Damp city twilight, shared clear umbrella & warm cafe spill', ratio: '4:5', hairMoisture: 'damp', set: { romanceSetting: 'Rainy cobblestone street stroll', romanceDynamic: 'Sharing one clear umbrella', romanceLighting: 'Neon noir rain reflections on wet pavement' } },
    { id: 'rom_rooftop_bistro', title: 'Candlelit Rooftop Bistro', badge: 'Date', desc: 'Warm candlelight across linen table with soft city lights', ratio: '3:4', hairMoisture: 'dry', set: { romanceSetting: 'Candlelight rustic bistro dinner', romanceDynamic: 'Candlelit across-table toast', romanceLighting: 'Dim warm tungsten' } },
    { id: 'rom_espresso_corner', title: 'Morning Espresso Corner', badge: 'Candid', desc: 'Sunlit sidewalk cafe, quiet laughter & relaxed separates', ratio: '4:5', hairMoisture: 'dry', set: { romanceSetting: 'Botanical conservatory café', romanceDynamic: 'Morning espresso counter', romanceLighting: 'Soft natural window light' } },
    { id: 'rom_hill_station_mist', title: 'Misty Hill Station Turn', badge: 'Touring', desc: 'Cool mountain hairpins, damp air & intertwined hands', ratio: '3:4', hairMoisture: 'damp', set: { romanceSetting: 'Scenic mountain highway rest stop', romanceDynamic: 'Intertwined fingers detail', romanceLighting: 'Overcast daylight' } }
  ];

  function buildPrompt(ctx) {
    const { values, lockedFields, checkState, val, el, getWardrobeMode, getMoisture, getCustomDirection, getExtraNegative } = ctx;
    const hairMoisture = getMoisture();
    const wardrobeMode = getWardrobeMode();
    const rp = window.AfterglowRefPicker;
    const veilRaw = values.romanceHairFaceCoverage?.label || '';
    const veilTier = parseVeilTier(veilRaw);
    const obfuscObj = values.romanceFaceObfuscMode || faceObfuscModeOpts[0];
    const obfuscMode = obfuscObj.text || 'none';
    const isHidden = ['65_70', '80_85', '95_100'].includes(veilTier) || (obfuscMode !== 'none' && obfuscMode !== 'hair_veil');
    const refDir = rp ? rp.getPromptDirectives({ studio: 'romance', veilTier, obfuscMode, hideEyes: isHidden }) : null;
    const isAiFace = !!(refDir && refDir.isAiFace);
    const cleanAi = (s) => isAiFace ? sanitizeForAiFace(neutralizeHeritageForAiFace(s || '')) : (s || '');
    const hideWrap = (s) => isHidden ? sanitizeHiddenFaceText(s, true, veilTier, obfuscMode) : s;

    const ov = (romCollageMode && window.AfterglowCollages?.getOverlapOverrides)
      ? window.AfterglowCollages.getOverlapOverrides({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey)
      : {};

    const hairLabel = ov.hairLabel || (rp?.isFeatureInherited('haircut') ? '📷 From Ref Photo' : (values.romanceHair?.label || ''));
    let hairText = ov.hairDesc
      ? `${ov.hairLabel} (${ov.hairDesc})`
      : (rp?.isFeatureInherited('haircut')
        ? (isAiFace ? rp.getInheritedFieldText('haircut') : 'Replicate the exact hairstyle silhouette, length, haircut, and parting directly from the reference photo.')
        : (values.romanceHair?.text || 'effortless layered hair framing her shoulders'));
    hairText = hideWrap(cleanAi(sanitizeHairForVeil(hairText, veilTier)));

    const isBike = values.romanceSetting?.cat === 'bike' || /bike|highway|pillion|cruiser|diner|motorcycle/i.test(values.romanceSetting?.label || '');
    const helmetObj = values.romanceHelmetMode || helmetModeOpts[0];

    let outfitText = '';
    if (ov.outfitDesc) {
      outfitText = ov.outfitDesc;
    } else if (rp?.isFeatureInherited('wardrobe')) {
      outfitText = rp.getInheritedFieldText('wardrobe');
    } else if (wardrobeMode === 'separates') {
      const topT = values.topPiece?.text || 'cropped ribbed knit top';
      const botT = values.bottomPiece?.text || 'high-waisted relaxed trousers';
      const midT = values.midriffStyling?.text || 'subtle natural waist reveal';
      outfitText = `${topT} paired with ${botT} (${midT})`;
    } else {
      outfitText = values.romanceOutfit?.text || 'relaxed chic evening date ensemble';
    }
    outfitText = cleanAi(outfitText);

    let makeupText = rp?.isFeatureInherited('makeup')
      ? rp.getInheritedFieldText('makeup')
      : sanitizeMakeupForVeil(cleanAi(values.romanceMakeup?.text || 'soft natural luminous makeup'), veilTier);

    const exprText = isHidden
      ? 'her face concealed per selected veil/privacy setting'
      : (isAiFace
        ? 'calm composed natural closeness with soft neutral lips and unforced gaze'
        : cleanAi(rp?.resolveEffectiveExpression ? rp.resolveEffectiveExpression(values.romanceExpression?.text || '') : (values.romanceExpression?.text || 'warm relaxed expression')));

    const rawPartner = values.romancePartner?.text || 'romantic';
    const partnerT = hideWrap(cleanAi(PARTNER_PROSE[rawPartner] || (values.romancePartner?.label || 'a well-groomed handsome man in tailored casual attire')));
    const dynamicT = hideWrap(cleanAi(values.romanceDynamic?.text || 'standing close in easy unscripted conversation'));
    const touchT = hideWrap(cleanAi(values.romanceTouch?.text || 'relaxed affectionate hand placement'));
    const settingT = hideWrap(cleanAi(values.romanceSetting?.text || 'warm atmospheric evening backdrop'));
    const lightT = hideWrap(cleanAi(values.romanceLighting?.text || 'warm natural golden-hour light'));
    const frameT = hideWrap(values.romanceFraming?.text || 'medium two-shot framing');
    const angleT = values.romanceAngle?.text || 'eye-level candid camera angle';
    const lensT = values.romanceLens?.text || '50mm f/1.8 natural prime lens';
    const aspectT = values.aspect?.text || '3:4 vertical editorial portrait';

    const hairArch = detectHairArchitecture(values.romanceHair, hairText);
    const veilRule = getVeilRule(veilTier, hairArch);
    const obfClause = buildObfuscClause(obfuscMode, hairArch, { isRomance: true, hasPartner: true });

    const lines = [];
    if (reelMode) {
      lines.push(isAiFace ? `${refDir.headerPrefix} · HIGHWAY & INTIMACY SEQUENCE` : 'CINEMATIC 2-SHOT COUPLE VIDEO REEL · HIGHWAY & INTIMACY SEQUENCE');
    } else if (romCollageMode) {
      lines.push(isAiFace ? `${refDir.headerPrefix} · COUPLE STORYBOARD COLLAGE` : '2×2 EDITORIAL COUPLE STORYBOARD COLLAGE · ROMANTIC & COUPLE EDITORIAL');
    } else {
      lines.push(isAiFace ? `${refDir.headerPrefix} · ROMANTIC & COUPLE EDITORIAL` : 'CINEMATIC DUO PORTRAIT · ROMANTIC & COUPLE EDITORIAL');
    }
    lines.push('Duo Composition Rule: Exactly one woman and one man in frame — authentic human scale, grounded contact shadows, zero merged limbs, zero third person.');

    if (refDir?.frontLoadedSubject) lines.push('', refDir.frontLoadedSubject);
    if (refDir?.primaryBullets?.length) {
      lines.push('');
      refDir.primaryBullets.forEach(b => lines.push(b));
    }

    lines.push('', 'COUPLE & STYLING:');
    lines.push(`• Female Lead Hair & Identity: ${hairText}`);
    if (hairMoisture === 'wet') lines.push('• Mandatory Wet Hair Physics: Freshly rain-dampened or soaked strands with glossy specular water droplets, dark damp root separation, and realistic wet clumping.');
    else if (hairMoisture === 'damp') lines.push('• Damp Hair Physics: Softly misted humidity-kissed hair strands with organic touchable separation and subtle moisture sheen.');
    else lines.push('• Dry Hair Physics: Clean airy dry strands catching natural ambient rim light and gentle breeze.');

    if (veilRule?.primary) lines.push(veilRule.primary);
    if (veilRule?.strict) lines.push(`• Veil & Hair Coverage: ${veilRule.strict}`);
    if (obfClause) lines.push(`• Privacy & Obfuscation Direction: ${obfClause}`);
    if (isBike || helmetObj.id !== 'none') {
      if (helmetObj.id === 'resting') {
        lines.push('• Motorcycle Helmet Continuity: Both riders are completely bareheaded enjoying the view — helmets resting securely on handlebar mirrors.');
      } else if (['open_face', 'tinted_visor', 'carried'].includes(helmetObj.id)) {
        lines.push(`• Motorcycle Helmet Continuity: ${helmetObj.text}.`);
      } else {
        lines.push(`• Windblown Open-Air Rule: ${helmetObj.text}.`);
      }
    }
    lines.push(`• Female Wardrobe: ${outfitText}${ov.glassesDesc ? '; Eyewear: ' + ov.glassesDesc : ''}`);
    if (!isHidden) lines.push(`• Makeup & Skin Finish: ${makeupText}; authentic micro-pores and natural skin texture.`);
    lines.push(`• Male Partner: ${partnerT}`);
    lines.push(`• Couple Interaction & Touch: ${dynamicT}; ${touchT}; ${exprText}.`);

    lines.push('', 'SETTING, LIGHTING & OPTICS:');
    lines.push(`• Scene & Atmosphere: ${settingT}.`);
    lines.push(`• Lighting & Mood: ${lightT}.`);
    lines.push(`• Camera & Film Optics: ${frameT}, ${angleT}, shot on ${lensT}, ${aspectT}, Kodak Portra 400 natural film grain and true lens depth.`);

    if (reelMode) {
      lines.push('', '2-SHOT VIDEO REEL SEQUENCE:');
      lines.push(`• SHOT 1 — Establishing Motion & Glance: ${frameT} capturing the couple moving effortlessly through ${settingT} as breeze catches her hair (${hairMoisture}).`);
      lines.push(`• SHOT 2 — Intimate Close Beat: Tighter over-shoulder or two-shot beat emphasizing ${touchT} and quiet chemistry under ${lightT}.`);
    } else if (romCollageMode && window.AfterglowCollages) {
      const panels = window.AfterglowCollages.getResolvedPanels('romance', col.packKey, col.gridLayout) || [];
      lines.push('', `COUPLE COLLAGE LAYOUT (${col.gridLayout.toUpperCase()}):`);
      panels.forEach(pl => lines.push('• ' + cleanAi(pl)));
      const ovC = window.AfterglowCollages.getOverlapLookClause?.({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey);
      if (ovC) lines.push(ovC);
      if (window.AfterglowCollages.getContinuityLockClause) lines.push(window.AfterglowCollages.getContinuityLockClause(col.lockHair, col.lockOutfit));
      const bustC = window.AfterglowCollages.getBustFramingClause?.(col.hideBust);
      if (bustC) lines.push(bustC);
    }

    if (getCustomDirection().trim()) lines.push('', `Additional Creative Direction: ${getCustomDirection().trim()}`);
    if (isAiFace && refDir?.closingMandate) lines.push('', refDir.closingMandate);

    const negs = [
      'fused bodies, phantom limbs, missing partner, third wheel, extra arms, distorted hands, plastic doll skin, CGI smoothness, uncanny valley',
      ...R.getAntiAiNegatives({ isAiFace, isTwoPerson: true, moisture: hairMoisture })
    ];
    lines.push('', 'REALISM & SAFEGUARDS:');
    if (checkState.identity && !isAiFace) lines.push('• Identity Preservation: Preserve her exact reference facial identity, natural features, and realistic proportions.');
    if (checkState.duo) lines.push('• Two-Person Separation Lock: Maintain anatomically distinct bodies, connected limbs, and realistic relative scale.');
    lines.push('• ' + R.getBodyProportionBullet({ isAiFace, isTwoPerson: true }));
    if (checkState.skinTexture) lines.push('• ' + R.getSkinRealismBullet());
    if (checkState.hairPhysics) lines.push('• ' + R.getHairRealismBullet({ moisture: hairMoisture }));
    lines.push('• ' + R.getDocumentaryPhotoBullet());
    if (checkState.authenticFabric) lines.push('• Tactile Fabric Drape: Authentic creases, weight, and natural sheen across leather, linen, and denim.');
    if (checkState.noWatermark) negs.push('watermarks, text overlays, captions, logos');
    if (refDir?.negativeAdditions) negs.push(...refDir.negativeAdditions);
    if (hairMoisture === 'wet') negs.push('dry hair, fluffy blown-out dryness');
    else if (hairMoisture === 'damp') negs.push('bone-dry hair');
    else negs.push('drenched dripping hair');
    if (veilRule?.neg) negs.push(veilRule.neg);
    if (obfuscMode !== 'none') negs.push(...getObfuscNegatives(obfuscMode));
    if (romCollageMode && col.overlapGlasses && col.glassesKey === 'none') negs.push('eyeglasses, sunglasses, glasses, spectacles');
    if (romCollageMode && R.getMultiFrameNegatives) negs.push(...R.getMultiFrameNegatives({ isSalon: false }));
    if (romCollageMode && window.AfterglowCollages?.getBustNegatives) negs.push(...window.AfterglowCollages.getBustNegatives(col.hideBust));
    if (getExtraNegative().trim()) negs.push(getExtraNegative().trim());

    lines.push('', 'AVOID / NEGATIVE GUIDANCE:');
    dedupeNegatives(negs).forEach(n => lines.push('• ' + n));

    el('btnSingleMode')?.classList.toggle('active', !reelMode && !romCollageMode);
    el('btnCollageMode')?.classList.toggle('active', romCollageMode && !reelMode);
    el('btnReelMode')?.classList.toggle('active', reelMode);
    el('finBtnSingle')?.classList.toggle('active', !reelMode && !romCollageMode);
    el('finBtnCollage')?.classList.toggle('active', romCollageMode && !reelMode);
    el('finBtnReel')?.classList.toggle('active', reelMode);

    const modeTag = reelMode ? '2-Shot Reel' : (romCollageMode ? '2×2 Collage' : 'Single Duo');
    const summaryTags = [
      { label: 'Mode', value: modeTag },
      { label: 'Moment', value: values.romanceDynamic?.label || '' },
      { label: 'Setting', value: values.romanceSetting?.label || '' },
      { label: 'Hair', value: hairLabel },
      { label: 'Helmet', value: helmetObj.label }
    ];
    const fieldStatus = {};
    const mark = (id, status, reason, source, extra) => { if (ctx.fields?.[id]) fieldStatus[id] = extra ? { status, reason, source, ...extra } : { status, reason, source }; };
    if (wardrobeMode === 'separates') {
      mark('romanceOutfit', 'ignored', 'Separates mode active', 'wardrobe');
      mark('romanceOutfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
    } else {
      ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
    }
    if (romCollageMode) {
      if (col.overlapHair && col.hairKey !== 'keep') {
        const effLbl = ov.hairLabel || window.AfterglowCollages?.COLLAGE_UPLOADED_HAIRS?.[col.hairKey]?.label || col.hairKey;
        ['romanceHair', 'romanceHairCategory'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Haircut selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.overlapOutfit && col.outfitKey !== 'keep') {
        const effLbl = window.AfterglowCollages?.COLLAGE_UPLOADED_OUTFITS?.[col.outfitKey]?.label || col.outfitKey;
        ['romanceOutfit', 'romanceOutfitCategory', 'topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Outfit selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.hideBust) mark('romanceCamera', 'rewritten', 'Modest above-collarbone crop (Hide Bust)', 'collage', { targetSection: 'finish' });
    }
    if (fieldStatus.romanceHair?.status !== 'overridden') {
      if (hairMoisture === 'wet') mark('romanceHair', 'rewritten', 'Wet hair physics applied', 'moisture');
      else if (hairMoisture === 'damp') mark('romanceHair', 'rewritten', 'Damp texture applied', 'moisture');
    }
    if (veilTier === '80_85' || veilTier === '95_100') {
      mark('romanceExpression', 'ignored', `Occluded by ${veilTier.replace('_', '–')}% Hair Veil`, 'veil');
    }
    if (window.AfterglowRefPicker?.isFieldLocked) {
      Object.keys(ctx.fields || {}).forEach(id => {
        if (window.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
      });
    }
    return { text: lines.join('\n').replace(/\n{3,}/g, '\n\n'), wordCountSuffix: 'Romance', summaryTags, fieldStatus };
  }

  window.AfterglowEngine.createStudio({
    id: 'romance',
    studioLabel: 'Romance & Couple',
    globalName: 'AfterglowRomanceStudio',
    globalAliases: ['AfterglowRomance'],
    storageKey: 'afterglow_romance_v1',
    historyKey: 'afterglow_romance_hist',
    exportSlug: 'romance',
    downloadFilename: 'afterglow-romance-prompt.txt',
    defaultRatio: '3:4',
    ratios: ['9:16', '4:5', '3:4', '1:1', '16:9'],
    modeToggle: {
      buttons: [
        { id: 'btnSingleMode', label: 'Single photo shot', active: true },
        { id: 'btnCollageMode', label: '🧩 Couple collage' },
        { id: 'btnReelMode', label: '🎬 2-Shot couple reel' }
      ]
    },
    refSectionId: 'romanceCoupleSec',
    moistureSectionId: 'romanceHairSec',
    moistureAfterFieldId: 'romanceHair',
    wardrobeSeparates: {
      sectionId: 'romanceWardrobeSec',
      ensembleId: 'btnEnsemble',
      ensembleLabel: 'Full Ensemble',
      separatesId: 'btnSeparates',
      separatesLabel: 'Separates (Top + Bottom)',
      ensembleFields: ['romanceOutfitCategory', 'romanceOutfit'],
      desc: 'Choose a complete ensemble or mix custom separates for her wardrobe.'
    },
    sections,
    fields,
    formatCat: (c) => CATS[c] || (c.charAt(0).toUpperCase() + c.slice(1)),
    getItemCategory: D.getItemCategory,
    starterPresets,
    finishChecks: [
      { id: 'identity', label: 'Preserve Her Identity & Facial Realism', checked: true },
      { id: 'duo', label: 'Strict Two-Person Composition (Zero Merged Limbs)', checked: true },
      { id: 'skinTexture', label: 'Unretouched Skin Texture & Natural Film Grain', checked: true },
      { id: 'hairPhysics', label: 'Natural Wind & Moisture Hair Physics', checked: true },
      { id: 'authenticFabric', label: 'Authentic Leather, Linen & Denim Drape', checked: true },
      { id: 'noWatermark', label: 'Zero Watermarks or Text Overlays', checked: true }
    ],
    finishConfig: {
      hideDetailLevel: true,
      customDirLabel: 'Additional Creative Direction',
      customDirPlaceholder: 'e.g., midnight neon highway reflections, espresso cups on wooden table…',
      negLabel: 'Extra Exclusions (Negative)',
      negPlaceholder: 'e.g., stiff stock photo pose, third person, excessive blur…'
    },
    serializeState: () => ({ reelMode, romCollageMode, col }),
    deserializeState: (o) => {
      reelMode = !!o.reelMode;
      romCollageMode = !!o.romCollageMode && !reelMode;
      if (o.col) Object.assign(col, o.col);
    },
    onReset: () => {
      reelMode = false;
      romCollageMode = false;
      Object.assign(col, { gridLayout: '2x2', packKey: 'romance_pillion_sunset', hideBust: false, lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false, overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames' });
    },
    renderSpecialSection: (secId, host, ctx) => {
      if (secId === 'finish') {
        let bar = ctx.el('romFinishOutputBtns');
        if (!bar) {
          bar = document.createElement('div');
          bar.id = 'romFinishOutputBtns';
          bar.className = 'collage-director-card';
          bar.innerHTML = `<div class="collage-director-header"><div class="collage-director-title-group"><span class="collage-director-badge">Single · Collage · Reel</span><h4 class="collage-director-title">Output Format</h4></div></div><div class="seg-control" style="margin-top:8px"><button type="button" class="seg-btn" id="finBtnSingle">Single photo shot</button><button type="button" class="seg-btn" id="finBtnCollage">🧩 Couple collage</button><button type="button" class="seg-btn" id="finBtnReel">🎬 2-Shot couple reel</button></div>`;
          host.prepend(bar);
          bar.querySelector('#finBtnSingle').addEventListener('click', () => { reelMode = false; romCollageMode = false; ctx.renderFields(); ctx.buildPrompt(); });
          bar.querySelector('#finBtnCollage').addEventListener('click', () => { reelMode = false; romCollageMode = true; ctx.renderFields(); ctx.buildPrompt(); });
          bar.querySelector('#finBtnReel').addEventListener('click', () => { reelMode = true; romCollageMode = false; ctx.renderFields(); ctx.buildPrompt(); });
        }
        bar.querySelector('#finBtnSingle')?.classList.toggle('active', !reelMode && !romCollageMode);
        bar.querySelector('#finBtnCollage')?.classList.toggle('active', romCollageMode && !reelMode);
        bar.querySelector('#finBtnReel')?.classList.toggle('active', reelMode);
        if (romCollageMode && window.AfterglowCollages) {
          const slot = ctx.el('finishCollageDirectorWrap') || host;
          slot.appendChild(window.AfterglowCollages.renderStudioCollageCard({
            studio: 'romance', ...col,
            onChange: (next) => { Object.assign(col, next); ctx.renderFields(); ctx.buildPrompt(); }
          }));
        }
      }
    },
    buildPrompt,
    onInit: (api, ctx) => {
      ctx.el('btnSingleMode')?.addEventListener('click', () => { reelMode = false; romCollageMode = false; ctx.renderFields(); ctx.buildPrompt(); });
      ctx.el('btnCollageMode')?.addEventListener('click', () => { reelMode = false; romCollageMode = true; ctx.renderFields(); ctx.buildPrompt(); });
      ctx.el('btnReelMode')?.addEventListener('click', () => { reelMode = true; romCollageMode = false; ctx.renderFields(); ctx.buildPrompt(); });
    },
    extraApi: (ctx) => ({
      getBikeScenes: () => bikeScenes,
      getDateVenues: () => dateVenues,
      getCoupleInteractions: () => coupleInteractions,
      getAllDynamicOpts: () => allDynamicOpts,
      getHelmetModeOpts: () => helmetModeOpts,
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts,
      getReelMode: () => reelMode,
      setReelMode: (b) => { reelMode = !!b; if (reelMode) romCollageMode = false; ctx.renderFields(); ctx.buildPrompt(); },
      saveCustomRomancePreset: (n) => window.AfterglowEngine.getStudio('romance').saveCustomPreset(n),
      deleteCustomPreset: (id) => { const list = ctx.getCustomPresets(); const i = list.findIndex(p => p.id === id); if (i >= 0) { list.splice(i, 1); ctx.save(); ctx.renderPresets(); } },
      exportRomancePresets: (n) => window.AfterglowEngine.getStudio('romance').exportPresets(n),
      importRomancePresetsFromData: (d) => window.AfterglowEngine.getStudio('romance').importPresetsFromData(d)
    })
  });
})();
