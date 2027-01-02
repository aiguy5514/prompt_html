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
  getObfuscNegatives
};
})(window);
