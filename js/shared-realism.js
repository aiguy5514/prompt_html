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
      `Multi-Frame 35mm Optical & Anti-CGI Realism (${frameCount} Candid Documentary Frames): Render each panel as an independent candid 35mm DSLR photograph rather than glossy HDR quad-art—maintain shallow optical depth-of-field softly blurring background stations into bokeh, non-cloned varied background patrons/staff (strictly NEVER copy-paste identical dark-shirted background extras or symmetrical mirrored layouts across panels), natural micro-pore skin texture, realistic ambient lighting falloff per frame, and thin clean dark divider gutters.`
    ];
    if (isSalon && sameToolLock && toolLabel) {
      parts.push(`Strict Cross-Frame Single-Tool Lock: Every single frame must depict ONLY ${toolLabel} in active or prep hand position—varying camera angle, crop distance, and stroke stage ONLY without switching to clippers, trimmers, shears, or unrelated tools between frames.`);
    } else if (isSalon) {
      parts.push('Strict Per-Panel Single-Tool Purity: Each panel depicts at most ONE clean tool action (or pure consultation/reveal with empty relaxed hands) so tools, blades, combs, and debris from adjacent panels never bleed across frames.');
    }
    if (surfaceMode === 'lather_shave') {
      parts.push('Surface Debris Separation: Keep warm shaving cream/lather cleanly localized along shaved skin with freshly wiped razor residue only—strictly zero scattered long haircut clippings across the cape during a razor shave.');
    } else if (surfaceMode === 'dry_haircut') {
      parts.push('Surface Debris Separation: Show realistic freshly snipped hair fragments on the cape/floor—strictly zero stray shaving lather blobs during a dry/damp scissor or clipper cut.');
    }
    return parts.join(' ');
  }

  function getMultiFrameNegatives(opts) {
    const { isSalon = false, sameToolLock = false, surfaceMode = '' } = opts || {};
    const negs = [
      'cloned background barbers, identical background extras pasted in every panel, copy-pasted room geometry across quadrants',
      'HDR quadrant plastic sheen, over-smoothed multi-panel skin, synthetic AI studio gloss across grid, melted frame borders'
    ];
    if (isSalon && sameToolLock) {
      negs.push('cross-frame tool switching, unexpected clippers or trimmers during razor session, mixed tools across frames');
    } else if (isSalon) {
      negs.push('mixed tools bleeding across panels, leftover shears in blowout panel');
    }
    if (surfaceMode === 'lather_shave') {
      negs.push('scattered long hair clippings on cape during razor beard shave, mixed haircutting debris with shaving foam');
    }
    return negs;
  }

  function getBimanualToolSpec(toolId, opts) {
    const { pronoun = 'his' } = opts || {};
    const p = pronoun === 'her' ? 'her' : 'his';
    const specs = {
      razor: `Straight Razor / Shavette Bimanual Grip: ${p} right (dominant) hand grips ONLY the opened straight razor at the steel shank/pivot (thumb pressed to inner shank, index and middle fingertips flat along top metal spine, ring finger braced lightly under curved tang) with the solid opaque straight steel blade swung open 140°–160° away from the rigid handle behind ${p} knuckles and laid flat at a shallow 25°–30° shaving angle flush against lathered skin (solid steel blade and rigid handle ONLY—zero floating wire loops, zero detached metal rings, zero backwards blade); ${p} left (support) hand rests ONLY two relaxed flat fingertip pads 2–3 cm behind/above the stroke on clean dry skin to pull gentle tension (soft natural wrist—never clawing the ear or hovering stiffly over eyes/forehead).`,
      trimmer: `Cordless T-Blade Trimmer Bimanual Grip: ${p} right hand wraps naturally around the middle cylindrical barrel (four fingers curved cleanly around barrel, thumb resting on top power ridge) with the flat exposed toothed steel T-blade resting flush against the hairline and the rear cord/charging cap extending cleanly behind ${p} wrist (NEVER held upside-down, sideways-jammed, or pinched from the tail end); ${p} left hand either rests calmly or uses two flat relaxed fingertips to gently fold the ear tip forward or brace skin 3 cm clear of the blade (never a hovering claw hand).`,
      clipper: `Cordless Fade Clipper Bimanual Grip: ${p} right hand cradles the clipper barrel firmly around its midsection (thumb braced forward near the upper taper lever/switch, fingers wrapped cleanly underneath) with the toothed blade plate and guard tracking flush up the taper contour and the rear barrel pointing naturally toward ${p} forearm (zero scissors in either hand); ${p} left hand steadies head posture cleanly or gently folds ear tip forward with relaxed flat fingertips.`,
      shaver: `Dual-Foil Electric Shaver Bimanual Grip: ${p} right hand wraps cleanly around the wider chrome foil-shaver housing palm-down with thumb along the front ridge and the oscillating dual-foil mesh head pressed completely flat against bare skin (strictly zero trimmers, clippers, or shears visible in hand); ${p} left hand presses two flat fingertips cleanly downward 3 cm below the foil head to pull skin taut.`,
      shears: `Cutting Shears Bimanual Grip: ${p} right (dominant) hand holds ONLY stainless steel barber shears using authentic Japanese ring grip (thumb tip in top moving finger ring, ring finger in lower stationary ring, pinky curved on tang, index/middle along shank) with pointed steel blades extending cleanly forward; ${p} left (guide) hand clamps ONLY the flat damp/dry hair ribbon taut between extended index and middle fingers with straight soft wrist—strictly NO active comb inside the scissor hand and NO comb obstructing blades.`,
      over_comb_scissor: `Scissor-Over-Comb 3-Layer Bimanual Separation: ${p} left hand holds ONLY one bright ivory-white flat-top barber comb by its handle with teeth lifting a neat 1 cm horizontal shelf of hair tips outward; ${p} right hand holds ONLY one separate pair of gleaming brushed-silver barber shears (thumb and ring finger in rings, blades open in a 30° V aligned parallel along the comb's straight outer spine) snipping ONLY the protruding hair tips—never fused together, zero duplicate combs.`,
      over_comb_clipper: `Clipper-Over-Comb 3-Layer Bimanual Separation: ${p} left hand holds ONLY one bright ivory-white flat-top barber comb by its handle with teeth lifting a crisp horizontal hair shelf outward; ${p} right hand holds ONLY one separate brushed-silver cordless clipper or T-blade trimmer around its barrel with the flat metal blade plate gliding parallel flush along the comb's straight outer spine—never cutting into comb teeth, zero duplicate combs.`,
      comb: `Styling Comb Bimanual Grip: ${p} right hand holds ONLY ONE slim carbon, ivory, or wooden styling comb cleanly by its handle spine gliding teeth smoothly along hair grain, while ${p} left palm/fingertips softly steady the section mid-length without pulling; strictly zero scissors, clippers, or razors in either hand.`,
      spray: `Spray Bottle Prep Bimanual Grip: ${p} right hand holds ONE brushed-aluminum trigger spray bottle upright aimed 15–20 cm from hair with index finger naturally on trigger, while ${p} left hand holds ONLY a single sleek comb or steadies hair lock cleanly—zero cutting tools in either hand.`,
      dryer: `Two-Handed Blowout / Thermal Bimanual Grip: ${p} left hand grips ONLY the round ceramic brush handle (or chase comb) rotating smoothly under a tensioned hair ribbon, while ${p} right hand grips ONLY the pistol-grip hairdryer handle aiming the narrow nozzle downward 5–8 cm above the brush along the hair shaft (or flat-iron tongs cleanly clamping below the comb)—never aimed backward into face, zero scissors or clippers.`,
      duster: `Neck Duster Bimanual Grip: ${p} right hand holds ONLY the ergonomic wooden handle of a wide horsehair neck duster sweeping talc/clippings smoothly down off neck and collar, while ${p} left hand holds the unclipped cape edge neatly—zero blades in hand.`,
      mirror_reveal: `Handheld Reveal Bimanual Grip: ${p} hands hold ONE oval/rectangular framed handheld mirror cleanly by its lower handle or outer frame rim angled behind the client without fingers blocking the mirror face, with zero cutting tools in hand.`,
      makeup_brush: `Makeup Artist Bimanual Grip: ${p} dominant right hand holds ONLY ONE slender brush ferrule like a fine pen at a natural 30°–45° angle with the pinky heel anchored gently against dry upper/outer cheek skin for stability; ${p} left hand rests softly near jawline or holds at most one palette/puff—never two brushes in one hand, never a hovered claw.`,
      tattoo_machine: `Tattoo Machine Bimanual Grip: Gloved right hand grips ONLY one cylindrical rotary tattoo pen cleanly around its sterile grip collar at a steady 45° needle angle into skin with the ulnar palm heel resting lightly on dry un-inked skin; gloved left hand presses flat index/thumb pads 3 cm apart on surrounding skin for uniform stretch—never two machines, reversed grip, or hovering claw.`
    };
    return specs[toolId] || specs.shears;
  }

  function getToolNegatives(toolIds) {
    const ids = Array.isArray(toolIds) ? toolIds : [toolIds];
    const map = {
      razor: 'floating wire loop, detached thin metal loop on cheek, backwards straight razor handle, closed folded razor touching skin, gripping razor by blade edge, rigid hovering claw hand on forehead',
      trimmer: 'upside-down trimmer, backwards trimmer held from tail end, trimmer jammed awkwardly sideways under ear, fused comb and trimmer, two clippers in one hand, hovering claw hand',
      clipper: 'upside-down clipper, backwards clipper held from cord end, fused clipper and comb, floating guards, hovering claw hand',
      shaver: 'fused shaver-trimmer, scissors held alongside foil shaver, backwards foil shaver',
      shears: 'scissors and comb gripped in same hand, fused scissor-comb hybrid, extra scissor finger rings, closed blades pinching fingers, backwards shears, deformed scissor handles',
      over_comb_scissor: 'scissors fused with comb, blades poking through comb teeth, two combs in hand, duplicate comb, backwards scissor rings',
      over_comb_clipper: 'clipper fused into comb teeth, two combs in hand, duplicate comb, blades chewing comb',
      comb: 'scissors sneaking into comb frame, duplicate combs, razor blade on comb',
      spray: 'scissors or clipper sneaking into misting frame, backwards spray bottle',
      dryer: 'hairdryer aimed backward, melted nozzle fused to round brush, scissors held alongside blowdryer',
      duster: 'scissors or razor held alongside neck duster',
      mirror_reveal: 'shears or clippers held alongside handheld mirror, fingers over mirror center',
      makeup_brush: 'two brushes held in same hand, backwards brush ferrule, hovered open claw hand on cheek',
      tattoo_machine: 'two tattoo machines in hand, ungloved needle hand, backwards rotary pen, rigid hovering claw'
    };
    const out = ['swapped left and right wrists, twisted 180-degree forearm, rigid hovering claw fingers, floating limbs'];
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
