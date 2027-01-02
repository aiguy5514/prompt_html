(function () {
  'use strict';
  const D = window.AfterglowDatasets;
  const V = window.AfterglowVeil;
  const R = window.AfterglowRealism;
  const {
    O, expandOpts, HAIR_FAMILIES, hair, hairFaceCoverageOpts, outfit,
    TOP_FAMILIES, topPieces, BOTTOM_FAMILIES, bottomPieces, midriffStylings,
    faceObfuscModeOpts, expression, lighting, framing, angle, lens, aspect, footwear
  } = D;
  const {
    parseVeilTier, detectHairArchitecture, getVeilRule, sanitizeHairForVeil,
    sanitizeMakeupForVeil, sanitizeHiddenFaceText, dedupeNegatives,
    buildObfuscClause, getObfuscNegatives, sanitizeForAiFace, neutralizeHeritageForAiFace
  } = V;

  const CATS = {
    all: '✦ All Venues', strength: '🏋️ Iron & Strength Clubs', pilates: '🧘 Pilates & Barre Studios',
    combat: '🥊 Boxing & Turf', outdoor: '🌅 Rooftop & Track', mirror: '✨ Locker & Mirror Nooks',
    warmup: '⚡ Warm-Up & Mobility', peak: '🔥 Peak Set & Lift', recovery: '💧 Cooldown & Stretch'
  };

  const gymVenueCategories = [
    O('✦ All Athletic Venues (21 options)', 'all'),
    O('🏋️ Iron & Strength Clubs (5 options)', 'strength'),
    O('🧘 Pilates & Barre Studios (5 options)', 'pilates'),
    O('🥊 Boxing & Turf Arenas (4 options)', 'combat'),
    O('🌅 Rooftop & Outdoor Tracks (4 options)', 'outdoor'),
    O('✨ Locker Rooms & Recovery Lounges (3 options)', 'mirror')
  ];

  const gymVenues = expandOpts([
    ['Raw warehouse barbell club with matte black squat racks & rubber matting', 'a gritty warehouse barbell training club with matte black power racks, calibrated iron weight plates, chalk bowls, and dark textured rubber flooring', 'strength'],
    ['Private architectural luxury strength studio with walnut paneling & brass dumbbells', 'an upscale architectural boutique gym with warm walnut slat walls, custom knurled steel dumbbells, soft cove lighting, and slate floors', 'strength'],
    ['Sunlit industrial brick loft gym with tall arched steel windows', 'an authentic brick loft strength gym flooded with angled morning sunlight through tall factory windows catching faint airborne chalk dust', 'strength'],
    ['High-contrast black-box conditioning club with overhead LED light strips', 'a moody dark-walled athletic performance club lit by dramatic overhead linear LED light strips and dark concrete floors', 'strength'],
    ['Sun-drenched white oak Reformer Pilates studio with sheer linen curtains', 'a serene sunlit Reformer Pilates studio with pale oak machines, polished micro-cement floors, floor-to-ceiling sheer drapes, and natural greenery outside', 'pilates'],
    ['Minimalist boutique barre & mat sanctuary with warm indirect arch glow', 'a refined minimalist barre and mobility studio with warm plaster walls, wooden ballet barres, rolled cork mats, and soft diffused lighting', 'pilates'],
    ['Penthouse yoga & sculpting conservatory overlooking hazy city skyline', 'an airy high-floor movement studio overlooking a softly out-of-focus city skyline in warm golden morning light', 'pilates'],
    ['Old-school championship boxing gym with scuffed canvas ring & heavy leather bags', 'an atmospheric championship boxing gym with suspended heavy leather punching bags, worn canvas ring ropes, and dramatic side-window light', 'combat'],
    ['Indoor black astro-turf sled sprint lane with kettlebell racks', 'a sleek athletic conditioning zone with black sprint turf yard lines, weighted push sleds, matte cast-iron kettlebells, and raw concrete columns', 'combat'],
    ['Cross-training rig hall with pull-up bars, plyo boxes & chalk haze', 'an authentic functional fitness hall featuring steel pull-up rigs, wooden plyometric boxes, battle ropes, and dramatic overhead bay lights', 'combat'],
    ['Rooftop open-air athletic terrace at crisp golden-hour sunrise', 'an open-air luxury hotel rooftop fitness terrace overlooking a coastal skyline at warm early-morning golden hour', 'outdoor'],
    ['Red tartan outdoor sprint track surrounded by mist & stadium bleachers', 'an outdoor 400m crimson tartan running track bathed in crisp golden dawn mist with blurred stadium seating behind', 'outdoor'],
    ['Concrete urban calisthenics park beneath palm trees in late afternoon sun', 'an outdoor architectural concrete calisthenics park bordered by sunlit palm fronds and warm afternoon shadows', 'outdoor'],
    ['Minimalist luxury athletic club stretching lounge with dark travertine stone', 'a quiet post-workout recovery lounge clad in warm travertine stone, plush dark towels, and subtle frosted glass', 'mirror'],
    ['Boutique marble locker bench alcove (clean wall backdrop, zero cluttered crowds)', 'a calm private marble athletic club dressing bench nook with warm wood lockers, crisp towels, and directional sconce glow', 'mirror'],
    ['Sleek subterranean concrete Olympic lifting platform bay', 'a minimalist underground strength sanctuary with inlaid maple lifting platforms, matte black racks, and warm spot lighting', 'strength'],
    ['Sun-bleached Mediterranean courtyard yoga & mobility terrace', 'a quiet warm stone villa courtyard framed by olive branches and rolled cork mats in crisp morning rays', 'pilates'],
    ['Architectural glass-walled indoor heated sculpt studio', 'a serene sunlit movement loft with misty glass panes, warm oak floors, and subtle architectural cove lighting', 'pilates'],
    ['Moody Muay Thai & heavy-bag timber dojo with chalk dust', 'an atmospheric combat studio lined with matte canvas bags, dark cedar wall slats, and sharp shafted side light', 'combat'],
    ['Coastal cliffside morning stair-run & stretching deck', 'an open-air travertine stair walkway overlooking sparkling dawn ocean mist with calm breezes', 'outdoor'],
    ['Nordic cedar sauna recovery alcove & cold-plunge stone lounge', 'a warm minimalist cedar recovery suite glowing softly beside brushed slate walls and plush linen towels', 'mirror']
  ]);

  const gymAtmospheres = expandOpts([
    ['🔥 Focused athletic grit & quiet determination', 'intense single-minded athletic concentration with unscripted raw physical energy', 'peak'],
    ['☀️ Fresh sunlit morning workout momentum', 'energized early-morning training rhythm soaked in crisp directional sunlight', 'warmup'],
    ['💧 Quiet post-session exhaustion & recovery glow', 'deeply grounded post-workout recovery stillness with visible breath and flushed warmth', 'recovery'],
    ['🎬 Editorial sportswear campaign poise', 'authentic high-fashion sportswear lookbook presence captured candidly between sets', 'peak'],
    ['🧘 Zen mindful breath & sculptural alignment', 'serene unhurried core-focused calm bathed in soft diffused architectural daylight', 'warmup'],
    ['⚡ Raw high-tempo conditioning intensity', 'kinetic sweat-driven burst of athletic power framed in dramatic directional light', 'peak'],
    ['🌧️ Moody rain-lit late-night empty gym focus', 'quiet solitary late-hour training calm echoing softly beneath overhead strip lights', 'peak'],
    ['🌿 Outdoor dawn mist & crisp endurance calm', 'cool fresh morning air and steady rhythmic stamina framed in natural horizon light', 'warmup'],
    ['🤝 Encouraging coach-led partnership energy', 'warm grounded athletic camaraderie with crisp form focus and natural confidence', 'recovery']
  ]);

  const gymArchitectures = expandOpts([
    ['Raw poured concrete, dark matte steel & rubber grain', 'raw concrete columns, brushed black steel beams, and textured black vulcanized rubber floor mats', 'industrial'],
    ['Warm pale oak, travertine plaster & diffused glass', 'smooth warm oak surfaces, matte lime plaster walls, and soft translucent glass panels', 'luxury'],
    ['Weathered industrial red brick & tall factory panes', 'aged painted brick masonry, black iron window mullions, and worn hardwood planks', 'industrial'],
    ['Dark moody basalt & architectural linear lighting', 'matte charcoal acoustic panels and crisp directional overhead lighting strips', 'moody'],
    ['Inlaid maple lifting platform & brushed brass racks', 'sleek warm timber platform flooring paired with dark matte iron and understated brass details', 'luxury'],
    ['Brushed stainless steel, ribbed glass & stone tile', 'sleek architectural recovery-club finishes with crisp frosted glass dividers and honed limestone', 'luxury'],
    ['Scuffed canvas mat, dark cedar slats & hemp rope', 'tactile combat-dojo timber slats, matte canvas surfaces, and raw woven athletic ropes', 'moody'],
    ['Sun-bleached terracotta stone & linen shade sails', 'airy Mediterranean outdoor training masonry softened by woven neutral overhead sails', 'luxury']
  ]);

  const gymPhases = expandOpts([
    ['⚡ Mid-Set · Dynamic peak-exertion motion', 'captured mid-rep at peak muscular tension and genuine physical exertion', 'peak'],
    ['💧 Between Sets · Catching breath & wiping brow', 'resting briefly between heavy working sets, catching her breath naturally with authentic sweat sheen', 'peak'],
    ['🧘 Warm-Up · Mobility stretch & band activation', 'calm controlled pre-session stretching and focused muscular activation', 'warmup'],
    ['🌬️ Cooldown · Post-workout hydration & towel drape', 'relaxed post-training cooldown moment seated or leaning calmly with towel and water bottle', 'recovery']
  ]);

  const gymMovements = expandOpts([
    ['Standing rest beside barbell rack adjusting wrist wraps', 'standing calmly beside a loaded steel barbell rack, tightening athletic wrist wraps with steady focus', 'peak'],
    ['Controlled Bulgarian split squat / dumbbell lunge mid-rep', 'lowering smoothly into a deep controlled dumbbell lunge showing authentic quad and glute tension and balanced posture', 'peak'],
    ['Seated on flat bench catching breath, forearms resting on knees', 'seated forward on a matte black leather gym bench between sets, forearms resting lightly on her thighs, natural chest rise', 'recovery'],
    ['Seated hip-hinge stretch or hamstring fold on cork yoga mat', 'seated in a poised lengthened stretch on a textured mat with upright spine and calm breathing', 'warmup'],
    ['Reformer carriage plank hold with controlled core alignment', 'holding an elongated controlled Reformer Pilates carriage extension with engaged core and clean shoulder lines', 'warmup'],
    ['Throwing crisp jab-cross combo into heavy leather punching bag', 'pivoting cleanly into a sharp punch on a swinging leather heavy bag, wraps secure, hair flying naturally with motion', 'peak'],
    ['Pushing weighted conditioning sled down dark turf lane', 'leaning diagonally into heavy sled handles, driving powerfully forward down the turf sprint lane', 'peak'],
    ['Overhead triceps or shoulder stretch with towel draped around neck', 'standing relaxed post-workout, reaching smoothly into an upper-body stretch with a small cotton gym towel draped over one shoulder', 'recovery'],
    ['Leaning casually against concrete pillar sipping from matte flask', 'leaning effortlessly against a cool concrete gym pillar with one hand resting on a matte metal water bottle', 'recovery'],
    ['Standing side-angle kettlebell swing finish / lock-out', 'at the crisp top lockout of a heavy kettlebell swing with grounded bare feet or flat training shoes', 'peak'],
    ['Hip-thrust / glute bridge setup leaning shoulder blades on padded bench', 'paused focused before a loaded barbell bridge beside a matte bench, hands checking bar balance', 'peak'],
    ['Overhead barbell rack pause tightening ponytail or brushing sweat', 'standing calmly beneath steel rack uprights between sets brushing damp temple strands upward', 'recovery'],
    ['Side-plank oblique sculpt hold on sunlit cork mat', 'holding a crisp elongated side plank on a minimalist mat with calm focused breath', 'warmup'],
    ['Walking lunges down sunlit turf lane with light dumbbells', 'mid-stride controlled walking lunge capturing dynamic leg line and authentic balance', 'peak'],
    ['Seated cross-legged cooldown breathing with forearms resting on knees', 'quiet post-session calm seated on mat with softened shoulders and flushed glowing skin', 'recovery'],
    ['🥊 Model as Coach · Female model (trainer) holding leather boxing focus mitts for male client', 'coach/trainer role: the adult female model stands grounded in athletic stance wearing securely strapped leather boxing focus mitts at chest/shoulder height, smiling with calm focus as her male client throws a crisp punch into the mitts', 'peak'],
    ['🏋️ Model as Coach · Female model (trainer) attentively spotting male client\'s bench press', 'coach/trainer role: the adult female model stands calmly behind the flat bench in athletic stance spotting the male client\'s barbell bench press with attentive poised hands ready beneath the bar and natural encouraging focus', 'peak'],
    ['⏱️ Model as Coach · Female model (trainer) timing male client\'s sled sprint with stopwatch', 'coach/trainer role: the adult female model stands beside the dark turf sprint lane holding a matte stopwatch near waist height while gesturing an encouraging form cue with a bright candid smile as her male client drives the weighted sled forward', 'peak'],
    ['🧘 Model as Coach · Female model (trainer) guiding posture alignment for male client', 'coach/trainer role: the adult female model stands beside the training mat/reformer offering a calm hands-off verbal posture cue to her male client with warm approachable presence and natural athletic beauty', 'warmup']
  ]);

  const gymEquipments = expandOpts([
    ['Calibrated matte steel barbell & knurled plates', 'matte steel Olympic barbell loaded with calibrated black bumper plates', 'strength'],
    ['Knurled chrome & rubber hex dumbbells', 'pair of knurled steel dumbbells resting ready beside her', 'strength'],
    ['Heavy stitched black leather punching bag & hand wraps', 'suspended vintage black leather heavy bag and neatly wrapped cotton boxing hand wraps', 'combat'],
    ['Light-oak Pilates Reformer carriage & resistance straps', 'minimalist light-oak Pilates Reformer carriage with soft cream resistance loops', 'pilates'],
    ['Cast-iron competition kettlebells & chalk bowl', 'matte black cast-iron kettlebells and a dusty white gymnastic chalk stand', 'strength'],
    ['Minimalist equipment — pure bodyweight, cork mat & water bottle', 'clean unobstructed floor space with a dark cork mat and brushed aluminum water flask', 'pilates'],
    ['Fabric resistance glute band & smooth wooden yoga blocks', 'neutral linen-toned booty band and natural cork mobility blocks resting nearby', 'pilates'],
    ['Weighted battle ropes & wooden plyometric jump box', 'heavy braided black conditioning ropes coiled beside a scuffed birch plyo box', 'combat']
  ]);

  const gymHairRestraints = expandOpts([
    ['✦ Natural Open Hair (Pure chosen haircut)', 'hair worn loose and open exactly matching the selected haircut silhouette as movement and sweat add organic strands', 'open'],
    ['🎀 High Athletic Ponytail / Slicked Crown', 'hair pulled smoothly back into a functional athletic ponytail keeping stray lengths lifted off the neck while matching selected texture', 'up'],
    ['📎 Sweatband / Minimalist Matte Hair Clip', 'a thin matte fabric athletic headband keeping front wisps cleanly off her forehead while preserving her chosen haircut shape', 'accessory'],
    ['🧶 Messy Post-Set Claw-Clip / Low Twist', 'hair swept casually up in a quick functional workout twist with loose damp tendrils escaping at the temples and nape', 'up'],
    ['🤍 Low Slicked Dancer Bun with Soft Wisps', 'sleek low sculpted bun at the nape accented by delicate damp baby hairs framing cheekbones', 'up'],
    ['🖤 Thin Matte Elastic Scrunchie Half-Up', 'top crown pulled lightly back with minimalist matte scrunchie leaving natural lengths free down shoulders', 'accessory'],
    ['Braided Single Athletic Back Braid', 'clean practical single braid draped down spine keeping hair secure mid-rep with fine temple wisps', 'up'],
    ['Twin Boxer Dutch Braids', 'tight functional twin braids parting cleanly down the center ideal for combat conditioning and sled sprints', 'up'],
    ['Low Messy Post-Cardio Ponytail with Escaping Ends', 'relaxed slightly undone low ponytail softened by damp sweaty wisps framing jawline and nape', 'up']
  ]);

  const gymSweatStates = expandOpts([
    ['✨ Light Warm-Up Flush · Natural rosy skin glow', 'fresh subtle warm-up skin warmth with light healthy satin sheen across collarbones and cheekbones', 'light'],
    ['💧 Active Working Sweat · Glistening beads & flushed cheeks', 'authentic glistening perspiration beads along collarbones, shoulders, temples, and mid-back with real skin micro-pores', 'active'],
    ['🔥 Intense Peak Drench · Depleted glistening post-cardio sheen', 'heavy post-cardio moisture sheen across skin and hairline, fine damp baby hairs clinging naturally to temples and neck', 'heavy'],
    ['🌿 Post-Shower Fresh Recovery Dew · Clean matte glow', 'cooled freshly rinsed healthy skin with calm natural warmth and zero harsh shine', 'light'],
    ['☁️ Chalk-Dusted Forearms & Dry Gripped Palms', 'fine white lifting-chalk dusting along knuckles and forearms paired with light healthy warmth', 'active'],
    ['💧 Damp Nape & Temple Baby-Hair Cling', 'subtle beads pooling at clavicle hollow while damp fine hairs cling realistically to neck and temples', 'active'],
    ['♨️ Sauna Recovery Radiance & Warm Steam Beads', 'deep flushed warmth and glossy even perspiration beads catching warm amber timber light', 'heavy']
  ]);

  const gymOutfits = outfit.filter(o => o.cat === 'gym');
  const gymFootwearOpts = [
    ...footwear.filter(f => /sneaker|trainer|running|barefoot|sock/i.test(f.label)),
    O('🦶 Barefoot / Grippy Pilates Socks', 'barefoot or wearing minimalist matte grippy Pilates studio socks on the mat'),
    O('👟 Flat Canvas / Metcon Training Sneakers', 'flat-soled neutral cross-training sneakers laced cleanly for heavy lifts'),
    O('🏃 Lightweight Neutral Running Shoes', 'minimalist neutral athletic running shoes with breathable mesh uppers'),
    O('🧦 Crew Athletic Training Socks (No Shoes)', 'clean ribbed athletic crew socks for stretching, mobility, or mat work')
  ].filter((opt, idx, arr) => arr.findIndex(x => x.label.toLowerCase() === opt.label.toLowerCase()) === idx);

  const gymOutputFormats = [
    O('Single editorial athletic shot', 'single'),
    O('2×2 Editorial Workout Series Collage', 'collage')
  ];

  let gymRoleMode = 'solo'; // 'solo' | 'coach'
  function syncGymMovementWithRole(ctx) {
    const opts = ctx.fields.gymMovement?.opts || [];
    if (!opts.length) return;
    const isCoachOpt = Boolean(ctx.values.gymMovement?.label?.includes('Model as Coach'));
    if (gymRoleMode === 'coach' && !isCoachOpt) {
      const m = opts.find(o => o.label.includes('Model as Coach'));
      if (m) ctx.values.gymMovement = m;
    } else if (gymRoleMode !== 'coach' && isCoachOpt) {
      const m = opts.find(o => !o.label.includes('Model as Coach'));
      if (m) ctx.values.gymMovement = m;
    }
  }

  const col = {
    gridLayout: '2x2', packKey: 'gym_reformer_pilates', hideBust: false,
    lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false,
    overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames'
  };

  const fields = {
    gymVenueCategory: { label: 'Venue Category', kind: 'cat', target: 'gymVenue', opts: gymVenueCategories, rerenderOnChange: true },
    gymVenue: { label: 'Training Venue', opts: gymVenues, hasCats: true, categoryField: 'gymVenueCategory' },
    gymAtmosphere: { label: 'Training Atmosphere', opts: gymAtmospheres, hasCats: true },
    gymArchitecture: { label: 'Surface & Materiality', opts: gymArchitectures },

    gymPhase: { label: () => (gymRoleMode === 'coach' ? 'Coaching Session Phase' : 'Workout Phase'), opts: gymPhases, hasCats: true },
    gymMovement: {
      label: () => (gymRoleMode === 'coach' ? 'Coaching / Spotting Action' : 'Exercise / Posture'),
      opts: gymMovements,
      hasCats: true,
      filterOpts: (opts) => gymRoleMode === 'coach'
        ? opts.filter(o => /Model as Coach/i.test(o.label))
        : opts.filter(o => !/Model as Coach/i.test(o.label))
    },
    gymEquipment: { label: () => (gymRoleMode === 'coach' ? 'Coaching Gear & Equipment' : 'Props & Equipment'), opts: gymEquipments },
    gymExpression: { label: () => (gymRoleMode === 'coach' ? 'Coach Focus & Expression' : 'Focus & Expression'), opts: expression, hasCats: true },

    gymHairCategory: { label: 'Haircut Family', kind: 'cat', target: 'gymHair', opts: HAIR_FAMILIES, rerenderOnChange: true },
    gymHair: { label: 'Hairstyle & Cut', opts: hair, hasCats: true, categoryField: 'gymHairCategory' },
    gymHairRestraint: { label: 'Workout Hair Restraint', opts: gymHairRestraints },
    gymHairFaceCoverage: { label: 'Hair Face Coverage / Veil', opts: hairFaceCoverageOpts },
    gymSweatState: { label: 'Perspiration & Skin Sheen', opts: gymSweatStates },
    gymFaceObfuscMode: { label: 'Privacy & Face Obfuscation', opts: faceObfuscModeOpts, fineTune: true },

    gymOutfit: { label: 'Activewear Set', opts: gymOutfits },
    topCategory: { label: 'Top Category', kind: 'cat', target: 'topPiece', opts: TOP_FAMILIES, rerenderOnChange: true },
    topPiece: { label: 'Sports Bra / Crop Top', opts: topPieces, hasCats: true, categoryField: 'topCategory' },
    bottomCategory: { label: 'Bottom Category', kind: 'cat', target: 'bottomPiece', opts: BOTTOM_FAMILIES, rerenderOnChange: true },
    bottomPiece: { label: 'Leggings / Shorts', opts: bottomPieces, hasCats: true, categoryField: 'bottomCategory' },
    midriffStyling: { label: 'Midriff & Waistline Cut', opts: midriffStylings },
    gymFootwear: { label: 'Footwear / Grippy Socks', opts: gymFootwearOpts },

    gymLighting: { label: 'Lighting Direction', opts: lighting, hasCats: true },
    gymFraming: { label: 'Shot Framing', opts: framing, hasCats: true, def: Math.max(0, framing.findIndex(f => /full-body/i.test(f.label))) },
    gymAngle: { label: 'Camera Angle', opts: angle, fineTune: true },
    gymLens: { label: 'Optical Lens', opts: lens, fineTune: true },
    aspect: { label: 'Aspect Ratio', opts: aspect, fineTune: true },
    numImages: { label: 'Output Layout', opts: gymOutputFormats, hidden: true }
  };

  const sections = [
    { id: 'gymVenueSec', label: 'Venue & Space', icon: '🏋️', title: 'Gym Venue & Space', desc: 'Choose barbell clubs, sunlit Pilates rooms, boxing rings, or rooftop sprint tracks.', fields: ['gymVenueCategory', 'gymVenue', 'gymAtmosphere', 'gymArchitecture'] },
    { id: 'gymWorkoutSec', label: 'Action & Gear', icon: '⚡', title: 'Workout Action & Equipment', desc: 'Set exercise phase, athletic form, equipment details, and candid intensity.', fields: ['gymPhase', 'gymMovement', 'gymEquipment', 'gymExpression'] },
    { id: 'gymPhysiqueSec', label: 'Hair, Sweat & Privacy', icon: '💧', title: 'Hair, Sweat & Privacy', desc: 'Configure haircut locks, workout sweat realism, moisture physics, and privacy modes.', fields: ['gymHairCategory', 'gymHair', 'gymHairRestraint', 'gymHairFaceCoverage', 'gymSweatState', 'gymFaceObfuscMode'], fineTuneFields: ['gymFaceObfuscMode'] },
    { id: 'gymWardrobeSec', label: 'Activewear', icon: '👟', title: 'Activewear & Footwear', desc: 'Pick matching sculpted activewear sets or build athletic two-piece separates.', fields: ['gymOutfit', 'topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling', 'gymFootwear'] },
    { id: 'gymCameraSec', label: 'Optics & Light', icon: '📷', title: 'Lighting & Optics', desc: 'Dial directional natural light, lens compression, camera angle, and aspect ratio.', fields: ['gymLighting', 'gymFraming', 'gymAngle', 'gymLens', 'aspect'], fineTuneFields: ['gymAngle', 'gymLens', 'aspect'] },
    { id: 'finish', label: 'Finish & Collage', icon: '✦', title: 'Finish & Safeguards', desc: 'Switch between Single shot and 2×2 Workout Series collage, and verify realism rules.', fields: [] }
  ];

  const starterPresets = [
    { id: 'gym_pilates_sunlight', title: 'Morning Reformer Pilates', badge: 'Pilates', desc: 'White oak studio, cream ribbed set & soft linen daylight', ratio: '3:4', hairMoisture: 'dry', set: { gymVenue: 'Reformer Pilates', gymMovement: 'Reformer carriage', gymEquipment: 'Pilates Reformer', gymLighting: 'Soft natural window light' } },
    { id: 'gym_barbell_grit', title: 'Raw Barbell Warehouse', badge: 'Strength', desc: 'Chalk haze, matte black rack, wrist wraps & side sunbeam', ratio: '3:4', hairMoisture: 'damp', set: { gymVenue: 'Raw warehouse', gymMovement: 'wrist wraps', gymEquipment: 'Calibrated matte steel barbell', gymSweatState: 'Active Working Sweat' } },
    { id: 'gym_boxing_ring', title: 'Championship Heavy Bag', badge: 'Combat', desc: 'Wrapped fists, flying ponytail & moody ring side-light', ratio: '4:5', hairMoisture: 'wet', set: { gymVenue: 'boxing gym', gymMovement: 'punching bag', gymEquipment: 'punching bag', gymSweatState: 'Intense Peak' } },
    { id: 'gym_turf_sled', title: 'Astro-Turf Sled Sprint', badge: 'Conditioning', desc: 'Explosive drive down sprint lane under overhead club lights', ratio: '3:4', hairMoisture: 'damp', set: { gymVenue: 'astro-turf', gymMovement: 'conditioning sled', gymSweatState: 'Active Working Sweat' } },
    { id: 'gym_rooftop_dawn', title: 'Golden Rooftop Stretch', badge: 'Outdoor', desc: 'Early-morning city skyline cooldown with crisp dawn glow', ratio: '4:5', hairMoisture: 'dry', set: { gymVenue: 'Rooftop open-air', gymMovement: 'towel draped', gymLighting: 'Golden-hour side light' } },
    { id: 'gym_bench_recovery', title: 'Between-Set Bench Rest', badge: 'Candid', desc: 'Authentic breathing pause seated on leather bench in brick loft', ratio: '3:4', hairMoisture: 'damp', set: { gymVenue: 'brick loft', gymMovement: 'Seated on flat bench', gymSweatState: 'Active Working Sweat' } },
    { id: 'gym_sprint_track', title: 'Dawn Crimson Sprint Track', badge: 'Track', desc: 'Outdoor 400m tartan lane bathed in cool misty sunrise', ratio: '3:4', hairMoisture: 'damp', set: { gymVenue: 'tartan outdoor', gymMovement: 'towel draped', gymLighting: 'Overcast' } },
    { id: 'gym_travertine_lounge', title: 'Travertine Cooldown Nook', badge: 'Recovery', desc: 'Calm post-training hydration against warm stone walls', ratio: '3:4', hairMoisture: 'dry', set: { gymVenue: 'travertine', gymMovement: 'concrete pillar', gymSweatState: 'Light Warm-Up' } }
  ];

  function buildPrompt(ctx) {
    const { values, checkState, el, getWardrobeMode, getMoisture, getCustomDirection, getExtraNegative } = ctx;
    const hairMoisture = getMoisture();
    const wardrobeMode = getWardrobeMode();
    const numMode = values.numImages?.text || 'single';
    const rp = window.AfterglowRefPicker;
    const veilRaw = values.gymHairFaceCoverage?.label || '';
    const veilTier = parseVeilTier(veilRaw);
    const obfuscObj = values.gymFaceObfuscMode || faceObfuscModeOpts[0];
    const obfuscMode = obfuscObj.text || 'none';
    const isHidden = ['65_70', '80_85', '95_100'].includes(veilTier) || (obfuscMode !== 'none' && obfuscMode !== 'hair_veil');
    const refDir = rp ? rp.getPromptDirectives({ studio: 'gym', veilTier, obfuscMode, hideEyes: isHidden }) : null;
    const isAiFace = !!(refDir && refDir.isAiFace);
    const cleanAi = (s) => isAiFace ? sanitizeForAiFace(neutralizeHeritageForAiFace(s || '')) : (s || '');
    const hideWrap = (s) => isHidden ? sanitizeHiddenFaceText(s, true, veilTier, obfuscMode) : s;

    const ov = (numMode === 'collage' && window.AfterglowCollages?.getOverlapOverrides)
      ? window.AfterglowCollages.getOverlapOverrides({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey)
      : {};

    const hairLabel = ov.hairLabel || (rp?.isFeatureInherited('haircut') ? '📷 From Ref Photo' : (values.gymHair?.label || ''));
    let hairText = ov.hairDesc
      ? `${ov.hairLabel} (${ov.hairDesc})`
      : (rp?.isFeatureInherited('haircut')
        ? (isAiFace ? rp.getInheritedFieldText('haircut') : 'Strictly replicate and sculpt the exact haircut, silhouette, length, and parting from the reference image.')
        : (values.gymHair?.text || 'sleek athletic hair'));
    hairText = hideWrap(sanitizeHairForVeil(hairText, veilTier));

    let outfitText = '';
    if (ov.outfitDesc) {
      outfitText = ov.outfitDesc;
    } else if (rp?.isFeatureInherited('wardrobe')) {
      outfitText = rp.getInheritedFieldText('wardrobe');
    } else if (wardrobeMode === 'separates') {
      const topT = values.topPiece?.text || 'sculpted racerback sports bra';
      const botT = values.bottomPiece?.text || 'high-waisted seamless athletic leggings';
      const midT = values.midriffStyling?.text || 'toned athletic midriff reveal';
      outfitText = `athletic two-piece workout separates: ${topT} paired with ${botT} (${midT})`;
    } else {
      outfitText = values.gymOutfit?.text || 'sculpted matte ribbed athletic matching set';
    }

    const restraintT = values.gymHairRestraint?.text || 'functional workout hair styling';
    const sweatT = hideWrap(sanitizeMakeupForVeil(cleanAi(values.gymSweatState?.text || 'authentic post-exertion skin warmth with natural pores'), veilTier));
    const venueT = values.gymVenue?.text || 'authentic boutique athletic gym';
    const atmosT = values.gymAtmosphere?.text || 'focused athletic grit';
    const archT = values.gymArchitecture?.text || 'concrete, matte steel, and textured floor surfaces';
    const isCoachRole = gymRoleMode === 'coach';
    let phaseT = values.gymPhase?.text || 'mid-workout focus';
    if (isCoachRole) {
      phaseT = phaseT
        .replace(/catching her breath naturally with authentic sweat sheen/gi, 'coaching calmly as her male client catches his breath between sets')
        .replace(/captured mid-rep at peak muscular tension and genuine physical exertion/gi, 'captured mid-rep as her male client works at peak muscular tension under her active coaching')
        .replace(/calm controlled pre-session stretching and focused muscular activation/gi, 'guiding her male client through calm controlled pre-session stretching and activation')
        .replace(/relaxed post-training cooldown moment seated or leaning calmly with towel and water bottle/gi, 'relaxed post-training cooldown debrief beside her male client with towel and water bottle');
    }
    const moveT = hideWrap(rp?.isFeatureInherited('pose') ? rp.getInheritedFieldText('pose') : (values.gymMovement?.text || 'poised athletic stance'));
    const equipT = values.gymEquipment?.text || 'matte black training gear';
    const exprT = isHidden
      ? 'face concealed per selected veil/privacy setting'
      : (isAiFace
        ? 'composed focused athletic concentration with natural neutral lips'
        : cleanAi(rp?.resolveEffectiveExpression ? rp.resolveEffectiveExpression(values.gymExpression?.text || '') : (values.gymExpression?.text || 'focused calm expression')));

    const hairArch = detectHairArchitecture(values.gymHair, hairText);
    const veilRule = getVeilRule(veilTier, hairArch);
    const obfClause = buildObfuscClause(obfuscMode, hairArch, { hasPartner: isCoachRole });

    const lines = [];
    if (numMode === 'collage') {
      lines.push(isAiFace ? `${refDir.headerPrefix} · GYM & ATHLETIC FITNESS STUDIO — 2×2 EDITORIAL WORKOUT SERIES COLLAGE` : '2×2 EDITORIAL WORKOUT SERIES COLLAGE · GYM & ATHLETIC FITNESS STUDIO');
    } else {
      lines.push(isAiFace ? `${refDir.headerPrefix} · GYM & ATHLETIC FITNESS STUDIO` : 'EDITORIAL ATHLETIC FITNESS PHOTOGRAPHY · GYM & ATHLETIC FITNESS STUDIO');
    }
    if (refDir?.frontLoadedSubject) lines.push('', refDir.frontLoadedSubject);
    if (refDir?.primaryBullets?.length) {
      lines.push('');
      refDir.primaryBullets.forEach(b => lines.push(b));
    }

    lines.push('', 'ATHLETIC SUBJECT, HAIR & SWEAT PHYSICS:');
    lines.push(`• Hairstyle & Restraint: ${hairText}; ${restraintT}.`);
    if (hairMoisture === 'wet') lines.push('• Mandatory Soaked Wet Hair Physics: Heavy perspiration-drenched and water-misted hair strands clumped naturally at temples, jawline, and nape with glossy specular droplets.');
    else if (hairMoisture === 'damp') lines.push('• Damp Sweat-Kissed Hair Physics: Fine damp baby hairs at the hairline and softened slightly humid lengths from active training.');
    else lines.push('• Dry Hair Physics: Clean airy natural strands with dynamic athletic flyaways.');
    if (veilRule?.primary) lines.push(veilRule.primary);
    if (veilRule?.strict) lines.push(`• Veil & Hair Coverage Lock: ${veilRule.strict}`);
    if (obfClause) lines.push(`• Privacy & Obfuscation Direction: ${obfClause}`);
    lines.push(`• Sweat & Skin Realism: ${sweatT}; unretouched pores, natural shoulder muscle tone, zero airbrushed sheen.`);
    lines.push(`• Activewear & Footwear: ${outfitText}; ${values.gymFootwear?.text || 'flat athletic training shoes'}${ov.glassesDesc ? '; Eyewear: ' + ov.glassesDesc : ''}.`);

    const isTwoP = isCoachRole || (numMode === 'collage' && window.AfterglowCollages?.isTwoPersonPack?.('gym', col.packKey));
    lines.push('', 'WORKOUT ACTION, SPACE & OPTICS:');
    if (isCoachRole) {
      lines.push(
        '• Dual-Role Scene — Model as Coach / Personal Trainer (Dedicated Blueprint): Our adult female model leads the session candidly coaching, spotting, cueing form, or holding focus mitts for an adult male client; keep her face, natural sweat glow, hair, and authentic encouraging expression clearly featured as the star of the frame.',
        '• Male Client Subject: Adult male client actively executing the exercise or pad work under her guidance, naturally scaled beside her with clear anatomical separation.'
      );
      const rn = (ctx.getRoleNote?.() || '').trim();
      if (rn) lines.push(`• Male Client Note: ${rn}`);
    } else {
      const rn = (ctx.getRoleNote?.() || '').trim();
      if (rn) lines.push(`• Session Note: ${rn}`);
    }
    lines.push(`• Venue & Architecture: ${venueT}; ${archT}; ${atmosT}.`);
    lines.push(`• Action & Equipment: ${phaseT} — ${moveT}; featuring ${equipT}; ${exprT}.`);
    lines.push(`• Realism & Scale Lock: ${R.getBodyProportionBullet({ isAiFace, isTwoPerson: isTwoP, scaleContext: 'gym' })}`);
    if (isCoachRole && R.getBimanualToolSpec) {
      const gTool = /mitts|boxing/i.test(moveT) ? 'focus_mitts' : (/stopwatch|timing/i.test(moveT) ? 'stopwatch' : '');
      if (gTool) lines.push(`• Active Gear Hand Spec: ${R.getBimanualToolSpec(gTool, { pronoun: 'her' })}`);
    }
    lines.push(`• Lighting & Camera: ${values.gymLighting?.text || 'directional natural daylight'}, ${values.gymFraming?.text || 'three-quarter athletic portrait'}, ${values.gymAngle?.text || 'eye-level camera'}, ${values.gymLens?.text || '50mm f/2.0 sharp prime'}, ${values.aspect?.text || '3:4 portrait'}.`);

    if (numMode === 'collage' && window.AfterglowCollages) {
      const panels = window.AfterglowCollages.getResolvedPanels('gym', col.packKey, col.gridLayout) || [];
      lines.push('', `2×2 WORKOUT SERIES COLLAGE (${col.gridLayout.toUpperCase()}):`);
      panels.forEach(pl => lines.push('• ' + cleanAi(pl)));
      const ovC = window.AfterglowCollages.getOverlapLookClause?.({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey);
      if (ovC) lines.push(ovC);
      if (window.AfterglowCollages.getContinuityLockClause) lines.push(window.AfterglowCollages.getContinuityLockClause(col.lockHair, col.lockOutfit));
      const bustC = window.AfterglowCollages.getBustFramingClause?.(col.hideBust);
      if (bustC) lines.push(bustC);
    }

    if (getCustomDirection().trim()) lines.push('', `Additional Creative Direction: ${getCustomDirection().trim()}`);
    if (isAiFace && refDir?.closingMandate) lines.push('', refDir.closingMandate);

    const negs = ['waxy plastic skin, fake airbrushed abs, extra fingers, distorted footwear, CGI render look', ...R.getAntiAiNegatives({ isAiFace, isTwoPerson: isTwoP, moisture: hairMoisture })];
    if (isCoachRole) {
      negs.push('female model working out completely alone, missing male client, unsafe spotting hand placement, role reversal with male coach');
    }
    if (isCoachRole && R.getToolNegatives) {
      const gTool = /mitts|boxing/i.test(moveT) ? ['focus_mitts'] : (/stopwatch|timing/i.test(moveT) ? ['stopwatch'] : []);
      if (gTool.length) negs.push(...R.getToolNegatives(gTool));
    }
    lines.push('', 'REALISM & SAFEGUARDS:');
    if (checkState.identity && !isAiFace) lines.push('• Identity Preservation: Keep exact facial identity and authentic athletic proportions from the reference photo.');
    if (checkState.skinTexture) lines.push('• ' + R.getSkinRealismBullet());
    if (checkState.straightGear) { lines.push('• Equipment Geometry Lock: Render straight true-axis barbells, uniform circular plates, and rigid gym framing.'); negs.push('warped gym weights, bent barbells'); }
    if (checkState.hairPhysics) lines.push('• ' + R.getHairRealismBullet({ moisture: hairMoisture }));
    lines.push('• ' + R.getDocumentaryPhotoBullet());
    if (checkState.noWatermark) negs.push('brand logos, watermarks, text overlays');
    if (refDir?.negativeAdditions) negs.push(...refDir.negativeAdditions);
    if (hairMoisture === 'wet') negs.push('dry hair, fluffy blown-out dry volume');
    else if (hairMoisture === 'damp') negs.push('bone-dry crisp hair');
    else negs.push('soaked dripping wet hair');
    if (checkState.noMirror) negs.push('mirrors, mirror reflections, duplicated faces in glass');
    if (veilRule?.neg) negs.push(veilRule.neg);
    if (obfuscMode !== 'none') negs.push(...getObfuscNegatives(obfuscMode));
    if (numMode === 'collage' && col.overlapGlasses && col.glassesKey === 'none') negs.push('eyeglasses, sunglasses, glasses, spectacles');
    if (numMode === 'collage' && R.getMultiFrameNegatives) negs.push(...R.getMultiFrameNegatives({ isSalon: false }));
    if (numMode === 'collage' && window.AfterglowCollages?.getBustNegatives) negs.push(...window.AfterglowCollages.getBustNegatives(col.hideBust));
    if (getExtraNegative().trim()) negs.push(getExtraNegative().trim());

    lines.push('', 'AVOID / NEGATIVE GUIDANCE:');
    dedupeNegatives(negs).forEach(n => lines.push('• ' + n));

    const isCollage = numMode === 'collage';
    el('btnSingleMode')?.classList.toggle('active', !isCollage);
    el('btnLookbookMode')?.classList.toggle('active', isCollage);

    const moistMap = { dry: 'Dry & Clean', damp: 'Damp / Humid', wet: 'Soaked Wet' };
    const summaryTags = [
      { label: 'Venue', value: values.gymVenue?.label || '' },
      { label: 'Action', value: values.gymMovement?.label || '' },
      { label: 'Moisture', value: moistMap[hairMoisture] || 'Dry' },
      { label: 'Haircut', value: hairLabel },
      { label: 'Mode', value: isCollage ? '2×2 Workout Series' : 'Single Shot' }
    ];
    const fieldStatus = {};
    const mark = (id, status, reason, source, extra) => { if (ctx.fields?.[id]) fieldStatus[id] = extra ? { status, reason, source, ...extra } : { status, reason, source }; };
    if (wardrobeMode === 'separates') {
      mark('gymOutfit', 'ignored', 'Separates mode active', 'wardrobe');
    } else {
      ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
    }
    if (isCollage) {
      mark('gymMovement', 'rewritten', 'Panel-driven in Collage Director', 'collage', { targetSection: 'finish' });
      if (col.overlapHair && col.hairKey !== 'keep') {
        const effLbl = ov.hairLabel || window.AfterglowCollages?.COLLAGE_UPLOADED_HAIRS?.[col.hairKey]?.label || col.hairKey;
        ['gymHair', 'gymHairCategory'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Haircut selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.overlapOutfit && col.outfitKey !== 'keep') {
        const effLbl = window.AfterglowCollages?.COLLAGE_UPLOADED_OUTFITS?.[col.outfitKey]?.label || col.outfitKey;
        ['gymOutfit', 'topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Outfit selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.hideBust) mark('gymCamera', 'rewritten', 'Modest above-collarbone crop (Hide Bust)', 'collage', { targetSection: 'finish' });
    }
    if (fieldStatus.gymHair?.status !== 'overridden') {
      if (hairMoisture === 'wet') mark('gymHair', 'rewritten', 'Soaked wet hair physics applied', 'moisture');
      else if (hairMoisture === 'damp') mark('gymHair', 'rewritten', 'Damp sweat-misted texture applied', 'moisture');
    }
    if (veilTier === '80_85' || veilTier === '95_100') {
      mark('gymExpression', 'ignored', `Occluded by ${veilTier.replace('_', '–')}% Hair Veil`, 'veil');
    }
    if (window.AfterglowRefPicker?.isFieldLocked) {
      Object.keys(ctx.fields || {}).forEach(id => {
        if (window.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
      });
    }
    return { text: lines.join('\n').replace(/\n{3,}/g, '\n\n'), wordCountSuffix: 'Gym', summaryTags, fieldStatus };
  }

  window.AfterglowEngine.createStudio({
    id: 'gym',
    studioLabel: 'Gym & Fitness',
    globalName: 'AfterglowGym',
    storageKey: 'afterglow_gym_v1',
    historyKey: 'afterglow_gym_hist',
    exportSlug: 'gym',
    downloadFilename: 'afterglow-gym-prompt.txt',
    defaultRatio: '3:4',
    ratios: ['9:16', '4:5', '3:4', '1:1', '3:2'],
    modeToggle: { idA: 'btnSingleMode', labelA: 'Single shot', idB: 'btnLookbookMode', labelB: '✦ 2×2 Workout Series' },
    roleToggle: {
      sectionId: 'gymWorkoutSec',
      title: 'Who Is the Model?',
      desc: 'Main feature — capture her training solo or coaching & spotting a male client.',
      getValue: () => gymRoleMode,
      onSelect: (id, ctx) => {
        gymRoleMode = id === 'coach' ? 'coach' : 'solo';
        syncGymMovementWithRole(ctx);
      },
      options: [
        { id: 'solo', label: '🏋️ Solo Workout', sub: 'Model training' },
        { id: 'coach', label: '🥊 Model is Coach', sub: 'Training male client' }
      ],
      clientNote: {
        label: () => (gymRoleMode === 'coach' ? 'Male client note:' : 'Workout note:'),
        placeholder: () => (gymRoleMode === 'coach'
          ? 'Optional: describe the male client (build, gear, drill intensity)…'
          : 'Optional: describe gym mood, effort, or lighting cue…')
      }
    },
    refSectionId: 'gymPhysiqueSec',
    moistureSectionId: 'gymPhysiqueSec',
    moistureAfterFieldId: 'gymHairFaceCoverage',
    wardrobeSeparates: {
      sectionId: 'gymWardrobeSec',
      ensembleId: 'btnGymEnsemble',
      ensembleLabel: '🏋️ Matching Activewear Sets',
      separatesId: 'btnGymSeparates',
      separatesLabel: '👚 Two-Piece Separates',
      ensembleFields: ['gymOutfit'],
      desc: 'Switch between seamless matching sets and athletic two-piece separates.'
    },
    sections,
    fields,
    formatCat: (c) => CATS[c] || (c.charAt(0).toUpperCase() + c.slice(1)),
    getItemCategory: D.getItemCategory,
    starterPresets,
    finishChecks: [
      { id: 'identity', label: 'Preserve Reference Model Identity', checked: true },
      { id: 'skinTexture', label: 'Authentic Sweat Pores & Natural Muscle Tone', checked: true },
      { id: 'straightGear', label: 'True-Geometry Barbells, Dumbbells & Plates', checked: true },
      { id: 'hairPhysics', label: 'Natural Sweat & Moisture Hair Physics', checked: true },
      { id: 'noMirror', label: 'Avoid Gym Mirrors / Duplicate Reflections', checked: false },
      { id: 'noWatermark', label: 'Zero Brand Logos & Watermarks', checked: true }
    ],
    finishConfig: {
      hideDetailLevel: true,
      customDirLabel: 'Additional Creative Direction',
      customDirPlaceholder: 'e.g., silver shaker bottle on floor, dust particles in sunbeam…',
      negLabel: 'Extra Exclusions (Negative)',
      negPlaceholder: 'e.g., high heels, gold chain necklace…'
    },
    rerenderFieldIds: new Set(['numImages']),
    serializeState: () => ({ col, gymRoleMode }),
    deserializeState: (o) => {
      if (o.gymRoleMode === 'coach' || o.gymRoleMode === 'solo') gymRoleMode = o.gymRoleMode;
      if (o.col) Object.assign(col, o.col);
    },
    onReset: () => { gymRoleMode = 'solo'; Object.assign(col, { gridLayout: '2x2', packKey: 'gym_reformer_pilates', hideBust: false, lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false, overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames' }); },
    renderBeforeFields: (secId, slot, ctx) => {
      if (secId === 'gymWorkoutSec') {
        syncGymMovementWithRole(ctx);
      }
    },
    renderSpecialSection: (secId, host, ctx) => {
      if (secId === 'finish') {
        const chkNoMirror = host.querySelector('#finishChecks input[data-check="noMirror"]');
        if (chkNoMirror) chkNoMirror.id = 'chkNoMirror';
        if (ctx.val('numImages') === 'collage' && window.AfterglowCollages) {
          const slot = ctx.el('finishCollageDirectorWrap') || host;
          slot.appendChild(window.AfterglowCollages.renderStudioCollageCard({
            studio: 'gym', ...col,
            onChange: (next) => { Object.assign(col, next); ctx.renderFields(); ctx.buildPrompt(); }
          }));
        }
      }
    },
    buildPrompt,
    onInit: (api, ctx) => {
      ctx.el('btnSingleMode')?.addEventListener('click', () => { ctx.values.numImages = gymOutputFormats[0]; ctx.renderFields(); ctx.buildPrompt(); });
      ctx.el('btnLookbookMode')?.addEventListener('click', () => { ctx.values.numImages = gymOutputFormats[1]; ctx.renderFields(); ctx.buildPrompt(); });
    },
    extraApi: (ctx) => ({
      saveCustomGymPreset: (n) => window.AfterglowEngine.getStudio('gym').saveCustomPreset(n),
      deleteCustomPreset: (id) => { const list = ctx.getCustomPresets(); const i = list.findIndex(p => p.id === id); if (i >= 0) { list.splice(i, 1); ctx.save(); ctx.renderPresets(); } },
      exportGymPresets: (n) => window.AfterglowEngine.getStudio('gym').exportPresets(n),
      importGymPresetsFromData: (d) => window.AfterglowEngine.getStudio('gym').importPresetsFromData(d),
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts
    })
  });
})();
