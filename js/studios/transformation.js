(function () {
  'use strict';
  const D = window.AfterglowDatasets;
  const V = window.AfterglowVeil;
  const R = window.AfterglowRealism;
  const {
    O, expandOpts, HAIR_FAMILIES, hair, hairFaceCoverageOpts, OUTFIT_FAMILIES, outfit,
    TOP_FAMILIES, topPieces, BOTTOM_FAMILIES, bottomPieces, midriffStylings,
    faceObfuscModeOpts, makeup, lighting, framing, angle, lens, aspect
  } = D;
  const {
    parseVeilTier, detectHairArchitecture, getVeilRule, sanitizeHairForVeil,
    sanitizeMakeupForVeil, sanitizeHiddenFaceText, dedupeNegatives, buildObfuscClause, getObfuscNegatives,
    sanitizeForAiFace, neutralizeHeritageForAiFace
  } = V;

  const CATS = {
    all: '✦ All Options', salon: '💇 Hair Transformation', glam: '✨ Bare-to-Glam',
    wardrobe: '👗 Casual-to-Evening', fitness: '💪 Wellness Glow-Up'
  };

  const tfStoryArcs = expandOpts([
    ['✂️ Haircut Transformation · Long untamed lengths to sculpted editorial cut', 'dramatic salon transformation from grown-out unstyled length into a crisp sculpted signature haircut', 'salon'],
    ['✨ Bare-to-Glam Evolution · Fresh clean bare face to luminous evening allure', 'authentic skincare-prep to luminous evening glam makeover preserving exact real pores and facial anatomy', 'glam'],
    ['👗 Casual-to-Couture Shift · Morning coffee tee to tailored evening silhouette', 'effortless daytime loungewear evolving cleanly into sculpted tailored evening styling', 'wardrobe'],
    ['💧 Damp-to-Blowout Reveal · Towel-wrapped wet prep to voluminous silky finish', 'post-wash damp prep transforming into buoyant mirror-gloss blowout movement', 'salon'],
    ['🌙 Soft-to-Bold Statement · Understated minimal daylight to moody chiaroscuro night', 'quiet minimal morning naturalism transforming into magnetic nocturnal editorial confidence', 'glam'],
    ['🎨 Color Refresh Evolution · Faded dull tone to dimensional mirror gloss', 'sun-faded natural tones evolving into rich hand-painted luminous hair color', 'salon'],
    ['💪 Post-Workout Reset · Flushed activewear to polished evening radiance', 'sweat-kissed gym energy transitioning cleanly into serene tailored after-hours confidence', 'fitness'],
    ['🕶️ Vintage-to-Modern Refresh · Retro relaxed styling to crisp quiet luxury', 'soft nostalgic off-duty layers sharpened into sleek contemporary architectural tailoring', 'wardrobe']
  ]);

  const tfBeforeAppearances = expandOpts([
    ['Bare-faced morning glow in oversized cotton tee with relaxed unstyled posture', 'bare un-made-up natural morning skin with soft under-eye reality, dressed in a simple oversized faded cotton crewneck tee', 'casual'],
    ['Clipped-back hair prep cape in salon chair before first scissor cut', 'freshly washed bare skin wearing a minimalist charcoal salon styling cape before any styling or makeup', 'salon'],
    ['Post-gym flush in simple grey hoodie with damp wisps & zero makeup', 'flushed bare skin in a relaxed heather-grey sweatshirt with casual off-duty ease', 'fitness'],
    ['Minimalist cream silk robe at vanity counter holding hair clip before glam', 'freshly cleansed bare skin in a simple cream silk prep robe at the vanity table', 'glam'],
    ['Crisp white button-down lounge shirt barefoot in morning window light', 'soft bare-faced skin wearing a relaxed slightly crumpled white cotton shirt before styling', 'casual'],
    ['Simple black ribbed tank & towel draped over shoulders post-wash', 'clean freshly washed bare skin with a plush charcoal towel draped lightly across her shoulders', 'salon'],
    ['Unfiltered rainy-day knit sweater with natural bare freckles', 'soft unretouched skin wearing a slouchy oatmeal knit crewneck beside muted window light', 'casual'],
    ['Spa terry wrap & velcro headband mid-cleanse before treatment', 'freshly cleansed skin wrapped in plush cream terry towelling with hair lifted off forehead', 'glam'],
    ['Denim jacket & basic white tee arriving straight off the street', 'unposed natural everyday look arriving indoors wearing a casual vintage denim jacket over cotton tee', 'casual']
  ]);

  const tfBeforeHairStates = expandOpts([
    ['Grown-out shapeless mid-back layers tucked casually behind ears', 'grown-out, unstyled natural hair falling past shoulders without deliberate layers or volume', 'dry'],
    ['Damp towel-dried unruly waves pinned loosely with matte claw clip', 'damp freshly washed hair clipped loosely up with stray natural flyaways', 'damp'],
    ['Unkempt messy low bun with loose unstyled strands framing cheekbones', 'casual messy low twist with unstyled flyaways before precision cutting and styling', 'tied'],
    ['Slept-in bedhead waves with uneven volume & soft frizz', 'authentic morning bedhead texture with natural bends and gentle unbrushed flyaways', 'dry'],
    ['Freshly misted flat wet lengths combed straight before first shear cut', 'clean water-misted straight sections combed neatly downward awaiting precision sculpting', 'damp'],
    ['Outgrown boxy blunt ends overdue for framing layers', 'heavy uniform unlayered lengths sitting flat around shoulders before fresh shaping', 'dry'],
    ['Slicked post-workout high ponytail with loose damp temple wisps', 'functional tied-back workout hair showing authentic humidity frizz around hairline', 'tied'],
    ['Faded sun-lightened uneven mid-length color awaiting gloss', 'dull slightly brassy grown-out mid-lengths ready for dimensional glossing and trim', 'dry']
  ]);

  const tfVenues = expandOpts([
    ['Architectural daylight salon loft with warm oak mirrors & plaster walls', 'a serene minimalist architectural salon loft with warm lime-plaster walls, pale oak styling stations, and soft north window light', 'salon'],
    ['Sunlit Parisian apartment vanity transitioning to evening chandelier suite', 'an intimate Haussmann apartment vanity bathed in natural daylight transitioning to warm evening sconce glow', 'luxury'],
    ['Luxury backstage dressing room with Edison vanity bulbs & velvet drapes', 'an authentic fashion-week backstage prep station lined with warm tungsten vanity bulbs and rich velvet drapery', 'luxury'],
    ['Moody dark walnut editorial photo studio with seamless charcoal backdrop', 'a crisp editorial photography studio featuring neutral textured charcoal plaster walls and controlled sculptural key lighting', 'studio'],
    ['Minimalist Tokyo concrete salon sanctuary with diffused skylight', 'a serene minimalist concrete-and-cedar Tokyo beauty sanctuary flooded with even overhead daylight', 'salon'],
    ['Heritage boutique hotel suite with tall French windows & antique brass', 'a sun-washed boutique hotel dressing room with tall French doors, linen curtains, and warm brass accents', 'luxury'],
    ['Clean warm beige micro-cement studio loft with soft north window bounce', 'a clean neutral micro-cement portrait loft offering zero visual clutter so the Before/After change stands out cleanly', 'studio'],
    ['Modern glass greenhouse conservatory with soft overcast sky light', 'an airy glass-framed botanical studio flooded with flattering overcast natural daylight', 'studio']
  ]);

  const tfAfterGlows = expandOpts([
    ['✨ Luminous Glass-Skin Radiance & Editorial Sculpt', 'fresh luminous editorial glow, refined cheekbone highlight, authentic visible micro-pores, zero artificial airbrushing', 'dewy'],
    ['🔥 Bold Evening Satin Finish & Architectural Confidence', 'velvet-matte complexion with sculpted contour, lustrous hair shine, and effortless red-carpet poise', 'evening'],
    ['🌿 Effortless Quiet-Luxury Natural Elevation', 'elevated natural skin finish with combed brows, hydrated lips, and sunlit hair luminosity', 'natural'],
    ['💫 Sun-Kissed Bronzed Holiday Warmth & Gloss', 'warm sun-touched cheekbone glow paired with airy glossy hair and hydrated lip oil', 'dewy'],
    ['🖤 Crisp Monochrome High-Fashion Polish', 'clean sculpted light-and-shadow contrast amplifying sharp cut geometry and luminous skin texture', 'editorial'],
    ['💎 Mirror-Glass Hair Sheen & Soft Blush Flush', 'high-gloss hair reflection paired with diffused rosy cream blush and clean luminous eyes', 'dewy'],
    ['🕯️ Candlelit Smoky Glam & Velvet Lip', 'sultry warm evening eye definition balanced with soft skin realism and rich satin lip pigment', 'evening'],
    ['☀️ Crisp Magazine Cover Studio Polish', 'balanced high-fashion finish keeping natural skin grain intact under clean directional key light', 'editorial']
  ]);

  const tfRevealPoses = expandOpts([
    ['Consistent three-quarter head angle comparing identical jawline cleanly', 'exact matched three-quarter head and shoulder framing across panels so facial identity and transformation contrast read effortlessly', 'matched'],
    ['Left-to-right mirror progression culminating in confident over-shoulder glance', 'progressive storytelling from candid unposed prep into poised editorial over-shoulder reveal', 'progressive'],
    ['Dynamic hair-tossing final beat contrasting calm static Before frame', 'calm centered Before portrait contrasting against kinetic luminous After reveal with flowing hair movement', 'dynamic'],
    ['Front-facing symmetry Before shifting into subtle head-tilt smirk After', 'direct symmetrical baseline evolving into relaxed confident asymmetric pose on reveal', 'progressive'],
    ['Seated salon chair prep evolving into standing full-poise studio reveal', 'intimate seated prep transition expanding into confident poised standing reveal', 'dynamic'],
    ['Matched pure side-profile silhouette highlighting cut angle change', 'identical 90-degree profile comparison making jawline layering and nape taper transformation unmistakable', 'matched'],
    ['Rear-angle cape baseline shifting into full over-shoulder mirror reveal', 'dramatic back-length Before framing resolving cleanly into luminous turned-back After portrait', 'progressive'],
    ['Hands-brushing-hair reveal framing fresh layers around cheekbones', 'relaxed unposed Before contrasted against tactile fingers-through-hair After confidence', 'dynamic']
  ]);

  const tfContinuityAnchors = expandOpts([
    ['Strict same-woman identity lock: identical facial bone structure, nose, moles & eyes', 'strict biometric identity continuity across every panel — exact same woman, same nose bridge, eye spacing, birthmarks, and skin undertone, changed ONLY in hair, makeup, and wardrobe', 'identity'],
    ['Identical studio background & camera focal length across Before & After', 'consistent ambient architecture and matching 50mm lens perspective across both Before and After stages', 'camera'],
    ['Matched soft north-window light direction keeping skin tone honest', 'identical directional light temperature and exposure across frames so transformation feels unmistakably authentic', 'camera']
  ]);

  const tfExpressionShifts = expandOpts([
    ['Quiet candid hesitation -> poised magnetic confidence', 'Before panel shows relaxed quiet off-duty calm; After panel shifts to assured, composed editorial presence', 'confident'],
    ['Calm neutral focus -> subtle warm self-assured half-smirk', 'Before panel keeps neutral relaxed gaze; After panel introduces effortless subtle confidence', 'playful'],
    ['Sleepy relaxed morning gaze -> bright sparkling mid-laugh warmth', 'Before panel captures candid unposed stillness; After panel blooms with effortless radiant joy', 'warm'],
    ['Soft contemplative downward glance -> direct unflinching lens contact', 'Before panel holds quiet introspective calm; After panel meets camera boldly with magnetic poise', 'confident'],
    ['Closed-eye serene prep -> wide-eyed delighted mirror reveal', 'Before panel shows eyes closed in calm prep stillness; After panel opens brightly with genuine satisfaction', 'warm'],
    ['Shy tucked chin -> elevated profile with effortless charisma', 'Before panel keeps modest understated poise; After panel lifts chin proudly toward light', 'confident'],
    ['Unposed mid-conversation -> poised sleek magazine gaze', 'Before panel captures relaxed authentic candor; After panel holds crisp refined editorial stillness', 'confident']
  ]);

  const tfOutputFormats = [
    O('2×2 Editorial Before / After Collage', 'collage'),
    O('2×1 Side-by-Side Split Comparison', 'split2x1')
  ];

  const col = {
    gridLayout: '2x2', packKey: 'trans_solo_long_to_bob_2x2', hideBust: false, noCape: false, standing: false,
    lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false,
    overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames'
  };

  const fields = {
    tfStoryArc: { label: 'Transformation Story Arc', opts: tfStoryArcs, hasCats: true },
    tfBeforeAppearance: { label: 'Before State (Clothing & Bare Skin)', opts: tfBeforeAppearances },
    tfBeforeHairState: { label: 'Before Hair Condition', opts: tfBeforeHairStates },
    tfVenue: { label: 'Studio / Salon Location', opts: tfVenues },

    tfHairCategory: { label: 'After Haircut Family', kind: 'cat', target: 'tfAfterHair', opts: HAIR_FAMILIES, rerenderOnChange: true },
    tfAfterHair: { label: 'After Haircut & Silhouette', opts: hair, hasCats: true, categoryField: 'tfHairCategory' },
    tfHairFaceCoverage: { label: 'Hair Face Coverage / Veil', opts: hairFaceCoverageOpts },
    tfFaceObfuscMode: { label: 'Privacy & Face Obfuscation', opts: faceObfuscModeOpts, fineTune: true },

    tfOutfitCategory: { label: 'After Wardrobe Family', kind: 'cat', target: 'tfAfterOutfit', opts: OUTFIT_FAMILIES, rerenderOnChange: true },
    tfAfterOutfit: { label: 'After Outfit / Ensemble', opts: outfit, hasCats: true, categoryField: 'tfOutfitCategory' },
    topCategory: { label: 'Top Category', kind: 'cat', target: 'topPiece', opts: TOP_FAMILIES, rerenderOnChange: true },
    topPiece: { label: 'After Top Garment', opts: topPieces, hasCats: true, categoryField: 'topCategory' },
    bottomCategory: { label: 'Bottom Category', kind: 'cat', target: 'bottomPiece', opts: BOTTOM_FAMILIES, rerenderOnChange: true },
    bottomPiece: { label: 'After Bottom Garment', opts: bottomPieces, hasCats: true, categoryField: 'bottomCategory' },
    midriffStyling: { label: 'Midriff & Waistline Cut', opts: midriffStylings },
    tfAfterMakeup: { label: 'After Makeup Styling', opts: makeup, hasCats: true, fineTune: true },
    tfAfterGlow: { label: 'After Finish & Radiance', opts: tfAfterGlows },

    tfRevealPose: { label: 'Reveal Choreography', opts: tfRevealPoses },
    tfContinuityAnchor: { label: 'Identity Continuity Lock', opts: tfContinuityAnchors },
    tfExpressionShift: { label: 'Expression Progression', opts: tfExpressionShifts },

    tfLighting: { label: 'Lighting Progression', opts: lighting, hasCats: true },
    tfFraming: { label: 'Panel Framing', opts: framing, hasCats: true },
    tfAngle: { label: 'Camera Angle', opts: angle, fineTune: true },
    tfLens: { label: 'Optical Lens', opts: lens, fineTune: true },
    aspect: { label: 'Aspect Ratio', opts: aspect, fineTune: true },
    numImages: { label: 'Output Layout', opts: tfOutputFormats, hidden: true }
  };

  const sections = [
    { id: 'tfBeforeSec', label: 'Before & Story', icon: '⏳', title: '1 · Before State & Story', desc: 'Set the starting bare appearance, unstyled hair state, and neutral studio setting.', fields: ['tfStoryArc', 'tfBeforeAppearance', 'tfBeforeHairState', 'tfVenue'] },
    { id: 'tfAfterHairSec', label: 'After Haircut', icon: '✂️', title: '2 · After Haircut & Moisture', desc: 'Choose the dramatic After haircut silhouette, moisture physics, and identity lock.', fields: ['tfHairCategory', 'tfAfterHair', 'tfHairFaceCoverage', 'tfFaceObfuscMode'], fineTuneFields: ['tfFaceObfuscMode'] },
    { id: 'tfAfterGlamSec', label: 'After Glam & Look', icon: '💄', title: '3 · After Glam & Wardrobe', desc: 'Style her finished ensemble or custom separates, plus luminous After makeup.', fields: ['tfOutfitCategory', 'tfAfterOutfit', 'topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling', 'tfAfterMakeup', 'tfAfterGlow'], fineTuneFields: ['tfAfterMakeup'] },
    { id: 'tfRevealSec', label: 'Reveal Beat', icon: '✨', title: '4 · Reveal Choreography', desc: 'Lock bone-structure continuity across Before and After panels.', fields: ['tfRevealPose', 'tfContinuityAnchor', 'tfExpressionShift'] },
    { id: 'tfCameraSec', label: 'Optics & Grid', icon: '📷', title: '5 · Lighting & Split Optics', desc: 'Configure studio lighting, lens compression, and multi-panel transformation director.', fields: ['tfLighting', 'tfFraming', 'tfAngle', 'tfLens', 'aspect'], fineTuneFields: ['tfAngle', 'tfLens', 'aspect'] },
    { id: 'finish', label: 'Finish & Collage', icon: '✦', title: '6 · Finish & Panel Layout', desc: 'Switch between 2×2 Multi-Panel Collage and 2×1 Side-by-Side Split.', fields: [] }
  ];

  const starterPresets = [
    { id: 'tf_long_to_bob', title: 'Long Waves to French Bob', badge: 'Haircut', desc: 'Dramatic scissor chop from grown-out lengths to sculpted chin bob', ratio: '4:5', hairMoisture: 'dry', set: { tfStoryArc: 'Haircut Transformation', tfAfterHair: 'Chin-length French bob', tfVenue: 'Architectural daylight' } },
    { id: 'tf_bare_to_glam', title: 'Morning Bare to Evening Glam', badge: 'Makeover', desc: 'Clean morning silk robe to luminous tailored evening polish', ratio: '4:5', hairMoisture: 'dry', set: { tfStoryArc: 'Bare-to-Glam', tfAfterGlow: 'Bold Evening Satin', tfVenue: 'Parisian apartment' } },
    { id: 'tf_damp_blowout', title: 'Post-Wash Damp to Blowout', badge: 'Blowout', desc: 'Towel-clipped damp wisps transformed into bouncy glossy volume', ratio: '4:5', hairMoisture: 'damp', set: { tfStoryArc: 'Damp-to-Blowout', tfBeforeHairState: 'Damp towel-dried', tfVenue: 'Tokyo concrete' } },
    { id: 'tf_casual_to_couture', title: 'Off-Duty Tee to Couture', badge: 'Wardrobe', desc: 'Casual faded tee evolving into sharp architectural tailoring', ratio: '4:5', hairMoisture: 'dry', set: { tfStoryArc: 'Casual-to-Couture', tfBeforeAppearance: 'oversized cotton tee', tfVenue: 'charcoal backdrop' } },
    { id: 'tf_backstage_prep', title: 'Backstage Cape to Runway', badge: 'Editorial', desc: 'Edison vanity chair prep transforming into polished stage look', ratio: '4:5', hairMoisture: 'dry', set: { tfBeforeAppearance: 'hair prep cape in salon chair', tfVenue: 'backstage dressing' } },
    { id: 'tf_conservatory_glow', title: 'Botanical Daylight Evolution', badge: 'Quiet Luxury', desc: 'Soft greenhouse light showcasing subtle glow-up precision', ratio: '4:5', hairMoisture: 'dry', set: { tfStoryArc: 'Soft-to-Bold', tfVenue: 'greenhouse conservatory' } }
  ];

  function buildPrompt(ctx) {
    const { values, checkState, el, getWardrobeMode, getMoisture, getCustomDirection, getExtraNegative } = ctx;
    const hairMoisture = getMoisture();
    const wardrobeMode = getWardrobeMode();
    const numMode = values.numImages?.text || 'collage';
    const isCollage = (numMode === 'collage');
    const rp = window.AfterglowRefPicker;
    const veilRaw = values.tfHairFaceCoverage?.label || '';
    const veilTier = parseVeilTier(veilRaw);
    const obfuscObj = values.tfFaceObfuscMode || faceObfuscModeOpts[0];
    const obfuscMode = obfuscObj.text || 'none';
    const isHidden = ['65_70', '80_85', '95_100'].includes(veilTier) || (obfuscMode !== 'none' && obfuscMode !== 'hair_veil');
    const refDir = rp ? rp.getPromptDirectives({ studio: 'transformation', veilTier, obfuscMode, hideEyes: isHidden }) : null;
    const isAiFace = !!(refDir && refDir.isAiFace);
    const cleanAi = (s) => isAiFace ? sanitizeForAiFace(neutralizeHeritageForAiFace(s || '')) : (s || '');
    const hideWrap = (s) => isHidden ? sanitizeHiddenFaceText(s, true, veilTier, obfuscMode) : s;

    const ov = (isCollage && window.AfterglowCollages?.getOverlapOverrides)
      ? window.AfterglowCollages.getOverlapOverrides({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey)
      : {};

    const hairLabel = ov.hairLabel || (rp?.isFeatureInherited('haircut') ? '📷 From Ref Photo' : (values.tfAfterHair?.label || ''));
    let afterHairText = ov.hairDesc
      ? `${ov.hairLabel} (${ov.hairDesc})`
      : (rp?.isFeatureInherited('haircut')
        ? rp.getInheritedFieldText('haircut')
        : (values.tfAfterHair?.text || 'sculpted modern layered haircut'));
    afterHairText = cleanAi(sanitizeHairForVeil(afterHairText, veilTier));

    let afterOutfitText = '';
    if (ov.outfitDesc) {
      afterOutfitText = ov.outfitDesc;
    } else if (rp?.isFeatureInherited('wardrobe')) {
      afterOutfitText = rp.getInheritedFieldText('wardrobe');
    } else if (wardrobeMode === 'separates') {
      const topT = values.topPiece?.text || 'tailored silk blouse';
      const botT = values.bottomPiece?.text || 'high-waisted pleated wool trousers';
      const midT = values.midriffStyling?.text || 'tucked sculpted waistline';
      afterOutfitText = `${topT} paired with ${botT} (${midT})`;
    } else {
      afterOutfitText = values.tfAfterOutfit?.text || 'tailored evening editorial ensemble';
    }
    afterOutfitText = cleanAi(afterOutfitText);

    const beforeAppearanceText = hideWrap(cleanAi(values.tfBeforeAppearance?.text || 'bare-faced morning prep'));
    const afterGlowText = cleanAi(values.tfAfterGlow?.text || 'luminous real-skin radiance');
    const revealPoseText = hideWrap(cleanAi(values.tfRevealPose?.text || 'consistent matched angle'));
    const continuityAnchorText = cleanAi(values.tfContinuityAnchor?.text || 'Exact same woman across Before and After panels — identical bone structure, nose, eyes, and skin pores.');
    const isExprOccluded = veilTier === '80_85' || veilTier === '95_100';
    const exprShiftText = isExprOccluded ? '' : hideWrap(cleanAi(values.tfExpressionShift?.text || 'quiet calm to poised confidence'));

    const afterMakeupText = rp?.isFeatureInherited('makeup')
      ? rp.getInheritedFieldText('makeup')
      : sanitizeMakeupForVeil(cleanAi(values.tfAfterMakeup?.text || 'luminous sculptural evening makeup'), veilTier);

    const hairArch = detectHairArchitecture(values.tfAfterHair, afterHairText);
    const veilRule = getVeilRule(veilTier, hairArch);
    const obfClause = buildObfuscClause(obfuscMode, hairArch, {});

    const lines = [];
    if (isCollage) {
      lines.push(isAiFace ? `${refDir.headerPrefix} · 2×2 EDITORIAL BEFORE / AFTER TRANSFORMATION COLLAGE` : '2×2 EDITORIAL BEFORE / AFTER TRANSFORMATION COLLAGE · MAKEOVER & HAIR EVOLUTION STUDIO');
    } else {
      lines.push(isAiFace ? `${refDir.headerPrefix} · 2×1 SIDE-BY-SIDE BEFORE & AFTER COMPARISON` : '2×1 SIDE-BY-SIDE BEFORE & AFTER COMPARISON · SAME-PERSON TRANSFORMATION');
    }
    lines.push(`Identity Continuity Mandate: ${continuityAnchorText}`);

    if (refDir?.frontLoadedSubject) lines.push('', refDir.frontLoadedSubject);
    if (refDir?.primaryBullets?.length) {
      lines.push('');
      refDir.primaryBullets.forEach(b => lines.push(b));
    }

    lines.push('', 'BEFORE STATE -> AFTER TRANSFORMATION:');
    lines.push(`• Transformation Arc: ${values.tfStoryArc?.text || 'dramatic editorial hair & styling evolution'}.`);
    lines.push(`• BEFORE Panel(s): ${beforeAppearanceText}, hair: ${values.tfBeforeHairState?.text || 'unstyled grown-out hair'}.`);
    lines.push(`• AFTER Haircut & Moisture: ${afterHairText} (${hairMoisture} finish).`);
    if (veilRule?.primary) lines.push(veilRule.primary);
    if (veilRule?.strict) lines.push(`• Veil & Hair Coverage: ${veilRule.strict}`);
    if (obfClause) lines.push(`• Privacy & Obfuscation Direction: ${obfClause}`);
    lines.push(`• AFTER Wardrobe & Glam: ${afterOutfitText}${ov.glassesDesc ? '; Eyewear: ' + ov.glassesDesc : ''}; ${isHidden ? 'natural obscured eye-veil privacy' : afterMakeupText}; ${afterGlowText}.`);
    lines.push(exprShiftText ? `• Choreography & Shift: ${revealPoseText}; ${exprShiftText}.` : `• Choreography & Shift: ${revealPoseText}.`);

    lines.push('', 'SETTING, LIGHT & OPTICS:');
    lines.push(`• Environment: ${values.tfVenue?.text || 'architectural daylight loft'}.`);
    lines.push(`• Camera & Optics: ${values.tfLighting?.text || 'clean directional daylight'}, ${values.tfFraming?.text || 'consistent chest-up/three-quarter framing'}, ${values.tfAngle?.text || 'matched eye-level lens'}, ${values.tfLens?.text || '50mm f/2.0 prime'}, ${values.aspect?.text || '4:5 vertical portrait'}.`);

    const tfPackObj = isCollage ? window.AfterglowCollages?.STUDIO_COLLAGE_PACKS?.transformation?.[col.packKey] : null;
    const isTfHairCutCollage = isCollage && !!(window.AfterglowCollages?.isHairCuttingText?.([
      tfPackObj?.cat || '', tfPackObj?.label || '', ...(tfPackObj?.panels || [])
    ].join(' ')));
    const applyTfNoCape = isTfHairCutCollage && !!col.noCape;
    const tfCollageStanding = !!col.standing;
    if (isCollage && window.AfterglowCollages) {
      const panels = window.AfterglowCollages.getResolvedPanels('transformation', col.packKey, col.gridLayout) || [];
      lines.push('', `TRANSFORMATION COLLAGE PANELS (${col.gridLayout.toUpperCase()}):`);
      const tfPackLabel = tfPackObj?.label || '';
      const tfHairLbl = ov.hairLabel || values.tfAfterHair?.label || 'selected haircut';
      panels.forEach((pl, idx) => {
        const cleaned = (applyTfNoCape && window.AfterglowCollages.stripCapeProse) ? window.AfterglowCollages.stripCapeProse(cleanAi(pl)) : cleanAi(pl);
        const cutMech = window.AfterglowCollages.getCuttingMechanicsDetail?.(cleaned, { noCape: applyTfNoCape, moisture: hairMoisture, isSolo: false, panelIdx: idx, panelTotal: panels.length, haircutLabel: tfHairLbl, haircutDesc: afterHairText, packLabel: tfPackLabel, standing: tfCollageStanding }) || '';
        const pAct = window.AfterglowCollages.getHairPanelDirection?.(idx, panels.length, { isConcealed: isHidden, veilTier, noMirror: false, sceneText: cleaned }) || '';
        lines.push('• ' + [cleaned, cutMech, pAct].filter(Boolean).join(' '));
      });
      const ovC = window.AfterglowCollages.getOverlapLookClause?.({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey);
      if (ovC) lines.push(ovC);
      if (window.AfterglowCollages.getContinuityLockClause) lines.push(window.AfterglowCollages.getContinuityLockClause(col.lockHair, col.lockOutfit));
      if (isTfHairCutCollage && window.AfterglowCollages.getPostureClause) {
        lines.push(window.AfterglowCollages.getPostureClause(tfCollageStanding));
      }
      if (window.AfterglowCollages.getCuttingRealismRule && isTfHairCutCollage) {
        lines.push(window.AfterglowCollages.getCuttingRealismRule(applyTfNoCape, tfHairLbl, afterHairText, tfCollageStanding));
      }
      const tfActingRule = window.AfterglowCollages.getCollageActingRule?.(isHidden);
      if (tfActingRule) lines.push(tfActingRule);
      const capeC = window.AfterglowCollages.getCapeToggleClause?.(applyTfNoCape, afterOutfitText, tfCollageStanding);
      if (capeC) lines.push(capeC);
      const bustC = window.AfterglowCollages.getBustFramingClause?.(col.hideBust);
      if (bustC) lines.push(bustC);
    } else {
      lines.push('', '2×1 SPLIT COMPARISON PANELS:');
      lines.push(`• LEFT PANEL (BEFORE): ${beforeAppearanceText} with ${values.tfBeforeHairState?.text || 'unstyled hair'} in ${values.tfVenue?.text || 'studio light'}.`);
      lines.push(`• RIGHT PANEL (AFTER): Same woman transformed with ${afterHairText}, ${afterOutfitText}, ${isHidden ? 'natural obscured eye-veil privacy' : afterMakeupText}, and ${afterGlowText}.`);
      if (veilRule?.strict) lines.push('• Right Panel Veil Lock: Apply the exact Hair Veil coverage lock defined above.');
      if (obfClause) lines.push('• Right Panel Privacy Lock: Apply the exact Privacy & Obfuscation direction defined above.');
    }

    if (getCustomDirection().trim()) lines.push('', `Additional Creative Direction: ${getCustomDirection().trim()}`);
    if (isAiFace && refDir?.closingMandate) lines.push('', refDir.closingMandate);

    const negs = ['two different women, swapped facial identity between before and after, waxy beauty filter, distorted hands, extra panels', ...R.getAntiAiNegatives({ isAiFace, moisture: hairMoisture })];
    lines.push('', 'REALISM & SAFEGUARDS:');
    if (checkState.identity && !isAiFace) lines.push('• Same-Woman Identity Lock: Keep identical bone structure, nose, eye spacing, and body build across both stages.');
    if (checkState.noTextLabels) negs.push('text labels "BEFORE"/"AFTER", captions, arrows, watermarks');
    if (checkState.skinTexture) lines.push('• ' + R.getSkinRealismBullet());
    lines.push('• ' + R.getBodyProportionBullet({ isAiFace, isBeforeAfter: true }));
    lines.push('• ' + R.getHairRealismBullet({ moisture: hairMoisture }));
    lines.push('• ' + R.getDocumentaryPhotoBullet());
    if (checkState.lightMatch) lines.push('• Lighting & Perspective Match: Maintain consistent studio light direction, color temperature, and lens perspective across panels.');
    if (refDir?.negativeAdditions) negs.push(...refDir.negativeAdditions);
    if (veilRule?.neg) negs.push(veilRule.neg);
    if (obfuscMode !== 'none') negs.push(...getObfuscNegatives(obfuscMode));
    if (isCollage && col.overlapGlasses && col.glassesKey === 'none') negs.push('eyeglasses, sunglasses, glasses, spectacles');
    if (R.getMultiFrameNegatives) negs.push(...R.getMultiFrameNegatives({ isSalon: false }));
    if (isCollage && window.AfterglowCollages?.getBustNegatives) negs.push(...window.AfterglowCollages.getBustNegatives(col.hideBust));
    if (applyTfNoCape && window.AfterglowCollages?.getCapeToggleNegatives) negs.push(...window.AfterglowCollages.getCapeToggleNegatives(true));
    if (isTfHairCutCollage && window.AfterglowCollages?.getPostureNegatives) negs.push(...window.AfterglowCollages.getPostureNegatives(tfCollageStanding));
    if (getExtraNegative().trim()) negs.push(getExtraNegative().trim());

    lines.push('', 'AVOID / NEGATIVE GUIDANCE:');
    dedupeNegatives(negs).forEach(n => lines.push('• ' + n));

    el('btnSingleMode')?.classList.toggle('active', !isCollage);
    el('btnLookbookMode')?.classList.toggle('active', isCollage);

    const summaryTags = [
      { label: 'Format', value: isCollage ? '2×2 Collage' : '2×1 Split' },
      { label: 'Arc', value: values.tfStoryArc?.label || '' },
      { label: 'After Hair', value: hairLabel },
      { label: 'Venue', value: values.tfVenue?.label || '' }
    ];
    const fieldStatus = {};
    const mark = (id, status, reason, source, extra) => { if (ctx.fields?.[id]) fieldStatus[id] = extra ? { status, reason, source, ...extra } : { status, reason, source }; };
    if (wardrobeMode === 'separates') {
      mark('tfAfterOutfit', 'ignored', 'Separates mode active', 'wardrobe');
      mark('tfOutfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
    } else {
      ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
    }
    if (isCollage) {
      if (col.overlapHair && col.hairKey !== 'keep') {
        const effLbl = ov.hairLabel || window.AfterglowCollages?.COLLAGE_UPLOADED_HAIRS?.[col.hairKey]?.label || col.hairKey;
        ['tfAfterHair', 'tfHairCategory'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Haircut selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.overlapOutfit && col.outfitKey !== 'keep') {
        const effLbl = window.AfterglowCollages?.COLLAGE_UPLOADED_OUTFITS?.[col.outfitKey]?.label || col.outfitKey;
        ['tfAfterOutfit', 'tfOutfitCategory', 'topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Outfit selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.hideBust) mark('tfCamera', 'rewritten', 'Modest above-collarbone crop (Hide Bust)', 'collage', { targetSection: 'finish' });
    }
    if (fieldStatus.tfAfterHair?.status !== 'overridden') {
      if (hairMoisture === 'wet') mark('tfAfterHair', 'rewritten', 'Wet hair physics applied', 'moisture');
      else if (hairMoisture === 'damp') mark('tfAfterHair', 'rewritten', 'Damp texture applied', 'moisture');
    }
    if (veilTier === '80_85' || veilTier === '95_100') {
      mark('tfExpressionShift', 'ignored', `Occluded by ${veilTier.replace('_', '–')}% Hair Veil`, 'veil');
    }
    if (window.AfterglowRefPicker?.isFieldLocked) {
      Object.keys(ctx.fields || {}).forEach(id => {
        if (window.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
      });
    }
    return { text: lines.join('\n').replace(/\n{3,}/g, '\n\n'), wordCountSuffix: 'Transformation', summaryTags, fieldStatus };
  }

  function mountCollageIfNeeded(host, ctx) {
    if ((ctx.val('numImages') || 'collage') === 'collage' && window.AfterglowCollages) {
      const slot = ctx.el('finishCollageDirectorWrap') || host;
      slot.appendChild(window.AfterglowCollages.renderStudioCollageCard({
        studio: 'transformation', ...col,
        onChange: (next) => {
          const postureChanged = next.standing !== col.standing;
          Object.assign(col, next);
          if (postureChanged) ctx.setPostureMode?.(col.standing ? 'standing' : 'sitting');
          ctx.renderFields();
          ctx.buildPrompt();
        }
      }));
    }
  }

  window.AfterglowEngine.createStudio({
    id: 'transformation',
    studioLabel: 'Transformation',
    globalName: 'AfterglowTransformation',
    storageKey: 'afterglow_transformation_v1',
    historyKey: 'afterglow_transformation_hist_v1',
    exportSlug: 'transformation',
    downloadFilename: 'afterglow-transformation-prompt.txt',
    defaultRatio: '4:5',
    defaultLookbookMode: true,
    ratios: ['4:5', '3:4', '1:1', '9:16', '16:9'],
    modeToggle: { idA: 'btnSingleMode', labelA: '2×1 Split', idB: 'btnLookbookMode', labelB: '✦ Multi-Panel Collage' },
    refSectionId: 'tfAfterHairSec',
    moistureSectionId: 'tfAfterHairSec',
    moistureAfterFieldId: 'tfHairFaceCoverage',
    wardrobeSeparates: {
      sectionId: 'tfAfterGlamSec',
      ensembleId: 'btnTfEnsemble',
      ensembleLabel: '👗 Curated Outfits',
      separatesId: 'btnTfSeparates',
      separatesLabel: '👚 Two-Piece Separates',
      ensembleFields: ['tfOutfitCategory', 'tfAfterOutfit'],
      desc: 'Select a curated After outfit or mix custom separates.'
    },
    sections,
    fields,
    formatCat: (c) => CATS[c] || (c.charAt(0).toUpperCase() + c.slice(1)),
    getItemCategory: D.getItemCategory,
    starterPresets,
    finishChecks: [
      { id: 'identity', label: 'Strict Same-Woman Bone Structure Lock Across Panels', checked: true },
      { id: 'noTextLabels', label: 'Zero "BEFORE / AFTER" Text Badges or Watermarks', checked: true },
      { id: 'skinTexture', label: 'Preserve Natural Skin Pores in Both Stages', checked: true },
      { id: 'lightMatch', label: 'Consistent Studio Lighting & Lens Perspective', checked: true }
    ],
    finishConfig: {
      hideDetailLevel: true,
      customDirLabel: 'Additional Creative Direction',
      customDirPlaceholder: 'e.g., thin subtle vertical hairline divider between left and right panels…',
      negLabel: 'Extra Exclusions (Negative)',
      negPlaceholder: 'e.g., text labels, captions, arrows, mismatched face shape…'
    },
    rerenderFieldIds: new Set(['numImages']),
    serializeState: () => ({ col }),
    deserializeState: (o) => { if (o.col) Object.assign(col, o.col); },
    onPostureChange: (m) => {
      if (m === 'standing') col.standing = true;
      else col.standing = false;
    },
    onReset: () => Object.assign(col, { gridLayout: '2x2', packKey: 'trans_solo_long_to_bob_2x2', hideBust: false, noCape: false, standing: false, lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false, overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames' }),
    renderSpecialSection: (secId, host, ctx) => {
      if (secId === 'finish') mountCollageIfNeeded(host, ctx);
    },
    buildPrompt,
    onInit: (api, ctx) => {
      ctx.el('btnSingleMode')?.addEventListener('click', () => { ctx.values.numImages = tfOutputFormats[1]; ctx.renderFields(); ctx.buildPrompt(); });
      ctx.el('btnLookbookMode')?.addEventListener('click', () => { ctx.values.numImages = tfOutputFormats[0]; ctx.renderFields(); ctx.buildPrompt(); });
    },
    extraApi: (ctx) => ({
      saveCustomTransformPreset: (n) => window.AfterglowEngine.getStudio('transformation').saveCustomPreset(n),
      deleteCustomPreset: (id) => { const list = ctx.getCustomPresets(); const i = list.findIndex(p => p.id === id); if (i >= 0) { list.splice(i, 1); ctx.save(); ctx.renderPresets(); } },
      exportTransformPresets: (n) => window.AfterglowEngine.getStudio('transformation').exportPresets(n),
      importTransformPresetsFromData: (d) => window.AfterglowEngine.getStudio('transformation').importPresetsFromData(d),
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts
    })
  });
})();
