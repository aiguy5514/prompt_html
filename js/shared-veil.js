(function(global){
'use strict';

function parseVeilTier(label){
  const l = label || '';
  if(!l || l.startsWith('Auto')) return 'auto';
  if(l.startsWith('0%')) return '0';
  if(/10–15%|10-15%/i.test(l)) return '10_15';
  if(/25–30%|25-30%/i.test(l)) return '25_30';
  if(/40–45%|40-45%/i.test(l)) return '40_45';
  if(/50%/i.test(l)) return '50';
  if(/65–70%|65-70%/i.test(l)) return '65_70';
  if(/80–85%|80-85%/i.test(l)) return '80_85';
  if(/95–100%|95-100%/i.test(l)) return '95_100';
  return 'auto';
}

function detectHairArchitecture(hairObj, hairText){
  const cat = (hairObj?.cat || '').toLowerCase();
  const blob = ((hairObj?.label || '') + ' ' + (hairText || ''))
    .toLowerCase()
    .replace(/\b(?:accent|mini|micro|tiny|hidden|face-framing)\s+braids?\b/g, '')
    .replace(/\b(?:root|shadow|color|balayage|ombre|tonal|soft)\s+fade\b/g, '');
  if(cat === 'pony' || cat === 'braid' || /ponytail|\bpony\b|\bbun\b|chignon|\bbraid|updo|french twist|topknot|claw clip|slicked[- ]back|comb[- ]back/i.test(blob)){
    return 'tied_slick';
  }
  const isBuzzFade = cat === 'fade' || /\bbuzz\b|\binduction\b|\bfade\b/i.test(blob);
  const isShortCrop = cat === 'pixie' || /\bpixie\b|\bbixie\b|\bmixie\b|garçonne|short textured crop|short side-part crop/i.test(blob);
  const isLongCut = cat === 'shag' || cat === 'layer' || cat === 'wave' || /\blong layered\b|\bwaist-length\b|\bmid-back\b|\bcascading\b|\bcollarbone\b|\bclavicle\b|\bchest-length\b/i.test(blob);
  if(isBuzzFade && !isLongCut){
    return 'buzz_fade';
  }
  if(isShortCrop && !isLongCut){
    return 'pixie_crop';
  }
  if(/\bmicro bob\b|french bob|\bchin-length\b|\bchin-grazing\b|\bchin bob\b|\bbox bob\b|\bpageboy\b|\bwedge bob\b|\bear-length\b/i.test(blob) || (cat === 'bob' && !/lob|shoulder|collarbone|clavicle|waterfall|long|midi/i.test(blob))){
    return 'chin_bob';
  }
  return 'long_layered';
}

function getVeilRule(tier, hairArch){
  const archNotes = {
    tied_slick: ' HAIRCUT ARCHITECTURE RULE: Keep the ponytail, bun, braid, or slicked back crown 100% neatly secured at the back crown—achieve this exact facial coverage via wide, sleek, combed front/side panels draped cleanly across the specified facial landmarks.',
    buzz_fade: ' HAIRCUT ARCHITECTURE RULE: Respect the ultra-short buzz/fade crop geometry without inventing long front strands.',
    pixie_crop: ' HAIRCUT ARCHITECTURE RULE: Keep the crisp cropped pixie crown & nape true to cut—achieve coverage via forward-combed crop fringe covering the specified facial landmarks (never grow long chest strings).',
    chin_bob: ' HAIRCUT ARCHITECTURE RULE: Strictly keep the bob hem ending crisply at chin/jawline level—achieve coverage via a continuous, combed bob front/side sheet ending cleanly at the jawline (never sprout stray chest-length strings below the chin).',
    long_layered: ' HAIRCUT ARCHITECTURE RULE: Integrate coverage seamlessly into the layered/long cut using a continuous, combed front/side cascade stopping cleanly at the cut perimeter.'
  };
  const ribbonCohesion = ' RIBBON COHESION RULE: Hair covering the face MUST read as a continuous, cohesive, combed natural hair veil with organic scalp root emergence, fine temple micro-strands, and clean alignment—zero thin patchy skin gaps and NEVER separated scraggly strands dangling over mouth and chin.';
  const aNote = (archNotes[hairArch] || '') + ribbonCohesion;
  const RULES = {
    '0': {
      strict: 'MANDATORY ZERO-VEIL ENFORCEMENT: 100% unobstructed full facial visibility. Every front strand is swept back, tucked cleanly behind ears, or styled completely away from forehead, eyes, cheeks, and jawline. ZERO hair strands crossing or touching the face.',
      primary: '',
      neg: 'hair strands covering eyes, hair falling across cheeks or obscuring forehead, messy bangs touching eyes, hair obstructing face'
    },
    '10_15': {
      strict: 'MANDATORY TEMPLE WISPS ENFORCEMENT: Crisp temple wisps and cheekbone-skimming front locks frame both outer edges (~10–15% facial perimeter framing), leaving eyes, brows, nose bridge, and cheeks clearly open.',
      primary: '',
      neg: 'hair pulled strictly behind ears with zero temple strands, heavy hair curtain blocking face, obscured eyes, heavy bangs covering forehead'
    },
    '25_30': {
      strict: `MANDATORY ASYMMETRIC SWEEP (25–30% VEILED): Smooth continuous diagonal swoop or crisp heavy side fringe MUST physically overlap and hide one eyebrow and upper outer eye corner (~25–30% solid coverage) seamlessly integrated into her chosen haircut.${aNote}`,
      primary: '• Mandatory Asymmetric Hair-Veil Lock (25–30%): Sculpt a continuous diagonal hair sweep that physically overlaps and hides one eyebrow and outer eye quadrant cleanly within the haircut silhouette.',
      neg: 'both eyebrows and eyes completely uncovered with zero hair touching brow, separated wispy strands hanging over mouth, scraggly hair pasted over open face'
    },
    '40_45': {
      strict: `MANDATORY ONE-EYE OCCLUSION (40–45% VEILED): A lush, continuous diagonal wave or sleek combed front panel MUST physically cover 100% of ONE full eye, its eyebrow, temple, and cheekbone—ZERO eyeball, pupil, or eyelashes visible on that covered eye—matched strictly to the haircut's real length while the opposite eye remains sharp.${aNote}`,
      primary: '• Mandatory One-Eye Hair-Veil Lock (40–45%): ONE ENTIRE EYE and its eyebrow MUST BE 100% HIDDEN (zero eyeball/pupil visible on the covered side) behind a smooth, continuous, combed hair wave/panel matching her haircut length; only the opposite eye stays visible.',
      neg: 'both eyes visible simultaneously, covered eye peeking through thin transparent bangs, separated scraggly strands over mouth and chin, Sadako horror-movie unkempt hair, mismatched chest-length front strings'
    },
    '50': {
      strict: `MANDATORY 50/50 VERTICAL FACE SPLIT: A continuous, solid, combed diagonal hair sheet MUST glide across 100% of ONE ENTIRE VERTICAL HALF (50%) of the face—covered eye, eyebrow, cheek, and nostril wall MUST be 100% invisible (ZERO eyeball/skin peeking through gaps), matched strictly to her haircut length.${aNote}`,
      primary: '• Mandatory 50/50 Split Hair-Veil Lock (50%): ONE FULL VERTICAL HALF OF HER FACE (that entire eye, brow, cheek) MUST BE 100% HIDDEN behind a continuous, cohesive, combed hair sheet matched to her haircut length, zero skin peeking through.',
      neg: 'both eyes visible simultaneously, symmetrical open face, thin translucent wisps showing covered eye underneath, separated scraggly strands over nose and lips, Sadako unkempt hair, mismatched front length past cut hem'
    },
    '65_70': {
      strict: `MANDATORY TWO-THIRDS HEAVY OCCLUSION (65–70% VEILED): A thick, continuous, combed front cascade + diagonal cheek sweep MUST cover 100% of her forehead, BOTH eyebrows, nose bridge, and ONE FULL EYE—ZERO wide-open eyes visible (at most a faint dark corner lash glimpse + lower lips exposed, zero patchy skin gaps).${aNote}`,
      primary: '• Mandatory Two-Thirds Hair-Veil Lock (65–70%): Forehead, BOTH eyebrows, nose bridge, and one full eye MUST BE 100% HIDDEN (zero open wide eyes) behind a sleek, continuous, combed hair sweep matched strictly to her haircut length.',
      neg: 'both eyes clearly visible, bare open forehead or visible eyebrows, thin transparent bangs showing eyeballs underneath, separated scraggly strands dangling over mouth and chin, Sadako unkempt hair'
    },
    '80_85': {
      strict: `ABSOLUTE ZERO VISIBLE EYES RULE (80–85% UPPER-FACE LOCKDOWN): ZERO eyeballs, ZERO pupils, ZERO eyelashes, ZERO eyebrows, and ZERO bare forehead anywhere in frame. A solid, continuous, combed sheet of front/diagonal hair (matched strictly to the haircut's true hem length) cleanly covers 100% of forehead, both eyebrows, both eyes, and nose bridge down to upper-lip level—exclusively lower lips and chin peek cleanly below the smooth hair edge.${aNote}`,
      primary: '• ABSOLUTE ZERO-EYES HAIR SHIELD (80–85%): ZERO visible eyeballs, ZERO pupils, ZERO eyebrows, ZERO bare forehead anywhere in frame—100% of her upper face (forehead, both eyes, nose bridge) MUST BE HIDDEN behind a sleek, continuous, combed hair sheet/bangs matched to her haircut length, leaving only lower lips and chin below.',
      neg: 'visible eyes, visible eyeballs or pupils, peeking eye through thin bangs, visible eyebrows, bare open forehead, separated scraggly strands hanging over mouth and chin, thin patchy strands showing eyes underneath, Sadako horror-movie hair, mismatched long chest strings past cut hem'
    },
    '95_100': {
      strict: `ABSOLUTE ZERO VISIBLE FACIAL FEATURES RULE (95–100% FULL SILHOUETTE & HAIR VEIL): ZERO eyes, ZERO eyeballs, ZERO eyebrows, ZERO forehead, ZERO nose tip, and ZERO mouth/lips visible anywhere in frame. Achieve 95–100% total facial concealment cleanly via a continuous, sleek, combed hair cascade tailored strictly to the chosen haircut's true hem length so her entire face sits cleanly hidden.${aNote}`,
      primary: '• ABSOLUTE ZERO-FACE CONCEALMENT LOCK (95–100%): ZERO visible eyes, ZERO eyebrows, ZERO forehead, ZERO nose, ZERO mouth/lips anywhere in frame—95–100% of her face MUST be cleanly hidden behind a continuous, cohesive, combed hair veil matched strictly to her haircut length.',
      neg: 'hair pulled behind ears exposing bare forehead, visible eyes, visible eyeballs, visible nose tip, visible lips or open mouth, bare open forehead, thin patchy strands revealing eyes, separated scraggly strands over open face, Sadako or The Ring horror-movie unkempt strings'
    }
  };
  return RULES[tier] || null;
}

function sanitizeHairForVeil(hairText, tier){
  // Intentionally preserve 100% of the chosen haircut's true architecture & length (no loose-string overwrites)
  return hairText;
}

function sanitizeMakeupForVeil(makeupText, tier){
  if(!makeupText) return makeupText;
  if(['65_70', '80_85', '95_100'].includes(tier)){
    const _mkPre = '(?:(?!(?:with|and|or|the|a|an|in|on|at|to|of|for|by|from|over|under|above|below|near|across|along|around|through|into|her|his|their|wearing|paired|finished)\\b)[\\w-]+\\s+)';
    let out = makeupText
      .replace(/\b(?:winged black eyeliner|winged eyeliner|dramatic eyeliner|smoky eye shadow|smoky eyeshadow|smoky eyes|kohl-rimmed eyes|kohl-lined eyes|mascara|defined dark eyebrows|sculpted brows|feathered brow emphasis|feathered brows|fluttery false eyelashes|false eyelashes|eyelashes)\b/gi, 'subtle skin-matched finish')
      .replace(new RegExp(`\\b${_mkPre}{0,2}(?:eyeshadow|eyeliner|eyelids?|eye\\s+makeup|eye\\s+accent|eye\\s+look|cat-eye|eyebrows?)\\b`, 'gi'), 'subtle skin-matched finish')
      .replace(/\b(?:curled|thick|lush|dense|subtle|soft|sheer|natural|muted|light|delicate)\s+subtle skin-matched finish\b/gi, 'subtle skin-matched finish')
      .replace(/subtle skin-matched finish(?:\s*(?:,|with|and|&|\/)\s*subtle skin-matched finish)+/gi, 'subtle skin-matched finish')
      .replace(/\bsubtle\s+subtle\b/gi, 'subtle');
    if(tier === '95_100'){
      out = out
        .replace(new RegExp(`\\b${_mkPre}{0,3}(?:lipstick|lip\\s+tint|lip\\s+gloss|lip\\s+stain|lip\\s+balm|lip\\s+color|lips?)\\b`, 'gi'), 'hidden behind full hair veil')
        .replace(/\b(?:hidden behind full hair veil)(?:\s*(?:,|with|and|&|\/)\s*hidden behind full hair veil)+/gi, 'hidden behind full hair veil');
    }
    return out.replace(/ {2,}/g, ' ').trim();
  } else if(['40_45', '50'].includes(tier)){
    return makeupText + ' (makeup applied and visible exclusively on her single uncovered eye, with covered eye fully veiled)';
  }
  return makeupText;
}

function sanitizeHiddenFaceText(text, hideEyes, veilTier, obfuscMode){
  if(!text) return text;
  let out = text;
  const partialVeil = ['40_45', '50'].includes(veilTier);
  const deepVeil = ['65_70', '80_85', '95_100'].includes(veilTier);
  const isObfusc = !!(obfuscMode && obfuscMode !== 'none' && obfuscMode !== 'hair_veil');
  if(hideEyes || deepVeil || isObfusc){
    out = out
      .replace(/holding direct, confident eye contact with [^,.]+([,.]?)/gi, (_, punct) => `keeping serene facial composure${punct || ''}`)
      .replace(/holding direct, confident eye contact/gi, 'keeping serene facial composure')
      .replace(/direct eye contact/gi, 'relaxed serene composure')
      .replace(/eye contact/gi, 'poised composure')
      .replace(/watching [^,.]*in the mirror/gi, 'reclining calmly')
      .replace(/glancing [^,.]*toward the lens[^,.]*/gi, 'angled quietly with unforced poise')
      .replace(/bright, candid dark eyes looking [^,.]*/gi, 'soft, serene expression')
      .replace(/bright natural eyes/gi, 'serene expression')
      .replace(/bright eyes,/gi, 'relaxed expression,')
      .replace(/crinkled eyes/gi, 'warm natural smile')
      .replace(/attentive, appreciative gaze focused on[^,.]+/gi, 'calm, contented expression')
      .replace(/\b(playful smirk and )?confident eyes\b/gi, (_, prefix) => (prefix || '') + 'serene composure')
      .replace(/\bfierce direct gaze\b/gi, 'calm self-assured poise')
      .replace(/\bpiercing (?:editorial )?stare\b/gi, 'focused, serene posture')
      .replace(/\bexpressive (?:direct )?eyes?\b/gi, 'expressive lower lips and serene poise')
      .replace(/\bconfident direct eyes\b/gi, 'serene, centered composure')
      .replace(/\bsteady (?:and )?direct gaze\b/gi, 'steady composure')
      .replace(/\bsteady gaze\b/gi, 'serene poise')
      .replace(/\bdirect eyes\b/gi, 'serene composure')
      .replace(/\bfocused eyes\b/gi, 'focused composure')
      .replace(/\brelaxed eyes\b/gi, 'relaxed composure')
      .replace(/\bquiet satisfaction, relaxed eyes, and a subtle self-assured smile\b/gi, 'quiet satisfaction and a subtle self-assured smile')
      .replace(/\beye\s+crinkles\b/gi, 'serene poise')
      .replace(/\bside-eye\b/gi, 'poised composure')
      .replace(/\b(?:heavy-lidded|wide-eyed|misty-eyed)\b/gi, 'serene')
      .replace(/\b(?:eyelids?|wink(?:ing)?)\b/gi, 'serene poise')
      .replace(/\b(?:peeking|glancing|gazing|eyeing)(?:\s+(?:gently|softly|calmly|quietly|warmly|shyly|lightly|steadily|slowly))?\b/gi, 'angled calmly')
      .replace(/\b(?:(?:both|her|his)\s+)?eyes?\s+(?:closed|shut|open|cast\s+down|lowered|downcast|averted|fixed\s+away)\b/gi, 'serene hidden stillness')
      .replace(/\b(?:closed|shut)\s+eyes?\b/gi, 'serene hidden stillness')
      .replace(/\b(?:thick|thin|bushy|arched|defined|sculpted|feathered|groomed|full|sparse|dark)\s+(?:eyebrows?|brows?)\b/gi, 'veiled upper brow area')
      .replace(/\b(?:eyebrow|brow)\s+ring\b/gi, 'subtle upper-face adornment')
      .replace(/\b(?:cat\s+eye\s+liner|cat-eye\s+liner|cat\s+eye|cat-eye)\b/gi, 'soft neutral accent')
      .replace(/\b(?:both\s+)?(?:dark|brown|black|blue|green|hazel|amber|grey|gray|doe|almond|bright|soft|warm|narrowed|wide|open|focused|relaxed|expressive|heavy|tired|deep|piercing)\s+(?:one\s+)?eyes?(?:\s+corners?)?\b(?!-|\s+(?:level|view|lens|contact|makeup)\b)(?!shadow|liner|brow)/gi, 'serene composure')
      .replace(/\bboth\s+eyes\b/gi, 'serene composure')
      .replace(/(?<!-)\b(?:one\s+)?eyes?(?:\s+corners?)?\b(?!-|\s+(?:level|view|lens|contact|makeup)\b)(?!shadow|liner|brow)/gi, 'serene composure')
      .replace(/(?<!-)(?<!veiled upper )\b(?:eyebrows?|brows?)\b(?!-)/gi, 'veiled upper brow area')
      .replace(/\bgaze\b/gi, 'poise');
    if(veilTier === '95_100' || obfuscMode === 'turned_away' || obfuscMode === 'chiaroscuro_shadow'){
      out = out
        .replace(/\bwhile\s+(?:smiling|laughing|grinning|smirking)(?:\s+(?:brightly|warmly|softly|gently|lightly|quietly|widely|shyly))?\b/gi, 'in veiled stillness')
        .replace(/\b(?:(?:neutral\s+closed|open|soft|parted|subtle|gentle|full|warm)\s+)*(?:lips|mouth|toothy\s+laugh|laughing|laugh|giggle|smiling|smile|smirk|grin)(?:\s+(?:brightly|warmly|softly|gently|lightly|quietly|widely|shyly))?\b/gi, 'veiled stillness')
        .replace(/veiled stillness(?:\s*(?:,|with|and)\s*veiled stillness)+/gi, 'veiled stillness');
    }
  } else if(partialVeil){
    out = out
      .replace(/\b([Bb])oth eyes\b/gi, (_, b) => (b === 'B' ? 'Her' : 'her') + ' single uncovered eye')
      .replace(/\bsymmetrical\b/gi, 'asymmetric veiled')
      .replace(/hair tucked behind ears/gi, 'thick front hair pulled forward over one eye')
      .replace(/eye contact/gi, 'one-eyed gaze from behind the asymmetric hair curtain');
  }
  return out.replace(/ {2,}/g, ' ').trim();
}

function cleanClause(str){
  if(!str) return '';
  return String(str)
    .replace(/^(?:in-progress haircut action|haircut progress|salon moment|active moment)\s*:\s*/i, '')
    .replace(/\s+/g, ' ')
    .replace(/\.+$/, '')
    .trim();
}

function capFirst(str){
  if(!str) return '';
  const s = String(str).trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function stripBuzzwords(str){
  if(!str) return '';
  return String(str)
    .replace(/\bhighly photorealistic,\s*detailed 4K-style image quality\b/gi, 'natural 35mm optical photograph with unclipped dynamic range and organic shadow grain')
    .replace(/\bdetailed 4K-style image quality\b/gi, 'natural optical sensor fidelity and gentle highlight roll-off')
    .replace(/\b4K-style\b/gi, 'high-resolution optical')
    .replace(/\bVector-grade single-needle ink crispness\b/gi, 'Subdermal single-needle micro-stippling with authentic skin pore integration')
    .replace(/\bvector-grade\b/gi, 'subdermal micro-precise')
    .replace(/Shop interior design:\s*harmonized with the selected establishment architectural style[.,;]?\s*/gi, '')
    .replace(/harmonized with the selected establishment architectural style[.,;]?\s*/gi, '');
}

function dedupeNegatives(arr){
  const seen = new Set();
  const out = [];
  (arr || []).forEach(item => {
    const raw = String(item || '').trim();
    if (!raw) return;
    // Split on commas outside parentheses and strip leading conjunction fragments before deduplicating
    const parts = raw.split(/,(?![^()]*\))/);
    parts.forEach(p => {
      const cleaned = p.trim()
        .replace(/^•\s*/, '')
        .replace(/^(?:or|and)\s+/i, '')
        .trim();
      const key = cleaned.toLowerCase();
      if (cleaned && !seen.has(key)) {
        seen.add(key);
        out.push(cleaned);
      }
    });
  });
  return out;
}

function estimateTokens(text){
  if(!text) return 0;
  const trimmed = String(text).trim();
  if(!trimmed) return 0;
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const chars = trimmed.length;
  // Blended estimate: ~1.3 tokens per word or ~3.8 chars per token
  return Math.max(1, Math.round((words * 1.25 + chars / 4.0) / 2));
}

function extractPositivePrompt(fullText){
  if(!fullText) return '';
  return String(fullText)
    .replace(/\n*^[ \t]*(?:AVOID \/ NEGATIVE GUIDANCE:?|Avoid:)[ \t]*[\s\S]*?(?=\n^[ \t]*(?:OUTPUT INSTRUCTIONS|OUTPUT|COLOR HARMONY|FINAL FACE-NOVELTY CHECK:)\b|\n*(?:REFERENCE-IMAGE EDIT|Shot \d+|------------------------------------------------)|(?![\s\S]))/gim, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractNegativePrompt(fullText){
  if(!fullText) return '';
  const re = /^[ \t]*(?:AVOID \/ NEGATIVE GUIDANCE:?|Avoid:)[ \t]*[\s\S]*?(?=\n^[ \t]*(?:OUTPUT INSTRUCTIONS|OUTPUT|COLOR HARMONY|FINAL FACE-NOVELTY CHECK:)\b|\n*(?:REFERENCE-IMAGE EDIT|Shot \d+|------------------------------------------------)|(?![\s\S]))/gim;
  const matches = String(fullText).match(re);
  return matches ? matches.map(m => m.trim()).filter(Boolean).join('\n\n') : '';
}

function buildObfuscClause(mode, hairArch, context = {}){
  const m = mode || 'none';
  if(m === 'none' || m === 'hair_veil') return '';
  const hasPartner = Boolean(context.hasPartner || context.hasMalePresence || context.isRomance);
  switch(m){
    case 'turned_away':
      return hasPartner
        ? 'FACE CONCEALMENT — TURNED-AWAY PROFILE: natural photographic profile privacy—she rests her cheek sideways against his shoulder blade or turns her head away toward the background; her facial features remain completely hidden by natural camera angle and body posture; only her haircut silhouette, ear contour, and shoulder line are visible; ZERO frontal facial identification.'
        : 'FACE CONCEALMENT — TURNED-AWAY PROFILE: natural photographic profile privacy—she turns her head sideways looking away toward the setting/background; her facial features remain completely hidden by natural camera angle and body posture; only her haircut silhouette, ear contour, and shoulder line are visible; zero other people in frame; ZERO frontal facial identification.';
    case 'over_shoulder_pov':
      return hasPartner
        ? 'FACE CONCEALMENT — OVER-THE-SHOULDER OCCLUSION: cinematic over-the-shoulder framing—the male partner\'s broad shoulder and upper torso occupy the close foreground, naturally occluding her eye-line, forehead, and nose bridge; she looks past his shoulder with only her lower jawline and hair visible; ZERO clear frontal facial exposure.'
        : 'FACE CONCEALMENT — OVER-THE-SHOULDER OCCLUSION: cinematic over-the-shoulder framing—a blurred, anonymous foreground shoulder silhouette or architectural pillar occupies the close foreground, naturally occluding her eye-line, forehead, and nose bridge; she is framed looking past the foreground element with only her lower jawline and hair visible (solo female subject); ZERO clear frontal facial exposure.';
    case 'hands_shield':
      return 'FACE CONCEALMENT — HAND & FINGER SHIELD: candid organic hand shielding gesture—she lifts one or both hands naturally toward her face with fingers softly splayed or palm turned inward to shield the eye-line, forehead, and bridge of nose; the gesture reads as an instinctive, unforced candid moment (shading eyes from warm sun or laughing shyly into her hands) rather than theatrical staging; tactile skin texture, delicate knuckle creases, and soft organic hand shadows cast across the concealed facial zone; ZERO bare wide-open eyes visible beneath the hand.';
    case 'prop_shield':
      return 'FACE CONCEALMENT — PROP & OBJECT OCCLUSION: purposeful editorial prop shielding—she holds a realistic storytelling prop directly in front of her facial identity zone: a vintage chrome 35mm rangefinder camera raised to one eye, a takeaway paper coffee cup tilted near the cheek, a dense rustic peony bouquet held high, an open folding silk fan, or oversized dark acetate sunglasses tilted forward; the prop is sharply rendered with crisp tactile material detail while the facial features behind it remain cleanly obscured and out of view.';
    case 'shutter_motion_blur':
      return 'FACE CONCEALMENT — SHUTTER MOTION BLUR: photographic shutter-drag facial blur—captured at an authentic 1/15s slow shutter speed as her head turns briskly mid-motion; her face dissolves into a directional, luminous lateral motion streak and soft kinetic camera-drag blur while her stationary torso, shoulders, and surrounding setting retain sharp focus; a genuine optical shutter-drag artifact with authentic photographic blur streaks, completely dissolving sharp facial identification without plastic artificial smudging.';
    case 'optical_gaussian_blur':
      return 'FACE CONCEALMENT — EDITORIAL GAUSSIAN DEPTH BLUR: soft optical frosted-glass Gaussian depth blur—a gentle, high-fashion circular privacy Gaussian blur disc smoothly envelops her central facial identity zone (eyes, nose bridge, and cheeks) as if diffused through a physical frosted optical filter or extreme focal falloff; her haircut silhouette, ear contours, neck, and outfit remain tack-sharp and crystalline in the foreground, creating a striking avant-garde contrast between razor-sharp hair textures and the silky blurred facial zone.';
    case 'minimalist_censor_bar':
      return 'FACE CONCEALMENT — EDITORIAL PRIVACY BAR: high-fashion editorial censor block—a crisp, matte-black horizontal privacy rectangle or high-resolution geometric pixel mosaic bar is precisely positioned across the eye-line and eyebrow plane; the graphic bar features razor-clean horizontal edges with zero feathering or spill into surrounding skin; her cheeks, nose tip, lips, jawline, and haircut remain photographically sharp and lifelike beneath and around the designer privacy element.';
    case 'chiaroscuro_shadow':
      return 'FACE CONCEALMENT — CHIAROSCURO SILHOUETTE: deep chiaroscuro facial shadow—extreme directional backlight and rim illumination leave the entire facial plane in deep, impenetrable photographic underexposure and velvet shadow; ZERO visible eyeballs, ZERO pupils, ZERO nose highlights, ZERO facial recognition; only the luminous golden rim light along her hair perimeter and shoulder contour defines her form against atmospheric darkness, preserving total facial anonymity through dramatic lighting contrast.';
    default:
      return '';
  }
}

function getObfuscNegatives(mode){
  const m = mode || 'none';
  if(m === 'none' || m === 'hair_veil') return [];
  const base = ['unobscured recognizable face', 'clear frontal facial portrait', 'identifiable face without privacy concealment'];
  switch(m){
    case 'turned_away':
      return [...base, 'direct frontal face looking at camera', 'full face portrait', 'unobscured frontal eyes'];
    case 'over_shoulder_pov':
      return [...base, 'wide open frontal face view', 'unoccluded face', 'camera facing her directly'];
    case 'hands_shield':
      return [...base, 'hands down by sides', 'unshielded open face', 'both eyes clearly looking at camera'];
    case 'prop_shield':
      return [...base, 'prop held down', 'unobstructed open face', 'clear face without prop'];
    case 'shutter_motion_blur':
      return [...base, 'pin-sharp frozen face', 'motionless static head', 'sharp eye pupils'];
    case 'optical_gaussian_blur':
      return [...base, 'sharp facial skin pores in blur zone', 'clear sharp eyes', 'unblurred open face'];
    case 'minimalist_censor_bar':
      return [...base, 'uncovered eyes', 'missing privacy bar', 'clear eyes visible'];
    case 'chiaroscuro_shadow':
      return [...base, 'front flash on face', 'brightly illuminated face', 'clear facial features in shadow'];
    default:
      return base;
  }
}

function sanitizeForAiFace(text){
  if(!text) return text;
  return String(text)
    .replace(/\b(while|as)\s+(she|he)\s+smiles?(?:\s+(?:warmly|brightly|softly|gently|lightly|quietly|shyly|widely|up))?\b/gi, (_, conj, p) => `${conj} ${p} maintains calm composed poise with neutral closed lips`)
    .replace(/\b(?:spontaneous\s+)?(?:candid\s+)?(?:genuine\s+)?(?:(?:open,?\s+relaxed|warm,?\s+genuine|soft|gentle|slight|subtle|self-assured)\s+)*(?:smiles?(?:\s+(?:with|showing)\s+(?:naturally\s+rendered\s+|visible\s+|white\s+)?teeth)?|half-laugh|half-smile|half-smirk|playful\s+lip-bite|lip-bite|parted\s+lips|smiling|smirk|grin|laughter|laughing|laugh|giggle|gasp|beaming\s+happiness|beaming|wink)\b/gi, 'calm composed poise with neutral closed lips')
    .replace(/(?<!comb\s)(?<!comb-)(?<!blade\s)(?<!clipper\s)(?<!trimmer\s)(?<!guard\s)(?<!brush\s)(?<!contoured\s)(?<!fine\s)(?<!wide\s)\b(?:with\s+|showing\s+|flashing\s+)?(?:naturally\s+rendered|visible|white|bared|grinned)\s+teeth\b/gi, '')
    .replace(/(?:calm composed poise with neutral closed lips)(?:\s*(?:,|with|and)\s*(?:calm composed poise with neutral closed lips|neutral closed lips))+/gi, 'calm composed poise with neutral closed lips')
    .replace(/\s+([,.;])/g, '$1')
    .replace(/ {2,}/g, ' ')
    .trim();
}

function neutralizeHeritageForAiFace(text){
  if(!text) return text;
  return String(text)
    .replace(/\b(an)\s+(?:(?:authentic|natural|warm|golden)\s+)*(?:South Asian|Indian)\s+(?:(?:female|male|young|adult)\s+)*(woman|women|female|girl|model|barber|artist|stylist|subject|person)\b/gi, (m, art) => m.replace(/\b(an)\s+(?:(?:authentic|natural|warm|golden)\s+)*(?:South Asian|Indian)\s+/i, (_, a) => `${a.charAt(0) === 'A' ? 'A' : 'a'} `))
    .replace(/\b(?:authentic\s+|natural\s+|warm\s+|golden\s+)*(?:South Asian|Indian)\s+(?:heritage|skin\s+undertones?|skin\s+tones?|dermal\s+undertones?|hair\s+texture|hair\s+color|complexion|features?|(?:(?:female|male|young|adult)\s+)*(?:woman|women|female|girl|model|barber|artist|stylist|face|facial\s+features?|subject|person))\b/gi, (m) => {
      if (/\b(?:woman|women|female|girl|model|barber|artist|stylist|subject|person)\b/i.test(m)) return m.replace(/\b(?:South Asian|Indian)\s+/i, '');
      return 'natural photorealistic features';
    })
    .replace(/natural photorealistic features(?:\s*(?:,|and)\s*natural photorealistic features)+/gi, 'natural photorealistic features')
    .replace(/ {2,}/g, ' ')
    .trim();
}

/* ==========================================================================
   SMART CONTEXT-AWARE "HIDE FACE OF MODEL" ENGINE
   Analyzes prompt context (studio, dual-role, mirror, partner, lighting,
   action, hair architecture, multi-panel, video, inpaint) and conceals the
   female model's face in the most natural, photographically believable way.
   ========================================================================== */
const HIDE_FACE_STRATEGIES = {
  auto: {
    id: 'auto',
    label: 'Auto (Smart — matches scene & varies per panel)',
    shortLabel: 'Smart Auto'
  },
  back_view_turned_away: {
    id: 'back_view_turned_away',
    label: 'Back / Turned-Away View',
    shortLabel: 'Turned Away',
    negatives: [
      'head turned back toward camera',
      'face visible over shoulder',
      'direct frontal face view',
      'recognizable facial profile'
    ]
  },
  mirror_safe_turn: {
    id: 'mirror_safe_turn',
    label: 'Mirror-Safe Angle (Hides Direct + Reflection)',
    shortLabel: 'Mirror-Safe',
    negatives: [
      'face visible in mirror reflection',
      'clear eyes in mirror glass',
      'direct eye contact through mirror',
      'identifiable reflection face'
    ]
  },
  over_shoulder_focus: {
    id: 'over_shoulder_focus',
    label: 'Over-the-Shoulder / Foreground Occlusion',
    shortLabel: 'Over-Shoulder',
    negatives: [
      'unoccluded frontal face view',
      'camera facing straight into face',
      'clear eyes peeking past foreground'
    ]
  },
  looking_down_craft: {
    id: 'looking_down_craft',
    label: 'Looking Down / Absorbed in Craft',
    shortLabel: 'Looking Down',
    negatives: [
      'chin lifted facing camera',
      'upward gaze toward lens',
      'visible eyes under brows'
    ]
  },
  partner_occlusion: {
    id: 'partner_occlusion',
    label: 'Partner / Shoulder Occlusion',
    shortLabel: 'Partner-Shielded',
    negatives: [
      'female model face turned toward camera',
      'both faces fully visible simultaneously',
      'clear frontal portrait of female model'
    ]
  },
  natural_prop_hand_shield: {
    id: 'natural_prop_hand_shield',
    label: 'Natural Prop / Hand Shield',
    shortLabel: 'Prop / Hand Shield',
    negatives: [
      'unshielded open face',
      'prop held away from face',
      'hands down exposing eyes'
    ]
  },
  hair_drape_side_profile: {
    id: 'hair_drape_side_profile',
    label: 'Hair Drape / Concealed Side Profile',
    shortLabel: 'Hair Drape',
    negatives: [
      'hair tucked behind ears exposing full face',
      'eyes visible through thin wispy bangs',
      'sadako unkempt horror hair'
    ]
  },
  backlit_shadow_silhouette: {
    id: 'backlit_shadow_silhouette',
    label: 'Backlit Shadow Silhouette',
    shortLabel: 'Shadow Silhouette',
    negatives: [
      'front flash illuminating face',
      'brightly lit facial features',
      'clear eyes or nose highlights in shadow'
    ]
  },
  neck_down_framing: {
    id: 'neck_down_framing',
    label: 'Neck-Down / Hero Detail Crop',
    shortLabel: 'Neck-Down Crop',
    negatives: [
      'full head portrait with clear face',
      'zoomed-out framing revealing eyes and face',
      'identifiable facial features at top of frame'
    ]
  },
  motion_turn_blur: {
    id: 'motion_turn_blur',
    label: 'Candid Head-Turn Motion Blur',
    shortLabel: 'Motion Blur',
    negatives: [
      'pin-sharp frozen face',
      'motionless head facing camera',
      'sharp recognizable eye pupils'
    ]
  }
};

function getHideFaceStrategyOptions(){
  return Object.values(HIDE_FACE_STRATEGIES).map(s => ({ id: s.id, label: s.label, shortLabel: s.shortLabel }));
}

function analyzeHideFaceContext(text, opts = {}){
  const t = String(text || '');
  const studioId = String(opts.studioId || '').toLowerCase();
  const hasMirror = /\b(?:mirror|vanity\s+glass|reflection\s+in\s+the\s+glass|mirror\s+reflection|station\s+glass|full-length\s+mirror|handheld\s+mirror)\b/i.test(t);
  const isDualRole = opts.isDualRole === true
    || (opts.isDualRole !== false && /\b(?:adult\s+)?female\s+model\s+(?:is\s+the\s+(?:skilled\s+)?(?:barber|artist|makeup\s+artist|mua|facialist)|acts?\s+as\s+the\s+(?:skilled\s+)?(?:barber|artist|makeup\s+artist|mua|facialist)|acting\s+as\s+the\s+(?:skilled\s+)?(?:barber|artist|makeup\s+artist|mua|facialist))\b/i.test(t));
  const hasPartner = Boolean(opts.hasPartner) || isDualRole || studioId === 'romance'
    || /\b(?:male\s+barber|male\s+stylist|male\s+tattoo\s+artist|male\s+makeup\s+artist|male\s+client|male\s+partner|couple|two-person|2-person|partner'?s?\s+shoulder|his\s+shoulder|his\s+chest|his\s+back|pillion|embracing|whisper(?:ing)?\s+near\s+her|holding\s+hands|foreheads?\s+(?:nearly\s+)?touching|therapist|practitioner|holistic\s+aesthetician)\b/i.test(t);
  const isMoodyOrBacklit = /\b(?:candle(?:light|lit)?|twilight|blue[- ]hour|dusk|chiaroscuro|after[- ]hours|midnight|low[- ]key|dark\s+studio|deep\s+shadow|neon[- ]lit|shadow\s+silhouette|full\s+silhouette|strong\s+backlight|extreme\s+directional\s+backlight|dramatic\s+backlight)\b/i.test(t);
  const isMotion = /\b(?:mid[- ]stride|walking|stride|hair[- ]toss|spinning|chair\s+spin|running|jogging|sprint(?:ing)?|jumping|mid[- ]motion|briskly|dynamic\s+motion|wind[- ]swept|breeze)\b/i.test(t);
  const isDetailOrBodyFocus = /\b(?:neck[- ]down|below\s+(?:the\s+)?chin|cropped\s+(?:below|beneath)\s+chin|spine\s+(?:tattoo|centerline)|vertebrae|bare\s+spine|backless\s+spine|vertical\s+ink\s+architecture|full\s+spine\/scapula|upper[- ]back\s+(?:tattoo|ink)|nape\s+(?:tattoo|ink)|ribcage\s+(?:tattoo|ink)|thigh\s+(?:tattoo|ink)|wrist\s+(?:tattoo|ink)|ankle\s+(?:tattoo|ink)|macro\s+(?:detail|ink|tattoo|linework)|100mm\s+macro\s+(?:focus\s+on\s+)?(?:single-needle|ink|linework|tattoo|skin)|detail\s+focus\s+on\s+(?:hands|ink|tattoo|back|spine))\b/i.test(t);
  const isSpaOrTowel = /\b(?:steam\s+(?:mist|cloud|room|sanctuary|bath)|spa\s+steam|hot\s+towel|herbal\s+towel|warm\s+towel|towel\s+wrap|sheet[- ]?mask|gua\s+sha|shampoo\s+basin|washbasin|backwash|eye\s+patch(?:es)?|facial\s+(?:mask|treatment|steam|massage|bed|suite|compress)|holistic\s+facialist)\b/i.test(t);
  const isBeach = studioId === 'beach_resort' || /\b(?:beach|ocean|poolside|infinity\s+pool|cabana|sunhat|straw\s+hat|pareo|lounger|umbrella|horizon)\b/i.test(t);
  const isGym = studioId === 'gym' || /\b(?:squat|deadlift|barbell|dumbbell|kettlebell|pilates|reformer|yoga|treadmill|weight\s+rack|bench\s+press|gym\s+mat)\b/i.test(t);
  const isCraft = /\b(?:shears|scissors|clipper|trimmer|straight\s+razor|razor|comb|blowout|round\s+brush|rotary\s+pen|tattoo(?:ing)?|stencil|needle|lip\s+brush|eyeliner|coffee|espresso|mug|tea|book|camera|bouquet|flower|fan|phone)\b/i.test(t);
  const isVideo = studioId === 'video' || opts.mode === 'reel' || /\b(?:0(?:\.0)?\s*[–-]\s*\d+s|\b\d+fps\b|continuous\s+shot|camera\s+move|video\s+reel|i2v|image-to-video|motion\s+timeline)\b/i.test(t);
  const isInpaint = studioId === 'image_doctor';
  const isMultiPanel = /\b(?:panel\s+1|2×2|2x2|2×3|2x3|1×3|1x3|triptych|contact\s+sheet|multi-panel|multi-frame|storyboard\s+shot|===\s*shot\s+1)\b/i.test(t);
  const hairObj = opts.hairObj || null;
  const hairArch = detectHairArchitecture(hairObj, opts.hairText || t);
  const subjectRef = (hasPartner || isDualRole) ? 'the adult female model' : 'the model';
  const propHint = isSpaOrTowel
    ? 'a steaming folded cotton spa towel, herbal compress, or billowing spa steam mist'
    : isBeach
      ? 'a wide-brimmed woven sunhat tilted low, oversized dark sunglasses, beach umbrella shade, or raised sun-shielding hand'
      : isGym
        ? 'a low baseball cap brim, draped gym towel, water bottle, or natural raised arm mid-stretch'
        : studioId === 'salon'
          ? 'a handheld mirror edge angled down, draped styling towel, or lifted hair section during styling'
          : studioId === 'tattoo'
            ? 'her raised forearm, a flash sketchbook, or her own hand resting naturally across her temple'
            : studioId === 'makeup_spa'
              ? 'a steam cloud, wide compact/vanity brush, or silk towel wrap'
            : /\b(?:coffee|espresso|mug|tea|chai)\b/i.test(t)
              ? 'her raised ceramic coffee/tea mug'
              : /\b(?:book|magazine|journal|sketchbook)\b/i.test(t)
                ? 'an open book or magazine held casually up'
                : /\b(?:camera|rangefinder)\b/i.test(t)
                  ? 'a vintage camera'
                  : /\b(?:bouquet|flower|peon)/i.test(t)
                    ? 'a lush bouquet held naturally high'
                    : /\b(?:sunglasses|glasses)\b/i.test(t)
                      ? 'oversized dark sunglasses angled downward'
                      : 'her own raised hand shading eyes or resting naturally across her temple';

  return {
    studioId,
    hasMirror,
    isDualRole,
    hasPartner,
    isMoodyOrBacklit,
    isMotion,
    isDetailOrBodyFocus,
    isSpaOrTowel,
    isBeach,
    isGym,
    isCraft,
    isVideo,
    isInpaint,
    isMultiPanel,
    hairArch,
    subjectRef,
    propHint,
    manualObfuscMode: String(opts.manualObfuscMode || 'none')
  };
}

function getHideFaceStrategyCandidates(ctx){
  const list = [];
  const push = (id, reason) => {
    if (!list.some(x => x.id === id)) list.push({ id, reason });
  };

  if (ctx.hasMirror) {
    push('mirror_safe_turn', 'mirror detected — hides both direct view and mirror reflection');
  }
  if (ctx.isDualRole) {
    push('over_shoulder_focus', 'dual-role scene — frames behind female model toward client');
    push('looking_down_craft', 'dual-role craft — model angled downward focused on her work');
  } else if (ctx.hasPartner) {
    push('partner_occlusion', '2-person/couple scene — partner shoulder or turn shields her face');
    push('back_view_turned_away', '2-person scene — female model turned naturally away');
  }
  if (ctx.isDetailOrBodyFocus) {
    push('neck_down_framing', 'detail/body focus — crops cleanly below chin/jawline');
  }
  if (ctx.isMoodyOrBacklit) {
    push('backlit_shadow_silhouette', 'moody/backlit lighting — places face naturally in shadow silhouette');
  }
  if (ctx.isSpaOrTowel) {
    push('natural_prop_hand_shield', 'spa towel or steam mist naturally shields her face');
  }
  if (ctx.isBeach) {
    push('back_view_turned_away', 'beach/resort horizon — natural rear view facing the ocean/pool');
    push('natural_prop_hand_shield', 'sunhat, sunglasses, or umbrella shade shields her face');
  }
  if (ctx.isGym) {
    push('looking_down_craft', 'active workout — head angled down focused on form/equipment');
    push('natural_prop_hand_shield', 'gym cap, towel, or raised arm naturally shields her face');
    push('back_view_turned_away', 'rear workout angle keeping form visible and face hidden');
  }
  if (ctx.isMotion) {
    push('motion_turn_blur', 'dynamic movement — authentic shutter-drag head-turn blur');
  }
  if (ctx.isCraft) {
    push('looking_down_craft', 'active task/hands — head tilted down focused on activity');
  }
  if (ctx.hairArch !== 'buzz_fade' && !ctx.isBeach && !ctx.isGym) {
    push('hair_drape_side_profile', 'hair silhouette drapes over camera-facing side');
  }
  push('back_view_turned_away', 'natural rear/turned-away angle facing away from camera');
  push('over_shoulder_focus', 'foreground framing naturally occludes facial features');
  if (ctx.hairArch !== 'buzz_fade') {
    push('hair_drape_side_profile', 'hair silhouette drapes over camera-facing side');
  }
  push('natural_prop_hand_shield', 'candid hand or scene prop shielding the face');
  return list;
}

function buildHideFaceStrategyClause(strategyId, ctx, compact = false){
  const subj = ctx.subjectRef || 'the model';
  const S = subj.charAt(0).toUpperCase() + subj.slice(1);
  const partnerNote = ctx.isDualRole
    ? ` DUAL-ROLE RULE: Keep ONLY ${subj}'s face hidden — the male client's framing stays natural.`
    : (ctx.hasPartner ? ` Hide ${subj}'s face completely while keeping the partner/second person natural.` : '');
  const hairSafe = ctx.hairArch === 'tied_slick'
    ? 'Keep the ponytail, bun, braid, or updo neatly secured — rely on head angle and framing rather than loosening hair.'
    : ctx.hairArch === 'buzz_fade'
      ? 'Respect the ultra-short buzz/fade geometry — rely on camera angle and shadow rather than inventing long hair.'
      : ctx.hairArch === 'pixie_crop'
        ? 'Keep the cropped pixie silhouette true to cut — use head turn and angle rather than growing long strands.'
        : ctx.hairArch === 'chin_bob'
          ? 'Keep the chin-length bob hem crisp and true to cut.'
          : 'Keep the chosen haircut silhouette true to cut.';

  const fullMap = {
    back_view_turned_away: `${S} faces naturally away from the camera in a rear or sharp rear three-quarter view looking out toward the background/horizon — only the back of the head, haircut silhouette, ear edge, nape, and shoulder line are visible; zero frontal facial features, zero eyes, zero identifiable profile.`,
    mirror_safe_turn: `MIRROR-SAFE CONCEALMENT: Frame from behind or obliquely beside ${subj} with her head turned away or dipped sharply downward AND angle the mirror sightline past her head so NEITHER the direct camera view NOR the mirror reflection displays her eyes, nose, lips, or recognizable face — the mirror shows only the back/side silhouette of her hair, nape, shoulders, or setting.`,
    over_shoulder_focus: `Frame cinematically over/past a close foreground shoulder, architectural edge, tool, or subject silhouette so the foreground naturally blocks ${subj}'s facial zone while keeping her haircut, posture, outfit, and key action razor-sharp; zero clear facial exposure.`,
    looking_down_craft: `${S} keeps her head bowed sharply downward toward her hands, work, prop, or lower foreground so her face tilts completely away from the lens — eyes, brows, nose bridge, and mouth remain hidden by natural downward head geometry and hairline perimeter.`,
    partner_occlusion: `${S} presses her cheek/face sideways into the partner's shoulder, chest, or back, OR sits tucked cleanly behind the partner's near foreground shoulder/head so her facial features stay 100% shielded from the camera lens by natural intimate framing.`,
    natural_prop_hand_shield: `Candid natural concealment using ${ctx.propHint} positioned naturally in front of ${subj}'s face — reading as an effortless, unforced real-life moment rather than staged censorship; zero recognizable eyes or facial features visible behind it.`,
    hair_drape_side_profile: `${S} turns into a steep away-angled profile with the camera-facing side of her face fully shielded by her natural haircut drape/fall; zero visible eyeballs, nose bridge, or identifiable facial profile. ${hairSafe}`,
    backlit_shadow_silhouette: `Use strong natural directional backlight / golden rim illumination so ${subj}'s entire facial plane drops into deep, clean velvet silhouette shadow — zero visible eyes, pupils, or nose highlights; glowing rim light traces only her hair perimeter and shoulder line.`,
    neck_down_framing: `Tasteful neck-down / jawline-below framing cropped cleanly beneath the chin to spotlight the outfit, haircut back/ends, tattoo placement, pose, or hands — ${subj}'s face sits naturally out of frame at the top edge with zero facial features visible.`,
    motion_turn_blur: ctx.isVideo
      ? `Continuous fluid directional head-turn motion blur as ${subj} turns her head smoothly away in motion, keeping facial features softly dissolved throughout the movement while her torso, outfit, and surroundings stay sharp.`
      : `Authentic slow-shutter candid capture (~1/15s) as ${subj} turns her head briskly away mid-motion, dissolving facial identity into natural lateral motion blur while her stationary torso, outfit, and surroundings stay sharp.`
  };

  const compactMap = {
    back_view_turned_away: `(${subj} turned away from camera — back of head/silhouette only, face hidden)`,
    mirror_safe_turn: `(mirror-safe angle: ${subj}'s face hidden both directly and in mirror reflection)`,
    over_shoulder_focus: `(over-the-shoulder/foreground framing blocks ${subj}'s face)`,
    looking_down_craft: `(${subj}'s head tilted sharply down at her hands/action, face hidden)`,
    partner_occlusion: `(${subj}'s face tucked against/behind partner's shoulder, zero face visible)`,
    natural_prop_hand_shield: `(${ctx.propHint} naturally conceals ${subj}'s face)`,
    hair_drape_side_profile: `(steep away-angled profile with hair draping across ${subj}'s face)`,
    backlit_shadow_silhouette: `(${subj}'s face in deep backlit shadow silhouette, rim-lit edges only)`,
    neck_down_framing: `(tasteful neck-down/below-chin crop — ${subj}'s face out of frame)`,
    motion_turn_blur: `(candid head-turn motion blur dissolving ${subj}'s face)`
  };

  if (compact) return compactMap[strategyId] || compactMap.back_view_turned_away;
  const base = fullMap[strategyId] || fullMap.back_view_turned_away;
  const temporal = ctx.isVideo
    ? ' TEMPORAL CONCEALMENT LOCK: Maintain this complete facial concealment continuously from 0.0s through the final frame — she MUST NOT rotate her head toward the camera at any point in the clip.'
    : '';
  const inpaint = ctx.isInpaint
    ? ' SURGICAL EDIT RULE: Apply this head-angle, framing, or occlusion adjustment cleanly as the primary edit while preserving lighting, hair texture, body proportions, and garment continuity.'
    : '';
  return `${base}${partnerNote}${temporal}${inpaint}`;
}

function selectHideFaceStrategy(text, opts = {}){
  const ctx = analyzeHideFaceContext(text, opts);
  const override = opts.strategyOverride || 'auto';
  if (override && override !== 'auto' && HIDE_FACE_STRATEGIES[override]) {
    const def = HIDE_FACE_STRATEGIES[override];
    return {
      id: def.id,
      label: def.label,
      shortLabel: def.shortLabel,
      shortReason: 'manual selection',
      clause: buildHideFaceStrategyClause(def.id, ctx, false),
      negatives: def.negatives || [],
      ctx
    };
  }
  const candidates = getHideFaceStrategyCandidates(ctx);
  const avoid = new Set(Array.isArray(opts.avoidIds) ? opts.avoidIds : []);
  const pick = candidates.find(c => !avoid.has(c.id)) || candidates[0];
  const def = HIDE_FACE_STRATEGIES[pick.id] || HIDE_FACE_STRATEGIES.back_view_turned_away;
  return {
    id: def.id,
    label: def.label,
    shortLabel: def.shortLabel,
    shortReason: pick.reason,
    clause: buildHideFaceStrategyClause(def.id, ctx, false),
    negatives: def.negatives || [],
    ctx
  };
}

function sanitizeLineForHideFace(line, ctx){
  if (!line || !line.trim()) return line;
  // Preserve structural headings & manual privacy / obfuscation specs verbatim
  if (/^[ \t]*(?:HIDE FACE OF MODEL|AVOID \/ NEGATIVE GUIDANCE|Avoid:|OUTPUT INSTRUCTIONS|OUTPUT|-{6,}|FACE CONCEALMENT\s*—)/i.test(line)) {
    return line;
  }
  // Clean uppercase storyboard shot headers containing SMILE/SMIRK/EYES/GAZE
  if (/^[ \t]*(?:===\s*SHOT\s+\d+|REFERENCE-IMAGE EDIT\s*—\s*STORYBOARD SHOT\s+\d+)/i.test(line)) {
    return line
      .replace(/\bCLOSED-LIP\s+(?:SMILE|SMIRK)\b/gi, 'CALM HIDDEN STILLNESS')
      .replace(/\b(?:SMIL(?:E|ING)|SMIRK(?:ING)?|GRIN(?:NING)?|LAUGH(?:ING)?|EYE\s+CONTACT|DIRECT\s+GAZE|GLANCE)\b/gi, 'HIDDEN POISE')
      .replace(/ {2,}/g, ' ');
  }
  let out = String(line);

  // Clean Romance Reel / Shot headings mentioning Glance (do NOT early-return so closeup cues still get rewritten!)
  if (/^[ \t]*(?:[•\-*]\s*)?SHOT\s+\d+\s*[—-]/i.test(out)) {
    out = out.replace(/\bGlance\b/gi, 'Concealed Angle');
  }
  // Annotate Image Doctor surgical target header
  if (/^[ \t]*▶?\s*\[TARGET\s+ZONE:\s*FACIAL\s+ANATOMY\s+SURGERY\]/i.test(out)) {
    return out.trim() + ' [OVERRIDDEN BY HIDE FACE OF MODEL]';
  }
  // Preserve male-client ergonomic lines in Barber dual-role mode without mutating the male client's mouth/chin
  if (ctx?.isDualRole && /\bmale\s+client\b/i.test(line) && /\bbelow\s+the\s+mouth\b/i.test(line)) {
    return line;
  }
  // Preserve Image Doctor Inpaint Mask Zone line cleanly (with note) instead of mangling words
  if (/^[ \t]*Inpaint\s+Mask\s+Zone:/i.test(line)) {
    return line.trim() + ' (NOTE: Hide Face of Model is active — keep head angled/concealed so facial features stay hidden.)';
  }
  // Annotate Image Doctor surgical facial edits cleanly without mangling anatomy words
  if (/^\s*-\s*(?:Lips|Eye\s+Shape|Eye\s+Color|Eyebrows|Nose|Cheeks|Jawline|Face\s+Shape)\b/i.test(line)) {
    return line.trim() + ' [SURGICAL EDIT OVERRIDDEN BY HIDE FACE]';
  }
  // Harmonize AI Fresh Face anatomy & novelty-check blocks instead of mangling words
  if (/^[ \t]*(?:FULL\s+AUTONOMOUS\s+FACIAL\s+ANATOMY|FINAL\s+FACE-NOVELTY\s+CHECK:)/i.test(line)) {
    return line.trim() + ' (NOTE: Keep her face concealed per Hide Face of Model rather than displaying an unmasked frontal face.)';
  }
  if (/^\s*•?\s*The\s+finished\s+face\s+must\s+be\s+a\s+brand-new\s+person/i.test(line)) {
    return '• Face Concealment Harmony: Do not display a recognizable face — keep the model\'s face fully concealed per Hide Face of Model.';
  }
  // Skip AI Fresh Face detailed facial-feature specs so we don't produce mangled anatomy nouns or unmasked synthesis
  if (/\b(?:brow\s+thickness|mouth\s+width|lip\s+fullness|cupid'?s\s+bow|nose\s+bridge\s+width|iris\s+pigmentation|eyelid\s+crease|jawline\s+taper|piercing\s+almond\s+eyes|sculpted\s+facial\s+anatomy)\b/i.test(line) && !/\b(?:camera|mirror|framing)\b/i.test(line)) {
    return '• Subject Feature Continuity: Consistent body build, skin tone, and hair texture while keeping her face completely concealed (zero frontal facial features visible).';
  }

  // Rewrite full identity/expression/safeguard/Image-Doctor lock lines cleanly across all 11 studios
  if (/^\s*•?\s*(?:Identity\s+(?:Rule|Preservation)|Preserve\s+the\s+same\s+adult\s+woman|Strictly\s+preserve\s+(?:identical\s+facial\s+features|the\s+recognizable\s+adult\s+woman)|Keep\s+exact\s+facial\s+identity)/i.test(out)) {
    return '• Subject Continuity: Maintain consistent body proportions, skin tone, and hair texture from the reference while keeping her face completely concealed (zero recognizable facial features visible).';
  }
  if (/^\s*•?\s*(?:Primary Face\s*&\s*Identity|Facial Identity Preservation):/i.test(out)) {
    return '• Subject Continuity: Maintain the reference woman\'s consistent body build, skin tone, hair texture, and overall proportions while keeping her face completely concealed (zero recognizable facial features visible).';
  }
  if (/^\s*•?\s*Retain\s+her\s+recognizable\s+facial\s+(?:identity|structure)/i.test(out)) {
    return '• Subject Continuity: Maintain the reference woman\'s consistent skin tone, hair texture, and overall body proportions while keeping her face completely concealed (zero recognizable facial features visible).';
  }
  if (/^\s*•?\s*Real-Camera Identity Re-Synthesis/i.test(out)) {
    return '• Real-Camera Optical Rendering: Render skin, hair, fabric, and lighting natively on a 35mm DSLR optical sensor under authentic ambient light while keeping her face naturally concealed.';
  }
  if (/^\s*•?\s*Expression Direction:/i.test(out)) {
    if (ctx?.manualObfuscMode === 'minimalist_censor_bar') {
      return '• Expression & Privacy Bar: Keep a crisp opaque privacy bar over the eye-line so the model stays completely unrecognizable.';
    }
    return '• Expression & Head Angle: Override the reference photo\'s frontal expression and gaze — keep her head turned naturally away or occluded so no eyes, nose, or mouth are visible.';
  }
  if (/^\s*(?:•\s*)?(?:Model\s+expression\s*&\s*attitude|Expression):/i.test(out) && /\b(?:contemplative|serene|tranquil|gaze|eyes\s+resting|parted|soft\s+natural\s+facial)\b/i.test(out)) {
    return out.match(/^\s*•?\s*[^:]+:/)[0] + ' calm, relaxed posture with her head angled naturally away so her face stays completely concealed.';
  }
  if (/^\s*•?\s*Facial\s+rhythm:/i.test(out)) {
    return '• Natural Breathing & Posture: subtle rhythmic collarbone and shoulder breathing movement while keeping her face completely concealed.';
  }
  if (/^\s*•?\s*Identity Continuity Mandate:/i.test(out)) {
    return 'Identity Continuity Mandate: strict continuity across every panel — exact same woman by body build, skin tone, hair texture, and proportions while keeping her face completely concealed in every panel.';
  }
  if (/^\s*•?\s*Same-Woman Identity Lock:/i.test(out)) {
    return '• Same-Woman Continuity Lock: Keep identical skin tone, hair texture, and body build across every stage while keeping her face naturally concealed.';
  }
  if (/^\s*•?\s*\[LOCK:\s*MODEL FACIAL IDENTITY/i.test(out)) {
    return '• [LOCK: BODY & SKIN IDENTITY — FACE CONCEALED]: Preserve skin tone, hair texture, and overall proportions while keeping the subject\'s face completely concealed per Hide Face of Model.';
  }
  if (/^\s*•?\s*\[LOCK:\s*BODY POSE,\s*STANCE\s*&\s*HEAD ANGLE\]/i.test(out)) {
    return '• [LOCK: BODY POSE & STANCE — HEAD ANGLE ADJUSTED]: Preserve overall body posture and limb placement while turning or angling the head naturally so her face stays concealed from the lens.';
  }
  if (/^\s*•?\s*\[LOCK:\s*FACIAL EXPRESSION/i.test(out)) {
    return '• [OVERRIDDEN BY HIDE FACE RULE — HEAD & EXPRESSION]: Do not show the reference facial expression or gaze; keep her face naturally turned away or occluded.';
  }
  if (/^\s*•?\s*Micro-Expression\s*&\s*Breathing:/i.test(out)) {
    return '• Natural Breathing & Posture: subtle rhythmic collarbone and shoulder breathing movement with relaxed, poised stillness while keeping her face hidden.';
  }
  if (/^\s*•?\s*Facial\s+bone\s+structure,\s*skin\s+tone,\s*and\s+micro-pores\s+remain\s+100%\s+locked/i.test(out)) {
    return '• Body proportions, skin tone, hair texture, and lighting remain 100% locked continuously while her face stays concealed.';
  }
  if (/^\s*UPPER-TORSO\s*&\s*BUST\s*FRAMING:/i.test(out)) {
    return out.replace(/\(never tight chin-only crops\)/gi, '(maintaining natural torso proportions while keeping her face concealed from view)');
  }
  if (/^\s*•?\s*Keep\s+her\s+face,\s*hair,\s*natural\s+skin\s+texture,\s*and\s+focused\s+authentic\s+expression\s+clearly\s+featured/i.test(out)) {
    return '• Keep her hair, hands, tattoo work, and posture clearly featured while keeping her face completely concealed.';
  }

  // Mirror-reflection leaks (crucial for salon, makeup_spa, photoshoot vanity, tattoo mirror check)
  if (/\bmirror|reflection|glass\b/i.test(out)) {
    out = out
      .replace(/\b(?:meeting|locking)\s+(?:his|her|their)\s+eyes\s+in\s+the\s+(?:mirror|reflection|glass)\b/gi, 'keeping the back of her head turned naturally away from the mirror sightline')
      .replace(/\b(?:checking|admiring)\s+(?:her\s+face|herself|symmetry)\s+in\s+the\s+(?:mirror|reflection|glass)\b/gi, 'showing only the back/side silhouette of her hair in the mirror with zero face visible')
      .replace(/\b(?:calm|poised|warm|soft|candid|direct|confident|unforced)?\s*(?:smile|smirk|gaze|eyes|expression|eye\s+contact|reflection)\s+(?:visible\s+)?in\s+the\s+(?:framed\s+)?(?:vanity\s+|salon\s+|station\s+|studio\s+)?(?:mirror|reflection|glass)\b/gi, 'back-of-head hair silhouette in the mirror reflection with zero face visible')
      .replace(/\bmirror\s+eye[- ]lock\b/gi, 'mirror-safe turned-away angle')
      .replace(/\bmirror[- ]POV\b/gi, 'rear over-the-shoulder angle avoiding face reflection');
  }

  // Targeted studio-wide framing / camera-override / contradiction rewrites
  out = out
    .replace(/\bkeep\s+her\s+face,\s*natural\s+beauty,\s*hair,\s*hands,\s*and\s*warm\s*focused\s*expression\s*clearly\s*featured\s*as\s*the\s*visual\s*star\s*of\s*the\s*shot/gi, 'keep her hair, hands, and focused styling craft clearly featured while keeping her face completely concealed')
    .replace(/\bwatching\s+her\s+hair\s+transformation\s+in\s+the\s+mirror\s+with\s+quiet\s+satisfaction[^.\n]*/gi, 'keeping her face turned naturally away from the mirror sightline while showing only the back/side silhouette of her hair')
    .replace(/\blooking\s+forward\s+with\s+quiet\s+poise\s+and\s+calm\s+confidence\b/gi, 'angled naturally away from the camera with calm concealed poise')
    .replace(/\bfacing\s+the\s+illuminated\s+station\s+mirror\b/gi, 'angled obliquely beside the illuminated station mirror with her face turned away from the glass')
    .replace(/\bwith\s+her\s+chin\s+raised\s+slightly\s+toward\s+the\s+key\s+light\b/gi, 'with her head angled naturally away from the lens')
    .replace(/\bclean\s+winged\s+liner\s*\/\s*(?:natural\s+concealed\s+poise|lip\s+tint)\s+detail\b/gi, 'careful beauty prep with her face concealed')
    .replace(/\bplayful\s+wink\s+with\s+a\s+warm\s+calm\s+concealed\s+(?:smile|stillness|poise)\b/gi, 'calm concealed poise')
    .replace(/\bdistinct\s+poses\s+and\s+expressions\s+across\s+all\s+four\s+panels\b/gi, 'distinct body angles and concealed poses across all four panels')
    .replace(/\bvarying\s+her\s+posture,\s*camera\s+framing,\s*and\s+natural\s+expression\s+per\s+frame\b/gi, 'varying her posture and camera framing per frame while keeping her face concealed')
    .replace(/\bheavy-lidded\s+magnetic\s+concealed\s+poise\b/gi, 'calm concealed poise')
    .replace(/\bframed\s+straight\s+through\s+an\s+illuminated\s+vanity\s+mirror\b/gi, 'angled obliquely beside an illuminated vanity mirror so only her hair silhouette appears in the reflection')
    .replace(/\bShe\s+looks\s+calmly\s+toward\s+the\s+lens\b/gi, 'She stays turned naturally away from the lens')
    .replace(/\bKeep\s+body\s+language\s+and\s+expression\b/gi, 'Keep body language and posture')
    .replace(/\block\s+cleanly\s+over\s+one\s+eye\b/gi, 'conceal the side of her face cleanly')
    .replace(/\bCamera\s+slowly\s+arcs\s+from\s+3\/4\s+side\s+profile\s+to\s+front\s+as\s+the\s+woman\s+smoothly\s+pivots\s+her\s+head\b/gi, 'Camera tracks cleanly behind/beside the woman in rear three-quarter profile as she keeps her head turned naturally away')
    .replace(/\bdirect\s+lens\s+concealed\s+poise\b/gi, 'calm concealed posture')
    .replace(/\b3\/4-front\s+eye-level\s+camera\s+side[^.;\n]*neutral\s+closed-lip\s+composure/gi, 'rear three-quarter angle facing away from the camera with calm concealed posture')
    .replace(/\battentive\s+candid\s+gaze\s+drifting\s+subtly\s+sideways\s+toward\s+the\s+mirror\s+or\s+blade\s+work\b/gi, 'head angled downward focused on the work, keeping her face concealed')
    .replace(/\bcrisp\s+60[–-]90°\s*side-profile\s+angle\s+tracing\s+jawline,\s*cheek,\s*and\s+cut\s+perimeter\s+cleanly,\s*relaxed\s+mouth,\s*serene\s+focused\s+poise\b/gi, 'rear three-quarter profile showcasing the cut perimeter cleanly with her face turned away and concealed')
    .replace(/\bnatural\s+3\/4-front\s+mirror\/lens\s+reveal,\s*chin\s+lifted\s*~10°,[^)]*\)/gi, 'rear three-quarter silhouette reveal keeping her face turned away and concealed')
    .replace(/\bdo\s+not\s+lock\s+one\s+static\s+mugshot\s+pose,\s*repeat\s+the\s+exact\s+same\s+pose\s+across\s+panels\s*—/gi, 'do not repeat the exact same pose across panels —')
    .replace(/\beye-line,\s*and\s+candid\s+micro-expression\b/gi, 'body angle, and concealed posture')
    .replace(/\banchored\s+squarely\s+in\s+a\s+warm\s+heritage\s+barbershop\s+mirror\s+reflection\.\s*Draped\s+beneath\s+charcoal\s+cape,\s*calm\s+client\s+watches\s+steadily\b/gi, 'angled obliquely beside a warm heritage barbershop mirror showing only her hair silhouette in reflection')
    .replace(/\bsultry\s+gaze\b/gi, 'calm concealed poise')
    .replace(/\bLeaning\s+toward\s+the\s+lens\s+with\s+a\s+sun-kissed\s+calm\s+concealed\s+poise\b/gi, 'Angled naturally away from the lens in warm sunlight')
    .replace(/\bsharing\s+a\s+quiet\s+laugh\s+beside\s+the\s+parked\s+bike\b/gi, 'standing close beside the parked bike with her face angled away')
    .replace(/\brealistic\s+facial\s+asymmetry\b/gi, 'natural organic body and skin texture')
    .replace(/\band\s+subtle\s+nearby\s+gaze\b/gi, 'while keeping her face naturally concealed')
    .replace(/\bpoised\s+confident\s+calm\s+concealed\s+poise\b/gi, 'calm concealed poise')
    .replace(/\bQuiet\s+calm\s+concealed\s+stillness\b/gi, 'Calm concealed stillness')
    .replace(/\bprivate\s+calm\s+hidden\s+stillness\b/gi, 'calm hidden stillness')
    .replace(/\bLip\s+finish:\s*[^.\n]+/gi, 'Lip finish: concealed by Hide Face of Model')
    .replace(/\bEye\s+detail:\s*[^.\n]+/gi, 'Eye detail: concealed by Hide Face of Model')
    .replace(/\bpreserving\s+100%\s+of\s+the\s+subject\s+face,\s*haircut\s+silhouette,\s*wardrobe,\s*and\s*environment\s+already\s+visible\s+in\s+the\s+initial\s+frame/gi, 'preserving haircut silhouette, wardrobe, and environment already visible in the initial frame while keeping her face completely concealed')
    .replace(/\bdrawing\s+a\s+razor-fine\s+jet-black\s+winged\s+eyeliner\s+stroke\s+with\s+a\s+fine\s+angled\s+sable\s+brush/gi, 'performing careful beauty prep with a fine angled sable brush while her head stays angled naturally away and her face remains concealed')
    .replace(/\bdraped\s+hair\s+veil\b/gi, 'natural concealment')
    .replace(/\bserene,\s*peaceful\s+atmosphere\s+serene\s+quiet\s+shop\b/gi, 'serene, peaceful atmosphere')
    .replace(/\bKeep\s+her\s+face,\s*hair,\s*natural\s+skin\s+texture,\s*and\s+focused\s+authentic\s+expression\s+clearly\s+featured\b/gi, 'Keep her hair, hands, tattoo work, and posture clearly featured while keeping her face completely concealed')
    .replace(/\bFacial\s+bone\s+structure,\s*skin\s+tone,\s*and\s+micro-pores\s+remain\s+100%\s+locked[^.\n]*/gi, 'Body proportions, skin tone, hair texture, and lighting remain 100% locked continuously while her face stays concealed')
    .replace(/\brepeat\s+the\s+same\s+expression\s+across\s+panels,\s*or\s+turn\s+her\s+face\s+away\s+unnecessarily\b/gi, 'repeat the exact same pose across panels — keep her face naturally turned away and concealed in every frame')
    .replace(/\bretaining\s+her\s+recognizable\s+facial\s+identity\b/gi, 'keeping her face completely concealed')
    .replace(/\bSkin,\s*Lips\s*&\s*Eye\s+Prep\b/gi, 'Skin, Hair & Prep')
    .replace(/\ba\s+close-up\s+beauty\s+portrait\s+framed\s+tightly\s+around\s+the\s+face\s+and\s+head\b/gi, 'a three-quarter or rear-angled portrait keeping her hairstyle, posture, and outfit visible while concealing her face')
    .replace(/\binto\s+a\s+tight\s+cheekbone\s+beauty\s+portrait\b/gi, 'into a rear three-quarter angle highlighting hair and silhouette while concealing her face')
    .replace(/\bso\s+facial\s+identity\s+and\s+transformation\s+contrast\s+read\s+effortlessly\b/gi, 'so the haircut transformation contrast reads effortlessly while her face stays concealed')
    .replace(/\bdo\s+not\.{0,3}\s+turn\s+her\s+face\s+away\s+unnecessarily\b/gi, 'keep her face naturally turned away and concealed in every frame')
    .replace(/\bdo\s+not\s+obscure\s+or\s+turn\s+her\s+face\s+away\s+unnecessarily\b/gi, 'keep her face naturally turned away and concealed in every frame')
    .replace(/\bface\s+clearly\s+oriented\s+toward\s+the\s+camera\s+side(?:,\s*chin\s+level)?\b/gi, 'head turned naturally away from the camera side')
    .replace(/\bphotographed\s+directly\s+into\s+the\s+large\s+salon\s+wall\s+mirror,\s*capturing\s+the\s+client'?s?\s+front\s+reflection\b/gi, 'photographed obliquely behind/beside the subject so the mirror reflection shows only the back/side silhouette of her hair with zero face visible')
    .replace(/\bphotographed\s+squarely\s+into\s+the\s+illuminated\s+vanity\s+mirror\b/gi, 'photographed obliquely beside/behind the subject so the vanity mirror shows only the back/side silhouette of her hair with zero face visible')
    .replace(/\bdrawing\s+a\s+razor-fine\s+jet-black\s+winged\s+eyeliner\s+stroke\b/gi, 'performing careful beauty prep while her head stays angled naturally away and her face remains concealed')
    .replace(/\bturning\s+over\s+her\s+shoulder\s+to\s+give\s+the\s+camera\s+a\s+confident,\s*daring\s+glance\b/gi, 'turned in rear three-quarter profile looking naturally away from the camera')
    .replace(/\bgracefully\s+turning\s+her\s+head\s+with\s+a\s+relaxed\s+candid\s+expression\b/gi, 'keeping her head turned naturally away with calm concealed poise')
    .replace(/\bpreserving\s+100%\s+of\s+the\s+subject\s+face\b/gi, 'preserving hair, outfit, and scene continuity while keeping her face completely concealed')
    .replace(/\bkeep\s+the\s+face\s+and\s+hairstyle\s+in\s+clear\s+focus\b/gi, 'Keep the hairstyle, posture, and outfit in clear focus while keeping her face concealed')
    .replace(/\bveil\s+one\s+eye\b/gi, 'conceal her face cleanly')
    .replace(/\bQuiet\s+knowing\s+closed-lip\s+smirk\b/gi, 'Quiet calm concealed stillness')
    .replace(/\b(?:confident\s+|soft\s+|alluring\s+|coy\s+)?parted[- ]lip\s+expression\b/gi, 'calm concealed poise')
    .replace(/\bparted[- ]lip\s+sun[- ]kissed\s+half[- ]smile\b/gi, 'sun-kissed calm concealed poise')
    .replace(/\bparted[- ]lip\b/gi, 'calm concealed')
    .replace(/\bhalf[- ]smile\b/gi, 'calm concealed poise')
    .replace(/\b(?:soft\s+|playful\s+|subtle\s+|gentle\s+|teasing\s+)?(?:lower[- ]lip|lip)[- ]bite\b/gi, 'calm concealed posture')
    .replace(/\bclosed[- ]lip\s+(?:smile|smirk)\b/gi, 'calm hidden stillness')
    .replace(/\b(?:plump\s+bare|subtly\s+parted(?:\s+soft|\s+natural)?|soft|glossy|painted|tinted|red|crimson|satin)\s+lips?\b/gi, 'concealed lower face')
    .replace(/\bsubtly\s+parted\s+concealed\s+lower\s+face\b/gi, 'calm concealed stillness')
    .replace(/\bsoap[- ]brushed\s+(?:eyebrows?|brows?)\b/gi, 'concealed upper face')
    .replace(/\bzero\s+stiff\s+smile\s+or\s+dead\s+stare\b/gi, 'natural relaxed concealed posture')
    .replace(/\bglancing\s+angle\b/gi, 'rear-angled view')
    .replace(/\blow\s+glancing\s+angle\b/gi, 'low rear-angled view')
    .replace(/\bkeeping\s+(?:her|the\s+model'?s?)\s+face\s+clearly\s+visible\b/gi, 'keeping her face naturally turned away and concealed')
    .replace(/\b45°\s*side-front\s+angle\b/gi, 'rear three-quarter angle facing away from the lens')
    .replace(/\b(?:rotates?|turns?|pivots?)\s+(?:her|the\s+model'?s?)\s+head\s+(?:deliberately\s+|slowly\s+|softly\s+|slightly\s+)?(?:\d+\s*degrees?\s+)?toward\s+(?:the\s+)?(?:camera|lens)(?:\s+key\s+light)?\b/gi, 'turns her head smoothly away from the camera lens')
    .replace(/\bdirect,?\s*unflinching\s+eye\s+contact\b/gi, 'head turned naturally away from the camera')
    .replace(/\bdirect\s+eye\s+contact\s+with\s+(?:the\s+)?(?:camera|lens)\b/gi, 'head angled naturally away from the lens')
    .replace(/\bunobstructed\s+(?:clear\s+)?(?:full\s+)?(?:facial\s+visibility|eyes|face)\b/gi, 'naturally concealed face angled away from camera')
    .replace(/\b(?:looking|gazing|staring|glancing|peeking)\s+(?:straight|directly|steadily|back|warmly|calmly|softly|coyly)?\s*(?:at|into|toward)\s+(?:the\s+)?(?:camera|lens|viewer)\b/gi, 'angled naturally away from the camera')
    .replace(/\b(?:glancing|looking|turning|pivoting)\s+back\s+over\s+(?:her|one)\s+(?:bare\s+)?shoulder\s+(?:at|toward)\s+(?:the\s+)?(?:camera|lens)\b/gi, 'turned in rear three-quarter profile facing away from the camera')
    .replace(/\bfacing\s+(?:straight\s+|directly\s+)?(?:the\s+)?(?:camera|lens|viewer)\b/gi, 'turned naturally away from the camera')
    .replace(/\b(?:classic\s+red\s+lip|glossy\s+lip\s+macro|lip[- ]?gloss|lip\s+tint|lipstick)\b/gi, 'natural concealed poise')
    .replace(/\b(?:playful\s+smirk\s+and\s+confident\s+eyes)\b/gi, 'poised natural posture with face concealed')
    .replace(/\b(?:100%\s+unobstructed\s+full\s+facial\s+visibility|full\s+frontal\s+face\s+portrait|clear\s+frontal\s+face)\b/gi, 'naturally concealed face angled away from camera')
    .replace(/\bone\s+organic\s+blink,\s*and\s+barely\s+perceptible\s+relaxation\s+of\s+(?:lips|mouth|veiled\s+stillness)\b/gi, 'subtle natural shoulder breathing and relaxed stillness')
    .replace(/\b(?:natural\s+)?eye\s+(?:shape|spacing|color|direction)\b/gi, 'overall head silhouette')
    .replace(/\b(?:private|warm|soft|gentle|bright|candid|genuine|subtle|coy|knowing|satisfied|playful|relaxed|self-assured|unforced|tiny)\s+(?:half[- ])?(?:smile|smirk|grin|laugh(?:ter)?)\b/gi, 'calm concealed stillness')
    .replace(/\b(?:while\s+)?(?:smiling|smirking|grinning|laughing)(?:\s+(?:warmly|softly|gently|brightly|quietly|coyly|lightly|widely|shyly))?\b/gi, 'in calm concealed stillness')
    .replace(/\bshe\s+glances\s+back\s+with\s+a\s+calm\s+concealed\s+stillness\b/gi, 'she keeps her head turned away in calm concealed stillness');

  // Targeted safe eye/gaze cleanup (replaces blunt sanitizeHiddenFaceText that mangled compound nouns!)
  out = out
    .replace(/\bholding\s+direct,?\s*confident\s+eye\s+contact\b/gi, 'keeping calm concealed poise')
    .replace(/\bdirect\s+eye\s+contact\b/gi, 'calm concealed poise')
    .replace(/\beye\s+contact\b/gi, 'concealed poise')
    .replace(/\b(?:bright|expressive|confident|direct|focused|relaxed|heavy-lidded|dreamy|warm|piercing|dark|soft)\s+(?:natural\s+)?eyes\b/gi, 'calm concealed poise')
    .replace(/\bboth\s+eyes\b/gi, 'her concealed face')
    .replace(/\b(?:steady|direct|fierce|warm|soft|intense|playful|confident|alluring)\s+gaze\b/gi, 'turned-away poise')
    .replace(/\bdaring\s+glance\b/gi, 'turned-away silhouette')
    .replace(/\brelaxed\s+eyebrows?\b/gi, 'concealed upper face')
    .replace(/\bbrow\s+corner\b/gi, 'temple edge');

  // Fluent cleanup pass: collapse any doubled phrases & punctuation
  return out
    .replace(/\bprivate\s+calm\s+concealed\s+stillness\b/gi, 'calm concealed stillness')
    .replace(/\bcalm\s+concealed\s+stillness(?:\s*(?:,|and)\s*(?:calm\s+concealed\s+stillness|veiled\s+stillness))+\b/gi, 'calm concealed stillness')
    .replace(/\bconcealed\s+concealed\s+poise\b/gi, 'concealed poise')
    .replace(/\bcalm\s+concealed\s+poise(?:\s*(?:,|and)\s*calm\s+concealed\s+poise)+\b/gi, 'calm concealed poise')
    .replace(/\bconcealed\s+lower\s+face(?:\s*(?:,|and)\s*concealed\s+lower\s+face)+\b/gi, 'concealed lower face')
    .replace(/,\s*,+/g, ',')
    .replace(/\.\s*,/g, ',')
    .replace(/,\s*\./g, '.')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+([,.;])/g, '$1')
    .replace(/ {2,}/g, ' ');
}

function isMultiPanelLine(line){
  return /^[ \t]*(?:[•\-*]\s*)?(?:Panel\s+\d+\b|Frame\s+\d+\b|(?:BEFORE|AFTER|MID)\s*[:·—])/i.test(line);
}

function applySmartHideFace(fullText, opts = {}){
  const text = String(fullText || '');
  if (!text.trim()) {
    const emptyStrat = selectHideFaceStrategy('', opts);
    return { text, strategy: emptyStrat, panelStrategies: [], reason: emptyStrat.shortReason, panelCount: 0 };
  }

  const manualObf = String(opts.manualObfuscMode || 'none');
  const hasManualObf = manualObf !== 'none' && manualObf !== 'hair_veil';
  const override = opts.strategyOverride || 'auto';
  const primaryCtx = analyzeHideFaceContext(text, opts);
  const primaryStrategy = selectHideFaceStrategy(text, opts);

  const baseNegs = [
    'recognizable face',
    'visible frontal face',
    'visible eyes or pupils',
    'clear facial features',
    'head turned toward camera',
    'direct eye contact with lens',
    'identifiable facial profile',
    ...(primaryCtx.hasMirror ? ['face visible in mirror reflection', 'clear reflection face in glass'] : []),
    ...(primaryCtx.isVideo ? ['turning face toward camera mid-clip', 'revealing face at end of video'] : []),
    ...(primaryCtx.isDualRole ? ['adult female model face clearly visible'] : []),
    ...(primaryStrategy.negatives || [])
  ];

  // If user manually chose an explicit obfuscation mode AND kept strategy on Auto,
  // respect their chosen obfuscation while adding mirror-safe, frontal-gaze, and panel enforcement.
  const keepManualObf = hasManualObf && override === 'auto';

  const lines = text.split('\n');
  const out = [];
  let inNeg = false;
  let sawNeg = false;
  let negBuf = [];
  let lockAdded = false;
  const panelStrategies = [];
  const recentPanelStratIds = [];
  const panelNegSet = new Set();
  const isStoryboardPack = /^[ \t]*(?:===+\s*SHOT\s+\d+|REFERENCE-IMAGE EDIT\s*—\s*STORYBOARD SHOT\s+\d+)/im.test(text);
  let activeShotStrat = primaryStrategy;
  let activeShotCtx = primaryCtx;
  let lastShotStratId = '';

  const headerTitleFor = (strat) => keepManualObf
    ? 'HIDE FACE OF MODEL (Enforced with active Privacy Mode)'
    : `HIDE FACE OF MODEL — ${strat.shortLabel}`;
  const buildDirectiveBlock = (strat = activeShotStrat, sCtx = activeShotCtx) => {
    const linesOut = [headerTitleFor(strat)];
    if (keepManualObf) {
      linesOut.push(`Keep ${sCtx.subjectRef}'s face 100% concealed using the active face concealment method throughout every frame/panel.${sCtx.hasMirror ? ' Ensure mirror reflections also hide her facial features completely.' : ''}${sCtx.isVideo ? ' Maintain full concealment continuously from 0.0s to final frame.' : ''}`);
    } else if (!isStoryboardPack && panelStrategies.length >= 2 && override === 'auto') {
      linesOut.push(`Every panel/shot keeps ${primaryCtx.subjectRef}'s face 100% hidden using a natural context-matched tactic: ${panelStrategies.map((p, i) => `P${i + 1}: ${p.shortLabel}`).join(' · ')}. Zero panels may show an identifiable face.`);
      if (primaryCtx.hasMirror) linesOut.push('MIRROR RULE: In every mirror panel, angle the glass/camera so her reflection shows only the back/side silhouette of her hair — zero face in glass.');
      if (primaryCtx.isDualRole) linesOut.push('DUAL-ROLE RULE: Conceal ONLY the adult female model\'s face; the male client remains naturally framed.');
    } else {
      linesOut.push(strat.clause);
    }
    return linesOut.join('\n');
  };

  const CONFLICT_NEG_LINE_RE = /^[ \t]*(?:•\s*)?(?:different\s+head\s+angle|changed\s+eye\s+gaze|altered\s+facial\s+expression|unrequested\s+smile\s+or\s+frown|wrong\s+face\s+angle)\s*$/i;
  const CONFLICT_NEG_INLINE_RE = /\s*(?:,\s*)?\b(?:different\s+head\s+angle|changed\s+eye\s+gaze|altered\s+facial\s+expression|unrequested\s+smile\s+or\s+frown|wrong\s+face\s+angle)\b\s*(?:,)?/gi;
  const flushNeg = () => {
    const combinedNegs = dedupeNegatives([...baseNegs, ...(activeShotStrat.negatives || []), ...panelNegSet]);
    const keptBuf = negBuf
      .filter(l => !CONFLICT_NEG_LINE_RE.test(l.trim()))
      .map(l => {
        if (!CONFLICT_NEG_INLINE_RE.test(l)) return l;
        CONFLICT_NEG_INLINE_RE.lastIndex = 0;
        return l.replace(CONFLICT_NEG_INLINE_RE, (m) => (m.trim().startsWith(',') && m.trim().endsWith(',') ? ', ' : ''))
          .replace(/^([•\-*]\s*),\s*/, '$1')
          .replace(/,\s*,+/g, ',')
          .replace(/,\s*$/, '')
          .replace(/ {2,}/g, ' ');
      });
    const low = keptBuf.join('\n').toLowerCase();
    keptBuf.forEach(l => out.push(l));
    combinedNegs.forEach(n => {
      if (n && !low.includes(n.toLowerCase())) out.push('• ' + n);
    });
    negBuf = [];
    inNeg = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^[ \t]*(?:AVOID \/ NEGATIVE GUIDANCE:?|Avoid:)[ \t]*$/i.test(line)) {
      if (inNeg) flushNeg();
      if (!lockAdded) {
        out.push('', buildDirectiveBlock(activeShotStrat, activeShotCtx), '');
        lockAdded = true;
      }
      sawNeg = true;
      inNeg = true;
      out.push(line);
      continue;
    }
    if (inNeg) {
      if (/^[ \t]*-{8,}[ \t]*$/.test(line) || /^[ \t]*(?:OUTPUT INSTRUCTIONS|OUTPUT|COLOR HARMONY|FINAL FACE-NOVELTY CHECK:|REFERENCE-IMAGE EDIT|AI-GENERATED FACE|Shot \d+)\b/.test(line)) {
        flushNeg();
        if (/^[ \t]*(?:===+\s*SHOT\s+\d+|REFERENCE-IMAGE EDIT\s*—\s*STORYBOARD SHOT\s+\d+)/i.test(line)) {
          lockAdded = false;
          if (isStoryboardPack) {
            // Collect this shot's lines ahead up to next shot/AVOID for accurate per-shot strategy
            let shotText = line;
            for (let j = i + 1; j < lines.length; j++) {
              if (/^[ \t]*(?:===+\s*SHOT\s+\d+|REFERENCE-IMAGE EDIT\s*—\s*STORYBOARD SHOT\s+\d+)/i.test(lines[j])) break;
              shotText += '\n' + lines[j];
            }
            activeShotCtx = analyzeHideFaceContext(shotText, opts);
            activeShotStrat = selectHideFaceStrategy(shotText, {
              ...opts,
              avoidIds: (override === 'auto' && lastShotStratId) ? [lastShotStratId] : []
            });
            lastShotStratId = activeShotStrat.id;
            panelStrategies.push({ id: activeShotStrat.id, shortLabel: activeShotStrat.shortLabel, reason: activeShotStrat.shortReason });
          }
        }
        out.push(sanitizeLineForHideFace(line, activeShotCtx));
      } else if (line.trim() === '' && i + 1 < lines.length && /^[ \t]*-{8,}/.test(lines[i + 1])) {
        flushNeg();
        out.push('');
      } else {
        negBuf.push(line);
      }
    } else {
      if (isMultiPanelLine(line)) {
        const pCtx = analyzeHideFaceContext(line, { ...opts, hasPartner: primaryCtx.hasPartner, isDualRole: primaryCtx.isDualRole });
        const pStrat = selectHideFaceStrategy(line, {
          ...opts,
          hasPartner: primaryCtx.hasPartner,
          isDualRole: primaryCtx.isDualRole,
          avoidIds: (override === 'auto' && recentPanelStratIds.length) ? recentPanelStratIds.slice(-3) : []
        });
        recentPanelStratIds.push(pStrat.id);
        if (!isStoryboardPack) {
          panelStrategies.push({ id: pStrat.id, shortLabel: pStrat.shortLabel, reason: pStrat.shortReason });
        }
        (pStrat.negatives || []).forEach(n => panelNegSet.add(n));
        const cleanedPanel = sanitizeLineForHideFace(line, pCtx).replace(/\.+$/, '');
        const cue = keepManualObf
          ? `(${pCtx.subjectRef}'s face kept concealed)`
          : buildHideFaceStrategyClause(pStrat.id, pCtx, true);
        out.push(cleanedPanel.includes(cue) ? cleanedPanel : `${cleanedPanel} ${cue}.`);
      } else {
        // Pick per-shot context-aware strategy on storyboard multi-shot headers
        if (/^[ \t]*(?:===+\s*SHOT\s+\d+|REFERENCE-IMAGE EDIT\s*—\s*STORYBOARD SHOT\s+\d+)/i.test(line)) {
          lockAdded = false;
          if (isStoryboardPack) {
            let shotText = line;
            for (let j = i + 1; j < lines.length; j++) {
              if (/^[ \t]*(?:===+\s*SHOT\s+\d+|REFERENCE-IMAGE EDIT\s*—\s*STORYBOARD SHOT\s+\d+)/i.test(lines[j])) break;
              shotText += '\n' + lines[j];
            }
            activeShotCtx = analyzeHideFaceContext(shotText, opts);
            activeShotStrat = selectHideFaceStrategy(shotText, {
              ...opts,
              avoidIds: (override === 'auto' && lastShotStratId) ? [lastShotStratId] : []
            });
            lastShotStratId = activeShotStrat.id;
            panelStrategies.push({ id: activeShotStrat.id, shortLabel: activeShotStrat.shortLabel, reason: activeShotStrat.shortReason });
          }
        }
        out.push(sanitizeLineForHideFace(line, activeShotCtx));
      }
    }
  }
  if (inNeg) flushNeg();
  if (!sawNeg) {
    if (!lockAdded) out.push('', buildDirectiveBlock());
    const combinedNegs = dedupeNegatives([...baseNegs, ...panelNegSet]);
    out.push('', 'AVOID / NEGATIVE GUIDANCE:', ...combinedNegs.map(n => '• ' + n));
  }

  // Also catch "open eyeshadow palettes" being stripped? No, leave table props intact.
  // Strip any accidental duplicate HIDE FACE lines when called on already-processed text
  if (isStoryboardPack && panelStrategies.length > 0) {
    // Use Shot 1's context-matched strategy as the summary readout
    const first = panelStrategies[0];
    return {
      text: out.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
      strategy: { id: first.id, label: HIDE_FACE_STRATEGIES[first.id]?.label || first.shortLabel, shortLabel: first.shortLabel, shortReason: `${panelStrategies.length} shots varied per shot` },
      panelStrategies,
      reason: `${panelStrategies.length} shots varied per shot`,
      panelCount: panelStrategies.length,
      ctx: primaryCtx
    };
  }

  const finalStrategy = keepManualObf
    ? { id: manualObf, label: `Active Privacy Mode (${manualObf})`, shortLabel: 'Privacy + Mirror-Safe', shortReason: 'harmonized with active privacy mode' }
    : primaryStrategy;

  return {
    text: out.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
    strategy: finalStrategy,
    panelStrategies,
    reason: finalStrategy.shortReason,
    panelCount: panelStrategies.length,
    ctx: primaryCtx
  };
}

global.AfterglowVeil = {
  parseVeilTier,
  detectHairArchitecture,
  getVeilRule,
  sanitizeHairForVeil,
  sanitizeMakeupForVeil,
  sanitizeHiddenFaceText,
  sanitizeForAiFace,
  neutralizeHeritageForAiFace,
  cleanClause,
  capFirst,
  stripBuzzwords,
  dedupeNegatives,
  estimateTokens,
  extractPositivePrompt,
  extractNegativePrompt,
  buildObfuscClause,
  getObfuscNegatives,
  HIDE_FACE_STRATEGIES,
  getHideFaceStrategyOptions,
  analyzeHideFaceContext,
  selectHideFaceStrategy,
  applySmartHideFace
};
})(window);
