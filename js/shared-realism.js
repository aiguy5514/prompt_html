/**
 * Afterglow Shared Realism & Body-Proportion Engine
 * Provides Photoshoot/Salon-grade body size locks, skin/hair realism,
 * documentary photography cues, and anti-CGI/anti-reshaping negatives
 * across all standalone studios.
 */
(function (root) {
  'use strict';

  function getBodyProportionBullet(opts) {
    const { isAiFace = false, isTwoPerson = false, isBeforeAfter = false, scaleContext = '' } = opts || {};
    const base = isAiFace
      ? 'Render authentic, realistic human body proportions with natural weight distribution, shoulder-to-hip ratio, and believable limb lengths; strictly avoid exaggerated hourglass distortion or CGI mannequin proportions.'
      : 'Preserve her exact real-world body size, weight, build, shoulder width, chest/bust, waist, hip proportions, height, and limb length from the reference photo; do not slim, thin out, elongate, exaggerate curves, or reshape anatomy.';
    const extra = [];
    if (scaleContext === 'gym') {
      extra.push('Maintain true-to-life adult human height (~5\'4"–5\'6" / normal 7.5-head body-to-head ratio) and accurate physical scale relative to surrounding gym equipment, weights, benches, mirrors, and doorways—zero miniature or giant body distortion.');
    }
    if (isTwoPerson) {
      extra.push('Maintain realistic relative height, body scale, and clear anatomical separation between both subjects with connected arms/hands and zero body fusion.');
    }
    if (isBeforeAfter) {
      extra.push("The subject's body size, weight, shoulder width, and frame must remain 100% identical between Before and After panels—only hair/glam/wardrobe transform.");
    }
    return extra.length ? `${base} ${extra.join(' ')}` : base;
  }

  function getSkinRealismBullet() {
    return 'Authentic natural skin texture with visible micro-pores, natural skin creases, subtle tonal variation, fine vellus hair, and realistic facial asymmetry; strictly zero plastic airbrushing, zero digital doll smoothing, zero AI-upscaled selfie sheen, and zero artificial studio glamour glow.';
  }

  function getHairRealismBullet(opts) {
    const moisture = (opts && opts.moisture) || 'dry';
    if (moisture === 'wet') {
      return 'Soaked hair strand physics: heavy saturated wet strand separation, water-clumped hair ribbons clinging smoothly around temples and organic scalp follicle emergence, with realistic wet weight and zero dry fluffy flyaways.';
    }
    if (moisture === 'damp') {
      return 'Damp hair strand physics: cleanly aligned damp hair strands with organic scalp follicle emergence at the parting, fine temple baby hairs, subtle translucent moisture luster, and natural non-uniform light catch (zero plastic or wig-like uniformity).';
    }
    return 'Organic hair strand physics: individual hair strands emerging naturally from the scalp parting, fine natural baby hairs along temples and nape, subtle micro-flyaways catching ambient light, believable volume, and non-uniform natural sheen (zero plastic or wig-like uniformity).';
  }

  function getDocumentaryPhotoBullet(opts) {
    const isVideo = !!(opts && opts.isVideo);
    if (isVideo) {
      return 'Candid documentary cinema realism: unforced natural body motion, physically coherent ambient light and soft shadow falloff, authentic lens depth-of-field, and subtle natural sensor grain rather than glossy AI-render lighting or synthetic CGI motion.';
    }
    return 'Candid documentary photographic realism: unforced natural posture, physically coherent ambient light and soft shadow falloff, authentic lens depth-of-field, and subtle natural sensor grain rather than glossy AI-render lighting or stiff stock-photo posing.';
  }

  function getAntiAiNegatives(opts) {
    const { isAiFace = false, isTwoPerson = false, moisture = 'dry' } = opts || {};
    const negs = [
      'unrequested facial feature changes, body reshaping, unrequested slimming, waist pinching, exaggerated hourglass anatomy, elongated limbs',
      'cartoon, anime, 3d render, CGI rendering, CGI plastic skin, over-smoothed waxy skin, digital doll skin, heavy beauty filters, fake studio glamour glow, AI-upscaled face, copy-pasted selfie face, over-sharpened facial features',
      'synthetic hair clumps, wig-like hairline, painted-on scalp part, plastic mannequin hair, uniform CGI hair sheen, fused solid hair helmet',
      'distorted hands, extra fingers, missing fingers, malformed limbs, floating hands, disembodied limbs',
      'stiff stock-photo posing, vacant expression, excessive saturation, oversharpening, fake-looking AI lighting'
    ];
    if (!isAiFace) {
      negs.push('identity drift, altered body size or weight');
    }
    if (isTwoPerson) {
      negs.push('body fusion, conjoined limbs, mismatched human scale');
    }
    if (moisture === 'wet') {
      negs.push('dry fluffy hair, static flyaways, dry puffy crown');
    } else if (moisture === 'dry') {
      negs.push('soaked wet dripping hair, drenched slicked clumps');
    }
    return negs;
  }

  function getMultiFrameRealismBullet(opts) {
    const {
      frameCount = 4,
      isSalon = false,
      sameToolLock = false,
      toolLabel = '',
      surfaceMode = ''
    } = opts || {};
    const parts = [
      `Multi-Frame 35mm Documentary Continuity (${frameCount} Candid Frames): Render every frame like a raw candid 35mm photograph inside the same real lived-in room—natural f/4–f/5.6 architectural depth keeping walls, shelves, cords, and furniture grounded (never smeared portrait-mode blur), varied casual background people in ordinary everyday clothing colors, natural ambient light falloff, real micro-pore skin texture, and thin dark panel dividers.`
    ];
    if (isSalon && sameToolLock && toolLabel) {
      parts.push(`Cross-Frame Single-Tool Consistency: Keep ONLY ${toolLabel} across every frame—varying camera angle, crop, and stroke position while maintaining the exact same tool.`);
    } else if (isSalon) {
      parts.push('Per-Panel Tool Purity: Each frame depicts one clear tool action (or relaxed hands in consultation/reveal) cleanly separated across panels.');
    }
    if (surfaceMode === 'lather_shave') {
      parts.push('Cape Cleanliness: Keep white shaving lather cleanly on shaved skin while keeping the white cape collar free of scattered hair clippings.');
    } else if (surfaceMode === 'dry_haircut') {
      parts.push('Haircut Debris Consistency: Realistic snipped hair fragments on cape and shop floor.');
    }
    return parts.join(' ');
  }

  function getMultiFrameNegatives(opts) {
    const { isSalon = false, sameToolLock = false, surfaceMode = '' } = opts || {};
    const negs = [
      'fake portrait-mode background blur, smeared gaussian background bokeh, sterile showroom lighting, flat commercial stock lighting',
      'HDR quadrant plastic sheen, over-smoothed skin across panels, synthetic CGI gloss, melted frame borders'
    ];
    if (isSalon) {
      negs.push('identical cloned black-shirt barbers');
    }
    if (isSalon && sameToolLock) {
      negs.push('switching tools between panels, unexpected clippers or trimmers during razor shave');
    } else if (isSalon) {
      negs.push('mixed tools bleeding between panels');
    }
    if (surfaceMode === 'lather_shave') {
      negs.push('long haircut clippings scattered over shaving cape collar');
    }
    return negs;
  }

  function getBimanualToolSpec(toolId, opts) {
    const { pronoun = 'his' } = opts || {};
    const p = pronoun === 'her' ? 'her' : 'his';
    const clearCheek = "the client's upper cheekbone or outer jawline well clear of the nose, lips, and eyes";
    const specs = {
      razor: `Straight Razor Bimanual Position: ${p} right hand grips ONLY the opened straight razor at the steel shank/tang with the flat metal blade swung ~150° open from the dark handle and angled 25°–30° against lathered skin; ${p} left hand rests two flat relaxed fingertips gently along ${clearCheek} (never crossing over nose or mouth).`,
      trimmer: `T-Blade Trimmer Bimanual Position: ${p} right hand wraps around the middle barrel with thumb on top ridge and flat steel T-blade flush on hairline (rear cap angled back toward wrist); ${p} left hand gently folds ear tip or braces skin 3 cm away.`,
      clipper: `Fade Clipper Bimanual Position: ${p} right hand cradles the clipper barrel mid-body with guard flush against the taper contour and rear body toward forearm; ${p} left hand lightly steadies posture cleanly.`,
      shaver: `Dual-Foil Shaver Bimanual Position: ${p} right hand palm-wraps the chrome foil shaver flat against skin (no trimmers or shears); ${p} left hand presses two flat fingertips cleanly downward 3 cm away.`,
      shears: `Cutting Shears Bimanual Position: ${p} right hand holds ONLY stainless cutting shears (thumb in moving ring, ring finger in lower ring, pinky on tang); ${p} left hand clamps ONLY the flat hair ribbon between extended index and middle fingers (NO active comb in the scissor hand).`,
      over_comb_scissor: `Scissor-Over-Comb Bimanual Separation: ${p} left hand holds ONLY one ivory-white flat-top comb lifting a 1 cm hair shelf outward; ${p} right hand holds ONLY separate open brushed-silver barber shears aligned parallel along the comb's outer edge snipping protruding tips.`,
      over_comb_clipper: `Clipper-Over-Comb Bimanual Separation: ${p} left hand holds ONLY one ivory-white flat-top comb lifting a horizontal hair shelf outward; ${p} right hand holds ONLY a separate cordless clipper/trimmer flat along the comb's outer edge.`,
      comb: `Styling Comb Bimanual Position: ${p} right hand glides ONLY one slim styling comb smoothly down hair grain while ${p} left palm softly anchors mid-lengths.`,
      spray: `Spray Bottle Bimanual Position: ${p} right hand aims one aluminum trigger spray bottle 15–20 cm from hair while ${p} left hand holds a slim cutting comb cleanly.`,
      dryer: `Blowout Thermal Bimanual Position: ${p} left hand rotates ONLY the round ceramic brush (or chase comb) under a taut section while ${p} right hand aims the dryer nozzle downward 5–8 cm along the hair shaft.`,
      duster: `Neck Duster Bimanual Position: ${p} right hand sweeps one wooden-handled horsehair neck duster down neck and collar while ${p} left hand holds the cape edge.`,
      mirror_reveal: `Handheld Reveal Position: ${p} hands hold ONE framed handheld mirror by its handle or outer rim cleanly behind client without covering glass.`,
      makeup_brush: `Makeup Brush Bimanual Position: ${p} right hand holds ONLY one fine ferrule like a pen with pinky resting gently on dry outer cheekbone; ${p} left hand rests calmly clear of mouth and nose.`,
      tattoo_machine: `Tattoo Machine Bimanual Position: Gloved right hand grips ONE rotary pen cleanly around its sterile grip collar at 45° with palm heel braced on dry skin; gloved left index/thumb stretch surrounding skin flat.`
    };
    return specs[toolId] || specs.shears;
  }

  function getToolNegatives(toolIds) {
    const ids = Array.isArray(toolIds) ? toolIds : [toolIds];
    const map = {
      razor: 'floating wire loop, backwards razor handle, hand covering nose or mouth, hovering claw fingers',
      trimmer: 'upside-down trimmer, backwards trimmer held from cord end, fused comb and trimmer',
      clipper: 'upside-down clipper, backwards clipper held from cord end, fused clipper and comb',
      shaver: 'fused shaver-trimmer, scissors with foil shaver, backwards foil shaver',
      shears: 'scissors and comb in same hand, fused scissor-comb hybrid, deformed scissor handles, backwards shears',
      over_comb_scissor: 'scissors fused with comb, blades poking through comb teeth, duplicate combs',
      over_comb_clipper: 'clipper fused into comb teeth, duplicate combs',
      comb: 'scissors sneaking into comb frame, duplicate combs',
      spray: 'scissors in spray-mist frame, backwards spray bottle',
      dryer: 'hairdryer aimed backward, nozzle fused to brush, scissors held with blowdryer',
      duster: 'scissors held alongside neck duster',
      mirror_reveal: 'shears held with handheld mirror',
      makeup_brush: 'two brushes in same hand, hovered claw fingers on cheek',
      tattoo_machine: 'two tattoo machines, ungloved needle hand, backwards rotary pen'
    };
    const out = ['swapped wrists, hovering claw fingers, floating limbs'];
    ids.forEach(id => {
      if (map[id]) out.push(map[id]);
    });
    return out;
  }

  root.AfterglowRealism = {
    getBodyProportionBullet,
    getSkinRealismBullet,
    getHairRealismBullet,
    getDocumentaryPhotoBullet,
    getAntiAiNegatives,
    getMultiFrameRealismBullet,
    getMultiFrameNegatives,
    getBimanualToolSpec,
    getToolNegatives
  };
})(window);
