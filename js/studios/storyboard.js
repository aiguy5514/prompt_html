(function (root) {
  'use strict';

  const {
    O, expandOpts,
    HAIR_FAMILIES, hair, hairFaceCoverageOpts,
    OUTFIT_FAMILIES, outfit,
    TOP_FAMILIES, topPieces,
    BOTTOM_FAMILIES, bottomPieces,
    midriffStylings, faceObfuscModeOpts
  } = root.AfterglowDatasets;

  const {
    parseVeilTier, detectHairArchitecture, getVeilRule,
    sanitizeHiddenFaceText, sanitizeForAiFace, neutralizeHeritageForAiFace,
    dedupeNegatives, buildObfuscClause, getObfuscNegatives
  } = root.AfterglowVeil;

  const CAT_DISPLAY_NAMES = {
    fitness: '🏋️ Fitness & Athletic', salon_backstage: '💈 Salon & Backstage',
    spa_wellness: '🧖 Spa & Wellness', studio_loft: '🏙️ Studio & Loft',
    luxury_scenic: '🌅 Luxury & Scenic', black: '🖤 Jet-Black & Blue-Black',
    brunette: '🤎 Espresso & Brunette', auburn: '🧡 Auburn & Copper',
    analog: '🎞️ 35mm Analog Film', digital: '📷 High-Fashion Digital',
    cinema: '🎬 Cinema & Nocturnal', editorial: '☁️ Overcast & Editorial',
    monochrome: '🏁 Fine Art Monochrome', couture: '💎 High-Sat Couture',
    documentary: '📹 Raw Documentary', daylight: '☀️ Natural Daylight',
    vanity: '💡 Vanity & Practical', studio: '📸 Studio & Beauty Dish',
    golden: '🌅 Golden Hour', flash: '⚡ Direct Flash',
    moody: '🕯️ Moody & Nocturnal', wardrobe: '👗 Selected Ensemble',
    cape: '💈 Salon & Barber Cape', spa_wrap: '🧖 Spa Towel Wrap',
    robe: '👘 Silk Kimono Robe', portrait: '📱 Portrait & Story',
    square: '⬜ Square 1:1', landscape: '🖥️ Wide & Cinema',
    inherit: '✦ Inherit Setup', telephoto: '🔭 Telephoto (85mm)',
    wide: '📐 Wide Prime (35mm)', standard: '👁️ Human Eye (50mm)',
    macro: '🔍 Macro Close-Up (100mm)', rim: '✨ Backlit Rim & Glow',
    wide_crop: '🎬 Wide Environmental', medium_crop: '👗 Waist & 3/4 Medium',
    close_crop: '✨ Close Beauty Portrait', macro_crop: '🔍 Macro Detail Crop',
    back_crop: '👤 Back & Silhouette', ang_direct: '📷 Direct Candid Eye-Level',
    ang_side: '📐 3/4 Side Profile', ang_low: '🎬 Cinematic Low Angle',
    ang_high: '✨ High Beauty Angle', ang_rear: '👤 Rear Tracking & Silhouette',
    act_opening: '🎬 Opening & Arrival', act_razor: '🪒 Straight Razor Actions',
    act_cutting: '✂️ Scissor & Shear Cuts', act_styling: '💨 Heat Styling & Volume',
    act_spa_skincare: '🧖 Spa & Skincare Rituals', act_makeup: '💄 Makeup & Finishing',
    act_tattoo: '🖋️ Tattoo Detailing', act_cleanup: '🧹 Cleanup & Duster',
    act_peak: '🌊 Peak Motion & Veil', act_reveal: '✨ Reveal & Closing'
  };

  const formatCat = (c) => CAT_DISPLAY_NAMES[c] || (c ? c.charAt(0).toUpperCase() + c.slice(1) : 'General');

  const sbWorldVenues = expandOpts([
    ['🏋️ Fitness · Luxury boutique fitness center & mirror-clad training studio', 'a high-end boutique fitness studio with floor-to-ceiling mirror walls, polished rubber floors, matte-black equipment, and architectural linear lighting', 'fitness'],
    ['💈 Salon · Modern Indian luxury barbershop & dark walnut styling station', 'an authentic upscale Indian hair salon with dark walnut stations, warm brass bulb accents, black leather hydraulic Belmont chair, and atmospheric reflections', 'salon_backstage'],
    ['💄 Backstage · Backstage fashion-week illuminated vanity dressing room', 'an energetic fashion-week backstage vanity station lined with glowing frosted Edison bulbs, makeup brush cups, and misty steamer vapor', 'salon_backstage'],
    ['💈 Heritage · Vintage chrome old-Bombay Irani barbershop parlor with leather Belmont chair', 'an evocative vintage South Mumbai barber parlor with checkered tiles, tarnished silver trays, and tall striped barber poles', 'salon_backstage'],
    ['✨ Runway · Milan Fashion Week black high-gloss mirrored runway & front row', 'an editorial fashion catwalk floor gleaming high-gloss black under strobe flashes and blurred audience silhouettes', 'salon_backstage'],
    ['🎬 Trailer · Art Deco velvet vanity trailer on rainy film location set', 'an intimate mahogany celebrity prep trailer glowing warm amidst damp exterior set lights and hanging wardrobe garment bags', 'salon_backstage'],
    ['🏙️ Loft · Sunlit Soho cast-iron loft studio with tall industrial windows', 'a sunlit Soho loft editorial photography studio with soaring black cast-iron windows, warm hardwood floors, and sheer drifting linen drapes', 'studio_loft'],
    ['🌿 Atelier · Boutique Soho tattoo atelier with green plants & tall daylight windows', 'a bright sunlit Soho fine-line tattoo loft with weathered brick, dark cherry benchwork, indoor greenery, and macro spotlighting', 'studio_loft'],
    ['🏙️ Apartment · Parisian Haussmann apartment suite with tall French balcony doors', 'a sophisticated Parisian apartment interior with parquet wood floors, tall open French balcony doors, and diffused overcast afternoon glow', 'studio_loft'],
    ['🏛️ Gallery · Stark brutalist concrete gallery pavilion with crisp light beams', 'a monumental minimalist concrete architectural space slashed by sharp geometric afternoon sunbeams and clean shadows', 'studio_loft'],
    ['🛁 Bath · Carrara marble master bath & rainfall glass vanity at twilight', 'a serene luxury marble bathroom bathed in warm sconce twilight glow with faint bath steam and brushed gold fixtures', 'spa_wellness'],
    ['🧖 Spa · Seoul minimalist thermal facial cabin with glowing cove light', 'a tranquil Seoul holistic beauty cabin featuring warm plaster walls, ceramic botanical vessels, linen facial table, and soft amber cove glow', 'spa_wellness'],
    ['🧖 Zen Spa · Kyoto hinoki cypress holistic spa room with glowing paper shoji screens', 'a tranquil Japanese timber sanctuary lit through warm translucent rice-paper shoji screens and aromatic mist diffusers', 'spa_wellness'],
    ['🌴 Nature · Outdoor tropical teakwood rain shower with steam rising off dark basalt', 'a lush botanical outdoor rain shower framed by misting monstera leaves and glistening black volcanic stone', 'spa_wellness'],
    ['🌃 Urban · Neon rain-soaked urban street terrace overlooking evening city lights', 'a moody monsoon-slicked elevated rooftop terrace overlooking glittering city night lights and glossy rain puddles', 'luxury_scenic'],
    ['🌅 Villa · Mediterranean travertine infinity pool villa at golden sunset', 'an architectural coastal villa infinity pool edge with warm limestone tiles, turquoise light caustics, and late golden sunbeams', 'luxury_scenic'],
    ['🏛️ Haveli · Opulent Rajasthani sandstone haveli courtyard & brass lanterns', 'a restored Rajasthan heritage haveli veranda with intricately carved sandstone arches, warm brass lamps, and dramatic natural shadows', 'luxury_scenic'],
    ['🍸 Lounge · Dimly lit emerald velvet speakeasy lounge with candlelight', 'an atmospheric private velvet cocktail lounge bathed in moody amber candlelight and warm nocturnal highlights', 'luxury_scenic'],
    ['🌅 Resort · Sun-warmed Santorini whitewashed cliff suite overlooking deep Aegean twilight', 'white carved limestone arches framing shimmering blue Aegean twilight horizon and gentle candlelight', 'luxury_scenic'],
    ['🌿 Greenhouse · Victorian glass greenhouse overflowing with misty ferns & botanical palms', 'a humid antique cast-iron botanical conservatory bathed in diffused green-dappled skylight', 'luxury_scenic'],
    ['🛥️ Yacht · Private teak superyacht aft deck at late sunset with shimmering sea caustics', 'a sleek yacht wooden deck glowing golden under low sea horizon rays and rippling water reflections', 'luxury_scenic']
  ]);

  const sbHairColors = expandOpts([
    ['🖤 Black · Natural Indian jet-black / dark espresso hair color', 'her authentic natural jet-black / deep espresso Indian hair color with organic silk sheen', 'black'],
    ['🖤 Blue-Black · Rich glossy blue-black virgin hair sheen', 'saturated blue-black hair with mirror-like natural glass shine', 'black'],
    ['🤎 Espresso · Deep espresso brunette with subtle warm chestnut dimension', 'deep espresso brown hair with restrained, realistic chestnut undertones', 'brunette'],
    ['🤎 Chocolate · Dark chocolate hair with fine caramel face-framing ribbons', 'rich dark chocolate hair accented by natural subtle caramel highlights near the cheekbones', 'brunette'],
    ['🖤 Charcoal · Ashy smoked charcoal-espresso cool tone', 'neutral smoky charcoal-espresso brunette with crisp high-fashion mirror sheen', 'brunette'],
    ['🧡 Auburn · Soft warm auburn-chestnut sunlit gloss', 'refined deep mahogany-chestnut hair catching copper sheen in warm rim light', 'auburn'],
    ['🍯 Caramel Balayage · Dark roots melting into honey-caramel ends', 'natural dark base seamlessly blended into soft sun-warmed caramel balayage ribbons', 'brunette'],
    ['❤️ Burgundy · Deep muted wine-burgundy dimensional gloss', 'subtle dark cherry-burgundy tint catching rich jewel reflections in direct light', 'auburn'],
    ['🧡 Copper · Warm sunlit cinnamon-copper editorial glow', 'luminous natural cinnamon-copper tone balancing warmly against golden skin undertones', 'auburn'],
    ['🤎 Mocha Melt · Smooth cool mocha-mushroom brunette sheen', 'modern neutral mocha-brown gloss with soft dimensional tonal depth', 'brunette'],
    ['✨ Champagne Blonde · Soft dimensional warm honey-blonde melt', 'refined sunlit honey-champagne blonde with natural shadowed roots for realism', 'blonde']
  ]);

  const sbColorGrades = expandOpts([
    ['🎞️ Portra 400 · Kodak Portra 400 warm organic skin fidelity', 'consistent Kodak Portra 400 analog color science preserving natural Indian skin undertones and smooth highlight roll-off', 'analog'],
    ['🎞️ Vision3 500T · Kodak Vision3 500T Anamorphic Film Emulsion', 'deep cinema shadows with gentle warm practical halation around vanity bulbs and neon edges', 'analog'],
    ['📷 Digital · Crisp High-Fashion Editorial Digital Contrast', 'clean commercial magazine editorial color grade with tack-sharp pores and balanced neutrals', 'digital'],
    ['🎬 Tungsten · Moody Warm Tungsten & Deep Shadow Cinema Grade', 'rich nocturnal cinema grading balancing warm amber practicals against clean dark shadows', 'cinema'],
    ['☁️ Overcast · Bright Overcast Scandinavian Clean Editorial', 'airy, neutral true-to-life natural daylight color science with delicate silver-cool shadow depth', 'editorial'],
    ['🏁 Ilford HP5 · Classic Silver-Gelatin Monochrome', 'sculptural black-and-white editorial monochrome contrasting glossy dark hair against gleaming skin texture', 'monochrome'],
    ['💎 Jewel-Tone · Rich Jewel-Tone Couture Magazine Spread', 'vibrant architectural saturation anchored by strictly realistic natural human skin fidelity', 'couture'],
    ['📹 Raw Doc · Raw Behind-the-Scenes Documentary True Color', 'ungraded candid camera realism capturing natural mixed indoor room light truthfully', 'documentary']
  ]);

  const sbGlobalLightings = expandOpts([
    ['☀️ North Window · Soft diffused north window key light + gentle ambient fill', 'soft directional diffused daylight sculpting cheekbones cleanly with realistic micro-pore shadow falloff', 'daylight'],
    ['☀️ Venetian Blind · Venetian blind graphic sunlight shadow stripes across scene', 'sharply sliced warm afternoon sunlight bands raking diagonally across hair sheen, walls, and collarbones', 'daylight'],
    ['☁️ Top Skylight · Soft overhead skylight zenith diffusion casting subtle jaw shadow', 'clean top-down diffused natural skylight modeling brow ridge, collarbones, and garment folds gently', 'daylight'],
    ['💡 Edison Vanity · Warm Hollywood Edison vanity & overhead salon lighting', 'authentic warm tungsten vanity and studio practical illumination with flattering crisp eye/hair catchlights', 'vanity'],
    ['📸 Beauty Dish · Dramatic sculpted beauty-dish studio key with soft rim separation', 'controlled editorial studio key light paired with clean hair-rim backlight', 'studio'],
    ['🌅 Golden Hour · Late-afternoon golden hour warm sidelight', 'warm low-angle golden hour sidelight grazing bare collarbones and illuminating fine airborne strands', 'golden'],
    ['⚡ 35mm Flash · Candid behind-the-scenes direct 35mm on-camera flash', 'crisp direct on-camera flash aesthetic creating punchy editorial specular highlights and lived-in contrast', 'flash'],
    ['🕯️ Candlelight Spa · Atmospheric spa candlelit glow balanced with cool twilight window fill', 'two-tone moody balance pitting flickering warm candle amber against soft twilight window cool blue', 'moody'],
    ['🌃 Neon Rain · Neon rain-street glow spilling across dark wet textures', 'vibrant magenta/cyan/amber neon reflections dancing gently off rain-slicked surfaces and damp skin', 'moody']
  ]);

  const sbCapesAndExtraApparel = expandOpts([
    ['👗 Selected Look · Use Global Selected Wardrobe / Separates cleanly as chosen', '', 'wardrobe'],
    ['💈 Salon Cape · Draped in silky black waterproof salon cutting cape over chosen outfit', 'wearing her chosen outfit neatly concealed beneath a fastened silky black nylon salon cutting cape with crisp neck strip', 'cape'],
    ['💈 Barber Cape · Classic vertical pinstriped barber cape snapped snugly at collar', 'draped neatly in a timeless pinstriped vintage barbershop cape folded smoothly across shoulders and lap', 'cape'],
    ['✨ Clear Cape · Lightweight frosted matte-clear plastic beauty prep cape showing neckline underneath', 'shielded cleanly in a frosted translucent lightweight salon prep cape letting collarbones and strap lines read softly through', 'cape'],
    ['💈 White Apron · Fresh crisp white barber apron/wrap with clean cotton crêpe neck strip', 'wrapped sharply in a pristine white satin-weave barbershop drape speckled lightly with dark trim clippings', 'cape'],
    ['🧖 Spa Wrap · Wrapped in strapless cream luxury cotton spa towel wrap (bare shoulders)', 'wrapped snugly above the chest in a thick plush cream cotton spa towel wrap leaving bare collarbones & shoulders exposed over her styling', 'spa_wrap'],
    ['👘 Silk Robe · Draped in champagne silk kimono dressing robe loosely over chosen look', 'layered effortlessly in a champagne mulberry-silk prep robe draped casually open near collarbones', 'robe']
  ]);

  const sbAspects = expandOpts([
    ['📱 Portrait 3:4 · Classic portrait 3:4', 'classic 3:4 portrait aspect', 'portrait'],
    ['📱 Editorial 4:5 · Portrait 4:5', 'portrait 4:5 editorial frame', 'portrait'],
    ['📱 Story 9:16 · Vertical 9:16', 'vertical 9:16 tall frame', 'portrait'],
    ['⬜ Square 1:1 · Square 1:1 balanced frame', 'square 1:1 balanced frame', 'square'],
    ['🖥️ Landscape 3:2 · Landscape 3:2 editorial wide frame', 'landscape 3:2 editorial wide frame', 'landscape'],
    ['🎬 Cinema 16:9 · Cinema 16:9 aspect', 'widescreen 16:9 aspect', 'landscape']
  ]);

  const sbFrameCrops = expandOpts([
    ['🎬 Wide · Full room & full posture environmental establishing shot', 'a wide environmental establishing composition capturing the full room architecture, light sources, and head-to-toe posture', 'wide_crop'],
    ['👗 Medium · Three-quarter fashion framing (knees-up) highlighting garment & drape', 'a three-quarter knees-up editorial framing reading garment drape, hand posture, and full haircut perimeter cleanly', 'medium_crop'],
    ['👗 Medium · Waist-up medium candid portrait showing outfit, arms & expression', 'a waist-up medium candid portrait balanced between garment construction, arm placement, and haircut movement', 'medium_crop'],
    ['🎬 Low-Angle · Split low-angle knee-up frame looking subtly upward with commanding stature', 'a slightly low-angle three-quarter frame lending quiet commanding editorial presence', 'medium_crop'],
    ['🎬 Dynamic · Dutch-tilted 15° backstage documentary medium crop in motion', 'an energetic tilted 15-degree medium frame catching hair movement and garment swirl mid-step', 'medium_crop'],
    ['✂️ Two-Shot · Balanced frame including attending male barber/MUA hands & silhouette', 'a balanced candid two-shot composition keeping the solitary female protagonist centered while clearly framing the attending male barber/MUA posture and ergonomic hand placement', 'medium_crop'],
    ['✨ Close · Chest-up intimate beauty portrait focusing cleanly on haircut & cheekbones', 'a chest-up close beauty portrait emphasizing jawline curvature, front bangs/veil, collarbone glow, and surface texture', 'close_crop'],
    ['✨ Close · Tight jawline, lip & collarbone crop (hands holding comb/dropper/spray in frame)', 'an ultra-intimate sculptural crop centering mouth curve, misted jawline, bare neck shadow, and foreground artisan hand action', 'close_crop'],
    ['✨ Overhead · Tight overhead bird’s-eye medium framing looking down onto chair / spa pillow', 'an elevated 45-degree downward perspective looking into upturned crown structure, cheekbones, and pillow linen drape', 'close_crop'],
    ['🔍 Macro · Extreme 100mm macro detail crop (eye/veil curtain, lips, brush, ink or blade)', 'an extreme 100mm f/2.8 macro close-up tight on skin micro-pores, satin hair-veil sheen, water droplets, or fine brush/tool precision', 'macro_crop'],
    ['🔍 Macro · Ultra-tight rear hairline & undercut / fine-line neck tattoo focus shot', 'a razor-sharp macro-medium framing focusing purely on clean nape haircut geometry, dangling wisps, and upper spine details', 'macro_crop'],
    ['👤 Back · Rear over-shoulder & nape silhouette showcasing back haircut perimeter', 'an intimate rear three-quarter over-the-shoulder angle showcasing the razor-crisp nape outline, crown texture, and neck contour', 'back_crop']
  ]);

  const sbFrameAngles = expandOpts([
    ['📷 Eye-Level · Eye-level direct candid angle (authentic presence)', 'eye-level natural camera perspective', 'ang_direct'],
    ['✨ Reflection · Close reflection glance off frosted foreground glass pane without duplicate mirrors', 'artistic layered foreground glass perspective creating subtle specular atmosphere while keeping face crisp', 'ang_direct'],
    ['📐 3/4 Side · Three-quarter side angle sculpting jawline & front hair drape', 'flattering three-quarter side angle sculpting cheekbone contour and hair drape', 'ang_side'],
    ['📐 Profile 90° · Sideways 90° lateral profile looking away (face naturally concealed)', 'a clean 90-degree lateral side-profile camera angle where the model looks away so her face stays naturally concealed while focusing on hair perimeter and neckline', 'ang_side'],
    ['📸 POV · Over-the-shoulder intimate POV looking past barber / prop into station', 'intimate over-the-shoulder framing peering cleanly past foreground hands/shoulder into the action', 'ang_side'],
    ['📐 Shielded · Sideways concealed profile — face shielded cleanly by raised hand at temple', 'a discreet side-angle perspective where the model turns away with her raised fingers lightly shielding her temple and profile cleanly from view', 'ang_side'],
    ['🎬 Low 20° · Low raking 20° upward angle (cinematic authority)', 'subtly low upward camera angle amplifying posture and silhouette', 'ang_low'],
    ['🎬 Floor Angle · Floor-grazing extreme low-angle looking steeply upward against ceiling/sky', 'dramatic low-profile camera perspective magnifying towering architectural verticality and hair volume', 'ang_low'],
    ['✨ High 35° · High 35° slightly downward beauty angle accentuating cheekbones & veil', 'clean elevated 35-degree downward beauty angle', 'ang_high'],
    ['👤 Tracking · Three-quarter rear walking-away tracking angle focusing on swinging hair back', 'a dynamic three-quarter rear camera viewpoint emphasizing moving hair ends, bare shoulders, and architectural depth', 'ang_rear']
  ]);

  const sbFrameActions = expandOpts([
    ['🎬 Opening · Stepping calmly into soft doorway light & pausing before taking mark', 'pausing gracefully inside natural entry light before stepping into focus, hands resting effortlessly along coat or waist', 'act_opening'],
    ['🎬 Opening · Seated quietly at salon/vanity chair before active work begins', 'seated calmly in the chair inspecting the atmosphere before tools are lifted, shoulders relaxed and hair resting smoothly', 'act_opening'],
    ['🎬 Opening · Pinning upper waves cleanly back with matte duckbill section clips', 'sliding matte dark sectioning clips calmly beside her temples to frame cheekbones cleanly prior to styling', 'act_opening'],
    ['🎬 Opening · Reclined peacefully on spa pillow inhaling warm eucalyptus steam mist', 'reclining tranquil and unhurried beneath gentle backlit steam mist with relaxed neck and calm chest breathing', 'act_opening'],
    ['🎬 Opening · Inspecting freshly unboxed styling brushes / vanity atomizers calmly', 'leaning casually beside the station counter touching cool metallic brush handles with curious understated calm', 'act_opening'],
    ['🎬 Opening · Perched high on backless cutting stool holding relaxed poise with chin level', 'seated upright balanced cleanly on a low backless stool while salon staff prepare spray bottle behind', 'act_opening'],
    ['🎬 Opening · Resting palms smoothly on wet infinity pool stone before entering water', 'seated barefoot beside glowing turquoise pool surface catching warm sunset rays on dry pre-swim hair', 'act_opening'],
    ['🎬 Opening · Adjusting delicate slip/separates collar smoothly before camera rolls', 'fixing strap / neckline subtly between poses with unposed behind-the-scenes warmth', 'act_opening'],
    ['🪒 Razor · Female protagonist (barber) shaving male client cheek foam neatly with razor', 'female protagonist concentrating intensely in crisp haircut while guiding her straight razor cleanly along male client jawline foam', 'act_razor'],
    ['✂️ Cutting · Clean deliberate scissor snip holding damp ends taut between fingers', 'male barber holding damp hair sections flat between index and middle fingers and making precise deliberate steel-shear snips as clippings drop onto cape', 'act_cutting'],
    ['💨 Styling · Male barber misting water bottle & parting damp front bangs cleanly with comb', 'male barber spritzing fine backlit water mist over her crown while drawing a black carbon comb cleanly through sleek front hair panels', 'act_styling'],
    ['💨 Styling · Sliding wide round brush or flat-iron steadily down beveled ends', 'smoothing gleaming warm styling brush smoothly down beveled front layers, coaxing effortless salon C-curve movement', 'act_styling'],
    ['🧖 Skincare · Gliding cool rose-quartz gua sha / glass dropper serum up oiled jawline', 'smooth botanical oil and chilled rose-quartz gua sha stone gliding calmly upward along glowing sculpted cheekbone pores', 'act_spa_skincare'],
    ['🧖 Spa Towel · Pressing warm rolled lavender hot towel soothingly around jaw & temples', 'comforting steam-warmed organic linen compress cradling cheeks in serene closed-eye spa calm', 'act_spa_skincare'],
    ['🧖 Mask · Peeling corner of clear hydrogel sheet mask gently back off dewy jawline', 'delicate manicured fingers lifting glowing cooling mask cleanly away to expose luminous hydration underneath', 'act_spa_skincare'],
    ['💄 Makeup · Male MUA resting pinky softly on cheek sweeping thin black winged liner', 'focused male makeup artist bracing his pinky lightly near cheek apple while pulling a continuous razor-sharp jet-black winged liner stroke', 'act_makeup'],
    ['💄 Finishing · Male MUA dusting fine luminous powder subtly off cheekbones with fan brush', 'artisan squirrel-hair brush diffusing feathery weightless powder glow under warm vanity bulbs cleanly', 'act_makeup'],
    ['🖋️ Tattoo · Fine-line tattoo artist gloved hand steady against bare collarbone/spine skin', 'macro concentration as tattooed artwork on bare skin gleams beside matte black nitrile gloves aligning fine single-needle linework', 'act_tattoo'],
    ['🧹 Duster · Barber sweeping loose cut hair clippings gently off forehead & cape shoulders', 'focused male barber using soft black boar-bristle neck duster brush along jawline and shoulders cleanly', 'act_cleanup'],
    ['🌊 Veil · Continuous satin front hair sweep gliding smoothly across covered eye(s)', 'rotating her chin gently 45 degrees so a continuous glossy fine-tooth-combed hair curtain drapes solidly across her eye/cheek zone', 'act_peak'],
    ['🌊 Motion · Running spread fingertips slowly upward through tousled curls & layers', 'threading bare splayed fingers softly under thick nape layers to shake natural voluminous bounce effortlessly into motion', 'act_peak'],
    ['🌊 Tuck · Tucking single damp wisp deliberately behind ear exposing cheekbone & hoop', 'delicate natural gesture tucking one glossy temple wisp behind her ear while soft shadows trace collarbone and neck', 'act_peak'],
    ['🌊 Motion · Stepping confidently mid-stride into warm breeze catching drenched/airy ends', 'caught candidly mid-stride as gentle crosswind billows wardrobe hem and floats separated hair tips across sunlit air', 'act_peak'],
    ['🌊 Shield · Raising open hand gracefully to forehead/temple concealing profile sideways', 'turned cleanly sideways with slender fingertips touching hairline/forehead gracefully, shielding frontal facial view completely', 'act_peak'],
    ['🌊 Mist · Fresh mist spray halo illuminating airborne droplets cleanly against rim light', 'suspended backlit halo of superfine spray mist sparking across glowing cheek micro-pores, dark hair gleam, and bare shoulders', 'act_peak'],
    ['🌊 Dynamic · Mid-turn hair whip catching bright flash pop against neon rain night bokeh', 'caught split-second mid-pivot as gleaming hair lengths fan gracefully out against wet city night bokeh', 'act_peak'],
    ['🌊 Wet · Sweeping wet slicked strands cleanly back off brow stepping out of rainfall/pool', 'gliding damp palms smoothly backward from temples so glistening dark soaked hair ribbons lie flat over shoulders', 'act_peak'],
    ['🌊 Clip · Unclipping final duckbill crown clip letting fresh layered bangs drop home', 'thumb and forefinger release dark sectioning clamp softly beside temple as fresh layers bounce effortlessly around jawline', 'act_peak'],
    ['✨ Reveal · Quiet knowing closed-lip smirk held in confident post-makeover stillness', 'holding unforced calm authority with an authentic tiny closed-lip smirk and luminous finish in focused light', 'act_reveal'],
    ['✨ Reveal · Crisp rear-to-3/4 turn showcasing sharply trimmed silhouette perimeter', 'pivoting cleanly just past three-quarter back view so the freshly sculpted haircut perimeter and neck line read razor-sharp', 'act_reveal'],
    ['✨ Reveal · Leaning relaxed onto marble counter / railing bathed in golden afterglow', 'leaning gently onto warm marble or architectural ledge in serene afterglow stillness, hair & outfit settled effortlessly', 'act_reveal'],
    ['✨ Reveal · Tranquil down-tilted veiled poise in low candlelit bokeh shadow', 'tilting chin softly downward in serene veiled mystery as dim practical bokeh dissolves behind her', 'act_reveal'],
    ['✨ Reveal · Direct unwavering eye-level lens stare holding sleek sculptural presence', 'straight-on fearless editorial gaze holding sharp symmetry and effortless natural posture', 'act_reveal'],
    ['✨ Reveal · Candid spontaneous warm laugh tilting chin softly back between final takes', 'relaxed authentic post-session joy with shoulders dropped and crinkled natural smile', 'act_reveal'],
    ['✨ Reveal · Walking peacefully away down illuminated corridor leaving backlit hair glow', 'striding unhurriedly toward warm deep corridor bokeh while rim light traces sculpted back silhouette', 'act_reveal'],
    ['✨ Reveal · Close quiet check of lip tint / hydrated dewy glow under vanity bulbs', 'soft peaceful calm admiring luminous hydrated texture as ambient vanity haze glows gently around contours', 'act_reveal'],
    ['🔥 Candid · Leaning slightly forward toward lens with angled shoulders & sultry half-smile', 'leaning gently forward toward the camera with angled shoulders, chin tilted slightly down, and a relaxed sultry parted-lip half-smile', 'act_reveal'],
    ['🔥 Candid · One arm raised behind head lifting crown hair volume effortlessly', 'raising one arm casually behind her head to lift layered crown volume while looking steadily at the camera with relaxed confidence', 'act_reveal'],
    ['🔥 Candid · Turned 3/4 sideways glancing back over shoulder with coy smile', 'turned three-quarters sideways with one shoulder nudged forward, glancing back over her shoulder with a soft coy smile', 'act_reveal'],
    ['🔥 Candid · Playful wink with head tilted & warm parted-lip smile', 'tilting her head slightly forward in a playful wink with a warm parted-lip smile and relaxed indoor posture', 'act_reveal'],
    ['🔥 Candid · Resting chin lightly on knuckles with tilted head & warm eyes', 'seated relaxed leaning forward with chin resting lightly on her knuckles, head tilted slightly, and warm direct eyes', 'act_reveal'],
    ['🔥 Candid · Fingertips resting lightly on neck/collarbone with dreamy gaze', 'resting delicate fingertips lightly along her neck and collarbone with a dreamy half-lidded gaze and soft parted lips', 'act_reveal']
  ]);

  const sbFrameVeilOverrides = [O('Inherit Global Veil % (follow global setting)', 'inherit'), ...hairFaceCoverageOpts];
  const sbFrameMoistureOverrides = [
    O('Inherit Global Moisture', 'inherit', '', 'inherit'),
    O('💨 Dry & Blown-out', 'dry', '', 'dry'),
    O('💦 Damp / Spray-Misted', 'damp', '', 'damp'),
    O('🌊 Soaked / Wet-Look', 'wet', '', 'wet'),
    O('✨ Steam-Kissed / Light Dew', 'steam_dew', 'delicate soft bath/spa steam moisture clinging gently to hairline wisps', 'damp'),
    O('🌧️ Rain-Drenched / Coastal Mist', 'rain_drenched', 'fresh windblown outdoor droplets beading lightly across ends and skin', 'wet')
  ];
  const sbFrameLightTwists = expandOpts([
    ['✦ Inherit · Follow Global Lighting Setup', '', 'inherit'],
    ['💡 Vanity Spotlight · Warm Edison / tungsten vanity spotlight pop', 'lit by close warm amber vanity bulbs illuminating hair gleam and cheekbones tightly', 'vanity'],
    ['☀️ Window Light · Cool north window daylight catching clean skin pores', 'bathed in pure cool overcast north window daylight highlighting realistic dermal texture', 'daylight'],
    ['☀️ Window Blinds · Dramatic Venetian-blind razor sunlight shadow stripes', 'slashed cleanly with high-contrast graphic window blind sunbeams across cheek & neckline', 'daylight'],
    ['☁️ Open Shade · Overcast silvery open-shade luxury editorial softness', 'diffused open-shade sky casting velvety soft wraps around jawline with zero harsh shadows', 'daylight'],
    ['✨ Backlit Rim · Crisp backlit hair-rim glow through mist / steam haze', 'framed by luminous golden rim backlighting tracing individual hair flyaways and airborne droplets', 'rim'],
    ['⚡ Direct Flash · Direct candid 35mm on-camera paparazzi flash pop', 'punctuated by crisp direct on-camera flash creating bold specular catchlights and candid energy', 'flash'],
    ['🕯️ Candlelight · Dim atmospheric candlelight & soft warm shadow gradient', 'wrapped in tranquil warm candlelit glow falling gently into deep velvet shadow', 'moody'],
    ['🌊 Water Caustics · Shimmering turquoise water caustics bouncing across damp collarbones', 'illuminated by dancing pool water light caustics rippling subtly over hydrated skin', 'moody'],
    ['🌃 Neon Street · Magenta & cyan monsoon neon streetlamp glow on wet surfaces', 'washed gently in vibrant pink/amber/cyan nocturnal neon bokeh reflecting off wet sheen', 'moody'],
    ['🌅 Golden Rim · Warm sunset sidelight grazing hair wisps & shoulders', 'sculpted by rich golden-hour sunset sidelight illuminating fine temple wisps and shoulder contours', 'rim'],
    ['🎞️ Film Projector · Soft warm cinema projector beam through dust motes', 'illuminated by a nostalgic warm projector light cone cutting softly across ambient shadow', 'moody']
  ]);
  const sbFrameLenses = expandOpts([
    ['✦ Inherit · Follow Global Lens Setup', 'inherit', 'inherit'],
    ['🔭 85mm f/1.4 · Telephoto Portrait (Creamy Bokeh)', '85mm f/1.4 telephoto portrait lens with shallow optical depth of field and soft background blur', 'telephoto'],
    ['📐 35mm f/2.0 · Environmental Prime', '35mm wide-angle prime lens capturing contextual architectural depth', 'wide'],
    ['👁️ 50mm f/1.2 · Natural Human Eye Prime', '50mm standard prime with organic human-eye perspective and gentle vignette', 'standard'],
    ['🔍 100mm f/2.8 · Macro Close-Up', '100mm f/2.8 dedicated macro lens resolving razor-sharp micro-pores, single-needle ink, and droplet textures', 'macro'],
    ['🎞️ 40mm Anamorphic f/2.0 · Cinema Wide', '40mm anamorphic prime delivering oval bokeh, crisp center sharpness, and intimate cinematic width', 'wide'],
    ['🌟 135mm f/2.0 · Ultra-Compressed Portrait', '135mm telephoto lens melting distant backgrounds into silky abstract color planes', 'telephoto']
  ]);

  const makeFrame = (cropIdx, angleIdx, actIdx, veilIdx, moistIdx, lightIdx, note = '', lensIdx = 0) =>
    ({ cropIdx, angleIdx, actIdx, veilIdx, moistIdx, lightIdx, note, lensIdx });

  const findOptIdx = (arr, re, fb = 0) => {
    const i = arr.findIndex(o => re.test((o?.label || '') + ' ' + (o?.text || '')));
    return i >= 0 ? i : Math.max(0, Math.min(arr.length - 1, fb));
  };
  const C = (re, fb = 0) => findOptIdx(sbFrameCrops, re, fb);
  const A = (re, fb = 0) => findOptIdx(sbFrameAngles, re, fb);
  const X = (re, fb = 0) => findOptIdx(sbFrameActions, re, fb);
  const V = (re, fb = 0) => findOptIdx(sbFrameVeilOverrides, re, fb);
  const M = (re, fb = 0) => findOptIdx(sbFrameMoistureOverrides, re, fb);
  const L = (re, fb = 0) => findOptIdx(sbFrameLightTwists, re, fb);

  const hFind = (kw, fallbackIdx) => hair.find(h => h.label.includes(kw)) || hair[fallbackIdx] || hair[0];
  const vFind = (kw, fallbackIdx = 0) => sbWorldVenues.find(v => v.label.toLowerCase().includes(kw.toLowerCase())) || sbWorldVenues[fallbackIdx] || sbWorldVenues[0];

  const storyArcPresets = [
    { id: 'salon-wet-to-dry', title: 'Salon Transformation (Dry → Wet → Cut → Glow)', sub: '4 Frames · Uncut arrival → Mist & drape → Precision snip → Blown-out reveal', icon: '💈', frameCount: 4, global: { sbVenue: vFind('Salon', 1), sbHair: hFind('Chin-length French bob', 0), sbHairMoisture: 'damp', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[1] }, frames: [makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Seated quietly/i, 1), V(/Auto/i, 1), M(/Dry/i, 1), L(/Inherit/i, 0), 'Arrival calmly seated in cape before spray bottle arrives'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/misting water bottle/i, 10), V(/40–45%/i, 5), M(/Damp/i, 2), L(/Window Light/i, 2), 'Barber spritzing water mist while combing smooth front hair veil'), makeFrame(C(/Extreme 100mm macro/i, 9), A(/POV/i, 4), X(/scissor snip/i, 9), V(/25–30%/i, 4), M(/Damp/i, 2), L(/Vanity Spotlight/i, 1), 'Macro close-up on Japanese steel shears trimming clean bob baseline'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/closed-lip smirk/i, 28), V(/0%/i, 2), M(/Dry/i, 1), L(/Window Light/i, 2), 'Freshly blown-out dry reveal with soft closing half-smile')] },
    { id: 'progressive-veil-arc', title: 'Progressive Hair-Veil Arc (0% → 45% → 85% → 95%)', sub: '4 Frames · Open gaze gradually disappears behind sleek satin hair curtain', icon: '🌊', frameCount: 4, global: { sbVenue: vFind('Loft', 6), sbHair: hFind('Hollywood', 14), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[1], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/Direct unwavering/i, 32), V(/0%/i, 2), M(/Inherit/i, 0), L(/Inherit/i, 0), 'Frame 1: 0% unobstructed clear face & relaxed eye contact'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/front hair sweep/i, 19), V(/40–45%/i, 5), M(/Inherit/i, 0), L(/Inherit/i, 0), 'Frame 2: 40–45% glossy diagonal wave locking smoothly over left eye'), makeFrame(C(/Tight jawline/i, 7), A(/Profile 90/i, 3), X(/down-tilted veiled/i, 31), V(/80–85%/i, 8), M(/Inherit/i, 0), L(/Window Blinds/i, 3), 'Frame 3: 80–85% ZERO eyeballs/brows beneath continuous satin front sheet'), makeFrame(C(/Rear over-shoulder/i, 11), A(/Tracking/i, 9), X(/Walking peacefully away/i, 34), V(/95–100%/i, 9), M(/Inherit/i, 0), L(/Backlit Rim/i, 5), 'Frame 4: 95–100% total veiled silhouette turned softly away')] },
    { id: 'mua-to-monsoon-exit', title: 'Backstage Vanity to Monsoon Night Exit', sub: '4 Frames · Clips pinned → Wing liner close-up → Coat stride → Wet afterglow', icon: '💄', frameCount: 4, global: { sbVenue: vFind('Backstage', 2), sbHair: hFind('Butterfly layers', 4), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[2], sbOutfit: outfit[6], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[3] }, frames: [makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Pinning upper waves/i, 2), V(/0%/i, 2), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Pinning front butterfly curtain bangs back with matte clips in vanity'), makeFrame(C(/Extreme 100mm macro/i, 9), A(/3\/4 Side/i, 2), X(/winged liner/i, 15), V(/0%/i, 2), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), '100mm macro shot of male MUA steady hand drawing crisp winged eyeliner'), makeFrame(C(/Three-quarter fashion/i, 1), A(/Low 20/i, 6), X(/mid-stride into warm breeze/i, 22), V(/25–30%/i, 4), M(/Damp/i, 2), L(/Direct Flash/i, 6), 'Stepping out into wet night breeze with flash pop illuminating coat'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/wet slicked strands/i, 26), V(/40–45%/i, 5), M(/Wet/i, 3), L(/Neon Street/i, 9), 'Wet rainwater slicked strands clinging naturally across collarbone')] },
    { id: 'spa-guasha-hydro', title: 'Holistic Facial Spa & Poolside Hydro Ritual', sub: '4 Frames · Heated steam bed → Gua sha macro → Wet comb-back → Golden calm', icon: '💎', frameCount: 4, global: { sbVenue: vFind('Spa', 11), sbHair: hFind('Wet-look slicked', 26), sbHairMoisture: 'wet', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[2] }, frames: [makeFrame(C(/Overhead/i, 8), A(/High 35/i, 8), X(/Reclined peacefully/i, 3), V(/0%/i, 2), M(/Damp/i, 2), L(/Candlelight/i, 7), 'Reclined peacefully inhaling warm translucent eucalyptus spa steam'), makeFrame(C(/Extreme 100mm macro/i, 9), A(/3\/4 Side/i, 2), X(/gua sha/i, 12), V(/10–15%/i, 3), M(/Damp/i, 2), L(/Vanity Spotlight/i, 1), 'Macro on chilled rose-quartz gua sha gliding smoothly over dewy cheek'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/mist spray halo/i, 24), V(/25–30%/i, 4), M(/Wet/i, 3), L(/Backlit Rim/i, 5), 'Backlit fine mist spritzer droplets sparkling across bare collarbones'), makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/marble counter|infinity pool/i, 30), V(/10–15%/i, 3), M(/Wet/i, 3), L(/Golden Rim/i, 10), 'Finished tranquil poolside terrace calm draped in clean towel/robe')] },
    { id: 'six-frame-editorial-pack', title: '6-Frame Full Editorial Contact Strip (35mm Story)', sub: '6 Frames · Entrance → Hair prep → Close veil → Full silhouette → Macro → Exit', icon: '🎞️', frameCount: 6, global: { sbVenue: vFind('Apartment', 8), sbHair: hFind('Mid ponytail', 10), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[2], sbOutfit: outfit[3], wardrobeMode: 'separates', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Wide/i, 0), A(/Eye-Level/i, 0), X(/doorway light/i, 0), V(/0%/i, 2), M(/Inherit/i, 0), L(/Inherit/i, 0), 'Arrival framed inside tall Parisian French doorway'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/behind ear/i, 21), V(/10–15%/i, 3), M(/Inherit/i, 0), L(/Inherit/i, 0), 'Casual mid-sentence temple strand tuck behind ear'), makeFrame(C(/Chest-up/i, 6), A(/High 35/i, 8), X(/front hair sweep/i, 19), V(/50%/i, 6), M(/Inherit/i, 0), L(/Window Light/i, 2), 'Deep chin dip with sleek hair curtain sweeping smoothly over cheek'), makeFrame(C(/Three-quarter fashion/i, 1), A(/Low 20/i, 6), X(/mid-stride/i, 22), V(/25–30%/i, 4), M(/Inherit/i, 0), L(/Inherit/i, 0), 'Three-quarter stride showing tailored separates movement cleanly'), makeFrame(C(/Extreme 100mm macro/i, 9), A(/3\/4 Side/i, 2), X(/cheekbone|lip tint/i, 35), V(/10–15%/i, 3), M(/Inherit/i, 0), L(/Vanity Spotlight/i, 1), 'Tight macro highlighting cheekbone pores, curls & minimalist cuff'), makeFrame(C(/Rear over-shoulder/i, 11), A(/Tracking/i, 9), X(/rear-to-3\/4 turn/i, 29), V(/0%/i, 2), M(/Inherit/i, 0), L(/Backlit Rim/i, 5), 'Closing rear silhouette turn showing sleek ponytail drop & neckline')] },
    { id: 'casual-seductive-selfie-2x2', title: 'Casual Seductive 2×2 Selfie', sub: '4 Frames · Forward lean → Arm-lift crown → 3/4 over-shoulder → Playful wink', icon: '🔥', frameCount: 4, global: { sbVenue: vFind('Loft', 6), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Leaning slightly forward with angled shoulders and sultry half-smile'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/arm raised behind head/i, 37), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'One arm raised behind head lifting feathered crown layers'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Turned 3/4 sideways glancing back over shoulder with coy smile'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Head tilted slightly forward in a playful wink with parted-lip smile')] },
    { id: 'six-panel-flirty-arm-lift', title: '6-Panel Flirty Side & Arm-Lift (2×3)', sub: '6 Frames · Forward lean → Arm raise → Hair tuck → 3/4 glance → Collarbone touch → Wink', icon: '📸', frameCount: 6, global: { sbVenue: vFind('Loft', 6), sbHair: hFind('Wispy cheekbone-framing wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Leaning forward toward lens with sultry half-smile'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/arm raised behind head/i, 37), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'One arm raised behind head lifting crown volume'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/behind ear/i, 21), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Tucking wispy front bang behind ear exposing cheekbone'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Turned 3/4 sideways glancing back with coy smile'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/neck\/collarbone/i, 41), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Fingertips resting lightly on collarbone with dreamy gaze'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Playful wink with warm parted-lip smile')] },
    { id: 'tattoo-macro-placement-2x2', title: 'Tattoo Macro & Placement Study (2×2)', sub: '4 Frames · Wide context → 100mm ink macro → Sidelight curve → Closing reveal', icon: '🖋️', frameCount: 4, global: { sbVenue: vFind('Atelier', 7), sbHair: hFind('Messy French twist', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/doorway light/i, 0), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Establishing posture showing garment edge and placement'), makeFrame(C(/Extreme 100mm macro/i, 9), A(/3\/4 Side/i, 2), X(/Tattoo/i, 17), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), '100mm macro focus on fine-line ink and natural skin pores'), makeFrame(C(/Tight jawline/i, 7), A(/3\/4 Side/i, 2), X(/Tattoo/i, 17), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Raking sidelight highlighting anatomical skin curvature'), makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/closed-lip smirk/i, 28), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Calm editorial portrait admiring finished placement')] },
    { id: 'romance-date-night-2x2', title: 'Romance Date-Night Sequence (2×2)', sub: '4 Frames · Arrival → Table flirt → Over-shoulder glance → Candlelit close', icon: '💕', frameCount: 4, global: { sbVenue: vFind('Lounge', 17), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/doorway light/i, 0), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Stepping into warm evening doorway light'), makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/chin lightly on knuckles/i, 40), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Chin resting lightly on knuckles across candlelit table'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Turned 3/4 glancing back with coy smile'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/neck\/collarbone/i, 41), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Dreamy close-up in warm golden bokeh')] },
    { id: 'gym-circuit-2x2', title: 'Athletic Training Circuit (2×2)', sub: '4 Frames · Arrival prep → Active lift → Hydration pause → Post-set glow', icon: '🏋️', frameCount: 4, global: { sbVenue: vFind('Fitness', 0), sbHair: hFind('High ponytail', 10), sbHairMoisture: 'damp', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/backless cutting stool|Inspecting/i, 4), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Pre-workout bench prep and hair tie check'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/spread fingertips/i, 20), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Dynamic mid-set athletic execution'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/marble counter|railing/i, 30), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Between-set recovery lean catching breath'), makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/warm laugh/i, 33), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Post-workout accomplishment glow')] },
    { id: 'salon-barber-flirt-2x2', title: 'Salon Barber & Client Flirt (2×2)', sub: '4 Frames · Cape eye-contact → Chair whisper → Chin-tilt trim → Mirror fingers', icon: '💋', frameCount: 4, global: { sbVenue: vFind('Salon', 1), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[1] }, frames: [makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Seated quietly/i, 1), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Male barber fastening cape close around neck while she holds lingering flirty eye contact'), makeFrame(C(/Two-Shot/i, 5), A(/3\/4 Side/i, 2), X(/misting water bottle/i, 10), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Barber leaning close beside her ear whispering consultation as she gives a coy parted-lip smile'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/scissor snip/i, 9), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Barber gently tilting her chin upward for face-framing trim while she glances up through lashes'), makeFrame(C(/Two-Shot/i, 5), A(/3\/4 Side/i, 2), X(/closed-lip smirk/i, 28), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Barber standing behind running fingers through freshly cut layers as their eyes meet in the mirror')] },
    { id: 'romance-seductive-afterhours-2x2', title: '2-Person Seductive After-Hours (2×2)', sub: '4 Frames · Waist pull → Chin-lift gaze → Neck whisper → Mirror embrace', icon: '🔥', frameCount: 4, global: { sbVenue: vFind('Lounge', 17), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/doorway light/i, 0), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Partner pulling her close by the waist in warm dim amber doorway light'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/neck\/collarbone/i, 41), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Soft chin-lift inches apart with parted lips and magnetic heavy-lidded eye contact'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Partner whispering near her neck/collarbone as her fingers grip his collar'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/arm raised behind head/i, 37), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Intimate mirror reflection embrace with her head tilted back against his shoulder')] },
    { id: 'tattoo-artist-flirt-2x2', title: 'Tattoo Artist & Model Flirt (2×2)', sub: '4 Frames · Collarbone stencil → Waist steady → Close whisper → Mirror ink check', icon: '🖋️', frameCount: 4, global: { sbVenue: vFind('Atelier', 7), sbHair: hFind('Messy French twist', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Tattoo/i, 17), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Tattoo artist leaning close to align collarbone stencil while she holds lingering flirty eye contact'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Artist steadying her waist/shoulder as she glances back over her shoulder with a coy smile'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Artist stretching skin beside her collarbone/shoulder while her fingertips rest lightly on his forearm'), makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Standing close together at the studio mirror admiring fresh ink with a playful wink')] },
    { id: 'mua-vanity-flirt-2x2', title: 'MUA & Model Vanity Flirt (2×2)', sub: '4 Frames · Chin-lift gloss → Mirror hair pin → Cheekbone highlight → Over-shoulder wink', icon: '💄', frameCount: 4, global: { sbVenue: vFind('Backstage', 2), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[3] }, frames: [makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/winged liner/i, 15), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'MUA gently tilting her chin upward for lip tint while she holds intense flirty eye contact'), makeFrame(C(/Two-Shot/i, 5), A(/3\/4 Side/i, 2), X(/Pinning upper waves/i, 2), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Playful smirk in vanity mirror as MUA stands close behind pinning front hair back'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/dusting fine luminous powder/i, 16), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Leaning in close during cheekbone highlight sweep, her fingers grazing his wrist'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Coy over-the-shoulder wink as MUA smooths hair over her collarbone')] },
    { id: 'gym-partner-flirt-2x2', title: 'Gym Partner Spot & Flirt (2×2)', sub: '4 Frames · Rack spot smirk → Water tease → Mirror shoulder-to-shoulder → Stretch eye contact', icon: '🏋️', frameCount: 4, global: { sbVenue: vFind('Fitness', 0), sbHair: hFind('High ponytail', 10), sbHairMoisture: 'damp', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/backless cutting stool|doorway/i, 0), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Training partner spotting closely behind her waist at the rack as she glances back with a smirk'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/marble counter|railing/i, 30), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Partner standing close behind her gripping her waist to guide posture and sweeping damp hair off her neck'), makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Leaning shoulder-to-shoulder at the gym mirror with a coy parted-lip smile'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Partner-assisted mat stretch with warm lingering eye contact')] },
    { id: 'salon-basin-flirt-2x2', title: 'Salon Basin & Chair-Spin Flirt (2×2)', sub: '4 Frames · Basin upward gaze → Ear tuck → Hot towel whisper → After-hours chair spin', icon: '🚿', frameCount: 4, global: { sbVenue: vFind('Salon', 1), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'wet', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[1] }, frames: [makeFrame(C(/Overhead/i, 8), A(/High 35/i, 8), X(/Reclined peacefully/i, 3), V(/Inherit/i, 0), M(/Wet/i, 3), L(/Window Light/i, 2), 'Reclined at shampoo basin gazing warmly up at male barber as he traces temple'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/behind ear/i, 21), V(/Inherit/i, 0), M(/Wet/i, 3), L(/Window Light/i, 2), 'Barber tucking damp strand behind her ear while she bites her lower lip softly'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/hot towel/i, 13), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Window Light/i, 2), 'Barber pressing warm towel around nape leaning close to whisper'), makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'After-hours chair spin toward barber in dim evening shop light with playful smirk')] },
    { id: 'romance-candlelight-tease-2x2', title: 'Candlelight to Doorway Tease (2×2)', sub: '4 Frames · Table smirk → Tie pull → Hallway wall → Neck whisper', icon: '🕯️', frameCount: 4, global: { sbVenue: vFind('Lounge', 17), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/chin lightly on knuckles/i, 40), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Across candlelit table resting chin on knuckles with a coy raised-brow smirk'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Wrapping fingers around his tie/collar pulling him down to eye level'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Pressed lightly against dim hallway wall with his hand resting at her waist'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/neck\/collarbone/i, 41), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Candlelight/i, 7), 'Close neck whisper with parted-lip anticipation in warm amber bokeh')] },
    { id: 'romance-morning-after-2x2', title: 'Morning-After Kitchen Flirt (2×2)', sub: '4 Frames · Oversized shirt → Counter waist pull → Coffee smirk → Temple kiss', icon: '☕', frameCount: 4, global: { sbVenue: vFind('Apartment', 8), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Slipping into an oversized shirt glancing back over her shoulder in morning sunlight'), makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Seated on kitchen counter as he steps close between her knees with hands on her hips'), makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Holding warm coffee mug with a playful wink and parted-lip smile'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/warm laugh/i, 33), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Golden Rim/i, 10), 'Forehead-to-temple laugh inches apart in golden window light')] },
    { id: 'silk-robe-seduction-2x2', title: 'Silk Robe & Lip-Bite Seduction (2×2)', sub: '4 Frames · Strap slip → Collarbone trace → Arm-lift arch → Playful wink', icon: '🥂', frameCount: 4, global: { sbVenue: vFind('Backstage', 2), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[3] }, frames: [makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Off-shoulder silk robe slipping slightly with a sultry parted-lip half-smile'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/neck\/collarbone/i, 41), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Fingertips tracing lightly along her bare collarbone with a soft lip-bite'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/arm raised behind head/i, 37), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Raising one arm behind her head with relaxed torso arch and dreamy eyes'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Leaning closer toward the lens with a cheeky playful wink')] },
    { id: 'backless-ink-seduction-2x2', title: 'Backless Spine & Ink Seduction (2×2)', sub: '4 Frames · Over-shoulder back → Hair sweep → Chin-dip gaze → Playful wink', icon: '🖤', frameCount: 4, global: { sbVenue: vFind('Atelier', 7), sbHair: hFind('Messy French twist', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Rear over-shoulder/i, 11), A(/Tracking/i, 9), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Over-the-shoulder backless view revealing spine contour with a coy half-smile'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/behind ear/i, 21), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Sweeping all hair over one shoulder exposing bare nape and collarbone'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Chin dipped toward bare shoulder gazing steadily back through lashes'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Playful wink over the shoulder in warm architectural studio light')] },
    { id: 'tattoo-active-ink-2x2', title: 'Active 2-Person Tattoo Craft & Skin Stretch (2×2)', sub: '4 Frames · Thermal stencil press → Hair sweep → Skin-stretch needle pass → Balm wipe', icon: '🖋️', frameCount: 4, global: { sbVenue: vFind('Atelier', 7), sbHair: hFind('Messy French twist', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Tattoo/i, 17), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Male tattoo artist pressing thermal stencil onto her collarbone while she holds lingering eye contact'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/behind ear/i, 21), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Artist sweeping loose hair strands off her shoulder and clipping them clear'), makeFrame(C(/Extreme 100mm macro/i, 9), A(/3\/4 Side/i, 2), X(/Tattoo/i, 17), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Artist stretching skin taut beside her waist/rib during active single-needle linework'), makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Smoothing soothing balm across finished ink together in the studio mirror')] },
    { id: 'mua-active-lip-polish-2x2', title: 'Active 2-Person MUA Lipstick & Polish (2×2)', sub: '4 Frames · Chin-steady lip brush → Winged liner → Collarbone shimmer → Mirror wink', icon: '💄', frameCount: 4, global: { sbVenue: vFind('Backstage', 2), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[3] }, frames: [makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/lip tint/i, 35), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Male MUA resting pinky along her chin while gliding satin lip brush across parted lips'), makeFrame(C(/Extreme 100mm macro/i, 9), A(/3\/4 Side/i, 2), X(/winged liner/i, 15), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Leaning inches away drawing crisp winged eyeliner as her fingers rest on his wrist'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/neck\/collarbone/i, 41), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Sweeping luminous shimmer polish across her bare collarbone and shoulders'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Unclipping glossy waves over her shoulders with a shared mirror wink')] },
    { id: 'gym-active-waist-deadlift-2x2', title: 'Active 2-Person Waist Spot & Form Coaching (2×2)', sub: '4 Frames · Ponytail adjust → Deadlift waist hinge → Mirror elbow guide → Mat stretch', icon: '🏋️‍♀️', frameCount: 4, global: { sbVenue: vFind('Fitness', 0), sbHair: hFind('High ponytail', 10), sbHairMoisture: 'damp', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/doorway light|Inspecting/i, 4), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Male trainer adjusting her ponytail clear of her neck before heavy barbell work'), makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/spread fingertips/i, 20), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Standing close behind gripping her waist and hips to guide her deadlift hinge'), makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Guiding her elbows and ribs during overhead press as eyes lock in the mirror'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Kneeling on mat resting hands on her waist and shoulders to guide cool-down stretch')] },
    { id: 'salon-active-bangs-craft-2x2', title: 'Active 2-Person Barber Bangs & Blowout Craft (2×2)', sub: '4 Frames · Section clips → Curtain bangs trim → Round-brush curl → Mirror bangs check', icon: '✂️', frameCount: 4, global: { sbVenue: vFind('Salon', 1), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'damp', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[1] }, frames: [makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Pinning upper waves/i, 2), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Inherit/i, 0), 'Male barber pinning duckbill clips along her cheekbones while she bites her lip softly'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/scissor snip/i, 9), V(/Inherit/i, 0), M(/Damp/i, 2), L(/Vanity Spotlight/i, 1), 'Barber standing in front point-cutting damp curtain bangs inches from her eyes'), makeFrame(C(/Two-Shot/i, 5), A(/3\/4 Side/i, 2), X(/round brush/i, 11), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Barber rolling ceramic round brush through jawline ends as eyes lock in mirror'), makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Barber parting finished bangs with fingertips as they smile together in mirror')] },
    { id: 'romance-active-dress-zip-2x2', title: 'Active 2-Person Dressing & Kitchen Hold (2×2)', sub: '4 Frames · Dress zip-up → Nape hair sweep → Kitchen waist hold → Mirror embrace', icon: '👗', frameCount: 4, global: { sbVenue: vFind('Apartment', 8), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Rear over-shoulder/i, 11), A(/Tracking/i, 9), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Partner standing behind slowly zipping up her dress as fingers brush bare spine'), makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/behind ear/i, 21), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Sweeping hair aside off her nape while fastening a delicate necklace'), makeFrame(C(/Three-quarter fashion/i, 1), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Standing close behind at the kitchen counter wrapping arms around her waist'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/neck\/collarbone/i, 41), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Lingering mirror embrace inches apart before heading out')] },
    { id: 'six-panel-active-duo-craft', title: '6-Panel Active 2-Person Craft & Seduction (2×3)', sub: '6 Frames · Prep adjust → Waist/chin steady → Active craft → Hair sweep → Mirror eye-lock → Wink', icon: '🎞️', frameCount: 6, global: { sbVenue: vFind('Salon', 1), sbHair: hFind('Feathered butterfly wolf cut', hair.length - 1), sbHairMoisture: 'dry', sbVeil: hairFaceCoverageOpts[0], sbOutfit: outfit[0], wardrobeMode: 'ensemble', sbCapeWrap: sbCapesAndExtraApparel[0] }, frames: [makeFrame(C(/Two-Shot/i, 5), A(/Eye-Level/i, 0), X(/Seated quietly/i, 1), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Inherit/i, 0), 'Male practitioner/partner leaning close to prep hair and posture'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/Leaning slightly forward/i, 36), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Vanity Spotlight/i, 1), 'Gently steadying her chin/waist with lingering eye contact'), makeFrame(C(/Two-Shot/i, 5), A(/3\/4 Side/i, 2), X(/scissor snip/i, 9), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Active studio craft inches apart with focused precision'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/behind ear/i, 21), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Sweeping loose hair strands off her neck and collarbone'), makeFrame(C(/Waist-up/i, 2), A(/3\/4 Side/i, 2), X(/glancing back over shoulder/i, 38), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Checking finished work together in the mirror with coy half-smile'), makeFrame(C(/Chest-up/i, 6), A(/Eye-Level/i, 0), X(/Playful wink/i, 39), V(/Inherit/i, 0), M(/Dry/i, 1), L(/Window Light/i, 2), 'Playful closing wink standing close together')] }
  ];

  // --- Storyboard State ---
  let frameCount = 4;
  let outputMode = 'pack';
  let sbHideBust = false;
  let sbNoCape = false;
  let sbStanding = false;  // false = sitting (default), true = standing
  let sbLockHair = true;
  let sbLockOutfit = true;
  let sbOverlapHair = false;
  let sbOverlapOutfit = false;
  let sbOverlapGlasses = false;
  let sbHairKey = 'butterfly';
  let sbOutfitKey = 'charcoal_zip';
  let sbGlassesKey = 'clear_frames';
  let activeShotTab = 'all';
  let frames = [
    makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Seated quietly/i, 1), 0, 0, 0, ''),
    makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/misting water bottle/i, 10), 0, 0, 0, ''),
    makeFrame(C(/Extreme 100mm macro/i, 9), A(/3\/4 Side/i, 2), X(/scissor snip/i, 9), 0, 0, 0, ''),
    makeFrame(C(/Three-quarter fashion/i, 1), A(/3\/4 Side/i, 2), X(/closed-lip smirk/i, 28), 0, 0, 0, ''),
    makeFrame(C(/Chest-up/i, 6), A(/Profile 90/i, 3), X(/behind ear/i, 21), 0, 0, 0, ''),
    makeFrame(C(/Rear over-shoulder/i, 11), A(/Tracking/i, 9), X(/rear-to-3\/4 turn/i, 29), 0, 0, 0, '')
  ];
  const sbChecks = {
    strictIdentity: true,
    strictWardrobe: true,
    solitarySubject: true,
    naturalSkin: true,
    noText: true
  };

  function syncModeButtons() {
    document.getElementById('btnPackMode')?.classList.toggle('active', outputMode === 'pack');
    document.getElementById('btnGridMode')?.classList.toggle('active', outputMode === 'grid');
  }

  function resolveFrameDetails(idx, ctx) {
    const { values, val } = ctx;
    const globalHairMoisture = ctx.getMoisture();
    const fr = frames[idx] || makeFrame(0, 0, 0, 0, 0, 0, '', 0);
    const crop = sbFrameCrops[fr.cropIdx] || sbFrameCrops[0];
    const angle = sbFrameAngles[fr.angleIdx] || sbFrameAngles[0];
    const action = sbFrameActions[fr.actIdx] || sbFrameActions[0];
    const veilOverride = sbFrameVeilOverrides[fr.veilIdx] || sbFrameVeilOverrides[0];
    const moistOverride = sbFrameMoistureOverrides[fr.moistIdx] || sbFrameMoistureOverrides[0];
    const lightTwist = sbFrameLightTwists[fr.lightIdx] || sbFrameLightTwists[0];
    const lensOverride = sbFrameLenses[fr.lensIdx || 0] || sbFrameLenses[0];
    const lensText = (lensOverride && lensOverride.text !== 'inherit') ? lensOverride.text : 'natural 50mm editorial lens';

    const hairText = val('sbHair');
    const hairArch = detectHairArchitecture(values.sbHair, hairText);
    const effVeilOpt = (veilOverride.text === 'inherit') ? values.sbVeil : veilOverride;
    const veilTier = parseVeilTier(effVeilOpt?.label || '');
    const veilRuleObj = getVeilRule(veilTier, hairArch);

    const effMoist = (moistOverride.text === 'inherit') ? globalHairMoisture : moistOverride.text;
    const moistStr = effMoist === 'wet'
      ? 'thoroughly soaked wet hair hanging in heavy ribbons clinging cleanly to temples and nape'
      : (effMoist === 'damp'
        ? 'freshly spray-misted damp strands with fine droplets and cool sheen'
        : 'completely dry blown-out hair with natural bounce and airy movement');

    const sbObfuscMode = values.sbFaceObfuscMode?.text || 'none';
    const hasSbObfusc = (sbObfuscMode !== 'none' && sbObfuscMode !== 'hair_veil');
    const isConcealed = /conceal|shield|lateral side-profile|looking away/i.test(angle.label + ' ' + action.label) || ['65_70', '80_85', '95_100'].includes(veilTier) || hasSbObfusc;
    const cleanAct = isConcealed ? sanitizeHiddenFaceText(action.text, true, veilTier, sbObfuscMode) : action.text;
    const sbObfuscClause = buildObfuscClause(sbObfuscMode, hairArch);

    return {
      idx: idx + 1, crop, angle, action, cleanAct,
      effVeilOpt, veilTier, veilRuleObj,
      effMoist, moistStr, lensText,
      lightText: lightTwist.text ? lightTwist.text : val('sbGlobalLight'),
      note: fr.note ? fr.note.trim() : '',
      isConcealed, sbObfuscClause, hasSbObfusc
    };
  }

  function buildShotPrompt(det, globalCtx, ctx) {
    const { values } = ctx;
    const refDirectives = root.AfterglowRefPicker?.getPromptDirectives({
      studio: 'storyboard', veilTier: det.veilTier, hideEyes: det.isConcealed,
      obfuscMode: values.sbFaceObfuscMode?.text || 'none'
    });
    const isAiFace = refDirectives?.isAiFace;
    const cleanActLbl = (det.action.label || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim();
    const shotHeader = isAiFace
      ? `${refDirectives?.headerPrefix || 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER'} — STORYBOARD SHOT 0${det.idx}: ${cleanActLbl.toUpperCase()}`
      : `REFERENCE-IMAGE EDIT — STORYBOARD SHOT 0${det.idx}: ${cleanActLbl.toUpperCase()}`;
    const subjectLine = isAiFace
      ? `• AI-Generated Protagonist: Fresh autonomous face with selective transfer: ${refDirectives.summaryText} (${globalCtx.hairCol}, haircut: ${globalCtx.hairStr}).`
      : `• Reference Subject: Preserve identical adult Indian woman from reference (${globalCtx.hairCol}, haircut: ${globalCtx.hairStr}).`;
    const cleanSbText = (t) => {
      let s = t || '';
      if (isAiFace && typeof sanitizeForAiFace === 'function') s = sanitizeForAiFace(s);
      if (det.isConcealed && typeof sanitizeHiddenFaceText === 'function') s = sanitizeHiddenFaceText(s, true, det.veilTier, values.sbFaceObfuscMode?.text || 'none');
      return s;
    };
    const extraRefBullets = (!isAiFace && refDirectives?.hasAnyFeature && root.AfterglowRefPicker?.getSelectiveRefBullets)
      ? root.AfterglowRefPicker.getSelectiveRefBullets(refDirectives, ['hairTexture', 'hairColor', 'makeup', 'accessories', 'pose'], globalCtx.sbEx || [])
      : [];

    const lines = [
      (isAiFace && refDirectives?.frontLoadedSubject) ? refDirectives.frontLoadedSubject : '',
      shotHeader,
      '',
      'LOCKED SUBJECT & WORLD CONTINUITY:',
      subjectLine,
      ...(isAiFace && refDirectives?.primaryBullets?.length ? refDirectives.primaryBullets : extraRefBullets),
      `• Locked Apparel: ${globalCtx.wardrobeFull}.${globalCtx.glassesDesc ? ' Eyewear: ' + globalCtx.glassesDesc + '.' : ''}`,
      `• Setting: ${isAiFace ? neutralizeHeritageForAiFace(globalCtx.venue) : globalCtx.venue}. Color grade: ${globalCtx.grade}.`,
      '',
      `FRAME 0${det.idx} CHOREOGRAPHY & STATE:`,
      `• Framing & Optics: ${cleanSbText(det.crop.text)} captured from ${cleanSbText(det.angle.text)} with ${det.lensText}.`,
      `• Moment & Action: ${cleanSbText(det.cleanAct)}.`,
      `• Active Hair Moisture: ${det.moistStr}.`,
      det.sbObfuscClause ? `• Face Privacy: ${det.sbObfuscClause}` : '',
      det.effVeilOpt?.text ? `• Facial Veil Coverage: ${det.effVeilOpt.text}.` : '',
      det.veilRuleObj?.strict ? `• STRICT VEIL ENFORCEMENT: ${det.veilRuleObj.strict}` : '',
      `• Lighting & Ratio: ${cleanSbText(det.lightText)}. Aspect ratio: ${globalCtx.aspect}.`,
      det.note ? `• Director Note: ${cleanSbText(det.note)}` : '',
      globalCtx.customDir ? `• Series Note: ${globalCtx.customDir}` : '',
      '',
      'CONTINUITY & REALISM SAFEGUARDS:',
      globalCtx.checks.map(c => '• ' + c).join('\n'),
      ...(globalCtx.gridClauses || []),
      (isAiFace && refDirectives?.closingMandate) ? `\n${refDirectives.closingMandate}` : '',
      '',
      'AVOID / NEGATIVE GUIDANCE:',
      dedupeNegatives([...globalCtx.getNegatives(det), ...(globalCtx.bustNegs || [])]).map(n => '• ' + n).join('\n')
    ].filter(x => x !== null && x !== undefined);
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function renderFilmstrip(resolved, ctx) {
    const stripEl = document.getElementById('sbFilmstrip');
    if (!stripEl) return;
    stripEl.innerHTML = '';
    resolved.forEach((d, idx) => {
      const box = document.createElement('div');
      box.className = 'sb-film-box' + (activeShotTab === String(d.idx) ? ' active' : '');
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-pressed', String(activeShotTab === String(d.idx)));
      const cropLabel = d.crop.label.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').split(/[·—]/)[0].trim() || `Shot 0${d.idx}`;
      box.innerHTML = `
        <div class="sb-film-head">
          <span class="sb-film-tag">Shot 0${d.idx}</span>
          <span class="sb-film-crop">${ctx.escapeHtml(cropLabel)}</span>
        </div>
        <div class="sb-film-act" title="${ctx.escapeHtml(d.action.label)}">${ctx.escapeHtml(d.action.label)}</div>
        <div class="sb-film-btns">
          <button type="button" class="sb-film-swap-btn" data-swap="prev" ${idx === 0 ? 'disabled' : ''} title="Move Earlier">◀</button>
          <button type="button" class="sb-film-swap-btn" data-swap="next" ${idx === frameCount - 1 ? 'disabled' : ''} title="Move Later">▶</button>
        </div>
      `;
      box.addEventListener('click', (e) => {
        if (e.target.closest('.sb-film-swap-btn')) return;
        activeShotTab = String(d.idx);
        ctx.buildPrompt();
      });
      box.addEventListener('keydown', (e) => {
        if (e.target.closest('.sb-film-swap-btn')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activeShotTab = String(d.idx);
          ctx.buildPrompt();
        }
      });
      box.querySelector('[data-swap="prev"]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (idx > 0) {
          [frames[idx - 1], frames[idx]] = [frames[idx], frames[idx - 1]];
          ctx.renderFields();
          ctx.buildPrompt();
          ctx.toast(`◀ Swapped Shot 0${idx} & Shot 0${idx + 1}`);
        }
      });
      box.querySelector('[data-swap="next"]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (idx < frameCount - 1) {
          [frames[idx], frames[idx + 1]] = [frames[idx + 1], frames[idx]];
          ctx.renderFields();
          ctx.buildPrompt();
          ctx.toast(`▶ Swapped Shot 0${idx + 1} & Shot 0${idx + 2}`);
        }
      });
      stripEl.appendChild(box);
    });
  }

  function renderFrameDirector(sp, ctx) {
    const bar = document.createElement('div');
    bar.className = 'sb-frame-toolbar';
    bar.innerHTML = `
      <div>
        <strong style="font-size:13px;color:var(--ink);display:block;">Sequence Length (${frameCount} Shots)</strong>
        <span style="font-size:11px;color:var(--muted);">Choose 3-panel triptych, 4-shot 2×2 story, or 6-frame contact strip.</span>
      </div>
      <div class="seg-control">
        <button type="button" class="seg-btn ${frameCount === 3 ? 'active' : ''}" data-fc="3">3 Frames</button>
        <button type="button" class="seg-btn ${frameCount === 4 ? 'active' : ''}" data-fc="4">4 Frames</button>
        <button type="button" class="seg-btn ${frameCount === 6 ? 'active' : ''}" data-fc="6">6 Frames</button>
      </div>`;
    bar.querySelectorAll('[data-fc]').forEach(b => b.addEventListener('click', () => {
      frameCount = Number(b.dataset.fc);
      if (activeShotTab !== 'all' && Number(activeShotTab) > frameCount) activeShotTab = 'all';
      ctx.renderFields();
      ctx.buildPrompt();
    }));
    sp.appendChild(bar);

    const optsHtml = (arr, sel) => {
      const cats = [...new Set(arr.map(o => o.cat).filter(Boolean))];
      if (cats.length >= 2) {
        return cats.map(c => {
          const groupItems = arr.map((o, i) => ({ o, i })).filter(item => item.o.cat === c);
          const groupName = formatCat(c).toUpperCase();
          return `<optgroup label="${ctx.escapeHtml(groupName)}">${groupItems.map(({ o, i }) => `<option value="${i}" ${i === sel ? 'selected' : ''}>${ctx.escapeHtml(o.label)}</option>`).join('')}</optgroup>`;
        }).join('');
      }
      return arr.map((o, i) => `<option value="${i}" ${i === sel ? 'selected' : ''}>${ctx.escapeHtml(o.label)}</option>`).join('');
    };

    const grid = document.createElement('div');
    grid.className = 'sb-frame-grid';
    for (let idx = 0; idx < frameCount; idx++) {
      const fr = frames[idx] || makeFrame(2, 0, 1, 0, 0, 0, '');
      frames[idx] = fr;
      const card = document.createElement('div');
      card.className = 'sb-frame-card';
      card.dataset.frameIdx = idx;
      card.innerHTML = `
        <div class="sb-frame-head">
          <span class="sb-frame-badge">Shot 0${idx + 1} · Narrative Beat</span>
          <div class="sb-frame-controls">
            <button type="button" class="btn btn-quiet btn-small sb-up" ${idx === 0 ? 'disabled' : ''} title="Move Earlier">↑</button>
            <button type="button" class="btn btn-quiet btn-small sb-down" ${idx === frameCount - 1 ? 'disabled' : ''} title="Move Later">↓</button>
            <button type="button" class="btn btn-secondary btn-small sb-roll" title="Randomize this frame">🎲 Roll shot</button>
          </div>
        </div>
        <div class="sb-row-2">
          <div><label class="sb-label">Shot Framing &amp; Crop</label><select class="sb-select sb-crop">${optsHtml(sbFrameCrops, fr.cropIdx)}</select></div>
          <div><label class="sb-label">Camera Angle</label><select class="sb-select sb-angle">${optsHtml(sbFrameAngles, fr.angleIdx)}</select></div>
        </div>
        <div><label class="sb-label">Action &amp; Story Progression</label><select class="sb-select sb-action">${optsHtml(sbFrameActions, fr.actIdx)}</select></div>
        <div class="sb-row-3">
          <div><label class="sb-label">Frame Veil % Override</label><select class="sb-select sb-veil">${optsHtml(sbFrameVeilOverrides, fr.veilIdx)}</select></div>
          <div><label class="sb-label">Frame Moisture Override</label><select class="sb-select sb-moist">${optsHtml(sbFrameMoistureOverrides, fr.moistIdx)}</select></div>
          <div><label class="sb-label">Lighting Accent Twist</label><select class="sb-select sb-light">${optsHtml(sbFrameLightTwists, fr.lightIdx)}</select></div>
        </div>
        <div class="sb-row-2">
          <div><label class="sb-label">Frame Lens Override</label><select class="sb-select sb-lens">${optsHtml(sbFrameLenses, fr.lensIdx || 0)}</select></div>
          <div><label class="sb-label">Optional Shot Note (Props, gaze tweak, hand position)</label><input type="text" class="sb-input sb-note" placeholder="e.g., chin tilted subtly downward catching silver mist bottle glow…" value="${ctx.escapeHtml(fr.note || '')}"></div>
        </div>
      `;
      card.querySelector('.sb-crop').addEventListener('change', e => { fr.cropIdx = Number(e.target.value); ctx.buildPrompt(); });
      card.querySelector('.sb-angle').addEventListener('change', e => { fr.angleIdx = Number(e.target.value); ctx.buildPrompt(); });
      card.querySelector('.sb-action').addEventListener('change', e => { fr.actIdx = Number(e.target.value); ctx.buildPrompt(); });
      card.querySelector('.sb-veil').addEventListener('change', e => { fr.veilIdx = Number(e.target.value); ctx.buildPrompt(); });
      card.querySelector('.sb-moist').addEventListener('change', e => { fr.moistIdx = Number(e.target.value); ctx.buildPrompt(); });
      card.querySelector('.sb-light').addEventListener('change', e => { fr.lightIdx = Number(e.target.value); ctx.buildPrompt(); });
      card.querySelector('.sb-lens').addEventListener('change', e => { fr.lensIdx = Number(e.target.value); ctx.buildPrompt(); });
      card.querySelector('.sb-note').addEventListener('input', e => { fr.note = e.target.value; ctx.buildPrompt(); });
      card.querySelector('.sb-roll').addEventListener('click', () => {
        fr.cropIdx = Math.floor(Math.random() * sbFrameCrops.length);
        fr.angleIdx = Math.floor(Math.random() * sbFrameAngles.length);
        fr.actIdx = Math.floor(Math.random() * sbFrameActions.length);
        ctx.renderFields();
        ctx.buildPrompt();
        ctx.toast(`🎲 Rolled fresh direction for Shot 0${idx + 1}`);
      });
      card.querySelector('.sb-up').addEventListener('click', () => {
        if (idx > 0) { [frames[idx - 1], frames[idx]] = [frames[idx], frames[idx - 1]]; ctx.renderFields(); ctx.buildPrompt(); }
      });
      card.querySelector('.sb-down').addEventListener('click', () => {
        if (idx < frameCount - 1) { [frames[idx], frames[idx + 1]] = [frames[idx + 1], frames[idx]]; ctx.renderFields(); ctx.buildPrompt(); }
      });
      grid.appendChild(card);
    }
    sp.appendChild(grid);
  }

  const filterBy = (key) => (opts, ctx) => {
    const f = ctx.values[key]?.text;
    if (!f || f === 'all') return opts;
    const sub = opts.filter(o => o.cat === f || o.cat === 'all');
    return sub.length ? sub : opts;
  };

  const studioConfig = {
    id: 'storyboard',
    studioLabel: 'Multi-Frame Storyboarder',
    exportSlug: 'storyboard',
    globalName: 'AfterglowStoryboard',
    storageKey: 'afterglow_storyboarder_v1',
    historyKey: 'afterglow_storyboarder_hist_v1',
    downloadFilename: 'afterglow-storyboard-pack.txt',
    presetStripTitle: 'Story arc presets & narrative templates',
    presetStripDesc: 'Load a linked multi-shot sequence or unified contact sheet grid in one click.',
    outputEyebrow: 'Multi-Frame Sequence Output',
    outputTitle: 'Your storyboard, assembled',
    outputDesc: 'Inspect individual shot prompts or toggle unified multi-panel grid layout.',
    defaultRatio: '3:4',
    ratios: ['3:4', '4:5', '9:16', '1:1', '3:2', '16:9'],
    hasFilmstrip: true,
    hasShotTabs: true,
    modeToggle: { idA: 'btnPackMode', labelA: '📑 Shot Pack', idB: 'btnGridMode', labelB: '✦ Unified Grid' },
    refSectionId: 'sbGlobalCastSec',
    moistureSectionId: 'sbGlobalCastSec',
    wardrobeSeparates: {
      sectionId: 'sbWorldSec',
      ensembleId: 'btnSbEnsemble',
      separatesId: 'btnSbSeparates',
      ensembleLabel: '👗 Full Outfit Ensemble',
      separatesLabel: '👚 Modular Tops & Bottoms',
      ensembleFields: ['sbOutfitCategory', 'sbOutfit'],
      separatesFields: ['topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling']
    },
    customFinishOnly: true,
    rerenderFieldIds: new Set(['sbHairCategory', 'sbOutfitCategory', 'topCategory', 'bottomCategory']),
    formatCat,

    sections: [
      { id: 'sbGlobalCastSec', name: 'Global Cast & Hair', short: 'CAST', icon: '✂', desc: 'Lock identity, haircut silhouette, baseline veil %, and baseline hair moisture across every shot.', fields: ['sbHair', 'sbHairColor', 'sbVeil'], fineTuneFields: ['sbHairCategory', 'sbFaceObfuscMode'] },
      { id: 'sbWorldSec', name: 'Global World & Wardrobe', short: 'WORLD', icon: '👗', desc: 'Choose unified location, full outfit or separates, color grade, lighting baseline, and ratio.', fields: ['sbVenue', 'sbGlobalLight', 'sbColorGrade', 'sbOutfit', 'topPiece', 'bottomPiece'], fineTuneFields: ['sbOutfitCategory', 'topCategory', 'bottomCategory', 'midriffStyling', 'sbCapeWrap', 'aspect'] },
      { id: 'sbFramesSec', name: 'Frame-by-Frame Sequencer', short: 'FRAMES', icon: '🎞️', desc: 'Choreograph 3, 4, or 6 frames with independent Crop, Angle, Beat, Veil %, Moisture & Lighting overrides.', fields: [] },
      { id: 'finish', name: 'Continuity & Controls', short: 'FINISH', icon: '✦', desc: 'Global anti-drift rules, solitary protagonist safeguards, custom notes, and exclusions.', fields: [] }
    ],

    fields: {
      sbHairCategory: { label: 'Global Haircut Family (355 styles)', opts: HAIR_FAMILIES, def: 0, section: 'sbGlobalCastSec', fineTune: true },
      sbHair: { label: 'Global Locked Haircut (Identical Across All Frames)', opts: hair, def: 0, section: 'sbGlobalCastSec', filterCatField: 'sbHairCategory', filterOpts: filterBy('sbHairCategory') },
      sbHairColor: { label: 'Locked Hair Color', opts: sbHairColors, def: 0, section: 'sbGlobalCastSec' },
      sbVeil: { label: 'Global Baseline Veil % (Can Override Per Frame)', opts: hairFaceCoverageOpts, def: 0, section: 'sbGlobalCastSec' },
      sbFaceObfuscMode: { label: 'Global Face Concealment Method', opts: faceObfuscModeOpts, def: 0, section: 'sbGlobalCastSec', fineTune: true },

      sbVenue: { label: 'Global Environment & Architectural Setting', opts: sbWorldVenues, def: 0, section: 'sbWorldSec' },
      sbGlobalLight: { label: 'Baseline Lighting Setup', opts: sbGlobalLightings, def: 0, section: 'sbWorldSec' },
      sbColorGrade: { label: 'Unified Color Grade & Film Stock', opts: sbColorGrades, def: 0, section: 'sbWorldSec' },
      aspect: { label: 'Sequence Image Aspect Ratio', opts: sbAspects, def: 0, section: 'sbWorldSec', fineTune: true },

      sbOutfitCategory: { label: 'Global Ensemble Family', opts: OUTFIT_FAMILIES, def: 0, section: 'sbWorldSec', fineTune: true },
      sbOutfit: { label: 'Global Full Outfit Ensemble', opts: outfit, def: 0, section: 'sbWorldSec', filterCatField: 'sbOutfitCategory', filterOpts: filterBy('sbOutfitCategory') },
      topCategory: { label: 'Top Piece Category', opts: TOP_FAMILIES, def: 0, section: 'sbWorldSec', fineTune: true },
      topPiece: { label: 'Locked Top Garment (Tees, Shirts, Sweaters, Tops)', opts: topPieces, def: 0, section: 'sbWorldSec', filterCatField: 'topCategory', filterOpts: filterBy('topCategory') },
      bottomCategory: { label: 'Bottom Piece Category', opts: BOTTOM_FAMILIES, def: 0, section: 'sbWorldSec', fineTune: true },
      bottomPiece: { label: 'Locked Bottom Garment (Jeans, Trousers, Skirts, Shorts)', opts: bottomPieces, def: 0, section: 'sbWorldSec', filterCatField: 'bottomCategory', filterOpts: filterBy('bottomCategory') },
      midriffStyling: { label: 'Waistline & Midriff Styling', opts: midriffStylings, def: 0, section: 'sbWorldSec', fineTune: true },
      sbCapeWrap: { label: 'Optional Prep Drape (Cape / Robe / Spa Wrap Over Outfit)', opts: sbCapesAndExtraApparel, def: 0, section: 'sbWorldSec', fineTune: true }
    },

    starterPresets: storyArcPresets,

    renderSpecialSection(secId, sp, ctx) {
      if (secId === 'sbFramesSec') {
        renderFrameDirector(sp, ctx);
      } else if (secId === 'finish') {
        const isAiFace = root.AfterglowRefPicker?.getFaceMode?.() === 'ai_generated';
        sp.innerHTML = `
          <div class="collage-director-card" style="margin-top:8px;">
            <h3 style="font-size:14px;margin:0 0 10px 0;color:var(--ink);">Global Series Continuity Safeguards</h3>
            <div class="checks" style="margin-bottom:14px;">
              <label class="check" style="display:${isAiFace ? 'none' : 'flex'};"><input type="checkbox" id="chkSId" ${sbChecks.strictIdentity ? 'checked' : ''}><span>Strict Reference Face Across Every Shot</span></label>
              <label class="check"><input type="checkbox" id="chkSWard" ${sbChecks.strictWardrobe ? 'checked' : ''}><span>Strict Haircut &amp; Wardrobe Continuity</span></label>
              <label class="check"><input type="checkbox" id="chkSSol" ${sbChecks.solitarySubject ? 'checked' : ''}><span>Solitary Female Protagonist Rule</span></label>
              <label class="check"><input type="checkbox" id="chkSSkin" ${sbChecks.naturalSkin ? 'checked' : ''}><span>Natural Skin Micro-Pores (Zero Retouch)</span></label>
              <label class="check"><input type="checkbox" id="chkSText" ${sbChecks.noText ? 'checked' : ''}><span>Zero Graphic Panel Text or Logos</span></label>
            </div>
            <div class="field-grid">
              <div class="field">
                <div class="label-row"><label for="customDirInput">Series Story Note</label><span class="option-count">Optional</span></div>
                <textarea id="customDirInput" rows="3" placeholder="e.g., maintain identical small nose stud in shots 1 and 2…">${ctx.escapeHtml(ctx.getCustomDirection())}</textarea>
              </div>
              <div class="field">
                <div class="label-row"><label for="extraNegInput">Global Series Exclusions</label><span class="option-count">Optional</span></div>
                <textarea id="extraNegInput" rows="3" placeholder="e.g., mismatched outfit color between frames, inconsistent haircut length…">${ctx.escapeHtml(ctx.getExtraNegative())}</textarea>
              </div>
            </div>
          </div>`;

        [['chkSId', 'strictIdentity'], ['chkSWard', 'strictWardrobe'], ['chkSSol', 'solitarySubject'], ['chkSSkin', 'naturalSkin'], ['chkSText', 'noText']].forEach(([cid, k]) => {
          sp.querySelector('#' + cid)?.addEventListener('change', e => { sbChecks[k] = e.target.checked; ctx.buildPrompt(); });
        });
        sp.querySelector('#customDirInput')?.addEventListener('input', e => { ctx.setCustomDirection(e.target.value); ctx.buildPrompt(); });
        sp.querySelector('#extraNegInput')?.addEventListener('input', e => { ctx.setExtraNegative(e.target.value); ctx.buildPrompt(); });

        const gridCard = document.createElement('div');
        gridCard.className = 'collage-director-card';
        gridCard.style.marginTop = '14px';
        gridCard.innerHTML = `
          <div class="collage-director-header">
            <div class="collage-director-title-group">
              <span class="collage-director-badge">🧩 Output &amp; Collage Grid</span>
              <h4 class="collage-director-title">Storyboard Output Mode &amp; Grid Framing</h4>
              <p class="collage-director-subtitle">Switch between individual shot prompts or one unified multi-panel collage grid.</p>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="btn btn-small ${outputMode === 'pack' ? 'btn-primary' : 'btn-secondary'}" id="btnSbFinishPack">📑 Full Pack (All Shots)</button>
            <button type="button" class="btn btn-small ${outputMode === 'grid' ? 'btn-primary' : 'btn-secondary'}" id="btnSbFinishGrid">✦ Unified Collage Grid</button>
          </div>
          ${outputMode === 'grid' ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
              ${[{ c: 3, lbl: '1×3 Triptych (3 Panels)' }, { c: 4, lbl: '2×2 Grid (4 Panels)' }, { c: 6, lbl: '2×3 Sheet (6 Panels)' }]
                .map(g => `<button type="button" class="btn btn-small ${frameCount === g.c ? 'btn-primary' : 'btn-secondary'} sb-grid-count-btn" data-count="${g.c}">${g.lbl}</button>`).join('')}
            </div>
            <div class="collage-lock-toggles" style="display:flex;gap:14px;flex-wrap:wrap;padding:8px 10px;border-radius:var(--radius-sm);font-size:12px;">
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="sbGridLockHairChk" ${sbLockHair ? 'checked' : ''}><span>💇‍♀️ Same Haircut Across All Panels</span></label>
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="sbGridLockOutfitChk" ${sbLockOutfit ? 'checked' : ''}><span>👗 Same Outfit Across All Panels</span></label>
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="sbGridOverlapHairChk" ${sbOverlapHair ? 'checked' : ''}><span>✂️ Override Haircut</span></label>
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="sbGridOverlapOutfitChk" ${sbOverlapOutfit ? 'checked' : ''}><span>👗 Override Outfit</span></label>
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="sbGridOverlapGlassesChk" ${sbOverlapGlasses ? 'checked' : ''}><span>👓 Override Glasses</span></label>
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="sbGridHideBustChk" ${sbHideBust ? 'checked' : ''}><span>🚫 Hide Bust / Modest Above-Collarbone Crop</span></label>
              ${(() => {
                const sbResText = [ctx.val('sbVenue'), ctx.val('sbCapeWrap'), ...frames.slice(0, frameCount).map(fr => `${sbFrameActions[fr?.actIdx]?.label || ''} ${sbFrameActions[fr?.actIdx]?.text || ''} ${fr?.note || ''}`)].join(' ');
                return root.AfterglowCollages?.isHairCuttingText?.(sbResText)
                  ? `<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="sbGridCapeChk" ${!sbNoCape ? 'checked' : ''}><span>💈 Cutting Cape (${sbNoCape ? 'OFF — Hair on Clothes' : 'ON'})</span></label>
                     <span class="ag-collage-posture-seg" style="display:inline-flex;align-items:center;gap:4px;"><button type="button" class="btn btn-small ${!sbStanding ? 'btn-primary' : 'btn-secondary'}" id="sbGridSitBtn" aria-pressed="${!sbStanding}">🪑 Sitting</button><button type="button" class="btn btn-small ${sbStanding ? 'btn-primary' : 'btn-secondary'}" id="sbGridStandBtn" aria-pressed="${sbStanding}">🧍 Standing</button></span>`
                  : '';
              })()}
            </div>
            ${(sbOverlapHair || sbOverlapOutfit || sbOverlapGlasses) && root.AfterglowCollages ? `
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;">
                ${sbOverlapHair && root.AfterglowCollages.COLLAGE_UPLOADED_HAIRS ? `<div><label for="sbGridUploadedHairSel" class="sb-label">Uploaded Haircut:</label><div class="select-wrap"><select id="sbGridUploadedHairSel" class="director-preset-select">${Object.entries(root.AfterglowCollages.COLLAGE_UPLOADED_HAIRS).map(([k, v]) => `<option value="${ctx.escapeHtml(k)}" ${sbHairKey === k ? 'selected' : ''}>${ctx.escapeHtml(v?.label || k)}</option>`).join('')}</select></div></div>` : ''}
                ${sbOverlapOutfit && root.AfterglowCollages.COLLAGE_UPLOADED_OUTFITS ? `<div><label for="sbGridUploadedOutfitSel" class="sb-label">Uploaded Outfit:</label><div class="select-wrap"><select id="sbGridUploadedOutfitSel" class="director-preset-select">${Object.entries(root.AfterglowCollages.COLLAGE_UPLOADED_OUTFITS).map(([k, v]) => `<option value="${ctx.escapeHtml(k)}" ${sbOutfitKey === k ? 'selected' : ''}>${ctx.escapeHtml(v?.label || k)}</option>`).join('')}</select></div></div>` : ''}
                ${sbOverlapGlasses && root.AfterglowCollages.COLLAGE_UPLOADED_GLASSES ? `<div><label for="sbGridUploadedGlassesSel" class="sb-label">Glasses / Eyewear:</label><div class="select-wrap"><select id="sbGridUploadedGlassesSel" class="director-preset-select">${Object.entries(root.AfterglowCollages.COLLAGE_UPLOADED_GLASSES).map(([k, v]) => `<option value="${ctx.escapeHtml(k)}" ${sbGlassesKey === k ? 'selected' : ''}>${ctx.escapeHtml(v?.label || k)}</option>`).join('')}</select></div></div>` : ''}
              </div>` : ''}
          ` : ''}
        `;
        gridCard.querySelector('#btnSbFinishPack')?.addEventListener('click', () => { outputMode = 'pack'; activeShotTab = 'all'; ctx.renderFields(); ctx.buildPrompt(); });
        gridCard.querySelector('#btnSbFinishGrid')?.addEventListener('click', () => { outputMode = 'grid'; activeShotTab = 'all'; ctx.renderFields(); ctx.buildPrompt(); });
        gridCard.querySelectorAll('.sb-grid-count-btn').forEach(btn => {
          btn.addEventListener('click', () => { frameCount = Number(btn.dataset.count) || 4; activeShotTab = 'all'; ctx.renderFields(); ctx.buildPrompt(); });
        });
        gridCard.querySelector('#sbGridLockHairChk')?.addEventListener('change', e => { sbLockHair = !!e.target.checked; ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridLockOutfitChk')?.addEventListener('change', e => { sbLockOutfit = !!e.target.checked; ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridOverlapHairChk')?.addEventListener('change', e => { sbOverlapHair = !!e.target.checked; ctx.renderFields(); ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridOverlapOutfitChk')?.addEventListener('change', e => { sbOverlapOutfit = !!e.target.checked; ctx.renderFields(); ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridOverlapGlassesChk')?.addEventListener('change', e => { sbOverlapGlasses = !!e.target.checked; ctx.renderFields(); ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridUploadedHairSel')?.addEventListener('change', e => { sbHairKey = e.target.value; ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridUploadedOutfitSel')?.addEventListener('change', e => { sbOutfitKey = e.target.value; ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridUploadedGlassesSel')?.addEventListener('change', e => { sbGlassesKey = e.target.value; ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridHideBustChk')?.addEventListener('change', e => { sbHideBust = !!e.target.checked; ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridCapeChk')?.addEventListener('change', e => { sbNoCape = !e.target.checked; ctx.renderFields(); ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridSitBtn')?.addEventListener('click', () => { sbStanding = false; ctx.setPostureMode?.('sitting'); ctx.renderFields(); ctx.buildPrompt(); });
        gridCard.querySelector('#sbGridStandBtn')?.addEventListener('click', () => { sbStanding = true; ctx.setPostureMode?.('standing'); ctx.renderFields(); ctx.buildPrompt(); });
        sp.appendChild(gridCard);

        const sceneHost = document.createElement('div');
        sceneHost.id = 'finishPremadeSceneWrap';
        sceneHost.className = 'premade-scene-wrap full';
        sceneHost.style.marginTop = '14px';
        sp.appendChild(sceneHost);
        if (root.AfterglowScenes && typeof root.AfterglowScenes.renderSceneCard === 'function') {
          root.AfterglowScenes.renderSceneCard(sceneHost, 'storyboard', () => ctx.buildPrompt());
        }
      }
    },

    onApplyPreset(p, ctx) {
      if (p.frameCount) frameCount = p.frameCount;
      if (p.outputMode === 'pack' || p.outputMode === 'grid') outputMode = p.outputMode;
      if (p.col) {
        if (p.col.hb !== undefined) sbHideBust = !!p.col.hb;
        if (p.col.nc !== undefined) sbNoCape = !!p.col.nc;
        if (p.col.st !== undefined) sbStanding = !!p.col.st;
        if (p.col.lh !== undefined) sbLockHair = !!p.col.lh;
        if (p.col.lo !== undefined) sbLockOutfit = !!p.col.lo;
        if (p.col.oh !== undefined) sbOverlapHair = !!p.col.oh;
        if (p.col.oo !== undefined) sbOverlapOutfit = !!p.col.oo;
        if (p.col.og !== undefined) sbOverlapGlasses = !!p.col.og;
        if (p.col.hk) sbHairKey = p.col.hk;
        if (p.col.ok) sbOutfitKey = p.col.ok;
        if (p.col.gk) sbGlassesKey = p.col.gk;
      }
      const g = p.global || p.set || p.values || p.v || {};
      if (g.wardrobeMode || p.wardrobeMode) ctx.setWardrobeMode(g.wardrobeMode || p.wardrobeMode);
      if (g.sbHairMoisture || p.hairMoisture) ctx.setMoisture(g.sbHairMoisture || p.hairMoisture);
      Object.entries(g).forEach(([k, v]) => {
        if (ctx.fields[k] && v && !ctx.lockedFields.has(k)) {
          const hit = (typeof v === 'object' && v !== null && ctx.fields[k].opts.includes(v))
            ? v
            : ctx.findOptFuzzy(k, typeof v === 'object' ? v?.label : v);
          if (hit) ctx.values[k] = hit;
        }
      });
      if (Array.isArray(p.frames)) {
        p.frames.forEach((f, i) => { if (f) frames[i] = Object.assign({}, f); });
      }
      activeShotTab = 'all';
    },

    onPostureChange(m) {
      if (m === 'standing') sbStanding = true;
      else if (m === 'sitting') sbStanding = false;
    },

    onRatioChange(r, ctx) {
      const m = ctx.fields.aspect.opts.find(o => o.label.includes(r));
      if (m) ctx.values.aspect = m;
    },

    onReset() {
      frameCount = 4;
      outputMode = 'pack';
      activeShotTab = 'all';
      sbHideBust = false;
      sbNoCape = false;
      sbStanding = false;
      sbLockHair = true;
      sbLockOutfit = true;
      sbOverlapHair = false;
      sbOverlapOutfit = false;
      sbOverlapGlasses = false;
      sbHairKey = 'butterfly';
      sbOutfitKey = 'charcoal_zip';
      sbGlassesKey = 'clear_frames';
      Object.assign(sbChecks, { strictIdentity: true, strictWardrobe: true, solitarySubject: true, naturalSkin: true, noText: true });
      frames = [
        makeFrame(C(/Waist-up/i, 2), A(/Eye-Level/i, 0), X(/Seated quietly/i, 1), 0, 0, 0, ''),
        makeFrame(C(/Chest-up/i, 6), A(/3\/4 Side/i, 2), X(/misting water bottle/i, 10), 0, 0, 0, ''),
        makeFrame(C(/Extreme 100mm macro/i, 9), A(/3\/4 Side/i, 2), X(/scissor snip/i, 9), 0, 0, 0, ''),
        makeFrame(C(/Three-quarter fashion/i, 1), A(/3\/4 Side/i, 2), X(/closed-lip smirk/i, 28), 0, 0, 0, ''),
        makeFrame(C(/Chest-up/i, 6), A(/Profile 90/i, 3), X(/behind ear/i, 21), 0, 0, 0, ''),
        makeFrame(C(/Rear over-shoulder/i, 11), A(/Tracking/i, 9), X(/rear-to-3\/4 turn/i, 29), 0, 0, 0, '')
      ];
      syncModeButtons();
    },

    serializeState: () => ({
      fc: frameCount, om: outputMode, ast: activeShotTab, cs: sbChecks, fr: frames,
      col: { hb: sbHideBust, nc: sbNoCape, st: sbStanding, lh: sbLockHair, lo: sbLockOutfit, oh: sbOverlapHair, oo: sbOverlapOutfit, og: sbOverlapGlasses, hk: sbHairKey, ok: sbOutfitKey, gk: sbGlassesKey }
    }),

    deserializeState(raw) {
      if ([3, 4, 6].includes(raw.fc)) frameCount = raw.fc;
      if (raw.om === 'pack' || raw.om === 'grid') outputMode = raw.om;
      if (raw.ast) activeShotTab = raw.ast;
      if (raw.cs) Object.assign(sbChecks, raw.cs);
      const clampIdx = (v, arr) => {
        const n = Number(v);
        if (!Number.isFinite(n)) return 0;
        return Math.max(0, Math.min(arr.length - 1, Math.floor(n)));
      };
      if (Array.isArray(raw.fr) && raw.fr.length >= 3) {
        frames = raw.fr.slice(0, 6).map(f => ({
          cropIdx: clampIdx(f?.cropIdx, sbFrameCrops),
          angleIdx: clampIdx(f?.angleIdx, sbFrameAngles),
          actIdx: clampIdx(f?.actIdx, sbFrameActions),
          veilIdx: clampIdx(f?.veilIdx, sbFrameVeilOverrides),
          moistIdx: clampIdx(f?.moistIdx, sbFrameMoistureOverrides),
          lightIdx: clampIdx(f?.lightIdx, sbFrameLightTwists),
          note: typeof f?.note === 'string' ? f.note : '',
          lensIdx: clampIdx(f?.lensIdx || 0, sbFrameLenses)
        }));
      }
      if (raw.col) {
        if (raw.col.hb !== undefined) sbHideBust = !!raw.col.hb;
        if (raw.col.nc !== undefined) sbNoCape = !!raw.col.nc;
        if (raw.col.st !== undefined) sbStanding = !!raw.col.st;
        if (raw.col.lh !== undefined) sbLockHair = !!raw.col.lh;
        if (raw.col.lo !== undefined) sbLockOutfit = !!raw.col.lo;
        if (raw.col.oh !== undefined) sbOverlapHair = !!raw.col.oh;
        if (raw.col.oo !== undefined) sbOverlapOutfit = !!raw.col.oo;
        if (raw.col.og !== undefined) sbOverlapGlasses = !!raw.col.og;
        if (raw.col.hk) sbHairKey = raw.col.hk;
        if (raw.col.ok) sbOutfitKey = raw.col.ok;
        if (raw.col.gk) sbGlassesKey = raw.col.gk;
      }
      syncModeButtons();
    },

    serializePresetExtra: (ctx) => ({
      frameCount,
      outputMode,
      frames: frames.slice(0, frameCount).map(f => ({ ...f })),
      col: { hb: sbHideBust, nc: sbNoCape, st: sbStanding, lh: sbLockHair, lo: sbLockOutfit, oh: sbOverlapHair, oo: sbOverlapOutfit, og: sbOverlapGlasses, hk: sbHairKey, ok: sbOutfitKey, gk: sbGlassesKey },
      global: { wardrobeMode: ctx.getWardrobeMode(), sbHairMoisture: ctx.getMoisture() }
    }),

    getPresetSub: (ctx) => `${frameCount} Frames · ${ctx.values.sbVenue?.label?.split(' ')[0] || 'Custom'}`,
    getExportDefaultTitle: (ctx) => [ctx.values.sbVenue?.label, `${frameCount} Frames`].filter(Boolean).join(' · ') || 'Storyboard Sequence',

    buildPrompt(ctx) {
      const { values, val } = ctx;
      const globalHairMoisture = ctx.getMoisture();
      const wardrobeMode = ctx.getWardrobeMode();
      const hairText = val('sbHair');
      const hairLabel = values.sbHair?.label || 'cut';
      const hairCol = val('sbHairColor');
      const venue = val('sbVenue');
      const grade = val('sbColorGrade');
      const aspectText = val('aspect');
      const capeWrap = val('sbCapeWrap');

      const baseWardrobe = (wardrobeMode === 'separates')
        ? `a modern two-piece separates outfit featuring ${val('topPiece')} with ${val('bottomPiece')} (${val('midriffStyling')})`
        : val('sbOutfit');
      const resolved = [];
      for (let i = 0; i < frameCount; i++) resolved.push(resolveFrameDetails(i, ctx));
      const isSbHairCutGrid = outputMode === 'grid' && !!root.AfterglowCollages?.isHairCuttingText?.([
        venue, capeWrap, ctx.getActivePreset?.() || '', ...resolved.map(d => `${d.action?.label || ''} ${d.action?.text || ''} ${d.note || ''}`)
      ].join(' '));
      const isSbGridNoCape = isSbHairCutGrid && sbNoCape;
      const wardrobeFull = (capeWrap && !isSbGridNoCape) ? `${baseWardrobe}, layered with ${capeWrap}` : baseWardrobe;

      const sbGlobalVeilTier = parseVeilTier(values.sbVeil?.label || '');
      const sbGlobalObfuscMode = values.sbFaceObfuscMode?.text || 'none';
      const hasSbGlobalObfusc = (sbGlobalObfuscMode !== 'none' && sbGlobalObfuscMode !== 'hair_veil');
      const isSbGlobalHideEyes = ['65_70', '80_85', '95_100'].includes(sbGlobalVeilTier) || hasSbGlobalObfusc;
      const VEIL_RANK = { auto: 0, '0': 0, '10_15': 1, '25_30': 2, '40_45': 3, '50': 4, '65_70': 5, '80_85': 6, '95_100': 7 };
      const maxVeilTier = resolved.reduce((best, d) => ((VEIL_RANK[d.veilTier] || 0) > (VEIL_RANK[best] || 0) ? d.veilTier : best), sbGlobalVeilTier);
      const anyPanelConcealed = isSbGlobalHideEyes || resolved.some(d => d.isConcealed);
      const refDirectives = root.AfterglowRefPicker?.getPromptDirectives({ studio: 'storyboard', veilTier: maxVeilTier, hideEyes: anyPanelConcealed, obfuscMode: sbGlobalObfuscMode });
      const isAiFace = refDirectives?.isAiFace;

      const isSbRefWardrobe = root.AfterglowRefPicker?.isFeatureInherited('wardrobe');
      const isSbRefHaircut = root.AfterglowRefPicker?.isFeatureInherited('haircut');
      const isSbRefHairColor = root.AfterglowRefPicker?.isFeatureInherited('hairColor');
      const isSbRefBg = root.AfterglowRefPicker?.isFeatureInherited('background');

      const effSbHairCol = isSbRefHairColor
        ? root.AfterglowRefPicker.getInheritedFieldText('hairColor')
        : (isAiFace ? neutralizeHeritageForAiFace(hairCol) : hairCol);
      const effSbGrade = isAiFace ? neutralizeHeritageForAiFace(grade) : grade;

      const sbOv = (outputMode === 'grid' && root.AfterglowCollages?.getOverlapOverrides)
        ? root.AfterglowCollages.getOverlapOverrides({ hair: sbOverlapHair, outfit: sbOverlapOutfit, glasses: sbOverlapGlasses }, sbHairKey, sbOutfitKey, sbGlassesKey)
        : {};
      const activePreset = ctx.getActivePreset();
      const twoPersonCueRe = /\b(barber|partner|artist|mua|coach|couple|duo|whisper|embrace|kiss|date|his hand|his arm)\b/i;
      const isTwoPersonSb = /flirt|afterhours|candlelight-tease|morning-after|date-night/i.test(activePreset || '') || resolved.some(d => twoPersonCueRe.test(`${d.note || ''} ${d.action?.label || ''} ${d.action?.text || ''}`));
      const checks = [];
      if (hasSbGlobalObfusc) {
        const cleanSbObfuscLbl = (values.sbFaceObfuscMode?.label || sbGlobalObfuscMode).replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim();
        checks.push(`Apply strict face privacy (${cleanSbObfuscLbl}): facial features must remain concealed per chosen obfuscation method across all panels.`);
      }
      if (isAiFace) {
        checks.push('Synthesize a fresh, photorealistic, unique face autonomously with natural skin texture, visible pores, and authentic facial proportions across all panels, completely decoupled from reference facial identity.');
      } else if (sbChecks.strictIdentity) {
        checks.push('Strictly preserve identical facial features, natural skin tone, and bone structure from the reference image.');
      }
      const activeSbHairLabel = sbOv.hairLabel || (isSbRefHaircut ? 'from reference' : hairLabel);
      if (sbChecks.strictWardrobe) checks.push(`Keep the exact same haircut (${activeSbHairLabel}) and core wardrobe unbroken across all frames.`);
      if (isTwoPersonSb) {
        checks.push('Duo composition: female protagonist with one male partner/practitioner as depicted in the panels; strictly zero secondary women.');
      } else if (sbChecks.solitarySubject) {
        checks.push('Solitary female subject: strictly zero secondary women anywhere in frame or background.');
      }
      if (sbChecks.naturalSkin) checks.push(root.AfterglowRealism.getSkinRealismBullet());
      checks.push(root.AfterglowRealism.getBodyProportionBullet({ isAiFace, isTwoPerson: isTwoPersonSb }));
      checks.push(root.AfterglowRealism.getHairRealismBullet({ moisture: globalHairMoisture }));
      checks.push(root.AfterglowRealism.getDocumentaryPhotoBullet());

      const extraNegative = ctx.getExtraNegative();
      const customDirection = ctx.getCustomDirection();

      const getNegatives = (singleDet) => {
        const negs = [
          isAiFace ? 'temporal face jitter across shots, inconsistent haircut length, swapped wardrobe colors' : 'identity drift, different face across shots, inconsistent haircut length, swapped wardrobe colors',
          'secondary women, multiple women in background',
          ...root.AfterglowRealism.getAntiAiNegatives({ isAiFace, isTwoPerson: isTwoPersonSb, moisture: singleDet?.effMoist || globalHairMoisture })
        ];
        if (outputMode === 'grid' && sbOverlapGlasses && sbGlassesKey === 'none') negs.push('eyeglasses, sunglasses, glasses, spectacles');
        if (isAiFace && refDirectives?.negativeAdditions?.length) negs.push(...refDirectives.negativeAdditions);
        const sbObfuscNegs = getObfuscNegatives(sbGlobalObfuscMode);
        if (sbObfuscNegs.length) negs.push(...sbObfuscNegs);
        if (singleDet?.veilRuleObj?.neg) negs.push(singleDet.veilRuleObj.neg);
        if (singleDet?.effMoist === 'wet') negs.push('dry fluffy hair, static flyaways');
        else if (singleDet?.effMoist === 'dry') negs.push('soaked wet dripping clumps');
        if (sbChecks.noText) negs.push('text overlays, corner watermarks, frame number typography badges');
        if (extraNegative.trim()) negs.push(extraNegative.trim());
        return negs;
      };

      const rawEffSbWardrobe = sbOv.outfitDesc || (isSbRefWardrobe ? root.AfterglowRefPicker.getInheritedFieldText('wardrobe') : wardrobeFull);
      const effSbWardrobe = isAiFace ? neutralizeHeritageForAiFace(rawEffSbWardrobe) : rawEffSbWardrobe;
      const rawEffSbHair = sbOv.hairDesc ? `${sbOv.hairLabel} (${sbOv.hairDesc})` : (isSbRefHaircut ? root.AfterglowRefPicker.getInheritedFieldText('haircut') : `${hairLabel} — ${hairText}`);
      const effSbHair = isAiFace ? neutralizeHeritageForAiFace(rawEffSbHair) : rawEffSbHair;
      const effSbVenue = isSbRefBg ? root.AfterglowRefPicker.getInheritedFieldText('background') : (isAiFace ? neutralizeHeritageForAiFace(venue) : venue);

      const sbEx = [];
      if (outputMode === 'grid') {
        if (sbOverlapHair && sbHairKey !== 'keep') sbEx.push('haircut');
        if (sbOverlapOutfit && sbOutfitKey !== 'keep') sbEx.push('wardrobe');
        if (sbOverlapGlasses && sbGlassesKey !== 'keep') sbEx.push('accessories');
      }
      const sbGridClauses = [];
      if (outputMode === 'grid') {
        if (root.AfterglowCollages?.getOverlapLookClause) {
          const ov = root.AfterglowCollages.getOverlapLookClause({ hair: sbOverlapHair, outfit: sbOverlapOutfit, glasses: sbOverlapGlasses }, sbHairKey, sbOutfitKey, sbGlassesKey);
          if (ov) sbGridClauses.push(ov);
        }
        if (root.AfterglowCollages?.getContinuityLockClause) sbGridClauses.push(root.AfterglowCollages.getContinuityLockClause(sbLockHair, sbLockOutfit));
        if (root.AfterglowCollages?.getBustFramingClause) sbGridClauses.push(root.AfterglowCollages.getBustFramingClause(sbHideBust));
        if (root.AfterglowCollages?.getCuttingRealismRule && resolved.some(d => /\b(?:scissor|shears|clipper|razor|trim|cut|bangs|spray|mist|duster|blowout)\b/i.test(`${d.action.label} ${d.action.text}`))) {
          sbGridClauses.push(root.AfterglowCollages.getCuttingRealismRule(isSbGridNoCape, activeSbHairLabel, hairText, sbStanding));
        }
        const sbActingRule = root.AfterglowCollages?.getCollageActingRule?.(anyPanelConcealed);
        if (sbActingRule) sbGridClauses.push(sbActingRule);
        if (isSbGridNoCape && root.AfterglowCollages?.getCapeToggleClause) sbGridClauses.push(root.AfterglowCollages.getCapeToggleClause(true, rawEffSbWardrobe, sbStanding));
        if (isSbHairCutGrid && root.AfterglowCollages?.getPostureClause) sbGridClauses.push(root.AfterglowCollages.getPostureClause(sbStanding));
      }
      const sbBustNegs = (outputMode === 'grid' && root.AfterglowCollages)
        ? [
            ...(root.AfterglowCollages.getBustNegatives?.(sbHideBust) || []),
            ...(isSbGridNoCape ? (root.AfterglowCollages.getCapeToggleNegatives?.(true) || []) : []),
            ...(isSbHairCutGrid && root.AfterglowCollages.getPostureNegatives ? root.AfterglowCollages.getPostureNegatives(sbStanding) : [])
          ]
        : [];

      const globalCtx = { hairText, hairLabel, hairStr: effSbHair, hairCol: effSbHairCol, venue: effSbVenue, grade: effSbGrade, aspect: aspectText, wardrobeFull: effSbWardrobe, glassesDesc: sbOv.glassesDesc || '', sbEx, gridClauses: sbGridClauses, bustNegs: sbBustNegs, checks, customDir: customDirection.trim(), getNegatives };

      const perShotPrompts = {};
      resolved.forEach(d => { perShotPrompts[String(d.idx)] = buildShotPrompt(d, globalCtx, ctx); });

      let masterText = '';
      if (outputMode === 'grid') {
        const layoutName = frameCount === 3 ? '3-PANEL HORIZONTAL TRIPTYCH' : (frameCount === 4 ? '2×2 FOUR-PANEL EDITORIAL COLLAGE' : '6-FRAME 35MM CONTACT SHEET GRID');
        const gridTitle = isAiFace
          ? `${refDirectives?.headerPrefix || 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER'} — UNIFIED ${layoutName} (${frameCount} CONTINUOUS SHOTS)`
          : `REFERENCE-IMAGE EDIT — UNIFIED ${layoutName} (${frameCount} CONTINUOUS SHOTS)`;
        const protagonistBullet = isAiFace
          ? `• Protagonist: ${refDirectives?.primaryBullets?.[0] || 'Render a distinct autonomous adult woman'} (${effSbHairCol}; cut: ${effSbHair}).`
          : `• Protagonist: Identical adult Indian woman from supplied reference image (${effSbHairCol}; cut: ${effSbHair}).`;
        const gExtraBullets = (!isAiFace && refDirectives?.hasAnyFeature && root.AfterglowRefPicker?.getSelectiveRefBullets)
          ? root.AfterglowRefPicker.getSelectiveRefBullets(refDirectives, ['hairTexture', 'hairColor', 'makeup', 'accessories', 'pose'], sbEx)
          : [];
        const gLines = [
          (isAiFace && refDirectives?.frontLoadedSubject) ? refDirectives.frontLoadedSubject : '',
          gridTitle,
          '',
          'GLOBAL CAST & CONTINUITY SPINE (ALL PANELS):',
          `Generate ONE high-definition composite sheet divided cleanly into ${frameCount} distinct narrative panels with ZERO borders/labels:`,
          protagonistBullet,
          ...(isAiFace && refDirectives?.primaryBullets?.length > 1 ? refDirectives.primaryBullets.slice(1) : gExtraBullets),
          `• Wardrobe & Venue: ${effSbWardrobe} inside ${effSbVenue}. Color science: ${effSbGrade}. Ratio: ${aspectText}.${sbOv.glassesDesc ? ' Eyewear: ' + sbOv.glassesDesc + '.' : ''}`,
          '',
          'PANEL-BY-PANEL PROGRESSION:'
        ];
        resolved.forEach(d => {
          const stripSbCape = (s) => (isSbGridNoCape && root.AfterglowCollages?.stripCapeProse) ? root.AfterglowCollages.stripCapeProse(s) : s;
          const pAct = stripSbCape(isAiFace ? sanitizeForAiFace(d.cleanAct) : d.cleanAct);
          const pCrop = d.isConcealed ? sanitizeHiddenFaceText(d.crop.text, true, d.veilTier, sbGlobalObfuscMode) : d.crop.text;
          const pAngle = d.isConcealed ? sanitizeHiddenFaceText(d.angle.text, true, d.veilTier, sbGlobalObfuscMode) : d.angle.text;
          const pLight = d.isConcealed ? sanitizeHiddenFaceText(d.lightText, true, d.veilTier, sbGlobalObfuscMode) : d.lightText;
          const pNote = d.note ? stripSbCape(isAiFace ? sanitizeForAiFace(d.note) : d.note) : '';
          const cleanPanelAct = (d.action.label.split(':')[0] || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim();
          const cutMech = root.AfterglowCollages?.getCuttingMechanicsDetail?.(`${cleanPanelAct} ${pAct}`, { noCape: isSbGridNoCape, moisture: d.effMoist, isSolo: false, panelIdx: d.idx - 1, panelTotal: frameCount, haircutLabel: activeSbHairLabel, haircutDesc: hairText, packLabel: activePreset || '', standing: sbStanding }) || '';
          const pActDir = (!d.isConcealed && root.AfterglowCollages?.getHairPanelDirection)
            ? root.AfterglowCollages.getHairPanelDirection(d.idx - 1, frameCount, { isConcealed: false, veilTier: d.veilTier, noMirror: false, sceneText: pAct })
            : '';
          gLines.push(`• PANEL 0${d.idx} (${cleanPanelAct}): ${pCrop}, ${pAngle}, ${d.lensText}. ${pAct}. Moisture: ${d.moistStr}.${d.veilRuleObj?.strict ? ' VEIL LOCK: ' + d.veilRuleObj.strict : ''} Lighting: ${pLight}.${cutMech ? ' ' + cutMech : ''}${pActDir ? ' ' + pActDir : ''}${pNote ? ' Note: ' + pNote : ''}`);
        });
        gLines.push('', 'CONTINUITY & REALISM SAFEGUARDS:', checks.map(c => '• ' + c).join('\n'));
        sbGridClauses.forEach(c => gLines.push('', c));
        if (customDirection.trim()) gLines.push('', 'SERIES DIRECTION:', customDirection.trim());
        if (isAiFace && refDirectives?.closingMandate) gLines.push('', refDirectives.closingMandate);
        const combinedNegs = dedupeNegatives([...resolved.flatMap(d => getNegatives(d)), ...sbBustNegs]);
        gLines.push('', 'AVOID / NEGATIVE GUIDANCE:', combinedNegs.map(n => '• ' + n).join('\n'));
        masterText = gLines.join('\n').replace(/\n{3,}/g, '\n\n');
      } else {
        const packLines = [
          `AFTERGLOW STORYBOARD SHOOT PACK · ${frameCount} LINKED CONSECUTIVE PROMPTS`,
          `GLOBAL ANCHOR: ${isAiFace ? 'Autonomous AI Face' : 'Reference Identity'} + Cut (${effSbHair}) + Wardrobe (${effSbWardrobe}) + Venue (${effSbVenue}) + Grade (${effSbGrade}).`,
          '='.repeat(60)
        ];
        resolved.forEach(d => {
          packLines.push('', perShotPrompts[String(d.idx)], '', '-'.repeat(48));
        });
        masterText = packLines.join('\n').replace(/\n{3,}/g, '\n\n');
      }

      const tabsEl = document.getElementById('shotTabs');
      if (tabsEl) {
        tabsEl.classList.remove('hidden');
        let html = `<button type="button" class="shot-tab ${activeShotTab === 'all' ? 'active' : ''}" data-shot="all">${outputMode === 'grid' ? `Unified ${frameCount}-Panel Grid` : `Full ${frameCount}-Shot Pack`}</button>`;
        for (let i = 1; i <= frameCount; i++) {
          html += `<button type="button" class="shot-tab ${activeShotTab === String(i) ? 'active' : ''}" data-shot="${i}">Shot 0${i}</button>`;
        }
        tabsEl.innerHTML = html;
        tabsEl.querySelectorAll('.shot-tab').forEach(btn => btn.addEventListener('click', () => {
          activeShotTab = btn.dataset.shot;
          ctx.buildPrompt();
        }));
      }
      renderFilmstrip(resolved, ctx);
      syncModeButtons();

      const displayedText = (activeShotTab !== 'all' && perShotPrompts[activeShotTab]) ? perShotPrompts[activeShotTab] : masterText;
      const moistMap = { dry: 'Dry', damp: 'Damp', wet: 'Wet' };
      const summaryTags = [
        { label: 'Frames', value: `${frameCount} Shots` },
        { label: 'Hair', value: values.sbHair?.label || '' },
        ...(hasSbGlobalObfusc ? [{ label: 'Privacy', value: values.sbFaceObfuscMode?.label || '' }] : []),
        { label: 'Moisture', value: moistMap[globalHairMoisture] || 'Dry' },
        { label: 'Venue', value: values.sbVenue?.label || '' }
      ];

      const fieldStatus = {};
      const mark = (id, status, reason, source) => { if (ctx.fields[id]) fieldStatus[id] = { status, reason, source }; };
      if (ctx.getWardrobeMode() === 'separates') {
        mark('sbOutfit', 'ignored', 'Separates mode active', 'wardrobe');
        mark('sbOutfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
      } else {
        ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
      }
      if (globalHairMoisture === 'wet') mark('sbHair', 'rewritten', 'Soaked wet hair physics applied', 'moisture');
      else if (globalHairMoisture === 'damp') mark('sbHair', 'rewritten', 'Damp misted texture applied', 'moisture');
      if (hasSbGlobalObfusc) mark('sbVeil', 'rewritten', 'Combined with privacy obfuscation', 'veil');
      if (root.AfterglowRefPicker?.isFieldLocked) {
        Object.keys(ctx.fields).forEach(id => {
          if (root.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
        });
      }

      return {
        text: displayedText,
        wordCountSuffix: `${frameCount} Frames · ${activeShotTab === 'all' ? (outputMode === 'grid' ? 'Grid Mode' : 'Full Pack') : 'Shot 0' + activeShotTab}`,
        summaryTags,
        fieldStatus
      };
    },

    onInit(api, ctx) {
      document.getElementById('btnPackMode')?.addEventListener('click', () => {
        outputMode = 'pack';
        activeShotTab = 'all';
        syncModeButtons();
        api.renderFields();
        api.buildPrompt();
        api.toast('📑 Switched to Multi-Shot Prompt Pack');
      });
      document.getElementById('btnGridMode')?.addEventListener('click', () => {
        outputMode = 'grid';
        activeShotTab = 'all';
        syncModeButtons();
        api.renderFields();
        api.buildPrompt();
        api.toast('✦ Switched to Unified Collage Grid Prompt');
      });
      let prevStrictId = sbChecks.strictIdentity;
      if (root.AfterglowRefPicker?.getFaceMode?.() === 'ai_generated') {
        sbChecks.strictIdentity = false;
      }
      let wasAiFace = root.AfterglowRefPicker?.getFaceMode?.() === 'ai_generated';
      root.AfterglowRefPicker?.addListener?.((st) => {
        const isNowAi = !!(st && st.faceMode === 'ai_generated');
        if (isNowAi && !wasAiFace) {
          prevStrictId = sbChecks.strictIdentity;
          sbChecks.strictIdentity = false;
        } else if (!isNowAi && wasAiFace) {
          sbChecks.strictIdentity = prevStrictId;
        }
        wasAiFace = isNowAi;
        const chkSIdEl = document.getElementById('chkSId');
        const chkSIdWrap = chkSIdEl?.closest('.check');
        if (chkSIdWrap) chkSIdWrap.style.display = isNowAi ? 'none' : 'flex';
        if (chkSIdEl) chkSIdEl.checked = !!sbChecks.strictIdentity;
      });
      api.saveCustomStoryPreset = (name) => api.saveCustomPreset(name);
      api.exportStories = (optName) => api.exportPresets(optName);
      api.importStoriesFromData = (data) => api.importPresetsFromData(data);
    },

    extraApi: (ctx) => ({
      getFrames: () => frames.slice(0, frameCount),
      getFrameCount: () => frameCount,
      setFrameCount: (n) => { frameCount = n; ctx.renderFields(); ctx.buildPrompt(); },
      setOutputMode: (m) => { outputMode = m; syncModeButtons(); ctx.renderFields(); ctx.buildPrompt(); },
      setActiveShotTab: (s) => { activeShotTab = s; ctx.buildPrompt(); },
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts
    })
  };

  root.AfterglowEngine.createStudio(studioConfig);
})(window);
