(function () {
  'use strict';
  const D = window.AfterglowDatasets;
  const V = window.AfterglowVeil;
  const R = window.AfterglowRealism;
  const { O, expandOpts, HAIR_FAMILIES, hair, hairFaceCoverageOpts, OUTFIT_FAMILIES, outfit, TOP_FAMILIES, topPieces, BOTTOM_FAMILIES, bottomPieces, midriffStylings, faceObfuscModeOpts } = D;
  const { parseVeilTier, detectHairArchitecture, getVeilRule, sanitizeHiddenFaceText, dedupeNegatives, buildObfuscClause, getObfuscNegatives, sanitizeForAiFace, neutralizeHeritageForAiFace } = V;

  const CATS = {
    macro: '🔍 Macro & Needlework', portrait: '👤 Beauty Portrait & Silhouette', rake: '📐 Raking & Dynamic Angles',
    artist_pov: '📸 Artist POV & Over-Shoulder', studio_wide: '🎬 Wide Studio & Documentary',
    placement_torso: '🦴 Clavicle, Ribs & Spine', placement_arms: '💪 Arms, Wrists & Hands', placement_limbs: '🦵 Legs & Ankles',
    flow_bone: '↔️ Horizontal Bone Flow', flow_vertical: '↕️ Vertical Centerline', flow_wrap: '🔄 Spiral & Muscle Wrap',
    style_fine: '🖋️ Single-Needle Fine-Line', style_shading: '🎨 Whip & Pepper Shading', style_color: '🌈 Editorial & Color Wash',
    fresh_new: '✨ Fresh Inked & Gloss', fresh_session: '🧤 Live Session & Glove Work', fresh_healed: '💎 Healed & Settled',
    pose_seated: '🧍 Seated & Low Stool', pose_reclined: '🛋️ Reclined on Bench', pose_standing: '🚶 Standing & Window', pose_concealed: '🙈 Turned Away & Concealed',
    exp_serene: '😌 Serene & Blissful', exp_smile: '😊 Quiet Satisfaction', exp_fierce: '🔥 Fierce & Grounded',
    lighting_daylight: '☀️ Glancing Window Light', lighting_flash: '⚡ Direct On-Camera Flash', lighting_warm: '🌇 Warm Golden Hour',
    film_digital: '💎 100MP Digital RAW', film_portra: '🎞️ Kodak Portra 400', film_editorial: '🎬 Desaturated Editorial'
  };

  const tattooLocationCategories = [
    O('✦ All Shoot Locations (52 options)', 'all'), O('🖋️ Boutique Tattoo Studios & Lofts (8 options)', 'studio'),
    O('🏛️ Luxury Suites, Havelis & Villas (8 options)', 'luxury'), O('🌊 Coastal, Oceanfront & Poolside (8 options)', 'coastal'),
    O('🌿 Botanical Conservatories & Groves (8 options)', 'nature'), O('🍸 Urban Rooftops, Speakeasies & Terraces (8 options)', 'urban'),
    O('🛏️ Intimate Minimalist Morning Light (7 options)', 'minimal'), O('🏋️ Gym, Wellness & Athletic Spaces (5 options)', 'gym')
  ];

  const tattooLocations = expandOpts([
    ['Sunlit Soho industrial loft tattoo studio with exposed brick', 'a boutique Soho tattoo loft with tall cast-iron arched windows streaming soft northern daylight, exposed weathered brick walls, polished timber floors, and vintage potted monstera plants', 'studio'],
    ['Moody artisan atelier with warm Edison sconces & flash art', 'an atmospheric mood-lit private tattoo atelier with warm brass filament sconces, framed hand-painted flash art in dark mahogany, and dark charcoal walls', 'studio'],
    ['Ultra-clean minimalist private medical-aesthetic studio', 'a pristine minimalist private studio with clinical cleanliness, matte white surfaces, sleek black ergonomic furniture, and soft architectural recessed coves', 'studio'],
    ['Brooklyn converted warehouse with dramatic skylights', 'a spacious converted Brooklyn warehouse studio with dramatic sawtooth skylights, black steel beams, and warm afternoon light pooling on polished concrete floors', 'studio'],
    ['Tokyo Harajuku intimate hidden tattoo atelier', 'an intimate minimalist Japanese tattoo studio with natural shoji screens, light hinoki cypress wood counters, and soft diffused paper lantern illumination', 'studio'],
    ['Berlin Kreuzberg sun-faded industrial loft tattoo studio', 'a spacious Kreuzberg artist loft with high arched brick windows streaming cool daylight, whitewashed brick walls, cast-iron radiators, and worn timber workbenches with stainless steel Mayo trays', 'studio'],
    ['London Shoreditch brick studio with crittall steel windows', 'an authentic Shoreditch tattoo atelier with black crittall steel-framed glass windows, dark exposed brick, vintage leather dentist chair, and warm brass task lamps', 'studio'],
    ['Kyoto artisan machiya townhouse studio with garden view', 'a quiet historic Kyoto machiya wooden townhouse studio with cedar wood beams, sliding washi paper screens, and a serene moss courtyard garden visible beyond', 'studio'],
    ['Parisian Haussmann apartment with gilded moldings', 'a classic Parisian Haussmann apartment with intricate carved crown moldings, herringbone parquet flooring, floor-to-ceiling French doors, and soft shearling upholstery', 'luxury'],
    ['Rajasthani heritage haveli with carved sandstone jharokhas', 'an opulent heritage haveli in Rajasthan featuring intricately carved pink sandstone jharokhas, brass antique lanterns, and soft patterned courtyard shadows', 'luxury'],
    ['Modern Mediterranean cliffside villa with stone terrace', 'a minimalist whitewashed Mediterranean cliffside villa overlooking the azure sea, with raw travertine stone paving and gentle sea breeze moving sheer drapes', 'luxury'],
    ['Luxury Milanese penthouse with floor-to-ceiling city views', 'a sleek Milanese penthouse with smoky glass partitions, dark fluted marble walls, and panoramic urban skyline vistas', 'luxury'],
    ['Tranquil heritage courtyard with lotus reflection pond', 'a tranquil heritage estate courtyard surrounded by scalloped stone archways, lush tropical frangipani blossoms, and a still reflection pool', 'luxury'],
    ['Udaipur Lake Palace marble pavilion overlooking serene waters', 'an exquisite white marble pavilion at Lake Pichola in Udaipur, with scalloped archways, delicate jali stone screens, and glistening water reflections at dawn', 'luxury'],
    ['Art Deco Parisian penthouse suite with curved glass walls', 'a lavish 1930s Art Deco penthouse in Paris with curved floor-to-ceiling glass walls, polished brass inlay in dark oak parquet, and sweeping views of the Seine', 'luxury'],
    ['Florence Renaissance palazzo with frescoed ceilings & stone loggia', 'a historic Florentine palazzo salon with vaulted frescoed ceilings, antique stone fireplace, tall open loggia overlooking terracotta rooftops, and warm golden light', 'luxury'],
    ['Sun-drenched travertine infinity pool edge', 'the warm travertine stone edge of a private luxury infinity pool, with shimmering turquoise water caustics reflecting gently onto the model\'s skin', 'coastal'],
    ['Secluded Mediterranean rocky cove with turquoise sea', 'a private sun-warmed rocky cove on the Mediterranean coast, with salt-sprayed limestone boulders, turquoise shallows, and golden sunbeams', 'coastal'],
    ['Golden hour coastal sand dunes with wild sea grass', 'wind-sculpted coastal sand dunes at low tide during warm golden hour, with wisps of wild sea oats and warm horizon light', 'coastal'],
    ['Private teak yacht deck with open sea horizon', 'the polished teak deck of a luxury wooden sailing yacht anchored in a calm bay, with warm golden rim light bouncing off the water', 'coastal'],
    ['Shaded resort cabana with billowing linen curtains', 'a shaded private resort cabana with sheer cream linen curtains drifting in the warm breeze, cast travertine pillars, and soft dappled sunlight', 'coastal'],
    ['Amalfi coast sunlit lemon grove terrace over the sea', 'a sun-drenched private cliffside stone terrace in Positano shaded by fragrant lemon trellises, overlooking the deep sapphire Mediterranean sea far below', 'coastal'],
    ['Santorini whitewashed cave suite with private plunge pool', 'an intimate whitewashed volcanic cave suite in Oia, with smooth sculptural lime-plaster walls, private turquoise plunge pool, and caldera views under Aegean sunlight', 'coastal'],
    ['Big Sur coastal headlands with dramatic ocean mist', 'a secluded private redwood timber deck perched high on the Big Sur cliffs, with coastal sea mist rolling over wild sagebrush and distant Pacific surf crashing below', 'coastal'],
    ['Lush Victorian botanical greenhouse with glass dome', 'a humid Victorian conservatory with an antique curved glass dome, surrounded by giant cascading monsteras, bird of paradise leaves, and filtered tropical light', 'nature'],
    ['Minimalist Zen rock garden with bamboo water spout', 'a serene Japanese Zen garden featuring raked pale gravel patterns, dark basalt stone slabs, and tall emerald bamboo stalks', 'nature'],
    ['Ancient sunlit olive grove with dappled canopy shadows', 'an ancient Mediterranean olive grove with gnarled silver-leaf trees casting soft dappled lace shadows across the model\'s shoulders and skin', 'nature'],
    ['Wildflower meadow at dusk with soft twilight sky', 'an open golden meadow filled with wild chamomile, lavender, and Queen Anne\'s lace under a peaceful, pastel-hued twilight sky', 'nature'],
    ['Dappled bamboo forest sanctuary with misty morning rays', 'a secluded misty bamboo forest grove with straight emerald stalks filtering diagonal morning sunbeams onto the damp mossy ground', 'nature'],
    ['Kyoto Arashiyama bamboo forest path with dappled morning rays', 'a secluded path deep within a towering green bamboo forest grove, with morning sunbeams angling through tall emerald stalks and gentle mist hovering over the earth', 'nature'],
    ['English country estate conservatory with climbing jasmine', 'a vintage glasshouse conservatory in the Cotswolds filled with fragrant climbing star jasmine, aged terracotta urns, stone flagstones, and filtered natural greenhouse light', 'nature'],
    ['Icelandic volcanic moss glade with thermal steam plumes', 'a dramatic Icelandic highland setting with vibrant emerald moss covering dark volcanic basalt, distant geothermal steam vents, and clean, cool Nordic daylight', 'nature'],
    ['Golden hour rooftop terrace overlooking Manhattan skyline', 'a private Manhattan rooftop terrace at sunset, with warm amber horizon light casting long cinematic shadows against industrial parapets and water towers', 'urban'],
    ['Dimly lit velvet speakeasy lounge with amber candlelight', 'a moody speakeasy lounge with emerald green velvet banquettes, fluted amber cocktail glasses, and warm flickering candlelight', 'urban'],
    ['Minimalist brutalist concrete terrace with stark geometry', 'an architectural brutalist rooftop terrace with smooth board-formed concrete walls, crisp geometric shadow lines, and open blue sky', 'urban'],
    ['Cobblestone European balcony with wrought iron railings', 'an intimate second-floor wrought iron Juliet balcony overlooking a quiet cobblestone alley in Florence with warm streetlamps', 'urban'],
    ['High-rise infinity balcony overlooking neon city dusk', 'a contemporary high-rise glass balcony hovering above a bustling metropolis at dusk, with ambient neon reflections and cool evening breeze', 'urban'],
    ['Tribeca cobblestone fire-escape balcony with cast-iron framing', 'a low-angle urban perspective from a historic Tribeca black wrought-iron fire escape, framing weathered red brick masonry, cobblestone street below, and soft afternoon sky', 'urban'],
    ['Seoul Seongsu-dong rooftop greenhouse cafe at twilight', 'a trendy industrial rooftop glasshouse in Seoul at blue hour, with hanging ambient fairy bulbs, steel planters, and panoramic neon metropolis skyline', 'urban'],
    ['London South Bank brutalist terrace overlooking Thames', 'a dramatic board-formed concrete terrace along the Thames, with crisp architectural geometry, open overcast sky, and the London river skyline in soft focus', 'urban'],
    ['Sun-drenched bedroom with rumpled white linen sheets', 'an intimate minimalist bedroom flooded with soft morning sunlight, featuring rumpled crisp white organic linen sheets and sheer linen curtains', 'minimal'],
    ['Freestanding stone soaking tub in sunlit master bathroom', 'a luxury spa-like master bathroom with a sculptural freestanding matte-stone soaking tub, pale limestone walls, and diffused natural window light', 'minimal'],
    ['Minimalist living space with low floor cushion & tatami', 'a serene minimalist Japanese-inspired living space with a low linen floor cushion, tatami texture, and soft natural daylight through paper screens', 'minimal'],
    ['Quiet private study with floor-to-ceiling oak bookshelves', 'an intimate private library with floor-to-ceiling dark oak bookshelves, a vintage brown leather chaise lounge, and soft afternoon window light', 'minimal'],
    ['Modern Scandinavian birch-and-linen morning reading room', 'a serene Nordic interior with pale birch wall paneling, natural oat-colored linen upholstery, floor-to-ceiling sheer curtains, and pure, soft, diffused morning daylight', 'minimal'],
    ['Sunlit concrete artist atelier with raw linen canvases', 'a high-ceilinged minimalist artist studio with raw plastered concrete walls, oversized stretched linen canvases leaning against walls, and pools of warm morning sunlight on pine floors', 'minimal'],
    ['Kyoto ryokan tatami room opening onto rain-washed moss garden', 'an authentic Japanese ryokan room with fragrant woven tatami mats, low cypress timber table, open sliding shoji doors, and quiet rain droplets falling on garden stones outside', 'minimal'],
    ['Sunlit reformer Pilates studio with blonde oak & barre', 'a sunlit boutique reformer Pilates studio with pale blonde oak floors, wall-mounted wooden barres, and soft diffused sheer window light revealing natural skin contours', 'gym'],
    ['Minimalist cedarwood sauna lounge with amber glow', 'a serene Scandinavian cedar-slat sauna wellness lounge with warm ambient cove lighting, gentle rising mist, and warm wood textures', 'gym'],
    ['Raw boxing gym ring apron with dramatic rim backlight', 'an authentic industrial boxing gym ring apron with heavy canvas ropes, dramatic directional rim lighting, and atmospheric chalk haze', 'gym'],
    ['Rooftop athletic terrace overlooking sunset skyline', 'an open-air high-rise athletic rooftop terrace at golden hour with synthetic turf, minimalist glass rail, and warm sunset backlight tracing the model\'s silhouette', 'gym'],
    ['Luxury athletic club marble bath & recovery lounge', 'a private luxury athletic club wellness suite with fluted marble walls, chilled plunge bath, and soft recessed architectural lighting', 'gym']
  ]);

  const tattooPlacements = expandOpts([
    ['🦴 Torso · Collarbone & Clavicle Contour', 'along the graceful horizontal curve of the left clavicle collarbone, delicately following the bone contour into the hollow of the throat', 'placement_torso'],
    ['🦴 Torso · Ribcage & Underbust Flank', 'along the delicate contour of the left ribcage just beneath the underbust line, accentuating the natural curvature of the ribs and breathing posture', 'placement_torso'],
    ['🦴 Torso · Nape of Neck & Cervical Spine', 'centered precisely at the nape of the neck just beneath the hairline, gracefully revealed by her swept-up hair', 'placement_torso'],
    ['🦴 Torso · Freshly Buzzed Nape Undercut Canvas', 'centered cleanly on the smooth freshly buzzed lower nape undercut exposed beneath clipped-up upper hair', 'placement_torso'],
    ['🦴 Torso · Behind-Ear & Upper Nape Cascade', 'arching delicately from behind the left ear downward along the side of the bare nape', 'placement_torso'],
    ['🦴 Torso · Spine Centerline & Vertebrae', 'running vertically down the centerline of the upper spine between the shoulder blades, aligned with the dorsal vertebrae', 'placement_torso'],
    ['🦴 Torso · Shoulder Blade & Scapula', 'positioned elegantly across the surface of the right shoulder blade (scapula), following the sculptural curvature of the upper back', 'placement_torso'],
    ['🦴 Torso · Center Sternum & Décolletage', 'centered vertically along the breastbone (sternum) in the décolletage, forming an exquisite symmetrical focal point', 'placement_torso'],
    ['💪 Arms & Hands · Inner Forearm & Wrist Crease', 'placed along the smooth inner forearm just two inches above the wrist crease, showing fine skin grain and tendon contours', 'placement_arms'],
    ['💪 Arms & Hands · Outer Bicep & Deltoid Curve', 'anchored on the outer curve of the upper bicep and deltoid, wrapping subtly around the contour of the arm', 'placement_arms'],
    ['💪 Arms & Hands · Hand & Middle Knuckle Micro-Detail', 'placed cleanly along the top of the middle phalanx of the fingers as delicate miniature single-needle symbols', 'placement_arms'],
    ['👂 Head · Behind the Ear & Mastoid', 'curving delicately along the groove behind the left earlobe and mastoid bone, framed by fine wisps of loose hair', 'placement_torso'],
    ['🦵 Lower Body · Hip Bone & Iliac Crest', 'resting delicately along the forward crest of the pelvic hip bone, just peeking above the waistband', 'placement_limbs'],
    ['🦵 Lower Body · Upper Thigh & Outer Flank Line', 'positioned along the outer high thigh and flank curve, contouring naturally with the leg silhouette', 'placement_limbs'],
    ['🦵 Lower Body · Outer Ankle & Achilles Tendon', 'wrapping subtly around the outer ankle bone (lateral malleolus) and tracing slightly toward the Achilles tendon', 'placement_limbs']
  ]);

  const tattooSecondaryPlacements = expandOpts([
    ['None (Single Placement Only)', 'none'],
    ['Behind-Ear Micro-Whisper', 'accompanied by a secondary miniature micro-symbol tucked delicately behind the left earlobe along the mastoid curve'],
    ['Inner Wrist Whispered Accent', 'echoed by a delicate secondary single-needle linework whisper along the inner wrist crease'],
    ['Nape of Neck Anchor Dot', 'paired with a secondary vertical micro-stippling spine anchor at the cervical nape of the neck'],
    ['Exterior Ankle Delicate Trace', 'subtly echoed by a matching micro-fine accent tracing the outer ankle lateral malleolus'],
    ['Clavicle Hollow Twin Accent', 'balanced by a miniature companion accent resting in the opposing clavicle hollow']
  ]);

  const tattooContourFlows = expandOpts([
    ['↔️ Horizontal Flow · Contouring naturally along horizontal bone contour', 'delicately aligned with the natural horizontal curvature of the skeletal structure, flowing organically across the skin', 'flow_bone'],
    ['↕️ Vertical Flow · Vertical centerline alignment along vertebrae', 'strictly following a razor-straight vertical alignment down the body centerline', 'flow_vertical'],
    ['🔄 Spiral Wrap · Intimate diagonal slant hugging muscle grain', 'angled on a subtle 30-degree diagonal that complements the natural muscular tension and movement of the canvas', 'flow_wrap'],
    ['🔄 Spiral Wrap · Delicate anatomical wrap around limb curvature', 'gracefully wrapping partially around the cylindrical curvature of the limb in a seamless spiral arc', 'flow_wrap'],
    ['🌊 Organic Cascade · Trailing asymmetric taper following ribcage line', 'soft organic tapering flow curving gently downward with the natural ribcage silhouette', 'flow_bone'],
    ['💎 Symmetrical Mirror · Balanced bilateral placement across spine or sternum', 'precisely mirrored bilateral fine-line symmetry anchored cleanly along the central anatomical axis', 'flow_vertical'],
    ['🌙 Crescent Arc · Gentle concave curve framing collarbone hollow', 'delicate concave arc tracing directly above or below the clavicle ridge with airy negative space', 'flow_bone'],
    ['🎯 Micro-Anchor · Discrete tucked accent nestling in natural skin crease', 'petite whisper-scale linework resting cleanly inside an intimate anatomical hollow behind the ear or inner wrist', 'flow_bone']
  ]);

  const tattooSkinSensories = expandOpts([
    ['Authentic skin pores & natural clavicle/rib shadows', 'revealing authentic skin pore texture, realistic skin translucency, and subtle natural bone shadows without airbrushing'],
    ['Subtle goosebumps & fine dermal micro-texture', 'featuring realistic micro-texture with subtle goosebumps and micro-creases responding naturally to ambient air'],
    ['Warm golden Indian undertones with natural sheen', 'radiating a natural warm golden undertone with authentic dermal hydration and organic skin glow'],
    ['Ultra-smooth bare canvas with delicate shadow falloff', 'pristine bare skin with soft, gentle anatomical shadow gradients across the collarbone hollows and spine ridge'],
    ['Freshly shaved prep skin with crisp fine-pore clarity', 'clean razor-prepped canvas free of peach fuzz so single-needle ink edges read razor-sharp against natural pores'],
    ['Dewy balm-sheen epidermis catching tiny specular glints', 'micro-thin translucent healing balm sheen throwing crisp delicate light points along curved skin planes'],
    ['Sun-freckled natural skin blending seamlessly around ink', 'authentic sun-dusted freckles and subtle moles left completely untouched weaving naturally around the linework'],
    ['Cool matte natural finish with delicate blue vein translucency', 'quiet diffused cool-matte skin tone showing subtle lifelike dermal translucency along wrist or inner forearm']
  ]);

  const tattooMotifCategories = [
    O('✦ All Motif Families (43 styles)', 'all'), O('🌿 Fine-Line Botanical & Flora (8 options)', 'botanical'),
    O('🌸 Sacred Geometry & Mandala (6 options)', 'mandala'), O('🌙 Celestial & Cosmic (7 options)', 'celestial'),
    O('🕉️ Traditional Indian & Devanagari (5 options)', 'indian'), O('🦋 Micro-Realism & Wildlife (7 options)', 'realism'),
    O('✒️ Delicate Cursive Typography (4 options)', 'typography'), O('〰️ Abstract Single-Line Contour (4 options)', 'abstract'),
    O('🐍 Sinuous Serpent & Fauna (2 options)', 'serpent')
  ];

  const tattooMotifs = expandOpts([
    ['Wildflower Sprig with Chamomile & Baby\'s Breath', 'a delicate botanical sprig of wild chamomile and baby\'s breath, with ultra-fine stems, tiny serrated leaves, and soft petal contours', 'botanical'],
    ['Slender Mediterranean Olive Branch', 'a slender Mediterranean olive branch with tiny pointed leaves and delicate fruit nodes, curving organically along the skin', 'botanical'],
    ['Single Fine-Stemmed Peony Blossom', 'a single blooming garden peony with paper-thin translucent petal layers and delicate micro-stamen detailing', 'botanical'],
    ['Minimalist Vertical Eucalyptus Foliage', 'a vertical stalk of round eucalyptus leaves with delicate leaf venation and airy negative space', 'botanical'],
    ['Single-Needle Garden Rose with Micro-Thorns', 'an elegant single-needle garden rose with razor-sharp micro-thorns, a slender stem, and detailed curled petal edges', 'botanical'],
    ['Opening Lotus Blossom in Early Bloom', 'a serene sacred lotus blossom opening outward with pristine symmetrical petals and a tiny seed pod center', 'botanical'],
    ['Delicate Lavender Sprig with Stippled Florets', 'a fragrant lavender sprig with tiny stippled purple-black florets clustered along an ultra-fine stem', 'botanical'],
    ['Wild Fern Frond with Microscopic Pinnae', 'an arching woodland fern frond with microscopic, feather-like leaflet pinnae rendered with surgical precision', 'botanical'],
    ['Micro-Stippled Concentric Lotus Mandala', 'an intricate micro-stippled concentric mandala with razor-thin concentric circles, miniature lotus petal tips, and delicate dotwork gradients', 'mandala'],
    ['Sacred Sri Yantra Nine Interlocking Triangles', 'a sacred Sri Yantra geometric configuration of nine interlocking triangles rendered with razor-sharp single-needle precision', 'mandala'],
    ['Sunburst Lotus Centerpiece with Micro-Beads', 'a balanced ornamental lotus with radiating fine-line sunburst filaments and microscopic geometric beadwork', 'mandala'],
    ['Unalome Spiral Path Rising to Lotus', 'an authentic unalome path with smooth spiral curves, a zigzag ascent, and a serene miniature lotus crest', 'mandala'],
    ['Geometric Golden Ratio Sacred Spiral', 'a clean Fibonacci golden ratio logarithmic spiral composed of hair-thin arcs and subtle dotted coordinate axes', 'mandala'],
    ['Crescent Moon with Stippled Crater Shading', 'an elegant slender crescent moon with delicate stipple shading inside the crater curve, accompanied by a single radiant star', 'celestial'],
    ['Radiant Fine-Line Sunburst & Solar Filaments', 'a minimalist radiant sunburst featuring an array of alternating long and short single-needle rays with micro-dot tips', 'celestial'],
    ['Astronomical Constellation with Hairline Links', 'a precise astronomical star constellation with tiny pinpoint stellar dots connected by faint hairline vector traces', 'celestial'],
    ['Solar Eclipse Ring with Ethereal Corona Halo', 'a modern minimalist solar eclipse with an ultra-thin black ring and delicate ethereal corona rays', 'celestial'],
    ['Phases of the Moon Vertical Sequence', 'a vertical progression of five lunar phases from waxing crescent to full moon and waning crescent, delicately stippled', 'celestial'],
    ['Devanagari Sanskrit Calligraphy ("शान्ति" - Shanti)', 'the sacred Sanskrit word "शान्ति" (Shanti / Peace) in bespoke handwritten Devanagari calligraphy with crisp horizontal shirorekha line and flowing fluid vowels', 'indian'],
    ['Devanagari Sanskrit Calligraphy ("प्राण" - Prana)', 'the sacred Sanskrit word "प्राण" (Prana / Life Force) in delicate bespoke Devanagari script with fine pen-nib stroke contrast', 'indian'],
    ['Miniature Ornamental Indian Paisley (Kalka)', 'a miniature ornate traditional Indian paisley motif with intricate inner micro-florals and delicate jali mesh line work', 'indian'],
    ['Minimalist Henna-Inspired Jali Trace', 'a delicate henna-inspired single-needle jali pattern tracing along the skin with microscopic mandala florets', 'indian'],
    ['Devanagari Sanskrit Calligraphy ("आनन्द" - Ananda)', 'the Sanskrit word "आनन्द" (Ananda / Bliss) rendered in refined, graceful Devanagari calligraphy', 'indian'],
    ['Miniature Hummingbird Hovering in Motion', 'a micro-realism miniature hummingbird suspended mid-hover with blurred wing beat lines and razor-sharp beak and eye reflections', 'realism'],
    ['Monarch Butterfly with Translucent Veined Wings', 'a photorealistic miniature monarch butterfly with hyper-detailed wing veins, micro-spotted borders, and soft dimensional drop shadow', 'realism'],
    ['Graceful Swallow in Swooping Flight', 'a classic nautical swallow rendered in delicate single-needle modern realism, swooping downward with outstretched fanned tail feathers', 'realism'],
    ['Tiny Honeybee with Gossamer Wing Textures', 'a lifelike miniature honeybee with delicate cross-hatched translucent wings, fuzzy thorax texture, and tiny segmented legs', 'realism'],
    ['Minimalist Slender Dragonfly with Filigree Wings', 'an elegant slender dragonfly with razor-sharp filigree wing veins and an ultra-fine segmented tail', 'realism'],
    ['Cursive Script ("Breathe")', 'the single word "Breathe" in fine-line handwritten cursive calligraphy with delicate ascending loops and soft ink tapering', 'typography'],
    ['Cursive Script ("Grace")', 'the word "Grace" in whisper-thin single-needle cursive typography, flowing effortlessly across the skin', 'typography'],
    ['Cursive Script ("Serenity")', 'the word "Serenity" in elegant italicized fountain-pen script with clean ligature connections', 'typography'],
    ['Cursive Script ("Stillness")', 'the word "Stillness" in delicate modern script with extended, feathery exit strokes', 'typography'],
    ['Continuous Single-Line Female Face Contour', 'an abstract Picasso-inspired continuous single-line contour drawing of a serene female face, executed in one unbroken hairline', 'abstract'],
    ['Minimalist Kissing Profiles Single-Line Art', 'a fluid continuous single-line abstract depiction of two serene facial profiles gently converging', 'abstract'],
    ['Fluid Oceanic Wave Contour', 'a Japanese-inspired minimalist wave crest curving in fluid unbroken lines with fine spray droplets', 'abstract'],
    ['Sinuous Slender Snake Coiling Anatomically', 'a slender sinuous snake with delicate micro-scaled belly plates and a poised head, coiling gracefully along the bone ridge', 'serpent'],
    ['Coiling Viper with Microscopic Scales', 'a delicate coiling viper silhouette with micro-stippled crosshatch scales and fine flickering tongue detail', 'serpent'],
    ['Minimalist Hummingbird Line Silhouette', 'a minimalist single-line silhouette of a hummingbird sipping nectar from a delicate petal', 'realism'],
    ['Delicate Moth & Crescent Moon Linework', 'a symmetrical fine-line Luna moth resting beneath a thin crescent moon with micro-stippled wing shading', 'celestial'],
    ['Fine-Line Roman Numerals Vertical Run', 'crisp minimalist fine-line Roman numerals aligned vertically with clean delicate spacing', 'abstract'],
    ['Micro-Realism Swallow in Mid-Flight', 'a delicate grayscale micro-realism swallow with feathered wingtips rendered in mid-flight', 'realism'],
    ['Ornamental Mandala Filigree', 'an intricate symmetrical fine-line ornamental filigree mandala tapering delicately to a clean point', 'mandala'],
    ['Single-Needle Constellation & Starbursts', 'tiny crisp four-point starbursts connected by razor-thin dotted constellation lines', 'celestial']
  ]);

  const tattooStyles = expandOpts([
    ['🖋️ Single-Needle · Single-needle 1RL ultra fine-line (0.20mm micron precision)', 'crisp, razor-thin single-needle 1RL precision linework with razor-sharp contours, consistent micron line weight, and zero ink blowouts', 'style_fine'],
    ['🎨 Pepper & Shading · Soft whip / pepper shading with stipple dotwork', 'delicate whip shading and pepper stippling technique, using microscopic ink dots to create a soft organic tonal gradient', 'style_shading'],
    ['🎨 Pepper & Shading · Micro-realism with smooth grayscale tonal gradient', 'photorealistic micro-realism technique with ultra-smooth grayscale gradients, subtle drop shadows, and microscopic depth without heavy outlines', 'style_shading'],
    ['🎨 Pepper & Shading · Saturated rich blackwork with bold solid contrast', 'deeply saturated rich blackwork with opaque midnight-black density and sharp graphic silhouette edges', 'style_shading'],
    ['🌈 Editorial Color · Editorial crimson red single-needle line art', 'striking editorial crimson-red ink linework, rendered in ultra-thin single-needle precision for a vivid, modern art look', 'style_color'],
    ['🌈 Editorial Color · Micro-color pastel wash with watercolor softness', 'delicate black line art accented with translucent watercolor washes of soft blush rose and muted sage green', 'style_color'],
    ['🖋️ Single-Needle · Minimalist continuous one-line geometric art', 'sleek unbroken single-line contour tattoo capturing fluid organic elegance', 'style_fine'],
    ['🖋️ Single-Needle · Fine botanical etching & vintage woodcut lines', 'classic copperplate botanical line hatching with crisp delicate organic texture', 'style_fine'],
    ['🎨 Pepper & Shading · Cyber-sigilism sharp organic thorns & flow', 'fluid tapered symmetrical obsidian lines flowing dynamically with body musculature', 'style_shading']
  ]);

  const tattooScales = expandOpts([
    ['Delicate micro-tattoo (1.5 to 2.5 inches)', 'a delicate miniature scale measuring approximately two inches across, designed with subtle minimalism and intimate proportions', 'micro'],
    ['Medium anatomical contour (3.5 to 5 inches)', 'a medium-scale composition spanning four inches, flowing organically with the natural curvature and musculature of the body', 'medium'],
    ['Elongated vertical run (6 to 8 inches)', 'an elongated vertical design spanning approximately seven inches, tracing an elegant line along the spine or limb', 'large'],
    ['Graceful limb wrap contour', 'a curving composition designed to wrap gracefully around the anatomical curve of the limb or bone', 'medium'],
    ['Statement full-shoulder or upper-back centerpiece (9+ inches)', 'an expansive fine-line editorial centerpiece harmoniously framing shoulders, spine, or ribcage', 'large'],
    ['Tiny whisper-accent (under 1 inch behind ear or finger)', 'an ultra-petite discreet micro accent nestled gently along collarbone, wrist, or behind the ear', 'micro']
  ]);

  const tattooFreshnesses = expandOpts([
    ['✨ Fresh Inked · Freshly inked with subtle natural erythema & Aquaphor gloss sheen', 'a brand-new fresh tattoo with subtle natural skin redness (erythema) softly haloing the crisp black ink lines, coated in a micro-thin glossy sheen of protective Aquaphor healing ointment catching crisp specular light highlights, with microscopic ink pores visible', 'fresh_new'],
    ['🧤 In-Session Process · Active in-session tattoo process (gloved hands & wipe)', 'an authentic active tattoo session in progress: a black nitrile-gloved hand gently stretches the skin while another holds a damp sterile paper towel wiping excess black ink streaks across the surface, with a modern sleek rotary pen machine resting close by', 'fresh_session'],
    ['💎 Settled & Healed · Day-three settled healing with subtle natural flaking', 'a three-day-old tattoo in its natural settling stage: ink settling into the upper dermis with delicate microscopic skin flaking around the perimeter, soft semi-matte sheen, and natural skin hydration', 'fresh_healed'],
    ['💎 Settled & Healed · Fully healed smooth skin with matte dermis integration', 'a completely healed, pristine tattoo: smooth, natural skin texture with matte ink permanently fused into the dermis, where natural pores, fine hairs, and skin wrinkles pass seamlessly directly through the black linework with zero redness', 'fresh_healed'],
    ['✨ Fresh Inked · Clear second-skin protective film (Saniderm / Tegaderm)', 'fresh crisp ink sealed beneath a thin transparent matte medical healing film catching subtle crinkled window reflections', 'fresh_new'],
    ['🧤 In-Session Process · Purple carbon stencil aligned pre-needle', 'fresh crisp purple thermal transfer stencil adhering cleanly to prepped bare skin immediately before first line pass', 'fresh_session'],
    ['🧤 In-Session Process · Half-finished linework mid-shading contrast', 'authentic in-progress stage showing crisp finished outlines beside soft emerging pepper-shading gradient mid-session', 'fresh_session'],
    ['💎 Settled & Healed · Vintage 2-year aged soft charcoal patina', 'subtly settled lived-in charcoal ink naturally softened beneath healthy dermis pores like authentic fine-line body art worn for years', 'fresh_healed']
  ]);

  const tattooInteractions = expandOpts([
    ['👤 Solo Model · Solo model admiring her tattoo candidly', 'the solitary female model is alone in the frame, gracefully turning her head with a relaxed candid expression as she admires the finished artwork in natural soft light', 'fresh_new'],
    ['👤 Solo Model · Model inspecting ink in a handheld brass mirror', 'the model holds a small antique brass handheld mirror, gazing at the reflection of the tattoo with an authentic, gentle, candid expression of quiet satisfaction', 'fresh_new'],
    ['👤 Solo Model · Model sweeping hair & pinning nape locks with matte alligator clip', 'in-session hair prep: the model gently sweeps lower hair locks upward and clips them cleanly with a matte salon alligator clamp to expose her bare nape and upper back ink canvas cleanly while retaining her signature haircut silhouette', 'fresh_new'],
    ['👤 Solo Model · Tucking hair cleanly behind ink-side ear while opposite curtain veil drapes', 'asymmetric hair-work poise: the model keeps her tattooed shoulder and jawline side tucked cleanly behind the ear while allowing soft front locks to veil naturally across her opposite cheek', 'fresh_new'],
    ['👤 Solo Model · Adjusting damp tousled wisps clear of finished ink perimeter', 'post-session tactile reset: running gentle fingertips through her lightly misted, freshly settled hair wisps to keep strands lifted cleanly away from the completed fine-line tattoo', 'fresh_new'],
    ['🧤 Gloved Artist · Black nitrile-gloved artist hand gently wiping with damp cloth', 'a close-up framing featuring the female model, with an artist\'s hand in a sterile black nitrile glove delicately wiping a damp lint-free cloth across the skin, revealing the crisp, immaculate lines beneath', 'fresh_session'],
    ['🧤 Gloved Artist · Artist hand stretching skin as wireless rotary pen hovers', 'an artist\'s gloved thumb and forefinger gently stretching the canvas of the skin, with a matte-black wireless rotary tattoo pen machine held poised with artisan concentration', 'fresh_session'],
    ['🧤 Gloved Artist · Gloved artist pinning stray neck/ear hair wisps back with duckbill clip', 'pre-ink detailing: a black nitrile-gloved artist hand gently tucks loose neck and ear wisps out of the ink zone using a sleek metal salon duckbill clip, while a matte rotary tattoo pen rests within reach', 'fresh_session'],
    ['🧤 Gloved Artist · Disposable razor pre-ink shave clearing peach fuzz along placement', 'pre-stencil grooming prep: an artist\'s black nitrile-gloved hand carefully glides a clean single-blade prep razor across light moisturizing foam to clear fine peach fuzz hairs smoothly before stencil application', 'fresh_session'],
    ['🧤 Gloved Artist · Model holding gathered hair bundle clear of shoulder during active ink pass', 'live tattooing teamwork: the model gently gathers and holds her hair bundle over her opposite shoulder with calm fingers to keep the inked shoulder and collarbone skin completely unobstructed while the gloved artist\'s wireless rotary pen works smoothly', 'fresh_session'],
    ['🧤 Gloved Artist · Gloved hand spritzing green-soap wash beside clipped hair sections', 'active session pause: an artist\'s black-gloved hand mists green-soap cleansing spray across the inked skin beside sectioned upper hair locks pinned in salon butterfly clips, blotting droplets with folded clean paper towel', 'fresh_session'],
    ['🧤 Gloved Artist · Applying purple thermal transfer stencil beneath parted neck locks', 'pre-ink placement craft: delicately peeling a crisp purple carbon tattoo stencil paper off prepared smooth skin right below the parted hairline while loose temple strands frame her cheek', 'fresh_session'],
    ['🧤 Gloved Artist · Gloved artist checking symmetry with wooden ruler & surgical marker', 'pre-ink alignment: an artist\'s black nitrile-gloved hand holding a fine purple surgical skin marker checking exact centerline alignment before needle work', 'fresh_session'],
    ['👤 Solo Model · Arching bare back slightly to showcase fresh spine linework', 'solo studio reveal: turning her back three-quarters toward the lens with hair gathered high in one hand to display crisp fresh spine ink', 'fresh_new'],
    ['🧤 Gloved Artist · Gloved artist leaning close comparing stencil photo on tablet', 'consultation check: black-gloved artist holding sketch reference beside the purple stencil on her collarbone discussing exact angle', 'fresh_session'],
    ['👤 Solo Model · Resting forearm casually along leather armrest admiring detail', 'relaxed solo studio pause leaning chin softly on opposite hand gazing down at fresh fine-line forearm ink', 'fresh_new'],
    ['🧤 Model as Artist · Female model (artist) inking fine-line forearm piece on male client', 'tattoo artist role: the adult female model acts as the skilled tattoo artist seated beside the matte leather bench, wearing sterile black nitrile gloves—right hand gripping one wireless rotary tattoo pen around its collar while left fingertips stretch skin gently on the seated male client\'s forearm with focused natural beauty and calm concentration', 'fresh_session'],
    ['🧤 Model as Artist · Female model (artist) aligning purple thermal stencil on male client\'s shoulder', 'tattoo artist prep: the adult female model leans in attentively wearing black nitrile gloves, aligning and peeling a crisp purple carbon stencil cleanly along the male client\'s bare shoulder/upper arm while glancing up with a warm candid half-smile', 'fresh_session'],
    ['🧤 Model as Artist · Female model (artist) wiping fresh ink with damp green-soap cloth on male client', 'live ink reveal: the adult female model, wearing sterile black nitrile gloves, gently wipes dark ink residue off the male client\'s freshly tattooed forearm using a damp lint-free green-soap cloth, revealing crisp fine-line detail beneath warm studio light', 'fresh_session'],
    ['🧤 Model as Artist · Female model (artist) consulting flash sheet sketches beside male client', 'artist consultation moment: the adult female model leans casually over a sunlit wooden studio worktable comparing delicate fine-line botanical flash sketches beside her seated male client, holding a fine marker and smiling naturally in candid conversation', 'fresh_session']
  ]);

  const tattooExpressions = expandOpts([
    ['😌 Serene & Calm · Serene contemplative gaze with parted lips', 'a serene, contemplative facial expression with soft lips slightly parted, calm relaxed gaze directed gently off-camera', 'exp_serene'],
    ['😌 Serene & Calm · Closed eyes in relaxed meditative bliss', 'eyes gently closed in peaceful, meditative stillness, breathing smoothly with relaxed jaw and serene poise', 'exp_serene'],
    ['😌 Serene & Calm · Delicate vulnerability with soft eyes', 'a delicate, vulnerable expression with wide luminous eyes and gentle emotional depth', 'exp_serene'],
    ['😌 Serene & Calm · Soft nostalgic reverence', 'a tender, nostalgic reverence in her eyes as if the tattoo holds deep personal meaning', 'exp_serene'],
    ['😊 Soft Smile · Quiet satisfaction admiring fresh ink', 'an expression of quiet satisfaction and subtle awe, gazing softly at the fresh ink with a gentle, content smile', 'exp_smile'],
    ['😊 Soft Smile · Subtle playful half-smile over shoulder', 'a subtle, playful half-smile looking back over her shoulder toward the camera with quiet charisma', 'exp_smile'],
    ['😊 Soft Smile · Gentle knowing smirk', 'one eyebrow faintly arched with a faint, knowing smirk playing on her lips', 'exp_smile'],
    ['😊 Soft Smile · Candid genuine half-laugh', 'a spontaneous, genuine half-laugh breaking through her composure in an unposed behind-the-scenes moment', 'exp_smile'],
    ['😊 Soft Smile · Warm approachable smile', 'a warm, naturally disarming smile with soft crinkles around the eyes conveying comfort and joy', 'exp_smile'],
    ['🔥 Fierce & Direct · Fierce direct gaze with grounded intensity', 'a fierce, unwavering direct gaze looking straight into the lens with magnetic self-possession and strength', 'exp_fierce'],
    ['🔥 Fierce & Direct · Candid soft breath caught mid-exhale', 'a candid, unstaged expression caught mid-breath with relaxed facial symmetry and soft temple lines', 'exp_fierce'],
    ['🔥 Fierce & Direct · Cool unbothered editorial aloofness', 'a cool, nonchalant high-fashion editorial expression with an unbothered, poised demeanor', 'exp_fierce'],
    ['🔥 Fierce & Direct · Subtle intrigued side-glance', 'an intrigued, curious side-glance watching the artist\'s gloved fingers work with quiet fascination', 'exp_fierce'],
    ['🔥 Fierce & Direct · Poised radiant confidence', 'a glowing, poised expression radiating renewed personal confidence and bodily self-assurance', 'exp_fierce'],
    ['🔥 Fierce & Direct · Calm steady profile composure', 'a calm, steady expression held in profile, chin slightly lifted with relaxed neck muscles', 'exp_fierce'],
    ['🔥 Fierce & Direct · Intimate tactile focus', 'eyes cast softly downward toward the placement area, attentive to the sensory feeling on her skin', 'exp_fierce'],
    ['🔥 Fierce & Direct · Bold defiant elegance', 'a bold, unapologetic expression with raised chin, relaxed lips, and an empowered, modern aura', 'exp_fierce'],
    ['🔥 Fierce & Direct · Quiet introspective reverie', 'lost in quiet introspective thought, eyes soft with gentle emotional clarity', 'exp_fierce']
  ]);

  const tattooModelPoses = expandOpts([
    ['🧍 Seated & Low Stool · Seated curved spine with head gently tilted forward', 'seated upright on a low backless stool with relaxed posture, head gently tilted forward and to the side, elongating the neck and collarbone in a calm, contemplative moment', 'pose_seated'],
    ['🧍 Seated & Low Stool · Leaning forward resting forearms on knees', 'leaning forward with forearms resting casually on her knees, curving the spine to stretch the back canvas and highlight tattoo geometry', 'pose_seated'],
    ['🧍 Seated & Low Stool · Admiring tattoo reflection in antique brass handheld mirror', 'turning her head over her bare shoulder, looking with a subtle candid smile into a small antique brass handheld mirror to inspect the fresh ink', 'pose_seated'],
    ['🧍 Seated & Low Stool · Head tilted down exposing crown, nape and spine', 'seated with head tilted deeply down toward her chest, chin tucked in contemplation, curving the cervical spine to fully display the nape, upper vertebrae, and shoulder tattoo', 'pose_seated'],
    ['🧍 Seated & Low Stool · Seated curled forward with elbows on knees, head bowed', 'seated on the studio bench bent forward with elbows on knees and head bowed down, quiet contemplative posture highlighting spine and neck ink', 'pose_seated'],
    ['🧍 Seated & Low Stool · Perched sideways on edge of stool with one arm resting on knee', 'perched on the edge of the backless stool turned sideways, one forearm resting across her knee, head angled away from the camera to reveal ribcage and waist contours in clean silhouette', 'pose_seated'],
    ['🛋️ Reclined & Bent · Reclining on black leather studio examination bench', 'reclining comfortably on a sleek black leather studio examination bench with one arm resting loosely above her head, body curved naturally', 'pose_reclined'],
    ['🛋️ Reclined & Bent · Bent down forward at waist displaying full back & ribcage', 'bent down forward at the waist with hands resting on shins, flattening the back and stretching the ribcage to clearly display tattoo geometry and muscle contour', 'pose_reclined'],
    ['🛋️ Reclined & Bent · Kneeling bent forward with forearms on leather bench', 'kneeling on the floor bent forward with forearms resting across the studio leather bench, spine arched gracefully to display flank and back ink', 'pose_reclined'],
    ['🚶 Standing Posture · Standing 3/4 profile beside natural window light', 'standing in a graceful 3/4 profile beside a tall sunlit studio window, torso angled softly with one hand resting naturally on her hip', 'pose_standing'],
    ['🚶 Standing Posture · Standing with chin tilted down looking up through lashes', 'standing with chin angled down toward collarbone while gazing upward through dark eyelashes, creating an intimate, moody portrait angle', 'pose_standing'],
    ['🚶 Standing Posture · Standing in lateral profile resting one hand on artist stool', 'standing in pure lateral silhouette beside the stainless steel workstation, one hand resting on the artist\'s hydraulic stool, head turned away looking toward the industrial loft window', 'pose_standing'],
    ['🙈 Turned Away · Turned sideways looking away with hand shielding face', 'turned sideways in profile looking away from the camera into the scene, with one hand casually raised to her temple or forehead to naturally shield her face so her facial features are not visible, showcasing her body art, posture, and silhouette', 'pose_concealed'],
    ['🙈 Turned Away · Turned sideways facing away with hair falling forward hiding face', 'standing in side-profile turned away from the camera looking into the background, with her hair falling forward to naturally and completely conceal her face from view, focusing optical clarity on her tattoo and figure', 'pose_concealed'],
    ['🙈 Turned Away · Turned sideways in profile looking away from camera', 'standing or seated turned sideways in profile looking away from the camera into the setting, her head turned away so her face is not visible, maintaining her natural hair styling while showcasing her tattoo placement and posture', 'pose_concealed'],
    ['🙈 Turned Away · Reclining sideways on tattoo bench with arm draped overhead & gaze away', 'reclining in lateral profile on the black examination bench with one arm draped gracefully overhead, head turned away into the moody studio backdrop, highlighting flank and ribcage contours', 'pose_concealed'],
    ['🙈 Turned Away · Seated sideways on examination bench with torso twisted away', 'seated sideways on the edge of the leather bench with legs crossed, upper torso twisted subtly away into the setting, displaying collarbone and upper shoulder blade ink', 'pose_concealed'],
    ['🙈 Turned Away · Leaning sideways against studio wall looking away', 'leaning her side shoulder and arm against the studio wall, body held in clean lateral profile with head turned away from the camera, highlighting spine and shoulder canvas', 'pose_concealed'],
    ['🙈 Turned Away · Kneeling sideways on studio mat with hands on thighs looking away', 'kneeling upright in side profile on a leather studio cushion with hands resting on thighs, head turned away into the ambient room light, highlighting anatomical curves and delicate ink', 'pose_concealed'],
    ['🙈 Turned Away · Standing in lateral stride pausing mid-step gazing away', 'standing in side-profile mid-stride between tattoo passes, body facing laterally with head turned away into the studio setting, emphasizing posture and dermal placement', 'pose_concealed'],
    ['🙈 Turned Away · Seated sideways on bench hugging knees to chest looking away', 'seated sideways on the leather bench drawing her knees loosely toward her chest, arms wrapped around shins while her head is turned away into the atmospheric studio shadow', 'pose_concealed']
  ]);

  const tattooCameras = expandOpts([
    ['🔍 Macro · Extreme 100mm f/2.8 Close-Up & Dermal Pores', 'an extreme macro close-up shot with a 100mm f/2.8 Macro lens, focusing with razor-sharp fidelity on the individual tattoo lines, microscopic ink stippling, and natural skin pore texture, with creamy shallow depth-of-field falloff', 'macro'],
    ['🔍 Macro · Ultra-Macro 2:1 on Single-Needle Precision', 'an extreme 2:1 ultra-macro lens perspective capturing individual skin pores, microscopic pigment stipples, and razor-sharp single-needle line edges with microscopic depth', 'macro'],
    ['🔍 Macro · High-Angle Downward Anatomical Crop', 'a high-angle top-down macro detail crop looking directly down at the anatomical contour and tattoo placement', 'macro'],
    ['🔍 Macro · Top-Down 90° Flat-Lay Architectural Crop', 'a clinical, geometric top-down 90-degree overhead angle looking squarely down at the anatomical placement and skeletal contour', 'macro'],
    ['🔍 Macro · Flush 90° Profile Along Body Curvature', 'a flush 90-degree side-profile macro angle aligned squarely with the anatomical plane of the body, capturing the silhouette of the tattooed skin skimming against the studio background with micro-contrast precision', 'macro'],
    ['🔍 Macro · Split-Field Needle Grip & Model Profile', 'a lateral split-field perspective holding the tattoo machine grip in the side foreground and the model\'s elegant side profile in the midground both with razor clarity', 'macro'],
    ['👤 Portrait · Intimate 3/4 Beauty Framing (85mm f/1.4)', 'an intimate 3/4 beauty portrait shot on an 85mm f/1.4 lens, keeping the model\'s candid facial profile softly visible in creamy bokeh while the tattoo on her bare skin is rendered with tack-sharp clarity', 'portrait'],
    ['👤 Portrait · 105mm f/1.4 Art Prime Intimate Framing', 'shot on a 105mm f/1.4 telephoto prime wide open, isolating the model\'s collarbone and tattoo in tack-sharp focus with buttery, painterly background bokeh', 'portrait'],
    ['👤 Portrait · 50mm f/1.2 Candid Eye-Level Balance', 'a classic 50mm normal lens perspective at eye level, presenting natural human eye proportions without optical compression or wide distortion', 'portrait'],
    ['👤 Portrait · Tight Beauty Crop (Lips, Jaw & Clavicle)', 'a tight vertical crop framing the model\'s parted lips, sculpted jawline, and the delicate tattoo resting on the collarbone below', 'portrait'],
    ['👤 Portrait · Side-Profile Silhouette with Backlit Rim', 'a crisp side-profile camera angle capturing the contour of the skin rim-lit against soft background daylight, highlighting fine dermal texture and ink contrast', 'portrait'],
    ['👤 Portrait · Sideways Profile with Hand Shielding Face', 'a side-profile camera angle where the model is turned sideways looking away from the camera into the setting, with one hand casually raised to her temple or forehead to shield and conceal her face so her facial features are completely hidden, drawing full optical focus to her tattoo placement, bare skin contour, and hair silhouette', 'portrait'],
    ['📐 Low Rake · Glancing Sidelight Across Skin Topography', 'a low-angle glancing raking camera perspective skimming across the curve of the skin, capturing the light reflection glinting off the ointment sheen and revealing the subtle physical topography of the skin', 'rake'],
    ['📐 Low Oblique · Skimming Clavicle Bone & Ribcage', 'a low oblique raking side-angle skimming across the clavicle bone and ribcage from the side, accentuating the physical topography of bare skin and fine-line tattoo ink', 'rake'],
    ['📐 Low Hip-Level · Upward Oblique Torso Angle', 'a low hip-level oblique camera angle looking upward along the curve of the torso, emphasizing tall posture, clavicle bone lines, and ink flow', 'rake'],
    ['📐 Dutch Angle · Dynamic Tension & Specular Highlights', 'a stylish low-angled Dutch tilt perspective skimming across the skin, capturing dynamic diagonal lines and glancing specular highlights off ointment', 'rake'],
    ['📐 High-Rake · Downward Diagonal Across Shoulder & Flank', 'a high-angled raking downward camera view from the side, looking diagonally across the shoulder and flank to showcase tattoo alignment and authentic skin sheen', 'rake'],
    ['📐 Over-Armrest · Intimate Bench-Level Beauty Crop', 'an intimate side-profile crop framed just above the leather studio bench armrest, holding the model\'s poised neckline and ink placement in tack-sharp focus with soft ambient room falloff', 'rake'],
    ['📸 Artist POV · Past Gloved Knuckles Toward Needle', 'an intimate over-the-shoulder perspective looking past the black-gloved knuckles of the artist directly toward the tattooed skin surface', 'artist_pov'],
    ['📸 Split-Diopter · Tack-Sharp Inking Hand & Model Profile', 'a split-diopter optical framing holding both the artist\'s gloved hand in extreme foreground and the model\'s profile in the background simultaneously tack-sharp', 'artist_pov'],
    ['📸 Handheld Mirror · Antique Brass Secondary Angle POV', 'a creative framing capturing the tattoo seen clearly reflected through a small antique brass handheld mirror tilted toward the camera', 'artist_pov'],
    ['📸 Tray Framing · Foreground Ink Caps & Stencil Bokeh', 'a low perspective framed through the blurred silhouettes of tattoo ink caps and stencil bottles on the stainless steel tray in the immediate foreground', 'artist_pov'],
    ['📸 Over-Shoulder · Turned Sideways with Hair Concealing Face', 'a cinematic side-profile perspective capturing the model turned sideways facing away into the background, her thick hair falling forward naturally to completely obscure her face from the lens, framing the body art, anatomical curves, and environment with zero facial exposure', 'artist_pov'],
    ['🎬 Wide · 2.39:1 Anamorphic Studio Horizon', 'an anamorphic 2.39:1 widescreen framing with horizontal oval bokeh flares and rich cinematic studio atmosphere framing the model\'s silhouette', 'studio_wide'],
    ['🎬 Wide · 35mm Photojournalistic Documentary Snapshot', 'a natural 35mm photojournalism angle capturing the studio environment, natural ambient motion blur, and spontaneous unposed tattoo session reality', 'studio_wide'],
    ['🎬 Wide · 50mm Editorial Medium Crop with Drapes', 'a high-fashion editorial medium shot with a 50mm f/1.2 lens, balancing the crisp detail of the body art with the model\'s elegant posture and draped garment context', 'studio_wide'],
    ['🎬 Wide · 35mm Side Silhouette in Industrial Daylight', 'a photojournalistic 35mm wide side-profile angle placing the model in natural side silhouette beside the floor-to-ceiling industrial window, bathed in soft side daylight', 'studio_wide'],
    ['🎬 Wide · Model Turned Away into Ambient Loft Scene', 'a side-profile camera angle capturing the model turned sideways looking away from the camera into the setting, her head turned away into the background so her face is not visible to the lens, retaining her natural hairstyle and focusing optical clarity on her body art placement, skin contour, and silhouette', 'studio_wide']
  ]);

  const tattooLightings = expandOpts([
    ['☀️ Natural Daylight · Tactile glancing window sidelight revealing skin topography', 'soft, tactile natural daylight streaming from an adjacent window at a low glancing angle, skimming across the skin surface to cast micro-shadows that accentuate both the tattoo line precision and authentic skin pores', 'lighting_daylight'],
    ['⚡ Direct Flash & Rim · Direct on-camera editorial flash with crisp specular highlights', 'a crisp on-camera direct flash snapshot aesthetic, producing sharp specular gleams on the ointment gloss, bold contrast, and pristine skin clarity without shadows', 'lighting_flash'],
    ['⚡ Direct Flash & Rim · Warm golden hour rim light & soft sunlit halo', 'warm late-afternoon golden hour sunlight wrapping around the curve of the body as a luminous rim light, illuminating fine peach fuzz and delicate ink lines', 'lighting_flash'],
    ['🌇 Warm Amber · Moody boutique tattoo studio interior', 'atmospheric indoor boutique tattoo studio lighting, with warm vintage Edison filament sconces, exposed brick textures in the background, and a focused cool LED task light illuminating the tattooed skin', 'lighting_warm'],
    ['🌇 Warm Amber · Diffused commercial beauty studio softbox', 'large octa-softbox studio lighting creating perfectly even, soft, flattering wrap-around illumination with neutral skin tones and zero harsh hot spots', 'lighting_warm'],
    ['☀️ Natural Daylight · Overhead diffused skylight in minimalist loft', 'clean even overhead skylight wrapping naturally over shoulders and collarbones with crisp zero-glare ink readability', 'lighting_daylight'],
    ['🌇 Warm Amber · Low-key chiaroscuro single hard beam', 'dramatic sculpted single hard light carving sharp ink contrast across bare collarbone while background falls into velvet shadow', 'lighting_warm'],
    ['☀️ Natural Daylight · Soft overcast exterior porch light', 'calm cloud-diffused daylight delivering velvety neutral skin undertones and delicate crisp fine-line clarity', 'lighting_daylight'],
    ['⚡ Direct Flash & Rim · Cool studio LED task ring + warm room bokeh', 'crisp clinical artist-lamp brightness isolated precisely on fresh ink contrasted by deep warm amber loft ambience behind', 'lighting_flash']
  ]);

  const tattooFilmFeels = expandOpts([
    ['💎 100MP RAW · Ultra-sharp modern 100MP digital RAW clarity', 'ultra-crisp medium-format digital sensor rendering with extreme resolution, perfect edge micro-contrast, and clean neutral color science', 'film_digital'],
    ['🎞️ Portra 400 · Kodak Portra 400 fine organic film grain', 'warm analog 35mm film aesthetic with subtle organic grain, gentle highlight roll-off, and flattering skin tone reproduction', 'film_portra'],
    ['🎬 Muted Palette · Muted editorial high-fashion palette', 'sophisticated desaturated tones with deep blacks, soft muted highlights, and focused editorial contrast', 'film_editorial'],
    ['🎬 Muted Palette · Rich high-contrast monochrome black & white', 'striking fine-art black and white conversion with silver halide tonal gradation, deep velvety blacks, and luminous skin highlights', 'film_editorial'],
    ['🎞️ Tri-X 400 · Gritty classic documentary black & white', 'expressive high-grain Kodak Tri-X silver film texture ideal for raw in-session studio artistry', 'film_editorial'],
    ['🎞️ Cinestill 800T · Tungsten halation & cool studio shadows', 'subtle glowing halation around warm studio task sconces paired with deep moody teal-charcoal shadow contrast', 'film_portra'],
    ['💎 Leica M · Crisp micro-contrast documentary realism', 'subtle organic Leica rangefinder rendering balancing rich black ink density and authentic translucent skin', 'film_digital'],
    ['🎞️ Kodak Gold · Warm sunlit nostalgic studio glow', 'gentle golden analog warmth softening sharp black lines against luminous bronzed natural skin', 'film_portra']
  ]);

  const tattooOutputFormats = expandOpts([
    ['Single finished macro portrait', 'single', 'General', 'One single high-resolution photorealistic image'],
    ['Collage / Multi-Panel Grid', 'collage', 'General', 'Tailor-made 2×2, 2×3, 1×3 triptych, or 4-shot tattoo progression']
  ]);

  const tattooAspects = expandOpts([
    ['Vertical 9:16 · Stories / Reels portrait', 'vertical 9:16 aspect ratio composition framed for full mobile screens'],
    ['Portrait 4:5 · Instagram standard feed', 'vertical 4:5 portrait aspect ratio composition with balanced top and bottom margins'],
    ['Classic 3:4 · Editorial photo portrait', 'classic 3:4 vertical editorial aspect ratio composition with refined portrait framing'],
    ['Square 1:1 · Balanced geometric feed', 'balanced 1:1 square aspect ratio composition centering the macro subject'],
    ['Landscape 3:2 · Cinematic horizontal', 'horizontal 3:2 cinematic aspect ratio framing the macro skin landscape and environment']
  ]);

  let tattooRoleMode = 'client'; // 'client' | 'artist'
  function syncTattooInteractionWithRole(ctx) {
    const opts = ctx.fields.tattooInteraction?.opts || [];
    if (opts.length) {
      const isArtistOpt = Boolean(ctx.values.tattooInteraction?.label?.includes('Model as Artist'));
      if (tattooRoleMode === 'artist' && !isArtistOpt) {
        const m = opts.find(o => o.label.includes('Model as Artist'));
        if (m) ctx.values.tattooInteraction = m;
      } else if (tattooRoleMode !== 'artist' && isArtistOpt) {
        const m = opts.find(o => !o.label.includes('Model as Artist'));
        if (m) ctx.values.tattooInteraction = m;
      }
    }
    if (tattooRoleMode === 'artist') {
      const pOpts = ctx.fields.tattooPose?.opts || [];
      const curPose = ctx.values.tattooPose;
      if (curPose && (curPose.cat === 'pose_reclined' || /admiring tattoo reflection|head tilted deeply down|kneeling sideways|hugging knees/i.test(curPose.label || ''))) {
        const safePose = pOpts.find(o => o.cat !== 'pose_reclined' && !/admiring tattoo reflection|head tilted deeply down|kneeling sideways|hugging knees/i.test(o.label || ''));
        if (safePose) ctx.values.tattooPose = safePose;
      }
    }
  }
  function sanitizeTattooArtist(text) {
    if (tattooRoleMode !== 'artist' || !text) return text;
    return text
      .replace(/\ban artist's gloved\b/gi, 'our female model (tattoo artist)\'s gloved')
      .replace(/\bthe artist's\b/gi, 'our female model (tattoo artist)\'s')
      .replace(/\bmale tattoo artist\b/gi, 'female model (tattoo artist)')
      .replace(/\bher bare nape and upper back ink canvas\b/gi, 'his forearm or shoulder ink canvas')
      .replace(/\bher swept-up hair\b/gi, 'his swept-up hair')
      .replace(/\bher tattoo\b/gi, "the male client's tattoo")
      .replace(/\bher body art\b/gi, "the male client's body art")
      .replace(/\bher ink\b/gi, "the male client's ink")
      .replace(/\bher bare nape\b/gi, "the male client's bare nape");
  }

  const col = {
    gridLayout: '2x2', packKey: 'tattoo_macro_context', hideBust: false, lockHair: true, lockOutfit: true,
    overlapHair: false, overlapOutfit: false, overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames'
  };

  const fields = {
    tattooPose: {
      label: () => (tattooRoleMode === 'artist' ? 'Model (Artist) Working Posture' : 'Model Pose & Posture'),
      opts: tattooModelPoses,
      def: 0,
      section: 'tattooSubjectSec',
      group: 'Model & Posture',
      filterOpts: (opts) => tattooRoleMode === 'artist'
        ? opts.filter(o => o.cat !== 'pose_reclined' && !/admiring tattoo reflection|head tilted deeply down|kneeling sideways|hugging knees/i.test(o.label))
        : opts
    },
    tattooExpression: { label: () => (tattooRoleMode === 'artist' ? 'Artist Expression & Focus' : 'Model Facial Expression'), opts: tattooExpressions, def: 0, section: 'tattooSubjectSec', group: 'Model & Posture' },
    outfitCategory: { label: 'Ensemble Outfit Family', opts: OUTFIT_FAMILIES, def: 0, section: 'tattooSubjectSec', group: 'Wardrobe & Apparel', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = outfit.find(x => x.cat === o.text || x.label.toLowerCase().includes(o.text)); if (m) ctx.values.outfit = m; } } },
    outfit: { label: 'Full Outfit Ensemble (Dresses, Casual, Streetwear, Sets)', opts: outfit, def: 0, section: 'tattooSubjectSec', group: 'Wardrobe & Apparel', filterOpts: (opts, ctx) => { const c = ctx.values.outfitCategory?.text; return (!c || c === 'all') ? opts : opts.filter(o => o.cat === c || o.label.toLowerCase().includes(c)); } },
    topCategory: { label: 'Top Piece Category', opts: TOP_FAMILIES, def: 0, section: 'tattooSubjectSec', group: 'Two-Piece Separates', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = topPieces.find(x => x.cat === o.text); if (m) ctx.values.topPiece = m; } } },
    topPiece: { label: 'Top Garment (Tees, Shirts, Sweaters, Tops)', opts: topPieces, def: 0, section: 'tattooSubjectSec', group: 'Two-Piece Separates', categoryField: 'topCategory' },
    bottomCategory: { label: 'Bottom Piece Category', opts: BOTTOM_FAMILIES, def: 0, section: 'tattooSubjectSec', group: 'Two-Piece Separates', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = bottomPieces.find(x => x.cat === o.text); if (m) ctx.values.bottomPiece = m; } } },
    bottomPiece: { label: 'Bottom Garment (Jeans, Trousers, Skirts, Shorts)', opts: bottomPieces, def: 0, section: 'tattooSubjectSec', group: 'Two-Piece Separates', categoryField: 'bottomCategory' },
    midriffStyling: { label: 'Waistline & Midriff Styling', opts: midriffStylings, def: 0, section: 'tattooSubjectSec', group: 'Two-Piece Separates' },
    tattooHairCategory: { label: `Haircut Family Filter (${hair.length}+ styles)`, opts: HAIR_FAMILIES, def: 0, section: 'tattooSubjectSec', group: 'Haircut & Styling', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = hair.find(x => x.cat === o.text); if (m) ctx.values.tattooHair = m; } } },
    tattooHair: { label: 'Haircut & Hair Styling', opts: hair, def: 0, section: 'tattooSubjectSec', group: 'Haircut & Styling', categoryField: 'tattooHairCategory', fullWidth: true },
    tattooHairFaceCoverage: { label: '% of face behind hair (veil coverage)', opts: hairFaceCoverageOpts, def: 0, section: 'tattooSubjectSec', group: 'Haircut & Styling' },
    tattooFaceObfuscMode: { label: 'Face concealment method', opts: faceObfuscModeOpts, def: 0, section: 'tattooSubjectSec', group: 'Haircut & Styling', fineTune: true },

    tattooPlacement: { label: () => (tattooRoleMode === 'artist' ? "Male Client's Tattoo Placement Zone" : 'Anatomical Body Placement'), opts: tattooPlacements, def: 0, section: 'tattooPlacementSec', group: 'Anatomical Placement', fullWidth: true },
    tattooSecondaryPlacement: { label: () => (tattooRoleMode === 'artist' ? "Male Client's Secondary Placement" : 'Secondary / Dual Placement Layer'), opts: tattooSecondaryPlacements, def: 0, section: 'tattooPlacementSec', group: 'Anatomical Placement', fineTune: true },
    tattooContour: { label: 'Skeletal Contour & Alignment', opts: tattooContourFlows, def: 0, section: 'tattooPlacementSec', group: 'Anatomical Placement', fineTune: true },
    tattooSkinSensory: { label: 'Skin Canvas & Pore Detail', opts: tattooSkinSensories, def: 0, section: 'tattooPlacementSec', group: 'Anatomical Placement' },

    tattooMotifCategory: { label: 'Motif Family Filter', opts: tattooMotifCategories, def: 0, section: 'tattooArtSec', group: 'Tattoo Art & Technique', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = tattooMotifs.find(x => x.cat === o.text); if (m) ctx.values.tattooMotif = m; } } },
    tattooMotif: { label: 'Curated Tattoo Motif', opts: tattooMotifs, def: 0, section: 'tattooArtSec', group: 'Tattoo Art & Technique', categoryField: 'tattooMotifCategory', fullWidth: true },
    tattooStyle: { label: 'Technique & Line Weight', opts: tattooStyles, def: 0, section: 'tattooArtSec', group: 'Tattoo Art & Technique' },
    tattooScale: { label: 'Tattoo Scale & Density', opts: tattooScales, def: 0, section: 'tattooArtSec', group: 'Tattoo Art & Technique', fineTune: true },

    tattooFreshness: { label: () => (tattooRoleMode === 'artist' ? "Male Client's Ink Stage / Freshness" : 'Tattoo Freshness & Skin State'), opts: tattooFreshnesses, def: 0, section: 'tattooSessionSec', group: 'Session & Skin State' },
    tattooInteraction: {
      label: () => (tattooRoleMode === 'artist' ? 'Artist-on-Client Ink Action' : 'Artist Interaction & Process'),
      opts: tattooInteractions,
      def: 0,
      section: 'tattooSessionSec',
      group: 'Session & Skin State',
      filterOpts: (opts) => tattooRoleMode === 'artist'
        ? opts.filter(o => /Model as Artist/i.test(o.label))
        : opts.filter(o => !/Model as Artist/i.test(o.label))
    },
    tattooLocationCategory: { label: 'Location Family Filter', opts: tattooLocationCategories, def: 0, section: 'tattooSessionSec', group: 'Location & Atmosphere', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = tattooLocations.find(x => x.cat === o.text); if (m) ctx.values.tattooLocation = m; } } },
    tattooLocation: { label: 'Shoot Location & Setting', opts: tattooLocations, def: 0, section: 'tattooSessionSec', group: 'Location & Atmosphere', categoryField: 'tattooLocationCategory', fullWidth: true },

    tattooCamera: { label: 'Macro Framing & Lens Angle', opts: tattooCameras, def: 0, section: 'tattooCameraSec', group: 'Optics & Lighting' },
    tattooLighting: { label: 'Lighting & Tactile Sidelight', opts: tattooLightings, def: 0, section: 'tattooCameraSec', group: 'Optics & Lighting' },
    tattooFilm: { label: 'Film Feel & Sensor Color Grade', opts: tattooFilmFeels, def: 0, section: 'tattooCameraSec', group: 'Optics & Lighting', fineTune: true },
    aspect: { label: 'Image Aspect Ratio', opts: tattooAspects, def: 0, section: 'tattooCameraSec', group: 'Optics & Lighting', fineTune: true },

    numImages: { label: 'Image Output Format', opts: tattooOutputFormats, def: 0, section: 'finish', group: 'Output Controls', rerenderOnChange: true }
  };

  const tattooPresets = [
    { id: 'backless-spine-reveal', title: 'Open Spine & Scapula Reveal', sub: 'Backless silk slip gown in boutique reformer Pilates studio', icon: '🗡️', wardrobeMode: 'ensemble', values: { tattooPlacement: tattooPlacements[5], tattooMotif: tattooMotifs[2], outfitCategory: OUTFIT_FAMILIES.find(x => x.text === 'tattoo') || OUTFIT_FAMILIES[0], outfit: outfit.find(x => x.cat === 'tattoo') || outfit[0], tattooPose: tattooModelPoses[9], tattooHair: hair.find(x => /high pony|updo|bun/i.test(x.label)) || hair[0], tattooLocationCategory: tattooLocationCategories.find(x => x.text === 'gym') || tattooLocationCategories[0], tattooLocation: tattooLocations.find(x => x.cat === 'gym') || tattooLocations[0] } },
    { id: 'botanical-clavicle', title: 'Botanical Clavicle Whisper', sub: 'French bob & ribbed crop tank in Soho industrial loft', icon: '🌿', wardrobeMode: 'separates', values: { tattooPlacement: tattooPlacements[0], tattooMotif: tattooMotifs[0], topPiece: topPieces.find(x => /ribbed/i.test(x.label)) || topPieces[0], bottomPiece: bottomPieces.find(x => /denim cutoff/i.test(x.label)) || bottomPieces[0], tattooHair: hair.find(x => /Chin-length French bob/i.test(x.label)) || hair[0], tattooLocation: tattooLocations[0] } },
    { id: 'sacred-mandala-ribs', title: 'Sacred Lotus Mandala Ribcage', sub: 'Side-swept waves & halter top in Mediterranean villa', icon: '🌸', wardrobeMode: 'separates', values: { tattooPlacement: tattooPlacements[1], tattooMotif: tattooMotifs[8], tattooStyle: tattooStyles[1], topPiece: topPieces.find(x => /halter/i.test(x.label)) || topPieces[0], bottomPiece: bottomPieces.find(x => /shorts/i.test(x.label)) || bottomPieces[0], tattooPose: tattooModelPoses[1], tattooHair: hair.find(x => /All hair swept to one side/i.test(x.label)) || hair[0], tattooLocation: tattooLocations[10], tattooCamera: tattooCameras[1] } },
    { id: 'celestial-crescent-spine', title: 'Celestial Sun & Moon Spine', sub: 'High messy topknot & backless slip on Manhattan rooftop', icon: '🌙', wardrobeMode: 'ensemble', values: { tattooPlacement: tattooPlacements[5], tattooMotif: tattooMotifs[13], tattooStyle: tattooStyles[1], tattooFreshness: tattooFreshnesses[3], outfit: outfit.find(x => /cowl-back silk slip|backless.*slip|backless.*gown/i.test(x.label)) || outfit.find(x => x.cat === 'tattoo') || outfit[0], tattooPose: tattooModelPoses[3], tattooHair: hair.find(x => /Loose topknot/i.test(x.label)) || hair[0], tattooLocation: tattooLocations[32], tattooLighting: tattooLightings[2] } },
    { id: 'sanskrit-shanti-sternum', title: 'Devanagari "Shanti" Sternum', sub: 'Chignon updo in Rajasthani heritage haveli', icon: '🕉️', wardrobeMode: 'separates', values: { tattooPlacement: tattooPlacements[7], tattooMotif: tattooMotifs[18], topPiece: topPieces.find(x => /bralette|bandeau/i.test(x.label)) || topPieces[0], tattooHair: hair.find(x => /Chignon/i.test(x.label)) || hair[0], tattooLocation: tattooLocations[9], tattooLighting: tattooLightings[3] } },
    { id: 'micro-monarch-wrist', title: 'Micro-Realism Monarch Wrist', sub: 'Bottleneck curtain bangs & ponytail in Victorian conservatory', icon: '🦋', wardrobeMode: 'separates', values: { tattooPlacement: tattooPlacements[8], tattooMotif: tattooMotifs[24], tattooStyle: tattooStyles[2], tattooFreshness: tattooFreshnesses[3], topPiece: topPieces.find(x => /crop/i.test(x.label)) || topPieces[0], tattooPose: tattooModelPoses[2], tattooHair: hair.find(x => /bottleneck curtain bangs/i.test(x.label)) || hair[0], tattooLocation: tattooLocations[24] } },
    { id: 'crimson-nape-olive', title: 'Crimson Single-Needle Nape', sub: 'French twist updo in moody artisan atelier', icon: '🔴', wardrobeMode: 'separates', values: { tattooPlacement: tattooPlacements[2], tattooMotif: tattooMotifs[1], tattooStyle: tattooStyles[4], topPiece: topPieces.find(x => /strapless|halter|tank/i.test(x.label)) || topPieces[0], tattooHair: hair.find(x => /French twist/i.test(x.label)) || hair[0], tattooLocation: tattooLocations[1], tattooLighting: tattooLightings[3] } },
    { id: 'sinuous-snake-scapula', title: 'Sinuous Serpent Scapula', sub: 'Textured bixie cut on brutalist concrete terrace', icon: '🐍', wardrobeMode: 'separates', values: { tattooPlacement: tattooPlacements[6], tattooMotif: tattooMotifs[35], topPiece: topPieces.find(x => /backless|tank/i.test(x.label)) || topPieces[0], tattooPose: tattooModelPoses[4], tattooHair: hair.find(x => /bixie/i.test(x.label)) || hair[0], tattooLocation: tattooLocations[34], tattooCamera: tattooCameras[2] } },
    { id: 'fluid-wave-ankle', title: 'Fluid Wave Ankle Wrap', sub: 'Wet-look comb-back & monokini by travertine pool', icon: '🌊', wardrobeMode: 'ensemble', values: { tattooPlacement: tattooPlacements[14], tattooMotif: tattooMotifs[34], tattooFreshness: tattooFreshnesses[3], outfit: outfit.find(x => /monokini/i.test(x.label)) || outfit[0], tattooPose: tattooModelPoses[1], tattooHair: hair.find(x => /comb-back/i.test(x.label)) || hair[0], tattooLocation: tattooLocations[16] } }
  ];
  let activeTattooPresets = tattooPresets;

  const sections = [
    { id: 'tattooSubjectSec', name: 'Model & Haircut', short: 'MODEL', icon: '✂', desc: 'Reference identity, model posture, haircut, and revealing wardrobe styling.', fields: ['tattooPose', 'tattooExpression', 'outfitCategory', 'outfit', 'topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling', 'tattooHairCategory', 'tattooHair', 'tattooHairFaceCoverage'], fineTuneFields: ['tattooFaceObfuscMode'] },
    { id: 'tattooPlacementSec', name: 'Placement & Skin', short: 'PLACEMENT', icon: '📍', desc: 'Select exact anatomical body placement and skin canvas details.', fields: ['tattooPlacement', 'tattooSkinSensory'], fineTuneFields: ['tattooSecondaryPlacement', 'tattooContour'] },
    { id: 'tattooArtSec', name: 'Motif & Ink Style', short: 'MOTIF', icon: '🖋️', desc: 'Curated tattoo motifs, line techniques, scale, and custom descriptions.', fields: ['tattooMotifCategory', 'tattooMotif', 'tattooStyle'], fineTuneFields: ['tattooScale'] },
    { id: 'tattooSessionSec', name: 'Session & Location', short: 'SESSION', icon: '⏱️', desc: 'Ointment gloss vs healed state, gloved artist interaction, and shoot location.', fields: ['tattooFreshness', 'tattooInteraction', 'tattooLocationCategory', 'tattooLocation'] },
    { id: 'tattooCameraSec', name: 'Camera & Macro Light', short: 'CAMERA', icon: '📷', desc: '100mm macro lenses, tactile glancing sidelight, and film grade.', fields: ['tattooCamera', 'tattooLighting'], fineTuneFields: ['tattooFilm', 'aspect'] },
    { id: 'finish', name: 'Finish & Controls', short: 'FINISH', icon: '✦', desc: 'Model reference preservation, 2×2 macro collage, and negative guidance.', fields: ['numImages'] }
  ];

  function buildPrompt(ctx) {
    const { values, val, checkState, getMoisture, getWardrobeMode, getCustomDirection, getExtraNegative, el } = ctx;
    const hairMoisture = getMoisture();
    const wardrobeMode = getWardrobeMode();
    const lines = [];
    const p = val('tattooPlacement'), secP = val('tattooSecondaryPlacement'), contour = val('tattooContour'), skinSensory = val('tattooSkinSensory');
    const m = val('tattooMotif'), s = val('tattooStyle'), f = val('tattooFreshness');
    const isHealedMatte = /healed|matte/i.test((values.tattooFreshness?.label || '') + ' ' + f) && !/day-three|three-day/i.test((values.tattooFreshness?.label || '') + ' ' + f);
    const w = wardrobeMode === 'separates'
      ? `a stylish two-piece separates ensemble featuring ${val('topPiece') || 'a minimalist white ribbed racerback crop tank top'} paired with ${val('bottomPiece') || 'high-waisted vintage wash denim cutoff shorts'}, with ${val('midriffStyling') || 'bare midriff with natural skin texture & subtle tone'}, leaving the tattoo placement completely unobstructed`
      : (val('outfit') || 'an ultra-thin black silk slip dress') + ', leaving the tattoo placement completely unobstructed';

    const pose = val('tattooPose'), rawExpr = val('tattooExpression');
    const covVal = val('tattooHairFaceCoverage'), covLbl = values.tattooHairFaceCoverage?.label || '';
    const tier = parseVeilTier(covLbl), hairVal = val('tattooHair'), hairArch = detectHairArchitecture(values.tattooHair, hairVal);
    const veilRule = getVeilRule(tier, hairArch);
    const cam = val('tattooCamera'), camStr = (values.tattooCamera?.label || '') + ' ' + cam, poseStr = (values.tattooPose?.label || '') + ' ' + pose;
    const hideRe = /shield\w*.*face|conceal\w*.*face|face.*hidden|hid\w*.*face|touching temple|face.*not visible|face.*turned away|turned.*looking away|gazing away|gaze.*away|turned.*away|sideways.*away|gazing.*distance/i;
    const isFaceHidden = hideRe.test(camStr) || hideRe.test(poseStr);
    const obfMode = values.tattooFaceObfuscMode?.text || 'none', hasObf = obfMode !== 'none' && obfMode !== 'hair_veil';
    const hideEyes = isFaceHidden || ['65_70', '80_85', '95_100'].includes(tier) || hasObf;
    const refDir = window.AfterglowRefPicker?.getPromptDirectives({ studio: 'tattoo', veilTier: tier, hideEyes, obfuscMode: obfMode });
    const isAiFace = refDir?.isAiFace;
    const cleanAi = (s) => isAiFace ? neutralizeHeritageForAiFace(s || '') : (s || '');
    const effPlacement = cleanAi(tattooRoleMode === 'artist' ? `on the male client's body (${p.replace(/\bher\b/gi, 'his').replace(/\bherself\b/gi, 'himself')})` : p);
    const effSkinSensory = cleanAi(skinSensory);

    let expr = hideEyes ? '' : (['40_45', '50'].includes(tier) ? rawExpr.replace(/both eyes/gi, 'her single uncovered eye').replace(/symmetrical/gi, 'asymmetric veiled').replace(/eye contact/gi, 'one-eyed gaze from behind the heavy hair curtain') : rawExpr);
    if (isAiFace && expr) expr = sanitizeForAiFace(expr);

    const numMode = val('numImages');
    const ov = (numMode === 'collage' && window.AfterglowCollages?.getOverlapOverrides)
      ? window.AfterglowCollages.getOverlapOverrides({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey) : {};

    if (isAiFace) {
      if (refDir?.frontLoadedSubject) lines.push(refDir.frontLoadedSubject);
      lines.push(`${refDir?.headerPrefix || 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER'} · FINE-LINE TATTOO BEAUTY EDITORIAL`);
    } else lines.push('REFERENCE-IMAGE GUIDED PORTRAIT · FINE-LINE TATTOO BEAUTY EDITORIAL');
    lines.push('', isAiFace ? 'PRIMARY SUBJECT & AI-GENERATED FACE:' : 'PRIMARY SUBJECT (REFERENCE IMAGE):');

    if (isAiFace) {
      refDir.primaryBullets.forEach(b => lines.push(b));
      if (veilRule?.primary) lines.push(veilRule.primary);
    } else {
      lines.push('• Strictly preserve the adult woman from the reference image as the sole female model in the frame.');
      if (!ov.hairDesc && window.AfterglowRefPicker?.isFeatureInherited('haircut')) lines.push('• Hairstyle & Silhouette (From Reference Photo): Strictly replicate and sculpt the exact hairstyle, haircut, length, and silhouette from the reference image.');
      const obfClause = buildObfuscClause(obfMode, hairArch, { hasPartner: tattooRoleMode === 'artist' || (numMode === 'collage' && window.AfterglowCollages?.isTwoPersonPack?.('tattoo', col.packKey)) });
      if (obfClause) lines.push('• ' + obfClause);
      if (isFaceHidden) lines.push('• Maintain her authentic Indian heritage features, warm skin tone, natural hair texture, and silhouette while respecting that her face is turned sideways looking away and not visible to the lens.');
      else if (tier === '95_100') lines.push('• Maintain her authentic Indian heritage features, warm skin tone, natural hair density, and silhouette while keeping 95–100% of her face frontally veiled behind a continuous, sleek, fine-tooth-combed glossy hair veil matched strictly to her haircut length + chin-tucked poise (ZERO visible eyes, ZERO eyebrows, ZERO nose, ZERO mouth).');
      else if (tier === '80_85') lines.push('• Maintain her authentic Indian heritage features, warm skin tone, natural hair density, and lower-chin/lip texture while hiding 80–85% of her upper face—ZERO visible eyeballs, ZERO pupils, ZERO eyebrows, ZERO bare forehead—beneath a continuous, fine-tooth-combed glossy front hair sheet matched to her haircut length + slight chin dip.');
      else if (tier === '65_70') lines.push('• Maintain her authentic Indian heritage features, warm skin tone, and hair density while hiding ~65–70% of her face (forehead, both eyebrows, nose bridge, and one full eye 100% unseen; zero open wide eyes) behind a sleek satin sweep + 3/4 chin dip.');
      else if (tier === '50' || tier === '40_45') lines.push('• Retain her recognizable Indian heritage identity on her exposed lower face and single uncovered eye, while keeping the opposite eye 100% hidden (ZERO covered eyeball visible) behind a continuous, sleek, fine-tooth-combed diagonal hair wave matched strictly to her haircut length.');
      else lines.push('• Retain her recognizable facial structure, authentic Indian heritage features, warm skin tone, and natural skin pores without airbrushing.');
      if (veilRule?.primary) lines.push(veilRule.primary);
      if (refDir?.hasAnyFeature) {
        const ex = numMode === 'collage' ? [...(col.overlapHair && col.hairKey !== 'keep' ? ['haircut'] : []), ...(col.overlapOutfit && col.outfitKey !== 'keep' ? ['wardrobe'] : []), ...(col.overlapGlasses && col.glassesKey !== 'keep' ? ['accessories'] : [])] : [];
        window.AfterglowRefPicker?.getSelectiveRefBullets?.(refDir, ['hairTexture', 'hairColor', 'wardrobe', 'makeup', 'accessories', 'pose', 'background'], ex).forEach(b => lines.push(b));
      }
    }
    const isExplicitWetCut = /\bwet\b|\bdamp\b|hydro|ocean-soaked|drenched|post-swim|wet-look/i.test((values.tattooHair?.label || '') + ' ' + hairVal);
    if (!isAiFace) lines.push('• Maintain her authentic natural Indian hair strand density and texture.');
    if (hairMoisture === 'wet') lines.push('• Mandatory Soaked Wet Hair Physics: The female model\'s hair is thoroughly water-soaked and dripping wet—heavy wet hair ribbons clinging flush against her scalp, temples, and collarbone with glistening aquatic water sheen and zero dry fluffy flyaways.');
    else if (hairMoisture === 'damp') lines.push('• Damp Hair Physics: Evenly spray-misted damp hair texture with fine translucent water droplets and softly clumped organic strand separation.');
    else if (!isExplicitWetCut) lines.push('• Dry Blown-Out Hair Physics: Completely dry, airy natural hair with buoyant organic bounce, smooth separation, and zero wet clumping.');
    lines.push('');

    if (numMode === 'collage') {
      const tIntro = col.gridLayout === '2x3' ? 'Create one 6-frame 2×3 tattoo study contact sheet with strict model, ink geometry, and color grade continuity.'
        : col.gridLayout === 'triptych' ? 'Create one three-frame horizontal tattoo triptych with strict model and ink continuity.'
        : col.gridLayout === 'set' ? 'Create a cohesive four-image editorial set featuring varied angles of the same model and tattoo with identical line work.'
        : 'Create one 2×2 macro photography collage with four distinct detail crops and angles of the tattoo.';
      lines.push(tIntro);
      (window.AfterglowCollages?.getResolvedPanels('tattoo', col.packKey, col.gridLayout) || []).forEach(pl => lines.push(pl));
      const ovC = window.AfterglowCollages?.getOverlapLookClause?.({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey);
      if (ovC) lines.push(ovC);
      if (window.AfterglowCollages?.getContinuityLockClause) lines.push(window.AfterglowCollages.getContinuityLockClause(col.lockHair, col.lockOutfit));
      if (window.AfterglowCollages?.getBustFramingClause) lines.push(window.AfterglowCollages.getBustFramingClause(col.hideBust));
      lines.push('Maintain strict continuity of the model\'s identity, the exact tattoo geometry, and color grade across all panels.');
    } else lines.push('Create one finished high-fashion macro editorial photograph.');
    lines.push('');

    const packOv = (numMode === 'collage' && window.AfterglowCollages?.getPackOverrides) ? window.AfterglowCollages.getPackOverrides('tattoo', col.packKey) : { hasPlacement: false };
    lines.push(`Photorealistic high-fashion fine-line tattoo portrait focusing on an intricate tattoo ${packOv.hasPlacement ? 'placed as specified in the collage panels below' : effPlacement}.`);
    if (!packOv.hasPlacement && secP && secP !== 'none') lines.push(`Dual-placement accent: ${secP}.`);
    lines.push(`${packOv.hasPlacement ? 'Skin canvas' : `Anatomical alignment: ${contour}. Skin canvas`}: ${effSkinSensory}.`);
    lines.push(`The body art features ${m}, executed with ${s}. Scale: ${val('tattooScale')}.`);
    lines.push(`Tattoo condition & skin state: ${f}.`);

    const moistClause = hairMoisture === 'wet' ? ' Hair moisture: thoroughly water-soaked dripping wet hair ribbons with glistening aquatic water sheen.'
      : hairMoisture === 'damp' ? ' Hair moisture: evenly spray-misted damp strands with fine droplets and cool luster.'
      : (!isExplicitWetCut ? ' Hair moisture: completely dry, airy blown-out strands with zero wetness.' : '');
    const isRefPose = window.AfterglowRefPicker?.isFeatureInherited('pose'), isRefWard = window.AfterglowRefPicker?.isFeatureInherited('wardrobe'), isRefHair = window.AfterglowRefPicker?.isFeatureInherited('haircut'), isRefBg = window.AfterglowRefPicker?.isFeatureInherited('background');
    const rawPose = isRefPose ? window.AfterglowRefPicker.getInheritedFieldText('pose') : sanitizeTattooArtist(pose);
    const effPose = sanitizeHiddenFaceText(isAiFace && !isRefPose ? sanitizeForAiFace(rawPose) : rawPose, hideEyes, tier, obfMode);
    const safeCam = hideEyes ? sanitizeHiddenFaceText(cam, true, tier, obfMode) : cam;
    const effWardrobe = ov.outfitDesc ? `wearing ${ov.outfitDesc}` : (isRefWard ? window.AfterglowRefPicker.getInheritedFieldText('wardrobe') : `wearing ${w}`);
    const effHair = ov.hairDesc ? `${ov.hairLabel} (${ov.hairDesc})` : (isRefHair ? window.AfterglowRefPicker.getInheritedFieldText('haircut') : hairVal);
    const effLoc = isRefBg ? window.AfterglowRefPicker.getInheritedFieldText('background') : cleanAi(val('tattooLocation'));

    lines.push(`Model stance & styling: the female subject is ${effPose}, ${effWardrobe}. Haircut & styling: ${effHair}.${ov.glassesDesc ? ' Eyewear: ' + ov.glassesDesc + '.' : ''}${covVal ? ' Face-behind-hair veil: ' + covVal + ' (preserve base haircut silhouette intact).' : ''}${moistClause}`);
    if (expr) lines.push(`Model expression & attitude: ${expr}.`);
    if (covVal && tier !== 'auto') {
      lines.push('', 'HAIR VEIL DIRECTIVE (MANDATORY — STRICT FACIAL COVERAGE ENFORCEMENT):', `• Selected Tier: ${covLbl}`, `• Drape & Coverage: ${covVal}`, `• Strict Enforcement: ${veilRule?.strict || ''}`, `• Silhouette Integrity: Strictly keep the chosen haircut (${ov.hairLabel || (isRefHair ? 'the reference haircut' : (values.tattooHair?.label || 'selected style'))}) authentic in length, crown, and shape—integrate this cohesive veil cleanly without spawning mismatched loose strings.`, '');
    }

    const isArtistRole = tattooRoleMode === 'artist';
    const isTwoP = isArtistRole || (numMode === 'collage' && window.AfterglowCollages?.isTwoPersonPack?.('tattoo', col.packKey));
    const rawAct = val('tattooInteraction');
    const act = sanitizeTattooArtist(rawAct);
    const effActBase = (isTwoP && !isArtistRole && /solitary female model is alone/i.test(act)) ? 'close two-person tattoo studio session with the female model and male tattoo artist / partner as depicted in the collage panels' : act;
    const effAct = cleanAi(hideEyes ? sanitizeHiddenFaceText(effActBase, true, tier, obfMode) : effActBase);
    if (isArtistRole) {
      const isStandingMode = ctx.getPostureMode?.() === 'standing';
      lines.push(
        'DUAL-ROLE SCENE — MODEL AS TATTOO ARTIST (DEDICATED BLUEPRINT):',
        '• Practitioner Subject (Star of Frame): Our adult female model is the skilled tattoo artist leading the session, wearing sterile black nitrile gloves and studio-ready attire with her hair clear of the needle zone. Keep her face, hair, natural skin texture, and focused authentic expression clearly featured.',
        `• Client Subject (Canvas): A ${isStandingMode ? 'standing' : 'seated or reclined'} adult male client ${isStandingMode ? 'standing comfortably' : 'occupies the tattoo chair/bed'} presenting the requested placement area (forearm, shoulder, upper arm, or back); keep him secondary and naturally scaled relative to her.`,
        `• Male Client Placement & Ink Brief: ${(values.tattooPlacement?.label || 'forearm/shoulder').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').trim()} — ${(values.tattooMotif?.label || 'fine-line botanical motif').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').trim()}.`
      );
      const rn = (ctx.getRoleNote?.() || '').trim();
      if (rn) lines.push(`• Male Client Note: ${rn}`);
    } else {
      const rn = (ctx.getRoleNote?.() || '').trim();
      if (rn) lines.push(`• Session Note: ${rn}`);
    }
    lines.push(`Session moment: ${effAct}. Shoot location & environment: ${effLoc}.`);
    lines.push(hasObf
      ? `Camera framing: deferred to active Face Privacy & Concealment directive above. Color grade & film feel: ${val('tattooFilm')}.`
      : `Camera direction & optics (MANDATORY CAMERA OVERRIDE — ignore reference photo's camera angle & crop; re-shoot from this exact position): ${safeCam}. Color grade & film feel: ${val('tattooFilm')}.`);
    lines.push(`Lighting & ambiance: ${val('tattooLighting')}.${val('aspect') ? ' Aspect ratio: ' + val('aspect') + '.' : ''}`);
    if (isFaceHidden) lines.push('Face Concealment & Occlusion: The model is turned sideways looking away from the camera with her face not visible to the lens (head turned away into the setting / shielded from view); zero direct facial features or front facial profile are visible.');
    if (getCustomDirection().trim()) lines.push('', 'ADDITIONAL INK & CREATIVE DIRECTION:', getCustomDirection().trim());

    const checks = [];
    if (hasObf) checks.push(`Apply strict face privacy (${(values.tattooFaceObfuscMode?.label || obfMode).replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim()}): facial features must remain concealed per chosen obfuscation method.`);
    if (isAiFace) checks.push('Synthesize a fresh, photorealistic, unique face autonomously with natural skin texture, visible pores, and authentic facial proportions; completely decoupled from reference facial identity.');
    else if (checkState.identity) checks.push('Preserve the same adult woman from the reference, retaining her recognizable facial identity, warm Indian skin tone, and authentic facial proportions.');
    if (checkState.skin) checks.push('Render authentic skin pores, delicate goosebumps, natural clavicle/rib shadows, and realistic dermal texture; zero plastic skin or waxy beauty filters.');
    if (checkState.retouch) checks.push(R.getSkinRealismBullet());
    if (checkState.body) checks.push(R.getBodyProportionBullet({ isAiFace, isTwoPerson: isTwoP }));
    checks.push(R.getHairRealismBullet({ moisture: hairMoisture }), R.getDocumentaryPhotoBullet());
    if ((isTwoP || /artist|needle|machine|stencil/i.test(effAct)) && R.getBimanualToolSpec) {
      const toolId = /stencil/i.test(effAct) ? 'stencil_pen' : (/wipe|green-soap/i.test(effAct) ? 'tattoo_wipe' : 'tattoo_machine');
      checks.push(R.getBimanualToolSpec(toolId, { pronoun: isArtistRole ? 'her' : 'his' }));
    }
    if (numMode === 'collage' && R.getMultiFrameRealismBullet) checks.push(R.getMultiFrameRealismBullet({ frameCount: col.gridLayout === '2x3' ? 6 : (col.gridLayout === 'triptych' ? 3 : 4), isSalon: false }));
    if (checkState.noText) checks.push('Strictly zero artificial text overlays, graphic watermarks, logo stamps, or digital font typography.');
    checks.push('Subdermal single-needle micro-stippling with authentic skin pore integration, organic ink diffusion, and realistic physical dermal interaction.');

    lines.push('', 'TECHNICAL & REALISM PRESERVATIONS:');
    checks.forEach(c => lines.push(`• ${c}`));
    if (isAiFace && refDir?.closingMandate) lines.push('', refDir.closingMandate);

    const negs = ['secondary women, multiple women', 'blurry distorted tattoo lines, misspelled lettering', ...R.getAntiAiNegatives({ isAiFace, isTwoPerson: isTwoP, moisture: hairMoisture }), isHealedMatte ? 'fresh red inflammation, shiny oily bandage ointment gloss' : 'faded chalky washed-out ink when fresh ink requested'];
    if (isArtistRole) negs.push('female model seated as client, ungloved hands holding tattoo machine, tattoo appearing on wrong person, male artist replacing female model, missing male client');
    if (isAiFace && refDir?.negativeAdditions?.length) negs.push(...refDir.negativeAdditions);
    if (isFaceHidden) negs.push('visible front facial view, frontal eye contact, revealing turned-away face');
    negs.push(...getObfuscNegatives(obfMode));
    if (veilRule?.neg) negs.push(veilRule.neg);
    if (hairMoisture === 'wet') negs.push('dry hair, blown-out airy volume, static flyaways, dry un-clumped crown, cottony dryness');
    else if (hairMoisture === 'damp') negs.push('completely dry fluffy hair, static flyaways, frizzy bone dryness');
    else if (!isExplicitWetCut) negs.push('soaked wet hair, dripping hair, wet slicked scalp, waterlogged clumps');
    if (numMode === 'collage' && col.overlapGlasses && col.glassesKey === 'none') negs.push('eyeglasses, sunglasses, glasses, spectacles');
    if (numMode === 'collage' && window.AfterglowCollages?.getBustNegatives) negs.push(...window.AfterglowCollages.getBustNegatives(col.hideBust));
    if ((isTwoP || /artist|needle|machine|stencil/i.test(effAct)) && R.getToolNegatives) {
      const tIds = /stencil/i.test(effAct) ? ['stencil_pen'] : (/wipe|green-soap/i.test(effAct) ? ['tattoo_wipe'] : ['tattoo_machine']);
      negs.push(...R.getToolNegatives(tIds));
    }
    if (numMode === 'collage' && R.getMultiFrameNegatives) negs.push(...R.getMultiFrameNegatives({ isSalon: false }));
    if (getExtraNegative().trim()) negs.push(getExtraNegative().trim());

    lines.push('', 'AVOID / NEGATIVE GUIDANCE:');
    dedupeNegatives(negs).forEach(n => lines.push(`• ${n}`));

    const isCollage = numMode === 'collage';
    el('btnSingleMode')?.classList.toggle('active', !isCollage);
    el('btnLookbookMode')?.classList.toggle('active', isCollage);

    const moistMap = { dry: 'Dry & Blown-out', damp: 'Damp / Misted', wet: 'Soaked Wet' };
    const summaryTags = [
      { label: 'Placement', value: values.tattooPlacement?.label || '' },
      { label: 'Motif', value: values.tattooMotif?.label || '' },
      { label: 'Moisture', value: moistMap[hairMoisture] || 'Dry' },
      { label: 'Haircut', value: values.tattooHair?.label || '' },
      { label: 'Location', value: values.tattooLocation?.label || '' }
    ];
    const fieldStatus = {};
    const mark = (id, status, reason, source, extra) => { if (ctx.fields?.[id]) fieldStatus[id] = extra ? { status, reason, source, ...extra } : { status, reason, source }; };
    if (wardrobeMode === 'separates') {
      mark('outfit', 'ignored', 'Separates mode active', 'wardrobe');
      mark('outfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
    } else {
      ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
    }
    if (isCollage) {
      mark('tattooPose', 'rewritten', 'Panel-driven in Collage Director', 'collage', { targetSection: 'finish' });
      mark('tattooExpression', 'rewritten', 'Panel-driven in Collage Director', 'collage', { targetSection: 'finish' });
      if (col.overlapHair && col.hairKey !== 'keep') {
        const effLbl = ov.hairLabel || window.AfterglowCollages?.COLLAGE_UPLOADED_HAIRS?.[col.hairKey]?.label || col.hairKey;
        ['tattooHair', 'tattooHairCategory'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Haircut selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.overlapOutfit && col.outfitKey !== 'keep') {
        const effLbl = window.AfterglowCollages?.COLLAGE_UPLOADED_OUTFITS?.[col.outfitKey]?.label || col.outfitKey;
        ['outfit', 'outfitCategory', 'topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Outfit selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.hideBust) mark('tattooCamera', 'rewritten', 'Modest above-collarbone crop (Hide Bust)', 'collage', { targetSection: 'finish' });
    }
    if (fieldStatus.tattooHair?.status !== 'overridden') {
      if (hairMoisture === 'wet') mark('tattooHair', 'rewritten', 'Soaked wet hair physics applied', 'moisture');
      else if (hairMoisture === 'damp') mark('tattooHair', 'rewritten', 'Damp misted texture applied', 'moisture');
    }
    if (isFaceHidden) mark('tattooExpression', 'ignored', 'Face concealed by pose/angle', 'veil');
    if (window.AfterglowRefPicker?.isFieldLocked) {
      Object.keys(ctx.fields || {}).forEach(id => {
        if (window.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
      });
    }
    return { text: lines.join('\n').replace(/\n{3,}/g, '\n\n'), wordCountSuffix: 'Tattoo Studio', summaryTags, fieldStatus };
  }

  window.AfterglowEngine.createStudio({
    id: 'tattoo',
    studioLabel: 'Tattoo Studio',
    globalName: 'AfterglowTattoo',
    storageKey: 'afterglow_tattoo_v1',
    historyKey: 'afterglow_tattoo_hist_v1',
    exportSlug: 'tattoo',
    downloadFilename: 'afterglow-tattoo-prompt.txt',
    defaultRatio: '9:16',
    ratios: ['9:16', '4:5', '3:4', '1:1', '3:2'],
    defaultWardrobeMode: 'separates',
    modeToggle: { idA: 'btnSingleMode', labelA: 'Single shot', idB: 'btnLookbookMode', labelB: '✦ 2×2 Macro Collage' },
    roleToggle: {
      sectionId: 'tattooSessionSec',
      title: 'Who Is the Model?',
      desc: 'Main feature — capture her getting inked or working as the gloved tattoo artist.',
      getValue: () => tattooRoleMode,
      onSelect: (id, ctx) => {
        tattooRoleMode = id === 'artist' ? 'artist' : 'client';
        syncTattooInteractionWithRole(ctx);
      },
      options: [
        { id: 'client', label: '🖋️ Getting Inked', sub: 'Model is client' },
        { id: 'artist', label: '🧤 Model is Artist', sub: 'Inking male client' }
      ],
      clientNote: {
        label: () => (tattooRoleMode === 'artist' ? 'Male client note:' : 'Session note:'),
        placeholder: () => (tattooRoleMode === 'artist'
          ? 'Optional: describe the male client (age, arm/shoulder canvas, vibe)…'
          : 'Optional: describe artist framing, chair rest, or ink mood…')
      }
    },
    refSectionId: 'tattooSubjectSec',
    moistureSectionId: 'tattooSubjectSec',
    moistureAfterFieldId: 'tattooHairFaceCoverage',
    wardrobeSeparates: { sectionId: 'tattooSubjectSec', ensembleId: 'btnTattooEnsemble', ensembleLabel: '👗 Revealing Ensembles', separatesId: 'btnTattooSeparates', separatesLabel: '👚 Two-Piece Separates', desc: 'Choose full ensembles or two-piece separates (crop tops & denim shorts).' },
    sections,
    fields,
    formatCat: (c) => CATS[c] || (c.charAt(0).toUpperCase() + c.slice(1)),
    starterPresets: () => activeTattooPresets,
    finishChecks: [
      { id: 'identity', label: 'Preserve Reference Model Identity', checked: true },
      { id: 'skin', label: 'Authentic Skin Pores & Micro-Texture', checked: true },
      { id: 'retouch', label: 'Zero Airbrushing or Plastic Skin', checked: true },
      { id: 'body', label: 'Natural Anatomical Curvature', checked: true },
      { id: 'noText', label: 'Exclude Graphic Watermarks & Logos', checked: true }
    ],
    finishConfig: { hideDetailLevel: true, customDirLabel: 'Additional Ink & Creative Direction', customDirPlaceholder: 'e.g., silver rosewater mist on collarbone…', negLabel: 'Extra Exclusions (Negative)', negPlaceholder: 'e.g., heavy blowout lines, scarred skin…' },
    rerenderFieldIds: new Set(['numImages']),
    serializeState: () => ({ col, tattooRoleMode }),
    deserializeState: (o) => {
      if (o.tattooRoleMode === 'artist' || o.tattooRoleMode === 'client') tattooRoleMode = o.tattooRoleMode;
      if (o.col) Object.assign(col, { gridLayout: o.col.g || o.col.gridLayout || '2x2', packKey: o.col.p || o.col.packKey || 'tattoo_macro_context', hideBust: !!(o.col.hb ?? o.col.hideBust), lockHair: (o.col.lh ?? o.col.lockHair) !== false, lockOutfit: (o.col.lo ?? o.col.lockOutfit) !== false, overlapHair: !!(o.col.oh ?? o.col.overlapHair), overlapOutfit: !!(o.col.oo ?? o.col.overlapOutfit), overlapGlasses: !!(o.col.og ?? o.col.overlapGlasses), hairKey: o.col.hk || 'butterfly', outfitKey: o.col.ok || 'charcoal_zip', glassesKey: o.col.gk || 'clear_frames' });
    },
    onApplyPreset: (p, ctx) => {
      const src = p.set || p.values || {};
      if (p.wardrobeMode) ctx.setWardrobeMode(p.wardrobeMode);
      if (p.hairMoisture) ctx.setMoisture(p.hairMoisture);
      Object.entries(src).forEach(([k, v]) => {
        if (ctx.lockedFields.has(k) || !ctx.fields[k]) return;
        const opt = (typeof v === 'object' && v !== null && ctx.fields[k].opts?.includes(v)) ? v : ctx.findOptFuzzy(k, typeof v === 'object' ? v?.label : v);
        if (opt) ctx.values[k] = opt;
      });
      if (src.outfit && !src.outfitCategory && !ctx.lockedFields.has('outfitCategory')) ctx.values.outfitCategory = ctx.fields.outfitCategory.opts[0];
      if (src.tattooLocation && !src.tattooLocationCategory && !ctx.lockedFields.has('tattooLocationCategory')) ctx.values.tattooLocationCategory = ctx.fields.tattooLocationCategory.opts[0];
    },
    onReset: () => { tattooRoleMode = 'client'; Object.assign(col, { gridLayout: '2x2', packKey: 'tattoo_macro_context', hideBust: false, lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false, overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames' }); },
    onShufflePresets: (ctx) => {
      const shuffled = tattooPresets.slice();
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      activeTattooPresets = shuffled;
      ctx.renderPresets();
      ctx.toast('↻ Shuffled tattoo looks.');
    },
    renderBeforeFields: (secId, slot, ctx) => {
      if (secId === 'tattooSessionSec') {
        syncTattooInteractionWithRole(ctx);
      }
      [['tattooHairCategory', 'tattooHair'], ['tattooMotifCategory', 'tattooMotif'], ['tattooLocationCategory', 'tattooLocation'], ['outfitCategory', 'outfit'], ['topCategory', 'topPiece'], ['bottomCategory', 'bottomPiece']].forEach(([cId, tId]) => {
        const cat = ctx.values[cId]?.text;
        const tField = ctx.fields[tId];
        if (!cat || cat === 'all' || !tField?.opts) return;
        const vis = tField.opts.filter(o => o.cat === cat);
        if (vis.length && !vis.includes(ctx.values[tId])) ctx.values[tId] = vis[0];
      });
    },
    renderSpecialSection: (secId, host, ctx) => {
      if (secId === 'finish' && ctx.val('numImages') === 'collage' && window.AfterglowCollages) {
        const slot = ctx.el('finishCollageDirectorWrap') || host;
        slot.appendChild(window.AfterglowCollages.renderStudioCollageCard({
          studio: 'tattoo', ...col,
          onChange: (next) => { Object.assign(col, next); ctx.renderFields(); ctx.buildPrompt(); }
        }));
      }
    },
    buildPrompt,
    onInit: (api, ctx) => {
      ctx.el('btnSingleMode')?.addEventListener('click', () => { ctx.values.numImages = tattooOutputFormats[0]; ctx.renderFields(); ctx.buildPrompt(); });
      ctx.el('btnLookbookMode')?.addEventListener('click', () => { ctx.values.numImages = tattooOutputFormats[1]; ctx.renderFields(); ctx.buildPrompt(); });
    },
    extraApi: (ctx) => ({
      saveCustomTattooPreset: (n) => window.AfterglowEngine.getStudio('tattoo').saveCustomPreset(n),
      deleteCustomPreset: (id) => { const list = ctx.getCustomPresets(); const i = list.findIndex(p => p.id === id); if (i >= 0) { list.splice(i, 1); ctx.save(); ctx.renderPresets(); } },
      exportTattooPresets: (n) => window.AfterglowEngine.getStudio('tattoo').exportPresets(n),
      importTattooPresetsFromData: (d) => window.AfterglowEngine.getStudio('tattoo').importPresetsFromData(d),
      getTattooPresets: () => tattooPresets,
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts
    })
  });
})();
