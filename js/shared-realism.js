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

  root.AfterglowRealism = {
    getBodyProportionBullet,
    getSkinRealismBullet,
    getHairRealismBullet,
    getDocumentaryPhotoBullet,
    getAntiAiNegatives
  };
})(window);
