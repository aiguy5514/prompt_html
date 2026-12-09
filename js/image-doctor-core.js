/**
 * Afterglow Studio Suite — Image Doctor: Surgical Inpaint & Edit Engine
 * Module for image_doctor.html: targeted surgical editing of an existing reference photo.
 * Generates inpaint-ready and img2img prompts that modify only requested attributes
 * (haircut, nose, eyebrows, lips, eyes, clothes, etc.) while generating uncompromising
 * preservation locks for everything else.
 */

(function(root) {
  'use strict';
  const escapeHtml = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

  const CAT_DISPLAY_NAMES = {
    keep: '✦ Reference Preservation',
    sculpted: '💎 Sculpted & High-Fashion',
    structured: '🏛️ Structured & Runway',
    soft: '🌸 Soft & Youthful',
    natural: '🌿 Natural & Organic',
    defined: '📐 Defined & Crisp',
    editorial: '⚡ Editorial & Dramatic',
    elongated: '🐱 Elongated & Cat-Eye',
    expressive: '👁️ Expressive & Open',
    smoldering: '🔥 Smoldering & Hooded',
    dark: '🖤 Dark & Espresso',
    warm: '🍯 Warm & Amber',
    rare: '🌿 Olive & Rare Tones',
    refined: '👃 Refined & Slender',
    petite: '👃 Petite & Button',
    architectural: '👃 Straight & Architectural',
    plump: '💋 Full & Pillowy',
    tinted: '💋 Tinted & Berry',
    sharp: '📐 Sharp & Chiseled',
    dewy: '💧 Dewy & Glass Skin',
    matte: '☁️ Soft Matte',
    haircut: '✂️ Cut Replacement',
    trim: '✂️ Reshaping & Trim',
    layers: '✂️ Face-Framing Layers',
    fringe: '✂️ Fringe & Bangs',
    styling: '💨 Blowout & Styling',
    black: '🖤 Jet-Black & Dark',
    brunette: '🤎 Brunette & Espresso',
    balayage: '✨ Balayage & Highlights',
    red: '🧡 Auburn & Copper',
    fashion: '🍷 Fashion & Wine Tones',
    blonde: '❄️ Platinum & Blonde',
    short: '✂️ Short & Pixie/Bob',
    medium: '✂️ Medium & Lob',
    long: '✂️ Long & Flowing',
    straight: '✨ Sleek Straight',
    waves: '🌊 Waves & Hollywood',
    curls: '🌀 Curls & Coils',
    texture: '💨 Piecey Texture',
    shine: '✨ High-Gloss Shine',
    motion: '🍃 Movement & Wind',
    wet: '🌊 Wet-Look',
    tailored: '📐 Tailored & Structured',
    relaxed: '🧥 Relaxed & Oversized',
    flowing: '🌊 Flowing Drape',
    fitted: '✨ Body-Contouring',
    glam: '✨ Soft Glam & Smoky',
    statement: '💋 Statement & Bold',
    monochrome: '🌸 Monochrome Flush',
    glow: '💧 Glass Skin Glow',
    minimal: '✦ Clean & Minimal',
    earrings: '✨ Earrings & Hoops',
    necklaces: '✨ Chains & Pendants',
    classic: '🤍 Classic Pearls',
    watches: '⌚ Watches',
    eyewear: '🕶️ Sunglasses',
    traditional: '✨ Traditional Heritage',
    inpaint: '🎯 Surgical Inpaint',
    img2img: '🌐 Global Edit',
    restyle: '🎨 Creative Restyle',
    auto: '⚡ Auto Detection',
    face: '👤 Face Features',
    hair: '✂️ Hair & Scalp',
    wardrobe: '👗 Wardrobe & Clothing',
    combined: '✨ Face + Hair',
    subject: '🌟 Full Subject'
  };

  function formatCategoryName(cat) {
    if (CAT_DISPLAY_NAMES[cat]) return CAT_DISPLAY_NAMES[cat];
    return cat.charAt(0).toUpperCase() + cat.slice(1);
  }


  const {
    O, makeOpts, addOptions,
    HAIR_FAMILIES, hair, hairFaceCoverageOpts,
    OUTFIT_FAMILIES, outfit,
    TOP_FAMILIES, topPieces,
    BOTTOM_FAMILIES, bottomPieces,
    midriffStylings
  } = window.AfterglowDatasets;

  const {
    parseVeilTier, detectHairArchitecture, getVeilRule,
    dedupeNegatives, estimateTokens,
    extractPositivePrompt, extractNegativePrompt
  } = window.AfterglowVeil;

  // =========================================================================
  // PRESERVATION LOCK DEFINITIONS
  // =========================================================================
  const PRESERVE_LOCKS = [
    {
      id: 'identity',
      label: 'Model Facial Identity & Architecture',
      desc: 'Preserves model bone structure and recognizable facial traits unless surgical face edits are picked below',
      icon: '👤',
      defaultVal: true,
      preserveText: 'Strictly preserve the subject\'s recognizable facial identity, skull geometry, eye spacing, nose root position, and lip contours from the reference image without replacing the face or introducing identity drift.'
    },
    {
      id: 'skinTone',
      label: 'Skin Pigmentation & Pore Micro-Texture',
      desc: 'Preserves exact skin tone, authentic natural dermal undertones, visible micro-pores, and natural skin grain',
      icon: '✨',
      defaultVal: true,
      preserveText: 'Maintain exact skin tone, authentic natural dermal undertones, visible micro-pores, and natural cellular skin texture without airbrushing, beauty filters, or waxy smoothing.'
    },
    {
      id: 'hair',
      label: 'Existing Hairstyle & Hair Color',
      desc: 'Locks current haircut shape, volume, length, and hair color exactly as seen in reference photo',
      icon: '💇‍♀️',
      defaultVal: true,
      preserveText: 'Strictly keep the existing hairstyle, haircut geometry, strand volume, hair length, and hair color exactly as seen in the reference image without alteration.'
    },
    {
      id: 'wardrobe',
      label: 'Existing Clothing & Garments',
      desc: 'Locks all clothing cuts, fabric textures, colors, and styling exactly as worn in reference',
      icon: '👗',
      defaultVal: true,
      preserveText: 'Keep all existing clothing, neckline cuts, garment fabric drape, patterns, and colors completely unchanged from the reference image.'
    },
    {
      id: 'body',
      label: 'Body Proportions & Physique',
      desc: 'Locks shoulder width, neck length, collarbone contours, and authentic natural body silhouette',
      icon: '🧍‍♀️',
      defaultVal: true,
      preserveText: 'Preserve authentic natural body proportions, collarbone definition, shoulder width, and silhouette without slimming, reshaping, or anatomical exaggeration.'
    },
    {
      id: 'pose',
      label: 'Body Pose, Stance & Head Angle',
      desc: 'Locks body posture, head tilt, shoulder angle, neck rotation, and hand positions',
      icon: '↗',
      defaultVal: true,
      preserveText: 'Preserve exact body posture, head tilt, neck angle, shoulder orientation, and arm/hand placement from the reference photo.'
    },
    {
      id: 'background',
      label: 'Setting, Environment & Background',
      desc: 'Locks venue, background decor, depth-of-field blur, objects, and surrounding scene',
      icon: '🏛️',
      defaultVal: true,
      preserveText: 'Keep the original environment, background elements, depth-of-field bokeh, and surrounding scene 100% intact and unaltered.'
    },
    {
      id: 'lighting',
      label: 'Lighting Setup & Direction',
      desc: 'Locks directional key light, ambient shadow softness, color temperature, and highlight contours',
      icon: '💡',
      defaultVal: true,
      preserveText: 'Preserve the original lighting direction, ambient shadow softness, color temperature, and highlight falloff contours identical to the source image.'
    },
    {
      id: 'accessories',
      label: 'Jewelry, Eyewear & Props',
      desc: 'Locks earrings, nose rings, necklaces, watches, glasses, and hairpins',
      icon: '💎',
      defaultVal: true,
      preserveText: 'Keep all visible jewelry, earrings, nose rings, necklaces, bracelets, and accessories identical to the reference image.'
    },
    {
      id: 'expression',
      label: 'Facial Expression & Eye Gaze',
      desc: 'Locks candid expression, lip relaxation, subtle smile, and eye gaze direction',
      icon: '👁️',
      defaultVal: true,
      preserveText: 'Retain the exact mood, candid facial expression, relaxed mouth, and eye gaze direction from the reference photo.'
    }
  ];

  // =========================================================================
  // SURGICAL FACE EDITS DATASETS
  // =========================================================================
      const faceShapeOpts = [
    
  O("✦ Preserve · Keep reference face shape", "keep_ref", "", "keep"),
  O("💎 High-Fashion · Refined high-fashion oval contour", "surgically refine the facial contour into a balanced, elegant high-fashion oval silhouette with gentle curves and clean jaw taper", "", "sculpted"),
  O("💎 Chiseled · Sculpted chiseled cheekbones", "sculpt prominent high cheekbones with defined zygomatic arches and subtle submalar hollows", "", "sculpted"),
  O("❤️ Heart · Delicate heart-shaped contour", "sculpt a delicate heart-shaped face with high cheekbones tapering cleanly to a dainty pointed chin", "", "sculpted"),
  O("💎 Diamond · Sculpted diamond silhouette", "sculpt a high-fashion diamond facial geometry with wide dramatic cheekbones and tapered jawline", "", "sculpted"),
  O("🏛️ Runway · Structured square runway jaw", "sculpt a commanding structured jawline with crisp bilateral mandibular angles and strong horizontal symmetry", "", "structured"),
  O("🌸 Soft · Youthful soft rounded silhouette", "sculpt a youthful soft rounded facial contour with gentle curves, supple cheeks, and zero harsh angles", "", "soft"),
  O("📐 Oblong · Elongated sculptural editorial oval", "sculpt a poised elongated editorial oval contour with clean vertical proportions and graceful chin taper", "", "sculpted"),
  O("👑 Pear · Soft balanced lower-cheek contour", "refine facial silhouette with gentle lower-cheek fullness tapering smoothly into a relaxed jawline", "", "soft"),
  O("⚡ Angular · Sharp high-contrast editorial planes", "carve crisp high-contrast facial planes with defined cheekbones and clean architectural jaw geometry", "", "structured"),

  ];

      const eyebrowOpts = [
    
  O("✦ Preserve · Keep reference eyebrows", "keep_ref", "", "keep"),
  O("🌿 Natural · Full feathered natural arches", "reshape eyebrows into full, soft feathered natural arches with realistic individual hair strokes and soft diffused heads", "", "natural"),
  O("🌸 Straight · Soft straight Korean-style brows", "soften eyebrows into straight, gentle horizontal brows with minimal arch and youthful framing", "", "natural"),
  O("📐 Defined · Crisp microbladed defined arches", "sculpt crisp, precisely defined microbladed eyebrows with sharp tail tapering and uniform dense pigmentation", "", "defined"),
  O("🖤 Filled · Darker filled defined arches", "deepen eyebrow pigment with rich, natural depth and cleanly groomed, defined outer tails", "", "defined"),
  O("✨ Laminated · Brushed-up laminated fluffy brows", "style eyebrows with modern brushed-up laminated texture, visible upward strand separation, and soft natural fullness", "", "editorial"),
  O("⚡ High-Arch · Dramatic high-arched editorial brows", "shape into dramatic high-arched editorial eyebrows with clean, confident lines and lifted outer tails", "", "editorial"),
  O("📐 Retro · Slim sculpted 90s retro arches", "reshape into slim, precisely defined 90s-inspired sculpted arches with clean brow bone highlight", "", "editorial"),
  O("🌿 Bushy · Untamed organic editorial thick brows", "cultivate lush, thick organic eyebrows with natural untamed inner-brow hairs and rich dark texture", "", "natural"),
  O("✨ Tapered · Soft arched & cleanly tapered classic brows", "shape eyebrows into timeless balanced arches with soft inner density and crisp tapered outer tails", "", "defined"),
  O("🔥 Bold · Strong straight-angled power brows", "sculpt bold, confident straight-angled power eyebrows that frame the upper eye socket with authority", "", "editorial"),

  ];

      const eyeShapeOpts = [
    
  O("✦ Preserve · Keep reference eye shape", "keep_ref", "", "keep"),
  O("🐱 Cat-Eye · Alluring elongated almond cat-eye contour", "surgically reshape eyes into alluring elongated almond eyes with subtle feline outer canthal lift", "", "elongated"),
  O("👁️ Doe Eyes · Wide expressive luminous doe eyes", "open eye aperture into luminous, expressive wide doe eyes with prominent supratarsal crease and soft lower lid contour", "", "expressive"),
  O("📐 Double Fold · Crisp defined double eyelid fold", "sculpt clean, crisp double eyelid supratarsal creases with balanced upper lid exposure and clear eyelid crease definition", "", "sculpted"),
  O("✨ Canthal Tilt · Upturned youthful outer canthal tilt", "gently lift the lateral canthal angle for a youthful, confident upturned eye tilt with smooth symmetry", "", "sculpted"),
  O("🔥 Hooded · Intense hooded smoldering eyes", "refine upper eyelids with a subtle deep-set hooded contour for an intense, smoldering editorial gaze", "", "smoldering"),
  O("🌙 Almond · Classic balanced soft almond eyes", "sculpt balanced classic almond eyes with smooth upper lid curvature and natural outer-corner symmetry", "", "elongated"),
  O("✨ Siren · Sleek narrow horizontal siren eyes", "elongate eyes into sleek, narrow horizontal siren eyes with sharp inner canthus and lifted outer wings", "", "elongated"),
  O("💫 Round · Bright expressive rounded eyes", "shape eyes into bright, open rounded contours with warm lower-lid softness and luminous catchlights", "", "expressive"),

  ];

      const eyeColorOpts = [
    
  O("✦ Preserve · Keep reference eye color", "keep_ref", "", "keep"),
  O("🖤 Obsidian · Deep obsidian black irises", "deep luminous obsidian-black irises with sharp pupil contrast and clear glassy cornea reflections", "", "dark"),
  O("☕ Espresso · Espresso chocolate brown irises", "rich espresso chocolate brown irises with delicate radial striae and warm depth", "", "dark"),
  O("🍯 Amber · Warm golden-amber hazel irises", "warm hazel irises with rich honey and golden-amber radial undertones catching directional light", "", "warm"),
  O("✨ Caramel · Caramel topaz warmth", "clear warm caramel topaz brown irises with bright reflective catchlights and golden highlights", "", "warm"),
  O("🌿 Olive · Olive green with amber flecks", "deep olive-green irises with subtle amber flecks surrounding the pupil and dark limbal ring", "", "rare"),
  O("💎 Emerald · Deep emerald forest-green irises", "luminous deep emerald-green irises with crisp dark limbal rings and subtle golden central bursts", "", "rare"),
  O("🌊 Grey-Hazel · Cool smoky grey-hazel irises", "smoky cool grey-hazel irises shifting subtly between slate grey and warm hazel near the pupil", "", "rare"),
  O("🍫 Mahogany · Warm mahogany-reddish brown irises", "rich warm mahogany-brown irises with sunlit reddish-amber depth and crisp corneal highlights", "", "warm"),
  O("🌌 Midnight · Cool slate-blue steel irises", "deep cool slate-blue irises with subtle silver radial fibers and dark outer limbal definition", "", "rare"),

  ];

      const noseOpts = [
    
  O("✦ Preserve · Keep reference nose", "keep_ref", "", "keep"),
  O("👃 Slender · Slender straight bridge + refined tip", "surgically refine the nose to a slender straight nasal bridge with a defined, gently upturned refined tip and crisp supratip break", "", "refined"),
  O("👃 Slim Dorsal · Slim sculpted dorsal bridge", "narrow the nasal bridge with clean, straight dorsal aesthetic lines and refined symmetry", "", "refined"),
  O("👃 Narrow Alar · Narrowed refined nostril wings", "refine and narrow the nasal alar base and nostril contours with clean symmetry and soft shadowing", "", "refined"),
  O("👃 Button · Petite upturned button nose", "sculpt a petite nose with a gently scooped concave dorsal bridge and cute rounded button tip", "", "petite"),
  O("👃 Soft Slope · Subtle natural soft slope", "smooth the nasal profile with an organic, natural soft slope and balanced nostril proportion", "", "natural"),
  O("👃 Straight · Aristocratic defined straight profile", "sculpt a noble, defined straight nasal profile with commanding architectural precision and clean columella support", "", "architectural"),
  O("👃 Ski-Slope · Delicate scooped ski-slope profile", "refine the nasal bridge with a delicate subtle concave curve leading to a softly lifted refined tip", "", "petite"),
  O("👃 Sculpted Tip · Refined triangular tip & crisp bridge", "sharpen the nasal tip definition with clean tip-defining points and balanced narrow nostril flares", "", "refined"),
  O("👃 Natural Classic · Balanced organic Indian-classic bridge", "preserve organic natural character with a smooth medium bridge and soft harmonious nostril proportions", "", "natural"),

  ];

      const lipOpts = [
    
  O("✦ Preserve · Keep reference lips", "keep_ref", "", "keep"),
  O("💋 Cupid's Bow · Plush natural volume + crisp Cupid's bow", "refine lips into plush natural volume with a crisply delineated Cupid's bow, defined philtral columns, and soft lower vermilion pillowing", "", "sculpted"),
  O("💋 Sculptural · Sculptural sharp Cupid's bow peak", "accentuate the vertical philtral columns and sharp peaked Cupid's bow with sculptural clarity", "", "sculpted"),
  O("💋 Pillowy · Full pillowy satin lips", "increase lip fullness into soft, pillowy contours with smooth horizontal symmetry and hydrated fullness", "", "plump"),
  O("💋 Elegant · Subtle elegant lip volume", "gently enhance lip borders with restrained, natural fullness and soft healthy hydration", "", "natural"),
  O("💋 French Matte · Understated French natural lip", "refine lips into an understated Parisian natural aesthetic with soft matte edges and balanced fullness", "", "natural"),
  O("💋 Berry Pout · Soft natural berry-tinted pout", "tint and plump lips with a soft natural berry flush and gentle rested parting", "", "tinted"),
  O("💋 Rose Satin · Soft rosewood satin-hydrated lips", "enhance lips with a natural rosewood undertone, smooth vertical creases, and healthy satin hydration", "", "tinted"),
  O("💋 Defined Border · Crisp vermilion border & balanced fullness", "sharpen the outer vermilion lip border cleanly with balanced upper-to-lower lip symmetry", "", "sculpted"),
  O("💋 Soft Matte · Plush velvet-matte nude-rose lips", "render plush, balanced lips with a soft velvet-matte nude-rose finish and natural skin texture", "", "natural"),

  ];

      const jawlineOpts = [
    
  O("✦ Preserve · Keep reference jawline & chin", "keep_ref", "", "keep"),
  O("📐 Mandibular · Razor-sharp defined mandibular jawline", "sculpt a crisp, razor-sharp jawline contour from ear to chin with clean shadow separation from the neck", "", "sharp"),
  O("📐 115° Angle · Sculpted 115-degree editorial jaw angle", "carve a structured 115-degree mandibular jaw angle with clean editorial authority and defined submental plane", "", "sharp"),
  O("🌸 Feminine · Soft feminine tapered jaw & petite chin", "soften jawline into a graceful feminine taper leading to a delicate, rounded chin with smooth contours", "", "soft"),
  O("🌸 Pointed · Dainty pointed micro-chin", "refine the lower face with a dainty tapered micro-chin and smooth submental transition", "", "soft"),
  O("🏛️ Runway Square · Defined square runway chin", "sculpt a firm, slightly squared-off runway chin profile with clean horizontal symmetry", "", "structural"),
  O("✨ Cleft Chin · Subtle cleft chin indentation", "add a faint, elegant central cleft chin indentation with realistic natural skin shadowing", "", "structural"),
  O("💎 V-Line · Sleek V-line tapered chin & jaw", "sculpt a sleek, slender V-line jawline tapering smoothly from ear to a refined centered chin", "", "sharp"),
  O("🏛️ Contoured · Crisp clean submental neck-to-jaw shadow", "tighten and define the submental transition with a clean shadow line separating jawline from neck", "", "sharp"),
  O("🌸 Soft Oval · Balanced gentle curved jaw & chin", "shape a harmonious, softly curved jawline and balanced chin with natural unforced softness", "", "soft"),

  ];

      const cheekOpts = [
    
  O("✦ Preserve · Keep reference cheeks", "keep_ref", "", "keep"),
  O("💎 Zygomatic · High sculpted zygomatic cheekbones", "sculpt high, pronounced zygomatic cheekbones with elegant angular definition and luminous light catch", "", "sculpted"),
  O("💎 Submalar · Subtle editorial hollows beneath cheekbones", "sculpt subtle submalar cheek hollows that accentuate facial bone structure with soft gradient shading", "", "sculpted"),
  O("🌸 Apple Cheeks · Soft youthful apple cheeks", "enhance cheeks with gentle, supple apple cheek volume and radiant youthful fullness", "", "soft"),
  O("💎 Runway Lift · Lifted lateral cheekbones with crisp light catch", "elevate the lateral cheekbones cleanly toward the temples for a lifted, sculpted editorial profile", "", "sculpted"),
  O("✨ Dimples · Subtle natural cheek dimples", "add delicate, natural subtle cheek dimples with authentic soft skin creasing", "", "soft"),
  O("🌿 Balanced · Smooth natural mid-face fullness", "preserve healthy, balanced mid-face cheek contour with natural transition from lower eyelid to jaw", "", "soft"),

  ];

      const skinFinishOpts = [
    
  O("✦ Preserve · Keep reference skin finish", "keep_ref", "", "keep"),
  O("💧 Glass Skin · Pristine glass-skin with visible micro-pores", "refine complexion into ultra-hydrated glass skin with luminous dewiness while strictly keeping natural micro-pores and realistic skin texture", "", "dewy"),
  O("🧖 Post-Spa · Fresh post-spa dewy glow", "infuse skin with a fresh post-facial dewy glow, subtle moisture sheen on high points, and zero artificial plastic shine", "", "dewy"),
  O("☁️ Soft Matte · Velvety soft-focus matte finish", "render a smooth, soft-focus velvet matte complexion with clean oil-free texture and visible pores", "", "matte"),
  O("☀️ Golden · Sun-kissed warm golden radiance", "impart a healthy, sun-kissed golden radiance with warm natural dermal flush on cheeks and nose bridge", "", "warm"),
  O("🔍 Raw Realism · Raw unfiltered natural realism", "keep raw unfiltered authentic skin with natural skin grain, subtle tone variations, and fine facial micro-details", "", "natural"),
  O("✨ Freckles · Sun-kissed light natural freckles across nose & cheeks", "render realistic light natural freckles scattered organically across the nose bridge and upper cheeks with visible pores", "", "warm"),
  O("💧 Satin Glow · Balanced editorial satin skin finish", "render a refined satin skin finish with soft specular highlights on cheekbones and natural micro-texture", "", "dewy"),
  O("🌿 Clear · Smooth blemish-balanced skin keeping real pores", "even out temporary blemishes gently while strictly retaining authentic dermal pores, fine lines, and real texture", "", "natural"),

  ];

  // =========================================================================
  // HAIR EDITS DATASETS
  // =========================================================================
      const hairEditActionOpts = [
    O("✂️ Full Replace · Complete haircut replacement", "surgically replace the existing hair with the chosen new haircut while perfectly integrating the natural hairline with her forehead", '', "haircut"),
    O("✂️ Reshape · Subtle trim & ends reshaping", "subtly reshape the existing haircut, evening out the hemline and dusting split ends while maintaining current length", '', "trim"),
    O("✂️ Curtain Layers · Face-framing layers & curtain bangs", "carve soft face-framing layers and wispy curtain bangs into the existing hair, blending seamlessly", '', "layers"),
    O("✂️ Blunt Fringe · Full eyebrow-grazing blunt fringe", "add crisp, precisely cut eyebrow-grazing blunt bangs onto the forehead while keeping the rest of the hair length intact", '', "fringe"),
    O("💨 Salon Blowout · Voluminous salon blowout restyling", "restyle the existing haircut with soaring root lift and airy salon blowout movement", '', "styling"),
    O("⚡ Undercut · Hidden nape undercut buzz beneath existing hair", "buzz a crisp, clean triangular undercut at the lower nape beneath the existing upper hair canopy", '', "clipper"),
    O("🪒 Razor Feather · Airy razor-feathered ends & piecey texture", "carve airy, piecey razor-feathered texture through the ends and face-framing perimeter without losing overall length", '', "razor"),
    O("💧 Wet Slick · Glossy wet-look slicked-back restyling", "restyle the hair into a sleek, glossy wet-look finish", '', "styling"),
    O("✂️ Big Chop · Dramatic long-to-short transformation", "perform a dramatic big-chop transformation converting long hair into the selected shorter silhouette", '', "haircut"),
    O("💨 Volume Lift · Fix flat crown & add airy root bounce", "lift flat, lifeless crown roots into natural airy salon bounce with realistic individual strand separation", '', "styling"),
    O("✨ Flyaway Cleanup · Tame harsh static frizz while keeping baby hairs", "smooth harsh static flyaways while preserving organic temple baby hairs and realistic scalp emergence", '', "styling")
  ];

      const hairColorOpts = [
    
  O("✦ Preserve · Keep reference hair color", "keep_ref", "", "keep"),
  O("🖤 Black · Deep natural obsidian black", "deep natural obsidian-black hair with subtle realistic cool highlights", "", "black"),
  O("🤎 Espresso · Rich espresso brunette", "rich espresso brunette hair with dimensional warm undertones", "", "brunette"),
  O("🤎 Chocolate · Warm chocolate brown", "warm chocolate brown hair with soft chestnut depth", "", "brunette"),
  O("🤎 Chestnut · Soft chestnut brown", "soft chestnut brown with natural tone variations", "", "brunette"),
  O("🩶 Ash Brown · Cool ash brown", "cool ash brown hair with restrained, muted dimensional sheen", "", "brunette"),
  O("✨ Caramel · Caramel ribbons balayage", "subtle caramel ribbons blended naturally through the mid-lengths and ends", "", "balayage"),
  O("🍯 Honey Blonde · Honey blonde balayage + dark roots", "honey-blonde balayage with believable root depth and soft gradient transition", "", "balayage"),
  O("🧡 Copper · Rich copper auburn", "rich vibrant copper auburn hair with dimensional fiery undertones", "", "red"),
  O("🍷 Burgundy · Deep burgundy wine tint", "deep burgundy-tinted brunette hair with luminous jewel-toned highlights", "", "fashion"),
  O("🌸 Rose Gold · Rose gold brown tint", "subtle rose gold brown tint with delicate warm shimmer", "", "fashion"),
  O("❄️ Platinum · Champagne platinum blonde", "cool champagne platinum blonde with realistic shadow root depth", "", "blonde"),
  O("🌌 Midnight · Glossy midnight blue-black", "deep obsidian black hair with subtle cool midnight-blue specular undertones in direct light", "", "black"),
  O("☕ Mocha · Rich dark roasted mocha", "deep roasted mocha-brown hair with silky dimensional neutral undertones", "", "brunette"),
  O("🍒 Mahogany · Deep mahogany auburn", "rich dark mahogany-auburn hair with warm cherry-wood depth in sunlight", "", "red"),
  O("🌹 Rosewood · Subtle rosewood-tinted brunette", "dark brunette hair infused with a restrained, sophisticated rosewood-berry sheen", "", "fashion"),
  O("🩶 Silver Ash · Smokey silver-ash balayage", "cool smokey silver-ash ribbons blended seamlessly from natural dark roots", "", "balayage"),
  O("☀️ Bronze · Sun-lit warm bronze highlights", "warm sun-kissed bronze micro-highlights woven organically through dark brown lengths", "", "balayage"),

  ];

      const hairLengthOpts = [
    O("✦ Preserve · Keep haircut default length", "keep_ref", '', "keep"),
    O("✂️ Pixie · Cropped pixie ear-level length", "cropped pixie length grazing the upper ear", '', "short"),
    O("✂️ Bob · Chin / jawline bob length", "ending crisply at chin and jawline level", '', "short"),
    O("✂️ Lob · Collarbone lob length", "grazing the collarbones with relaxed movement", '', "medium"),
    O("✂️ Chest · Armpit / upper chest length", "falling past collarbones to upper chest level", '', "medium"),
    O("✂️ Mid-Back · Mid-back bra-strap length", "flowing down to mid-back level with healthy weight", '', "long"),
    O("✂️ Waist · Waist-grazing long hair", "flowing all the way down to the waistline with luxurious density", '', "long"),
    O("✂️ Hip-Length · Hip-length flowing locks", "dramatic hip-length flowing locks with rich weight and movement", '', "long")
  ];

      const hairTextureOpts = [
    
  O("✦ Preserve · Keep haircut default texture", "keep_ref", "", "keep"),
  O("✨ Straight · Pin-straight sleek glass hair", "pin-straight hair with sleek glass-smooth alignment and clean reflection", "", "straight"),
  O("🌊 Waves · Lived-in soft undone waves", "lived-in, soft undone S-waves with natural strand separation", "", "waves"),
  O("🌟 Hollywood · Glossy Hollywood glamour waves", "sculpted, uniform glossy Hollywood waves with continuous undulating ridges", "", "waves"),
  O("🌀 Curls · Defined bouncy corkscrew curls", "defined, bouncy corkscrew curls with elastic spring and zero frizz", "", "curls"),
  O("💨 Piecey · Airy piecey textured strands", "piecey, textured strands with defined separation and light movement", "", "texture"),
  O("🏖️ Beachy · Textured beachy crimp", "textured beach-blown crimp with subtle organic volume", "", "texture"),

  ];

      const hairFinishOpts = [
    O("✦ Preserve · Keep default finish", "keep_ref", '', "keep"),
    O("💨 Blow-Dry · Fresh salon blow-dry finish", "freshly blown-out salon finish with natural soft silkiness and organic sheen", '', "styling"),
    O("✨ Glossy · Glossy editorial shine", "glossy editorial finish with clean light catches and zero plastic sheen", '', "shine"),
    O("☁️ Soft Matte · Touchably soft natural matte", "touchably soft natural finish with organic hair fiber texture", '', "matte"),
    O("🍃 Wind-Blown · Subtle wind-blown movement", "subtle wind-touched movement with delicate micro-flyaways catching light", '', "motion"),
    O("🌊 Wet-Look · Wet-look hydro sheen", "soaked wet-look hair styling with sleek damp separation and glossy moisture sheen", '', "wet")
  ];

  // =========================================================================
  // WARDROBE & STYLING EDITS DATASETS
  // =========================================================================
      const outfitFitOpts = [
    
  O("👗 Believable · Keep believable garment fit", "natural garment fit with realistic tailoring and fabric tension", "", "tailored"),
  O("📐 Structured · Crisp structured tailored fit", "crisp structured tailored fit with clean seams and sharp silhouette lines", "", "tailored"),
  O("🧥 Oversized · Relaxed oversized editorial fit", "relaxed oversized editorial fit with believable folds and effortless drape", "", "relaxed"),
  O("🌊 Flowing · Flowing fabric movement with graceful drapery captured naturally", "flowing fabric movement with graceful drapery captured naturally", "", "flowing"),
  O("✨ Contoured · Sleek body-contouring fit", "sleek body-contouring silhouette following her natural form with clean seams", "", "fitted"),

  ];

      const makeupOpts = [
    
  O("✦ Preserve · Keep reference makeup", "keep_ref", "", "keep"),
  O("🌸 Bare · Clean bare-faced no-makeup makeup", "clean no-makeup makeup look with natural minimal finish", "", "natural"),
  O("✨ Soft Glam · Soft glam with defined lashes", "soft glam makeup with warm neutral eyeshadow and defined lashes", "", "glam"),
  O("🔥 Smoky Eyes · Smoky charcoal eyes", "smoky charcoal eyeshadow with blended pencil liner", "", "glam"),
  O("👁️ Winged Liner · Classic sharp black winged liner", "sharp black winged liquid eyeliner with clean feline flick", "", "defined"),
  O("💋 Crimson Lip · Statement bold matte crimson accent", "statement velvety matte crimson lip accent with clean restrained eye makeup", "", "statement"),
  O("☀️ Bronzed · Warm bronzed goddess makeup", "warm bronzed makeup with sun-kissed terracotta tones and soft golden highlights", "", "warm"),
  O("🌸 Rose Monochrome · Fresh rose-petal monochrome makeup", "fresh rose-petal monochrome flush across cheeks and eyelids", "", "monochrome"),
  O("💧 Glass-Skin · Dewy beauty highlight makeup", "dewy beauty highlight makeup with radiant high points", "", "glow"),

  ];

      const accessoriesOpts = [
    O("✦ Preserve · Keep reference accessories", "keep_ref", '', "keep"),
    O("✦ Clean Bare · Remove all accessories (clean minimal look)", "no visible jewelry or accessories; keep collarbones, neck, and ears completely clean and bare", '', "minimal"),
    O("✨ Gold Hoops · Delicate gold micro-hoop earrings", "delicate fine gold micro-hoop earrings hugging the earlobes", '', "earrings"),
    O("💎 Bold Statement · Sculptural bold gold statement earrings", "sculptural bold modern gold statement earrings with architectural curve", '', "earrings"),
    O("✨ Layered Chains · Fine layered gold chain necklaces", "fine delicate layered gold chain necklaces resting gracefully on the collarbones", '', "necklaces"),
    O("🤍 Pearls · Classic single pearl pendant & studs", "classic luminous single pearl pendant necklace paired with matching pearl stud earrings", '', "classic"),
    O("⌚ Steel Watch · Sleek minimalist steel watch", "sleek minimalist steel wrist watch with understated bracelet styling", '', "watches"),
    O("🕶️ Sunglasses · Modern tortoiseshell designer sunglasses", "modern tortoiseshell designer sunglasses worn or held casually as a fashion prop", '', "eyewear"),
    O("✨ Jhumka · Traditional gold jhumka earrings", "intricately crafted traditional gold jhumka earrings with delicate jingle beads", '', "traditional")
  ];

  // =========================================================================
  // INPAINT & EDIT METHOD DEFINITIONS
  // =========================================================================
      const editModeOpts = [
    O("🎯 Surgical · Surgical Inpaint (Region-Locked)", "inpaint", "Targeted replacement prompt optimized for inpainting brush masks, regional canvas inpainting, and generative fill tools.", "inpaint"),
    O("🌐 Img2Img · Global img2img (Full Frame Edit)", "img2img", "Comprehensive prompt with weighted preservation clauses for untouched areas and explicit transform clauses for modified features.", "img2img"),
    O("🎨 Restyle · Creative Restyle (Preserve Face & Pose)", "restyle", "Bold stylistic transformation that strictly anchors the model's identity and pose while reinventing hair, wardrobe, and mood.", "restyle")
  ];

      const inpaintMaskTargetOpts = [
    O("⚡ Auto · Auto-detect from selected edits", "auto", '', "auto"),
    O("👤 Face Mask · Face Features Mask (Nose, Brows, Eyes, Lips, Skin)", "face_features", '', "face"),
    O("✂️ Hair Mask · Hair & Scalp Area Mask", "hair_scalp", '', "hair"),
    O("👗 Wardrobe Mask · Wardrobe & Clothing Area Mask", "wardrobe_only", '', "wardrobe"),
    O("✨ Combined · Face + Hair Combined Mask", "face_hair", '', "combined"),
    O("🌟 Full Subject · Full Subject (Everything except Background)", "full_subject", '', "subject")
  ];

  // =========================================================================
  // STARTER EDIT PRESETS
  // =========================================================================
  const STARTER_PRESETS = [
    {
      id: 'haircut_bob_only',
      title: 'Haircut Swap: French Bob',
      sub: 'Change haircut only · Lock face, skin, clothes & scene',
      icon: '✂️',
      edits: {
        hairCutAction: 'Complete haircut replacement',
        haircut: 'Chin-length French bob with soft eyebrow-grazing fringe',
        hairColor: 'Deep natural obsidian black',
        hairLength: 'Chin / jawline bob length'
      },
      locks: { hair: false, wardrobe: true, identity: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true }
    },
    {
      id: 'nose_brow_refine',
      title: 'Surgical Nose & Brow Refine',
      sub: 'Button nose + Brushed laminated brows · Lock everything else',
      icon: '👃',
      edits: {
        nose: 'Petite upturned button nose',
        eyebrows: 'Brushed-up laminated fluffy brows',
        skinFinish: 'Pristine glass-skin with visible micro-pores'
      },
      locks: { identity: true, hair: true, wardrobe: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true }
    },
    {
      id: 'doe_eyes_lip_plump',
      title: 'Doe Eyes & Plush Lips',
      sub: 'Open eye contour + Plush lips · Lock hair, outfit & scene',
      icon: '👁️',
      edits: {
        eyeShape: 'Wide expressive luminous doe eyes',
        lips: 'Plush natural volume + crisp Cupid\'s bow',
        makeup: 'Soft glam with defined lashes'
      },
      locks: { identity: true, hair: true, wardrobe: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true }
    },
    {
      id: 'wardrobe_linen_swap',
      title: 'Wardrobe Swap: Linen & Denim',
      sub: 'White linen shirt + Straight-leg jeans · Lock face & hair',
      icon: '👚',
      wardrobeMode: 'separates',
      edits: {
        topPiece: 'Crisp oversized white linen button-down with rolled cuffs',
        bottomPiece: 'Classic high-waisted medium-wash straight-leg denim jeans',
        midriffStyling: 'Tucked in with clean leather belt (classic structured waist)'
      },
      locks: { wardrobe: false, hair: true, identity: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true }
    },
    {
      id: 'voluminous_blowout',
      title: 'Hair Makeover: Hollywood Blowout',
      sub: 'Glossy voluminous waves + Caramel balayage · Lock face',
      icon: '💇‍♀️',
      edits: {
        hairCutAction: 'Voluminous salon blowout restyling',
        haircut: 'Voluminous 90s bombshell layered blowout',
        hairColor: 'Caramel ribbons balayage',
        hairTexture: 'Glossy Hollywood glamour waves',
        hairFinish: 'Fresh salon blow-dry finish'
      },
      locks: { hair: false, wardrobe: true, identity: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true }
    },
    {
      id: 'chiseled_jaw_sculpt',
      title: 'Facial Sculpt: Jaw & Cheekbones',
      sub: 'Chiseled cheekbones + Sharp jawline · Lock hair & scene',
      icon: '💎',
      edits: {
        faceShape: 'Sculpted chiseled cheekbones',
        jawline: 'Razor-sharp defined mandibular jawline',
        cheeks: 'High sculpted zygomatic cheekbones',
        eyebrows: 'Crisp microbladed defined arches'
      },
      locks: { identity: true, hair: true, wardrobe: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true }
    },
    {
      id: 'natural_bare_refresh',
      title: 'Natural Bare-Faced Refresh',
      sub: 'Glass skin + Feathered brows + Bare lips · Lock all else',
      icon: '🌿',
      edits: {
        skinFinish: 'Pristine glass-skin with visible micro-pores',
        eyebrows: 'Full feathered natural arches',
        makeup: 'Clean bare-faced no-makeup makeup',
        lips: 'Subtle elegant lip volume'
      },
      locks: { identity: true, hair: true, wardrobe: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true }
    },
    {
      id: 'cozy_knitwear_swap',
      title: 'Wardrobe Swap: Soft Knitwear',
      sub: 'Slouchy ribbed sweater + Tailored slacks · Lock face & hair',
      icon: '🧶',
      wardrobeMode: 'separates',
      edits: {
        topPiece: 'Oversized ribbed knit crewneck sweater in warm oatmeal cream',
        bottomPiece: 'Relaxed wide-leg pleated wool-blend trousers in charcoal',
        midriffStyling: 'Untucked hem falling past hips (relaxed effortless drape)'
      },
      locks: { wardrobe: false, hair: true, identity: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true }
    }
  ];

  // =========================================================================
  // STATE MANAGEMENT
  // =========================================================================
  const el = id => document.getElementById(id);

  let currentSection = 'doctorPreserveSec';
  let wardrobeMode = 'outfit'; // 'outfit' | 'separates'
  let editMode = 'inpaint';    // 'inpaint' | 'img2img' | 'restyle'
  let inpaintMaskTarget = 'auto';
  let activeHairMoisture = 'dry';
  let customPresets = [];
  let promptHistory = [];

  const lockState = {};
  PRESERVE_LOCKS.forEach(l => { lockState[l.id] = l.defaultVal; });

  const values = {
    // Face
    faceShape: faceShapeOpts[0],
    eyebrows: eyebrowOpts[0],
    eyeShape: eyeShapeOpts[0],
    eyeColor: eyeColorOpts[0],
    nose: noseOpts[0],
    lips: lipOpts[0],
    jawline: jawlineOpts[0],
    cheeks: cheekOpts[0],
    skinFinish: skinFinishOpts[0],
    customFaceNote: '',

    // Hair
    hairCutAction: hairEditActionOpts[0],
    haircut: O('Keep reference haircut', 'keep_ref'),
    hairColor: hairColorOpts[0],
    hairLength: hairLengthOpts[0],
    hairTexture: hairTextureOpts[0],
    hairFinish: hairFinishOpts[0],
    hairFaceCoverage: hairFaceCoverageOpts[0],

    // Wardrobe
    outfit: O('Keep reference clothing', 'keep_ref'),
    topPiece: O('Keep reference top', 'keep_ref'),
    bottomPiece: O('Keep reference bottom', 'keep_ref'),
    outfitFit: outfitFitOpts[0],
    midriffStyling: midriffStylings[0],
    makeup: makeupOpts[0],
    accessories: accessoriesOpts[0],

    // Finish
    editMode: editModeOpts[0],
    inpaintMaskTarget: inpaintMaskTargetOpts[0],
    customDirection: '',
    extraNegative: ''
  };

  const fields = {
    faceShape: { label: 'Face Shape & Contour', opts: faceShapeOpts, cat: 'face' },
    eyebrows: { label: 'Eyebrow Architecture', opts: eyebrowOpts, cat: 'face' },
    eyeShape: { label: 'Eye Shape & Eyelid Crease', opts: eyeShapeOpts, cat: 'face' },
    eyeColor: { label: 'Eye Iris Color', opts: eyeColorOpts, cat: 'face' },
    nose: { label: 'Nose Bridge & Tip Profile', opts: noseOpts, cat: 'face' },
    lips: { label: 'Lips & Cupid\'s Bow', opts: lipOpts, cat: 'face' },
    jawline: { label: 'Jawline & Chin Geometry', opts: jawlineOpts, cat: 'face' },
    cheeks: { label: 'Cheekbones & Midface', opts: cheekOpts, cat: 'face' },
    skinFinish: { label: 'Skin Complexion & Finish', opts: skinFinishOpts, cat: 'face' },

    hairCutAction: { label: 'Hair Edit Scope', opts: hairEditActionOpts, cat: 'hair' },
    haircut: { label: 'Target Haircut Style', opts: [O('Keep reference haircut', 'keep_ref'), ...hair], cat: 'hair' },
    hairColor: { label: 'Hair Color & Highlights', opts: hairColorOpts, cat: 'hair' },
    hairLength: { label: 'Target Hair Length', opts: hairLengthOpts, cat: 'hair' },
    hairTexture: { label: 'Hair Fiber Texture', opts: hairTextureOpts, cat: 'hair' },
    hairFinish: { label: 'Hair Styling Finish', opts: hairFinishOpts, cat: 'hair' },
    hairFaceCoverage: { label: 'Hair Face Coverage (Veil %)', opts: hairFaceCoverageOpts, cat: 'hair' },

    outfit: { label: 'Target Full Outfit', opts: [O('Keep reference clothing', 'keep_ref'), ...outfit], cat: 'wardrobe' },
    topPiece: { label: 'Target Top Piece', opts: [O('Keep reference top', 'keep_ref'), ...topPieces], cat: 'wardrobe' },
    bottomPiece: { label: 'Target Bottom Piece', opts: [O('Keep reference bottom', 'keep_ref'), ...bottomPieces], cat: 'wardrobe' },
    outfitFit: { label: 'Garment Tailoring Fit', opts: outfitFitOpts, cat: 'wardrobe' },
    midriffStyling: { label: 'Midriff & Hemline Coverage', opts: midriffStylings, cat: 'wardrobe' },
    makeup: { label: 'Makeup Styling Direction', opts: makeupOpts, cat: 'beauty' },
    accessories: { label: 'Jewelry & Accessories', opts: accessoriesOpts, cat: 'beauty' },

    editMode: { label: 'Prompt Engine Mode', opts: editModeOpts, cat: 'finish' },
    inpaintMaskTarget: { label: 'Target Inpaint Mask Zone', opts: inpaintMaskTargetOpts, cat: 'finish' }
  };

  const sections = [
    { id: 'doctorPreserveSec', name: 'Preserve & Lock', short: 'LOCKS', icon: '🔒', desc: 'Choose what must remain 100% identical to the source image.' },
    { id: 'doctorFaceSec', name: 'Facial Edits', short: 'FACE', icon: '👁️', desc: 'Surgically alter nose, brows, eyes, lips, jaw, or skin texture.' },
    { id: 'doctorHairSec', name: 'Hair Edits', short: 'HAIR', icon: '💇‍♀️', desc: 'Transform haircut, length, color, or texture from 276 styles.' },
    { id: 'doctorWardrobeSec', name: 'Wardrobe Edits', short: 'STYLE', icon: '👗', desc: 'Swap clothing (full looks or separates), makeup & accessories.' },
    { id: 'doctorFinishSec', name: 'Inpaint & Export', short: 'EXPORT', icon: '✦', desc: 'Fine-tune inpaint mode, custom guidance & copy production prompt.' }
  ];

  // Helper to test if a choice is "Keep reference"
  function isKeepRef(val) {
    if (!val) return true;
    if (typeof val === 'string') return val === 'keep_ref' || val === '' || /keep reference/i.test(val);
    return val.text === 'keep_ref' || /keep reference/i.test(val.label || '');
  }

  // Detect active edits
  function getActiveEdits() {
    const edits = [];
    if (!isKeepRef(values.faceShape)) edits.push({ zone: 'face', key: 'faceShape', label: 'Face Shape', val: values.faceShape });
    if (!isKeepRef(values.eyebrows)) edits.push({ zone: 'face', key: 'eyebrows', label: 'Eyebrows', val: values.eyebrows });
    if (!isKeepRef(values.eyeShape)) edits.push({ zone: 'face', key: 'eyeShape', label: 'Eye Shape', val: values.eyeShape });
    if (!isKeepRef(values.eyeColor)) edits.push({ zone: 'face', key: 'eyeColor', label: 'Eye Color', val: values.eyeColor });
    if (!isKeepRef(values.nose)) edits.push({ zone: 'face', key: 'nose', label: 'Nose', val: values.nose });
    if (!isKeepRef(values.lips)) edits.push({ zone: 'face', key: 'lips', label: 'Lips', val: values.lips });
    if (!isKeepRef(values.jawline)) edits.push({ zone: 'face', key: 'jawline', label: 'Jawline & Chin', val: values.jawline });
    if (!isKeepRef(values.cheeks)) edits.push({ zone: 'face', key: 'cheeks', label: 'Cheekbones', val: values.cheeks });
    if (!isKeepRef(values.skinFinish)) edits.push({ zone: 'face', key: 'skinFinish', label: 'Skin Complexion', val: values.skinFinish });
    if (values.customFaceNote && values.customFaceNote.trim()) {
      edits.push({ zone: 'face', key: 'customFaceNote', label: 'Specific Face Notes', val: { text: values.customFaceNote.trim() } });
    }

    // Hair
    const hasHaircut = !isKeepRef(values.haircut);
    const hasHairColor = !isKeepRef(values.hairColor);
    const hasHairLength = !isKeepRef(values.hairLength);
    const hasHairTexture = !isKeepRef(values.hairTexture);
    const hasHairFinish = !isKeepRef(values.hairFinish);
    const hasHairVeil = !isKeepRef(values.hairFaceCoverage) && values.hairFaceCoverage?.label !== hairFaceCoverageOpts[0]?.label;
    if (hasHaircut) edits.push({ zone: 'hair', key: 'haircut', label: 'Haircut', val: values.haircut });
    if (hasHairColor) edits.push({ zone: 'hair', key: 'hairColor', label: 'Hair Color', val: values.hairColor });
    if (hasHairLength) edits.push({ zone: 'hair', key: 'hairLength', label: 'Hair Length', val: values.hairLength });
    if (hasHairTexture) edits.push({ zone: 'hair', key: 'hairTexture', label: 'Hair Texture', val: values.hairTexture });
    if (hasHairFinish) edits.push({ zone: 'hair', key: 'hairFinish', label: 'Hair Finish', val: values.hairFinish });
    if (hasHairVeil) edits.push({ zone: 'hair', key: 'hairFaceCoverage', label: 'Face-Behind-Hair Veil', val: values.hairFaceCoverage });

    // Wardrobe (clothing) & Beauty (makeup / accessories)
    if (wardrobeMode === 'outfit') {
      if (!isKeepRef(values.outfit)) edits.push({ zone: 'wardrobe', key: 'outfit', label: 'Full Outfit', val: values.outfit });
    } else {
      if (!isKeepRef(values.topPiece)) edits.push({ zone: 'wardrobe', key: 'topPiece', label: 'Top Piece', val: values.topPiece });
      if (!isKeepRef(values.bottomPiece)) edits.push({ zone: 'wardrobe', key: 'bottomPiece', label: 'Bottom Piece', val: values.bottomPiece });
    }
    if (!isKeepRef(values.makeup)) edits.push({ zone: 'beauty', key: 'makeup', label: 'Makeup', val: values.makeup });
    if (!isKeepRef(values.accessories)) edits.push({ zone: 'beauty', key: 'accessories', label: 'Accessories', val: values.accessories });

    return edits;
  }

  // Smart Sync between active edits and preservation locks
  function autoSyncLocksWithEdits() {
    const edits = getActiveEdits();
    const hasHairEdit = edits.some(e => e.zone === 'hair');
    const hasWardrobeEdit = edits.some(e => e.zone === 'wardrobe');
    const hasAccEdit = edits.some(e => e.key === 'accessories');
    const hasExprEdit = edits.some(e => ['lips', 'eyeShape', 'eyebrows'].includes(e.key));
    const hasSkinEdit = edits.some(e => e.key === 'skinFinish');
    const veilTier = parseVeilTier(values.hairFaceCoverage?.label || '');
    const hasTiltVeil = ['65_70', '80_85', '95_100'].includes(veilTier);

    if (hasHairEdit && lockState.hair) lockState.hair = false;
    if (hasWardrobeEdit && lockState.wardrobe) lockState.wardrobe = false;
    if (hasAccEdit && lockState.accessories) lockState.accessories = false;
    if (hasExprEdit && lockState.expression) lockState.expression = false;
    if (hasSkinEdit && lockState.skinTone) lockState.skinTone = false;
    if (hasTiltVeil && lockState.pose) lockState.pose = false;
  }

  // =========================================================================
  // PROMPT SYNTHESIS ENGINE
  // =========================================================================
  function buildPrompt() {
    autoSyncLocksWithEdits();
    const edits = getActiveEdits();
    const hasFaceEdits = edits.some(e => e.zone === 'face');
    const hasHairEdits = edits.some(e => e.zone === 'hair');
    const hasWardrobeEdits = edits.some(e => e.zone === 'wardrobe');
    const hasBeautyEdits = edits.some(e => e.zone === 'beauty');
    const mode = values.editMode?.text || editMode;

    const lines = [];

    // 1. MASTER DIRECTIVE HEADER
    lines.push('================================================================================');
    lines.push('IMAGE DOCTOR · SURGICAL REFERENCE EDIT & INPAINT SPECIFICATION');
    lines.push('================================================================================');
    lines.push('');

    // Operating Mode Note
    if (mode === 'inpaint') {
      lines.push('MODE: SURGICAL INPAINT & REGION-LOCKED EDIT');
      lines.push('• Primary Objective: Apply surgical modifications exclusively to designated regions.');
      lines.push('• Boundary Blending Rule: Seamlessly blend modified anatomy with untouched adjacent zones without visible seams, color disparity, or blur edges.');
    } else if (mode === 'img2img') {
      lines.push('MODE: IMAGE-TO-IMAGE PRECISION BLEND');
      lines.push('• Primary Objective: Re-render image with strict reference preservation while executing targeted transformations.');
    } else {
      lines.push('MODE: CREATIVE RESTYLING WITH IDENTITY ANCHOR');
      lines.push('• Primary Objective: Reinvent hair, wardrobe, and aesthetic feel while keeping model face & pose grounded in reference.');
    }
    lines.push('');

    // 2. PRESERVATION BLOCK (WHAT TO KEEP)
    lines.push('--------------------------------------------------------------------------------');
    lines.push('MANDATORY PRESERVATION LOCKS (DO NOT MODIFY UNTOUCHED ATTRIBUTES):');
    lines.push('--------------------------------------------------------------------------------');

    const activeLocks = PRESERVE_LOCKS.filter(l => lockState[l.id]);
    if (activeLocks.length === 0) {
      lines.push('• Master Reference Continuity: Retain baseline physical realism and image geometry from source image.');
    } else {
      activeLocks.forEach(l => {
        let text = l.preserveText;
        // If face edits are active but identity lock is on, refine instruction to surgical rather than total lock
        if (l.id === 'identity' && hasFaceEdits) {
          const hasBoneEdits = edits.some(e => ['faceShape', 'jawline', 'cheeks'].includes(e.key));
          text = hasBoneEdits
            ? 'Preserve the subject\'s recognizable facial identity, eye spacing, and natural proportions while sculpting only the designated structural contours listed below.'
            : 'Preserve the subject\'s baseline skull structure, natural eye socket placement, and underlying bone anatomy—modifying only the surgically designated facial features listed below while preventing total face replacement.';
        }
        lines.push(`• [LOCK: ${l.label.toUpperCase()}]: ${text}`);
      });
    }
    lines.push('');

    // 3. SURGICAL EDITS BLOCK (WHAT TO CHANGE)
    lines.push('--------------------------------------------------------------------------------');
    lines.push('SURGICALLY DESIGNATED TRANSFORMATIONS (MODIFY THESE SPECIFIC FEATURES):');
    lines.push('--------------------------------------------------------------------------------');

    if (edits.length === 0) {
      lines.push('• No active feature edits selected. The prompt operates in 100% preservation & fidelity restoration mode.');
    } else {
      // Group by zone
      const faceEdits = edits.filter(e => e.zone === 'face');
      const hairEdits = edits.filter(e => e.zone === 'hair');
      const wardrobeEdits = edits.filter(e => e.zone === 'wardrobe');
      const beautyEdits = edits.filter(e => e.zone === 'beauty');
      let hairVeilRule = null;

      if (faceEdits.length > 0) {
        lines.push('▶ [TARGET ZONE: FACIAL ANATOMY SURGERY]');
        faceEdits.forEach(e => {
          const optLabel = (e.val.label && e.val.label !== e.val.text) ? ` (${e.val.label})` : '';
          lines.push(`  - ${e.label}${optLabel}: ${e.val.text}`);
        });
        lines.push('');
      }

      if (hairEdits.length > 0) {
        lines.push('▶ [TARGET ZONE: HAIR TRANSFORMATION]');
        if (!isKeepRef(values.haircut) || (values.hairCutAction && !isKeepRef(values.hairCutAction) && values.hairCutAction !== fields.hairCutAction?.opts?.[0])) {
          lines.push(`  - Action Scope: ${values.hairCutAction?.text || 'Complete haircut replacement'}`);
        }
        hairEdits.forEach(e => {
          if (e.key === 'hairFaceCoverage') return;
          const optLabel = (e.val.label && e.val.label !== e.val.text) ? ` (${e.val.label})` : '';
          lines.push(`  - ${e.label}${optLabel}: ${e.val.text}`);
        });

        // Hair Moisture & Physics (only when structure/style/finish is edited, and respect explicit wet styles)
        const hasMoistureRelevantHairEdit = hairEdits.some(e => ['haircut', 'hairLength', 'hairTexture', 'hairFinish'].includes(e.key));
        const isExplicitWetDocHair = /\bwet\b|\bdamp\b|hydro|ocean-soaked|drenched/i.test(`${values.haircut?.label || ''} ${values.hairFinish?.label || ''} ${values.hairCutAction?.label || ''}`);
        if (hasMoistureRelevantHairEdit) {
          if (activeHairMoisture === 'wet') {
            lines.push('  - Mandatory Soaked Wet Hair Physics: hair is visibly saturated with water, sleek damp strand clumping, water droplets clinging to ends, authentic wet sheen and natural scalp root emergence without dry flyaways');
          } else if (activeHairMoisture === 'damp') {
            lines.push('  - Damp Hair Physics: hair is towel-dried and damp, soft moisture weight, organic scalp root emergence, and natural non-uniform sheen');
          } else if (!isExplicitWetDocHair) {
            lines.push('  - Dry Blown-Out Hair Physics: hair is completely dry, airy root lift with natural scalp parting, fine temple/nape baby hairs, natural micro-flyaways catching light, and non-uniform natural sheen');
          }
        }

        // Veil coverage
        const veilTier = parseVeilTier(values.hairFaceCoverage?.label || '');
        if (veilTier && veilTier !== '0') {
          const hairArch = detectHairArchitecture(values.haircut);
          hairVeilRule = getVeilRule(veilTier, hairArch);
          if (hairVeilRule) {
            const directive = hairVeilRule.primary || hairVeilRule.strict;
            if (directive) {
              lines.push(`  - Face-Behind-Hair Veil (${values.hairFaceCoverage.label}): ${directive}`);
            }
          }
        }
        lines.push('');
      }

      if (wardrobeEdits.length > 0 || beautyEdits.length > 0) {
        lines.push('▶ [TARGET ZONE: WARDROBE & STYLING]');
        if (wardrobeEdits.length > 0) {
          if (wardrobeMode === 'separates') {
            lines.push('  - Styling Format: Two-Piece Separates Ensemble');
            if (!isKeepRef(values.topPiece)) lines.push(`  - Top Piece: ${values.topPiece.text}`);
            if (!isKeepRef(values.bottomPiece)) lines.push(`  - Bottom Piece: ${values.bottomPiece.text}`);
            if (values.midriffStyling && values.midriffStyling !== midriffStylings[0]) {
              lines.push(`  - Midriff / Hemline Coverage: ${values.midriffStyling.text}`);
            }
          } else {
            lines.push('  - Styling Format: Full-Look Single Outfit');
            if (!isKeepRef(values.outfit)) lines.push(`  - Full Outfit: ${values.outfit.text}`);
          }
          lines.push(`  - Garment Fit: ${values.outfitFit?.text || 'natural tailored fit'}`);
        }
        if (!isKeepRef(values.makeup)) lines.push(`  - Makeup Styling: ${values.makeup.text}`);
        if (!isKeepRef(values.accessories)) lines.push(`  - Accessories: ${values.accessories.text}`);
        lines.push('');
      }
    }

    // Custom Direction Notes
    if (values.customDirection && values.customDirection.trim()) {
      lines.push('▶ [ADDITIONAL USER EDIT DIRECTIVES]');
      lines.push(`  - ${values.customDirection.trim()}`);
      lines.push('');
    }

    // 4. INPAINTING MASK & TECHNICAL SPECIFICATIONS
    lines.push('--------------------------------------------------------------------------------');
    lines.push('INPAINT MASKING & COMPOSITING RULES:');
    lines.push('--------------------------------------------------------------------------------');
    let maskZone = values.inpaintMaskTarget?.text || inpaintMaskTarget;
    const MASK_LABELS = {
      face_features: 'Facial Features Mask (Eyes, Nose, Mouth, Cheeks)',
      hair_scalp: 'Hair & Scalp Area Mask',
      wardrobe_only: 'Wardrobe & Apparel Mask',
      face_hair: 'Face & Hair Combined Mask (Head Region)',
      full_subject: 'Full Subject Mask (Everything except Background)'
    };
    if (maskZone === 'auto') {
      if (hasFaceEdits && hasHairEdits && (hasWardrobeEdits || hasBeautyEdits)) maskZone = 'Full Model Anatomy Mask';
      else if (hasFaceEdits && hasHairEdits) maskZone = 'Face & Hair Combined Mask (Head Region)';
      else if (hasFaceEdits || hasBeautyEdits) maskZone = 'Facial Features & Beauty Mask (Eyes, Nose, Mouth, Makeup, Accessories)';
      else if (hasHairEdits) maskZone = 'Hair & Scalp Area Mask';
      else if (hasWardrobeEdits) maskZone = 'Wardrobe & Apparel Mask';
      else maskZone = 'Global Edit Frame';
    } else if (MASK_LABELS[maskZone]) {
      maskZone = MASK_LABELS[maskZone];
    }
    lines.push(`• Recommended Inpaint Mask Zone: ${maskZone}`);
    const selectedRatio = document.querySelector('#ratioChips .ratio-chip.active')?.dataset?.ratio || 'match';
    if (selectedRatio && selectedRatio !== 'match') {
      lines.push(`• Aspect Ratio Override: Reframe output to ${selectedRatio} aspect ratio while preserving subject proportions.`);
    }
    lines.push('• Pixel Bleed & Perimeter Feathering: Feather inpaint mask by 4–8px; do not introduce harsh cutouts or halo edges.');
    lines.push('• Optical Match Requirement: Match the source image\'s exact lens focal length, aperture depth-of-field, film grain density, and color grading.');
    lines.push('');

    // 5. NEGATIVE / EXCLUSION GUIDANCE
    lines.push('AVOID / NEGATIVE GUIDANCE:');
    const negs = [];

    // General quality
    negs.push('ai artifacts', 'plastic skin', 'waxy complexion', 'over-smoothed airbrushed face', 'cgi doll look', 'unnatural anatomy', 'extra fingers', 'deformed hands', 'floating limbs', 'harsh cutout edges', 'inpaint mask seam lines', 'halo artifacts around edited area');

    // Locked areas must be protected in negative
    if (lockState.identity && !hasFaceEdits) {
      negs.push('different person', 'face replacement', 'identity drift', 'altered bone structure', 'face morphing', 'changed facial features');
    }
    if (lockState.hair && !hasHairEdits) {
      negs.push('altered hairstyle', 'different hair color', 'shortened hair', 'lengthened hair', 'unwanted haircut change');
    }
    if (lockState.wardrobe && !hasWardrobeEdits) {
      negs.push('different clothes', 'wardrobe replacement', 'changed outfit', 'different fabric colors');
    }
    if (lockState.background) {
      negs.push('changed background', 'different setting', 'new venue', 'altered background objects', 'replaced environment');
    }
    if (lockState.pose) {
      negs.push('altered pose', 'different head angle', 'changed stance', 'shifted body position');
    }
    if (lockState.lighting) {
      negs.push('altered lighting', 'harsh studio flash when reference is natural', 'changed color temperature', 'inconsistent shadows');
    }

    // Hair moisture negative & veil negative
    if (hasHairEdits) {
      negs.push('wig-like hairline', 'painted-on scalp part', 'plastic mannequin hair', 'uniform CGI hair sheen', 'fused solid hair helmet');
      const hasMoistureRelevantHairNeg = edits.some(e => ['haircut', 'hairLength', 'hairTexture', 'hairFinish'].includes(e.key));
      const isExplicitWetDocNeg = /\bwet\b|\bdamp\b|hydro|ocean-soaked|drenched/i.test(`${values.haircut?.label || ''} ${values.hairFinish?.label || ''} ${values.hairCutAction?.label || ''}`);
      if (hasMoistureRelevantHairNeg) {
        if (activeHairMoisture === 'wet') {
          negs.push('dry hair', 'fluffy blown-out hair', 'frizzy dry strands', 'merely lightly misted dry-looking hair');
        } else if (activeHairMoisture === 'dry' && !isExplicitWetDocNeg) {
          negs.push('wet hair', 'damp hair', 'soaked hair clumping', 'greasy oily hair sheen');
        }
      }
      const veilTierNeg = parseVeilTier(values.hairFaceCoverage?.label || '');
      if (veilTierNeg && veilTierNeg !== '0') {
        const vRule = getVeilRule(veilTierNeg, detectHairArchitecture(values.haircut));
        if (vRule?.neg) negs.push(vRule.neg);
      }
    }

    // User extra negative
    if (values.extraNegative && values.extraNegative.trim()) {
      negs.push(values.extraNegative.trim());
    }

    const deduped = dedupeNegatives(negs);
    lines.push(Array.isArray(deduped) ? deduped.join(', ') : deduped);

    const fullPrompt = lines.join('\n');
    const promptArea = el('prompt');
    if (promptArea) {
      promptArea.value = fullPrompt;
    }

    // Update word count & token estimate
    updateCounters(fullPrompt);

    // Update live summary
    updateSummary(edits, activeLocks);
    save();

    return fullPrompt;
  }

  function updateCounters(text) {
    const wordCountEl = el('wordCount');
    if (!wordCountEl) return;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const tokens = estimateTokens(text);
    wordCountEl.textContent = `${words} words · ~${tokens} tokens`;

    const mobCount = el('mobileWordCount');
    if (mobCount) mobCount.textContent = `${words} words`;
  }

  function updateSummary(edits, activeLocks) {
    const summaryEl = el('summary');
    if (!summaryEl) return;

    const pills = [];
    pills.push(`<span class="pill pill-primary">🔬 Image Doctor</span>`);
    pills.push(`<span class="pill">${activeLocks.length} Locked Features</span>`);

    if (edits.length === 0) {
      pills.push(`<span class="pill">100% Preservation Mode</span>`);
    } else {
      pills.push(`<span class="pill pill-highlight">⚡ ${edits.length} Surgical Edits</span>`);
      edits.slice(0, 3).forEach(e => {
        pills.push(`<span class="pill">${e.label}: ${e.val.label || e.val.text?.slice(0, 20)}</span>`);
      });
      if (edits.length > 3) {
        pills.push(`<span class="pill">+${edits.length - 3} more</span>`);
      }
    }

    summaryEl.innerHTML = pills.join(' ');

    const mobSummary = el('mobileSummaryMini');
    if (mobSummary) {
      mobSummary.textContent = `${activeLocks.length} Locks · ${edits.length} Edits`;
    }
  }

  // =========================================================================
  // DOM RENDERING & UI WIRE-UP
  // =========================================================================
  function renderTabs() {
    const tabsContainer = el('tabs');
    if (!tabsContainer) return;
    tabsContainer.innerHTML = '';

    sections.forEach((sec, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tab ${sec.id === currentSection ? 'active' : ''}`;
      btn.dataset.section = sec.id;
      btn.innerHTML = `<span class="tab-no">${String(idx + 1).padStart(2, '0')}</span>${sec.name}`;
      btn.addEventListener('click', () => goSection(sec.id));
      tabsContainer.appendChild(btn);
    });
  }

  function goSection(secId) {
    currentSection = secId;
    const sec = sections.find(s => s.id === secId);
    if (!sec) return;

    // Update active tab
    const tabs = el('tabs');
    if (tabs) {
      tabs.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t.dataset.section === secId);
      });
    }

    // Update step card headers
    const stepIdx = sections.findIndex(s => s.id === secId);
    if (el('stepEyebrow')) el('stepEyebrow').textContent = `Surgical direction · 0${stepIdx + 1}`;
    if (el('stepTitle')) el('stepTitle').textContent = sec.name;
    if (el('stepDescription')) el('stepDescription').textContent = sec.desc;
    if (el('stepIcon')) el('stepIcon').textContent = sec.icon;
    if (el('stepCount')) el('stepCount').textContent = `Step ${stepIdx + 1} of ${sections.length}`;

    // Render contents for this section
    renderSectionContents(secId);
    save();
  }

  function renderSectionContents(secId) {
    const fieldsContainer = el('fields');
    const specialContainer = el('specialContent');
    const fineTuneContainer = el('fineTuneArea');
    if (!fieldsContainer) return;

    fieldsContainer.innerHTML = '';
    if (specialContainer) specialContainer.innerHTML = '';
    if (fineTuneContainer) fineTuneContainer.innerHTML = '';

    if (secId === 'doctorPreserveSec') {
      renderPreserveLocksSection(fieldsContainer, specialContainer);
    } else if (secId === 'doctorFaceSec') {
      renderFaceEditsSection(fieldsContainer, specialContainer);
    } else if (secId === 'doctorHairSec') {
      renderHairEditsSection(fieldsContainer, specialContainer, fineTuneContainer);
    } else if (secId === 'doctorWardrobeSec') {
      renderWardrobeEditsSection(fieldsContainer, specialContainer);
    } else if (secId === 'doctorFinishSec') {
      renderFinishSection(fieldsContainer, specialContainer);
    }
  }

  // --- 1. RENDER PRESERVE LOCKS SECTION ---
  function renderPreserveLocksSection(container, special) {
    const lockGrid = document.createElement('div');
    lockGrid.className = 'doc-lock-grid doctor-lock-grid';

    PRESERVE_LOCKS.forEach(lock => {
      const isLocked = !!lockState[lock.id];
      const card = document.createElement('div');
      card.className = `doc-lock-card doctor-lock-card ${isLocked ? 'locked' : 'unlocked'}`;
      card.setAttribute('role', 'checkbox');
      card.setAttribute('aria-checked', String(isLocked));
      card.setAttribute('tabindex', '0');

      card.innerHTML = `
        <div class="doc-lock-header">
          <div class="doc-lock-identity">
            <span class="doc-lock-icon">${lock.icon}</span>
            <strong class="doc-lock-title">${lock.label}</strong>
          </div>
          <span class="doc-lock-pill lock-status-pill ${isLocked ? 'locked' : 'editing'}">${isLocked ? '🔒 Locked' : '⚡ Editing'}</span>
        </div>
        <p class="doc-lock-desc">
          ${lock.desc}
        </p>
      `;

      const toggleLock = () => {
        lockState[lock.id] = !lockState[lock.id];
        renderSectionContents('doctorPreserveSec');
        buildPrompt();
      };
      card.addEventListener('click', toggleLock);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleLock();
        }
      });

      lockGrid.appendChild(card);
    });

    container.appendChild(lockGrid);

    if (special) {
      special.innerHTML = `
        <div class="doc-info-box">
          <div>
            <strong class="doc-info-box-title">💡 Image Doctor Surgical Rule:</strong>
            <p class="doc-info-box-desc">
              When a feature is <strong>🔒 Locked</strong>, the prompt explicitly instructs the inpaint model to leave it 100% untouched. Choosing any surgical edit in later steps automatically toggles that attribute to <strong>⚡ Editing</strong>.
            </p>
          </div>
          <div class="doc-btn-row">
            <button type="button" class="btn btn-secondary btn-small" id="btnLockAll">🔒 Lock All (100% Preserve)</button>
            <button type="button" class="btn btn-quiet btn-small" id="btnUnlockAll">⚡ Unlock All</button>
          </div>
        </div>
      `;

      const bLock = el('btnLockAll');
      if (bLock) {
        bLock.addEventListener('click', () => {
          PRESERVE_LOCKS.forEach(l => { lockState[l.id] = true; });
          // Reset edit dropdowns to keep_ref
          Object.keys(values).forEach(k => {
            if (fields[k] && fields[k].opts && fields[k].opts[0] && isKeepRef(fields[k].opts[0])) {
              values[k] = fields[k].opts[0];
            }
          });
          values.customFaceNote = '';
          values.customDirection = '';
          values.extraNegative = '';
          wardrobeMode = 'outfit';
          activeHairMoisture = 'dry';
          activePreset = null;
          renderPresets();
          renderSectionContents('doctorPreserveSec');
          buildPrompt();
        });
      }

      const bUnlock = el('btnUnlockAll');
      if (bUnlock) {
        bUnlock.addEventListener('click', () => {
          PRESERVE_LOCKS.forEach(l => { lockState[l.id] = false; });
          renderSectionContents('doctorPreserveSec');
          buildPrompt();
        });
      }
    }
  }

  // --- 2. RENDER FACE EDITS SECTION ---
  function renderFaceEditsSection(container, special) {
    const faceKeys = ['nose', 'eyebrows', 'eyeShape', 'eyeColor', 'lips', 'jawline', 'cheeks', 'skinFinish', 'faceShape'];
    faceKeys.forEach(k => {
      container.appendChild(createSelectField(k));
    });

    if (special) {
      special.innerHTML = `
        <div class="field full" style="margin-top: 14px;">
          <div class="label-row">
            <label for="customFaceNoteInput">🔬 Specific Facial Notes (Moles, Freckles, Scars, Custom Tweaks)</label>
            <span class="option-count">Optional</span>
          </div>
          <input type="text" id="customFaceNoteInput" placeholder="e.g. add faint freckles across nose bridge, remove small mole on left cheek, deep hazel eyes..." value="${escapeHtml(values.customFaceNote || '')}">
        </div>
      `;

      const input = el('customFaceNoteInput');
      if (input) {
        input.addEventListener('input', e => {
          values.customFaceNote = e.target.value;
          buildPrompt();
        });
      }
    }
  }

  // --- 3. RENDER HAIR EDITS SECTION ---
  function renderHairEditsSection(container, special, fineTune) {
    // Hair category quick-filter bar
    if (fineTune) {
      renderHairCategoryBar(fineTune);
    }

    container.appendChild(createSelectField('hairCutAction'));
    container.appendChild(createSelectField('haircut'));
    container.appendChild(createSelectField('hairColor'));
    container.appendChild(createSelectField('hairLength'));
    container.appendChild(createSelectField('hairTexture'));
    container.appendChild(createSelectField('hairFinish'));
    container.appendChild(createSelectField('hairFaceCoverage'));

    // Moisture selector
    if (special) {
      renderMoistureCard(special);
    }
  }

  function renderHairCategoryBar(container) {
    const cats = [
      { id: 'all', label: `All Cuts (${hair.length})` },
      { id: 'bob', label: 'Bobs' },
      { id: 'layer', label: 'Layered & Long' },
      { id: 'pixie', label: 'Pixies' },
      { id: 'fade', label: 'Fades' },
      { id: 'pony', label: 'Ponytails & Updos' },
      { id: 'braid', label: 'Braids' },
      { id: 'shag', label: 'Shags' },
      { id: 'curl', label: 'Curls' }
    ];

    const bar = document.createElement('div');
    bar.className = 'doc-cat-bar hair-cat-bar';

    cats.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `doc-cat-chip cat-chip ${c.id === 'all' ? 'active' : ''}`;
      btn.textContent = c.label;
      btn.addEventListener('click', () => {
        bar.querySelectorAll('.doc-cat-chip, .cat-chip').forEach(b => {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        // Filter haircut select options
        filterHaircutSelect(c.id);
      });
      bar.appendChild(btn);
    });

    container.appendChild(bar);
  }

  function filterHaircutSelect(catId) {
    const sel = el('field_haircut');
    if (!sel) return;

    let filtered = hair;
    if (catId !== 'all') {
      filtered = hair.filter(h => h.cat === catId);
    }

    sel.innerHTML = '';
    const keepOpt = document.createElement('option');
    keepOpt.value = 'Keep reference haircut';
    keepOpt.textContent = 'Keep reference haircut';
    sel.appendChild(keepOpt);

    filtered.forEach(h => {
      const opt = document.createElement('option');
      opt.value = h.label;
      opt.textContent = h.label;
      sel.appendChild(opt);
    });

    if (values.haircut && values.haircut.label) {
      const hasMatch = filtered.some(h => h.label === values.haircut.label);
      sel.value = (values.haircut.label === 'Keep reference haircut' || hasMatch) ? values.haircut.label : 'Keep reference haircut';
    }
  }

  function renderMoistureCard(container) {
    const mCard = document.createElement('div');
    mCard.id = 'moistureToggleCard';
    mCard.className = 'moisture-toggle-card';

    mCard.innerHTML = `
      <div class="moisture-header">
        <span class="moisture-label">💧 Hair Moisture State</span>
        <span class="moisture-hint">Inpaint with precise water saturation physics (dry airy volume vs soaked clumped strands)</span>
      </div>
      <div class="moisture-pills" role="radiogroup" aria-label="Hair moisture state">
        <button type="button" class="btn btn-small moisture-pill ${activeHairMoisture === 'dry' ? 'active' : ''}" data-moisture="dry">💨 Dry &amp; Blown-Out</button>
        <button type="button" class="btn btn-small moisture-pill ${activeHairMoisture === 'damp' ? 'active' : ''}" data-moisture="damp">💦 Damp / Misted</button>
        <button type="button" class="btn btn-small moisture-pill ${activeHairMoisture === 'wet' ? 'active' : ''}" data-moisture="wet">💧 Soaked Wet</button>
      </div>
    `;

    mCard.querySelectorAll('.moisture-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        mCard.querySelectorAll('.moisture-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeHairMoisture = btn.dataset.moisture;
        buildPrompt();
      });
    });

    container.appendChild(mCard);
  }

  // --- 4. RENDER WARDROBE EDITS SECTION ---
  function renderWardrobeEditsSection(container, special) {
    // Mode toggle: Full Outfit vs Two-Piece Separates
    const modeBar = document.createElement('div');
    modeBar.className = 'doc-mode-bar';
    modeBar.innerHTML = `
      <button type="button" class="btn ${wardrobeMode === 'outfit' ? 'btn-primary' : 'btn-secondary'} btn-small" id="btnDoctorOutfit">👗 Full Outfit Ensembles</button>
      <button type="button" class="btn ${wardrobeMode === 'separates' ? 'btn-primary' : 'btn-secondary'} btn-small" id="btnDoctorSeparates">👚 Two-Piece Separates (Top + Bottom)</button>
    `;

    container.appendChild(modeBar);

    const bOut = modeBar.querySelector('#btnDoctorOutfit');
    const bSep = modeBar.querySelector('#btnDoctorSeparates');
    if (bOut) bOut.addEventListener('click', () => { wardrobeMode = 'outfit'; renderSectionContents('doctorWardrobeSec'); buildPrompt(); });
    if (bSep) bSep.addEventListener('click', () => { wardrobeMode = 'separates'; renderSectionContents('doctorWardrobeSec'); buildPrompt(); });

    if (wardrobeMode === 'outfit') {
      container.appendChild(createSelectField('outfit'));
    } else {
      container.appendChild(createSelectField('topPiece'));
      container.appendChild(createSelectField('bottomPiece'));
      container.appendChild(createSelectField('midriffStyling'));
    }

    container.appendChild(createSelectField('outfitFit'));
    container.appendChild(createSelectField('makeup'));
    container.appendChild(createSelectField('accessories'));
  }

  // --- 5. RENDER FINISH & INPAINT SECTION ---
  function renderFinishSection(container, special) {
    container.appendChild(createSelectField('editMode'));
    container.appendChild(createSelectField('inpaintMaskTarget'));

    if (special) {
      special.innerHTML = `
        <div class="field-grid" style="margin-top: 16px;">
          <div class="field">
            <div class="label-row">
              <label for="customDirInput">✦ Custom Inpaint Guidance / Specific Notes</label>
              <span class="option-count">Optional</span>
            </div>
            <textarea id="customDirInput" rows="3" placeholder="Add specific inpaint instructions (e.g. blend hair smoothly over left shoulder, keep earring visible)...">${escapeHtml(values.customDirection || '')}</textarea>
          </div>
          <div class="field">
            <div class="label-row">
              <label for="extraNegInput">🚫 Additional Surgical Exclusions (Negative Guidance)</label>
              <span class="option-count">Optional</span>
            </div>
            <textarea id="extraNegInput" rows="3" placeholder="Exclude specific defects (e.g. flyaways on forehead, high neckline, heavy mascara)...">${escapeHtml(values.extraNegative || '')}</textarea>
          </div>
        </div>
      `;

      const cd = el('customDirInput');
      if (cd) cd.addEventListener('input', e => { values.customDirection = e.target.value; buildPrompt(); });

      const en = el('extraNegInput');
      if (en) en.addEventListener('input', e => { values.extraNegative = e.target.value; buildPrompt(); });
    }
  }

  // Helper to create a standard select dropdown field
  function createSelectField(key) {
    const fld = fields[key];
    if (!fld) return document.createElement('div');

    const fieldDiv = document.createElement('div');
    fieldDiv.className = 'field';
    fieldDiv.dataset.fieldId = key;

    const labRow = document.createElement('div');
    labRow.className = 'label-row';

    const label = document.createElement('label');
    label.htmlFor = `field_${key}`;
    label.textContent = fld.label;

    const optCount = document.createElement('span');
    optCount.className = 'option-count';
    optCount.textContent = `${fld.opts.length} choices`;

    labRow.appendChild(label);
    labRow.appendChild(optCount);

    const selWrap = document.createElement('div');
    selWrap.className = 'select-wrap';

    const select = document.createElement('select');
    select.id = `field_${key}`;

    const cats = [...new Set(fld.opts.map(o => o.cat).filter(Boolean))];
    if (cats.length >= 2) {
      fld.opts.filter(o => !o.cat).forEach(opt => {
        const optEl = document.createElement('option');
        optEl.value = opt.label;
        optEl.textContent = opt.label;
        if (values[key] && (values[key].label === opt.label || values[key].text === opt.text)) {
          optEl.selected = true;
        }
        select.appendChild(optEl);
      });
      cats.forEach(c => {
        const groupEl = document.createElement('optgroup');
        groupEl.label = formatCategoryName(c).toUpperCase();
        const groupOpts = fld.opts.filter(o => o.cat === c);
        groupOpts.forEach(opt => {
          const optEl = document.createElement('option');
          optEl.value = opt.label;
          optEl.textContent = opt.label;
          if (values[key] && (values[key].label === opt.label || values[key].text === opt.text)) {
            optEl.selected = true;
          }
          groupEl.appendChild(optEl);
        });
        select.appendChild(groupEl);
      });
    } else {
      fld.opts.forEach(opt => {
        const optEl = document.createElement('option');
        optEl.value = opt.label;
        optEl.textContent = opt.label;
        if (values[key] && (values[key].label === opt.label || values[key].text === opt.text)) {
          optEl.selected = true;
        }
        select.appendChild(optEl);
      });
    }

    select.addEventListener('change', () => {
      const selected = fld.opts.find(o => o.label === select.value || o.text === select.value) || fld.opts[0];
      values[key] = selected;

      // Smart uncheck corresponding preservation lock if user picked an actual edit
      if (!isKeepRef(selected)) {
        if (fld.cat === 'hair') lockState.hair = false;
        if (fld.cat === 'wardrobe') lockState.wardrobe = false;
      }

      buildPrompt();
    });

    selWrap.appendChild(select);
    fieldDiv.appendChild(labRow);
    fieldDiv.appendChild(selWrap);
    return fieldDiv;
  }

  // =========================================================================
  // PRESET MANAGEMENT
  // =========================================================================
  let activePreset = null;

  function renderPresets() {
    const container = el('presets');
    if (!container) return;
    container.innerHTML = '';

    // Custom saved presets
    customPresets.forEach(p => {
      const b = document.createElement('div');
      b.setAttribute('role', 'button');
      b.setAttribute('tabindex', '0');
      b.className = 'preset custom-preset' + (p.id === activePreset ? ' active' : '');
      b.dataset.preset = p.id;
      b.innerHTML = `<div style="display:flex;align-items:center;width:100%"><span class="preset-icon">${escapeHtml(p.icon || '⭐')}</span><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(p.title)}</strong><button type="button" class="preset-del" title="Delete custom look" data-del="${escapeHtml(p.id)}">✕</button></div><small>${escapeHtml(p.sub || 'Custom look')}</small>`;
      const activate = (e) => {
        if (e.target && e.target.closest('.preset-del')) {
          deleteCustomPreset(p.id);
        } else {
          activePreset = p.id;
          container.querySelectorAll('.preset').forEach(el => el.classList.toggle('active', el.dataset.preset === p.id));
          applyPreset(p);
        }
      };
      b.addEventListener('click', activate);
      b.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(e);
        }
      });
      container.appendChild(b);
    });

    // Standard starter presets
    STARTER_PRESETS.forEach(p => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'preset' + (p.id === activePreset ? ' active' : '');
      b.dataset.preset = p.id;
      b.innerHTML = `<span class="preset-icon">${p.icon || '🔬'}</span><strong>${p.title}</strong><small>${p.sub || ''}</small>`;
      b.addEventListener('click', () => {
        activePreset = p.id;
        container.querySelectorAll('.preset').forEach(el => el.classList.toggle('active', el.dataset.preset === p.id));
        applyPreset(p);
      });
      container.appendChild(b);
    });
  }

  function promptExportName(defaultName, studioSlug, optName) {
    let title;
    if (typeof optName === 'string' && optName.trim()) {
      title = optName.trim();
    } else {
      const chosen = prompt('Name for this preset export (or bundle):', defaultName);
      if (chosen === null) return null; // Clean abort
      title = chosen.trim() || defaultName;
    }
    const slug = title.toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || studioSlug;
    return { title, filename: `afterglow-${studioSlug}-${slug}.json` };
  }

  function summarizeDoctorPresetChanges(preset, prevValues, prevLocks, prevMoisture, prevWardrobe) {
    const changes = [];
    const allSettings = [];
    const editsSource = preset.edits || preset.set || preset.values || {};

    Object.keys(fields).forEach(k => {
      const val = editsSource[k];
      const newLbl = typeof val === 'object' && val !== null ? (val.label || val.text || '') : String(val || '').trim();
      const oldVal = prevValues ? prevValues[k] : null;
      const oldLbl = typeof oldVal === 'object' && oldVal !== null ? (oldVal.label || oldVal.text || '') : String(oldVal || '').trim();

      if (newLbl && !isKeepRef(newLbl)) {
        const cleanName = fields[k]?.label?.replace(/\s*\(.*?\)/, '')?.replace(/^[^\w\s]+\s*/, '')?.trim() || k;
        allSettings.push(`${cleanName}: “${newLbl}”`);
        if (!prevValues || newLbl !== oldLbl) {
          changes.push(`${cleanName} → “${newLbl}”`);
        }
      }
    });

    if (preset.locks) {
      const lockedCount = Object.values(preset.locks).filter(Boolean).length;
      allSettings.push(`${lockedCount} features locked`);

      if (prevLocks) {
        const lockedDiff = [];
        Object.keys(preset.locks).forEach(lk => {
          if (!!preset.locks[lk] !== !!prevLocks[lk]) {
            const lDef = PRESERVE_LOCKS.find(x => x.id === lk);
            lockedDiff.push(preset.locks[lk] ? `+Locked ${lDef?.label || lk}` : `Unlocked ${lDef?.label || lk}`);
          }
        });
        if (lockedDiff.length) {
          changes.push(lockedDiff.slice(0, 2).join(', '));
        }
      } else {
        changes.push(`${lockedCount} features locked`);
      }
    }

    if (preset.activeHairMoisture) {
      allSettings.push(`Hair Moisture: ${preset.activeHairMoisture}`);
      if (!prevMoisture || preset.activeHairMoisture !== prevMoisture) {
        changes.push(`Hair Moisture → ${preset.activeHairMoisture}`);
      }
    }
    if (preset.wardrobeMode) {
      allSettings.push(`Wardrobe: ${preset.wardrobeMode}`);
      if (!prevWardrobe || preset.wardrobeMode !== prevWardrobe) {
        changes.push(`Wardrobe → ${preset.wardrobeMode}`);
      }
    }

    return { changes, allSettings };
  }

  function showAppliedPresetBanner(presetTitle, diffResult, containerSelector = '.preset-strip', onSavePreset = null) {
    const host = document.querySelector(containerSelector);
    if (!host) return;
    const old = host.querySelector('.applied-preset-diff');
    if (old) old.remove();

    const changes = Array.isArray(diffResult) ? diffResult : (diffResult?.changes || []);
    const allSettings = Array.isArray(diffResult) ? diffResult : (diffResult?.allSettings || changes);

    const isMatching = changes.length === 0;
    const itemsToShow = isMatching ? allSettings : changes;
    if (!itemsToShow || !itemsToShow.length) return;

    const banner = document.createElement('div');
    banner.className = 'applied-preset-diff';
    const displayItems = itemsToShow.slice(0, 8);
    const remainingCount = itemsToShow.length - displayItems.length;
    const listHtml = displayItems.map(item => `<span>${escapeHtml(item)}</span>`).join(' &nbsp;·&nbsp; ') +
      (remainingCount > 0 ? ` &nbsp;·&nbsp; <em>(+${remainingCount} more)</em>` : '');

    const safeTitle = escapeHtml(presetTitle || 'Surgical Look');
    const titleHtml = isMatching
      ? `Applied: ${safeTitle} (All settings match current studio configuration)`
      : `Applied: ${safeTitle} (${changes.length} setting${changes.length === 1 ? '' : 's'} updated)`;

    banner.innerHTML = `
      <span class="diff-icon">✦</span>
      <div class="diff-content">
        <div class="diff-title">${titleHtml}</div>
        <p class="diff-list">${listHtml}</p>
      </div>
      <div class="diff-actions">
        ${onSavePreset ? '<button type="button" class="diff-save-btn">★ Save to presets</button>' : ''}
        <button type="button" class="diff-close" title="Dismiss" aria-label="Dismiss diff banner">✕</button>
      </div>
    `;

    if (onSavePreset) {
      const saveBtn = banner.querySelector('.diff-save-btn');
      if (saveBtn) {
        saveBtn.addEventListener('click', () => {
          const saved = onSavePreset();
          if (saved) {
            saveBtn.textContent = '✓ Saved to presets';
            saveBtn.classList.add('saved');
          }
        });
      }
    }

    banner.querySelector('.diff-close').addEventListener('click', () => banner.remove());

    const grid = host.querySelector('.preset-grid, #presets');
    if (grid) {
      host.insertBefore(banner, grid);
    } else {
      host.appendChild(banner);
    }
  }

  function applyPreset(preset) {
    if (!preset) return;

    const prevValues = Object.assign({}, values);
    const prevLocks = Object.assign({}, lockState);
    const prevMoisture = activeHairMoisture;
    const prevWardrobe = wardrobeMode;

    if (preset.wardrobeMode) {
      wardrobeMode = preset.wardrobeMode;
    }
    if (preset.activeHairMoisture) {
      activeHairMoisture = preset.activeHairMoisture;
    }

    if (preset.locks) {
      Object.keys(preset.locks).forEach(k => {
        lockState[k] = !!preset.locks[k];
      });
    }

    const editsSource = preset.edits || preset.set || preset.values || {};
    Object.keys(fields).forEach(k => {
      if (fields[k] && fields[k].opts) {
        if (editsSource[k]) {
          const targetVal = typeof editsSource[k] === 'object' && editsSource[k] !== null
            ? (editsSource[k].label || editsSource[k].text || '')
            : editsSource[k];
          const match = fields[k].opts.find(o => o.label === targetVal || o.label.includes(targetVal) || (o.text && o.text.includes(targetVal)));
          if (match) values[k] = match;
          else values[k] = { label: targetVal, text: targetVal };
        } else {
          values[k] = fields[k].opts[0];
        }
      }
    });

    renderSectionContents(currentSection);
    buildPrompt();

    const diffResult = summarizeDoctorPresetChanges(preset, prevValues, prevLocks, prevMoisture, prevWardrobe);
    showAppliedPresetBanner(preset.title, diffResult, '.preset-strip');

    if (diffResult.changes.length) {
      const summaryText = diffResult.changes.slice(0, 3).join(' · ');
      const moreText = diffResult.changes.length > 3 ? ` (+${diffResult.changes.length - 3} more)` : '';
      showToast(`✓ Applied “${preset.title}”! Updated: ${summaryText}${moreText}`);
    } else {
      showToast(`Applied “${preset.title}”. All settings match current studio configuration.`);
    }
  }

  function saveCustomDoctorPreset(title) {
    if (!title || !title.trim()) return null;
    const newPreset = {
      id: 'doctor_' + Date.now(),
      title: title.trim(),
      sub: `${getActiveEdits().length} edits · Custom look`,
      icon: '⭐',
      isCustom: true,
      wardrobeMode,
      locks: { ...lockState },
      edits: {}
    };

    Object.keys(values).forEach(k => {
      if (values[k] && values[k].label && !isKeepRef(values[k])) {
        newPreset.edits[k] = values[k].label;
      }
    });

    customPresets.unshift(newPreset);
    save();
    renderPresets();
    return newPreset;
  }

  function exportDoctorPresets(optName) {
    let smartDefault = '';
    if (activePreset) {
      const found = STARTER_PRESETS.find(p => p.id === activePreset) || customPresets.find(p => p.id === activePreset);
      if (found) smartDefault = found.title;
    }
    if (!smartDefault) {
      const edits = getActiveEdits();
      if (edits.length) {
        smartDefault = edits.slice(0, 2).map(e => e.label).join(' & ');
      }
    }
    const defaultTitle = smartDefault || 'Surgical Direction';
    const naming = promptExportName(defaultTitle, 'doctor', optName);
    if (!naming) return null; // Clean abort

    const activeEdits = {};
    Object.keys(values).forEach(k => {
      if (values[k] && values[k].label && !isKeepRef(values[k])) {
        activeEdits[k] = values[k].label;
      }
    });
    const activeLook = {
      id: 'active_doc_' + Date.now(),
      title: naming.title,
      sub: `${getActiveEdits().length} edits · Active surgical direction`,
      icon: '🔬',
      isCustom: true,
      wardrobeMode,
      activeHairMoisture,
      locks: { ...lockState },
      edits: activeEdits
    };
    const data = {
      version: 2,
      generator: 'Afterglow Prompt Studio',
      studio: 'image_doctor',
      title: naming.title,
      exportedAt: new Date().toISOString(),
      activeLook,
      customPresets,
      starterPresets: STARTER_PRESETS
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = naming.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(`✓ Exported “${naming.title}” as .json.`);
    return Object.assign(data, { title: naming.title, filename: naming.filename, payload: data });
  }

  function deleteCustomPreset(id) {
    customPresets = customPresets.filter(p => p.id !== id);
    save();
    renderPresets();
  }

  function importDoctorPresetsFromData(data) {
    if (!data || typeof data !== 'object') return 0;

    let rawList = [];
    if (Array.isArray(data.customPresets)) rawList = data.customPresets;
    else if (Array.isArray(data.presets)) rawList = data.presets;
    else if (Array.isArray(data) && data.length > 1) rawList = data;

    const realCustomPresets = rawList.filter(p => {
      if (!p) return false;
      const isSnapshot = (p.sub && String(p.sub).includes('Snapshot of current')) ||
                         (p.id && String(p.id).startsWith('active_'));
      return !isSnapshot;
    });

    let count = 0;
    let firstAdded = null;
    if (realCustomPresets.length > 0) {
      realCustomPresets.forEach(p => {
        if (!p) return;
        if (p.id && customPresets.some(existing => existing.id === p.id)) return;

        const title = p.title || p.name || ('Imported Look ' + (count + 1));
        let finalTitle = String(title).slice(0, 80);
        if (customPresets.some(existing => existing.title === finalTitle)) {
          finalTitle += ` (${count + 1})`;
        }

        const newP = {
          id: p.id || ('doc_' + Date.now() + '_' + count),
          title: finalTitle,
          sub: p.sub || 'Imported surgical look',
          icon: p.icon || '⭐',
          isCustom: true,
          wardrobeMode: p.wardrobeMode || 'outfit',
          locks: p.locks || { ...lockState },
          edits: p.edits || p.set || p.values || {}
        };

        customPresets.unshift(newP);
        if (!firstAdded) firstAdded = newP;
        count++;
      });

      save();
      renderPresets();
      if (!firstAdded && !data.activeLook) {
        return count;
      }
    }

    let lookSource = null;
    let isStandaloneLook = false;

    if (data.activeLook) {
      lookSource = data.activeLook;
      isStandaloneLook = true;
    } else if (firstAdded) {
      lookSource = firstAdded;
    } else if (Array.isArray(data.starterPresets) && data.starterPresets.length === 1) {
      lookSource = data.starterPresets[0];
      isStandaloneLook = true;
    } else if (data.edits || data.set || data.values || data.locks) {
      lookSource = data;
      isStandaloneLook = true;
    } else if (Array.isArray(data) && data.length === 1) {
      lookSource = data[0];
      isStandaloneLook = true;
    }

    if (!lookSource) return count;

    const title = lookSource.title || data.title || 'Imported Surgical Look';
    const lookToApply = {
      id: lookSource.id || ('imported_doc_' + Date.now()),
      title: String(title).slice(0, 80),
      sub: lookSource.sub || 'Imported Surgical Look',
      icon: lookSource.icon || '🔬',
      wardrobeMode: lookSource.wardrobeMode || 'outfit',
      activeHairMoisture: lookSource.activeHairMoisture,
      locks: lookSource.locks || { ...lockState },
      edits: lookSource.edits || lookSource.set || lookSource.values || {}
    };

    const onSavePreset = isStandaloneLook ? () => {
      const chosenName = prompt('Save this imported look as a preset:', lookToApply.title);
      if (!chosenName || !chosenName.trim()) return false;
      const newPreset = {
        id: 'doctor_' + Date.now(),
        title: chosenName.trim(),
        sub: lookToApply.sub || `${getActiveEdits().length} edits · Custom look`,
        icon: '⭐',
        isCustom: true,
        wardrobeMode: lookToApply.wardrobeMode || wardrobeMode,
        locks: { ...lockState },
        edits: Object.assign({}, lookToApply.edits)
      };
      customPresets.unshift(newPreset);
      save();
      renderPresets();
      showToast(`Saved “${chosenName.trim()}” to presets.`);
      return true;
    } : null;

    const prevValues = Object.assign({}, values);
    const prevLocks = Object.assign({}, lockState);
    const prevMoisture = activeHairMoisture;
    const prevWardrobe = wardrobeMode;

    if (lookToApply.wardrobeMode) wardrobeMode = lookToApply.wardrobeMode;
    if (lookToApply.activeHairMoisture) activeHairMoisture = lookToApply.activeHairMoisture;
    if (lookToApply.locks) {
      Object.keys(lookToApply.locks).forEach(k => { lockState[k] = !!lookToApply.locks[k]; });
    }

    const editsSource = lookToApply.edits || {};
    Object.keys(fields).forEach(k => {
      if (fields[k] && fields[k].opts) {
        if (editsSource[k]) {
          const targetVal = typeof editsSource[k] === 'object' && editsSource[k] !== null
            ? (editsSource[k].label || editsSource[k].text || '')
            : editsSource[k];
          const match = fields[k].opts.find(o => o.label === targetVal || o.label.includes(targetVal) || (o.text && o.text.includes(targetVal)));
          if (match) values[k] = match;
          else values[k] = { label: targetVal, text: targetVal };
        } else {
          values[k] = fields[k].opts[0];
        }
      }
    });

    activePreset = '';
    renderSectionContents(currentSection);
    buildPrompt();

    const diffResult = summarizeDoctorPresetChanges(lookToApply, prevValues, prevLocks, prevMoisture, prevWardrobe);
    showAppliedPresetBanner(lookToApply.title, diffResult, '.preset-strip', onSavePreset);

    if (diffResult.changes.length) {
      const summaryText = diffResult.changes.slice(0, 3).join(' · ');
      const moreText = diffResult.changes.length > 3 ? ` (+${diffResult.changes.length - 3} more)` : '';
      showToast(`✓ Applied “${lookToApply.title}”! Updated: ${summaryText}${moreText}`);
    } else {
      showToast(`✓ Applied “${lookToApply.title}”! All settings match current studio configuration.`);
    }

    return 1;
  }

  // =========================================================================
  // PERSISTENCE (LOCALSTORAGE)
  // =========================================================================
  const STORAGE_KEY = 'afterglow_image_doctor_v1';
  const HIST_KEY = 'afterglow_image_doctor_hist';

  function save() {
    try {
      const state = {
        currentSection,
        wardrobeMode,
        activeHairMoisture,
        activeRatio: document.querySelector('#ratioChips .ratio-chip.active')?.dataset?.ratio || 'match',
        lockState,
        values: {},
        customPresets
      };
      Object.keys(values).forEach(k => {
        if (values[k] && values[k].label) {
          state.values[k] = values[k].label;
        } else if (typeof values[k] === 'string') {
          state.values[k] = values[k];
        }
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const state = JSON.parse(raw);
      if (state.currentSection && sections.some(s => s.id === state.currentSection)) currentSection = state.currentSection;
      if (state.wardrobeMode) wardrobeMode = state.wardrobeMode;
      if (state.activeHairMoisture) activeHairMoisture = state.activeHairMoisture;
      if (state.activeRatio) {
        const chips = el('ratioChips');
        if (chips) {
          chips.querySelectorAll('.ratio-chip').forEach(c => {
            c.classList.toggle('active', c.dataset.ratio === state.activeRatio);
          });
        }
      }
      if (state.lockState) Object.assign(lockState, state.lockState);
      if (Array.isArray(state.customPresets)) customPresets = state.customPresets;

      if (state.values) {
        Object.keys(state.values).forEach(k => {
          if (fields[k] && fields[k].opts) {
            const found = fields[k].opts.find(o => o.label === state.values[k]);
            if (found) values[k] = found;
          } else if (k === 'customFaceNote' || k === 'customDirection' || k === 'extraNegative') {
            values[k] = state.values[k];
          }
        });
      }
    } catch (e) {}
  }

  // =========================================================================
  // CLIPBOARD & EXPORT HELPERS
  // =========================================================================
  function fallbackTextareaCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    showToast(msg || 'Copied to clipboard!');
  }

  function copyToClipboard(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(msg || 'Copied to clipboard!'))
        .catch(() => fallbackTextareaCopy(text, msg));
    } else {
      fallbackTextareaCopy(text, msg);
    }
    pushHistory(text);
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = el('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.remove('flash');
    void t.offsetWidth;
    t.classList.add('flash');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.classList.remove('flash');
      t.textContent = '';
    }, 2200);
  }

  function pushHistory(promptText) {
    if (!promptText || !promptText.trim()) return;
    promptHistory.unshift({
      time: new Date().toLocaleTimeString(),
      text: promptText,
      editsCount: getActiveEdits().length
    });
    if (promptHistory.length > 20) promptHistory.pop();
    try {
      localStorage.setItem(HIST_KEY, JSON.stringify(promptHistory));
    } catch (e) {}
    updateHistoryBadge();
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HIST_KEY);
      if (raw) promptHistory = JSON.parse(raw);
    } catch (e) {}
    updateHistoryBadge();
  }

  function updateHistoryBadge() {
    const b = el('historyBadge');
    if (b) b.textContent = promptHistory.length;
  }

  function renderHistoryModal() {
    const list = el('historyList');
    if (!list) return;
    list.innerHTML = '';

    if (promptHistory.length === 0) {
      list.innerHTML = '<p class="doc-history-empty">No prompt history yet this session.</p>';
      return;
    }

    promptHistory.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'history-item doc-history-item';
      card.innerHTML = `
        <div class="doc-history-meta">
          <span>${item.time} · ${item.editsCount} surgical edits</span>
          <button type="button" class="btn btn-quiet btn-small hist-copy-btn" data-idx="${idx}">Copy</button>
        </div>
        <p class="doc-history-text">
          ${item.text.slice(0, 150)}...
        </p>
      `;
      card.querySelector('.hist-copy-btn').addEventListener('click', () => {
        copyToClipboard(item.text, 'Copied from history!');
      });
      list.appendChild(card);
    });
  }

  // =========================================================================
  // INITIALIZATION
  // =========================================================================
  function init() {
    load();
    renderTabs();
    goSection(currentSection || 'doctorPreserveSec');
    renderPresets();
    buildPrompt();
    loadHistory();

    // Wire up header buttons
    if (el('copy')) {
      el('copy').addEventListener('click', () => {
        copyToClipboard(el('prompt')?.value || '', '✓ Prompt copied to clipboard');
      });
    }
    if (el('copyTop')) {
      el('copyTop').addEventListener('click', () => {
        copyToClipboard(el('prompt')?.value || '', '✓ Prompt copied to clipboard');
      });
    }
    if (el('topQuickCopy')) {
      el('topQuickCopy').addEventListener('click', () => {
        copyToClipboard(el('prompt')?.value || '', '✓ Prompt copied to clipboard');
      });
    }
    if (el('mobileCopyBtn')) {
      el('mobileCopyBtn').addEventListener('click', () => {
        copyToClipboard(el('prompt')?.value || '', '✓ Prompt copied');
      });
    }
    if (el('fab')) {
      el('fab').addEventListener('click', () => {
        copyToClipboard(el('prompt')?.value || '', '✓ Prompt copied');
        const f = el('fab');
        f.textContent = '✓ Copied';
        setTimeout(() => f.textContent = '▱ Copy prompt', 1500);
      });
    }

    if (el('copyPositive')) {
      el('copyPositive').addEventListener('click', () => {
        const full = el('prompt')?.value || '';
        const pos = extractPositivePrompt(full);
        copyToClipboard(pos, '✓ Positive guidance copied');
      });
    }

    if (el('copyNegative')) {
      el('copyNegative').addEventListener('click', () => {
        const full = el('prompt')?.value || '';
        const neg = extractNegativePrompt(full);
        copyToClipboard(neg, '✓ Negative exclusions copied');
      });
    }

    if (el('download')) {
      el('download').addEventListener('click', () => {
        const text = el('prompt')?.value || '';
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `image_doctor_prompt_${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(a.href);
        showToast('Downloaded .txt prompt');
      });
    }

    if (el('selectPrompt')) {
      el('selectPrompt').addEventListener('click', () => {
        const ta = el('prompt');
        if (ta) {
          ta.focus();
          ta.select();
        }
      });
    }

    if (el('resetTop')) {
      el('resetTop').addEventListener('click', () => {
        PRESERVE_LOCKS.forEach(l => { lockState[l.id] = true; });
        Object.keys(values).forEach(k => {
          if (fields[k] && fields[k].opts) {
            values[k] = fields[k].opts[0];
          }
        });
        values.customFaceNote = '';
        values.customDirection = '';
        values.extraNegative = '';
        wardrobeMode = 'outfit';
        activeHairMoisture = 'dry';
        const chips = el('ratioChips');
        if (chips) {
          chips.querySelectorAll('.ratio-chip').forEach(c => {
            c.classList.toggle('active', c.dataset.ratio === 'match');
          });
        }
        activePreset = null;
        renderPresets();
        renderSectionContents(currentSection);
        buildPrompt();
        showToast('Reset to default preservation state');
      });
    }

    if (el('randomTop')) {
      el('randomTop').addEventListener('click', () => {
        const p = STARTER_PRESETS[Math.floor(Math.random() * STARTER_PRESETS.length)];
        activePreset = p.id;
        renderPresets();
        applyPreset(p);
        showToast(`Loaded preset: ${p.title}`);
      });
    }
    if (el('shuffleLooks')) {
      el('shuffleLooks').addEventListener('click', () => {
        STARTER_PRESETS.sort(() => Math.random() - 0.5);
        renderPresets();
        showToast('Shuffled surgical preset cards');
      });
    }

    if (el('saveCustomLook')) {
      el('saveCustomLook').addEventListener('click', () => {
        const name = prompt('Name for this surgical edit preset:', 'My Surgical Look ' + (customPresets.length + 1));
        if (name) {
          saveCustomDoctorPreset(name);
          showToast(`Saved look: ${name}`);
        }
      });
    }

    if (el('exportPresetsBtn')) {
      el('exportPresetsBtn').addEventListener('click', () => {
        exportDoctorPresets();
      });
    }

    if (el('importPresetsBtn')) {
      el('importPresetsBtn').addEventListener('click', () => {
        el('importPresetsInput')?.click();
      });
    }
    if (el('importPresetsInput')) {
      el('importPresetsInput').addEventListener('change', e => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
          try {
            const data = JSON.parse(ev.target.result);
            importDoctorPresetsFromData(data);
          } catch (err) {
            showToast('Could not import presets: invalid or incompatible .json file.');
          } finally {
            e.target.value = '';
          }
        };
        reader.readAsText(file);
      });
    }

    // Step navigation buttons
    if (el('prevStep')) {
      el('prevStep').addEventListener('click', () => {
        const idx = sections.findIndex(s => s.id === currentSection);
        if (idx > 0) goSection(sections[idx - 1].id);
      });
    }
    if (el('nextStep')) {
      el('nextStep').addEventListener('click', () => {
        const idx = sections.findIndex(s => s.id === currentSection);
        if (idx < sections.length - 1) goSection(sections[idx + 1].id);
      });
    }
    if (el('finishJump')) {
      el('finishJump').addEventListener('click', () => goSection('doctorFinishSec'));
    }

    // History modal
    const closeHistoryModal = () => {
      el('historyModal')?.classList.remove('active');
      el('historyBackdrop')?.classList.remove('active');
    };
    if (el('openHistoryBtn')) {
      el('openHistoryBtn').addEventListener('click', () => {
        renderHistoryModal();
        el('historyModal')?.classList.add('active');
        el('historyBackdrop')?.classList.add('active');
      });
    }
    if (el('closeHistoryBtn')) {
      el('closeHistoryBtn').addEventListener('click', closeHistoryModal);
    }
    if (el('historyBackdrop')) {
      el('historyBackdrop').addEventListener('click', closeHistoryModal);
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && el('historyModal')?.classList.contains('active')) {
        closeHistoryModal();
      }
    });
    if (el('clearHistoryBtn')) {
      el('clearHistoryBtn').addEventListener('click', () => {
        promptHistory = [];
        try { localStorage.removeItem(HIST_KEY); } catch (e) {}
        renderHistoryModal();
        updateHistoryBadge();
        showToast('History cleared');
      });
    }

    // Mobile drawer
    if (el('openDrawerBtn')) {
      el('openDrawerBtn').addEventListener('click', () => {
        document.querySelector('.preview')?.classList.add('drawer-open');
        el('drawerBackdrop')?.classList.add('active');
      });
    }
    if (el('closeDrawer')) {
      el('closeDrawer').addEventListener('click', () => {
        document.querySelector('.preview')?.classList.remove('drawer-open');
        el('drawerBackdrop')?.classList.remove('active');
      });
    }
    if (el('drawerBackdrop')) {
      el('drawerBackdrop').addEventListener('click', () => {
        document.querySelector('.preview')?.classList.remove('drawer-open');
        el('drawerBackdrop')?.classList.remove('active');
      });
    }
    if (el('sheetHandle')) {
      el('sheetHandle').addEventListener('click', () => {
        document.querySelector('.preview')?.classList.toggle('drawer-open');
        el('drawerBackdrop')?.classList.toggle('active');
      });
    }

    // Ratio chips
    const ratioChips = el('ratioChips');
    if (ratioChips) {
      ratioChips.querySelectorAll('.ratio-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          ratioChips.querySelectorAll('.ratio-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          buildPrompt();
        });
      });
    }
  }

  // Export API for testing and automation
  window.AfterglowImageDoctor = {
    getFields: () => fields,
    getSections: () => sections,
    getValues: () => values,
    getLockState: () => lockState,
    setLock: (k, v) => { lockState[k] = !!v; buildPrompt(); },
    getActiveEdits,
    buildPrompt,
    goSection,
    renderSectionContents,
    renderPresets,
    save,
    load,
    saveCustomDoctorPreset,
    deleteCustomPreset,
    exportDoctorPresets,
    importDoctorPresetsFromData,
    summarizePresetChanges: summarizeDoctorPresetChanges,
    showAppliedPresetBanner,
    getCustomPresets: () => customPresets,
    getStarterPresets: () => STARTER_PRESETS,
    getHair: () => hair,
    getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
    getMoisture: () => activeHairMoisture,
    setMoisture: (m) => { activeHairMoisture = m; buildPrompt(); },
    getWardrobeMode: () => wardrobeMode,
    setWardrobeMode: (m) => { wardrobeMode = m; renderSectionContents('doctorWardrobeSec'); buildPrompt(); },
    getExtractedPositive: () => extractPositivePrompt(el('prompt')?.value || ''),
    getExtractedNegative: () => extractNegativePrompt(el('prompt')?.value || '')
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})(window);
