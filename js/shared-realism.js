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
      'body reshaping, unrequested slimming, waist pinching, exaggerated hourglass anatomy, elongated limbs',
      'cartoon, anime, 3d render, CGI rendering, CGI plastic skin, over-smoothed waxy skin, digital doll skin, heavy beauty filters, fake studio glamour glow, AI-upscaled face, copy-pasted selfie face, over-sharpened facial features',
      'synthetic hair clumps, wig-like hairline, painted-on scalp part, plastic mannequin hair, uniform CGI hair sheen, fused solid hair helmet',
      'distorted hands, extra fingers, missing fingers, malformed limbs, floating hands, disembodied limbs',
      'stiff stock-photo posing, vacant expression, excessive saturation, oversharpening, fake-looking AI lighting'
    ];
    if (!isAiFace) {
      negs.push('identity drift, unrequested facial feature changes, altered body size or weight');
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
      `Multi-Frame Documentary Continuity (${frameCount} Candid Frames): Shoot each frame as a genuine unretouched candid 35mm photograph in the same real lived-in space, with natural ambient room lighting, authentic skin texture, and clean thin dividers.`
    ];
    if (isSalon && sameToolLock && toolLabel) {
      parts.push(`Keep ONLY ${toolLabel} across every frame, varying camera angle and framing.`);
    } else if (isSalon) {
      parts.push('Keep each single panel focused on one clear action without mixing conflicting tools inside the same panel.');
    }
    if (surfaceMode === 'lather_shave') {
      parts.push('Keep shaving lather on the shaved jawline/neck with a clean cape collar.');
    }
    return parts.join(' ');
  }

  function getMultiFrameNegatives(opts) {
    const { isSalon = false, sameToolLock = false } = opts || {};
    const negs = [
      'duplicated background people, identical poses across frames, plastic skin across panels, melted borders'
    ];
    if (isSalon && sameToolLock) {
      negs.push('switching tools between frames');
    } else if (isSalon) {
      negs.push('multiple conflicting tools held simultaneously inside the same single panel');
    }
    return negs;
  }

  function getBimanualToolSpec(toolId, opts) {
    const { pronoun = 'his' } = opts || {};
    const p = pronoun === 'her' ? 'her' : 'his';
    const specs = {
      razor: `${p} right hand holds an open folding straight razor by its shank with the solid metal blade angled flat along the lathered jawline/neck, while ${p} left fingertips rest gently on the lower chin or neck edge below the mouth to pull light skin tension.`,
      trimmer: `${p} right hand wraps naturally around the middle barrel of the cordless trimmer with the flat steel blade against the hairline, while ${p} left fingertips lightly fold the ear or steady the head.`,
      clipper: `${p} right hand grips the cordless clipper body comfortably with the guard flush against the taper contour, while ${p} left hand steadies posture cleanly.`,
      shaver: `${p} right hand palm-wraps the chrome foil shaver flat against skin while ${p} left fingertips pull mild tension below.`,
      shears: `${p} right hand holds ONLY stainless cutting shears (thumb and ring finger in rings, pinky on tang), while ${p} left hand clamps ONLY the flat hair ribbon between extended index and middle fingers (zero comb in the scissor hand).`,
      over_comb_scissor: `${p} left hand holds ONLY one ivory-white flat-top comb lifting a horizontal hair shelf outward; ${p} right hand holds ONLY separate open brushed-silver barber shears parallel along the comb's outer edge snipping protruding tips.`,
      over_comb_clipper: `${p} left hand holds ONLY one ivory-white flat-top comb lifting a hair shelf outward; ${p} right hand glides ONLY a separate cordless clipper/trimmer flat along the comb's outer edge.`,
      comb: `${p} right hand glides ONLY one slim styling comb smoothly along the hair while ${p} left hand softly anchors mid-lengths.`,
      spray: `${p} right hand holds an aluminum water spray bottle while ${p} left hand combs hair cleanly.`,
      dryer: `${p} left hand rotates a ceramic round brush (or chase comb) under a hair section while ${p} right hand aims the hairdryer downward along the hair shaft.`,
      duster: `${p} right hand sweeps a wooden horsehair neck duster down the neck and collar while ${p} left hand holds the cape edge.`,
      mirror_reveal: `${p} hands hold ONE framed handheld mirror cleanly by its handle or rim behind the client.`,
      makeup_brush: `${p} right hand holds ONE fine makeup brush like a pen with pinky resting lightly on outer cheek; ${p} left hand rests calmly clear of nose and lips.`,
      tattoo_machine: `Gloved right hand grips ONE rotary tattoo pen around its sterile collar with palm braced on dry skin; gloved left fingers stretch surrounding skin flat.`,
      stencil_pen: `Gloved right hand holds a purple thermal transfer sheet flat against the skin while gloved left fingertips align the edge cleanly along natural anatomy.`,
      tattoo_wipe: `Gloved right hand sweeps a folded damp green-soap sterile cloth gently across fresh ink while gloved left hand steadies the limb comfortably.`,
      gua_sha: `${p} right hand holds ONE smooth stone gua sha tool flat at a gentle 15-degree angle gliding along the jawline while ${p} left fingertips anchor light skin tension near the chin.`,
      hot_towel: `Both of ${p} hands cradle and press a steaming folded white cotton herbal towel gently along the client's cheeks and jawline, leaving the breathing area comfortable.`,
      facial_brush: `${p} right hand holds ONE soft wooden-handle facial brush or applicator while ${p} left hand lightly supports the chair headrest or towel edge.`,
      focus_mitts: `Both of ${p} hands wear securely strapped leather boxing focus mitts held at chest/shoulder height, elbows tucked cleanly with athletic braced stance as the client strikes.`,
      stopwatch: `${p} right hand holds a matte stopwatch or phone timer near waist height while ${p} left hand gestures an encouraging form cue with natural grounded posture.`,
      champi_hands: `Both of ${p} bare oil-sheened hands work rhythmically across the scalp and crown using open fingertips and gentle palm pressure (zero cutting tools, zero scissors, zero razor).`,
      shampoo_hands: `Both of ${p} bare wet hands cradle and gently massage soothing shampoo lather through the soaked hair at the washbasin (zero cutting tools, zero dry brushes).`,
      alum_block: `${p} right hand glides ONE translucent damp potassium alum stone gently across freshly shaved skin while ${p} left fingertips steady surrounding skin tension (zero razor blade or scissors).`,
      steam_towel_nape: `Both of ${p} hands press and wrap a warm steaming folded white cotton towel smoothly along the back of the neck and shoulders.`,
      safety_razor_body: `${p} right hand grips ONE classic chrome double-edge safety razor flat against lightly damp or thin-gel skin while ${p} left fingertips pull gentle surrounding skin tension (no thick facial beard foam unless requested).`,
      eyebrow_shavette: `${p} right hand guides ONE slim precision eyebrow shavette gently along the brow arch contour while ${p} left fingertips pull the temple skin taut cleanly clear of the eye.`,
      flame_wand: `${p} right hand flicks ONE slim Turkish cotton flame wand briskly in short controlled passes clear of the scalp hair while ${p} left hand shields the upper ear safely.`,
      lip_brush: `${p} right hand holds ONE fine tapered lip tint brush like a pen applying color cleanly along the lip line while ${p} left hand rests calmly clear of the face.`,
      section_clips: `${p} hands cleanly lift a parted hair ribbon and fasten ONE hinged salon duckbill or butterfly sectioning clip near the crown (zero cutting shears in hand).`,
      color_brush: `${p} right hand sweeps ONE flat bristle salon tint brush evenly along an isolated hair strand over a foil sheet while ${p} left hand supports the foil or tail-comb cleanly.`
    };
    return Object.prototype.hasOwnProperty.call(specs, toolId) ? specs[toolId] : '';
  }

  function getToolNegatives(toolIds) {
    const ids = Array.isArray(toolIds) ? toolIds : [toolIds];
    const map = {
      razor: 'floating wire loop, backwards razor handle, hand covering nose or mouth',
      trimmer: 'upside-down trimmer, fused comb and trimmer',
      clipper: 'upside-down clipper, fused clipper and comb',
      shaver: 'scissors with foil shaver, backwards foil shaver',
      shears: 'scissors and comb in same hand, fused scissor-comb hybrid, deformed shears',
      over_comb_scissor: 'scissors fused with comb, blades poking through comb teeth, duplicate combs',
      over_comb_clipper: 'clipper fused into comb teeth, duplicate combs',
      comb: 'scissors sneaking into comb frame, duplicate combs',
      spray: 'scissors in misting frame',
      dryer: 'hairdryer aimed backward, scissors held with blowdryer',
      duster: 'scissors held with neck duster',
      mirror_reveal: 'shears held with handheld mirror',
      makeup_brush: 'two brushes in same hand',
      tattoo_machine: 'two tattoo machines, ungloved needle hand',
      stencil_pen: 'warped stencil paper, smeared ink blobs, ungloved hands',
      tattoo_wipe: 'ungloved hands wiping fresh ink, blood splatter',
      gua_sha: 'broken stone tool, two gua sha tools fused together',
      hot_towel: 'suffocating towel covering full face harshly, dry wrinkled rag',
      facial_brush: 'duplicate brushes fused in one hand',
      focus_mitts: 'fused boxing mitts, backwards gloves, floating pads',
      stopwatch: 'gibberish timer numbers, extra fingers gripping phone',
      champi_hands: 'scissors or shears during head massage, cutting tools during champi',
      shampoo_hands: 'scissors or clippers in wash basin, dry hairdryer over running water',
      alum_block: 'open razor blade fused to alum stone, heavy white shaving foam over alum block',
      steam_towel_nape: 'burning flames on towel, scissors held with hot towel',
      safety_razor_body: 'jawline razor angle on body skin, thick facial beard lather on bare underarms',
      eyebrow_shavette: 'blade poking eyeball, fused tweezers and shavette',
      flame_wand: 'hair catching fire, open roaring flames near scalp',
      lip_brush: 'scissors or barber razor near lips, smudged clown lipstick',
      section_clips: 'cutting shears while only clipping hair, tangled floating clips',
      color_brush: 'cutting scissors held with tint brush, paint splattered across face'
    };
    const out = ['floating limbs, hovering claw fingers'];
    ids.forEach(id => {
      if (Object.prototype.hasOwnProperty.call(map, id)) out.push(map[id]);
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
