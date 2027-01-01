(function (root) {
  'use strict';

  const {
    O, expandOpts,
    hair, hairFaceCoverageOpts,
    outfit, topPieces, bottomPieces, midriffStylings
  } = root.AfterglowDatasets;

  const {
    parseVeilTier, detectHairArchitecture, getVeilRule, dedupeNegatives
  } = root.AfterglowVeil;

  const CAT_DISPLAY_NAMES = {
    keep: '✦ Reference Preservation', sculpted: '💎 Sculpted & High-Fashion',
    structured: '🏛️ Structured & Runway', soft: '🌸 Soft & Youthful',
    natural: '🌿 Natural & Organic', defined: '📐 Defined & Crisp',
    editorial: '⚡ Editorial & Dramatic', elongated: '🐱 Elongated & Cat-Eye',
    expressive: '👁️ Expressive & Open', smoldering: '🔥 Smoldering & Hooded',
    dark: '🖤 Dark & Espresso', warm: '🍯 Warm & Amber', rare: '🌿 Olive & Rare Tones',
    refined: '👃 Refined & Slender', petite: '👃 Petite & Button',
    architectural: '👃 Straight & Architectural', plump: '💋 Full & Pillowy',
    tinted: '💋 Tinted & Berry', sharp: '📐 Sharp & Chiseled',
    dewy: '💧 Dewy & Glass Skin', matte: '☁️ Soft Matte',
    haircut: '✂️ Cut Replacement', trim: '✂️ Reshaping & Trim',
    layers: '✂️ Face-Framing Layers', fringe: '✂️ Fringe & Bangs',
    styling: '💨 Blowout & Styling', black: '🖤 Jet-Black & Dark',
    brunette: '🤎 Brunette & Espresso', balayage: '✨ Balayage & Highlights',
    red: '🧡 Auburn & Copper', fashion: '🍷 Fashion & Wine Tones',
    blonde: '❄️ Platinum & Blonde', short: '✂️ Short & Pixie/Bob',
    medium: '✂️ Medium & Lob', long: '✂️ Long & Flowing',
    straight: '✨ Sleek Straight', waves: '🌊 Waves & Hollywood',
    curls: '🌀 Curls & Coils', texture: '💨 Piecey Texture',
    shine: '✨ High-Gloss Shine', motion: '🍃 Movement & Wind',
    wet: '🌊 Wet-Look', tailored: '📐 Tailored & Structured',
    relaxed: '🧥 Relaxed & Oversized', flowing: '🌊 Flowing Drape',
    fitted: '✨ Body-Contouring', glam: '✨ Soft Glam & Smoky',
    statement: '💋 Statement & Bold', monochrome: '🌸 Monochrome Flush',
    glow: '💧 Glass Skin Glow', minimal: '✦ Clean & Minimal',
    earrings: '✨ Earrings & Hoops', necklaces: '✨ Chains & Pendants',
    classic: '🤍 Classic Pearls', watches: '⌚ Watches',
    eyewear: '🕶️ Sunglasses', traditional: '✨ Traditional Heritage',
    inpaint: '🎯 Surgical Inpaint', img2img: '🌐 Global Edit',
    restyle: '🎨 Creative Restyle', auto: '⚡ Auto Detection',
    face: '👤 Face Features', hair: '✂️ Hair & Scalp',
    wardrobe: '👗 Wardrobe & Clothing', combined: '✨ Face + Hair',
    subject: '🌟 Full Subject'
  };

  const PRESERVE_LOCKS = [
    { id: 'identity', label: 'Model Facial Identity & Architecture', desc: 'Preserves model bone structure and recognizable facial traits unless surgical face edits are picked below', icon: '👤', defaultVal: true, preserveText: "Strictly preserve the subject's recognizable facial identity, skull geometry, eye spacing, nose root position, and lip contours from the reference image without replacing the face or introducing identity drift." },
    { id: 'skinTone', label: 'Skin Pigmentation & Pore Micro-Texture', desc: 'Preserves exact skin tone, authentic natural dermal undertones, visible micro-pores, and natural skin grain', icon: '✨', defaultVal: true, preserveText: 'Maintain exact skin tone, authentic natural dermal undertones, visible micro-pores, and natural cellular skin texture without airbrushing, beauty filters, or waxy smoothing.' },
    { id: 'hair', label: 'Existing Hairstyle & Hair Color', desc: 'Locks current haircut shape, volume, length, and hair color exactly as seen in reference photo', icon: '💇‍♀️', defaultVal: true, preserveText: 'Strictly keep the existing hairstyle, haircut geometry, strand volume, hair length, and hair color exactly as seen in the reference image without alteration.' },
    { id: 'wardrobe', label: 'Existing Clothing & Garments', desc: 'Locks all clothing cuts, fabric textures, colors, and styling exactly as worn in reference', icon: '👗', defaultVal: true, preserveText: 'Keep all existing clothing, neckline cuts, garment fabric drape, patterns, and colors completely unchanged from the reference image.' },
    { id: 'body', label: 'Body Proportions & Physique', desc: 'Locks shoulder width, neck length, collarbone contours, and authentic natural body silhouette', icon: '🧍‍♀️', defaultVal: true, preserveText: 'Preserve authentic natural body proportions, collarbone definition, shoulder width, and silhouette without slimming, reshaping, or anatomical exaggeration.' },
    { id: 'pose', label: 'Body Pose, Stance & Head Angle', desc: 'Locks body posture, head tilt, shoulder angle, neck rotation, and hand positions', icon: '↗', defaultVal: true, preserveText: 'Preserve exact body posture, head tilt, neck angle, shoulder orientation, and arm/hand placement from the reference photo.' },
    { id: 'background', label: 'Setting, Environment & Background', desc: 'Locks venue, background decor, depth-of-field blur, objects, and surrounding scene', icon: '🏛️', defaultVal: true, preserveText: 'Keep the original environment, background elements, depth-of-field bokeh, and surrounding scene 100% intact and unaltered.' },
    { id: 'lighting', label: 'Lighting Setup & Direction', desc: 'Locks directional key light, ambient shadow softness, color temperature, and highlight contours', icon: '💡', defaultVal: true, preserveText: 'Preserve the original lighting direction, ambient shadow softness, color temperature, and highlight falloff contours identical to the source image.' },
    { id: 'accessories', label: 'Jewelry, Eyewear & Props', desc: 'Locks earrings, nose rings, necklaces, watches, glasses, and hairpins', icon: '💎', defaultVal: true, preserveText: 'Keep all visible jewelry, earrings, nose rings, necklaces, bracelets, and accessories identical to the reference image.' },
    { id: 'expression', label: 'Facial Expression & Eye Gaze', desc: 'Locks candid expression, lip relaxation, subtle smile, and eye gaze direction', icon: '👁️', defaultVal: true, preserveText: 'Retain the exact mood, candid facial expression, relaxed mouth, and eye gaze direction from the reference photo.' }
  ];

  // --- Surgical Face Datasets ---
  const faceShapeOpts = expandOpts([
    ['✦ Preserve · Keep reference face shape', 'keep_ref', 'keep'],
    ['💎 High-Fashion · Refined high-fashion oval contour', 'surgically refine the facial contour into a balanced, elegant high-fashion oval silhouette with gentle curves and clean jaw taper', 'sculpted'],
    ['💎 Chiseled · Sculpted chiseled cheekbones', 'sculpt prominent high cheekbones with defined zygomatic arches and subtle submalar hollows', 'sculpted'],
    ['❤️ Heart · Delicate heart-shaped contour', 'sculpt a delicate heart-shaped face with high cheekbones tapering cleanly to a dainty pointed chin', 'sculpted'],
    ['💎 Diamond · Sculpted diamond silhouette', 'sculpt a high-fashion diamond facial geometry with wide dramatic cheekbones and tapered jawline', 'sculpted'],
    ['🏛️ Runway · Structured square runway jaw', 'sculpt a commanding structured jawline with crisp bilateral mandibular angles and strong horizontal symmetry', 'structured'],
    ['🌸 Soft · Youthful soft rounded silhouette', 'sculpt a youthful soft rounded facial contour with gentle curves, supple cheeks, and zero harsh angles', 'soft'],
    ['📐 Oblong · Elongated sculptural editorial oval', 'sculpt a poised elongated editorial oval contour with clean vertical proportions and graceful chin taper', 'sculpted'],
    ['👑 Pear · Soft balanced lower-cheek contour', 'refine facial silhouette with gentle lower-cheek fullness tapering smoothly into a relaxed jawline', 'soft'],
    ['⚡ Angular · Sharp high-contrast editorial planes', 'carve crisp high-contrast facial planes with defined cheekbones and clean architectural jaw geometry', 'structured']
  ]);

  const eyebrowOpts = expandOpts([
    ['✦ Preserve · Keep reference eyebrows', 'keep_ref', 'keep'],
    ['🌿 Natural · Full feathered natural arches', 'reshape eyebrows into full, soft feathered natural arches with realistic individual hair strokes and soft diffused heads', 'natural'],
    ['🌸 Straight · Soft straight Korean-style brows', 'soften eyebrows into straight, gentle horizontal brows with minimal arch and youthful framing', 'natural'],
    ['📐 Defined · Crisp microbladed defined arches', 'sculpt crisp, precisely defined microbladed eyebrows with sharp tail tapering and uniform dense pigmentation', 'defined'],
    ['🖤 Filled · Darker filled defined arches', 'deepen eyebrow pigment with rich, natural depth and cleanly groomed, defined outer tails', 'defined'],
    ['✨ Laminated · Brushed-up laminated fluffy brows', 'style eyebrows with modern brushed-up laminated texture, visible upward strand separation, and soft natural fullness', 'editorial'],
    ['⚡ High-Arch · Dramatic high-arched editorial brows', 'shape into dramatic high-arched editorial eyebrows with clean, sculpted lines and lifted outer tails', 'editorial'],
    ['📐 Retro · Slim sculpted 90s retro arches', 'reshape into slim, precisely defined 90s-inspired sculpted arches with a clean tapered tail', 'editorial'],
    ['🌿 Bushy · Untamed organic editorial thick brows', 'cultivate lush, thick organic eyebrows with natural untamed inner-brow hairs and rich dark texture', 'natural'],
    ['✨ Tapered · Soft arched & cleanly tapered classic brows', 'shape eyebrows into timeless balanced arches with soft inner density and crisp tapered outer tails', 'defined'],
    ['🔥 Bold · Strong straight-angled power brows', 'sculpt bold, structured straight-angled power eyebrows that cleanly frame the upper eye socket', 'editorial']
  ]);

  const eyeShapeOpts = expandOpts([
    ['✦ Preserve · Keep reference eye shape', 'keep_ref', 'keep'],
    ['🐱 Cat-Eye · Alluring elongated almond cat-eye contour', 'surgically reshape eyes into alluring elongated almond eyes with subtle feline outer canthal lift', 'elongated'],
    ['👁️ Doe Eyes · Wide expressive luminous doe eyes', 'open eye aperture into luminous, expressive wide doe eyes with prominent supratarsal crease and soft lower lid contour', 'expressive'],
    ['📐 Double Fold · Crisp defined double eyelid fold', 'sculpt clean, crisp double eyelid supratarsal creases with balanced upper lid exposure and clear eyelid crease definition', 'sculpted'],
    ['✨ Canthal Tilt · Upturned youthful outer canthal tilt', 'gently lift the lateral canthal angle for a youthful, upturned outer eye tilt with smooth symmetry', 'sculpted'],
    ['🔥 Hooded · Intense hooded smoldering eyes', 'refine upper eyelids with a subtle deep-set hooded contour for an intense, smoldering editorial gaze', 'smoldering'],
    ['🌙 Almond · Classic balanced soft almond eyes', 'sculpt balanced classic almond eyes with smooth upper lid curvature and natural outer-corner symmetry', 'elongated'],
    ['✨ Siren · Sleek narrow horizontal siren eyes', 'elongate eyes into sleek, narrow horizontal siren eyes with sharp inner canthus and lifted outer wings', 'elongated'],
    ['💫 Round · Bright expressive rounded eyes', 'shape eyes into bright, open rounded contours with warm lower-lid softness and luminous catchlights', 'expressive']
  ]);

  const eyeColorOpts = expandOpts([
    ['✦ Preserve · Keep reference eye color', 'keep_ref', 'keep'],
    ['🖤 Obsidian · Deep obsidian black irises', 'deep luminous obsidian-black irises with sharp pupil contrast and clear glassy cornea reflections', 'dark'],
    ['☕ Espresso · Espresso chocolate brown irises', 'rich espresso chocolate brown irises with delicate radial striae and warm depth', 'dark'],
    ['🍯 Amber · Warm golden-amber hazel irises', 'warm hazel irises with rich honey and golden-amber radial undertones catching directional light', 'warm'],
    ['✨ Caramel · Caramel topaz warmth', 'clear warm caramel topaz brown irises with bright reflective catchlights and golden highlights', 'warm'],
    ['🌿 Olive · Olive green with amber flecks', 'deep olive-green irises with subtle amber flecks surrounding the pupil and dark limbal ring', 'rare'],
    ['💎 Emerald · Deep emerald forest-green irises', 'luminous deep emerald-green irises with crisp dark limbal rings and subtle golden central bursts', 'rare'],
    ['🌊 Grey-Hazel · Cool smoky grey-hazel irises', 'smoky cool grey-hazel irises shifting subtly between slate grey and warm hazel near the pupil', 'rare'],
    ['🍫 Mahogany · Warm mahogany-reddish brown irises', 'rich warm mahogany-brown irises with sunlit reddish-amber depth and crisp corneal highlights', 'warm'],
    ['🌌 Midnight · Cool slate-blue steel irises', 'deep cool slate-blue irises with subtle silver radial fibers and dark outer limbal definition', 'rare']
  ]);

  const noseOpts = expandOpts([
    ['✦ Preserve · Keep reference nose', 'keep_ref', 'keep'],
    ['👃 Slender · Slender straight bridge + refined tip', 'surgically refine the nose to a slender straight nasal bridge with a defined, gently upturned refined tip and crisp supratip break', 'refined'],
    ['👃 Slim Dorsal · Slim sculpted dorsal bridge', 'narrow the nasal bridge with clean, straight dorsal aesthetic lines and refined symmetry', 'refined'],
    ['👃 Narrow Alar · Narrowed refined nostril wings', 'refine and narrow the nasal alar base and nostril contours with clean symmetry and soft shadowing', 'refined'],
    ['👃 Button · Petite upturned button nose', 'sculpt a petite nose with a gently scooped concave dorsal bridge and cute rounded button tip', 'petite'],
    ['👃 Soft Slope · Subtle natural soft slope', 'smooth the nasal profile with an organic, natural soft slope and balanced nostril proportion', 'natural'],
    ['👃 Straight · Aristocratic defined straight profile', 'sculpt a noble, defined straight nasal profile with commanding architectural precision and clean columella support', 'architectural'],
    ['👃 Ski-Slope · Delicate scooped ski-slope profile', 'refine the nasal bridge with a delicate subtle concave curve leading to a softly lifted refined tip', 'petite'],
    ['👃 Sculpted Tip · Refined triangular tip & crisp bridge', 'sharpen the nasal tip definition with clean tip-defining points and balanced narrow nostril flares', 'refined'],
    ['👃 Natural Classic · Balanced organic Indian-classic bridge', 'preserve organic natural character with a smooth medium bridge and soft harmonious nostril proportions', 'natural']
  ]);

  const lipOpts = expandOpts([
    ['✦ Preserve · Keep reference lips', 'keep_ref', 'keep'],
    ["💋 Cupid's Bow · Plush natural volume + crisp Cupid's bow", "refine lips into plush natural volume with a crisply delineated Cupid's bow, defined philtral columns, and soft lower vermilion pillowing", 'sculpted'],
    ["💋 Sculptural · Sculptural sharp Cupid's bow peak", "accentuate the vertical philtral columns and sharp peaked Cupid's bow with sculptural clarity", 'sculpted'],
    ['💋 Pillowy · Full pillowy satin lips', 'increase lip fullness into soft, pillowy contours with smooth horizontal symmetry and hydrated fullness', 'plump'],
    ['💋 Elegant · Subtle elegant lip volume', 'gently enhance lip borders with restrained, natural fullness and soft healthy hydration', 'natural'],
    ['💋 French Matte · Understated French natural lip', 'refine lips into an understated Parisian natural aesthetic with soft matte edges and balanced fullness', 'natural'],
    ['💋 Berry Pout · Soft natural plump pout', 'gently plump lips into a soft natural pout with subtle balanced volume and smooth texture', 'plump'],
    ['💋 Rose Satin · Smooth hydrated natural lips', 'smooth vertical lip creases and enhance lips with subtle balanced volume and healthy natural hydration', 'natural'],
    ['💋 Defined Border · Crisp vermilion border & balanced fullness', 'sharpen the outer vermilion lip border cleanly with balanced upper-to-lower lip symmetry', 'sculpted'],
    ['💋 Soft Matte · Plush balanced natural lips', 'render plush, balanced natural lips with refined borders and authentic skin texture', 'natural']
  ]);

  const jawlineOpts = expandOpts([
    ['✦ Preserve · Keep reference jawline & chin', 'keep_ref', 'keep'],
    ['📐 Mandibular · Razor-sharp defined mandibular jawline', 'sculpt a crisp, razor-sharp jawline contour from ear to chin with clean shadow separation from the neck', 'sharp'],
    ['📐 115° Angle · Sculpted 115-degree editorial jaw angle', 'carve a structured 115-degree mandibular jaw angle with clean editorial authority and defined submental plane', 'sharp'],
    ['🌸 Feminine · Soft feminine tapered jaw & petite chin', 'soften jawline into a graceful feminine taper leading to a delicate, rounded chin with smooth contours', 'soft'],
    ['🌸 Pointed · Dainty pointed micro-chin', 'refine the lower face with a dainty tapered micro-chin and smooth submental transition', 'soft'],
    ['🏛️ Runway Square · Defined square runway chin', 'sculpt a firm, slightly squared-off runway chin profile with clean horizontal symmetry', 'structured'],
    ['✨ Cleft Chin · Subtle cleft chin indentation', 'add a faint, elegant central cleft chin indentation with realistic natural skin shadowing', 'structured'],
    ['💎 V-Line · Sleek V-line tapered chin & jaw', 'sculpt a sleek, slender V-line jawline tapering smoothly from ear to a refined centered chin', 'sharp'],
    ['🏛️ Contoured · Crisp clean submental neck-to-jaw shadow', 'tighten and define the submental transition with a clean shadow line separating jawline from neck', 'sharp'],
    ['🌸 Soft Oval · Balanced gentle curved jaw & chin', 'shape a harmonious, softly curved jawline and balanced chin with natural unforced softness', 'soft']
  ]);

  const cheekOpts = expandOpts([
    ['✦ Preserve · Keep reference cheeks', 'keep_ref', 'keep'],
    ['💎 Zygomatic · High sculpted zygomatic cheekbones', 'sculpt high, pronounced zygomatic cheekbones with elegant angular definition and luminous light catch', 'sculpted'],
    ['💎 Submalar · Subtle editorial hollows beneath cheekbones', 'sculpt subtle submalar cheek hollows that accentuate facial bone structure with soft gradient shading', 'sculpted'],
    ['🌸 Apple Cheeks · Soft youthful apple cheeks', 'enhance cheeks with gentle, supple apple cheek volume and radiant youthful fullness', 'soft'],
    ['💎 Runway Lift · Lifted lateral cheekbones with crisp light catch', 'elevate the lateral cheekbones cleanly toward the temples for a lifted, sculpted editorial profile', 'sculpted'],
    ['✨ Dimples · Subtle natural cheek dimples', 'add delicate, natural subtle cheek dimples with authentic soft skin creasing', 'soft'],
    ['🌿 Balanced · Smooth natural mid-face fullness', 'preserve healthy, balanced mid-face cheek contour with natural transition from lower eyelid to jaw', 'soft']
  ]);

  const skinFinishOpts = expandOpts([
    ['✦ Preserve · Keep reference skin finish', 'keep_ref', 'keep'],
    ['💧 Glass Skin · Pristine glass-skin with visible micro-pores', 'refine complexion into ultra-hydrated glass skin with luminous dewiness while strictly keeping natural micro-pores and realistic skin texture', 'dewy'],
    ['🧖 Post-Spa · Fresh post-spa dewy glow', 'infuse skin with a fresh post-facial dewy glow, subtle moisture sheen on high points, and zero artificial plastic shine', 'dewy'],
    ['☁️ Soft Matte · Velvety soft-focus matte finish', 'render a smooth, soft-focus velvet matte complexion with clean oil-free texture and visible pores', 'matte'],
    ['☀️ Golden · Sun-kissed warm golden radiance', 'impart a healthy, sun-kissed golden radiance with warm natural dermal flush on cheeks and nose bridge', 'warm'],
    ['🔍 Raw Realism · Raw unfiltered natural realism', 'keep raw unfiltered authentic skin with natural skin grain, subtle tone variations, and fine facial micro-details', 'natural'],
    ['✨ Freckles · Sun-kissed light natural freckles across nose & cheeks', 'render realistic light natural freckles scattered organically across the nose bridge and upper cheeks with visible pores', 'warm'],
    ['💧 Satin Glow · Balanced editorial satin skin finish', 'render a refined satin skin finish with soft specular highlights on cheekbones and natural micro-texture', 'dewy'],
    ['🌿 Clear · Smooth blemish-balanced skin keeping real pores', 'even out temporary blemishes gently while strictly retaining authentic dermal pores, fine lines, and real texture', 'natural']
  ]);

  // --- Hair Datasets ---
  const hairEditActionOpts = expandOpts([
    ['✂️ Full Replace · Complete haircut replacement', "surgically replace the existing hair with the chosen new haircut while perfectly integrating the natural hairline with the subject's forehead", 'haircut'],
    ['✂️ Reshape · Subtle trim & ends reshaping', 'subtly reshape the existing haircut, evening out the hemline and dusting split ends while maintaining current length', 'trim'],
    ['✂️ Curtain Layers · Face-framing layers & curtain bangs', 'carve soft face-framing layers and wispy curtain bangs into the existing hair, blending seamlessly', 'layers'],
    ['✂️ Blunt Fringe · Full eyebrow-grazing blunt fringe', 'add crisp, precisely cut eyebrow-grazing blunt bangs onto the forehead while keeping the rest of the hair length intact', 'fringe'],
    ['💨 Salon Blowout · Voluminous salon blowout restyling', 'restyle the existing haircut with soaring root lift and airy salon blowout movement', 'styling'],
    ['⚡ Undercut · Hidden nape undercut buzz beneath existing hair', 'buzz a crisp, clean triangular undercut at the lower nape beneath the existing upper hair canopy', 'clipper'],
    ['🪒 Razor Feather · Airy razor-feathered ends & piecey texture', 'carve airy, piecey razor-feathered texture through the ends and face-framing perimeter without losing overall length', 'razor'],
    ['💧 Wet Slick · Glossy wet-look slicked-back restyling', 'restyle the hair into a sleek, glossy wet-look finish', 'styling'],
    ['✂️ Big Chop · Dramatic long-to-short transformation', 'perform a dramatic big-chop transformation converting long hair into the selected shorter silhouette', 'haircut'],
    ['💨 Volume Lift · Fix flat crown & add airy root bounce', 'lift flat, lifeless crown roots into natural airy salon bounce with realistic individual strand separation', 'styling'],
    ['✨ Flyaway Cleanup · Tame harsh static frizz while keeping baby hairs', 'smooth harsh static flyaways while preserving organic temple baby hairs and realistic scalp emergence', 'styling']
  ]);

  const hairColorOpts = expandOpts([
    ['✦ Preserve · Keep reference hair color', 'keep_ref', 'keep'],
    ['🖤 Black · Deep natural obsidian black', 'deep natural obsidian-black hair with subtle realistic cool highlights', 'black'],
    ['🤎 Espresso · Rich espresso brunette', 'rich espresso brunette hair with dimensional warm undertones', 'brunette'],
    ['🤎 Chocolate · Warm chocolate brown', 'warm chocolate brown hair with soft chestnut depth', 'brunette'],
    ['🤎 Chestnut · Soft chestnut brown', 'soft chestnut brown with natural tone variations', 'brunette'],
    ['🩶 Ash Brown · Cool ash brown', 'cool ash brown hair with restrained, muted dimensional sheen', 'brunette'],
    ['✨ Caramel · Caramel ribbons balayage', 'subtle caramel ribbons blended naturally through the mid-lengths and ends', 'balayage'],
    ['🍯 Honey Blonde · Honey blonde balayage + dark roots', 'honey-blonde balayage with believable root depth and soft gradient transition', 'balayage'],
    ['🧡 Copper · Rich copper auburn', 'rich vibrant copper auburn hair with dimensional fiery undertones', 'red'],
    ['🍷 Burgundy · Deep burgundy wine tint', 'deep burgundy-tinted brunette hair with luminous jewel-toned highlights', 'fashion'],
    ['🌸 Rose Gold · Rose gold brown tint', 'subtle rose gold brown tint with delicate warm shimmer', 'fashion'],
    ['❄️ Platinum · Champagne platinum blonde', 'cool champagne platinum blonde with realistic shadow root depth', 'blonde'],
    ['🌌 Midnight · Glossy midnight blue-black', 'deep obsidian black hair with subtle cool midnight-blue specular undertones in direct light', 'black'],
    ['☕ Mocha · Rich dark roasted mocha', 'deep roasted mocha-brown hair with silky dimensional neutral undertones', 'brunette'],
    ['🍒 Mahogany · Deep mahogany auburn', 'rich dark mahogany-auburn hair with warm cherry-wood depth in sunlight', 'red'],
    ['🌹 Rosewood · Subtle rosewood-tinted brunette', 'dark brunette hair infused with a restrained, sophisticated rosewood-berry sheen', 'fashion'],
    ['🩶 Silver Ash · Smokey silver-ash balayage', 'cool smokey silver-ash ribbons blended seamlessly from natural dark roots', 'balayage'],
    ['☀️ Bronze · Sun-lit warm bronze highlights', 'warm sun-kissed bronze micro-highlights woven organically through dark brown lengths', 'balayage'],
    ['🔥 Copper Flame · Spiced Venetian copper gloss', 'luminous warm spiced copper hair catching bright amber fire along waves', 'red'],
    ['🍯 Honey Butter · Soft warm honey-butter blonde', 'creamy sunlit butter-blonde with delicate natural shadow root depth', 'blonde'],
    ['💜 Plum Velvet · Subtle dark plum-espresso tint', 'deep espresso base glazed delicately with cool plum velvet sheen under light', 'fashion']
  ]);

  const hairLengthOpts = expandOpts([
    ['✦ Preserve · Keep haircut default length', 'keep_ref', 'keep'],
    ['✂️ Pixie · Cropped pixie ear-level length', 'cropped pixie length grazing the upper ear', 'short'],
    ['✂️ Bob · Chin / jawline bob length', 'ending crisply at chin and jawline level', 'short'],
    ['✂️ Lob · Collarbone lob length', 'grazing the collarbones with relaxed movement', 'medium'],
    ['✂️ Chest · Armpit / upper chest length', 'falling past collarbones to upper chest level', 'medium'],
    ['✂️ Mid-Back · Mid-back bra-strap length', 'flowing down to mid-back level with healthy weight', 'long'],
    ['✂️ Waist · Waist-grazing long hair', 'flowing all the way down to the waistline with luxurious density', 'long'],
    ['✂️ Hip-Length · Hip-length flowing locks', 'dramatic hip-length flowing locks with rich weight and movement', 'long']
  ]);

  const hairTextureOpts = expandOpts([
    ['✦ Preserve · Keep haircut default texture', 'keep_ref', 'keep'],
    ['✨ Straight · Pin-straight sleek glass hair', 'pin-straight hair with sleek glass-smooth alignment and clean reflection', 'straight'],
    ['🌊 Waves · Lived-in soft undone waves', 'lived-in, soft undone S-waves with natural strand separation', 'waves'],
    ['🌟 Hollywood · Glossy Hollywood glamour waves', 'sculpted, uniform glossy Hollywood waves with continuous undulating ridges', 'waves'],
    ['🌀 Curls · Defined bouncy corkscrew curls', 'defined, bouncy corkscrew curls with elastic spring and zero frizz', 'curls'],
    ['💨 Piecey · Airy piecey textured strands', 'piecey, textured strands with defined separation and light movement', 'texture'],
    ['🏖️ Beachy · Textured beachy crimp', 'textured beach-blown crimp with subtle organic volume', 'texture'],
    ['🔥 Blowout · Plush 90s rounded blowout bends', 'voluminous round-brush ends curving softly inward with airy salon bounce', 'waves'],
    ['🌀 Coils · Defined tight coily volume', 'rich springy natural coils with hydrated dimensional texture', 'curls']
  ]);

  const hairFinishOpts = expandOpts([
    ['✦ Preserve · Keep default finish', 'keep_ref', 'keep'],
    ['💨 Blow-Dry · Fresh blow-dry finish', 'freshly blown-out finish with natural soft silkiness and organic sheen', 'styling'],
    ['✨ Glossy · Glossy editorial shine', 'glossy editorial finish with clean light catches and zero plastic sheen', 'shine'],
    ['☁️ Soft Matte · Touchably soft natural matte', 'touchably soft natural finish with organic hair fiber texture', 'matte'],
    ['🍃 Wind-Blown · Subtle wind-blown movement', 'subtle wind-touched movement with delicate micro-flyaways catching light', 'motion'],
    ['🌊 Wet-Look · Wet-look hydro sheen', 'soaked wet-look hair styling with sleek damp separation and glossy moisture sheen', 'wet'],
    ['💧 Damp Mist · Freshly spray-misted salon dampness', 'lightly water-misted smooth damp strands glistening gently under overhead bulbs', 'wet'],
    ['💎 Glass Press · Ultra-sleek flat-iron mirror finish', 'razor-smooth liquid-glass shine catching clean horizontal light reflections', 'shine']
  ]);

  // --- Wardrobe & Styling Datasets ---
  const outfitFitOpts = expandOpts([
    ['👗 Believable · Keep believable garment fit', 'natural garment fit with realistic tailoring and fabric tension', 'tailored'],
    ['📐 Structured · Crisp structured tailored fit', 'crisp structured tailored fit with clean seams and sharp silhouette lines', 'tailored'],
    ['🧥 Oversized · Relaxed oversized editorial fit', 'relaxed oversized editorial fit with believable folds and effortless drape', 'relaxed'],
    ['🌊 Flowing · Flowing fabric movement with graceful drapery captured naturally', 'flowing fabric movement with graceful drapery captured naturally', 'flowing'],
    ['✨ Contoured · Sleek body-contouring fit', 'sleek body-contouring silhouette following her natural form with clean seams', 'fitted'],
    ['🎀 Cinched Waist · Softly belted or tailored waist definition', 'tailored cinched waistline balanced with airy eased shoulders and skirt/trouser volume', 'tailored'],
    ['☁️ Slouchy Off-Shoulder · Effortless dropped-shoulder drape', 'softly slouching relaxed drape slipping naturally across collarbones with authentic creases', 'relaxed'],
    ['🧵 Boxy Cropped · Architectural clean boxy proportion', 'crisp cropped boxy cut with straight clean hems and modern structured ease', 'tailored'],
    ['💫 Bias-Cut Liquid · Fluid skim clinging subtly along curves', 'liquid bias-cut fabric gliding weightlessly along natural contours with luminous folds', 'flowing']
  ]);

  const makeupOpts = expandOpts([
    ['✦ Preserve · Keep reference makeup', 'keep_ref', 'keep'],
    ['🌸 Bare · Clean bare-faced natural skin (no makeup)', 'fresh bare-faced natural skin with zero visible makeup', 'natural'],
    ['✨ Soft Glam · Soft glam with defined lashes', 'soft glam makeup with warm neutral eyeshadow and defined lashes', 'glam'],
    ['🔥 Smoky Eyes · Smoky charcoal eyes', 'smoky charcoal eyeshadow with blended pencil liner', 'glam'],
    ['👁️ Winged Liner · Classic sharp black winged liner', 'sharp black winged liquid eyeliner with clean feline flick', 'defined'],
    ['💋 Crimson Lip · Statement bold matte crimson accent', 'statement velvety matte crimson lip accent with clean restrained eye makeup', 'statement'],
    ['☀️ Bronzed · Warm bronzed goddess makeup', 'warm bronzed makeup with sun-kissed terracotta tones and soft golden highlights', 'warm'],
    ['🌸 Rose Monochrome · Fresh rose-petal monochrome makeup', 'fresh rose-petal monochrome flush across cheeks and eyelids', 'monochrome'],
    ['💧 Glass-Skin · Dewy beauty highlight makeup', 'dewy beauty highlight makeup with radiant high points', 'glow'],
    ['☕ Espresso Latte · Monochromatic warm mocha bronzed glam', 'soft sculpted espresso crease, warm caramel blush, and satin nude lip', 'warm'],
    ['🖤 Editorial Kohl · Smudged tightline rocker-chic beauty', 'lived-in charcoal kohl gently framing lashes paired with bare hydrated lips', 'glam']
  ]);

  const accessoriesOpts = expandOpts([
    ['✦ Preserve · Keep reference accessories', 'keep_ref', 'keep'],
    ['✦ Clean Bare · Remove all accessories (clean minimal look)', 'no visible jewelry or accessories; keep collarbones, neck, and ears completely clean and bare', 'minimal'],
    ['✨ Gold Hoops · Delicate gold micro-hoop earrings', 'delicate fine gold micro-hoop earrings hugging the earlobes', 'earrings'],
    ['💎 Bold Statement · Sculptural bold gold statement earrings', 'sculptural bold modern gold statement earrings with architectural curve', 'earrings'],
    ['✨ Layered Chains · Fine layered gold chain necklaces', 'fine delicate layered gold chain necklaces resting gracefully on the collarbones', 'necklaces'],
    ['🤍 Pearls · Classic single pearl pendant & studs', 'classic luminous single pearl pendant necklace paired with matching pearl stud earrings', 'classic'],
    ['⌚ Steel Watch · Sleek minimalist steel watch', 'sleek minimalist steel wrist watch with understated bracelet styling', 'watches'],
    ['🕶️ Sunglasses · Modern tortoiseshell designer sunglasses', 'modern tortoiseshell designer sunglasses worn cleanly', 'eyewear'],
    ['✨ Jhumka · Traditional gold jhumka earrings', 'intricately crafted traditional gold jhumka earrings with delicate jingle beads', 'traditional'],
    ['👓 Optical Frames · Minimalist slim wire eyeglasses', 'clean lightweight titanium eyeglasses adding refined editorial intellect', 'eyewear'],
    ['🧣 Silk Scarf · Knotted patterned silk neck scarf', 'petite European silk scarf knotted delicately at the side of the neck', 'classic']
  ]);

  const editModeOpts = expandOpts([
    ['🎯 Surgical · Surgical Inpaint (Region-Locked)', 'inpaint', 'inpaint', 'Targeted replacement prompt optimized for inpainting brush masks, regional canvas inpainting, and generative fill tools.'],
    ['🌐 Img2Img · Global img2img (Full Frame Edit)', 'img2img', 'img2img', 'Comprehensive prompt with weighted preservation clauses for untouched areas and explicit transform clauses for modified features.'],
    ['🎨 Restyle · Creative Restyle (Preserve Face & Pose)', 'restyle', 'restyle', "Bold stylistic transformation that strictly anchors the model's identity and pose while reinventing hair, wardrobe, and mood."]
  ]);

  const inpaintMaskTargetOpts = expandOpts([
    ['⚡ Auto · Auto-detect from selected edits', 'auto', 'auto'],
    ['👤 Face Mask · Face Features Mask (Nose, Brows, Eyes, Lips, Skin)', 'face_features', 'face'],
    ['✂️ Hair Mask · Hair & Scalp Area Mask', 'hair_scalp', 'hair'],
    ['👗 Wardrobe Mask · Wardrobe & Clothing Area Mask', 'wardrobe_only', 'wardrobe'],
    ['✨ Combined · Face + Hair Combined Mask', 'face_hair', 'combined'],
    ['🌟 Full Subject · Full Subject (Everything except Background)', 'full_subject', 'subject'],
    ['🏞️ Background Only · Replace / Clean Background (Lock Subject)', 'background_only', 'background'],
    ['👁️ Eyes & Brows Only · Surgical Upper-Face Mask', 'eyes_brows', 'face'],
    ['👄 Lips & Jawline Only · Lower-Face Refine Mask', 'lips_jaw', 'face'],
    ['🧴 Skin Texture Only · Pore & Tone Polish Mask (Lock Structure)', 'skin_only', 'face']
  ]);

  const STARTER_PRESETS = [
    { id: 'haircut_bob_only', title: 'Haircut Swap: French Bob', sub: 'Change haircut only · Lock face, skin, clothes & scene', icon: '✂️', edits: { hairCutAction: 'Complete haircut replacement', haircut: 'Chin-length French bob', hairColor: 'Deep natural obsidian black', hairLength: 'Chin / jawline bob length' }, locks: { hair: false, wardrobe: true, identity: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true } },
    { id: 'nose_brow_refine', title: 'Surgical Nose & Brow Refine', sub: 'Button nose + Brushed laminated brows · Lock everything else', icon: '👃', edits: { nose: 'Petite upturned button nose', eyebrows: 'Brushed-up laminated fluffy brows', skinFinish: 'Pristine glass-skin with visible micro-pores' }, locks: { identity: true, hair: true, wardrobe: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true } },
    { id: 'doe_eyes_lip_plump', title: 'Doe Eyes & Plush Lips', sub: 'Open eye contour + Plush lips · Lock hair, outfit & scene', icon: '👁️', edits: { eyeShape: 'Wide expressive luminous doe eyes', lips: "Plush natural volume + crisp Cupid's bow", makeup: 'Soft glam with defined lashes' }, locks: { identity: true, hair: true, wardrobe: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true } },
    { id: 'wardrobe_linen_swap', title: 'Wardrobe Swap: Linen & Denim', sub: 'White linen shirt + Straight-leg jeans · Lock face & hair', icon: '👚', wardrobeMode: 'separates', edits: { topPiece: 'Oversized crisp white linen shirt unbuttoned over bralette', bottomPiece: 'Classic high-rise straight-leg jeans in vintage medium wash', midriffStyling: 'Full modest coverage — top neatly tucked in with clean leather belt' }, locks: { wardrobe: false, hair: true, identity: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true } },
    { id: 'voluminous_blowout', title: 'Hair Makeover: Hollywood Blowout', sub: 'Glossy voluminous waves + Caramel balayage · Lock face', icon: '💇‍♀️', edits: { hairCutAction: 'Voluminous salon blowout restyling', haircut: '90s bombshell supermodel blowout', hairColor: 'Caramel ribbons balayage', hairTexture: 'Glossy Hollywood glamour waves', hairFinish: 'Fresh blow-dry finish' }, locks: { hair: false, wardrobe: true, identity: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true } },
    { id: 'chiseled_jaw_sculpt', title: 'Facial Sculpt: Jaw & Cheekbones', sub: 'Chiseled cheekbones + Sharp jawline · Lock hair & scene', icon: '💎', edits: { faceShape: 'Sculpted chiseled cheekbones', jawline: 'Razor-sharp defined mandibular jawline', cheeks: 'High sculpted zygomatic cheekbones', eyebrows: 'Crisp microbladed defined arches' }, locks: { identity: true, hair: true, wardrobe: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true } },
    { id: 'natural_bare_refresh', title: 'Natural Bare-Faced Refresh', sub: 'Glass skin + Feathered brows + Bare lips · Lock all else', icon: '🌿', edits: { skinFinish: 'Pristine glass-skin with visible micro-pores', eyebrows: 'Full feathered natural arches', makeup: 'Clean bare-faced natural skin', lips: 'Subtle elegant lip volume' }, locks: { identity: true, hair: true, wardrobe: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true } },
    { id: 'cozy_knitwear_swap', title: 'Wardrobe Swap: Soft Knitwear', sub: 'Slouchy ribbed sweater + Tailored slacks · Lock face & hair', icon: '🧶', wardrobeMode: 'separates', edits: { topPiece: 'Chunky cable-knit crewneck pullover in oatmeal cream', bottomPiece: 'Pleated wool-blend tailored trousers in charcoal', midriffStyling: 'Untucked relaxed hem draping past the hips — complete modest coverage' }, locks: { wardrobe: false, hair: true, identity: true, skinTone: true, background: true, lighting: true, pose: true, accessories: true, expression: true, body: true } }
  ];

  // --- Studio Runtime State ---
  const lockState = {};
  PRESERVE_LOCKS.forEach(l => { lockState[l.id] = l.defaultVal; });
  let customFaceNote = '';
  let activeHairCat = 'all';
  let activeRatio = 'match';

  function isKeepRef(val) {
    if (!val) return true;
    if (typeof val === 'string') return val === 'keep_ref' || val === '' || /keep reference/i.test(val);
    return val.text === 'keep_ref' || /keep reference/i.test(val.label || '');
  }

  function getActiveEdits(ctx) {
    const values = ctx.values;
    const wMode = ctx.getWardrobeMode();
    const edits = [];
    const faceKeys = [
      ['faceShape', 'Face Shape'], ['eyebrows', 'Eyebrows'], ['eyeShape', 'Eye Shape'],
      ['eyeColor', 'Eye Color'], ['nose', 'Nose'], ['lips', 'Lips'],
      ['jawline', 'Jawline & Chin'], ['cheeks', 'Cheekbones'], ['skinFinish', 'Skin Complexion']
    ];
    faceKeys.forEach(([k, label]) => {
      if (!isKeepRef(values[k])) edits.push({ zone: 'face', key: k, label, val: values[k] });
    });
    if (customFaceNote && customFaceNote.trim()) {
      edits.push({ zone: 'face', key: 'customFaceNote', label: 'Specific Face Notes', val: { text: customFaceNote.trim() } });
    }
    const hairKeys = [
      ['haircut', 'Haircut'], ['hairColor', 'Hair Color'], ['hairLength', 'Hair Length'],
      ['hairTexture', 'Hair Texture'], ['hairFinish', 'Hair Finish']
    ];
    if (values.hairCutAction && values.hairCutAction.text && values.hairCutAction.text !== hairEditActionOpts[0].text) {
      edits.push({ zone: 'hair', key: 'hairCutAction', label: 'Hair Edit Scope', val: values.hairCutAction });
    }
    hairKeys.forEach(([k, label]) => {
      if (!isKeepRef(values[k])) edits.push({ zone: 'hair', key: k, label, val: values[k] });
    });
    if (!isKeepRef(values.hairFaceCoverage) && values.hairFaceCoverage?.label !== hairFaceCoverageOpts[0]?.label) {
      edits.push({ zone: 'hair', key: 'hairFaceCoverage', label: 'Face-Behind-Hair Veil', val: values.hairFaceCoverage });
    }
    if (wMode === 'separates') {
      if (!isKeepRef(values.topPiece)) edits.push({ zone: 'wardrobe', key: 'topPiece', label: 'Top Piece', val: values.topPiece });
      if (!isKeepRef(values.bottomPiece)) edits.push({ zone: 'wardrobe', key: 'bottomPiece', label: 'Bottom Piece', val: values.bottomPiece });
    } else {
      if (!isKeepRef(values.outfit)) edits.push({ zone: 'wardrobe', key: 'outfit', label: 'Full Outfit', val: values.outfit });
    }
    if (!isKeepRef(values.makeup)) edits.push({ zone: 'beauty', key: 'makeup', label: 'Makeup', val: values.makeup });
    if (!isKeepRef(values.accessories)) edits.push({ zone: 'beauty', key: 'accessories', label: 'Accessories', val: values.accessories });
    return edits;
  }

  function autoSyncLocksWithEdits(ctx) {
    const edits = getActiveEdits(ctx);
    const hasHairEdit = edits.some(e => e.zone === 'hair');
    const hasWardrobeEdit = edits.some(e => e.zone === 'wardrobe');
    const hasAccEdit = edits.some(e => e.key === 'accessories');
    const hasExprEdit = edits.some(e => ['lips', 'eyeShape', 'eyebrows'].includes(e.key));
    const hasSkinEdit = edits.some(e => e.key === 'skinFinish');
    const veilTier = parseVeilTier(ctx.values.hairFaceCoverage?.label || '');
    const hasTiltVeil = ['65_70', '80_85', '95_100'].includes(veilTier);

    if (hasHairEdit && lockState.hair) lockState.hair = false;
    if (hasWardrobeEdit && lockState.wardrobe) lockState.wardrobe = false;
    if (hasAccEdit && lockState.accessories) lockState.accessories = false;
    if (hasExprEdit && lockState.expression) lockState.expression = false;
    if (hasSkinEdit && lockState.skinTone) lockState.skinTone = false;
    if (hasTiltVeil && lockState.pose) lockState.pose = false;
  }

  function refreshLockGrid(ctx) {
    const grid = document.querySelector('.doc-lock-grid');
    if (!grid) return;
    grid.querySelectorAll('.doc-lock-card').forEach(card => {
      const id = card.dataset.lockId;
      const isLocked = !!lockState[id];
      card.classList.toggle('locked', isLocked);
      card.classList.toggle('unlocked', !isLocked);
      card.setAttribute('aria-checked', String(isLocked));
      const pill = card.querySelector('.doc-lock-pill');
      if (pill) {
        pill.className = `doc-lock-pill lock-status-pill ${isLocked ? 'locked' : 'editing'}`;
        pill.textContent = isLocked ? '🔒 Locked' : '⚡ Editing';
      }
    });
  }

  const allHaircutOpts = [O('Keep reference haircut', 'keep_ref', '', 'keep'), ...hair];
  const allOutfitOpts = [O('Keep reference clothing', 'keep_ref', '', 'keep'), ...outfit];
  const allTopOpts = [O('Keep reference top', 'keep_ref', '', 'keep'), ...topPieces];
  const allBottomOpts = [O('Keep reference bottom', 'keep_ref', '', 'keep'), ...bottomPieces];

  const studioConfig = {
    id: 'image_doctor',
    studioLabel: 'Afterglow · Image Doctor',
    exportSlug: 'doctor',
    globalName: 'AfterglowImageDoctor',
    storageKey: 'afterglow_image_doctor_v1',
    historyKey: 'afterglow_image_doctor_hist',
    downloadFilename: 'image_doctor_prompt.txt',
    presetStripTitle: 'Surgical quick-presets & edit recipes',
    presetStripDesc: 'Apply targeted surgical transformations with pre-configured preservation locks.',
    outputEyebrow: 'Surgical Inpaint Specification',
    outputTitle: 'Your surgical prompt, assembled',
    outputDesc: 'Every lock & edit is compiled live for inpainting masks or img2img pipelines.',
    defaultRatio: 'match',
    ratios: [
      { ratio: 'match', label: 'Match Source' },
      '9:16', '4:5', '3:4', '1:1', '3:2', '16:9'
    ],
    moistureSectionId: 'doctorHairSec',
    moistureOptions: [
      { id: 'dry', label: '💨 Dry & Blown-Out' },
      { id: 'damp', label: '💦 Damp / Misted' },
      { id: 'wet', label: '💧 Soaked Wet' }
    ],
    moistureHint: 'Inpaint with precise water saturation physics (dry airy volume vs soaked clumped strands)',
    wardrobeSeparates: {
      sectionId: 'doctorWardrobeSec',
      ensembleId: 'btnDoctorOutfit',
      separatesId: 'btnDoctorSeparates',
      ensembleLabel: '👗 Full Outfit Ensembles',
      separatesLabel: '👚 Two-Piece Separates (Top + Bottom)',
      ensembleFields: ['outfit'],
      separatesFields: ['topPiece', 'bottomPiece', 'midriffStyling'],
      title: 'Wardrobe Replacement Format',
      desc: 'Switch between full one-piece outfit replacement or top + bottom separates.'
    },
    finishConfig: {
      sectionId: 'doctorFinishSec',
      customDirLabel: '✦ Custom Inpaint Guidance / Specific Notes',
      customDirPlaceholder: 'Add specific inpaint instructions (e.g. blend hair smoothly over left shoulder, keep earring visible)...',
      negLabel: '🚫 Additional Surgical Exclusions (Negative Guidance)',
      negPlaceholder: 'Exclude specific defects (e.g. flyaways on forehead, high neckline, heavy mascara)...',
      hideOutputFormat: true,
      hideDetailLevel: true
    },
    finishChecks: [],
    formatCat: (c) => CAT_DISPLAY_NAMES[c] || (c ? c.charAt(0).toUpperCase() + c.slice(1) : 'General'),
    sections: [
      { id: 'doctorPreserveSec', name: 'Preserve & Lock', short: 'LOCKS', eyebrow: 'Surgical direction · 01', icon: '🔒', desc: 'Choose what must remain 100% identical to the source image.', fields: [] },
      { id: 'doctorFaceSec', name: 'Facial Edits', short: 'FACE', eyebrow: 'Surgical direction · 02', icon: '👁️', desc: 'Surgically alter nose, brows, eyes, lips, jaw, or skin texture.', fields: ['nose', 'eyebrows', 'eyeShape', 'lips', 'skinFinish'], fineTuneFields: ['eyeColor', 'jawline', 'cheeks', 'faceShape'] },
      { id: 'doctorHairSec', name: 'Hair Edits', short: 'HAIR', eyebrow: 'Surgical direction · 03', icon: '💇‍♀️', desc: 'Transform haircut, length, color, or texture across 355 styles.', fields: ['hairCutAction', 'haircut', 'hairColor', 'hairLength'], fineTuneFields: ['hairTexture', 'hairFinish', 'hairFaceCoverage'] },
      { id: 'doctorWardrobeSec', name: 'Wardrobe Edits', short: 'STYLE', eyebrow: 'Surgical direction · 04', icon: '👗', desc: 'Swap clothing (full looks or separates), makeup & accessories.', fields: ['outfit', 'topPiece', 'bottomPiece', 'midriffStyling', 'makeup'], fineTuneFields: ['outfitFit', 'accessories'] },
      { id: 'doctorFinishSec', name: 'Inpaint & Export', short: 'EXPORT', eyebrow: 'Surgical direction · 05', icon: '✦', desc: 'Fine-tune inpaint mode, custom guidance & copy production prompt.', fields: ['editMode', 'inpaintMaskTarget'] }
    ],
    fields: {
      faceShape: { label: 'Face Shape & Contour', section: 'doctorFaceSec', opts: faceShapeOpts, def: 0, fineTune: true },
      eyebrows: { label: 'Eyebrow Architecture', section: 'doctorFaceSec', opts: eyebrowOpts, def: 0 },
      eyeShape: { label: 'Eye Shape & Eyelid Crease', section: 'doctorFaceSec', opts: eyeShapeOpts, def: 0 },
      eyeColor: { label: 'Eye Iris Color', section: 'doctorFaceSec', opts: eyeColorOpts, def: 0, fineTune: true },
      nose: { label: 'Nose Bridge & Tip Profile', section: 'doctorFaceSec', opts: noseOpts, def: 0 },
      lips: { label: "Lips & Cupid's Bow", section: 'doctorFaceSec', opts: lipOpts, def: 0 },
      jawline: { label: 'Jawline & Chin Geometry', section: 'doctorFaceSec', opts: jawlineOpts, def: 0, fineTune: true },
      cheeks: { label: 'Cheekbones & Midface', section: 'doctorFaceSec', opts: cheekOpts, def: 0, fineTune: true },
      skinFinish: { label: 'Skin Complexion & Finish', section: 'doctorFaceSec', opts: skinFinishOpts, def: 0 },

      hairCutAction: { label: 'Hair Edit Scope', section: 'doctorHairSec', opts: hairEditActionOpts, def: 0 },
      haircut: {
        label: 'Target Haircut Style', section: 'doctorHairSec', opts: allHaircutOpts, def: 0,
        filterOpts: (opts) => activeHairCat === 'all' ? opts : [opts[0], ...opts.slice(1).filter(h => h.cat === activeHairCat)]
      },
      hairColor: { label: 'Hair Color & Highlights', section: 'doctorHairSec', opts: hairColorOpts, def: 0 },
      hairLength: { label: 'Target Hair Length', section: 'doctorHairSec', opts: hairLengthOpts, def: 0 },
      hairTexture: { label: 'Hair Fiber Texture', section: 'doctorHairSec', opts: hairTextureOpts, def: 0, fineTune: true },
      hairFinish: { label: 'Hair Styling Finish', section: 'doctorHairSec', opts: hairFinishOpts, def: 0, fineTune: true },
      hairFaceCoverage: { label: 'Hair Face Coverage (Veil %)', section: 'doctorHairSec', opts: hairFaceCoverageOpts, def: 0, fineTune: true },

      outfit: { label: 'Target Full Outfit', section: 'doctorWardrobeSec', opts: allOutfitOpts, def: 0 },
      topPiece: { label: 'Target Top Piece', section: 'doctorWardrobeSec', opts: allTopOpts, def: 0 },
      bottomPiece: { label: 'Target Bottom Piece', section: 'doctorWardrobeSec', opts: allBottomOpts, def: 0 },
      midriffStyling: { label: 'Midriff & Hemline Coverage', section: 'doctorWardrobeSec', opts: midriffStylings, def: 0 },
      outfitFit: { label: 'Garment Tailoring Fit', section: 'doctorWardrobeSec', opts: outfitFitOpts, def: 0, fineTune: true },
      makeup: { label: 'Makeup Styling Direction', section: 'doctorWardrobeSec', opts: makeupOpts, def: 0 },
      accessories: { label: 'Jewelry & Accessories', section: 'doctorWardrobeSec', opts: accessoriesOpts, def: 0, fineTune: true },

      editMode: { label: 'Prompt Engine Mode', section: 'doctorFinishSec', opts: editModeOpts, def: 0 },
      inpaintMaskTarget: { label: 'Target Inpaint Mask Zone', section: 'doctorFinishSec', opts: inpaintMaskTargetOpts, def: 0 }
    },
    starterPresets: STARTER_PRESETS,

    renderBeforeFields(secId, slot, ctx) {
      if (secId === 'doctorPreserveSec') {
        const lockGrid = document.createElement('div');
        lockGrid.className = 'doc-lock-grid doctor-lock-grid';
        PRESERVE_LOCKS.forEach(lock => {
          const isLocked = !!lockState[lock.id];
          const card = document.createElement('div');
          card.className = `doc-lock-card doctor-lock-card ${isLocked ? 'locked' : 'unlocked'}`;
          card.dataset.lockId = lock.id;
          card.setAttribute('role', 'checkbox');
          card.setAttribute('aria-checked', String(isLocked));
          card.setAttribute('tabindex', '0');
          card.innerHTML = `
            <div class="doc-lock-header">
              <div class="doc-lock-identity">
                <span class="doc-lock-icon">${lock.icon}</span>
                <strong class="doc-lock-title">${ctx.escapeHtml(lock.label)}</strong>
              </div>
              <span class="doc-lock-pill lock-status-pill ${isLocked ? 'locked' : 'editing'}">${isLocked ? '🔒 Locked' : '⚡ Editing'}</span>
            </div>
            <p class="doc-lock-desc">${ctx.escapeHtml(lock.desc)}</p>
          `;
          const toggleLock = () => {
            lockState[lock.id] = !lockState[lock.id];
            refreshLockGrid(ctx);
            ctx.buildPrompt();
          };
          card.addEventListener('click', toggleLock);
          card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleLock(); }
          });
          lockGrid.appendChild(card);
        });
        slot.appendChild(lockGrid);
      } else if (secId === 'doctorHairSec') {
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
          btn.className = `doc-cat-chip cat-chip ${activeHairCat === c.id ? 'active' : ''}`;
          btn.textContent = c.label;
          btn.addEventListener('click', () => {
            activeHairCat = c.id;
            ctx.renderFields();
            ctx.buildPrompt();
          });
          bar.appendChild(btn);
        });
        slot.appendChild(bar);
      }
    },

    renderSpecialSection(secId, specArea, ctx) {
      if (secId === 'doctorPreserveSec') {
        specArea.innerHTML = `
          <div class="doc-info-box">
            <div>
              <strong style="display:block;margin-bottom:4px;">💡 Image Doctor Surgical Rule:</strong>
              <p style="margin:0 0 10px 0;">
                When a feature is <strong>🔒 Locked</strong>, the prompt explicitly instructs the inpaint model to leave it 100% untouched. Choosing any surgical edit in later steps automatically toggles that attribute to <strong>⚡ Editing</strong>.
              </p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-small" id="btnLockAll">🔒 Lock All (100% Preserve)</button>
              <button type="button" class="btn btn-quiet btn-small" id="btnUnlockAll">⚡ Unlock All</button>
            </div>
          </div>
        `;
        specArea.querySelector('#btnLockAll')?.addEventListener('click', () => {
          PRESERVE_LOCKS.forEach(l => { lockState[l.id] = true; });
          Object.keys(ctx.fields).forEach(k => {
            const f = ctx.fields[k];
            if (f?.opts?.[0] && isKeepRef(f.opts[0])) ctx.values[k] = f.opts[0];
          });
          customFaceNote = '';
          ctx.setCustomDirection('');
          ctx.setExtraNegative('');
          ctx.setWardrobeMode('ensemble');
          ctx.setMoisture('dry');
          ctx.setActivePreset(null);
          ctx.renderPresets();
          ctx.renderFields();
          ctx.buildPrompt();
        });
        specArea.querySelector('#btnUnlockAll')?.addEventListener('click', () => {
          PRESERVE_LOCKS.forEach(l => { lockState[l.id] = false; });
          refreshLockGrid(ctx);
          ctx.buildPrompt();
        });
      } else if (secId === 'doctorFaceSec') {
        specArea.innerHTML = `
          <div class="field full" style="margin-top: 12px;">
            <div class="label-row">
              <label for="customFaceNoteInput">🔬 Specific Facial Notes (Moles, Freckles, Scars, Custom Tweaks)</label>
              <span class="option-count">Optional</span>
            </div>
            <input type="text" id="customFaceNoteInput" placeholder="e.g. add faint freckles across nose bridge, remove small mole on left cheek, deep hazel eyes..." value="${ctx.escapeHtml(customFaceNote || '')}">
          </div>
        `;
        specArea.querySelector('#customFaceNoteInput')?.addEventListener('input', (e) => {
          customFaceNote = e.target.value;
          ctx.buildPrompt();
        });
      }
    },

    onFieldChange(id, o, ctx) {
      autoSyncLocksWithEdits(ctx);
    },

    onApplyPreset(p, ctx) {
      ctx.setWardrobeMode(p.wardrobeMode === 'separates' ? 'separates' : 'ensemble');
      ctx.setMoisture(p.activeHairMoisture || p.hairMoisture || 'dry');
      if (p.locks) {
        Object.keys(p.locks).forEach(k => { lockState[k] = !!p.locks[k]; });
      }
      const src = p.edits || p.set || p.values || {};
      Object.keys(ctx.fields).forEach(k => {
        const f = ctx.fields[k];
        if (!f?.opts) return;
        if (src[k]) {
          const target = typeof src[k] === 'object' && src[k] !== null ? (src[k].label || src[k].text || '') : src[k];
          const match = ctx.findOptFuzzy(k, target);
          ctx.values[k] = match || f.opts[f.def || 0];
        } else {
          ctx.values[k] = f.opts[f.def || 0];
        }
      });
      if (typeof src.customFaceNote === 'string') customFaceNote = src.customFaceNote;
      else customFaceNote = '';
      autoSyncLocksWithEdits(ctx);
    },

    onRatioChange(r, ctx) {
      activeRatio = r || 'match';
      ctx.values.aspect = { label: activeRatio, text: activeRatio };
    },

    onReset(ctx) {
      PRESERVE_LOCKS.forEach(l => { lockState[l.id] = l.defaultVal; });
      customFaceNote = '';
      activeHairCat = 'all';
      activeRatio = 'match';
      ctx.setWardrobeMode('ensemble');
      ctx.values.aspect = { label: 'match', text: 'match' };
    },

    serializeState(ctx) {
      return {
        wardrobeMode: ctx.getWardrobeMode(),
        activeHairMoisture: ctx.getMoisture(),
        activeRatio,
        activeHairCat,
        customFaceNote,
        lockState: { ...lockState }
      };
    },

    deserializeState(raw, ctx) {
      if (raw.wardrobeMode) ctx.setWardrobeMode(raw.wardrobeMode);
      if (raw.activeHairMoisture) ctx.setMoisture(raw.activeHairMoisture);
      if (raw.activeRatio) activeRatio = raw.activeRatio;
      if (typeof raw.activeHairCat === 'string' && raw.activeHairCat) activeHairCat = raw.activeHairCat;
      if (typeof raw.customFaceNote === 'string') customFaceNote = raw.customFaceNote;
      if (raw.lockState) Object.assign(lockState, raw.lockState);
      ctx.values.aspect = { label: activeRatio, text: activeRatio };
    },

    serializePresetExtra(ctx) {
      const edits = {};
      Object.keys(ctx.fields).forEach(k => {
        const v = ctx.values[k];
        if (v?.label && !isKeepRef(v)) edits[k] = v.label;
      });
      return {
        locks: { ...lockState },
        activeHairMoisture: ctx.getMoisture(),
        edits
      };
    },

    getPresetSub: (ctx) => `${getActiveEdits(ctx).length} edits · Custom look`,
    getExportDefaultTitle: (ctx) => {
      const edits = getActiveEdits(ctx);
      return edits.length ? edits.slice(0, 2).map(e => e.label).join(' & ') : 'Surgical Direction';
    },

    buildPrompt(ctx) {
      autoSyncLocksWithEdits(ctx);
      const values = ctx.values;
      const edits = getActiveEdits(ctx);
      const hasFaceEdits = edits.some(e => e.zone === 'face');
      const hasHairEdits = edits.some(e => e.zone === 'hair');
      const hasWardrobeEdits = edits.some(e => e.zone === 'wardrobe');
      const hasBeautyEdits = edits.some(e => e.zone === 'beauty');
      const mode = values.editMode?.text || 'inpaint';
      const wMode = ctx.getWardrobeMode();
      const moisture = ctx.getMoisture();
      const lines = [];

      lines.push('================================================================================');
      lines.push('IMAGE DOCTOR · SURGICAL REFERENCE EDIT & INPAINT SPECIFICATION');
      lines.push('================================================================================');
      lines.push('');

      if (mode === 'inpaint') {
        lines.push('MODE: SURGICAL INPAINT & REGION-LOCKED EDIT');
        lines.push('• Primary Objective: Apply surgical modifications exclusively to designated regions.');
        lines.push('• Boundary Blending Rule: Seamlessly blend modified anatomy with untouched adjacent zones without visible seams, color disparity, or blur edges.');
      } else if (mode === 'img2img') {
        lines.push('MODE: IMAGE-TO-IMAGE PRECISION BLEND');
        lines.push('• Primary Objective: Re-render image with strict reference preservation while executing targeted transformations.');
      } else {
        lines.push('MODE: CREATIVE RESTYLING WITH IDENTITY ANCHOR');
        lines.push("• Primary Objective: Reinvent hair, wardrobe, and aesthetic feel while keeping model face & pose grounded in reference.");
      }
      lines.push('');

      lines.push('--------------------------------------------------------------------------------');
      lines.push('MANDATORY PRESERVATION LOCKS (DO NOT MODIFY UNTOUCHED ATTRIBUTES):');
      lines.push('--------------------------------------------------------------------------------');

      const activeLocks = PRESERVE_LOCKS.filter(l => lockState[l.id]);
      if (activeLocks.length === 0) {
        lines.push('• Master Reference Continuity: Retain baseline physical realism and image geometry from source image.');
      } else {
        activeLocks.forEach(l => {
          let text = l.preserveText;
          if (l.id === 'identity' && hasFaceEdits) {
            const hasBoneEdits = edits.some(e => ['faceShape', 'jawline', 'cheeks'].includes(e.key));
            text = hasBoneEdits
              ? "Preserve the subject's recognizable facial identity, eye spacing, and natural proportions while sculpting only the designated structural contours listed below."
              : "Preserve the subject's baseline skull structure, natural eye socket placement, and underlying bone anatomy—modifying only the surgically designated facial features listed below while preventing total face replacement.";
          }
          lines.push(`• [LOCK: ${l.label.toUpperCase()}]: ${text}`);
        });
      }
      lines.push('');

      lines.push('--------------------------------------------------------------------------------');
      lines.push('SURGICALLY DESIGNATED TRANSFORMATIONS (MODIFY THESE SPECIFIC FEATURES):');
      lines.push('--------------------------------------------------------------------------------');

      if (edits.length === 0) {
        lines.push('• No active feature edits selected. The prompt operates in 100% preservation & fidelity restoration mode.');
      } else {
        const faceEdits = edits.filter(e => e.zone === 'face');
        const hairEdits = edits.filter(e => e.zone === 'hair');
        const wardrobeEdits = edits.filter(e => e.zone === 'wardrobe');
        const beautyEdits = edits.filter(e => e.zone === 'beauty');

        if (faceEdits.length > 0) {
          lines.push('▶ [TARGET ZONE: FACIAL ANATOMY SURGERY]');
          faceEdits.forEach(e => {
            const cleanLbl = (e.val.label || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').trim();
            const optLabel = (cleanLbl && e.val.label !== e.val.text) ? ` (${cleanLbl})` : '';
            lines.push(`  - ${e.label}${optLabel}: ${e.val.text}`);
          });
          lines.push('');
        }

        if (hairEdits.length > 0) {
          lines.push('▶ [TARGET ZONE: HAIR TRANSFORMATION]');
          if (!isKeepRef(values.haircut) || (values.hairCutAction && values.hairCutAction.text !== hairEditActionOpts[0].text)) {
            lines.push(`  - Action Scope: ${values.hairCutAction?.text || 'Complete haircut replacement'}`);
          }
          hairEdits.forEach(e => {
            if (e.key === 'hairFaceCoverage' || e.key === 'hairCutAction') return;
            const cleanLbl = (e.val.label || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').trim();
            const optLabel = (cleanLbl && e.val.label !== e.val.text) ? ` (${cleanLbl})` : '';
            lines.push(`  - ${e.label}${optLabel}: ${e.val.text}`);
          });

          const hasMoistureRelevant = hairEdits.some(e => ['haircut', 'hairLength', 'hairTexture', 'hairFinish'].includes(e.key));
          const isExplicitWet = /\bwet\b|\bdamp\b|hydro|ocean-soaked|drenched/i.test(`${values.haircut?.label || ''} ${values.hairFinish?.label || ''} ${values.hairCutAction?.label || ''}`);
          if (hasMoistureRelevant) {
            if (moisture === 'wet') {
              lines.push('  - Mandatory Soaked Wet Hair Physics: hair is visibly saturated with water, sleek damp strand clumping, water droplets clinging to ends, authentic wet sheen and natural scalp root emergence without dry flyaways');
            } else if (moisture === 'damp') {
              lines.push('  - Damp Hair Physics: hair is towel-dried and damp, soft moisture weight, organic scalp root emergence, and natural non-uniform sheen');
            } else if (!isExplicitWet) {
              lines.push('  - Dry Blown-Out Hair Physics: hair is completely dry, airy root lift with natural scalp parting, fine temple/nape baby hairs, natural micro-flyaways catching light, and non-uniform natural sheen');
            }
          }

          const veilTier = parseVeilTier(values.hairFaceCoverage?.label || '');
          if (veilTier && veilTier !== '0') {
            const hairArch = detectHairArchitecture(values.haircut);
            const hairVeilRule = getVeilRule(veilTier, hairArch);
            const directive = hairVeilRule?.primary || hairVeilRule?.strict;
            const cleanVeilLbl = (values.hairFaceCoverage.label || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').trim();
            if (directive) lines.push(`  - Face-Behind-Hair Veil (${cleanVeilLbl}): ${directive}`);
          }
          lines.push('');
        }

        if (wardrobeEdits.length > 0 || beautyEdits.length > 0) {
          lines.push('▶ [TARGET ZONE: WARDROBE & STYLING]');
          if (wardrobeEdits.length > 0) {
            if (wMode === 'separates') {
              lines.push('  - Styling Format: Two-Piece Separates Ensemble');
              if (!isKeepRef(values.topPiece)) lines.push(`  - Top Piece: ${values.topPiece.text}`);
              if (!isKeepRef(values.bottomPiece)) lines.push(`  - Bottom Piece: ${values.bottomPiece.text}`);
              if (values.midriffStyling && values.midriffStyling.text !== midriffStylings[0].text) {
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

      const customDir = ctx.getCustomDirection();
      if (customDir && customDir.trim()) {
        lines.push('▶ [ADDITIONAL USER EDIT DIRECTIVES]');
        lines.push(`  - ${customDir.trim()}`);
        lines.push('');
      }

      lines.push('--------------------------------------------------------------------------------');
      lines.push('INPAINT MASKING & COMPOSITING RULES:');
      lines.push('--------------------------------------------------------------------------------');
      let maskZone = values.inpaintMaskTarget?.text || 'auto';
      const MASK_LABELS = {
        face_features: 'Facial Features Mask (Eyes, Nose, Mouth, Cheeks)',
        hair_scalp: 'Hair & Scalp Area Mask',
        wardrobe_only: 'Wardrobe & Apparel Mask',
        face_hair: 'Face & Hair Combined Mask (Head Region)',
        full_subject: 'Full Subject Mask (Everything except Background)',
        background_only: 'Background Only Mask (Lock Entire Subject)',
        eyes_brows: 'Eyes & Brows Surgical Mask (Upper Face)',
        lips_jaw: 'Lips & Jawline Refine Mask (Lower Face)',
        skin_only: 'Skin Texture & Tone Polish Mask (Lock Structure)'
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
      const selRatio = activeRatio || 'match';
      if (selRatio && selRatio !== 'match') {
        lines.push(`• Aspect Ratio Override: Reframe output to ${selRatio} aspect ratio while preserving subject proportions.`);
      }
      lines.push('• Pixel Bleed & Perimeter Feathering: Feather inpaint mask by 4–8px; do not introduce harsh cutouts or halo edges.');
      lines.push("• Optical Match Requirement: Match the source image's exact lens focal length, aperture depth-of-field, film grain density, and color grading.");
      lines.push('');

      lines.push('AVOID / NEGATIVE GUIDANCE:');
      const negs = [
        'ai artifacts', 'plastic skin', 'waxy complexion', 'over-smoothed airbrushed face', 'cgi doll look',
        'unnatural anatomy', 'extra fingers', 'deformed hands', 'floating limbs', 'harsh cutout edges',
        'inpaint mask seam lines', 'halo artifacts around edited area'
      ];
      if (lockState.identity && !hasFaceEdits) negs.push('different person', 'face replacement', 'identity drift', 'altered bone structure', 'face morphing', 'changed facial features');
      if (lockState.skinTone && !edits.some(e => e.key === 'skinFinish')) negs.push('altered skin tone', 'changed complexion', 'airbrushed waxy skin', 'plastic poreless smoothing');
      if (lockState.hair && !hasHairEdits) negs.push('altered hairstyle', 'different hair color', 'shortened hair', 'lengthened hair', 'unwanted haircut change');
      if (lockState.wardrobe && !hasWardrobeEdits) negs.push('different clothes', 'wardrobe replacement', 'changed outfit', 'different fabric colors');
      if (lockState.body) negs.push('altered body proportions', 'body slimming', 'reshaped physique', 'distorted anatomy');
      if (lockState.background) negs.push('changed background', 'different setting', 'new venue', 'altered background objects', 'replaced environment');
      if (lockState.pose) negs.push('altered pose', 'different head angle', 'changed stance', 'shifted body position');
      if (lockState.lighting) negs.push('altered lighting', 'harsh studio flash when reference is natural', 'changed color temperature', 'inconsistent shadows');
      if (lockState.accessories && !edits.some(e => e.key === 'accessories')) negs.push('missing jewelry', 'added unwanted accessories', 'altered earrings or necklace');
      if (lockState.expression && !edits.some(e => ['lips', 'eyeShape', 'eyebrows'].includes(e.key))) negs.push('altered facial expression', 'changed eye gaze', 'unrequested smile or frown');

      if (hasHairEdits) {
        negs.push('wig-like hairline', 'painted-on scalp part', 'plastic mannequin hair', 'uniform CGI hair sheen', 'fused solid hair helmet');
        const hasMoistureRelevantNeg = edits.some(e => ['haircut', 'hairLength', 'hairTexture', 'hairFinish'].includes(e.key));
        const isExplicitWetNeg = /\bwet\b|\bdamp\b|hydro|ocean-soaked|drenched/i.test(`${values.haircut?.label || ''} ${values.hairFinish?.label || ''} ${values.hairCutAction?.label || ''}`);
        if (hasMoistureRelevantNeg) {
          if (moisture === 'wet') negs.push('dry hair', 'fluffy blown-out hair', 'frizzy dry strands', 'merely lightly misted dry-looking hair');
          else if (moisture === 'damp') negs.push('bone-dry fluffy hair', 'soaked dripping hair');
          else if (moisture === 'dry' && !isExplicitWetNeg) negs.push('wet hair', 'damp hair', 'soaked hair clumping', 'greasy oily hair sheen');
        }
        const veilTierNeg = parseVeilTier(values.hairFaceCoverage?.label || '');
        if (veilTierNeg && veilTierNeg !== '0') {
          const vRule = getVeilRule(veilTierNeg, detectHairArchitecture(values.haircut));
          if (vRule?.neg) negs.push(vRule.neg);
        }
      }
      if (window.AfterglowRealism?.getAntiAiNegatives) {
        negs.push(...window.AfterglowRealism.getAntiAiNegatives({ moisture }));
      }
      const extraNeg = ctx.getExtraNegative();
      if (extraNeg && extraNeg.trim()) negs.push(extraNeg.trim());
      const deduped = dedupeNegatives(negs);
      lines.push(Array.isArray(deduped) ? deduped.join(', ') : deduped);

      const summaryTags = [
        { pill: '🔬 Image Doctor', cls: 'pill-primary' },
        { pill: `${activeLocks.length} Locked Features`, cls: '' },
        edits.length === 0
          ? { pill: '100% Preservation Mode', cls: '' }
          : { pill: `⚡ ${edits.length} Surgical ${edits.length === 1 ? 'Edit' : 'Edits'}`, cls: 'pill-highlight' }
      ];
      edits.slice(0, 3).forEach(e => {
        summaryTags.push({ label: e.label, value: e.val.label || e.val.text?.slice(0, 20) || '' });
      });
      if (edits.length > 3) summaryTags.push({ pill: `+${edits.length - 3} more`, cls: '' });

      const fieldStatus = {};
      const mark = (id, status, reason, source) => { if (ctx.fields?.[id]) fieldStatus[id] = { status, reason, source }; };
      if (ctx.getWardrobeMode?.() === 'separates') {
        mark('outfit', 'ignored', 'Separates mode active', 'wardrobe');
      } else {
        ['topPiece', 'bottomPiece', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
      }
      if (ctx.getMoisture?.() === 'wet') mark('haircut', 'rewritten', 'Soaked wet hair physics applied', 'moisture');
      else if (ctx.getMoisture?.() === 'damp') mark('haircut', 'rewritten', 'Damp misted texture applied', 'moisture');
      if (window.AfterglowRefPicker?.isFieldLocked) {
        Object.keys(ctx.fields || {}).forEach(id => {
          if (window.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
        });
      }

      return { text: lines.join('\n'), summaryTags, fieldStatus };
    },

    onInit(api, ctx) {
      if (!ctx.values.aspect) ctx.values.aspect = { label: activeRatio, text: activeRatio };
      api.saveCustomDoctorPreset = (title) => api.saveCustomPreset(title);
      api.exportDoctorPresets = (optName) => {
        const res = api.exportPresets(optName);
        if (res && res.activeLook) {
          res.activeLook.locks = { ...lockState };
          res.activeLook.activeHairMoisture = ctx.getMoisture();
          res.activeLook.edits = studioConfig.serializePresetExtra(ctx).edits;
        }
        return res;
      };
      api.importDoctorPresetsFromData = (data) => api.importPresetsFromData(data);
    },

    extraApi: (ctx) => ({
      getLockState: () => lockState,
      setLock: (k, v) => { lockState[k] = !!v; refreshLockGrid(ctx); ctx.buildPrompt(); },
      getActiveEdits: () => getActiveEdits(ctx),
      renderSectionContents: (secId) => ctx.goSection(secId, false),
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts
    })
  };

  root.AfterglowEngine.createStudio(studioConfig);
})(window);
