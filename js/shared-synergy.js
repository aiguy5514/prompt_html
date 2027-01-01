/* ==========================================================================
   AFTERGLOW CROSS-STUDIO SYNERGY SELECTION ENGINE (js/shared-synergy.js)
   Universal across all 11 Afterglow studios:
   1. Triggers on any selection (custom dropdown, Option Browser, native
      <select>, moisture/expression pills, quick-chips) to surface 1-3
      non-conflicting Option B enhancements from the current tab & other tabs.
   2. Explains WHY each pairing elevates Option A, strictly respects locks
      (lockedFields / RefPicker), supports 1-click Apply, Apply All, Jump, Undo.
   3. Decorates open dropdown menus & Option Browser cards with ✨ badges
      without altering .textContent (via CSS attr(data-synergy-badge)).
   ========================================================================== */
(function (root) {
  'use strict';

  const escapeHtml = (s) => root.AfterglowUtils.escapeHtml(s);
  const resolveFieldLabel = (fieldObj, fid, ctx) => {
    const raw = fieldObj?.label;
    if (typeof raw === 'function') {
      const c = ctx || root.AfterglowEngine?.getActive?.()?.ctx;
      try { return String(raw(c) || fid || ''); } catch (_) { return String(fid || ''); }
    }
    return String(raw || fid || '');
  };
  const escSel = (v) => {
    const s = String(v ?? '');
    return (typeof CSS !== 'undefined' && typeof CSS.escape === 'function')
      ? CSS.escape(s)
      : s.replace(/["\\]/g, '\\$&');
  };
  const isNegatedAt = (text, index) => root.AfterglowUtils.isNegatedAt(text, index);

  function hasPositiveMatch(text, re) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      if (!isNegatedAt(text, m.index)) return true;
      if (m[0].length === 0) re.lastIndex++;
    }
    return false;
  }

  // --------------------------------------------------------------------------
  // 1. SEMANTIC TAG EXTRACTOR (normalizes every option across all 11 studios)
  // --------------------------------------------------------------------------
  const TAG_PATTERNS = [
    // Hair geometry & silhouettes
    { tag: 'hair_updo', re: /\b(?:high\s+ponytail|updo|french\s+twist|chignon|top\s*knot|claw\s*clip|bun|braided\s+crown|crown\s+braid|slicked[- ]back)\b/i },
    { tag: 'hair_long', re: /\b(?:waist[- ]length|mid[- ]back|long\s+hair|long\s+layers|cascading|mermaid|butterfly|long\s+waves|long\s+curls|past\s+(?:the\s+)?shoulders)\b/i },
    { tag: 'hair_short', re: /\b(?:buzz\s*cut|pixie|micro\s*bob|chin[- ]length|french\s+bob|tassel\s+cut|bixie|jawline\s+bob|short\s+crop|mixie|skin\s+fade|0\.5\s*guard)\b/i },
    { tag: 'hair_fringe', re: /\b(?:curtain\s+bangs|wispy\s+bangs|bottleneck|micro[- ]fringe|side[- ]swept\s+bangs|baby\s+bangs|fringe)\b/i },
    { tag: 'hair_curls', re: /\b(?:curls?|coily|coils|ringlets?|afro|natural\s+curls)\b/i },
    { tag: 'hair_sleek', re: /\b(?:glass\s+hair|glass\s+bob|razor[- ]sharp|sleek\s+straight|flat[- ]ironed|ultra[- ]sleek)\b/i },
    { tag: 'hair_veil', re: /\b(?:(?:35|40|50|60|65|70|75|80|85|90|95)%\s*(?:of\s+)?(?:her\s+)?face|veil|conceal|face[- ]covering|hair\s+across\s+(?:cheek|eye|nose|face)|deep\s+side[- ]sweep)\b/i },

    // Moisture & finish
    { tag: 'wet_look', re: /\b(?:soaked|dripping\s+wet|water[- ]clumped|drenched|pool[- ]soaked|wet[- ]look|wet\s+ribbons|drenched\s+in\s+water)\b/i },
    { tag: 'damp_mist', re: /\b(?:damp|spray[- ]misted|sea\s+spray|mist\s+droplets|fine\s+water\s+droplets|post[- ]warmup\s+damp|misty\s+damp|even(?:ly)?\s+misted)\b/i },
    { tag: 'dry_blowout', re: /\b(?:blow-?dry|blown-?out|bouncy\s+90s|airy\s+root\s+volume|dry\s*&\s*high-volume|fresh\s+salon\s+blowout|voluminous\s+blowout)\b/i },
    { tag: 'sweat_glow', re: /\b(?:sweat|perspiration|exertion|post[- ]set|humid\s+steam|workout\s+sheen)\b/i },
    { tag: 'dewy_glass', re: /\b(?:dewy|glass\s+skin|luminous\s+glow|hyaluronic|moisturized\s+sheen|hydrated\s+skin)\b/i },
    { tag: 'matte_skin', re: /\b(?:velvet\s+matte|soft\s+matte|natural\s+matte|editorial\s+matte|oil[- ]free)\b/i },

    // Salon / Barbershop / Spa tools & wraps
    { tag: 'tool_razor', re: /\b(?:straight\s+razor|shav(?:e|ing)|warm\s+lather|beard\s+shave)\b/i },
    { tag: 'tool_shears', re: /\b(?:scissors|shears|layer\s+trim|snipping|point[- ]cutting|wet[- ]cut)\b/i },
    { tag: 'tool_clipper', re: /\b(?:clippers?|skin\s+fade|taper\s+trimmer|trimmer\s+line-up|clipper\s+guard)\b/i },
    { tag: 'tool_steam', re: /\b(?:steam\s+towel|hot\s+towel|facial\s+steam|warm\s+mist|vapor)\b/i },
    { tag: 'cape_open', re: /\b(?:clear[- ]window|translucent\s+viewing|unsnapped|loosened\s+cape|viewing[- ]window\s+cape)\b/i },

    // Wardrobe & coverage silhouettes
    { tag: 'expose_shoulders', re: /\b(?:backless|halter|one[- ]shoulder|strapless|spaghetti|off[- ]shoulder|tube\s+top|sleeveless|open[- ]back|camisole)\b/i },
    { tag: 'expose_midriff', re: /\b(?:crop\s+top|cropped|bralette|bikini\s+top|low[- ]rise|bare\s+midriff|high[- ]slit|midi\s+skirt)\b/i },
    { tag: 'ethnic_couture', re: /\b(?:saree|lehenga|anarkali|kurti|dupatta|jhumka|bindi|ethnic|choli|blouse|festive\s+indian)\b/i },
    { tag: 'evening_glam', re: /\b(?:evening|cocktail|satin|silk\s+slip|gown|sequin|velvet|corset|tailored\s+blazer)\b/i },
    { tag: 'casual_street', re: /\b(?:denim|jeans|hoodie|leather\s+jacket|bomber|oversized\s+shirt|sneakers|cargos)\b/i },
    { tag: 'swim_beach', re: /\b(?:bikini|one[- ]piece|swimsuit|sarong|resortwear|kaftan|poolside|pareo|beachwear)\b/i },
    { tag: 'activewear', re: /\b(?:leggings|biker\s+shorts|sports\s+bra|gymwear|activewear|tennis\s+skirt|compression|joggers)\b/i },

    // Tattoo / Spa / Romance / Video domains
    { tag: 'tat_exposed_zone', re: /\b(?:upper\s+back|shoulder\s+blade|collarbone|clavicle|ribcage|ribs|spine|nape|neck|forearm|wrist|sternum|ankles?)\b/i },
    { tag: 'tat_fine_detail', re: /\b(?:fine[- ]line|micro|single[- ]needle|delicate\s+script|botanical)\b/i },
    { tag: 'tat_bold_ink', re: /\b(?:blackwork|neo[- ]traditional|geometric|mandala|irezumi|heavy\s+shading|saturated\s+ink)\b/i },
    { tag: 'spa_ritual', re: /\b(?:clay\s+mask|sheet\s+mask|gua\s+sha|facial\s+massage|serum|glossy\s+red\s+lip|lip\s+prep|eyeliner|winged\s+liner)\b/i },
    { tag: 'hair_restraint_prop', re: /\b(?:headband|claw\s+clip|pearl\s+clips?|pinned\s+back|barrettes?|towel\s+turban|hair\s+clamps?)\b/i },
    { tag: 'vid_motion_cam', re: /\b(?:whip\s+pan|orbit|tracking\s+shot|slow[- ]motion|120fps|dolly|gimbal|speed\s+ramp|crane)\b/i },
    { tag: 'helmet_ride', re: /\b(?:motorcycle\s+helmet|bike|pillion|motorcycle|visor)\b/i },

    // Lighting, Camera, Pose, Mood
    { tag: 'light_flash', re: /\b(?:direct[- ]?flash|paparazzi|on[- ]camera\s+flash|hard\s+strobe|ring\s+flash)\b/i },
    { tag: 'light_golden_rim', re: /\b(?:golden\s+hour|sunset|warm\s+rim|backlight|backlit|sunlight|window\s+light|amber\s+globe|warm\s+tungsten)\b/i },
    { tag: 'light_moody', re: /\b(?:moody|low[- ]key|chiaroscuro|neon|candlelight|twilight|dusk|sodium\s+vapor|night|emerald\s+shadows)\b/i },
    { tag: 'light_raking', re: /\b(?:sidelight|raking\s+light|grazing|tactile\s+light|side[- ]key|dramatic\s+split)\b/i },
    { tag: 'cam_macro_close', re: /\b(?:close[- ]up|macro|tight\s+headshot|tight\s+jawline|85mm|105mm|intimate\s+portrait)\b/i },
    { tag: 'cam_profile', re: /\b(?:side[- ]profile|over[- ]the[- ]shoulder|profile\s+angle|mirror\s+pov|from\s+behind|three[- ]quarter\s+back)\b/i },
    { tag: 'cam_full_low', re: /\b(?:full[- ]body|full[- ]length|low[- ]angle|wide[- ]angle|wide\s+shot|head[- ]to[- ]toe|three[- ]quarter\s+fashion)\b/i },
    { tag: 'pose_turn_wind', re: /\b(?:over\s+the\s+shoulder|looking\s+back|hair\s+flip|walking|stride|twirl|breeze|wind|windblown|tousled\s+by\s+wind)\b/i },
    { tag: 'pose_candid_expr', re: /\b(?:laugh|smirk|playful|confident\s+gaze|direct\s+eye\s+contact|soft\s+smile|genuinely\s+smiling|editorial\s+poise)\b/i },
    { tag: 'jewelry_acc', re: /\b(?:jhumka|hoops?|drop\s+earrings|choker|layered\s+necklace|nose\s+ring|nath|bangles|sunglasses|pearls?)\b/i },

    // Color tones, scene archetypes, makeup & face contour (broad 100% coverage)
    { tag: 'hair_warm_tone', re: /\b(?:auburn|copper|ginger|honey|golden\s+blonde|caramel|warm\s+chestnut|burgundy|wine|mahogany|strawberry)\b/i },
    { tag: 'hair_cool_dark', re: /\b(?:jet[- ]black|espresso|ash\s+blonde|platinum|silver|raven|blue[- ]black|obsidian|charcoal)\b/i },
    { tag: 'scene_minimal_studio', re: /\b(?:pure[- ]white|seamless\s+white|charcoal\s+studio|editorial\s+studio|cyclorama|minimalist\s+backdrop)\b/i },
    { tag: 'scene_outdoor_urban', re: /\b(?:street|pavement|crosswalk|caf[eé]|rooftop|terrace|alley|balcony|city|courtyard|palace|garden|cobblestone|boardwalk)\b/i },
    { tag: 'scene_luxury_indoor', re: /\b(?:penthouse|hotel|marble|chandelier|velvet\s+lounge|vanity|spa|boutique|salon\s+interior)\b/i },
    { tag: 'makeup_bold_lip', re: /\b(?:red\s+lip|berry\s+lip|plump|crimson|smoky\s+eye|winged\s+eyeliner|bold\s+liner|glamorous|statement\s+lip)\b/i },
    { tag: 'makeup_clean_bare', re: /\b(?:no[- ]makeup|natural\s+brows|bare\s+face|soft\s+tint|minimal\s+makeup|feathered\s+natural|clean\s+minimal)\b/i },
    { tag: 'face_sculpted', re: /\b(?:sculpt(?:ed)?|chiseled|sharp|high\s+cheekbones|runway|architectural|diamond|feline|cat-?eye|angular|structured\s+jaw)\b/i },
    { tag: 'face_soft', re: /\b(?:soft\s+oval|heart-?shaped|rounded|petal|button\s+nose|doe\s+eye|softly\s+arched)\b/i },

    // Gym, Footwear, Palettes, Eras, Masks & Studio Props
    { tag: 'gym_strength', re: /\b(?:deadlift|squat|barbell|weightlifting|kettlebell|chalk|olympic|powerlift|bench\s+press|dumbbell|hiit|sprint|box\s+jump|free\s+weights|cable\s+machine|glute\s+bridge)\b/i },
    { tag: 'footwear_heels', re: /\b(?:pumps|stilettos?|heels|strappy\s+sandals?|slingbacks?|ankle\s+boots?)\b/i },
    { tag: 'footwear_casual', re: /\b(?:sneakers?|trainers?|running\s+shoes|combat\s+boots|barefoot)\b/i },
    { tag: 'color_bold_red', re: /\b(?:red\s+and\s+black|crimson|deep\s+red|scarlet|wine\s+red|burgundy\s+accent|ruby)\b/i },
    { tag: 'color_mono_ivory', re: /\b(?:monochrome|all[- ]black|ivory|pearl\s+white|cream|champagne|minimal\s+neutral)\b/i },
    { tag: 'era_vintage', re: /\b(?:1960s|1970s|1980s|1990s|90s|70s|60s|vintage|retro|mod\b|old\s+hollywood|film\s+grain|kodak|portra)\b/i },
    { tag: 'era_y2k', re: /\b(?:y2k|2000s|cyber|futuristic|metallic|chrome)\b/i },
    { tag: 'mask_face', re: /\b(?:face\s+features?\s+mask|face\s+mask)\b/i },
    { tag: 'mask_hair', re: /\b(?:hair\s*&\s*scalp\s+mask|hair\s+mask)\b/i },
    { tag: 'mask_wardrobe', re: /\b(?:wardrobe\s+mask|clothing\s+mask)\b/i },
    { tag: 'salon_private', re: /\b(?:private\s+session|empty\s+shop|solo\s+male\s+barber)\b|\bsparse\s+—/i },
    { tag: 'salon_bustling', re: /\b(?:busy|bustling|lively\s+shop|weekend\s+rush|full\s+chairs)\b/i },
    { tag: 'vid_long_beat', re: /\b(?:7\s*seconds|10\s*seconds|narrative\s+beat|extended\s+take|speed\s+ramp)\b/i },
    { tag: 'hair_highlights', re: /\b(?:highlights|balayage|ombr[eé]|babylights|lowlights|dimension)\b/i },
    { tag: 'brow_groomed', re: /\b(?:brows|feathered\s+brows|arched\s+brows|laminated\s+brows)\b/i },
    { tag: 'acc_bag', re: /\b(?:top-handle\s+bag|shoulder\s+bag|clutch|crossbody|tote\s+bag)\b/i },
    { tag: 'tat_contour_flow', re: /\b(?:contouring|vertical\s+center|horizontal\s+flow|anatomical\s+wrap|diagonal\s+flow)\b/i }
  ].map(entry => ({
    tag: entry.tag,
    re: new RegExp(entry.re.source, entry.re.flags.includes('g') ? entry.re.flags : entry.re.flags + 'g')
  }));

  const TAG_CACHE = typeof WeakMap !== 'undefined' ? new WeakMap() : null;

  function extractSemanticTags(opt, fieldId) {
    const fid = fieldId || '';
    if (TAG_CACHE && opt && typeof opt === 'object') {
      const byField = TAG_CACHE.get(opt);
      if (byField && byField.has(fid)) return byField.get(fid);
    }
    const blob = [opt?.label || '', opt?.text || '', opt?.cat || '', fid].join(' ');
    const tags = new Set();
    for (const entry of TAG_PATTERNS) {
      if (hasPositiveMatch(blob, entry.re)) {
        tags.add(entry.tag);
      }
    }
    if (TAG_CACHE && opt && typeof opt === 'object') {
      let byField = TAG_CACHE.get(opt);
      if (!byField) { byField = new Map(); TAG_CACHE.set(opt, byField); }
      byField.set(fid, tags);
    }
    return tags;
  }

  function inferFieldRole(fieldId, fieldObj) {
    const fid = String(fieldId || '').toLowerCase();
    const s = `${fid} ${resolveFieldLabel(fieldObj, fid)} ${fieldObj?.section || ''}`.toLowerCase();
    if (/category|family|filter|numimages|aspect|output|preset|grid/.test(fid) || (/mode\b/.test(fid) && !/faceobfusc|helmetmode|outfitfit|midriff/.test(fid))) {
      return 'meta';
    }
    if (/coverage|veil|obfusc/.test(s)) return 'veil';
    if (/moisture|skinfinish|hairfinish|hairtexture|hairphysics|sweatlevel|skin.*sensory|freshness/.test(s)) return 'finish';
    if (/lip|eye(?:look|detail|shape|color)|brow|makeup|afterglam|mask|cheeks|nose|jawline|faceshape/.test(s)) return 'beauty';
    if (/hairrestraint|hairhold|fringe|parting|sidesweep|pony/.test(s)) return 'hair_detail';
    if (/hair|haircut|salons?hair/.test(s) && !/color/.test(s)) return 'hair';
    if (/haircolor|colortechnique/.test(s)) return 'hair_color';
    if (/cape|lotion|footwear|prop|gear|accessor|eyewear|bag/.test(s)) return 'acc_prop';
    if (/outfit|toppiece|bottompiece|midriff|wardrobe|fit\b/.test(s)) return 'wardrobe';
    if (/light|lighting|settingtime|\btime\b/.test(s)) return 'lighting';
    if (/camera|framing|angle|lens|optics|distance|framerate|crop/.test(s)) return 'camera';
    if (/expression|expr|micromotion/.test(s)) return 'expression';
    if (/pose|stage|stylist|activity|moment|movement|discipline|phase|dynamic|touch|action|beat|contour|interaction/.test(s)) return 'pose_action';
    if (/venue|location|setting|background|environment|atmosphere|architecture|design|film|grade|envphysics|wind|waterbackdrop|beforestate/.test(s)) return 'scene';
    if (/placement|motif|style|scale/.test(s)) return 'tattoo';
    return 'general';
  }

  function isSkippableTargetOption(opt) {
    if (!opt || !opt.label) return true;
    const lbl = opt.label.trim().toLowerCase();
    const txt = (opt.text || '').trim().toLowerCase();
    if (lbl.startsWith('✦ all') || /^all\s+(?:styles|outfits|tops|bottoms|poses|locations|lighting|shots|options|categories|establishments|venues)\b/i.test(lbl) || txt === 'all') return true;
    if (/^(?:auto\s*·|🎨\s*theme\s*·\s*preset\s+default|keep reference|no color change|preserve · keep|none\b|no\s+cape|no\s+bag\b|no\s+eyewear\b|no\s+extra\s+layer|zero\s+veil|unobstructed\s*\(0%|no\s+concealment|default\b|standard\s+auto)/i.test(lbl)) return true;
    if (txt === 'keep_ref' || txt === 'none' || txt === 'auto') return true;
    return false;
  }

  function isMetaSourceOption(opt, fieldId) {
    if (!opt) return true;
    const txt = (opt.text || '').trim().toLowerCase();
    const lbl = (opt.label || '').trim().toLowerCase();
    if (txt === 'all' || txt === 'auto' || txt === 'none' || lbl.startsWith('✦ all')) return true;
    if (/^(?:auto\s*·|🎨\s*theme\s*·\s*preset\s+default|no\s+bag\b|no\s+eyewear\b|no\s+extra\s+layer)/i.test(lbl)) return true;
    if (/aspect|numimages/i.test(fieldId || '')) return true;
    return false;
  }

  // --------------------------------------------------------------------------
  // 2. DECLARATIVE SYNERGY RULES (Tier 1 curated + Tier 2 semantic graph)
  // --------------------------------------------------------------------------
  const SYNERGY_RULES = [
    // --- Moisture & Shine Physics ---
    {
      id: 'wet_with_flash_or_rim',
      whenAny: ['wet_look', 'damp_mist', 'sweat_glow'],
      targetAny: ['light_flash', 'light_golden_rim'],
      preferRoles: ['lighting'],
      weight: 34,
      short: 'Specular water glow',
      reason: 'Crisp direct flash or warm rim light catches specular droplets on wet/damp strands'
    },
    {
      id: 'wet_with_dewy_skin',
      whenAny: ['wet_look', 'damp_mist', 'swim_beach', 'sweat_glow'],
      targetAny: ['dewy_glass', 'sweat_glow', 'damp_mist'],
      preferRoles: ['finish', 'beauty'],
      weight: 30,
      short: 'Glass skin harmony',
      reason: 'Dewy hydrated skin finish keeps moisture realism cohesive from hair to face'
    },
    {
      id: 'dry_blowout_with_breeze_motion',
      whenAny: ['dry_blowout', 'hair_long', 'hair_fringe'],
      unless: ['wet_look'],
      targetAny: ['pose_turn_wind', 'hair_fringe', 'light_golden_rim'],
      preferRoles: ['pose_action', 'lighting', 'scene'],
      weight: 28,
      short: 'Feather lift & flow',
      reason: 'Subtle movement & golden rim backlight showcase airy layers and hair movement'
    },

    // --- Hair Updos & Neckline / Camera Pairing ---
    {
      id: 'updo_with_open_shoulders',
      whenAny: ['hair_updo'],
      targetAny: ['expose_shoulders', 'tat_exposed_zone'],
      preferRoles: ['wardrobe', 'tattoo'],
      weight: 36,
      short: 'Frames bare neck',
      reason: 'Keeps the nape, collarbones, and clean silhouette of your updo unobstructed'
    },
    {
      id: 'updo_with_profile_or_earrings',
      whenAny: ['hair_updo'],
      targetAny: ['cam_profile', 'jewelry_acc'],
      preferRoles: ['camera', 'acc_prop'],
      weight: 32,
      short: 'Shows ponytail line',
      reason: 'Highlights crown tension, temple baby hairs, and neck/earring geometry'
    },
    {
      id: 'short_hair_with_macro_and_sidelight',
      whenAny: ['hair_short'],
      targetAny: ['cam_macro_close', 'light_raking', 'light_moody', 'jewelry_acc'],
      preferRoles: ['camera', 'lighting', 'acc_prop'],
      weight: 33,
      short: 'Sculpts jawline',
      reason: 'Close framing and sculpting sidelight sharpen crop texture and bone structure'
    },
    {
      id: 'sleek_hair_with_flash_or_minimal',
      whenAny: ['hair_sleek'],
      targetAny: ['light_flash', 'evening_glam', 'expose_shoulders', 'dewy_glass'],
      preferRoles: ['lighting', 'wardrobe', 'finish'],
      weight: 29,
      short: 'Glossy editorial edge',
      reason: 'Amplifies glass-like strand alignment against clean minimalist wardrobe'
    },

    // --- Face Veil & Expression / Mystery Camera ---
    {
      id: 'veil_with_profile_and_mood',
      whenAny: ['hair_veil'],
      targetAny: ['cam_profile', 'pose_turn_wind', 'light_moody', 'light_golden_rim'],
      preferRoles: ['camera', 'pose_action', 'lighting'],
      weight: 34,
      short: 'Natural veil geometry',
      reason: 'Turned angles & atmospheric light make half-veiled strands look organic and candid'
    },

    // --- Salon & Barbershop Bimanual Rituals ---
    {
      id: 'razor_with_steam_and_macro',
      whenAny: ['tool_razor'],
      targetAny: ['tool_steam', 'cam_macro_close', 'cam_profile', 'light_golden_rim'],
      preferRoles: ['camera', 'acc_prop', 'lighting', 'pose_action'],
      weight: 38,
      short: 'Classic shave ritual',
      reason: 'Enhances straight-razor realism with steam towel warmth and crisp jawline visibility'
    },
    {
      id: 'shears_with_damp_and_clear_cape',
      whenAny: ['tool_shears'],
      targetAny: ['damp_mist', 'cape_open', 'cam_profile', 'light_golden_rim'],
      preferRoles: ['finish', 'acc_prop', 'camera'],
      weight: 36,
      short: 'Sharp scissor precision',
      reason: 'Light water mist aligns strands cleanly while clear cape detail keeps styling modern'
    },
    {
      id: 'clipper_with_profile_clean_light',
      whenAny: ['tool_clipper'],
      targetAny: ['cam_profile', 'light_raking', 'cape_open'],
      preferRoles: ['camera', 'lighting', 'acc_prop'],
      weight: 35,
      short: 'Reveals fade gradient',
      reason: 'Side profile & grazing light make clippered taper gradients clearly legible'
    },

    // --- Wardrobe -> Hair / Setting / Accessories ---
    {
      id: 'ethnic_with_jewelry_and_golden',
      whenAny: ['ethnic_couture'],
      targetAny: ['jewelry_acc', 'light_golden_rim', 'pose_turn_wind', 'hair_curls', 'hair_updo'],
      preferRoles: ['acc_prop', 'lighting', 'hair', 'pose_action'],
      weight: 36,
      short: 'Heritage cohesion',
      reason: 'Pairs traditional textiles with warm ambient glow, jhumkas/accents, and graceful drape'
    },
    {
      id: 'exposed_shoulders_with_updo_or_turn',
      whenAny: ['expose_shoulders', 'expose_midriff'],
      targetAny: ['hair_updo', 'pose_turn_wind', 'tat_exposed_zone', 'light_golden_rim'],
      preferRoles: ['hair', 'pose_action', 'tattoo', 'lighting'],
      weight: 33,
      short: 'Reveals shoulder line',
      reason: 'Elevates bare neckline/back cuts without heavy hair obscuring the silhouette'
    },
    {
      id: 'evening_with_moody_flash_and_sleek',
      whenAny: ['evening_glam'],
      targetAny: ['light_flash', 'light_moody', 'hair_updo', 'hair_sleek', 'jewelry_acc'],
      preferRoles: ['lighting', 'hair', 'acc_prop'],
      weight: 31,
      short: 'Editorial luxury look',
      reason: 'Sharpens satin sheen and dramatic highlights for a luxury after-hours finish'
    },
    {
      id: 'swim_with_wet_and_sun',
      whenAny: ['swim_beach'],
      targetAny: ['damp_mist', 'wet_look', 'dewy_glass', 'light_golden_rim', 'pose_turn_wind'],
      preferRoles: ['finish', 'lighting', 'pose_action'],
      weight: 35,
      short: 'Sun-drenched realism',
      reason: 'Water droplets, coastal breeze, and dewy highlights bring swimwear scenes to life'
    },
    {
      id: 'activewear_with_sweat_and_ponytail',
      whenAny: ['activewear'],
      targetAny: ['hair_updo', 'sweat_glow', 'damp_mist', 'cam_full_low', 'light_raking'],
      preferRoles: ['hair', 'finish', 'camera', 'lighting'],
      weight: 34,
      short: 'Athletic definition',
      reason: 'Secured high ponytail & exertion sheen emphasize athletic form and clean lines'
    },
    {
      id: 'street_casual_with_flash_or_stride',
      whenAny: ['casual_street'],
      targetAny: ['pose_turn_wind', 'cam_full_low', 'light_flash', 'hair_fringe'],
      preferRoles: ['camera', 'pose_action', 'lighting', 'hair'],
      weight: 28,
      short: 'Candid street energy',
      reason: 'Dynamic full-length framing & movement give casual denim/street looks editorial punch'
    },

    // --- Tattoo & Spa Specialized ---
    {
      id: 'tattoo_zone_with_bare_cut_and_sidelight',
      whenAny: ['tat_exposed_zone', 'tat_fine_detail', 'tat_bold_ink'],
      targetAny: ['expose_shoulders', 'expose_midriff', 'light_raking', 'cam_macro_close', 'hair_updo'],
      preferRoles: ['wardrobe', 'lighting', 'camera', 'hair'],
      weight: 40,
      short: 'Keeps ink visible',
      reason: 'Ensures open neckline geometry, clear hair placement, and raking sidelight reveal clean ink'
    },
    {
      id: 'spa_ritual_with_hair_clips_and_macro',
      whenAny: ['spa_ritual', 'tool_steam'],
      targetAny: ['hair_restraint_prop', 'hair_updo', 'cam_macro_close', 'dewy_glass', 'damp_mist'],
      preferRoles: ['hair_detail', 'camera', 'finish', 'hair'],
      weight: 38,
      short: 'Clean vanity focus',
      reason: 'Keeps loose strands clear of facial skin/makeup while macro optics showcase texture'
    },

    // --- Video / Romance Motion & Mood ---
    {
      id: 'video_motion_with_flowing_wind',
      whenAny: ['vid_motion_cam', 'pose_turn_wind', 'helmet_ride'],
      targetAny: ['hair_long', 'hair_fringe', 'pose_turn_wind', 'light_golden_rim'],
      preferRoles: ['hair', 'pose_action', 'scene', 'lighting'],
      weight: 35,
      short: 'Visible kinetic motion',
      reason: 'Dynamic camera or wind movement reads much more vividly on layered or moving hair'
    },
    {
      id: 'lighting_with_matching_camera_mood',
      whenAny: ['light_flash', 'light_moody', 'light_raking'],
      targetAny: ['pose_candid_expr', 'cam_macro_close', 'evening_glam', 'dewy_glass'],
      preferRoles: ['expression', 'camera', 'beauty', 'finish'],
      weight: 26,
      short: 'Matches light contrast',
      reason: 'Pairs expressive camera poise cleanly with high-contrast directional lighting'
    },
    {
      id: 'lighting_golden_with_warm_motion',
      whenAny: ['light_golden_rim'],
      targetAny: ['pose_turn_wind', 'hair_long', 'ethnic_couture', 'swim_beach', 'dewy_glass'],
      preferRoles: ['pose_action', 'hair', 'finish', 'wardrobe'],
      weight: 25,
      short: 'Sunlit depth glow',
      reason: 'Warm rim highlights bloom naturally around moving strands and luminous skin'
    },
    {
      id: 'macro_cam_with_skin_and_beauty',
      whenAny: ['cam_macro_close', 'cam_profile'],
      targetAny: ['dewy_glass', 'matte_skin', 'pose_candid_expr', 'light_raking', 'jewelry_acc'],
      preferRoles: ['finish', 'expression', 'lighting', 'beauty'],
      weight: 27,
      short: 'Sharp detail payoff',
      reason: 'Close framing rewards natural skin grain, crisp lip/eye prep, and raking catchlights'
    },
    {
      id: 'full_body_with_movement_outfit',
      whenAny: ['cam_full_low'],
      targetAny: ['pose_turn_wind', 'casual_street', 'ethnic_couture', 'activewear', 'expose_midriff'],
      preferRoles: ['pose_action', 'wardrobe'],
      weight: 26,
      short: 'Full silhouette showcase',
      reason: 'Full-frame perspective brings out stride posture and complete garment proportions'
    },
    {
      id: 'candid_expr_with_natural_action',
      whenAny: ['pose_candid_expr'],
      targetAny: ['pose_turn_wind', 'cam_macro_close', 'light_golden_rim', 'light_flash'],
      preferRoles: ['pose_action', 'camera', 'lighting'],
      weight: 24,
      short: 'Authentic spontaneous energy',
      reason: 'Spontaneous camera timing & crisp catchlights prevent stiff stock-photo framing'
    },
    {
      id: 'warm_tone_with_golden_and_earth',
      whenAny: ['hair_warm_tone'],
      targetAny: ['light_golden_rim', 'ethnic_couture', 'dewy_glass', 'jewelry_acc'],
      preferRoles: ['lighting', 'wardrobe', 'finish', 'acc_prop'],
      weight: 27,
      short: 'Enriches warm undertones',
      reason: 'Warm rim light and metallic accents bring out copper/honey richness in hair color'
    },
    {
      id: 'cool_dark_with_flash_or_minimal',
      whenAny: ['hair_cool_dark'],
      targetAny: ['light_flash', 'light_raking', 'scene_minimal_studio', 'evening_glam'],
      preferRoles: ['lighting', 'scene', 'wardrobe'],
      weight: 26,
      short: 'High-contrast tonal depth',
      reason: 'Clean directional light creates crisp separation against jet-black or cool ash tones'
    },
    {
      id: 'minimal_studio_with_sculpt_light_fit',
      whenAny: ['scene_minimal_studio'],
      targetAny: ['light_flash', 'light_raking', 'evening_glam', 'expose_shoulders', 'hair_sleek', 'hair_updo'],
      preferRoles: ['lighting', 'wardrobe', 'hair'],
      weight: 29,
      short: 'Zero-distraction editorial focus',
      reason: 'Seamless studio backdrops showcase sharp tailoring, sculpted hair lines, and flash contrast'
    },
    {
      id: 'outdoor_urban_with_breeze_and_stride',
      whenAny: ['scene_outdoor_urban'],
      targetAny: ['pose_turn_wind', 'light_golden_rim', 'casual_street', 'cam_full_low', 'hair_fringe'],
      preferRoles: ['pose_action', 'lighting', 'wardrobe', 'camera'],
      weight: 29,
      short: 'Natural street realism',
      reason: 'Walking stride, directional daylight, and light breeze sell authentic location photography'
    },
    {
      id: 'luxury_indoor_with_warm_satin',
      whenAny: ['scene_luxury_indoor'],
      targetAny: ['light_golden_rim', 'light_moody', 'evening_glam', 'jewelry_acc', 'dewy_glass'],
      preferRoles: ['lighting', 'wardrobe', 'acc_prop', 'beauty'],
      weight: 30,
      short: 'Upscale editorial warmth',
      reason: 'Warm interior ambiance complements satin silhouettes and subtle specular accents'
    },
    {
      id: 'bold_makeup_with_clean_face_framing',
      whenAny: ['makeup_bold_lip', 'face_sculpted'],
      targetAny: ['hair_updo', 'hair_sleek', 'cam_macro_close', 'light_raking', 'light_flash'],
      preferRoles: ['hair', 'camera', 'lighting'],
      weight: 31,
      short: 'Spotlights facial structure',
      reason: 'Pulling hair clean off the face with close framing maximizes eye/lip and contour precision'
    },
    {
      id: 'bare_makeup_with_soft_light_waves',
      whenAny: ['makeup_clean_bare', 'face_soft'],
      targetAny: ['light_golden_rim', 'hair_fringe', 'hair_curls', 'dewy_glass', 'pose_candid_expr'],
      preferRoles: ['lighting', 'hair', 'finish', 'expression'],
      weight: 28,
      short: 'Effortless natural freshness',
      reason: 'Soft diffused light and airy strands preserve authentic organic skin texture'
    },
    {
      id: 'gym_strength_with_updo_low_angle',
      whenAny: ['gym_strength'],
      targetAny: ['hair_updo', 'cam_full_low', 'sweat_glow', 'light_raking', 'activewear'],
      preferRoles: ['hair', 'camera', 'finish', 'lighting'],
      weight: 35,
      short: 'Power-lift clarity',
      reason: 'High ponytail keeps hair clear of the barbell while low-angle framing & raking light highlight form'
    },
    {
      id: 'heels_with_full_body_glam',
      whenAny: ['footwear_heels'],
      targetAny: ['cam_full_low', 'evening_glam', 'pose_turn_wind', 'expose_shoulders'],
      preferRoles: ['camera', 'wardrobe', 'pose_action'],
      weight: 34,
      short: 'Keeps shoes in frame',
      reason: 'Full-body or three-quarter framing ensures heels stay visible without awkward ankle cropping'
    },
    {
      id: 'casual_shoes_with_street_stride',
      whenAny: ['footwear_casual'],
      targetAny: ['casual_street', 'activewear', 'cam_full_low', 'pose_turn_wind'],
      preferRoles: ['wardrobe', 'camera', 'pose_action'],
      weight: 30,
      short: 'Grounded stride styling',
      reason: 'Pairs sneakers/trainers with full-length walking framing and street/athletic silhouettes'
    },
    {
      id: 'bold_red_with_evening_lip',
      whenAny: ['color_bold_red', 'color_mono_ivory'],
      targetAny: ['makeup_bold_lip', 'evening_glam', 'light_flash', 'light_moody', 'scene_minimal_studio'],
      preferRoles: ['beauty', 'wardrobe', 'lighting', 'scene'],
      weight: 29,
      short: 'Coordinated color palette',
      reason: 'Locks tonal cohesion across wardrobe accents, lip pigment, and studio contrast'
    },
    {
      id: 'vintage_era_with_blowout_and_warmth',
      whenAny: ['era_vintage'],
      targetAny: ['dry_blowout', 'hair_curls', 'hair_fringe', 'light_golden_rim', 'era_vintage'],
      preferRoles: ['hair', 'lighting', 'scene'],
      weight: 31,
      short: 'Authentic period finish',
      reason: 'Matches retro styling with era-faithful blowout volume, fringe, and warm film lighting'
    },
    {
      id: 'y2k_era_with_flash_sleek',
      whenAny: ['era_y2k'],
      targetAny: ['light_flash', 'hair_sleek', 'hair_updo', 'dewy_glass', 'expose_midriff'],
      preferRoles: ['lighting', 'hair', 'wardrobe'],
      weight: 31,
      short: 'Crisp Y2K flash energy',
      reason: 'Direct flash and sleek glossy hair lines nail authentic 2000s editorial texture'
    },
    {
      id: 'inpaint_mask_targeted_edits',
      whenAny: ['mask_face', 'mask_hair', 'mask_wardrobe'],
      targetAny: ['face_sculpted', 'dewy_glass', 'hair_updo', 'hair_fringe', 'expose_shoulders', 'evening_glam'],
      preferRoles: ['beauty', 'hair', 'wardrobe', 'finish'],
      weight: 34,
      short: 'Matches active mask zone',
      reason: 'Targets edits directly inside the active inpaint mask region for clean surgical blending'
    },
    {
      id: 'salon_atmosphere_with_camera',
      whenAny: ['salon_private', 'salon_bustling'],
      targetAny: ['cam_macro_close', 'cam_profile', 'light_golden_rim', 'pose_turn_wind'],
      preferRoles: ['camera', 'lighting'],
      weight: 27,
      short: 'Fits shop energy',
      reason: 'Balances focal framing and practical shop lighting with the chosen barbershop crowd level'
    },
    {
      id: 'video_long_take_with_motion',
      whenAny: ['vid_long_beat'],
      targetAny: ['vid_motion_cam', 'pose_turn_wind', 'hair_long', 'light_golden_rim'],
      preferRoles: ['camera', 'pose_action', 'hair', 'lighting'],
      weight: 30,
      short: 'Sustains extended motion',
      reason: 'Longer clip durations shine when paired with smooth camera travel and flowing hair physics'
    },
    {
      id: 'highlights_with_rim_and_waves',
      whenAny: ['hair_highlights'],
      targetAny: ['light_golden_rim', 'hair_long', 'dry_blowout', 'hair_curls'],
      preferRoles: ['lighting', 'hair', 'finish'],
      weight: 28,
      short: 'Illuminates color dimension',
      reason: 'Warm rim light and soft movement bring out multi-tonal highlights and balayage ribbon depth'
    },
    {
      id: 'brows_with_macro_framing',
      whenAny: ['brow_groomed'],
      targetAny: ['cam_macro_close', 'face_sculpted', 'makeup_clean_bare', 'dewy_glass'],
      preferRoles: ['camera', 'beauty', 'finish'],
      weight: 27,
      short: 'Frames brow architecture',
      reason: 'Close-up framing and balanced skin texture keep eyebrow detail crisp'
    },
    {
      id: 'bag_with_street_or_evening',
      whenAny: ['acc_bag'],
      targetAny: ['casual_street', 'evening_glam', 'cam_full_low', 'pose_turn_wind'],
      preferRoles: ['wardrobe', 'camera', 'pose_action'],
      weight: 27,
      short: 'Shows full outfit + bag',
      reason: 'Three-quarter or full framing keeps handbag styling and outfit silhouette balanced'
    },
    {
      id: 'tattoo_contour_with_macro_sidelight',
      whenAny: ['tat_contour_flow'],
      targetAny: ['light_raking', 'cam_macro_close', 'expose_shoulders', 'tat_exposed_zone'],
      preferRoles: ['lighting', 'camera', 'wardrobe', 'tattoo'],
      weight: 32,
      short: 'Follows body anatomy',
      reason: 'Grazing directional light and unobstructed skin emphasize anatomical tattoo flow'
    }
  ];

  // Role-level fallback harmony pairs so even unusual options produce clean enhancements
  const ROLE_AFFINITY = {
    hair: ['wardrobe', 'camera', 'lighting', 'finish'],
    hair_detail: ['hair', 'camera', 'wardrobe'],
    veil: ['camera', 'lighting', 'pose_action'],
    finish: ['lighting', 'camera', 'beauty'],
    beauty: ['camera', 'lighting', 'finish'],
    wardrobe: ['hair', 'acc_prop', 'lighting', 'camera'],
    acc_prop: ['wardrobe', 'camera', 'hair'],
    pose_action: ['camera', 'lighting', 'scene'],
    expression: ['camera', 'lighting', 'pose_action'],
    lighting: ['finish', 'camera', 'pose_action'],
    camera: ['pose_action', 'lighting', 'finish'],
    scene: ['lighting', 'wardrobe', 'camera'],
    tattoo: ['wardrobe', 'lighting', 'camera', 'hair'],
    general: ['lighting', 'camera', 'pose_action']
  };

  // --------------------------------------------------------------------------
  // 3. STUDIO ADAPTER NORMALIZATION (Works across all 11 studios)
  // --------------------------------------------------------------------------
  function getRawStudioGlobal() {
    if (root.AfterglowEngine && typeof root.AfterglowEngine.getActive === 'function') {
      const active = root.AfterglowEngine.getActive();
      if (active && typeof active.getFields === 'function') return active;
    }
    const candidates = [
      root.AfterglowStudio,
      root.AfterglowBeachResort,
      root.AfterglowGym,
      root.AfterglowMakeupSpa,
      root.AfterglowRomanceStudio,
      root.AfterglowStoryboard,
      root.AfterglowTattoo,
      root.AfterglowTransformation,
      root.AfterglowVideo,
      root.AfterglowImageDoctor
    ];
    for (const c of candidates) {
      if (c && typeof c.getFields === 'function') return c;
    }
    return null;
  }

  let registeredStudio = null;

  function resolveAdapter() {
    const api = registeredStudio || getRawStudioGlobal();
    if (!api) return null;

    const fields = api.getFields ? api.getFields() : {};
    const values = api.getValues ? api.getValues() : {};
    const mode = api.getMode ? api.getMode() : '';
    const wardrobeMode = api.getWardrobeMode ? api.getWardrobeMode() : '';
    const outputType = api.getOutputType ? api.getOutputType() : '';
    const lockedSet = api.getLockedFields ? api.getLockedFields() : null;

    let sections = api.getSections ? api.getSections() : [];
    if (!sections || !sections.length) {
      // Fallback: collect from DOM #tabs
      const domTabs = typeof document !== 'undefined' ? Array.from(document.querySelectorAll('#tabs .tab')) : [];
      sections = domTabs.map(t => ({
        id: t.dataset.section || t.dataset.sec || '',
        name: t.textContent.replace(/\s+/g, ' ').trim()
      })).filter(s => s.id);
    }

    function getFieldSectionId(fid) {
      const f = fields[fid];
      if (!f) return '';
      if (f.section) return f.section;
      const foundSec = sections.find(s =>
        (Array.isArray(s.fields) && s.fields.includes(fid)) ||
        (Array.isArray(s.fineTuneFields) && s.fineTuneFields.includes(fid))
      );
      if (foundSec) return foundSec.id;
      if (api === root.AfterglowImageDoctor) {
        if (f.cat === 'face' || f.cat === 'skin') return 'doctorFaceSec';
        if (f.cat === 'hair') return 'doctorHairSec';
        if (f.cat === 'wardrobe' || f.cat === 'accessories') return 'doctorWardrobeSec';
        if (f.cat === 'finish') return 'doctorFinishSec';
      }
      return '';
    }

    function getSectionLabel(secId) {
      if (!secId) return 'Settings';
      const s = sections.find(x => x.id === secId);
      const secTitle = s ? (s.name || s.label || '') : '';
      if (secTitle) return secTitle.replace(/^\d+\s*·\s*/, '').trim();
      return secId.replace(/Sec$/, '').replace(/([A-Z])/g, ' $1').trim();
    }

    function isLocked(fid) {
      if (fid === '__moisture__') return false;
      if (lockedSet && typeof lockedSet.has === 'function' && lockedSet.has(fid)) return true;
      if (root.AfterglowRefPicker?.isFieldLocked?.(fid)) return true;
      return false;
    }

    function isFieldRelevant(fid) {
      const f = fields[fid];
      if (!f || !Array.isArray(f.opts) || !f.opts.length) return false;
      const secId = getFieldSectionId(fid);

      // studio-core dual mode separation (photoshoot vs salon)
      if (mode === 'salon') {
        const validSecIds = new Set(sections.map(s => s.id));
        if (validSecIds.size && !validSecIds.has(secId)) return false;
      } else if (mode === 'photoshoot') {
        if (secId.startsWith('salon') || fid.startsWith('salon')) return false;
        if (secId === 'salonCollageSec') return false;
      }
      if (fid === 'tfBeforeState') return false;

      // Skip hidden collage section when not in collage mode
      if (secId && secId.toLowerCase().includes('collage') && outputType && outputType !== 'collage') {
        return false;
      }

      // Respect separates vs full-outfit wardrobeMode toggle
      if (wardrobeMode === 'separates' && /^(?:outfit|outfitCategory|beachOutfit|beachOutfitCategory|prepOutfit|prepOutfitCategory|romanceOutfit|romanceOutfitCategory|sbOutfit|sbOutfitCategory|tfAfterOutfit|tfOutfitCategory|vidOutfit|vidOutfitCategory)$/.test(fid)) {
        return false;
      }
      if (wardrobeMode && wardrobeMode !== 'separates' && /^(?:topCategory|topPiece|bottomCategory|bottomPiece|midriffStyling)$/.test(fid)) {
        return false;
      }
      return true;
    }

    function syncCategoryFilter(fid, opt) {
      const changed = [];
      const valCat = (api.getItemCategory ? api.getItemCategory(fid, opt) : opt?.cat) || '';
      if (!valCat || valCat === 'all' || valCat === 'General') return changed;
      const catFieldCandidates = [
        fid + 'Category',
        fid + 'Family',
        fid.replace(/Haircut$/, 'HairCategory').replace(/Hair$/, 'HairCategory').replace(/Hair$/, 'HairFamily'),
        fid === 'topPiece' ? 'topCategory' : '',
        fid === 'bottomPiece' ? 'bottomCategory' : '',
        fid === 'framing' ? 'shotCategory' : '',
        fid === 'background' ? 'sceneCategory' : '',
        fid === 'lighting' ? 'lightingCategory' : '',
        fid === 'pose' ? 'poseCategory' : '',
        fid === 'outfit' ? 'outfitCategory' : ''
      ].filter(Boolean);

      for (const cf of catFieldCandidates) {
        if (!fields[cf] || !Array.isArray(fields[cf].opts)) continue;
        const curCatVal = values[cf]?.text || 'all';
        if (curCatVal !== 'all' && curCatVal !== valCat) {
          const resetAll = fields[cf].opts.find(c => c.text === 'all') || fields[cf].opts.find(c => c.text === valCat);
          if (resetAll) {
            changed.push({ targetFieldId: cf, prevOption: values[cf], skipCategorySync: true });
            values[cf] = resetAll;
          }
        }
      }
      return changed;
    }

    function refreshStudioUI() {
      const activeTabEl = typeof document !== 'undefined' ? document.querySelector('#tabs .tab.active') : null;
      const curSec = activeTabEl ? (activeTabEl.dataset.section || activeTabEl.dataset.sec || '') : '';
      if (typeof api.renderFields === 'function') {
        api.renderFields();
      } else if (typeof api.renderSectionContents === 'function' && curSec) {
        api.renderSectionContents(curSec);
      }
      if (typeof api.buildPrompt === 'function') api.buildPrompt();
      if (typeof api.save === 'function') api.save();
    }

    return {
      api,
      fields,
      values,
      sections,
      getFieldSectionId,
      getSectionLabel,
      isLocked,
      isFieldRelevant,
      syncCategoryFilter,
      refreshStudioUI,
      goSection(secId) {
        if (!secId) return false;
        if (typeof api.goSection === 'function') {
          api.goSection(secId);
          return true;
        }
        if (typeof document !== 'undefined') {
          const btn = document.querySelector(`#tabs .tab[data-section="${escSel(secId)}"], #tabs .tab[data-sec="${escSel(secId)}"]`)
            || Array.from(document.querySelectorAll('#tabs .tab')).find(t => t.textContent.toLowerCase().includes(getSectionLabel(secId).toLowerCase()));
          if (btn) {
            btn.click();
            return true;
          }
        }
        return false;
      },
      getActiveSectionId() {
        if (typeof document === 'undefined') return '';
        const t = document.querySelector('#tabs .tab.active');
        return t ? (t.dataset.section || t.dataset.sec || '') : '';
      }
    };
  }

  // --------------------------------------------------------------------------
  // 4. CORE SUGGESTION MATCHING & RANKING ENGINE
  // --------------------------------------------------------------------------
  function getFieldText(values, fieldId) {
    const v = values?.[fieldId];
    return v ? `${v.label || ''} ${v.text || ''}`.trim() : '';
  }

  function formatRuleReason(rule) {
    return rule.reason;
  }

  function findSuggestions(source, overrideAdapter) {
    const adapter = overrideAdapter || resolveAdapter();
    if (!adapter || !source || !source.option) return [];
    const { fields, values } = adapter;
    const srcFieldId = source.fieldId || '';
    const srcOpt = source.option;
    if (isMetaSourceOption(srcOpt, srcFieldId)) return [];

    const srcTags = extractSemanticTags(srcOpt, srcFieldId);
    const srcToneWords = new Set((`${srcOpt.label || ''} ${srcOpt.text || ''}`).toLowerCase().match(/\b(?:editorial|vintage|retro|dramatic|moody|golden|neon|luxury|street|cinematic|wet|damp|matte|glossy|bohemian|festive|minimalist)\b/g) || []);
    if (!srcTags.size && !srcToneWords.size) return [];

    const activeRules = SYNERGY_RULES.filter(r => {
      const hitsWhen = r.whenAny.some(t => srcTags.has(t));
      if (!hitsWhen) return false;
      if (r.unless && r.unless.some(t => srcTags.has(t))) return false;
      return true;
    });

    const srcRole = inferFieldRole(srcFieldId, fields[srcFieldId]);
    const affinityRoles = new Set(ROLE_AFFINITY[srcRole] || ROLE_AFFINITY.general);
    const activeSec = adapter.getActiveSectionId();
    const rawPrompt = typeof document !== 'undefined' ? (document.getElementById('prompt')?.value || '') : '';

    const candidatesByField = new Map();

    // Helper to evaluate a candidate option
    const evaluateCandidate = (tgtFieldId, tgtOpt, secId) => {
      if (!tgtOpt || tgtFieldId === srcFieldId) return;
      if (isSkippableTargetOption(tgtOpt)) return;
      const curVal = values[tgtFieldId];
      if (curVal && (curVal === tgtOpt || curVal.label === tgtOpt.label)) return;

      const tgtTags = extractSemanticTags(tgtOpt, tgtFieldId);
      const tgtRole = inferFieldRole(tgtFieldId, fields[tgtFieldId]);

      // Do not suggest full outfit when user is actively editing topPiece/bottomPiece separates
      if (/^(?:topPiece|bottomPiece|midriffStyling)$/.test(srcFieldId) && /^(?:outfit|beachOutfit|prepOutfit|romanceOutfit|sbOutfit|tfAfterOutfit|vidOutfit)$/.test(tgtFieldId)) return;

      let bestScore = 0;
      let bestRule = null;

      for (const rule of activeRules) {
        if (rule.preferRoles && !rule.preferRoles.includes(tgtRole)) continue;
        const matchedTargetTags = rule.targetAny.filter(t => tgtTags.has(t));
        if (!matchedTargetTags.length) continue;
        const sc = rule.weight + (matchedTargetTags.length - 1) * 8 + 10;
        if (sc > bestScore) {
          bestScore = sc;
          bestRule = rule;
        }
      }

      // Role affinity fallback if no strong rule hit, but shared semantic or tonal bridge exists
      if (!bestRule && affinityRoles.has(tgtRole)) {
        const overlap = [...srcTags].filter(t => tgtTags.has(t));
        const tgtBlob = `${tgtOpt.label || ''} ${tgtOpt.text || ''}`.toLowerCase();
        const sharedTones = [...srcToneWords].filter(w => tgtBlob.includes(w));
        if (overlap.length || sharedTones.length) {
          bestScore = 15 + overlap.length * 4 + sharedTones.length * 3;
          bestRule = {
            id: 'shared_harmony',
            short: sharedTones.length ? `${sharedTones[0]} harmony` : 'Cohesive vibe',
            reason: `Harmonizes ${resolveFieldLabel(fields[tgtFieldId], tgtFieldId)} (${sharedTones[0] || tgtRole}) with your ${(srcOpt.label || srcOpt.text || 'selected').split(/[·—]/)[0].trim()} choice`
          };
        }
      }

      if (!bestRule || bestScore < 18) return;

      // Conflict exclusion via AfterglowLinter
      if (root.AfterglowLinter?.getOptionConflict && rawPrompt) {
        const curFieldTxt = getFieldText(values, tgtFieldId);
        const candTxt = `${tgtOpt.label || ''} ${tgtOpt.text || ''}`;
        const conflict = root.AfterglowLinter.getOptionConflict(candTxt, curFieldTxt, rawPrompt);
        if (conflict) return;
      }

      // Bonus for variety: slightly boost current section so user sees at least 1 immediate tweak + cross-tab upgrades
      const sameSection = !!(activeSec && secId && secId === activeSec);
      const totalScore = bestScore + (sameSection ? 4 : 2);

      const prevBest = candidatesByField.get(tgtFieldId);
      if (!prevBest || totalScore > prevBest.score) {
        candidatesByField.set(tgtFieldId, {
          targetFieldId: tgtFieldId,
          targetFieldLabel: tgtFieldId === '__moisture__' ? 'Hair Moisture State' : resolveFieldLabel(fields[tgtFieldId], tgtFieldId),
          option: tgtOpt,
          score: totalScore,
          sameSection,
          sectionId: secId,
          sectionLabel: secId ? adapter.getSectionLabel(secId) : 'Active Settings',
          locked: adapter.isLocked(tgtFieldId),
          shortBadge: bestRule.short,
          reason: formatRuleReason(bestRule),
          applied: false
        });
      }
    };

    // Scan all relevant studio fields (current tab + other tabs)
    Object.keys(fields).forEach(fid => {
      if (fid === srcFieldId) return;
      if (!adapter.isFieldRelevant(fid)) return;
      const role = inferFieldRole(fid, fields[fid]);
      if (role === 'meta') return;
      const secId = adapter.getFieldSectionId(fid);
      const opts = fields[fid].opts || [];
      for (const opt of opts) {
        evaluateCandidate(fid, opt, secId);
      }
    });

    // Synthetic Moisture target when studio supports setMoisture() & user didn't just trigger moisture
    if (typeof adapter.api.setMoisture === 'function' && srcFieldId !== '__moisture__') {
      const curMoist = adapter.api.getMoisture ? adapter.api.getMoisture() : '';
      const moistCandidates = [
        { label: 'Damp / Mist-Sprayed Hair', text: 'evenly misted damp hair with fine water droplets', value: 'damp', cat: 'moisture' },
        { label: 'Soaked Wet Hair', text: 'soaked wet dripping water-clumped hair', value: 'wet', cat: 'moisture' },
        { label: 'Dry & High-Volume Finish', text: 'dry voluminous blown-out salon finish', value: 'dry', cat: 'moisture' }
      ];
      for (const mc of moistCandidates) {
        if (mc.value !== curMoist) {
          // Temporarily treat fields.__moisture__ lookup cleanly
          const fakeRules = activeRules.filter(r => {
            const mTags = extractSemanticTags(mc, '__moisture__');
            return r.targetAny.some(t => mTags.has(t));
          });
          if (fakeRules.length) {
            const topR = fakeRules.sort((a, b) => b.weight - a.weight)[0];
            const conflict = (root.AfterglowLinter?.getOptionConflict && rawPrompt)
              ? root.AfterglowLinter.getOptionConflict(`${mc.label} ${mc.text}`, curMoist, rawPrompt)
              : null;
            if (!conflict) {
              const candScore = topR.weight + 6;
              const prevMoist = candidatesByField.get('__moisture__');
              if (!prevMoist || candScore > prevMoist.score) {
                candidatesByField.set('__moisture__', {
                  targetFieldId: '__moisture__',
                  targetFieldLabel: 'Hair Moisture State',
                  option: mc,
                  score: candScore,
                  sameSection: false,
                  sectionId: '',
                  sectionLabel: 'Moisture Toggle',
                  locked: false,
                  shortBadge: topR.short,
                  reason: topR.reason,
                  applied: false
                });
              }
            }
          }
        }
      }
    }

    // Rank across distinct fields: ensure diverse roles, zero inter-suggestion conflicts, and at most 3 cards
    const ranked = Array.from(candidatesByField.values()).sort((a, b) => b.score - a.score);
    const chosen = [];
    const seenRoles = new Set();

    const isCohesiveWithChosen = (item) => {
      if (!chosen.length) return true;
      const candBlob = `${item.option.label || ''} ${item.option.text || ''}`;
      const chosenBlob = chosen.map(c => `${c.option.label || ''} ${c.option.text || ''}`).join(' ');
      if (root.AfterglowLinter?.getOptionConflict && root.AfterglowLinter.getOptionConflict(candBlob, '', chosenBlob)) {
        return false;
      }
      // Prevent pairing bright daylight/golden hour with moody night/twilight in the same recommendation set
      const dayRe = /\b(?:golden\s+hour|midday|morning|daylight|sunlight|noon)\b/gi;
      const nightRe = /\b(?:night|midnight|twilight|dusk|candlelight|neon[- ]lit)\b/gi;
      const candDay = hasPositiveMatch(candBlob, dayRe);
      const candNight = hasPositiveMatch(candBlob, nightRe);
      const chosenDay = hasPositiveMatch(chosenBlob, dayRe);
      const chosenNight = hasPositiveMatch(chosenBlob, nightRe);
      if ((candDay && chosenNight) || (candNight && chosenDay)) return false;
      return true;
    };

    // First pass: prefer distinct roles (e.g. 1 Wardrobe/Hair + 1 Camera + 1 Lighting)
    for (const item of ranked) {
      const r = inferFieldRole(item.targetFieldId, fields[item.targetFieldId]);
      if (seenRoles.has(r) && chosen.length < 2) continue;
      if (!isCohesiveWithChosen(item)) continue;
      seenRoles.add(r);
      chosen.push(item);
      if (chosen.length >= 3) break;
    }
    // Fill up to 3 if needed
    for (const item of ranked) {
      if (chosen.length >= 3) break;
      if (!chosen.includes(item) && isCohesiveWithChosen(item)) chosen.push(item);
    }
    return chosen;
  }

  // Passive scoring for dropdown choices & Option Browser cards
  function getOptionSynergy(fieldId, candidateOpt, overrideAdapter) {
    if (!candidateOpt || isSkippableTargetOption(candidateOpt)) return null;
    const adapter = overrideAdapter || resolveAdapter();
    if (!adapter) return null;
    const { fields, values } = adapter;
    const candTags = extractSemanticTags(candidateOpt, fieldId);
    if (!candTags.size) return null;
    const tgtRole = inferFieldRole(fieldId, fields[fieldId]);

    // Check against active anchors: prioritize last user-selected Option A, plus non-default selections
    const anchors = [];
    if (sessionState.lastSource && sessionState.lastSource.fieldId !== fieldId) {
      anchors.push(sessionState.lastSource);
    }
    Object.keys(values).forEach(k => {
      if (k === fieldId || !values[k] || !fields[k]) return;
      if (isMetaSourceOption(values[k], k)) return;
      const isDefaultZero = fields[k].opts && fields[k].opts[0] === values[k] && fields[k].def === 0;
      if (!isDefaultZero || sessionState.lastSource?.fieldId === k) {
        anchors.push({ fieldId: k, option: values[k] });
      }
    });

    if (!anchors.length) return null;

    let best = null;
    for (const anc of anchors.slice(0, 6)) {
      const aTags = extractSemanticTags(anc.option, anc.fieldId);
      if (!aTags.size) continue;
      for (const rule of SYNERGY_RULES) {
        if (!rule.whenAny.some(t => aTags.has(t))) continue;
        if (rule.unless && rule.unless.some(t => aTags.has(t))) continue;
        const matched = rule.targetAny.filter(t => candTags.has(t));
        if (!matched.length) continue;
        let sc = rule.weight + (rule.preferRoles?.includes(tgtRole) ? 10 : 0);
        if (anc === sessionState.lastSource) sc += 12;
        if (sc >= 26 && (!best || sc > best.score)) {
          const shortSrc = (anc.option.label || '').split(/[·—]/)[0].trim().slice(0, 24);
          best = {
            score: sc,
            ruleId: rule.id,
            shortTarget: shortSrc,
            shortBadge: rule.short,
            reason: `${rule.reason} (pairs with ${shortSrc})`
          };
        }
      }
    }
    return best;
  }

  // --------------------------------------------------------------------------
  // 5. SESSION STATE, APPLY, APPLY ALL, AND UNDO
  // --------------------------------------------------------------------------
  const sessionState = {
    lastSource: null,       // { fieldId, option, fieldEl }
    suggestions: [],        // Array of suggestion items
    dismissedKey: '',
    undoStack: [],          // Array of batches: [{ targetFieldId, prevOption, isMoisture }]
    suppressEventsUntil: 0
  };

  function capturePrevValue(adapter, targetFieldId) {
    if (targetFieldId === '__moisture__') {
      return adapter.api.getMoisture ? adapter.api.getMoisture() : 'dry';
    }
    return adapter.values[targetFieldId];
  }

  function restoreValue(adapter, entry) {
    if (entry.targetFieldId === '__moisture__' && typeof adapter.api.setMoisture === 'function') {
      adapter.api.setMoisture(entry.prevOption);
      return;
    }
    if (entry.prevOption !== undefined) {
      adapter.values[entry.targetFieldId] = entry.prevOption;
      if (!entry.skipCategorySync) {
        adapter.syncCategoryFilter(entry.targetFieldId, entry.prevOption);
      }
    }
  }

  function applySuggestionItem(item, overrideAdapter) {
    const adapter = overrideAdapter || resolveAdapter();
    if (!adapter || !item) return { ok: false, reason: 'no_adapter' };
    if (adapter.isLocked(item.targetFieldId)) {
      item.locked = true;
      return { ok: false, reason: 'locked' };
    }

    const prev = capturePrevValue(adapter, item.targetFieldId);
    sessionState.suppressEventsUntil = Date.now() + 250;
    const extraChanges = [];

    if (item.targetFieldId === '__moisture__' && typeof adapter.api.setMoisture === 'function') {
      adapter.api.setMoisture(item.option.value);
    } else {
      adapter.values[item.targetFieldId] = item.option;
      const catChanges = adapter.syncCategoryFilter(item.targetFieldId, item.option);
      if (Array.isArray(catChanges)) extraChanges.push(...catChanges);
      adapter.refreshStudioUI();
    }

    item.applied = true;
    sessionState.undoStack.push([
      { targetFieldId: item.targetFieldId, prevOption: prev, itemRef: item },
      ...extraChanges
    ]);
    renderCard();
    return { ok: true };
  }

  function applyAllSuggestions(overrideAdapter) {
    const adapter = overrideAdapter || resolveAdapter();
    if (!adapter || !sessionState.suggestions.length) return 0;

    const batch = [];
    sessionState.suppressEventsUntil = Date.now() + 300;

    for (const item of sessionState.suggestions) {
      if (item.applied || adapter.isLocked(item.targetFieldId)) {
        item.locked = adapter.isLocked(item.targetFieldId);
        continue;
      }
      const prev = capturePrevValue(adapter, item.targetFieldId);
      if (item.targetFieldId === '__moisture__' && typeof adapter.api.setMoisture === 'function') {
        adapter.api.setMoisture(item.option.value);
      } else {
        adapter.values[item.targetFieldId] = item.option;
        const catChanges = adapter.syncCategoryFilter(item.targetFieldId, item.option);
        if (Array.isArray(catChanges)) batch.push(...catChanges);
      }
      item.applied = true;
      batch.push({ targetFieldId: item.targetFieldId, prevOption: prev, itemRef: item });
    }

    if (batch.length) {
      sessionState.undoStack.push(batch);
      adapter.refreshStudioUI();
      renderCard();
    }
    return batch.length;
  }

  function undoLast(overrideAdapter) {
    const adapter = overrideAdapter || resolveAdapter();
    if (!adapter || !sessionState.undoStack.length) return false;
    const batch = sessionState.undoStack.pop();
    sessionState.suppressEventsUntil = Date.now() + 250;
    for (let i = batch.length - 1; i >= 0; i--) {
      restoreValue(adapter, batch[i]);
      if (batch[i].itemRef) batch[i].itemRef.applied = false;
    }
    adapter.refreshStudioUI();
    renderCard();
    return true;
  }

  // --------------------------------------------------------------------------
  // 6. INLINE CARD RENDERER & SURGICAL DOM MOUNT
  // --------------------------------------------------------------------------
  let mountingDepth = 0;

  function removeExistingCard() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('.ag-synergy-card').forEach(n => n.remove());
  }

  function buildCardElement(adapter) {
    const srcLabel = (sessionState.lastSource?.option?.label || 'Selected Option').split(/[·—]/)[0].trim();
    const suggestions = sessionState.suggestions;
    const hasUnappliedUnlocked = suggestions.some(s => !s.applied && !adapter.isLocked(s.targetFieldId));
    const canUndo = sessionState.undoStack.length > 0;
    const lastBatch = canUndo ? sessionState.undoStack[sessionState.undoStack.length - 1] : null;
    const undoFieldNames = lastBatch
      ? [...new Set(lastBatch.filter(e => !e.skipCategorySync).map(e => {
          const fid = e.targetFieldId;
          return fid === '__moisture__' ? 'Hair Moisture State' : resolveFieldLabel(adapter.fields[fid], fid);
        }))]
      : [];
    const undoTitle = undoFieldNames.length
      ? `Undo last Synergy apply (reverts ${undoFieldNames.join(', ')})`
      : 'Revert last Synergy apply';

    const card = document.createElement('div');
    card.className = 'ag-synergy-card';
    card.id = 'agSynergyCard';
    card.setAttribute('role', 'region');
    card.setAttribute('aria-label', 'Synergy Enhancements');

    const rowsHtml = suggestions.map((s, idx) => {
      const optTitle = s.option.label.split(' · ').slice(-1)[0].split(' — ').slice(-1)[0];
      const locked = adapter.isLocked(s.targetFieldId);
      const tabBadge = s.sameSection
        ? `<span class="ag-syn-tab is-here">${escapeHtml(s.targetFieldLabel)}</span>`
        : `<span class="ag-syn-tab">${escapeHtml(s.sectionLabel)} · ${escapeHtml(s.targetFieldLabel)}</span>`;

      let actionBtns = '';
      if (locked) {
        actionBtns = `<span class="ag-syn-lock-pill" title="Unlock field to allow Synergy changes">🔒 Locked</span>`;
      } else if (s.applied) {
        actionBtns = `<span class="ag-syn-applied-pill">✓ Applied</span>`;
      } else {
        actionBtns = `<button type="button" class="btn btn-primary btn-small ag-syn-apply" data-idx="${idx}">+ Apply</button>`;
      }
      if (!s.sameSection && s.sectionId) {
        actionBtns += `<button type="button" class="btn btn-quiet btn-small ag-syn-jump" data-idx="${idx}" title="Jump to ${escapeHtml(s.sectionLabel)} tab">Jump →</button>`;
      }

      return `
        <div class="ag-synergy-item ${s.applied ? 'is-applied' : ''} ${locked ? 'is-locked' : ''}">
          <div class="ag-syn-item-info">
            <div class="ag-syn-meta-row">
              ${tabBadge}
              <span class="ag-syn-short">${escapeHtml(s.shortBadge)}</span>
            </div>
            <div class="ag-syn-opt-name">${escapeHtml(optTitle)}</div>
            <div class="ag-syn-why">Enhances look: ${escapeHtml(s.reason)}</div>
          </div>
          <div class="ag-syn-actions">${actionBtns}</div>
        </div>
      `;
    }).join('');

    card.innerHTML = `
      <div class="ag-synergy-head">
        <div class="ag-synergy-title">
          <span class="ag-syn-spark">✨</span>
          <span>Synergy picks for <strong>${escapeHtml(srcLabel)}</strong></span>
        </div>
        <div class="ag-synergy-head-btns">
          ${canUndo ? `<button type="button" class="btn btn-quiet btn-small ag-syn-undo" title="${escapeHtml(undoTitle)}">↺ Undo</button>` : ''}
          ${hasUnappliedUnlocked && suggestions.length > 1 ? `<button type="button" class="btn btn-secondary btn-small ag-syn-apply-all">⚡ Apply All</button>` : ''}
          <button type="button" class="btn btn-quiet btn-small ag-syn-close" title="Dismiss suggestions">✕</button>
        </div>
      </div>
      <div class="ag-synergy-list">${rowsHtml}</div>
    `;

    card.querySelectorAll('.ag-syn-apply').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = suggestions[Number(btn.dataset.idx)];
        if (item) applySuggestionItem(item, adapter);
      });
    });

    card.querySelectorAll('.ag-syn-jump').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = suggestions[Number(btn.dataset.idx)];
        if (!item || !item.sectionId) return;
        adapter.goSection(item.sectionId);
        setTimeout(() => {
          const eid = escSel(item.targetFieldId);
          const el = document.querySelector(`[data-field-id="${eid}"], [data-id="${eid}"], #field_${eid}, #field-${eid}`)?.closest('.field');
          if (el) {
            let cur = el.parentElement;
            while (cur) {
              if (cur.tagName === 'DETAILS' && !cur.open) cur.open = true;
              cur = cur.parentElement;
            }
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('atelier-flash');
            setTimeout(() => el.classList.remove('atelier-flash'), 1400);
          }
        }, 60);
      });
    });

    card.querySelector('.ag-syn-apply-all')?.addEventListener('click', (e) => {
      e.stopPropagation();
      applyAllSuggestions(adapter);
    });
    card.querySelector('.ag-syn-undo')?.addEventListener('click', (e) => {
      e.stopPropagation();
      undoLast(adapter);
    });
    card.querySelector('.ag-syn-close')?.addEventListener('click', (e) => {
      e.stopPropagation();
      dismiss();
    });

    return card;
  }

  function renderCard() {
    if (typeof document === 'undefined') return;
    const adapter = resolveAdapter();
    if (!adapter) return;
    mountingDepth++;
    try {
      removeExistingCard();
      if (!sessionState.suggestions.length) return;

      const host = document.getElementById('fields');
      if (!host) return;
      const card = buildCardElement(adapter);

      // Anchor directly beneath source field row when visible in #fields, else bottom of #fields
      const srcId = sessionState.lastSource?.fieldId;
      const srcEsc = srcId ? escSel(srcId) : '';
      let srcFieldEl = srcId
        ? (host.querySelector(`.field[data-field-id="${srcEsc}"]`)
          || host.querySelector(`.custom-select[data-id="${srcEsc}"]`)?.closest('.field')
          || document.getElementById(`field_${srcId}`)?.closest('.field'))
        : null;

      if (srcFieldEl && srcFieldEl.parentElement === host) {
        if (srcFieldEl.nextSibling) host.insertBefore(card, srcFieldEl.nextSibling);
        else host.appendChild(card);
      } else {
        host.appendChild(card);
      }
    } finally {
      setTimeout(() => { mountingDepth = Math.max(0, mountingDepth - 1); }, 0);
    }
  }

  function dismiss() {
    if (sessionState.lastSource) {
      sessionState.dismissedKey = `${sessionState.lastSource.fieldId}::${sessionState.lastSource.option?.label || ''}`;
    }
    sessionState.suggestions = [];
    removeExistingCard();
  }

  function evaluateSelection(fieldId, option, forceShow = true) {
    if (Date.now() < sessionState.suppressEventsUntil) return [];
    const adapter = resolveAdapter();
    if (!adapter || !option) return [];
    const key = `${fieldId}::${option.label || ''}`;
    if (!forceShow && sessionState.dismissedKey === key) return [];

    sessionState.dismissedKey = '';
    sessionState.lastSource = { fieldId, option };
    sessionState.suggestions = findSuggestions(sessionState.lastSource, adapter);
    renderCard();
    return sessionState.suggestions;
  }

  // --------------------------------------------------------------------------
  // 7. MENU & NATIVE SELECT SYNERGY BADGE DECORATION
  // --------------------------------------------------------------------------
  function decorateCustomSelectMenu(customSelectEl) {
    if (!customSelectEl) return;
    const fieldEl = customSelectEl.closest('.field');
    const fid = customSelectEl.dataset.id
      || fieldEl?.dataset?.fieldId
      || '';
    if (!fid) return;
    const adapter = resolveAdapter();
    if (!adapter) return;
    const fieldDef = adapter.fields[fid];

    customSelectEl.querySelectorAll('.choice').forEach(btn => {
      btn.classList.remove('ag-opt-synergy');
      delete btn.dataset.synergyBadge;
      if (btn.classList.contains('selected') || btn.classList.contains('ag-opt-blocked')) return;

      const idx = btn.dataset.index !== undefined ? Number(btn.dataset.index) : -1;
      const optObj = (fieldDef && Array.isArray(fieldDef.opts) && idx >= 0 && fieldDef.opts[idx])
        ? fieldDef.opts[idx]
        : {
            label: btn.dataset.label || btn.querySelector('.choice-title')?.textContent || btn.textContent || '',
            text: btn.dataset.text || btn.dataset.searchBlob || '',
            cat: btn.dataset.cat || ''
          };

      const syn = getOptionSynergy(fid, optObj, adapter);
      if (syn) {
        if (btn.dataset.origTitle === undefined) btn.dataset.origTitle = btn.title || '';
        btn.classList.add('ag-opt-synergy');
        btn.dataset.synergyBadge = `✨ ${syn.shortTarget}`;
        btn.title = `✨ Enhances ${syn.shortTarget}: ${syn.reason}`;
      } else if (btn.dataset.origTitle !== undefined) {
        btn.title = btn.dataset.origTitle;
        delete btn.dataset.origTitle;
      } else if (btn.title && btn.title.startsWith('✨ Enhances')) {
        btn.title = '';
      }
    });
  }

  function decorateNativeSelect(selectEl) {
    if (!selectEl) return;
    const adapter = resolveAdapter();
    if (!adapter) return;
    const fid = (selectEl.id || '').replace(/^field_/, '');
    const fieldDef = adapter.fields[fid];
    if (!fieldDef || !Array.isArray(fieldDef.opts)) return;

    const optByLabel = new Map();
    for (const o of fieldDef.opts) {
      if (o && o.label !== undefined && !optByLabel.has(o.label)) optByLabel.set(o.label, o);
    }

    Array.from(selectEl.options).forEach((optEl, i) => {
      if (i === selectEl.selectedIndex || optEl.disabled) return;
      const optObj = optByLabel.get(optEl.value) || optByLabel.get(optEl.textContent) || {
        label: optEl.textContent,
        text: optEl.value
      };
      const syn = getOptionSynergy(fid, optObj, adapter);
      if (syn) {
        if (optEl.dataset.origTitle === undefined) optEl.dataset.origTitle = optEl.title || '';
        optEl.title = `✨ Enhances ${syn.shortTarget}: ${syn.reason}`;
      } else if (optEl.dataset.origTitle !== undefined) {
        optEl.title = optEl.dataset.origTitle;
        delete optEl.dataset.origTitle;
      } else if (optEl.title && optEl.title.startsWith('✨ Enhances')) {
        optEl.title = '';
      }
    });
  }

  // --------------------------------------------------------------------------
  // 8. UNIVERSAL EVENT LISTENERS ACROSS ALL 11 STUDIOS
  // --------------------------------------------------------------------------
  function inferFieldIdFromDom(el) {
    const cs = el.closest?.('.custom-select');
    if (cs?.dataset?.id) return cs.dataset.id;
    const fld = el.closest?.('.field');
    if (fld?.dataset?.fieldId) return fld.dataset.fieldId;
    const lbl = fld?.querySelector('.label-row label, .field-label > span, :scope > label')?.textContent?.trim();
    const adapter = resolveAdapter();
    if (lbl && adapter) {
      const matched = Object.keys(adapter.fields).find(k => resolveFieldLabel(adapter.fields[k], k) === lbl);
      if (matched) return matched;
    }
    return '';
  }

  let fieldsObserver = null;

  function initSynergy() {
    if (typeof document === 'undefined' || root.__agSynergyInitialized) return;
    root.__agSynergyInitialized = true;

    let lastStructuredEventAt = 0;

    // 1. Structured custom event from studio-core / OptionBrowser
    document.addEventListener('afterglow:option-selected', (e) => {
      const det = e.detail || {};
      if (!det.fieldId || !det.option) return;
      lastStructuredEventAt = Date.now();
      evaluateSelection(det.fieldId, det.option, true);
    });

    // 2. Fallback click listener for standalone .custom-select .choice, pills, quick-chips, & menu open
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest?.('.select-trigger, .custom-select-trigger');
      if (trigger) {
        const cs = trigger.closest('.custom-select');
        if (cs) setTimeout(() => decorateCustomSelectMenu(cs), 5);
        return;
      }

      if (e.target.closest?.('#agSynergyCard')) return;

      const choiceBtn = e.target.closest?.('.custom-select .choice');
      if (choiceBtn && !choiceBtn.classList.contains('ag-opt-blocked')) {
        const fid = inferFieldIdFromDom(choiceBtn);
        setTimeout(() => {
          if (Date.now() - lastStructuredEventAt < 100) return;
          const adapter = resolveAdapter();
          if (!adapter || !fid) return;
          const opt = adapter.values[fid] || {
            label: choiceBtn.dataset.label || choiceBtn.querySelector('.choice-title')?.textContent || choiceBtn.textContent || '',
            text: choiceBtn.dataset.text || choiceBtn.dataset.searchBlob || '',
            cat: choiceBtn.dataset.cat || ''
          };
          evaluateSelection(fid, opt, true);
        }, 25);
        return;
      }

      const moistBtn = e.target.closest?.('.moisture-pill');
      if (moistBtn) {
        setTimeout(() => {
          const val = moistBtn.dataset.moisture || 'dry';
          evaluateSelection('__moisture__', {
            label: moistBtn.textContent.trim(),
            text: val === 'wet' ? 'soaked dripping wet water-clumped hair' : (val === 'damp' ? 'evenly misted damp hair droplets' : 'dry voluminous blown-out salon finish'),
            value: val
          }, true);
        }, 25);
        return;
      }

      const exprBtn = e.target.closest?.('[data-expoverride], [data-expression-override], .ref-expr-btn');
      if (exprBtn) {
        setTimeout(() => {
          evaluateSelection('__expression__', {
            label: exprBtn.textContent.trim(),
            text: exprBtn.textContent.trim() + ' facial expression'
          }, true);
        }, 25);
        return;
      }

      const capeBtn = e.target.closest?.('button[data-cape]');
      if (capeBtn) {
        setTimeout(() => {
          const adapter = resolveAdapter();
          const opt = adapter?.values?.salonCape || { label: capeBtn.textContent.trim(), text: capeBtn.textContent.trim() };
          evaluateSelection('salonCape', opt, true);
        }, 25);
        return;
      }

      const windBtn = e.target.closest?.('button[data-wind]');
      if (windBtn) {
        setTimeout(() => {
          evaluateSelection('__wind__', {
            label: `Wind: ${windBtn.textContent.trim()}`,
            text: `${windBtn.textContent.trim()} wind breeze motion hair`
          }, true);
        }, 25);
      }
    });

    // 3. Native <select> change & decoration (image_doctor.html, storyboard.html)
    document.addEventListener('change', (e) => {
      const sel = e.target;
      if (!sel || sel.tagName !== 'SELECT') return;
      if (sel.id === 'collagePresetCatSelect') return;
      setTimeout(() => {
        const fid = (sel.id || '').replace(/^field_/, '') || sel.name || sel.dataset?.fieldId || '';
        const adapter = resolveAdapter();
        if (!adapter || !fid || !adapter.fields || !adapter.fields[fid]) return;
        const optObj = adapter.values[fid] || {
          label: sel.options[sel.selectedIndex]?.textContent?.trim() || sel.value,
          text: sel.options[sel.selectedIndex]?.textContent?.trim() || sel.value
        };
        evaluateSelection(fid, optObj, true);
      }, 25);
    });

    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.tagName === 'SELECT') decorateNativeSelect(e.target);
    });
    document.addEventListener('mousedown', (e) => {
      if (e.target && e.target.tagName === 'SELECT') decorateNativeSelect(e.target);
    });

    // 4. Keep .ag-synergy-card mounted when studio renderFields() rebuilds #fields
    const host = document.getElementById('fields');
    if (host && typeof MutationObserver !== 'undefined') {
      if (fieldsObserver) fieldsObserver.disconnect();
      fieldsObserver = new MutationObserver(() => {
        if (mountingDepth > 0) return;
        if (sessionState.suggestions.length && !document.getElementById('agSynergyCard')) {
          setTimeout(renderCard, 0);
        }
      });
      fieldsObserver.observe(host, { childList: true });
    }
  }

  root.AfterglowSynergy = {
    registerStudio: (adapterObj) => { registeredStudio = adapterObj; },
    extractSemanticTags,
    inferFieldRole,
    findSuggestions,
    getOptionSynergy,
    evaluateSelection,
    applySuggestionItem,
    applyAllSuggestions,
    undoLast,
    dismiss,
    decorateCustomSelectMenu,
    decorateNativeSelect,
    getSessionState: () => sessionState
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initSynergy);
    } else {
      initSynergy();
    }
  }
})(window);
