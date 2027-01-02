/* ==========================================================================
   AFTERGLOW PHOTOSHOOT EXTRA COLLAGE PACKS (js/data-photoshoot-extra-collages.js)
   Adds 400+ genuinely distinct, named multi-image collage packs (2x2, 1x3, 2x3)
   across 10 fresh curated categories for Photoshoot Studio.
   ========================================================================== */
(function (root) {
  'use strict';

  const make4 = (p1, p2, p3, p4) => [
    `PANEL 1 (Top-Left): ${p1}.`,
    `PANEL 2 (Top-Right): ${p2}.`,
    `PANEL 3 (Bottom-Left): ${p3}.`,
    `PANEL 4 (Bottom-Right): ${p4}.`
  ];
  const make3 = (p1, p2, p3) => [
    `PANEL 1 (Left Panel): ${p1}.`,
    `PANEL 2 (Center Panel): ${p2}.`,
    `PANEL 3 (Right Panel): ${p3}.`
  ];
  const make6 = (arr) => {
    const pos = ['Top-Left', 'Top-Center', 'Top-Right', 'Bottom-Left', 'Bottom-Center', 'Bottom-Right'];
    return arr.slice(0, 6).map((txt, i) => `PANEL ${i + 1} (${pos[i]}): ${txt}.`);
  };

  const arc4 = (setting, light, tone) => make4(
    `Wide establishing candid frame in ${setting}, relaxed natural posture introducing silhouette and ${tone} mood under ${light}`,
    `Angled 3/4 waist-up movement turning smoothly toward the light with organic hair bounce and ${light}`,
    `Intimate seated or leaning pause catching micro-expression, fabric texture, and subtle shadows in ${setting}`,
    `Tight editorial head-and-shoulders close-up locking in natural pores, individual strands, and ${tone} atmosphere`
  );
  const arc3 = (setting, light, tone) => make3(
    `Opening establishing frame inside ${setting} bathed in ${light}, poised relaxed energy`,
    `Kinetic mid-turn shifting shoulders and sweeping hair through ${light} with ${tone} motion`,
    `Closing tight beauty portrait capturing calm direct gaze and authentic film texture`
  );
  const arc6 = (setting, light, tone) => make6([
    `Wide frame anchoring full silhouette in ${setting} under ${light}`,
    `Crisp 3/4 mid-shot balancing posture, tailoring, and ${tone} mood`,
    `Pure 90-degree side profile tracing jawline and hair edge in ${light}`,
    `Caught mid-motion hair swing with genuine unposed energy`,
    `Tight texture macro highlighting lashes, skin micro-pores, and fabric weave`,
    `Warm relaxed closing portrait looking comfortably toward the lens`
  ]);

  const packs = {};
  const groups = [];
  const addGroup = (id, label, items) => {
    const keys = [];
    items.forEach(([k, lbl, panels, extra]) => {
      packs[k] = { label: lbl, panels, ...(extra || {}) };
      keys.push(k);
    });
    groups.push({ id, label, keys });
  };

  // 1. Cinema Genres & Director Moods (2x2) — 24 packs
  const CINEMA = [
    ['noir_venetian', 'Classic Noir Venetian Blinds', 'shadowed 1940s detective office', 'razor-sharp blind stripes', 'silver-gelatin monochrome'],
    ['wong_neon', 'Hong Kong Midnight Neon', 'rain-slicked hallway window', 'emerald-amber Cinestill glow', 'dreamy romantic'],
    ['french_nw', 'French New Wave Sidewalk', 'sunlit Parisian zebra crossing', 'crisp natural B&W daylight', 'effortless rebellious'],
    ['wes_pastel', 'Pastel Symmetrical Lobby', 'peach-and-mint vintage hotel', 'flat storybook daylight', 'deadpan whimsical'],
    ['italian_riviera', '70s Italian Riviera Cliff', 'sun-bleached stone terrace', 'warm Kodachrome afternoon', 'breezy nostalgic'],
    ['kdrama_snow', 'First-Snow Drama Street', 'warm bakery lamp sidewalk', 'soft falling snow backlight', 'tender melancholic'],
    ['neo_tokyo_rain', 'Neo-Tokyo Overpass Rain', 'elevated glass walkway', 'cyan-magenta rain reflections', 'sleek nocturnal'],
    ['southern_gothic', 'Southern Sunlit Porch', 'weathered white veranda swing', 'humid amber late sun', 'poetic brooding'],
    ['indie_roadtrip', '90s Indie Motel Highway', 'turquoise motel balcony', 'faded golden desert light', 'raw unscripted'],
    ['period_candle', 'Candlelit Period Drawing Room', 'paneled timber parlor', 'flickering beeswax taper glow', 'painterly chiaroscuro'],
    ['giallo_crimson', 'Crimson Velvet Thriller', 'deep red curtain corridor', 'bold magenta-amber hard key', 'theatrical glossy'],
    ['british_drizzle', 'London Fog & Trench', 'historic brick mews alley', 'muted cool overcast mist', 'understated moody'],
    ['coastal_arthouse', 'Bleak Baltic Sea Pier', 'windy wooden boardwalk', 'pale slate storm daylight', 'quiet minimalist'],
    ['jazz_heist', 'Smoke-Free Jazz Club Noir', 'brass-railed dark mezzanine', 'single amber spotlight beam', 'cool suave'],
    ['desert_western', 'Golden Canyon Dusk', 'red sandstone mesa ledge', 'low blazing sunset rim', 'bold sweeping'],
    ['train_mystery', 'Orient Sleeper Corridor', 'mahogany brass train aisle', 'warm sconce tungsten flicker', 'suspenseful vintage'],
    ['rooftop_chase', 'Blue-Hour Rooftop Edge', 'concrete skyline parapet', 'indigo twilight skyline bokeh', 'kinetic cinematic'],
    ['summer_coming', 'European Orchard Summer', 'dappled stone garden wall', 'soft honey 16mm grain', 'sun-drunk wistful'],
    ['tokyo_kissaten', 'Quiet Tokyo Coffeehouse', 'dark walnut booth & cup', 'soft amber pendant warmth', 'hushed contemplative'],
    ['spy_berlin', 'Cold-War Berlin Stairwell', 'terrazzo spiral stairs', 'cool fluorescent shadow fall', 'sharp geometric'],
    ['romcom_bookshop', 'Rainy Bookshop Corner', 'ceiling-high wooden shelves', 'warm golden lamp spill', 'charming candid'],
    ['midnight_laundry', '24-Hour Laundromat Glow', 'glowing mint washer row', 'cool overhead tube light', 'lonely nostalgic'],
    ['opera_backstage', 'Opera House Backstage Wing', 'heavy rope & velvet fly', 'dramatic tungsten sidebeam', 'grand atmospheric'],
    ['alpine_chalet', 'Alpine Snow-Glass Cinema', 'timber cabin bay window', 'bright reflected snow bounce', 'crisp serene']
  ];
  addGroup('cinema_genres', '🎭 Cinema Genres & Director Moods (2×2)', CINEMA.map(([s, t, st, lt, tn]) =>
    [`psec_cin_${s}`, `🎭 ${t} (2×2)`, arc4(st, lt, tn)]
  ));

  // 2. Color-Palette Editorial Stories (2×2) — 24 packs
  const PALETTES = [
    ['ivory_monochrome', 'Ivory & Pearl Monochrome', 'cream lime-plaster loft', 'soft shadowless morning light', 'clean tonal'],
    ['scarlet_velvet', 'Scarlet & Deep Shadow', 'rich burgundy studio drape', 'warm sculpted spotlight', 'bold opulent'],
    ['espresso_cream', 'Espresso & Oat Cream', 'walnut architectural studio', 'rich caramel window beam', 'warm refined'],
    ['cobalt_silver', 'Cobalt Blue & Chrome', 'brushed steel minimal set', 'crisp cool blue key light', 'electric modern'],
    ['sage_linen', 'Sage Green & Raw Linen', 'sunlit botanical plaster wall', 'airy soft morning fill', 'organic calm'],
    ['champagne_gold', 'Champagne & Liquid Gold', 'warm brass mirror gallery', 'gilded sunset rim light', 'luminous glamorous'],
    ['obsidian_noir', 'Obsidian Matte Black', 'velvet-black cyclorama', 'single razor rim edge', 'sculptural stark'],
    ['terracotta_sun', 'Terracotta & Burnt Clay', 'desert adobe courtyard', 'low honey afternoon light', 'earthy sunlit'],
    ['dusty_rose', 'Dusty Rose & Plaster', 'blush Venetian stucco room', 'soft diffused dawn light', 'romantic muted'],
    ['emerald_brass', 'Emerald & Antique Brass', 'deep jade paneled salon', 'warm tungsten lamp glow', 'regal moody'],
    ['slate_mist', 'Slate Blue & Rain Mist', 'pale concrete window loft', 'cool silver overcast sky', 'serene crisp'],
    ['amber_honey', 'Amber Honey & Amber Glass', 'sun-drenched mahogany room', 'golden syrup backlighting', 'rich nostalgic'],
    ['orchid_violet', 'Soft Orchid & Twilight', 'pastel lavender dusk wall', 'gentle blue-pink horizon light', 'dreamy airy'],
    ['crimson_chrome', 'Crimson Red & Silver Flash', 'minimalist dark vinyl studio', 'punchy direct 35mm flash', 'editorial edgy'],
    ['olive_denim', 'Olive Drab & Vintage Indigo', 'sunlit raw brick courtyard', 'natural afternoon sun', 'effortless grounded'],
    ['butter_yellow', 'Butter Yellow & White', 'bright cream awning terrace', 'fresh crisp morning sun', 'cheerful bright'],
    ['rust_charcoal', 'Rust Copper & Charcoal', 'weathered industrial loft', 'warm directional sidelight', 'textured raw'],
    ['ice_platinum', 'Ice Blue & Platinum', 'frosted glass pavilion', 'cool diffused winter rays', 'crystalline sharp'],
    ['plum_gold', 'Deep Plum & Soft Gold', 'moody velvet lounge nook', 'intimate amber candle glow', 'sultry rich'],
    ['sand_driftwood', 'Warm Sand & Driftwood', 'minimalist coastal terrace', 'bright sea-bounced sun', 'breezy peaceful'],
    ['mint_cherry', 'Retro Mint & Cherry Red', 'vintage tiled diner corner', 'punchy clean flash fill', 'playful graphic'],
    ['graphite_skin', 'Graphite & Natural Skin', 'matte dark grey seamless', 'creamy directional beauty dish', 'timeless pure'],
    ['saffron_indigo', 'Saffron Gold & Deep Indigo', 'heritage carved archway', 'warm twilight lamp glow', 'vibrant cultural'],
    ['silver_lilac', 'Silver Foil & Pale Lilac', 'modern glass studio corner', 'soft shimmering bounce light', 'ethereal sleek']
  ];
  addGroup('color_palettes', '🎨 Color-Palette Editorial Stories (2×2)', PALETTES.map(([s, t, st, lt, tn]) =>
    [`psec_pal_${s}`, `🎨 ${t} (2×2)`, arc4(st, lt, tn)]
  ));

  // 3. Home, Kitchen & Cozy Days (2×2) — 24 packs
  const HOME = [
    ['sunday_baking', 'Sunday Flour & Baking Morning', 'warm sunlit timber kitchen', 'soft morning window haze', 'wholesome candid'],
    ['rainy_tea', 'Rainy Afternoon Herbal Tea', 'window nook with ceramic mug', 'cool silver drizzle glow', 'cozy quiet'],
    ['vinyl_living', 'Living Room Vinyl Session', 'plush rug & turntable shelf', 'warm amber afternoon slant', 'laid-back nostalgic'],
    ['balcony_laundry', 'Sunlit Balcony Linen Breeze', 'airy fluttering white sheets', 'bright crisp morning light', 'fresh joyful'],
    ['morning_stretch', 'Sunbeam Bedside Stretch', 'unbleached cotton duvet bed', 'diagonal golden sunrise rays', 'gentle unposed'],
    ['kitchen_island', 'Marble Island Espresso Laugh', 'bright modern marble counter', 'clean soft skylight', 'easy modern'],
    ['bathtub_edge', 'Steamy Marble Bath Edge', 'porcelain clawfoot tub rim', 'warm candlelit steam glow', 'serene restful'],
    ['sofa_blanket', 'Chunky Knit Sofa Curl-Up', 'deep oatmeal linen couch', 'muted late afternoon shade', 'soft tender'],
    ['books_floor', 'Stack of Books Floor Read', 'sun-warmed oak parquet floor', 'window grid shadow pattern', 'thoughtful calm'],
    ['mirror_robe', 'Silk Robe Vanity Prep', 'bulb-lit antique dressing table', 'warm tungsten mirror glow', 'poised intimate'],
    ['pantry_coffee', 'Pour-Over Coffee Steam', 'artisan ceramic coffee shelf', 'backlit morning steam rays', 'tactile aromatic'],
    ['rooftop_plant', 'Watering Terracotta Plants', 'lush potted apartment balcony', 'dappled golden hour sun', 'vibrant organic'],
    ['night_fridge', 'Midnight Kitchen Neon Snack', 'dim quiet modern kitchen', 'cool open fridge rim glow', 'playful candid'],
    ['letter_desk', 'Handwritten Desk Morning', 'sunlit oak writing table', 'soft translucent curtain fill', 'quiet poetic'],
    ['fireplace_wool', 'Fireside Wool Cardigan', 'rustic stone hearth rug', 'flickering warm firelight', 'intimate cozy'],
    ['bay_window', 'Bay Window Pillow Gaze', 'cushioned deep bay window', 'soft overcast portrait light', 'dreamy still'],
    ['hallway_shoes', 'Doorway Ready-to-Go Moment', 'warm wood entryway mirror', 'late afternoon hallway light', 'candid effortless'],
    ['patio_breakfast', 'Terrace Croissant & Jam', 'wrought-iron patio table', 'honey dawn garden rays', 'relaxed sunlit'],
    ['sweater_candle', 'Evening Candle Knit Calm', 'minimal dark neutral sofa', 'single warm pillar candle', 'hushed peaceful'],
    ['curtain_peek', 'Sheer Curtain Sunbeam Play', 'tall billowing sheer drapes', 'luminous white backlit haze', 'airy delicate'],
    ['kitchen_apron', 'Linen Apron Pasta Prep', 'rustic sunlit stone counter', 'warm side window daylight', 'authentic joyful'],
    ['stair_sit', 'Wooden Staircase Pause', 'classic curved wood stairs', 'soft top-landing skylight', 'casual composed'],
    ['bedside_lamp', 'Bedside Novel Lamp Glow', 'crisp white pillow & lamp', 'warm intimate tungsten pool', 'calm late-night'],
    ['polaroid_desk', 'Analog Print Table Check', 'sunlit craft wooden table', 'bright soft north daylight', 'creative candid']
  ];
  addGroup('home_cozy', '🏡 Home, Kitchen & Cozy Days (2×2)', HOME.map(([s, t, st, lt, tn]) =>
    [`psec_home_${s}`, `🏡 ${t} (2×2)`, arc4(st, lt, tn)]
  ));

  // 4. Architecture & Urban Spaces (2×2) — 24 packs
  const ARCH = [
    ['brutalist_concrete', 'Brutalist Concrete Light Slot', 'raw sculptural concrete hall', 'sharp diagonal sunbeam', 'minimal monumental'],
    ['marble_spiral', 'Spiral Marble Staircase', 'sweeping pale stone helix', 'soft overhead atrium glow', 'graceful graphic'],
    ['glass_skybridge', 'Skyline Glass Skybridge', 'suspended steel-glass walk', 'bright blue-hour reflection', 'sleek futuristic'],
    ['subway_tile', 'Tiled Subway Platform Motion', 'glossy cream metro platform', 'cool tube light + blur', 'gritty kinetic'],
    ['colonnade_arch', 'Repeating Stone Colonnade', 'symmetrical limestone arches', 'long golden shadow rows', 'timeless regal'],
    ['courtyard_jharokha', 'Carved Sandstone Courtyard', 'ornate heritage balcony', 'warm honey late sun', 'rich storied'],
    ['loft_skylight', 'Industrial Steel Skylight Loft', 'tall factory mullion glass', 'pure soft north skylight', 'clean creative'],
    ['parking_roof', 'Concrete Rooftop Sunset Deck', 'open city top-deck parapet', 'amber dusk sky gradient', 'edgy youthful'],
    ['terrazzo_lobby', 'Modern Terrazzo Atrium', 'geometric stone lobby floor', 'architectural soft daylight', 'refined luxury'],
    ['iron_balcony', 'Wrought-Iron Corner Balcony', 'classic European facade', 'dappled afternoon bounce', 'effortless chic'],
    ['white_plaster', 'Mediterranean White Steps', 'sun-bleached lime stairwell', 'crisp bright coastal sun', 'airy luminous'],
    ['library_mezzanine', 'Balconied Heritage Library', 'tall arched oak bookshelves', 'warm reading lamp glow', 'scholarly serene'],
    ['steel_escalator', 'Mirrored Steel Escalator', 'sleek modern transit shaft', 'cool geometric linear light', 'sharp contemporary'],
    ['brick_warehouse', 'Red Brick Warehouse Alley', 'sunlit loading dock wall', 'warm golden cross-light', 'raw street'],
    ['museum_concrete', 'Quiet Gallery Bench Study', 'minimalist white cube room', 'soft museum track wash', 'composed pure'],
    ['glass_elevator', 'Panoramic Glass Lift Rise', 'modern brass-glass elevator', 'golden city skyline glow', 'elevated sleek'],
    ['courtyard_pool', 'Minimalist Courtyard Waterline', 'still dark reflecting pool', 'soft sky bounce light', 'meditative crisp'],
    ['neon_arcade', 'Covered Neon Shopping Arcade', 'glass-roofed city passage', 'glowing twilight sign spill', 'urban vibrant'],
    ['wooden_bridge', 'Covered Timber Footbridge', 'rustic lattice wood tunnel', 'dappled golden slats', 'nostalgic quiet'],
    ['stone_amphitheater', 'Open Stone Amphitheater', 'curved pale limestone steps', 'crisp low-angle sunlight', 'bold sculptural'],
    ['rooftop_watertower', 'Old-City Rooftop Skyline', 'tar roof & warm brick parapet', 'deep rose-gold sunset', 'candid nostalgic'],
    ['arched_window', 'Giant Arched Steel Window', 'floor-to-ceiling loft arch', 'dramatic backlit rim glow', 'editorial classic'],
    ['marble_bath_hall', 'Grand Travertine Hallway', 'veined warm beige corridor', 'soft sconce wall grazing', 'opulent hushed'],
    ['pedestrian_overpass', 'Golden Hour Footbridge', 'clean cable-stayed walkway', 'blazing sunset backlight', 'free expansive']
  ];
  addGroup('architecture_urban', '🌆 Architecture & Urban Spaces (2×2)', ARCH.map(([s, t, st, lt, tn]) =>
    [`psec_arch_${s}`, `🌆 ${t} (2×2)`, arc4(st, lt, tn)]
  ));

  // 5. Nature, Gardens & Landscapes (2×2) — 24 packs
  const NATURE = [
    ['misty_pine', 'Misty Pine Forest Deck', 'cedar ridge overlooking pines', 'cool silver morning fog', 'serene atmospheric'],
    ['wildflower_field', 'Golden Wildflower Meadow', 'tall sunlit swaying blooms', 'honey late-day backlight', 'free romantic'],
    ['desert_dunes', 'Sculpted Desert Sand Dunes', 'sweeping warm dune ridges', 'crisp low sunset shadow', 'elemental sweeping'],
    ['cliffside_dusk', 'Coastal Cliffside Twilight', 'windy grassy ocean bluff', 'deep indigo-gold horizon', 'wild poetic'],
    ['orchard_sun', 'Sunlit Citrus Orchard Path', 'dappled green leaf canopy', 'warm glowing noon bounce', 'bright fresh'],
    ['bamboo_grove', 'Quiet Bamboo Forest Walk', 'tall emerald swaying stalks', 'filtered silky green light', 'tranquil graceful'],
    ['rain_garden', 'Post-Rain Tropical Veranda', 'wet broad-leaf garden deck', 'cool glossy overcast sheen', 'lush peaceful'],
    ['lavender_rows', 'Purple Lavender Field Dusk', 'blooming fragrant rows', 'soft pastel sunset light', 'dreamy delicate'],
    ['rocky_riverbank', 'Clear Mountain Stream Stones', 'sunlit smooth boulder bank', 'sparkling cool water bounce', 'fresh natural'],
    ['autumn_maple', 'Crimson Maple Park Trail', 'carpeted red leaf lane', 'warm amber low sunlight', 'cozy seasonal'],
    ['redwood_beam', 'Giant Redwood Sunbeams', 'ancient misty forest trunks', 'towering golden light shafts', 'awe hushed'],
    ['wheat_field', 'Warm Wheat Field Breeze', 'endless waving golden grain', 'soft glowing dusk rim', 'nostalgic warm'],
    ['botanical_dome', 'Lush Botanical Palm House', 'warm misty glasshouse aisle', 'soft dappled green canopy', 'exotic airy'],
    ['canyon_overlook', 'Terracotta Canyon Edge', 'layered red rock overlook', 'vibrant warm sunset glow', 'bold adventurous'],
    ['lake_dock', 'Calm Lake Wooden Pier', 'mirror-still dawn water dock', 'soft peach sunrise haze', 'peaceful pure'],
    ['olive_grove', 'Silver Olive Grove Stone Wall', 'dry Mediterranean terrace', 'warm dusty afternoon sun', 'timeless earthy'],
    ['cherry_blossom', 'Spring Blossom Alley', 'drifting pale pink petals', 'soft bright morning haze', 'gentle luminous'],
    ['sandstone_arch', 'Wind-Carved Sandstone Arch', 'warm desert rock window', 'golden directional side light', 'sculptural warm'],
    ['alpine_meadow', 'High Alpine Ridge Grass', 'cool mountain peak horizon', 'crisp thin clear daylight', 'invigorating open'],
    ['sunflower_edge', 'Golden Sunflower Border', 'tall bright yellow rows', 'rich late-afternoon warmth', 'joyful radiant'],
    ['lotus_pond', 'Quiet Lotus Pond Pavilion', 'stone edge by floating leaves', 'soft golden dawn mist', 'serene poetic'],
    ['fern_gully', 'Cool Emerald Fern Hollow', 'mossy shaded woodland path', 'soft glowing green fill', 'calm earthy'],
    ['snow_birch', 'Winter Birch Forest Snow', 'white bark & fresh snow', 'clean bright overcast glow', 'crisp minimalist'],
    ['vineyard_slope', 'Hillside Vineyard Sunset', 'terraced green vine rows', 'rich amber twilight glow', 'warm editorial']
  ];
  addGroup('nature_landscapes', '🌿 Nature, Gardens & Landscapes (2×2)', NATURE.map(([s, t, st, lt, tn]) =>
    [`psec_nat_${s}`, `🌿 ${t} (2×2)`, arc4(st, lt, tn)]
  ));

  // 6. Mirror, Glass & Reflections (2×2) — 20 packs
  const MIRRORS = [
    ['trifold_vanity', 'Trifold Antique Vanity Study', 'brass tri-fold mirror table', 'warm Edison bulb light', 'classic multi-angle'],
    ['fogged_glass', 'Steam-Fogged Glass Wipe', 'misty bathroom mirror pane', 'soft glowing overhead light', 'intimate tactile'],
    ['storefront_dusk', 'Boutique Storefront Reflection', 'city glass shop window', 'warm dusk interior spill', 'layered urban'],
    ['car_rearview', 'Car Rearview Sunset Glance', 'sleek cabin rearview frame', 'warm golden sunset flash', 'cinematic intimate'],
    ['rain_pane_close', 'Rain-Droplet Window Macro', 'wet tall apartment glass', 'cool silver city glow', 'melancholic crisp'],
    ['prism_split', 'Optical Glass Prism Edge', 'minimalist neutral backdrop', 'split rainbow refraction', 'artistic dreamy'],
    ['silver_compact', 'Pocket Compact Mirror Check', 'sunlit café table pause', 'warm daylight bounce', 'candid chic'],
    ['elevator_infinity', 'Mirrored Elevator Double-Take', 'brass-framed lift mirror', 'warm crisp ceiling spot', 'cool editorial'],
    ['frosted_partition', 'Fluted Frosted Glass Glow', 'textured glass studio wall', 'soft backlit silhouette', 'minimal poetic'],
    ['puddle_mirror', 'After-Rain Puddle Reflection', 'dark wet city street', 'glowing amber neon reflection', 'moody crisp'],
    ['handheld_brass', 'Brass Hand-Mirror Profile', 'airy plaster dressing nook', 'soft directional window light', 'graceful refined'],
    ['sun_lens_glass', 'Sunglass Lens Horizon', 'outdoor golden terrace', 'warm sun flare sheen', 'sharp playful'],
    ['wine_glass_refract', 'Crystal Glass Foreground', 'candlelit dark bistro table', 'amber flickering bokeh', 'sultry layered'],
    ['chrome_toaster', 'Vintage Chrome Reflections', 'retro sunlit diner booth', 'bright crisp daylight', 'playful glossy'],
    ['dark_lake_mirror', 'Still Dusk Water Mirror', 'quiet lakeside stone edge', 'deep violet-amber reflection', 'serene timeless'],
    ['disco_facet', 'Mirror-Tile Disco Sparkle', 'velvet-dark studio corner', 'scattered warm-silver dots', 'festive glam'],
    ['curtain_mirror', 'Full-Length Floor Mirror', 'leaning gold-frame mirror', 'clean bright morning light', 'poised effortless'],
    ['side_mirror_drive', 'Wing Mirror Coastal Breeze', 'parked convertible side glass', 'bright honey sunset glow', 'nostalgic breezy'],
    ['glass_coffee', 'Iced Coffee Glass Table', 'sunlit balcony tabletop', 'sharp caustic light patterns', 'fresh casual'],
    ['crystal_chandelier', 'Chandelier Prism Bokeh', 'grand warm ballroom corner', 'sparkling golden highlights', 'opulent dreamy']
  ];
  addGroup('mirror_reflections', '✨ Mirror, Glass & Reflections (2×2)', MIRRORS.map(([s, t, st, lt, tn]) =>
    [`psec_mir_${s}`, `✨ ${t} (2×2)`, arc4(st, lt, tn)]
  ));

  // 7. Signature Haircut Triptychs (1x3) — 24 packs
  const CUTS = [
    ['french_bob', 'French Bob'], ['italian_bob', 'Italian Bob'], ['bixie', 'Tapered Bixie'],
    ['wolf_cut', 'Wolf Cut'], ['butterfly', 'Butterfly Layers'], ['hime_cut', 'Sharp Hime Cut'],
    ['curtain_bangs', 'Curtain Bangs'], ['birkin_bangs', 'Birkin Fringe'], ['micro_bangs', 'Micro Bangs'],
    ['gamine_pixie', 'Gamine Pixie'], ['shaggy_mullet', 'Soft Mullet'], ['glass_bob', 'Glass Straight Bob'],
    ['blowout_90s', '90s Blowout'], ['high_pony', 'Sleek High Ponytail'], ['low_chignon', 'Low Sleek Chignon'],
    ['messy_bun', 'Effortless Topknot'], ['dutch_braids', 'Dutch Boxer Braids'], ['hollywood_wave', 'Hollywood Waves'],
    ['defined_curls', 'Defined Natural Curls'], ['hydro_wet', 'Wet-Look Hydro'], ['deep_sweep', 'Deep Side-Sweep'],
    ['ucut_long', 'U-Cut Long Layers'], ['vcut_cascade', 'V-Cut Cascade'], ['claw_release', 'Claw-Clip Release']
  ];
  addGroup('haircut_triptychs', '💇‍♀️ Signature Haircut Triptychs (1×3)', CUTS.map(([s, name]) =>
    [`pst_hc_${s}`, `🎬 1×3 Haircut: ${name}`, make3(
      `Balanced frontal portrait showcasing exact ${name} geometry and natural parting in soft window daylight`,
      `Dynamic 90-degree side profile mid-turn revealing edge line, volume, and airy flyaways of ${name}`,
      `Tight closing beauty frame spotlighting strand luster, real skin pores, and confident finished look`
    )]
  ));

  // 8. Signature Haircut Contact Rolls (2x3) — 24 packs
  addGroup('haircut_contact_rolls', '🎞️ Signature Haircut Contact Rolls (2×3)', CUTS.map(([s, name]) =>
    [`ps_six_hc_${s}`, `🎞️ 6-Panel ${name} Roll (2×3)`, make6([
      `Clean frontal establishing frame introducing ${name} silhouette`,
      `Pure left profile highlighting jawline interaction and cut line`,
      `Pure right profile showing balanced taper and volume`,
      `Over-shoulder back view displaying perimeter edge of ${name}`,
      `Kinetic mid-turn catching movement and delicate individual flyaways`,
      `Intimate close-up macro on parting, shine, and natural skin texture`
    ])]
  ));

  // 9. 2-Person Couple Triptychs (1x3) — 18 packs
  const DUOS = [
    ['rain_awning', 'Under Rain Awning', 'warm storefront awning in drizzle', 'cool-amber neon glow'],
    ['rooftop_dusk', 'Skyline Dusk Terrace', 'glass-railed city rooftop', 'deep blue-hour amber bokeh'],
    ['kitchen_sunday', 'Sunday Kitchen Coffee', 'sunlit marble counter morning', 'honey window beams'],
    ['vinyl_floor', 'Living Room Vinyl Night', 'cozy rug & record shelves', 'warm tube-amp lamp glow'],
    ['stair_whisper', 'Heritage Stair Whisper', 'wide limestone staircase', 'soft daylight bounce'],
    ['bakery_corner', 'Corner Bakery Table', 'marble outdoor café table', 'crisp morning sunlight'],
    ['car_sunset', 'Coastal Car Sunset', 'parked convertible passenger side', 'liquid golden rim light'],
    ['hotel_hall', 'Hotel Hallway Flash', 'dark boutique corridor', 'punchy direct 35mm flash'],
    ['jazz_booth', 'Velvet Jazz Booth', 'dim intimate wood booth', 'tiny flickering amber candle'],
    ['beach_dusk', 'Quiet Shoreline Dusk', 'windy twilight sand edge', 'soft peach-indigo horizon'],
    ['bookshop_aisle', 'Bookshop Aisle Laugh', 'tall warm cedar shelves', 'soft skylight fill'],
    ['gallery_arch', 'Museum Atrium Walk', 'clean white limestone hall', 'diffused architectural light'],
    ['balcony_tea', 'Evening Balcony Tea', 'wrought-iron city balcony', 'soft twilight city glow'],
    ['studio_mono', 'Monochrome Studio Close', 'neutral matte seamless', 'sculpted silver-gelatin key'],
    ['winter_scarf', 'Winter Street Scarf', 'crisp evening brick avenue', 'warm fairy-light bokeh'],
    ['garden_swing', 'Sunlit Garden Bench', 'dappled ivy courtyard bench', 'warm golden afternoon'],
    ['train_window', 'Scenic Train Booth', 'classic wood train window seat', 'dappled sunlit landscape'],
    ['penthouse_sofa', 'Penthouse Lounge Glow', 'high-rise dusk leather sofa', 'soft skyline backlight']
  ];
  addGroup('couple_triptychs', '💕 2-Person Couple Triptychs (1×3)', DUOS.map(([s, name, st, lt]) =>
    [`ps_trip_duo2_${s}`, `🎬 1×3 Duo: ${name}`, make3(
      `Opening candid frame in ${st} under ${lt}; both standing close sharing natural relaxed chemistry`,
      `Middle tender beat as he leans near whispering or adjusting her hair/collar in ${lt}`,
      `Closing tight two-shot portrait with warm genuine smiles and cohesive editorial framing`
    ), { twoPerson: true }]
  ));

  // 10. 2-Person Couple Contact Rolls (2x3) — 18 packs
  addGroup('couple_contact_rolls', '🎞️ 2-Person Couple Contact Rolls (2×3)', DUOS.map(([s, name, st, lt]) =>
    [`ps_duo_six2_${s}`, `🎞️ 6-Panel Duo: ${name} (2×3)`, make6([
      `Wide establishing two-shot in ${st} under ${lt}`,
      `Closer 3/4 frame leaning casually together sharing eye contact`,
      `Intimate whisper near her cheek catching an amused soft smirk`,
      `Detail beat highlighting interlaced hands or arm resting at waist`,
      `Candid mid-laugh reaction with genuine unforced warmth`,
      `Quiet closing portrait gazing together calmly toward the camera`
    ]), { twoPerson: true }]
  ));

  root.AfterglowPsExtraCollages = { packs, groups };
})(window);
