/**
 * Afterglow Studio Suite — Selective Reference Feature Transfer & AI Face Generation Engine
 * Shared universal module across all 11 studio applications:
 * photoshoot.html, salon.html, tattoo.html, makeup_spa.html, video.html, storyboard.html, romance.html
 */

(function(root) {
  'use strict';

  // Feature metadata
  const FEATURES = {
    haircut: {
      id: 'haircut',
      label: 'Hairstyle & Cut',
      icon: '💇‍♀️',
      desc: 'Replicate exact haircut, parting, length & silhouette from reference'
    },
    hairTexture: {
      id: 'hairTexture',
      label: 'Hair Texture',
      icon: '🧬',
      desc: 'Preserve natural hair strand thickness, follicle density & organic finish'
    },
    hairColor: {
      id: 'hairColor',
      label: 'Hair Color',
      icon: '🎨',
      desc: 'Replicate exact hair color, tones, and highlights from reference'
    },
    wardrobe: {
      id: 'wardrobe',
      label: 'Clothes & Wardrobe',
      icon: '👗',
      desc: 'Faithfully replicate clothing cut, garments, fabric & styling from reference'
    },
    makeup: {
      id: 'makeup',
      label: 'Makeup Styling',
      icon: '💄',
      desc: 'Replicate makeup, lip tone, eyeliner & skin finish from reference'
    },
    accessories: {
      id: 'accessories',
      label: 'Accessories & Jewelry',
      icon: '💎',
      desc: 'Preserve signature jewelry, piercings & accessories from reference'
    },
    pose: {
      id: 'pose',
      label: 'Pose & Stance',
      icon: '🧘',
      desc: 'Mirror exact body pose, shoulder angle & stance from reference'
    },
    background: {
      id: 'background',
      label: 'Setting & Background',
      icon: '🏛️',
      desc: 'Maintain exact background environment & setting from reference'
    }
  };

  const EXPRESSION_OVERRIDES = {
    override_studio: {
      id: 'override_studio',
      label: '✦ Studio Choice (Override Ref)',
      posePhrase: '',
      directive: 'Preserve her facial bone structure and recognizable identity ONLY—strictly DO NOT copy the reference photo\'s facial expression, eye direction, downward gaze, or head tilt; re-pose her head and eyes to match the studio\'s requested expression and gaze naturally.',
      negs: 'copied reference expression, locked selfie gaze, looking down at phone, identical facial expression to reference, identical head tilt from reference'
    },
    direct_gaze: {
      id: 'direct_gaze',
      label: '👁️ Direct Confident Gaze',
      posePhrase: 'looking directly into the camera lens with confident, relaxed eyes and natural composed lips',
      directive: 'Override the reference photo\'s expression, head tilt, and downward gaze completely: render her looking directly into the camera lens with confident, relaxed eyes and natural composed lips.',
      negs: 'copied reference expression, looking down at phone, averted selfie gaze, identical facial expression to reference'
    },
    candid_laugh: {
      id: 'candid_laugh',
      label: '😊 Genuine Candid Laugh',
      posePhrase: 'a warm, genuine mid-laugh expression with natural eye crinkles, soft cheek lift, and relaxed unforced joy',
      directive: 'Override the reference photo\'s expression, head tilt, and downward gaze completely: render a warm, genuine mid-laugh expression with natural eye crinkles, soft cheek lift, and relaxed unforced joy.',
      negs: 'copied reference expression, stiff closed-mouth selfie smirk, looking down at phone, averted selfie gaze'
    },
    soft_smile: {
      id: 'soft_smile',
      label: '😌 Soft Closed-Lip Smile',
      posePhrase: 'a calm, subtle closed-lip smile with relaxed brow and warm natural eyes looking toward the camera',
      directive: 'Override the reference photo\'s expression, head tilt, and downward gaze completely: render her looking toward the camera with a calm, subtle closed-lip smile, relaxed brow, and warm natural eyes.',
      negs: 'copied reference expression, exaggerated grin, looking down at phone, averted selfie gaze'
    },
    editorial_poise: {
      id: 'editorial_poise',
      label: '😐 Serious Editorial Poise',
      posePhrase: 'a calm, composed high-fashion editorial expression with relaxed jaw, neutral softly closed lips, and steady direct gaze',
      directive: 'Override the reference photo\'s expression, head tilt, and downward gaze completely: render a calm, composed high-fashion editorial expression with relaxed jaw, neutral softly closed lips, and a steady gaze toward the lens.',
      negs: 'copied reference expression, casual selfie smirk, looking down at phone, averted selfie gaze'
    },
    playful_smirk: {
      id: 'playful_smirk',
      label: '😏 Playful Smirk',
      posePhrase: 'a playful, self-assured smirk looking toward the camera with a slight knowing raise of one eyebrow',
      directive: 'Override the reference photo\'s expression, head tilt, and downward gaze completely: render her looking toward the camera with a playful, self-assured smirk and a slight knowing raise of one eyebrow (not looking down like the selfie).',
      negs: 'copied reference expression, flat neutral face, looking down at phone, averted selfie gaze, identical facial expression to reference'
    },
    keep_ref: {
      id: 'keep_ref',
      label: '📷 Keep Reference Expression',
      posePhrase: '',
      directive: 'Faithfully preserve the natural facial expression and gaze from the reference photo.',
      negs: ''
    }
  };

  // Fresh AI Face Archetypes for breaking reference face latent pull
  const FACE_ARCHETYPES = {
    auto: {
      id: 'auto',
      label: '✨ Auto Distinct',
      shortLabel: 'Auto Distinct',
      tokens: 'distinct high-fashion bone structure with defined cheekbones, sculpted facial anatomy with piercing almond eyes and refined eyelids, slender straight nose bridge with crisp defined tip, sculpted neutral lips with sharp Cupid\'s bow, and a clean tapered architectural jawline'
    },
    chiseled: {
      id: 'chiseled',
      label: '💎 Chiseled / Editorial',
      shortLabel: 'Chiseled',
      tokens: 'chiseled architectural bone structure with sharp prominent high cheekbones, elongated piercing almond eyes with lifted outer corners, narrow straight razor-defined nose bridge, sculpted architectural lips with sharp Cupid\'s bow, deep defined hollow cheek contours, and a razor-sharp editorial jawline'
    },
    soft_oval: {
      id: 'soft_oval',
      label: '🌸 Soft Oval / Almond Eyes',
      shortLabel: 'Soft Oval',
      tokens: 'classic soft oval facial silhouette with a gentle rounded jawline, harmonious facial geometry, luminous almond eyes with soft natural eyelids, slender gently sloping nose bridge with petite tip, petal-soft balanced lips with defined Cupid\'s bow, and a soft naturally rounded feminine chin'
    },
    heart: {
      id: 'heart',
      label: '💖 Heart-Shaped',
      shortLabel: 'Heart-Shaped',
      tokens: 'distinct heart-shaped face with a delicate tapered chin, high arched brows, radiant expressive wide doe eyes with lifted outer corners, delicate petite nose with narrow bridge and small refined tip, plush lips with heart-peaked Cupid\'s bow, and wide prominent high cheekbones tapering to a dainty chin'
    },
    square: {
      id: 'square',
      label: '🏛️ Square Runway',
      shortLabel: 'Square Runway',
      tokens: 'bold high-fashion square jawline with clean angular bone structure, commanding architectural geometry, intense deep-set almond eyes, strong straight nose bridge with uniform width, crisp defined lips, and structured flat cheek planes with clean bilateral jaw angles'
    },
    round: {
      id: 'round',
      label: '✨ Round Soft',
      shortLabel: 'Round Soft',
      tokens: 'youthful soft rounded facial contours, gently curved jawline, bright expressive eyes, short petite nose with gentle low bridge and soft rounded tip, natural plush lips with soft curving Cupid\'s bow, and supple rounded cheek planes'
    },
    diamond: {
      id: 'diamond',
      label: '💠 Diamond Sculpted',
      shortLabel: 'Diamond',
      tokens: 'diamond-shaped facial contour with narrow forehead, prominent wide cheekbones, dramatic slanted feline almond eyes with winged outer corners, slender high-contrast nose bridge with sculpted tapered tip, sharply contoured lips with sharp Cupid\'s bow, and a sharp narrow triangular V-line chin'
    }
  };

  // Field mapping across all studios
  const FIELD_FEATURE_MAP = {
    haircut: [
      'hair', 'salonHaircut', 'tattooHair', 'prepHair', 'vidHair', 'sbHair', 'romanceHair', 'gymHair',
      'beachHair', 'tfAfterHair',
      'hairCategory', 'salonHairCategory', 'tattooHairCategory', 'prepHairCategory',
      'vidHairCategory', 'sbHairCategory', 'romanceHairCategory', 'gymHairCategory',
      'beachHairCategory', 'tfHairCategory',
      'hairFaceCoverage', 'salonFaceHairCoverage', 'tattooHairFaceCoverage', 'prepHairFaceCoverage',
      'vidHairFaceCoverage', 'gymHairFaceCoverage', 'beachHairFaceCoverage', 'tfHairFaceCoverage', 'romanceHairFaceCoverage',
      'fringe', 'parting', 'hairLength', 'hairVolume', 'gymHairRestraint', 'prepHairHold', 'tfBeforeHairState'
    ],
    hairTexture: [
      'hairTexture', 'salonHairTexture'
    ],
    hairColor: [
      'hairColor', 'hairColorTechnique', 'sbHairColor'
    ],
    wardrobe: [
      'outfit', 'outfitCategory', 'topCategory', 'topPiece', 'bottomCategory', 'bottomPiece',
      'midriffStyling', 'outfitFit', 'palette', 'fabric', 'neckline', 'sleeves', 'layering',
      'prepOutfit', 'prepOutfitCategory',
      'vidOutfit', 'vidOutfitCategory',
      'sbOutfit', 'sbOutfitCategory',
      'romanceOutfit', 'romanceOutfitCategory',
      'gymOutfit',
      'beachOutfit', 'beachOutfitCategory',
      'tfAfterOutfit', 'tfOutfitCategory'
    ],
    makeup: [
      'makeup', 'lipLook', 'eyeLook', 'eyeColor', 'browStyle', 'complexion',
      'prepLipLook', 'prepEyeDetail', 'prepSkinFinish',
      'romanceMakeup', 'tfAfterMakeup'
    ],
    accessories: [
      'accessories', 'eyewear', 'bag'
    ],
    pose: [
      'pose', 'poseCategory', 'tattooPose', 'gesture',
      'salonChairPose', 'salonBarberPose', 'salonStoolModelPosture', 'salonStandingPose',
      'prepPose', 'vidFacialMicroMotion',
      'gymMovement', 'gymPhase', 'tfRevealPose'
    ],
    background: [
      'background', 'sceneCategory', 'placeDetail',
      'salonVenue', 'salonVenueCategory', 'salonDesign',
      'tattooLocation', 'tattooLocationCategory',
      'prepLocation', 'prepLocationCategory',
      'vidEnvironment', 'sbVenue', 'sbColorGrade',
      'romanceSceneType',
      'gymVenue', 'gymVenueCategory', 'gymAtmosphere', 'gymArchitecture',
      'beachVenue', 'beachVenueCategory', 'tfVenue'
    ]
  };

  // Global state
  const state = {
    faceMode: 'reference', // 'reference' | 'ai_generated'
    expressionOverride: 'override_studio',
    faceSynthesisMode: 'unrelated', // 'unrelated' | 'sibling' | 'reimagined'
    faceArchetype: 'auto', // 'auto' | 'chiseled' | 'soft_oval' | 'heart' | 'square' | 'round' | 'diamond'
    divergenceIntensity: 'distinct', // 'distinct' | 'dramatic'
    customFaceTraits: '',
    features: {
      haircut: false,
      hairTexture: false,
      hairColor: false,
      wardrobe: false,
      makeup: false,
      accessories: false,
      pose: false,
      background: false
    }
  };

  // Listeners
  const listeners = new Set();

  function updateHeaderSessionPill() {
    if (typeof document === 'undefined') return;
    const host = document.querySelector('.top-meta') || document.querySelector('#atelierCmdBar .atelier-cmd-left');
    if (!host) return;
    let pill = document.getElementById('afterglowFaceStatusPill');
    if (!pill) {
      pill = document.createElement('span');
      pill.id = 'afterglowFaceStatusPill';
      pill.className = 'pill';
      host.appendChild(pill);
    } else if (pill.parentElement !== host) {
      host.appendChild(pill);
    }
    const isAi = (state.faceMode === 'ai_generated');
    const activeFeats = Object.keys(state.features).filter(k => state.features[k]);
    const isHairOnly = isAi && activeFeats.length > 0 && activeFeats.every(f => ['haircut', 'hairTexture', 'hairColor'].includes(f));

    pill.classList.remove('ag-face-pill-ai', 'ag-face-pill-ref');
    pill.style.background = '';
    pill.style.borderColor = '';
    pill.style.color = '';

    if (isHairOnly) {
      pill.innerHTML = '<span class="ag-face-pill-icon" aria-hidden="true">✨</span><span class="ag-face-pill-label"> Hair-Only Transfer · Face Decoupled</span>';
      pill.classList.add('ag-face-pill-ai');
      pill.title = 'AI Fresh Face mode active with hair attributes only. Reference face is completely decoupled with zero identity retention.';
    } else if (isAi) {
      pill.innerHTML = `<span class="ag-face-pill-icon" aria-hidden="true">✨</span><span class="ag-face-pill-label"> AI Fresh Face Active (${activeFeats.length} ref item${activeFeats.length === 1 ? '' : 's'})</span>`;
      pill.classList.add('ag-face-pill-ai');
      pill.title = 'AI Fresh Face mode active. Face and identity are newly synthesized autonomously.';
    } else {
      pill.innerHTML = '<span class="ag-face-pill-icon" aria-hidden="true">👤</span><span class="ag-face-pill-label"> Reference Face Active</span>';
      pill.classList.add('ag-face-pill-ref');
      pill.title = 'Reference Face mode active. Preserves facial identity from reference image.';
    }
  }

  function notify() {
    updateHeaderSessionPill();
    listeners.forEach(cb => {
      try { cb(state); } catch (e) { console.error('RefPicker listener error:', e); }
    });
  }

  function getFaceMode() {
    return state.faceMode;
  }

  function getExpressionOverride() {
    return state.expressionOverride || 'override_studio';
  }

  function setExpressionOverride(val) {
    if (val in EXPRESSION_OVERRIDES) {
      state.expressionOverride = val;
      save();
      notify();
    }
  }

  function setFaceMode(mode) {
    if (mode === 'ai_generated' || mode === 'reference') {
      state.faceMode = mode;
      save();
      notify();
    }
  }

  function getFaceSynthesisMode() {
    return state.faceSynthesisMode;
  }

  function setFaceSynthesisMode(mode) {
    if (['unrelated', 'sibling', 'reimagined'].includes(mode)) {
      state.faceSynthesisMode = mode;
      save();
      notify();
    }
  }

  function getFaceArchetype() {
    return state.faceArchetype;
  }

  function setFaceArchetype(arch) {
    if (arch in FACE_ARCHETYPES) {
      state.faceArchetype = arch;
      save();
      notify();
    }
  }

  function getDivergenceIntensity() {
    return state.divergenceIntensity || 'distinct';
  }

  function setDivergenceIntensity(intensity) {
    if (intensity === 'distinct' || intensity === 'dramatic') {
      state.divergenceIntensity = intensity;
      save();
      notify();
    }
  }

  function getDivergenceLevel() {
    return state.faceSynthesisMode === 'unrelated' ? 'maximum' : 'distinct';
  }

  function setDivergenceLevel(lvl) {
    setFaceSynthesisMode(lvl === 'maximum' ? 'unrelated' : 'sibling');
  }

  function getCustomFaceTraits() {
    return state.customFaceTraits;
  }

  function setCustomFaceTraits(str) {
    state.customFaceTraits = str || '';
    save();
    notify();
  }

  function isFeatureInherited(key) {
    return !!state.features[key];
  }

  function setFeature(key, val) {
    if (key in state.features) {
      state.features[key] = !!val;
      save();
      notify();
    }
  }

  function toggleFeature(key) {
    if (key in state.features) {
      state.features[key] = !state.features[key];
      save();
      notify();
      return state.features[key];
    }
    return false;
  }

  function getFeatureForField(fieldId) {
    if (!fieldId) return null;
    for (const [feat, fieldList] of Object.entries(FIELD_FEATURE_MAP)) {
      if (fieldList.includes(fieldId)) return feat;
    }
    return null;
  }

  function isFieldLocked(fieldId) {
    if (!fieldId) return false;
    for (const [feat, fieldList] of Object.entries(FIELD_FEATURE_MAP)) {
      if (state.features[feat] && fieldList.includes(fieldId)) {
        return true;
      }
    }
    return false;
  }

  function resetAll() {
    state.faceMode = 'reference';
    state.expressionOverride = 'override_studio';
    state.faceSynthesisMode = 'unrelated';
    state.faceArchetype = 'auto';
    state.divergenceIntensity = 'distinct';
    state.customFaceTraits = '';
    Object.keys(state.features).forEach(k => { state.features[k] = false; });
    save();
    notify();
  }

  function applyPreset(presetKey) {
    switch(presetKey) {
      case 'original_look_fresh_face':
        state.faceMode = 'ai_generated';
        state.faceSynthesisMode = 'unrelated';
        state.faceArchetype = 'auto';
        state.divergenceIntensity = 'distinct';
        Object.keys(state.features).forEach(k => { state.features[k] = true; });
        break;
      case 'retain_full_reference':
        state.faceMode = 'reference';
        Object.keys(state.features).forEach(k => { state.features[k] = true; });
        break;
      case 'keep_hair':
        state.faceMode = 'reference';
        Object.keys(state.features).forEach(k => { state.features[k] = (k === 'haircut'); });
        break;
      case 'keep_clothes':
        state.faceMode = 'reference';
        Object.keys(state.features).forEach(k => { state.features[k] = (k === 'wardrobe'); });
        break;
      case 'keep_hair_clothes':
        state.faceMode = 'reference';
        Object.keys(state.features).forEach(k => { state.features[k] = (k === 'haircut' || k === 'wardrobe'); });
        break;
      case 'ai_face_hair':
        state.faceMode = 'ai_generated';
        state.faceSynthesisMode = 'unrelated';
        state.faceArchetype = 'auto';
        state.divergenceIntensity = 'distinct';
        Object.keys(state.features).forEach(k => { state.features[k] = (k === 'haircut'); });
        break;
      case 'ai_face_hair_only':
      case 'ai_face_hair_bundle':
        state.faceMode = 'ai_generated';
        state.faceSynthesisMode = 'unrelated';
        state.faceArchetype = 'auto';
        state.divergenceIntensity = 'dramatic';
        Object.keys(state.features).forEach(k => { state.features[k] = (k === 'haircut' || k === 'hairTexture' || k === 'hairColor'); });
        break;
      case 'ai_face_clothes':
        state.faceMode = 'ai_generated';
        state.faceSynthesisMode = 'unrelated';
        state.faceArchetype = 'auto';
        state.divergenceIntensity = 'distinct';
        Object.keys(state.features).forEach(k => { state.features[k] = (k === 'wardrobe'); });
        break;
      case 'ai_face_hair_clothes':
        state.faceMode = 'ai_generated';
        state.faceSynthesisMode = 'unrelated';
        state.faceArchetype = 'auto';
        state.divergenceIntensity = 'distinct';
        Object.keys(state.features).forEach(k => { state.features[k] = (k === 'haircut' || k === 'wardrobe'); });
        break;
      case 'reset':
      default:
        resetAll();
        return;
    }
    save();
    notify();
  }

  let saveTimer = null;

  function scheduleSave(customKey) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      save(customKey);
    }, 250);
  }

  function save(customKey) {
    clearTimeout(saveTimer);
    saveTimer = null;
    try {
      const k = customKey || 'afterglow_ref_picker_v1';
      localStorage.setItem(k, JSON.stringify(state));
    } catch (e) {}
  }

  function load(customKey) {
    try {
      const k = customKey || 'afterglow_ref_picker_v1';
      const raw = localStorage.getItem(k);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && typeof d === 'object') {
          if (d.faceMode === 'ai_generated' || d.faceMode === 'reference') {
            state.faceMode = d.faceMode;
          }
          if (d.expressionOverride && d.expressionOverride in EXPRESSION_OVERRIDES) {
            state.expressionOverride = d.expressionOverride;
          }
          if (d.faceArchetype && d.faceArchetype in FACE_ARCHETYPES) {
            state.faceArchetype = d.faceArchetype;
          }
          if (d.divergenceIntensity === 'distinct' || d.divergenceIntensity === 'dramatic') {
            state.divergenceIntensity = d.divergenceIntensity;
          }
          if (['unrelated', 'sibling', 'reimagined'].includes(d.faceSynthesisMode)) {
            state.faceSynthesisMode = d.faceSynthesisMode;
          } else if (d.divergenceLevel === 'maximum') {
            state.faceSynthesisMode = 'unrelated';
          } else if (d.divergenceLevel === 'distinct') {
            state.faceSynthesisMode = 'sibling';
          }
          if (typeof d.customFaceTraits === 'string') {
            state.customFaceTraits = d.customFaceTraits;
          }
          if (d.features && typeof d.features === 'object') {
            Object.keys(state.features).forEach(feat => {
              if (feat in d.features) state.features[feat] = !!d.features[feat];
            });
          }
          notify();
        }
      }
    } catch (e) {}
  }

  function isFieldInherited(fieldId) {
    const feat = getFeatureForField(fieldId);
    return feat ? !!state.features[feat] : false;
  }

  function getInheritedFieldText(keyOrField, defaultVal) {
    let feat = keyOrField;
    if (!(feat in FEATURES)) {
      feat = getFeatureForField(keyOrField);
    }
    if (!feat || !state.features[feat]) {
      return defaultVal !== undefined ? defaultVal : '';
    }
    const isAi = (state.faceMode === 'ai_generated');
    switch (feat) {
      case 'haircut':
        return isAi
          ? 'Recreate the same haircut silhouette, length, parting, and cut as a fresh hairstyle on this newly synthesized model, using the source only as a hairstyle guide (hair strands and fiber boundaries only; never copy the head, face, skin, or facial features).'
          : 'Faithfully retain and replicate the exact original haircut silhouette, length, parting, and cut directly from the reference photo (strictly do not substitute with custom haircuts).';
      case 'hairTexture':
        return isAi
          ? 'Recreate the natural hair strand texture, thickness, follicle density, and organic wave/curl pattern as fresh hair on this newly synthesized model, using the source only as a texture guide (never copy the head, face, or skin).'
          : 'Faithfully retain the authentic natural hair strand texture, thickness, follicle density, and organic wave/curl pattern directly from the reference photo.';
      case 'hairColor':
        return isAi
          ? 'Recreate the hair color, undertones, and highlights as fresh hair color on this newly synthesized model, using the source only as a color guide (never copy the head, face, or skin).'
          : 'Match the exact original hair color, undertones, and highlights from the reference photo.';
      case 'wardrobe':
        return 'Faithfully retain and replicate the exact original wardrobe, garments, tailoring, fabric weave, and color scheme worn in the reference photo (strictly do not substitute with custom garments).';
      case 'makeup':
        return isAi
          ? 'Apply natural cosmetic makeup styling featuring neutral tones, subtle eyeliner, and natural soft-skin lip texture with zero heavy gloss tailored specifically to this newly synthesized model\'s unique facial anatomy, independent of the reference person\'s facial features (without copying the reference subject\'s lips, eye shape, or facial structure).'
          : 'Faithfully retain the exact original makeup styling, lip shade, eyeliner, and cosmetic skin finish from the reference photo.';
      case 'accessories':
        return isAi
          ? 'Style contemporary jewelry harmonized with the wardrobe (earrings and delicate accents), fitted naturally onto this new model\'s distinct proportions (strictly do not copy nose piercings, facial jewelry, or facial marks from the reference photo).'
          : 'Faithfully retain all signature jewelry, piercings, earrings, and accessories visible in the reference photo.';
      case 'pose':
        return isAi
          ? 'Faithfully mirror the subject\'s body posture and stance from the reference photo, while positioning this newly synthesized model\'s head and neck naturally with independent facial orientation (distinct head angle and independent jawline posture; zero facial identity transfer).'
          : 'Faithfully mirror the subject\'s exact original body pose, shoulder orientation, head angle, and stance from the reference photo.';
      case 'background':
        return 'Faithfully maintain the exact original background environment, room setting, and architectural ambiance from the reference photo.';
      default:
        return defaultVal !== undefined ? defaultVal : '';
    }
  }

  const escapeHtml = (str) => root.AfterglowUtils.escapeHtml(str);

  // Generate prompt directives
  function getPromptDirectives(opts = {}) {
    const isAiFace = (state.faceMode === 'ai_generated');
    const activeFeats = Object.keys(state.features).filter(k => state.features[k]);
    const hasAnyFeature = activeFeats.length > 0;
    const isHairOnlySelection = isAiFace && hasAnyFeature && activeFeats.every(f => ['haircut', 'hairTexture', 'hairColor'].includes(f));
    const studio = opts.studio || 'photoshoot';
    const isFemaleModelBarber = !!opts.isFemaleModelBarber;
    const veilTier = opts.veilTier || '0';
    const obfuscMode = opts.obfuscMode || 'none';
    const shouldHideFaceDetails = !!opts.hideEyes || ['65_70', '80_85', '95_100'].includes(veilTier) || (obfuscMode && obfuscMode !== 'none' && obfuscMode !== 'hair_veil');

    // Header prefix
    let headerPrefix = '';
    if (isAiFace) {
      if (state.faceSynthesisMode === 'sibling') {
        headerPrefix = activeFeats.length === 8
          ? 'AI SIBLING VARIATION FACE WITH FULL REFERENCE LOOK RETENTION'
          : (hasAnyFeature ? 'AI SIBLING VARIATION FACE WITH SELECTIVE REFERENCE TRANSFER' : 'AI SIBLING VARIATION FACE & AUTONOMOUS STYLING');
      } else if (state.faceSynthesisMode === 'reimagined') {
        headerPrefix = activeFeats.length === 8
          ? 'AI RE-IMAGINED EDITORIAL FACE WITH FULL REFERENCE LOOK RETENTION'
          : (hasAnyFeature ? 'AI RE-IMAGINED EDITORIAL FACE WITH SELECTIVE REFERENCE TRANSFER' : 'AI RE-IMAGINED EDITORIAL FACE & AUTONOMOUS STYLING');
      } else {
        headerPrefix = activeFeats.length === 8
          ? 'AI-GENERATED FACE WITH FULL REFERENCE LOOK RETENTION'
          : (hasAnyFeature ? 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER' : 'AI-GENERATED FACE & AUTONOMOUS STYLING');
      }
    } else {
      headerPrefix = (activeFeats.length === 8)
        ? 'FULL REFERENCE LOOK & IDENTITY GUIDED PORTRAIT'
        : 'REFERENCE-IMAGE GUIDED PORTRAIT';
    }

    const primaryBullets = [];
    const negativeAdditions = [];
    let frontLoadedSubject = '';

    if (isAiFace) {
      const arch = FACE_ARCHETYPES[state.faceArchetype] || FACE_ARCHETYPES.auto;
      const isDramatic = (state.divergenceIntensity === 'dramatic');
      const DEFAULT_DISTINCT_TRAITS = 'natural everyday facial contours, subtle organic brow asymmetry, authentic under-eye and cheek skin texture, and natural jawline';
      const customTraits = state.customFaceTraits
        ? ` Unique distinguishing facial details: ${state.customFaceTraits}.`
        : ` Distinct individual facial landmarks: ${DEFAULT_DISTINCT_TRAITS}.`;

      // Multimodal natural-language instruction for vision models (addresses uploaded photo directly)
      const scopeLabels = activeFeats.map(k => FEATURES[k]?.label || k);
      const multimodalScope = isHairOnlySelection
        ? 'hairstyle, hair texture, and hair color'
        : (hasAnyFeature ? `selected styling attributes (${scopeLabels.join(', ')}) — and body pose geometry only if Pose & Stance is selected` : 'non-facial styling and posture');

      // The single most important instruction in the whole app. Image models are
      // trained to treat an uploaded portrait as an identity reference, so this has
      // to outrank every styling instruction and be repeated at the end of prompts.
      const faceNoveltyPriority = state.faceSynthesisMode === 'sibling'
        ? `HARD PRIORITY #1 — DISTINCT SISTER FACE: The finished image must show a visibly distinct biological sister, NOT an identical twin or clone of the reference. Alter her jawline, eye contour, nose bridge, and lip proportions.`
        : state.faceSynthesisMode === 'reimagined'
          ? `HARD PRIORITY #1 — HIGH-FASHION FACIAL REMODELING: Structurally remodel the face into a sculpted runway supermodel with elevated cheekbones, chiseled jawline, and editorial proportions rather than copying a casual snapshot.`
          : `HARD PRIORITY #1 — NEW FACE OVERRIDES ALL: The finished image must show a brand-new person who is NOT recognizable as the reference. This is not an image edit, face swap, character-reference, or identity-transfer task. If applying the reference hairstyle would cause the reference face to reappear, ignore the reference image entirely and synthesize the subject from this text alone; facial novelty outranks exact hair, wardrobe, pose, and scene fidelity.`;

      const modeLabel = state.faceSynthesisMode === 'sibling'
        ? 'visibly distinct biological sister'
        : state.faceSynthesisMode === 'reimagined'
          ? 'high-fashion sculpted editorial re-imagination'
          : 'COMPLETELY DIFFERENT stranger';
      const multimodalDirective = `[REFERENCE IMAGE USAGE DIRECTIVE: ${faceNoveltyPriority} ASSET ROLE: INANIMATE STYLING SWATCH ONLY. The uploaded photo is provided EXCLUSIVELY for ${multimodalScope}. CAMERA & FRAMING OVERRIDE: Ignore the reference photo's original camera angle, crop, and perspective; re-shoot from the exact camera angle and framing specified below. STRICTLY DO NOT copy, preserve, or replicate the face, facial features, expression, or facial identity of the person in the photo. Treat her face as fully redacted: do not use her facial pixels, facial identity embedding, character-reference lock, or face crop as a starting point. Synthesize a ${modeLabel} with an independent facial phenotype: ${arch.tokens}, neutral closed lips (zero visible teeth), and zero nose jewelry. Build the new face from an independent anatomical specification so no eye spacing, brow arch, nose length or width, lip shape, jaw angle, cheekbone placement, face width, or skin-tone pattern matches the reference—if a side-by-side comparison shows facial resemblance, the generation has failed.]`;

      const photoSkinCue = 'captured on a 35mm DSLR camera as an unretouched candid real-life photograph with visible skin micro-pores, natural tonal variation, fine vellus hair, and authentic ambient light (zero plastic or airbrushed CGI skin)';
      if (state.faceSynthesisMode === 'sibling') {
        frontLoadedSubject = `${multimodalDirective}\nA completely distinct female model, biological sister with unique personal facial architecture, ${arch.tokens}, neutral closed lips, calm composed gaze, zero visible teeth, ${photoSkinCue}.`;
      } else if (state.faceSynthesisMode === 'reimagined') {
        frontLoadedSubject = `${multimodalDirective}\nEditorial portrait with distinct remodeled facial architecture, ${arch.tokens}, neutral closed lips, calm composed gaze, zero visible teeth, ${photoSkinCue}.`;
      } else {
        frontLoadedSubject = `${multimodalDirective}\nAn entirely new female model, completely distinct individual woman, independent facial architecture, fresh unique person, ${arch.tokens}, closed mouth, neutral relaxed lips, calm composed gaze, zero visible teeth, ${photoSkinCue}.`;
      }

      if (state.faceSynthesisMode === 'sibling') {
        // Sibling Variation: Biological sister with mandatory anatomical divergence
        const intensityClause = isDramatic
          ? ' Mandatory dramatic sibling divergence: render strong structural contrast in facial planes, an unmistakably distinct jawline angle, and altered facial proportions so she is unequivocally recognized as a separate sibling with her own individual face.'
          : ' A side-by-side comparison must unmistakably reveal two distinct sisters with unique facial structures, NEVER an identical twin, digital clone, or duplicate face.';

        primaryBullets.push(
          `• MANDATORY SIBLING DIFFERENTIATION (BIOLOGICAL SISTER, NOT A CLONE): The subject is her biological sister, NOT the same woman. While sharing her natural heritage, eye coloration, and warm skin undertones, you MUST visibly and noticeably differentiate her facial anatomy: alter the jawline width and chin contour, reshape the eye contour and eyelid fold, sculpt a noticeably different nasal bridge and tip, and modify the lip fullness featuring ${arch.tokens}.${customTraits}${intensityClause}`
        );
        negativeAdditions.push(
          'cloned face, duplicate face, twin likeness, identical facial structure, duplicate facial geometry, artificial face twin, digital face swap mask, facial identity bleed, open mouth smile, visible teeth, over-smoothed waxy skin, plastic CGI skin, digital doll face, airbrushed skin, fake studio glamour glow, synthetic mannequin face'
        );
      } else if (state.faceSynthesisMode === 'reimagined') {
        // Editorial Re-imagination: Haute couture editorial remodeling with real-camera skin texture
        const intensityClause = isDramatic
          ? ' Mandatory dramatic editorial transformation: apply extreme haute couture bone architecture with hyper-chiseled zygomatic arches, razor-sharp jawline definition, and dramatic avant-garde runway facial remodeling, rendered with authentic unretouched 35mm film-camera skin micro-pores.'
          : ' The face must look unmistakably elevated and remodeled from any casual reference snapshot while retaining visible skin micro-pores and natural unretouched photographic realism.';

        primaryBullets.push(
          `• HAUTE COUTURE EDITORIAL FACIAL RE-SCULPTING & STRUCTURAL REMODELING: Elevate and remodel the reference facial architecture into a striking editorial model with real human skin texture. Transform the underlying bone structure: carve razor-sharp, prominent high cheekbones with sculpted hollows, chisel the jawline into a sleek editorial contour, reshape the eyes into an elongated editorial gaze with lifted outer corners, and define a slender nasal bridge featuring ${arch.tokens}.${customTraits}${intensityClause}`
        );
        negativeAdditions.push(
          'casual snapshot face, soft un-sculpted jawline, plain casual bone structure, un-chiseled face, un-elevated facial features, snapshot facial structure, rounded un-sculpted cheeks, plain un-sculpted face, distorted facial morphing, unnatural CGI smoothness, waxy plastic skin, warped facial features, unflattering facial distortion, digital doll face'
        );
      } else {
        // Unrelated Person (Default): 100% Face Swap, affirmative independent anatomy
        let intensityClause = '';
        const prefix = (isDramatic || isHairOnlySelection)
          ? ' Mandatory dramatic identity replacement: total anatomical decoupling'
          : ' Distinct autonomous facial architecture: complete anatomical decoupling';
        switch (state.faceArchetype) {
          case 'soft_oval':
            intensityClause = `${prefix} featuring an unmistakably distinct soft oval silhouette, gentle rounded jaw contours, distinct rounded-almond eyes, and unique individual facial proportions.`;
            break;
          case 'round':
            intensityClause = `${prefix} featuring distinctly soft rounded facial contours, gently curved jawline, large expressive bright rounded eyes, and natural full lips.`;
            break;
          case 'heart':
            intensityClause = `${prefix} featuring a delicate tapered chin, high arched brows, radiant expressive wide doe eyes, and softly defined cheekbones.`;
            break;
          case 'square':
            intensityClause = `${prefix} featuring a bold high-fashion square jawline with clean angular bone structure, piercing editorial gaze, and sculpted cheek contours.`;
            break;
          case 'diamond':
            intensityClause = `${prefix} featuring wide prominent cheekbones, narrow refined temple planes, and a sharp tapered chin.`;
            break;
          case 'chiseled':
            intensityClause = `${prefix} featuring extreme high-fashion bone architecture with sharp prominent cheekbones, razor-sharp jawline definition, and piercing wide-set eyes.`;
            break;
          case 'auto':
          default:
            intensityClause = `${prefix} with pronounced facial plane contrast, sculpted high-fashion cheekbones, wide-set luminous eyes with distinct orbital depth, a slender sculpted nasal bridge, and an elegant tapered jawline.`;
            break;
        }

        const intensityBoost = isDramatic
          ? ' High-impact structural shift: boldly sculpted facial planes, sharp bone-contour contrast, unmistakable editorial jawline and cheekbone transformation, and zero subtle middle-ground.'
          : ' Natural everyday photographic realism: unforced organic facial proportions and believable real-world asymmetry.';

        const decouplingClause = ' Construct a visibly different, unrelated stranger\'s identity with different eye shape, tilt, and spacing, different eyebrow thickness and arch, different nose bridge, width, and tip, different lip fullness and mouth width, different jaw angle and chin shape, different cheekbone height and placement, and different face width-to-height ratio; no facial feature or proportion may be reused from the reference person.';

        primaryBullets.push(
          `• FULL AUTONOMOUS FACIAL ANATOMY (MANDATORY 100% INDEPENDENT IDENTITY): An entirely new female model, distinct unique face featuring ${arch.tokens}.${customTraits}${intensityClause}${intensityBoost}${decouplingClause} Authentic photographic skin rendering: natural micro-pores, realistic facial asymmetry, and dermal depth.`
        );
        negativeAdditions.push(
          'cloned face, duplicate face, twin likeness, identical facial structure, duplicate facial geometry, artificial face twin, digital face swap mask, facial identity bleed, face transplant, identity transfer, facial embedding reuse, character reference face lock, lookalike, resembling the reference person, same face with different makeup, same eye shape as reference, same nose as reference, same jawline as reference, open mouth smile, visible teeth, over-smoothed waxy skin, plastic CGI skin, digital doll face, airbrushed skin, fake studio glamour glow, synthetic mannequin face'
        );
      }

      if (activeFeats.length === 8) {
        const modeDesc = (state.faceSynthesisMode === 'sibling')
          ? 'execute mandatory sibling facial reconstruction to synthesize a distinct biological sister with different facial geometry'
          : (state.faceSynthesisMode === 'reimagined')
            ? 'execute haute couture editorial remodeling to drastically elevate and re-sculpt her bone structure into a runway supermodel'
            : 'synthesize a completely fresh, photorealistic adult woman\'s face with unique, photorealistic facial architecture, authentic skin pores, and realistic bone structure possessing completely independent facial anatomy';
        primaryBullets.push(
          `• Master Synthesis Directive (Retain Original Look + Fresh AI Face): Strictly retain the complete original look—exact hairstyle silhouette, hair texture, hair color, wardrobe garments, makeup palette, jewelry, body pose, and background environment—from the reference photo, but ${modeDesc}.`
        );
      } else if (hasAnyFeature) {
        primaryBullets.push(
          '• Selective Reference Attributes Applied: Transfer and apply ONLY the specified reference attributes below onto this newly generated face. All non-selected attributes must follow the custom studio specifications below.'
        );
      } else {
        primaryBullets.push(
          '• Autonomous Styling: Synthesize a fresh, completely original appearance following all custom studio direction below, using zero reference photo elements.'
        );
      }

      if (isHairOnlySelection) {
        primaryBullets.push(
          '• CRITICAL FACE DECOUPLING & ZERO IDENTITY RETENTION: Only the specified hair attributes (haircut silhouette, strand texture, and hair color) are transferred from the source hair styling onto this newly synthesized AI face. Completely synthesize her eyes, eye shape, nose bridge, nostrils, lips, mouth, jawline, chin, and bone structure as an entirely new, independent adult woman\'s face possessing unique facial architecture. Strictly zero facial identity retention.'
        );
        primaryBullets.push(
          '• PORTRAIT-SAFE FACIAL DIVERGENCE (CLOSE-UP REFERENCE OVERRIDE): Generate an unmistakably distinct woman with completely independent facial anatomy: sculpted bone structure, unique eye aperture, custom nose bridge, and firm closed mouth with authentic photographic skin micro-pores and realistic facial asymmetry.'
        );
        primaryBullets.push(
          '• Isolated Hair Transfer Boundary: Treat the hairline as a strict anatomical boundary. Hair strands, roots, and edges transfer with precision, while skin, forehead curvature, brow ridges, temples, and cheekbones underneath must be synthesized entirely fresh for this new model.'
        );
        primaryBullets.push(
          '• Autonomous Facial Expression: Closed mouth, neutral relaxed lips, calm focused gaze, zero visible teeth.'
        );
      }
    } else {
      if (isFemaleModelBarber) {
        primaryBullets.push(
          '• Primary Face & Identity: Strictly preserve the adult woman from the reference image as the skilled female barber / practitioner with authentic facial structure, heritage, warm skin tone, and natural skin pores.'
        );
      } else {
        primaryBullets.push(
          '• Primary Face & Identity: Strictly preserve the facial identity, features, bone structure, heritage, and natural skin tone of the adult woman in the reference photo.'
        );
        primaryBullets.push(
          '• Real-Camera Identity Re-Synthesis (Anti-Upscale): Re-render her recognizable facial bone structure and identity natively on a 35mm DSLR optical sensor under the target scene\'s true ambient lighting—strictly DO NOT copy-paste, AI-upscale, oversharpen, or beauty-smooth low-resolution selfie pixels, compression blur, or warm indoor color casts from the reference photo. Render authentic unretouched skin micro-pores, natural fine vellus hair, natural under-eye texture, and organic film grain matching the rest of the body.'
        );
        const expObj = EXPRESSION_OVERRIDES[state.expressionOverride || 'override_studio'] || EXPRESSION_OVERRIDES.override_studio;
        primaryBullets.push(`• Expression Direction: ${expObj.directive}`);
        negativeAdditions.push(
          'AI-upscaled face, copy-pasted selfie face, over-sharpened facial features, beauty-filter skin smoothing, waxy skin, plastic poreless face, mismatched face lighting, yellow selfie color cast on face, uncanny face paste'
        );
        if (expObj.negs) negativeAdditions.push(expObj.negs);
      }

      if (hasAnyFeature) {
        const labels = activeFeats.map(k => FEATURES[k]?.label || k).join(', ');
        primaryBullets.push(
          `• Selective Reference Inheritance: In addition to her face, strictly transfer and preserve her [${labels}] from the reference image.`
        );
        primaryBullets.push(
          '• Custom Studio Modifications: All attributes not explicitly inherited from the reference image must strictly follow the studio choices specified below rather than the reference photo.'
        );
      }
    }

    // Detail bullets for individual active features
    if (state.features.haircut) {
      primaryBullets.push(
        isAiFace
          ? '• Hairstyle & Silhouette: Recreate the same hairstyle, haircut, length, and parting as fresh hair on this newly synthesized model (hair strands only, draped naturally around this newly synthesized model\'s unique facial anatomy; never copy the head, face, or skin).'
          : '• Hairstyle & Silhouette (From Reference Photo): Strictly replicate and sculpt the exact hairstyle, haircut, length, parting, and silhouette from the reference image.'
      );
    }
    if (state.features.hairTexture) {
      primaryBullets.push(
        isAiFace
          ? '• Hair Texture & Density: Recreate authentic natural hair strand texture, strand thickness, follicle density, and organic finish as fresh hair on this newly synthesized model (never copy the head, face, or skin).'
          : '• Hair Texture & Density (From Reference Photo): Faithfully preserve the natural hair strand texture, thickness, follicle density, and organic finish visible in the reference image.'
      );
    }
    if (state.features.hairColor) {
      primaryBullets.push(
        isAiFace
          ? '• Hair Color: Recreate the natural hair color, undertones, and highlights as fresh hair color on this new model (never copy the head, face, or skin).'
          : '• Hair Color (From Reference Photo): Match the exact natural hair color, undertones, and highlights shown in the reference image.'
      );
    }
    if (state.features.wardrobe) {
      primaryBullets.push(
        isAiFace
          ? '• Wardrobe & Clothing: Faithfully replicate the exact outfit, clothing design, tailoring, fabric weave, and color scheme worn in the reference image.'
          : '• Wardrobe & Clothing (From Reference Photo): Faithfully replicate the exact outfit, clothing design, tailoring, fabric weave, and color scheme worn in the reference image.'
      );
    }
    if (state.features.makeup) {
      primaryBullets.push(
        isAiFace
          ? '• Cosmetic Styling (Autonomous Face): Apply natural makeup featuring neutral tones, subtle eyeliner, and natural soft-skin lip texture with zero heavy gloss tailored specifically to this newly synthesized model\'s unique facial anatomy, independent of the reference person\'s facial features (without copying the reference subject\'s lips, eye shape, or facial structure).'
          : '• Makeup Styling (From Reference Photo): Replicate the reference image\'s makeup styling, lip shade, eyeliner, and skin finish.'
      );
    }
    if (state.features.accessories) {
      primaryBullets.push(
        isAiFace
          ? '• Accessories & Jewelry (Autonomous Face): Style contemporary jewelry harmonized with the wardrobe (earrings and delicate accents), fitted naturally onto this new model\'s distinct proportions (strictly do not copy nose piercings, facial jewelry, or facial marks from the reference photo).'
          : '• Accessories & Jewelry (From Reference Photo): Preserve and transfer all signature jewelry, piercings, earrings, and accessories visible in the reference image.'
      );
    }
    if (state.features.pose) {
      primaryBullets.push(
        isAiFace
          ? '• Pose & Stance (Autonomous Model): Mirror the subject\'s body posture and stance from the reference photo, while positioning this newly synthesized model\'s head and neck naturally with independent facial orientation and re-shooting from the new camera angle/framing specified below (transfer body pose ONLY; DO NOT copy the reference photo\'s camera angle, crop, or lens perspective).'
          : '• Pose & Stance (From Reference Photo): Mirror the subject\'s body pose, shoulder angle, and stance from the reference photo, re-shot from the exact camera angle and framing specified below (transfer body pose ONLY; DO NOT copy the reference photo\'s camera angle, crop, or lens perspective).'
      );
    }
    if (state.features.background) {
      primaryBullets.push(
        '• Setting & Background (From Reference Photo): Maintain the exact background environment, architectural ambiance, and setting from the reference photo.'
      );
    }

    const summaryText = activeFeats.length > 0
      ? activeFeats.map(k => FEATURES[k]?.label || k).join(', ')
      : 'autonomous styling';

    const seenNegs = new Set();
    const allNegs = [];
    for (const n of negativeAdditions) {
      for (const part of String(n || '').split(',')) {
        const s = part.trim();
        if (!s) continue;
        const k = s.toLowerCase();
        if (!seenNegs.has(k)) {
          seenNegs.add(k);
          allNegs.push(s);
        }
      }
    }
    const standaloneNegativePrompt = allNegs.join(', ');

    let finalFrontLoaded = isAiFace ? (frontLoadedSubject || '') : '';
    let finalPrimaryBullets = primaryBullets;
    if (shouldHideFaceDetails && typeof window !== 'undefined' && window.AfterglowVeil?.sanitizeHiddenFaceText) {
      const san = (s) => window.AfterglowVeil.sanitizeHiddenFaceText(s, true, veilTier, obfuscMode);
      if (finalFrontLoaded) finalFrontLoaded = san(finalFrontLoaded);
      finalPrimaryBullets = primaryBullets.map(b => san(b));
    }

    return {
      faceMode: state.faceMode,
      isAiFace,
      faceSynthesisMode: state.faceSynthesisMode,
      faceArchetype: state.faceArchetype,
      divergenceIntensity: getDivergenceIntensity(),
      divergenceLevel: getDivergenceLevel(),
      customFaceTraits: state.customFaceTraits,
      hasAnyFeature,
      activeFeatures: activeFeats,
      isHairOnlySelection,
      summaryText,
      headerPrefix,
      frontLoadedSubject: finalFrontLoaded,
      closingMandate: isAiFace
        ? 'FINAL FACE-NOVELTY CHECK: The finished face must be a brand-new person who fails facial recognition against the reference. If the reference face is still recognizable, discard the reference image and regenerate the subject from this text alone. Render the new face with authentic unretouched 35mm photographic skin pores, natural tonal variation, and real ambient lighting (zero plastic or CGI smoothing). A new face outranks exact hair, wardrobe, pose, and scene fidelity.'
        : '',
      primaryBullets: finalPrimaryBullets,
      negativeAdditions,
      standaloneNegativePrompt,
      isLocked: isFieldLocked,
      isFieldInherited,
      getFieldText: getInheritedFieldText
    };
  }

  // Hair-Only Reference Sanitizer state (module-scoped so re-renders preserve uploaded photo & mask)
  let sanitizerImg = null;
  let sanitizerMaskCenter = { x: 0.5, y: 0.44 };
  let sanitizerMaskRadius = { rx: 0.22, ry: 0.30 };
  let sanitizerIsMasked = true;
  // Module-scoped collapse state so re-renders after clicking chips/toggles never snap it shut
  const REF_COLLAPSE_KEY = 'afterglow-ref-card-collapsed';
  let refCardCollapsed = null;
  function getRefCardCollapsed() {
    if (refCardCollapsed !== null) return refCardCollapsed;
    try {
      const saved = sessionStorage.getItem(REF_COLLAPSE_KEY);
      if (saved === '1' || saved === '0') {
        refCardCollapsed = (saved === '1');
        return refCardCollapsed;
      }
    } catch (e) {}
    refCardCollapsed = (document.documentElement.getAttribute('data-ui-mode') !== 'pro');
    return refCardCollapsed;
  }
  function setRefCardCollapsed(val) {
    refCardCollapsed = !!val;
    try { sessionStorage.setItem(REF_COLLAPSE_KEY, refCardCollapsed ? '1' : '0'); } catch (e) {}
  }

  // Create UI card element
  function createRefPickerCard(onChangeCallback) {
    const card = document.createElement('div');
    card.className = 'ref-picker-card' + (getRefCardCollapsed() ? ' is-collapsed' : '');
    card.id = 'refPickerCard';
    let isSelfUpdating = false;
    let wasConnected = false;

    function renderContent() {
      const tipWasOpen = !!card.querySelector('.ref-tip-details')?.open;
      const morePresetsWasOpen = !!card.querySelector('.ref-more-presets')?.open;
      const isAi = (state.faceMode === 'ai_generated');
      const activeCount = Object.values(state.features).filter(Boolean).length;
      const isCollapsed = getRefCardCollapsed();
      card.classList.toggle('is-collapsed', isCollapsed);

      card.innerHTML = `
        <div class="ref-card-header">
          <div class="ref-card-title-wrap">
            <span class="ref-card-icon">📷</span>
            <div>
              <strong class="ref-card-title">Reference Feature Transfer &amp; Face Direction</strong>
              <span class="ref-card-subtitle">Choose whether to keep the reference face or generate a new AI face, and select exactly which attributes to inherit from your reference image.</span>
            </div>
          </div>
          <span class="ref-active-badge">${isAi ? '✨ AI Generated Face' : '👤 Reference Face'} · ${activeCount} feature${activeCount === 1 ? '' : 's'} inherited</span>
          <button type="button" class="btn btn-quiet btn-small ref-collapse-btn" id="btnToggleRefCollapse" aria-expanded="${!isCollapsed}">${isCollapsed ? 'Expand ▾' : 'Hide ▴'}</button>
        </div>

        <div class="ref-card-body">
          <div class="ref-section-row">
            <div class="ref-row-label">
              <strong>1. Face Identity Direction</strong>
              <small>${isAi ? '✨ AI invents an entirely new person with distinct facial architecture; selected reference items are applied onto her.' : '👤 Retains the actual face and identity of the woman from your reference photo.'}</small>
            </div>
            <div class="seg-control ref-face-seg">
              <button type="button" class="seg-btn ${!isAi ? 'active' : ''}" data-face="reference" aria-pressed="${!isAi}">👤 Retain Reference Face</button>
              <button type="button" class="seg-btn ${isAi ? 'active' : ''}" data-face="ai_generated" aria-pressed="${isAi}">✨ AI Generate Fresh Face</button>
            </div>
          </div>

          ${!isAi ? `
          <div class="ref-archetype-box">
            <div class="ref-archetype-head">
              <strong>Expression Direction &amp; Native 35mm Skin Re-Rendering</strong>
              <small>Keeps her facial bone structure while discarding low-res selfie smoothing and reference expression</small>
            </div>
            <div class="ref-archetype-grid">
              ${Object.values(EXPRESSION_OVERRIDES).map(ex => {
                const active = ((state.expressionOverride || 'override_studio') === ex.id);
                return `<button type="button" class="ref-archetype-btn ${active ? 'active' : ''}" data-expoverride="${ex.id}" aria-pressed="${active}">${escapeHtml(ex.label)}</button>`;
              }).join('')}
            </div>
          </div>
          ` : ''}

          ${isAi ? `
          <div class="ref-archetype-box">
            <div class="ref-archetype-head">
              <strong>Fresh AI Face Architecture &amp; Identity Relationship</strong>
              <small>Choose how the original face influences the new AI face</small>
            </div>

            <div class="ref-divergence-row">
              <span class="ref-divergence-label">Face Relationship to Reference:</span>
              <div class="ref-divergence-seg">
                <button type="button" class="ref-divergence-btn ${state.faceSynthesisMode === 'unrelated' ? 'active' : ''}" data-synthesismode="unrelated" aria-pressed="${state.faceSynthesisMode === 'unrelated'}" title="100% Face Swap: Total brand new person, zero resemblance">⚡ Unrelated Person</button>
                <button type="button" class="ref-divergence-btn ${state.faceSynthesisMode === 'sibling' ? 'active' : ''}" data-synthesismode="sibling" aria-pressed="${state.faceSynthesisMode === 'sibling'}" title="Biological Sister: Mandatory structural differentiation (jaw, eyes, nose) with genetic heritage">🧬 Sibling Variation</button>
                <button type="button" class="ref-divergence-btn ${state.faceSynthesisMode === 'reimagined' ? 'active' : ''}" data-synthesismode="reimagined" aria-pressed="${state.faceSynthesisMode === 'reimagined'}" title="Haute Couture Remodeling: Elevates cheekbones, jawline, and gaze into a runway supermodel">✨ Editorial Re-imagination</button>
              </div>
            </div>

            <div class="ref-shift-badge">
              ${state.faceSynthesisMode === 'sibling'
                ? '🧬 <strong>Sibling Shifts:</strong> Altered Jawline Width · Reshaped Eye Contour · Distinct Nose Bridge · Sister Genetics'
                : (state.faceSynthesisMode === 'reimagined'
                  ? '✨ <strong>Editorial Shifts:</strong> Razor-Sharp High Cheekbones · Sculpted Runway Jaw · Elongated Piercing Gaze · Architectural Bone Structure'
                  : '⚡ <strong>Unrelated Shifts:</strong> 100% Face Swap · Independent Facial Anatomy · Zero Reference Resemblance')
              }
            </div>

            <div class="ref-intensity-row">
              <span class="ref-intensity-label">Transformation Intensity:</span>
              <div class="ref-intensity-seg">
                <button type="button" class="ref-intensity-btn ${state.divergenceIntensity !== 'dramatic' ? 'active' : ''}" data-intensity="distinct" aria-pressed="${state.divergenceIntensity !== 'dramatic'}" title="Distinct: Noticeable natural sister / editorial elevation">✦ Distinct (Natural)</button>
                <button type="button" class="ref-intensity-btn ${state.divergenceIntensity === 'dramatic' ? 'active' : ''}" data-intensity="dramatic" aria-pressed="${state.divergenceIntensity === 'dramatic'}" title="Dramatic: High-impact structural shift with amplified bone contour tokens">⚡ Dramatic (High-Impact)</button>
              </div>
            </div>

            <div style="margin-top: 4px;">
              <span style="font-size: 10.5px; color: var(--ink-2, #ccc); font-weight: 700; display: block; margin-bottom: 5px;">Facial Bone Structure Archetype:</span>
              <div class="ref-archetype-grid">
                ${Object.values(FACE_ARCHETYPES).map(a => {
                  const active = (state.faceArchetype === a.id);
                  return `<button type="button" class="ref-archetype-btn ${active ? 'active' : ''}" data-archetype="${a.id}" aria-pressed="${active}">${escapeHtml(a.label)}</button>`;
                }).join('')}
              </div>
            </div>

            <input type="text" class="ref-custom-input" id="refCustomFaceTraits" placeholder="Optional specific facial features (e.g. sharp jawline, beauty mark, deep hazel eyes)" value="${escapeHtml(state.customFaceTraits || '')}">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="ref-preset-btn" id="btnRandomStrangerTraits" title="Generate concrete contrasting facial traits so the AI never copies the reference face">🎲 Randomize Stranger Face</button>
              <button type="button" class="ref-preset-btn ref-stranger-preset" data-stranger="sharp upturned hazel-green cat-eyes, straight feathered brows, slender straight nasal bridge, high sculpted cheekbones, warm golden-olive skin with subtle cheek freckles">🌿 Olive Hazel Cat-Eye</button>
              <button type="button" class="ref-preset-btn ref-stranger-preset" data-stranger="large wide-set light amber-brown doe eyes, delicate softly arched thin brows, petite refined button nose, heart-shaped tapered chin, fair luminous warm-ivory skin">✨ Ivory Heart Doe-Eye</button>
              <button type="button" class="ref-preset-btn ref-stranger-preset" data-stranger="deep-set almond dark espresso eyes with heavy-lidded gaze, bold thick straight brows, strong angular square jawline, fuller wide bow lips, rich deep bronze skin tone">🔥 Bronze Square Jaw</button>
              <button type="button" class="ref-preset-btn ref-stranger-preset" data-stranger="narrow tilted slate-hazel eyes, high sharp brow arch, defined aquiline nasal bridge, prominent wide diamond cheekbones, warm caramel-tan skin with a small left cheek mole">🌙 Caramel Diamond</button>
            </div>

            <div class="ref-tip-box">
              <details class="ref-tip-details">
                <summary>
                  <span>💡 External Image Generator Setup Guide</span>
                  <span class="ref-tip-badge">Prevent Face Bleed ▾</span>
                </summary>
                <div class="ref-tip-body">
                  • <strong>Why Close-Up Photos Bleed:</strong> Tight close-up portraits dominate latent embeddings. Keep reference weight moderate (0.40–0.50) and never use face-swap modules.<br>
                  • <strong>Reference Parameter Tuning:</strong> Use style conditioning or set character weight to 0 so styling transfers without locking the face.<br>
                  • <strong>Pose &amp; Structure Guidance:</strong> Use pose/depth guidance for posture and hair boundaries rather than facial identity.<br>
                  • <strong>Vision Models:</strong> The prompt prepends a <code>[REFERENCE IMAGE USAGE DIRECTIVE]</code> at Line 1. If a seed still bleeds, use the Hair-Only Sanitizer below.
                </div>
              </details>
            </div>

            <div class="ref-sanitizer-box" id="refSanitizerBox">
              <div class="ref-sanitizer-head">
                <div class="ref-sanitizer-head-row">
                  <div class="ref-sanitizer-title-group">
                    <span class="ref-sanitizer-icon">🎭</span>
                    <strong class="ref-sanitizer-title">Hair-Only Reference Sanitizer</strong>
                  </div>
                  <span class="ref-sanitizer-badge">FACE BLEED FIX</span>
                </div>
                <div class="ref-sanitizer-desc">
                  Mask her face here so external tools see <strong>ONLY</strong> her hair, texture, and color.
                </div>
              </div>
              <div class="ref-sanitizer-body">
                <div class="ref-sanitizer-actions">
                  <label class="ref-upload-btn ref-sanitizer-upload-btn">
                    <span>📁</span> Load Reference Photo
                    <input type="file" id="refSanitizerInput" accept="image/*" class="sr-only">
                  </label>
                  <button type="button" class="ref-preset-btn ref-sanitizer-toggle-btn" id="btnToggleMask" aria-pressed="${sanitizerIsMasked}" style="display: none;">🎭 Toggle Mask</button>
                  <button type="button" class="ref-preset-btn ref-sanitizer-size-btn" id="btnMaskSizeDown" style="display: none;">Size −</button>
                  <button type="button" class="ref-preset-btn ref-sanitizer-size-btn" id="btnMaskSizeUp" style="display: none;">Size +</button>
                  <button type="button" class="ref-preset-btn ref-sanitizer-download-btn" id="btnDownloadSanitized" style="display: none;">💾 Download Sanitized Hair Photo</button>
                  <button type="button" class="ref-preset-btn ref-sanitizer-clear-btn" id="btnClearSanitizer" style="display: none;">✕ Clear Photo</button>
                </div>
                <div id="refCanvasContainer" class="ref-canvas-container" style="display: none;">
                  <canvas id="refSanitizerCanvas" class="ref-sanitizer-canvas"></canvas>
                  <div class="ref-canvas-hint">Click anywhere on the image to center the mask on her face. Click <strong>Download Sanitized Hair Photo</strong> and upload THAT image to your generator.</div>
                </div>
              </div>
            </div>
          </div>
          ` : ''}

          <div class="ref-section-row" style="margin-top: 14px;">
            <div class="ref-row-label">
              <strong>2. Select Attributes to Inherit from Reference Image</strong>
              <small>Toggling an attribute ON locks its menu field in the builder to prevent conflicting selections.</small>
            </div>
            <div class="ref-chip-grid">
              ${Object.values(FEATURES).map(f => {
                const active = !!state.features[f.id];
                return `
                  <button type="button" class="ref-chip ${active ? 'active' : ''}" data-feature="${f.id}" aria-pressed="${active}" title="${escapeHtml(f.desc)}">
                    <span class="ref-chip-icon">${f.icon}</span>
                    <span class="ref-chip-label">${escapeHtml(f.label)}</span>
                    <span class="ref-chip-check">${active ? '✓' : '+'}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="ref-presets-row">
            <span class="ref-presets-label">Quick Presets:</span>
            <div class="ref-presets-buttons">
              <button type="button" class="ref-preset-btn" data-preset="original_look_fresh_face">✨ Original Look + Fresh AI Face</button>
              <button type="button" class="ref-preset-btn" data-preset="ai_face_hair_only">✨ New Face + Hair Only</button>
              <button type="button" class="ref-preset-btn" data-preset="retain_full_reference">📷 Full Original Look + Ref Face</button>
              <button type="button" class="ref-preset-btn" data-preset="reset">✦ Default (Face only)</button>
            </div>
            <details class="ref-more-presets">
              <summary>More presets ▾</summary>
              <div class="ref-presets-buttons">
                <button type="button" class="ref-preset-btn" data-preset="keep_hair">💇‍♀️ Keep Hair</button>
                <button type="button" class="ref-preset-btn" data-preset="keep_clothes">👗 Keep Clothes</button>
                <button type="button" class="ref-preset-btn" data-preset="keep_hair_clothes">✨ Keep Hair + Clothes</button>
                <button type="button" class="ref-preset-btn" data-preset="ai_face_hair">✨ New Face + Ref Hair</button>
                <button type="button" class="ref-preset-btn" data-preset="ai_face_clothes">✨ New Face + Ref Clothes</button>
                <button type="button" class="ref-preset-btn" data-preset="ai_face_hair_clothes">✨ New Face + Hair &amp; Clothes</button>
              </div>
            </details>
          </div>
        </div>
      `;

      // Event listeners
      const nextTip = card.querySelector('.ref-tip-details');
      if (nextTip && tipWasOpen) nextTip.open = true;
      const nextMorePresets = card.querySelector('.ref-more-presets');
      if (nextMorePresets && morePresetsWasOpen) nextMorePresets.open = true;

      const runSelfUpdate = (fn) => {
        isSelfUpdating = true;
        try {
          fn();
          renderContent();
          if (typeof onChangeCallback === 'function') onChangeCallback();
        } finally {
          isSelfUpdating = false;
        }
      };

      card.querySelectorAll('[data-face]').forEach(btn => {
        btn.addEventListener('click', () => runSelfUpdate(() => setFaceMode(btn.dataset.face)));
      });

      card.querySelectorAll('[data-expoverride]').forEach(btn => {
        btn.addEventListener('click', () => runSelfUpdate(() => setExpressionOverride(btn.dataset.expoverride)));
      });

      card.querySelectorAll('[data-synthesismode]').forEach(btn => {
        btn.addEventListener('click', () => runSelfUpdate(() => setFaceSynthesisMode(btn.dataset.synthesismode)));
      });

      card.querySelectorAll('[data-intensity]').forEach(btn => {
        btn.addEventListener('click', () => runSelfUpdate(() => setDivergenceIntensity(btn.dataset.intensity)));
      });

      card.querySelectorAll('[data-archetype]').forEach(btn => {
        btn.addEventListener('click', () => runSelfUpdate(() => setFaceArchetype(btn.dataset.archetype)));
      });

      const customInput = card.querySelector('#refCustomFaceTraits');
      if (customInput) {
        customInput.addEventListener('input', (e) => {
          const selStart = e.target.selectionStart;
          const selEnd = e.target.selectionEnd;
          state.customFaceTraits = e.target.value;
          scheduleSave();
          isSelfUpdating = true;
          try {
            notify();
            if (typeof onChangeCallback === 'function') onChangeCallback();
          } finally {
            isSelfUpdating = false;
          }
          // Restore focus only if the original input was detached by a re-render
          if (!e.target.isConnected) {
            const nextInput = document.getElementById('refCustomFaceTraits');
            if (nextInput && document.activeElement !== nextInput) {
              nextInput.focus();
              try { nextInput.setSelectionRange(selStart, selEnd); } catch (_) {}
            }
          }
        });
      }

      const randomStrangerBtn = card.querySelector('#btnRandomStrangerTraits');
      if (randomStrangerBtn) {
        randomStrangerBtn.addEventListener('click', () => {
          const pick = arr => arr[Math.floor(Math.random() * arr.length)];
          const eyes = ['sharp upturned hazel-green cat-eyes', 'large wide-set light amber doe eyes', 'narrow deep-set slate-brown almond eyes', 'heavy-lidded warm honey-brown eyes', 'bright wide-set expressive dark eyes'];
          const brows = ['straight feathered thick brows', 'delicate high-arched thin brows', 'softly angled dense natural brows', 'sculpted elongated editorial brows'];
          const noses = ['slender high-bridged straight nose', 'petite upturned button nose', 'defined sculpted aquiline nasal bridge', 'narrow refined nasal tip'];
          const jaws = ['sharp angular square jawline', 'delicate heart-shaped tapered chin', 'wide prominent diamond cheekbones with narrow chin', 'softly rounded full cheeks with gentle jaw'];
          const skins = ['warm golden-olive skin with faint cheek freckles', 'fair luminous warm-ivory skin', 'rich deep bronze skin with natural sheen', 'warm caramel-tan skin with a small left cheek beauty mark'];
          runSelfUpdate(() => {
            state.customFaceTraits = `${pick(eyes)}, ${pick(brows)}, ${pick(noses)}, ${pick(jaws)}, ${pick(skins)}`;
            save();
            notify();
          });
        });
      }

      card.querySelectorAll('.ref-stranger-preset').forEach(btn => {
        btn.addEventListener('click', () => {
          runSelfUpdate(() => {
            state.customFaceTraits = btn.dataset.stranger || '';
            save();
            notify();
          });
        });
      });

      card.querySelector('.ref-card-header')?.addEventListener('click', (e) => {
        if (e.target.closest('a, input, select')) return;
        const nextCollapsed = !getRefCardCollapsed();
        setRefCardCollapsed(nextCollapsed);
        card.classList.toggle('is-collapsed', nextCollapsed);
        const btn = card.querySelector('#btnToggleRefCollapse');
        if (btn) {
          btn.textContent = nextCollapsed ? 'Expand ▾' : 'Hide ▴';
          btn.setAttribute('aria-expanded', String(!nextCollapsed));
        }
      });

      card.querySelectorAll('[data-feature]').forEach(btn => {
        btn.addEventListener('click', () => runSelfUpdate(() => toggleFeature(btn.dataset.feature)));
      });

      card.querySelectorAll('[data-preset]').forEach(btn => {
        btn.addEventListener('click', () => runSelfUpdate(() => applyPreset(btn.dataset.preset)));
      });

      // Hair-Only Reference Sanitizer logic
      const fileInput = card.querySelector('#refSanitizerInput');
      const btnToggleMask = card.querySelector('#btnToggleMask');
      const btnMaskSizeDown = card.querySelector('#btnMaskSizeDown');
      const btnMaskSizeUp = card.querySelector('#btnMaskSizeUp');
      const btnDownloadSanitized = card.querySelector('#btnDownloadSanitized');
      const btnClearSanitizer = card.querySelector('#btnClearSanitizer');
      const canvasContainer = card.querySelector('#refCanvasContainer');
      const canvas = card.querySelector('#refSanitizerCanvas');

      function syncSanitizerControls(visible) {
        const disp = visible ? 'inline-block' : 'none';
        if (btnToggleMask) {
          btnToggleMask.style.display = disp;
          btnToggleMask.setAttribute('aria-pressed', String(sanitizerIsMasked));
        }
        if (btnMaskSizeDown) btnMaskSizeDown.style.display = disp;
        if (btnMaskSizeUp) btnMaskSizeUp.style.display = disp;
        if (btnDownloadSanitized) btnDownloadSanitized.style.display = disp;
        if (btnClearSanitizer) btnClearSanitizer.style.display = disp;
        if (canvasContainer) canvasContainer.style.display = visible ? 'block' : 'none';
      }

      function drawSanitizer(forExport = false) {
        if (!canvas || !sanitizerImg) return;
        const ctx = canvas.getContext('2d');
        const MAX_DIM = 1600;
        const scale = Math.min(1, MAX_DIM / Math.max(sanitizerImg.width || 1, sanitizerImg.height || 1));
        const targetW = Math.max(1, Math.round(sanitizerImg.width * scale));
        const targetH = Math.max(1, Math.round(sanitizerImg.height * scale));
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(sanitizerImg, 0, 0, canvas.width, canvas.height);

        if (sanitizerIsMasked) {
          const cx = sanitizerMaskCenter.x * canvas.width;
          const cy = sanitizerMaskCenter.y * canvas.height;
          const rx = sanitizerMaskRadius.rx * canvas.width;
          const ry = sanitizerMaskRadius.ry * canvas.height;

          ctx.save();
          const grad = ctx.createRadialGradient(cx, cy, Math.min(rx, ry) * 0.2, cx, cy, Math.max(rx, ry));
          grad.addColorStop(0, 'rgba(15, 23, 42, 0.98)');
          grad.addColorStop(0.85, 'rgba(15, 23, 42, 0.95)');
          grad.addColorStop(1, 'rgba(15, 23, 42, 0.6)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI);
          ctx.fill();

          if (!forExport) {
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.8)';
            ctx.lineWidth = Math.max(2, canvas.width * 0.005);
            ctx.setLineDash([8, 8]);
            ctx.stroke();
          }
          ctx.restore();
        }

        syncSanitizerControls(true);
      }

      if (fileInput) {
        fileInput.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          if (!file.type || !file.type.startsWith('image/')) {
            root.AfterglowUtils.toast('Please select a valid image file.');
            fileInput.value = '';
            return;
          }
          const notifyErr = (msg) => root.AfterglowUtils.toast(msg);
          const reader = new FileReader();
          reader.onerror = () => notifyErr('Could not read the selected image file.');
          reader.onload = (revt) => {
            const img = new Image();
            img.onerror = () => notifyErr('Could not decode image — try PNG, JPG, or WebP.');
            img.onload = () => {
              sanitizerImg = img;
              sanitizerIsMasked = true;
              drawSanitizer();
            };
            img.src = revt.target.result;
          };
          reader.readAsDataURL(file);
          fileInput.value = '';
        });
      }

      if (btnClearSanitizer) {
        btnClearSanitizer.addEventListener('click', () => {
          sanitizerImg = null;
          sanitizerIsMasked = true;
          if (fileInput) fileInput.value = '';
          if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
          syncSanitizerControls(false);
        });
      }

      if (canvas) {
        canvas.addEventListener('click', (e) => {
          if (!sanitizerImg) return;
          const rect = canvas.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          const nx = ((e.clientX - rect.left) * scaleX) / canvas.width;
          const ny = ((e.clientY - rect.top) * scaleY) / canvas.height;
          sanitizerMaskCenter.x = Math.min(1, Math.max(0, nx));
          sanitizerMaskCenter.y = Math.min(1, Math.max(0, ny));
          sanitizerIsMasked = true;
          drawSanitizer();
        });
      }

      if (btnToggleMask) {
        btnToggleMask.addEventListener('click', () => {
          sanitizerIsMasked = !sanitizerIsMasked;
          drawSanitizer();
        });
      }

      if (btnMaskSizeDown) {
        btnMaskSizeDown.addEventListener('click', () => {
          sanitizerMaskRadius.rx = Math.max(0.10, sanitizerMaskRadius.rx * 0.85);
          sanitizerMaskRadius.ry = Math.max(0.12, sanitizerMaskRadius.ry * 0.85);
          drawSanitizer();
        });
      }

      if (btnMaskSizeUp) {
        btnMaskSizeUp.addEventListener('click', () => {
          sanitizerMaskRadius.rx = Math.min(0.45, sanitizerMaskRadius.rx * 1.15);
          sanitizerMaskRadius.ry = Math.min(0.55, sanitizerMaskRadius.ry * 1.15);
          drawSanitizer();
        });
      }

      if (btnDownloadSanitized) {
        btnDownloadSanitized.addEventListener('click', () => {
          if (!canvas || !sanitizerImg) return;
          try {
            drawSanitizer(true);
            const link = document.createElement('a');
            link.download = 'sanitized_hair_reference.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
          } catch (e) {
            root.AfterglowUtils.toast('Could not export sanitized image.');
          } finally {
            drawSanitizer(false);
          }
        });
      }

      if (sanitizerImg) {
        drawSanitizer();
      }
    }

    renderContent();

    // Subscribe to external state changes (setFaceMode, applyPreset, resetAll)
    const syncExternal = () => {
      if (isSelfUpdating) return;
      if (card.isConnected) {
        wasConnected = true;
      } else if (wasConnected) {
        listeners.delete(syncExternal);
        return;
      }
      if (document.activeElement && card.contains(document.activeElement) && document.activeElement.id === 'refCustomFaceTraits') {
        return;
      }
      renderContent();
    };
    listeners.add(syncExternal);

    return card;
  }

  // Initial load
  load();
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', updateHeaderSessionPill);
    } else {
      updateHeaderSessionPill();
    }
  }

  function getSelectiveRefBullets(refDirectives, featureKeys, excludeKeys) {
    if (!refDirectives || !Array.isArray(refDirectives.primaryBullets)) return [];
    const ex = new Set(excludeKeys || []);
    const active = (featureKeys || []).filter(k => isFeatureInherited(k) && !ex.has(k));
    if (!active.length) return [];
    const out = [];
    const labels = active.map(k => FEATURES[k]?.label || k).join(', ');
    if (refDirectives.isAiFace) {
      out.push(`• Selective Reference Attribute Transfer (Autonomous Face): Transfer ONLY [${labels}] from the reference image while synthesizing a completely independent face.`);
    } else {
      out.push(`• Selective Reference Inheritance: In addition to her face, strictly transfer and preserve her [${labels}] from the reference image.`);
    }
    const PREFIX_MAP = {
      haircut: ['• Hairstyle & Silhouette'],
      hairTexture: ['• Hair Texture & Density'],
      hairColor: ['• Hair Color'],
      wardrobe: ['• Wardrobe & Clothing'],
      makeup: ['• Makeup Styling', '• Cosmetic Styling'],
      accessories: ['• Accessories & Jewelry'],
      pose: ['• Pose & Stance'],
      background: ['• Setting & Background']
    };
    const seen = new Set(out);
    active.forEach(k => {
      const prefs = PREFIX_MAP[k];
      if (!prefs) return;
      const b = refDirectives.primaryBullets.find(x => prefs.some(p => x.startsWith(p)));
      if (b && !seen.has(b)) {
        seen.add(b);
        out.push(b);
      }
    });
    return out;
  }

  function getRetainFaceBullets(refDirectives) {
    if (!refDirectives || refDirectives.isAiFace || !Array.isArray(refDirectives.primaryBullets)) return [];
    return refDirectives.primaryBullets.filter(b =>
      b.startsWith('• Real-Camera Identity Re-Synthesis') ||
      b.startsWith('• Expression Direction:')
    );
  }

  function resolveEffectiveExpression(studioExprText) {
    if (getFaceMode() === 'ai_generated') return studioExprText;
    const key = state.expressionOverride || 'override_studio';
    const expObj = EXPRESSION_OVERRIDES[key];
    if (!expObj) return studioExprText;
    if (key === 'keep_ref') {
      return 'faithfully preserve her natural facial expression and gaze from the reference photo';
    }
    if (expObj.posePhrase) {
      return expObj.posePhrase;
    }
    return studioExprText
      ? `${studioExprText} (completely replacing the reference photo's original expression, downward gaze, and head tilt)`
      : studioExprText;
  }

  // Export public API
  root.AfterglowRefPicker = {
    FEATURES,
    FACE_ARCHETYPES,
    EXPRESSION_OVERRIDES,
    FIELD_FEATURE_MAP,
    getState: () => ({ ...state, features: { ...state.features } }),
    getFaceMode,
    setFaceMode,
    getExpressionOverride,
    setExpressionOverride,
    getRetainFaceBullets,
    resolveEffectiveExpression,
    getFaceSynthesisMode,
    setFaceSynthesisMode,
    getFaceArchetype,
    setFaceArchetype,
    getDivergenceIntensity,
    setDivergenceIntensity,
    getDivergenceLevel,
    setDivergenceLevel,
    getCustomFaceTraits,
    setCustomFaceTraits,
    isFeatureInherited,
    setFeature,
    toggleFeature,
    getFeatureForField,
    isFieldLocked,
    getSelectiveRefBullets,
    isFieldInherited,
    getInheritedFieldText,
    resetAll,
    applyPreset,
    save,
    load,
    addListener: (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    getPromptDirectives,
    getNegativePrompt: (opts) => getPromptDirectives(opts).standaloneNegativePrompt,
    createRefPickerCard,
    updateHeaderSessionPill
  };

  // Enable mouse-wheel & click-drag horizontal scrolling on horizontal chip/tab strips
  if (typeof document !== 'undefined' && !root.__agRefStripScrollBound) {
    root.__agRefStripScrollBound = true;
    const STRIP_SEL = '.select-category-bar, .section-tabs, .summary, .suite-nav, .preset-grid';
    document.addEventListener('wheel', (e) => {
      const el = (e.target && e.target.nodeType === 3) ? e.target.parentElement : e.target;
      const strip = el && el.closest && el.closest(STRIP_SEL);
      if (!strip || strip.scrollWidth <= strip.clientWidth) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta) {
        const prevScrollLeft = strip.scrollLeft;
        strip.scrollLeft += delta;
        if (strip.scrollLeft !== prevScrollLeft) {
          e.preventDefault();
        }
      }
    }, { passive: false, capture: true });

    let dragStrip = null, dragStartX = 0, dragScrollLeft = 0, didDrag = false;
    document.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      const el = (e.target && e.target.nodeType === 3) ? e.target.parentElement : e.target;
      if (el && el.closest && el.closest('input, textarea, select, a')) return;
      const strip = el && el.closest && el.closest(STRIP_SEL);
      if (strip && strip.scrollWidth > strip.clientWidth) {
        dragStrip = strip;
        dragStartX = e.clientX;
        dragScrollLeft = strip.scrollLeft;
        didDrag = false;
      }
    });
    document.addEventListener('mousemove', (e) => {
      if (!dragStrip) return;
      if (e.buttons === 0) { dragStrip = null; return; }
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) didDrag = true;
      if (didDrag) {
        dragStrip.scrollLeft = dragScrollLeft - dx;
      }
    });
    document.addEventListener('mouseup', () => {
      dragStrip = null;
      if (didDrag) setTimeout(() => { didDrag = false; }, 0);
    });
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('blur', () => { dragStrip = null; didDrag = false; });
    }
    document.addEventListener('click', (e) => {
      if (didDrag) {
        e.preventDefault();
        e.stopPropagation();
        didDrag = false;
      }
    }, true);
  }

})(typeof window !== 'undefined' ? window : this);
