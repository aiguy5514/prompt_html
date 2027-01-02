(function (root) {
  'use strict';

  const D = root.AfterglowDatasets;
  const {
    O, expandOpts, getItemCategory,
    HAIR_FAMILIES, hair, hairFaceCoverageOpts, faceObfuscModeOpts,
    OUTFIT_FAMILIES, outfit,
    TOP_FAMILIES, topPieces,
    BOTTOM_FAMILIES, bottomPieces, midriffStylings,
    outfitFit, accessories, makeup,
    ponyTailFallOpts, ponyTailEndOpts, ponyBaseHeightOpts, ponyBaseWrapOpts, ponyTailStyleOpts,
    sideSweepSideOpts, sideSweepFlipOpts, sideSweepEndOpts, sideSweepFinishOpts
  } = D;
  const expandCat = D.expandCat || ((cat, arr) => arr.map(([label, text, desc]) => ({ label, text: text == null ? label : text, desc: desc || '', cat })));

  const {
    parseVeilTier, detectHairArchitecture, getVeilRule,
    sanitizeHiddenFaceText, sanitizeForAiFace, neutralizeHeritageForAiFace = (s => s), dedupeNegatives,
    buildObfuscClause, getObfuscNegatives
  } = root.AfterglowVeil;

  const {
    COLLAGE_UPLOADED_HAIRS, COLLAGE_UPLOADED_OUTFITS, COLLAGE_UPLOADED_GLASSES
  } = root.AfterglowCollages || {};

  // --- Salon Datasets ---
  const SALON_VENUE_CATEGORIES = expandOpts([
    ['✦ All Establishments (70 choices)', 'all'],
    ['💈 Barber Shop (Traditional, street & modern barbershops - 21 choices)', 'barbershop'],
    ['🏢 Hair Studio (Boutique, industrial, minimalist & creative studios - 17 choices)', 'studio'],
    ['✂️ Salon (Commercial, unisex, mall & luxury salons - 16 choices)', 'salon'],
    ['✨ Parlour (Neighborhood, air-conditioned & market parlours - 16 choices)', 'parlour']
  ]);

  const salonVenue = [
    ...expandCat('barbershop', [
      ['Traditional Neighborhood Barber Shop', 'an authentic neighborhood Indian male barber shop with turquoise oil-painted walls, large wooden-framed mirrors, a vintage black ceiling fan whirling overhead, and a classic chrome hydraulic barber chair'],
      ['Local Street-Side Barber Shop with Open Shutter', 'a compact street-side Indian barber shop with a large open roll-up shutter showing the bustling outdoor bazaar, classic vinyl barber chair with chrome footrest, buzzing clippers, white towel on the chair back, and powder-scented air'],
      ['Vintage Retro Barber Shop with Belmont Chair', 'a classic vintage barber shop with checkerboard tile flooring, antique Belmont hydraulic chair, leather strop hanging beside the mirror, blue Barbicide jar on the marble ledge, and retro wall decor'],
      ['Modern Urban Barber Shop with Dark Wood', 'a contemporary male barber shop with matte-charcoal walls, rich dark walnut cabinetry, black leather reclining barber chairs, warm directional track spotlights, and clean masculine aesthetic'],
      ['Local Corner Barber Shop with Shaded Canopy', 'a bustling corner street barber shop with a striped awning canopy outside, open doorway, whirring wall fan, stainless steel scissor tray, and energetic shop tempo'],
      ['Multi-Chair Bustling Commercial Barber Shop', 'a lively high-energy barber shop with a row of five active chrome hydraulic chairs, male patrons receiving haircuts and hot towel shaves, large mirrored wall, and buzzing background chatter'],
      ['Traditional Shaving & Haircut Barber Shop', "a dedicated traditional men's grooming barbershop with hot lather machine, straight razor hone, magnetic tool bar holding precision shears, and deep tufted leather chairs"],
      ['Express Quick-Cut Barber Shop Kiosk', 'a brightly lit, compact express barber shop with functional stainless steel cabinetry, blue disinfectant comb jar, and efficient urban layout'],
      ['Retro 1970s Barber Shop with Faux-Wood Laminates', 'a nostalgic 1970s retro barber shop featuring warm woodgrain laminate walls, rounded vanity mirrors, vintage transistor radio playing soft melodies, and padded vinyl styling chairs'],
      ['Old Delhi Chawri Bazaar Heritage Barber Shop', 'an authentic historic Old Delhi narrow lane barber shop with aged Burma teak framing, brass talcum shaker, ornate antique mirror reflecting passing cycle-rickshaws, and vintage revolving chrome chair'],
      ['Mumbai Colaba Art Deco Barber Saloon', 'a 1930s Mumbai Art Deco barber saloon with seafoam-green mosaic tile floors, curved geometric mirrors, polished brass coat tree, and overhead slow revolving ceiling fan'],
      ['Goan Portuguese-Villa Heritage Barber Shop', 'a breezy heritage Goan barber shop with whitewashed laterite stone walls, azure-blue wooden louvered shutters, terracotta floor tiles, and a vintage hydraulic leather chair'],
      ['Railway Colony Express Barber Shop', 'a nostalgic Indian railway colony barber shop with mint-green enamel wainscoting, overhead slow-spinning ceiling fan, stainless steel scissor magnetic bar, and quiet midday hum'],
      ['Varanasi Dashashwamedh Ghat Banyan Tree Stall', 'an open-air heritage Varanasi riverside barber stall beneath the roots of an ancient banyan tree overlooking the sacred Dashashwamedh Ghat, with a wooden-frame mirror tied to the trunk, a low wooden stool, brass water spritzer, and distant temple bells in the air'],
      ['Jodhpur Blue City Haveli Archway Barber Saloon', 'a nostalgic street barber alcove carved into an indigo-blue painted stone haveli in Old Jodhpur, with ornate scalloped sandstone archways, vintage chrome revolving chair, brass talc shaker, and sunbeams dancing across polished limestone flags'],
      ['Kolkata Kumartuli Clay-Lane Barber Shop', 'an authentic artisanal Kolkata barber shop nestled among the idol-sculptor clay lanes of Kumartuli, with exposed lime-plaster brick, vintage Belgian mirrors with beveled corners, humming black ceiling fan, and soft Rabindra Sangeet murmuring from a radio'],
      ['Old Amritsar Walled City Heritage Barber', 'a bustling traditional Punjabi barber shop inside the historic walled city near the Golden Temple, featuring deep-blue enamel cabinetry, hanging leather strops, steaming copper water vessels, and warm hospitality'],
      ['1950s Chicago Midtown Barber Lounge', "a mid-century 1950s Chicago barber shop with deep oxblood leather Belmont chairs, green Banker's desk lamps on dark mahogany counters, checkerboard floor tiles, and neon sign glow in the evening window"],
      ['Bustling Local Indian Barbershop with Fluorescent Lights & Shaving Patron', 'a bustling local Indian neighborhood barbershop lit by overhead fluorescent tube lights and a spinning ceiling fan, featuring wood-framed mirrors, a background patron in a cape with white shaving lather on his face, and foreground spray and talcum bottles'],
      ['Neighborhood Indian Barbershop with Beard Styles & Hindi Posters', 'an authentic local Indian barbershop with a black granite counter holding hairspray and talcum bottles, a "BEARD STYLES" chart and Hindi salon posters on the wall, and active barbers and patrons visible in the mirror'],
      ['Bright Modern Indian Barbershop with Teal-Polo Staff & Split AC', 'a brightly lit modern Indian barbershop with white walls, split AC unit, warm wall sconces, a cluttered counter of lotion and spray bottles, and barbers in teal polo shirts working in the background']
    ]),
    ...expandCat('salon', [
      ['Modern Unisex Salon Floor', 'a contemporary unisex salon interior with clean minimalist design, plush black leather styling chairs, frameless backlit LED vanity mirrors, branded hair product display shelves, and pale oak wood flooring'],
      ['Full-Service Commercial Salon Floor', 'a busy commercial salon floor with multiple styling stations, polished tile flooring, wall-mounted mirror islands, and active background energy'],
      ['High-End Luxury Salon Suite', 'an exclusive private VIP salon suite with white marble countertops, gold-trimmed architectural mirrors, deep plush reclining leather styling chair, warm designer cove lighting, and private serene atmosphere'],
      ['Shopping Mall Glass-Fronted Salon Studio', 'an upscale glass-fronted salon inside a modern shopping mall, polished granite flooring, recessed warm spotlighting, sleek chrome stations, and sophisticated contemporary aesthetics'],
      ['Suburban Family Salon with Product Displays', 'a warm neighborhood family salon with polished ceramic tile floor, product display glass cases, comfortable armchairs, and familiar community buzz'],
      ['VIP Private Haircut Suite in Salon', 'an intimate, soundproof single-station VIP room within a premier salon, featuring an oversized reclining leather chair, private vanity mirror, and tranquil personal attention'],
      ['Open-Plan Commercial Hair Salon', 'an airy open-plan salon with high ceilings, polished concrete floors, parallel rows of hydraulic chairs, and diffuse daylight filtering through large windows'],
      ['Exclusive Penthouse Salon with Skyline View', 'a luxurious top-floor penthouse salon with panoramic floor-to-ceiling city skyline views, white quartz styling islands, and sleek floating mirrors'],
      ['Modern Glass & Steel Salon Studio', 'an ultra-clean contemporary salon with frosted glass partition walls, brushed stainless steel cabinetry, and cool balanced daylight illumination'],
      ['Bandra West Sunlit Bohemian Chic Salon', 'a trendy Mumbai Bandra West salon with fluted lime-wash plaster walls, arched brass vanity niches, natural rattan chairs, and warm filtered coastal daylight'],
      ['Bangalore Indiranagar Biophilic Glasshouse Salon', 'an airy glass-roofed Bangalore salon filled with hanging fiddle-leaf figs and monstera vines, terrazzo floors, and minimalist natural ash-wood styling stations'],
      ['New Delhi Mehrauli Heritage Courtyard Salon', 'a high-fashion salon situated in a historic Mehrauli sandstone courtyard, scalloped Mughal archways in soft focus, and modern minimalist halo mirrors'],
      ['South Mumbai Victorian Stone Heritage Salon Suite', 'an exclusive salon suite inside a Victorian Gothic stone heritage building with 16-foot vaulted ceilings, arched leaded-glass windows, and plush emerald leather styling chairs'],
      ['1930s Mumbai Marine Drive Art Deco Saloon', 'a glamorous 1930s Art Deco salon along Marine Drive with curved oceanfront fluted glass blocks, sea-green terrazzo flooring, streamline chrome-banded styling chairs, and ambient coastal light'],
      ['1920s Parisian Haussmann Boulevard Salon', 'an opulent 1920s Parisian salon in a Haussmannian apartment with chevron parquet floors, gilded Rococo mirrors reaching to 14-foot carved cornices, velvet-upholstered styling chairs, and sheer tall French windows'],
      ['Dubai Marina High-Floor Glass Salon Suite', 'an exclusive 40th-floor Dubai Marina penthouse salon suite with floor-to-ceiling glass panoramic views of mega-yachts below, white Calacatta gold-veined marble counters, and brushed brass fixtures']
    ]),
    ...expandCat('parlour', [
      ['Classic Neighborhood Hair Parlour', 'a cheerful neighborhood hair parlour with pastel cream walls, vanity mirror with warm bulb strip, clean tiled floor, and a comfortable cushioned swivel styling chair'],
      ['Air-Conditioned Market Hair Parlour', 'a cool air-conditioned hair parlour located in a bustling market complex, tinted glass entry door, neat rows of tonic bottles, and quiet hum of the AC unit'],
      ["Traditional Gent's Hair Parlour", "an authentic classic gent's parlour with dark wood mirror moldings, glass display cabinets holding hair grooming tonics, vintage wall clock, and comfortable vinyl swivel chairs"],
      ['Local High-Street Hair Parlour', 'a ground-floor high-street hair parlour with constant foot traffic outside, colorful wall trim, stainless steel instrument cart, and bright overhead lights'],
      ['Compact Two-Chair Hair Parlour', 'an intimate two-station neighborhood parlour with two chrome hydraulic chairs, shared center mirror ledge, fresh white towels, and relaxed neighborly atmosphere'],
      ['Busy Municipal Bazaar Hair Parlour', 'an energetic municipal bazaar hair parlour with open doorway, whirring wall-mounted fans, male customers seated on the waiting bench, and vibrant market murmurs'],
      ['Second-Floor Balcony Hair Parlour', 'a quiet second-story hair parlour overlooking the market square below, breeze through open windows, clean mirrors, and relaxed afternoon tempo'],
      ['Cozy Suburban AC Hair Parlour', 'a modern suburban air-conditioned parlour with beige porcelain tile flooring, chrome armchairs, and amber-lit styling station'],
      ['Classic Street Corner Hair Parlour', 'a long-standing corner parlour with vintage tile wainscoting, large street-facing window, and classic hydraulic pump styling chair'],
      ['Kolkata North Heritage Marble-Top Parlour', 'a historic North Kolkata neighbourhood parlour with Belgian glass mirrors, marble-top vanity shelf, antique brass wall sconces, and gentle street chatter outside'],
      ['Chennai Mylapore Traditional Brahmin Market Parlour', 'an authentic Mylapore temple-district parlour with brass oil lamp on the counter, fresh jasmine garland, polished red-oxide floors, and humming wall fan'],
      ['Jaipur Pink City Johari Bazaar Parlour', 'a vibrant Pink City market parlour with terracotta-pink arched doorway, brass mirror frames, traditional block-print curtains, and energetic bazaar sounds'],
      ['Pune Deccan Gymkhana Shaded Corner Parlour', 'a serene suburban Pune parlour shaded by ancient banyan trees, white tiled walls, vintage radio playing classic melodies, and comfortable reclining vinyl chairs'],
      ['Chettinad Heritage Mansion Veranda Parlour', 'a serene open-courtyard heritage parlour in an authentic Chettinad mansion, flanked by carved Burma teak pillars, polished Athangudi patterned floor tiles, antique brass water bowls, and tropical veranda breeze'],
      ['London Mayfair Private Mews Townhouse Atelier', 'an ultra-exclusive private hair atelier inside a discreet Mayfair mews townhouse with dark fumed-oak wall paneling, antique Persian runner rugs, warm amber library sconces, and bespoke leather armchairs'],
      ['Dimmer Backstage Salon & Makeup Parlor Corner', 'a dimmer warm-lit backstage salon and local parlor corner with glowing vanity mirror bulbs and male stylists in collared shirts softly out of focus in the background']
    ]),
    ...expandCat('studio', [
      ['Boutique Hair Studio with Warm Brick & Plants', 'a charming boutique hair studio with warm exposed red brick accents, potted indoor plants, brass vanity fixtures, and a plush emerald-green velvet styling chair'],
      ['Industrial Loft Hair Studio with Exposed Pipes', 'a trendy industrial loft hair studio with exposed brick walls, high ceilings, dark ductwork, reclaimed wood counters, steel-framed swivel mirrors, and Edison bulb pendants'],
      ['Clean Minimalist Monochrome Hair Studio', 'an airy open-concept hair studio with polished concrete floors, matte-black steel styling stations, floor-to-ceiling seamless mirrors, and diffuse daylight'],
      ['Creative Atelier Hair Studio', 'an artistic open hair studio with light birch woodwork, brass pendant lighting, clean uncluttered countertops, and serene creative focus'],
      ['Sunlit Rooftop Terrace Hair Studio', 'a modern rooftop hair studio bathed in 360-degree daylight, sheer white curtains, potted plants, and outdoor terrace breeze'],
      ['Private One-Chair Styling Studio', 'an intimate private studio with a single bespoke leather styling chair, acoustic wall panels, custom halo-lit mirror, and zero distractions'],
      ['Artisan Raw Concrete Hair Studio', 'a modern architectural hair studio featuring textured micro-cement walls, minimalist black iron stations, and sculptural lighting'],
      ['Garden Veranda Hair Studio', 'a peaceful semi-outdoor veranda studio with terracotta pavers, leafy palm fronds reflecting in mirrors, and gentle warm breeze'],
      ['Underground Speakeasy Hair Studio', 'an intimate speakeasy-inspired studio with dim amber Edison bulbs, dark tufted leather seating, exposed masonry walls, and low-key jazz ambiance'],
      ['Goa Fontainhas Heritage Quarter Atelier', 'an artistic private hair studio in Fontainhas with ochre-yellow stucco facade, dark timber rafters, hand-painted Portuguese azulejo tiles, and a private garden patio'],
      ['Kochi Fort Kochi Colonial Waterfront Studio', 'an airy waterfront studio in Fort Kochi with exposed Dutch brickwork, antique maritime brass lamps, and sea breeze through tall louvered casement windows'],
      ['Himalayan Dehradun Pine Valley Retreat Studio', 'a serene mountain hair studio with knotty pine timber walls, panoramic valley views of mist-clad Himalayan hills, and a warm stone hearth'],
      ['Rishikesh Riverside Zen Bamboo Studio', 'a tranquil riverside hair studio with split-bamboo screens, natural slate flooring, soft sound of flowing Ganga river water, and diffused mountain daylight'],
      ['Tokyo Shinjuku Neon Cyberpunk Grooming Pod', 'a high-tech futuristic grooming atelier in Shinjuku with brushed titanium surfaces, integrated violet-cyan LED light channels, frameless smart-mirror displays, and ergonomic minimalist floating chairs'],
      ['Neo-Seoul Bioluminescent Minimalist Lab', 'an ultra-contemporary Seoul hair lab with pale translucent acrylic panels, soft botanical moss walls, diffused 5500K daylight ceiling grids, and whisper-quiet ergonomic misting stations'],
      ['Milanese Brutalist Cast-Concrete Hair Atelier', 'an avant-garde Milanese fashion hair studio featuring textured raw board-formed concrete walls, monolithic blackened-steel styling stations, dramatic linear skylight shafts, and sculptural brutalist minimalism'],
      ['Bali Ubud Open Bamboo Forest Pavilion', 'a tranquil open-sided bamboo pavilion hair studio overlooking the emerald jungle river valley of Ubud, split-bamboo screens, natural volcanic slate water basin, and soft tropical mountain breeze']
    ])
  ];

  const salonDesign = expandOpts([
    ['🎨 Theme · Preset Default (Balanced with venue)', 'balanced with the selected establishment architectural style and interior ambiance', 'preset'],
    ['🏛️ Heritage · Classic Traditional (Teal oil paint & chrome fans)', 'classic traditional aesthetic with light turquoise oil-painted plaster walls, vintage black ceiling fan, stainless steel trays, and retro Bollywood film wall art', 'heritage'],
    ['🏛️ Heritage · Vintage Retro (Faux-wood laminates & checkerboard floor)', 'warm vintage retro aesthetic with 1970s woodgrain laminate wall panels, black-and-white checkerboard floor tiles, and chrome trim', 'heritage'],
    ['🏛️ Heritage · Distressed Rustic (Aged plaster walls & weathered wood)', 'authentic lived-in rustic atmosphere with weathered plaster walls showing aged patina, reclaimed wood countertops, and antique mirrors', 'heritage'],
    ['✨ Modern · Modern Minimalist (Matte black & frameless mirrors)', 'sleek modern minimalist interior with clean white and charcoal walls, frameless mirrors, and matte-black steel accents', 'modern'],
    ['✨ Modern · Upscale Luxury (White marble & gold trim)', 'luxurious high-end interior with polished white Calacatta marble counters and brushed brass architectural mirror trim', 'modern'],
    ['✨ Modern · Cozy Boutique (Warm painted brick & indoor plants)', 'intimate boutique atmosphere with warm painted brick, lush potted indoor ficus and palm plants, and pale oak flooring', 'modern'],
    ['✨ Modern · High-Tech Contemporary (Polished granite & frosted glass)', 'high-tech contemporary interior with polished dark granite surfaces and frosted glass partition screens', 'modern'],
    ['⚙️ Industrial · Industrial Raw (Exposed brick, steel pipes & concrete)', 'gritty industrial aesthetic with exposed red brick walls, overhead steel ductwork, and polished concrete floor', 'industrial'],
    ['⚙️ Industrial · Clean Commercial (White subway tiles & clean stations)', 'crisp commercial aesthetic with glossy white subway tile walls, dark grout lines, and organized styling stations', 'industrial']
  ]);

  const salonBarberStaff = expandOpts([
    ['👤 Solo · Solo male barber only (Private 1-on-1 focus)', 'strictly one solo male barber in the shop giving complete, undivided professional attention to the female client with zero other staff', 'solo'],
    ['👥 Pair · Lead male barber with junior male apprentice standing by', 'two male barbers present: an experienced lead male barber attending the female client, while a junior male apprentice stands nearby observing attentively', 'pair'],
    ['👥 Pair · Two active male barbers working at adjacent chairs', 'two male barbers present in the shop: one lead male barber attending our female client, and a second male barber working at the neighboring station with a male patron', 'pair'],
    ['💈 Team · Three active male barbers in a bustling shop', 'three male barbers working simultaneously along the mirrored counter: the lead male barber attending our female client, while two other male barbers attend to male clients in adjacent chairs', 'team'],
    ['💈 Team · Full multi-station floor with 4–5 male barbers working', 'a full commercial shop floor with four to five male barbers working across multiple stations for male clients in the background', 'team'],
    ['💈 Team · Lead master barber with senior assistant', 'one skilled master male barber attending the female client in the central station with quiet support staff in the background', 'team']
  ]);

  const salonTime = expandOpts([
    ['🌅 Morning · Bright morning opening with soft street light', 'early morning opening hours with soft, clean daylight filtering through the shop front, quiet street outside, fresh clean towels, and a peaceful calm atmosphere', 'morning'],
    ['🌅 Morning · Early dawn first-client appointment', 'quiet early dawn light with crisp cool blue daylight creeping over the horizon, peaceful undisturbed shop, and freshly prepped styling counter', 'morning'],
    ['🌅 Morning · Crisp foggy winter morning with diffused sunlight', 'misty cold winter morning with soft diffused sunlight filtering through outdoor fog, steaming towel warmer on the counter, and calm quiet vibe', 'morning'],
    ['☀️ Day · Sunny mid-day with bright street glare', 'bright mid-day sun casting crisp light through the front salon window, busy daytime street glare outside, and bright ambient salon illumination', 'day'],
    ['☀️ Day · Overcast rainy monsoon afternoon with cozy shop warmth', 'rainy monsoon afternoon with diffuse moody gray daylight through rain-streaked shop windows, cool damp reflections, and cozy sheltered shop warmth', 'day'],
    ['☀️ Day · Afternoon tea lull with mellow ambient daylight', 'lazy mid-afternoon hours with gentle diffuse daylight, slow unhurried pace, and warm relaxed shop atmosphere', 'day'],
    ['🌇 Golden · Golden late afternoon with warm sun rays', 'golden hour late afternoon with warm angled sunbeams slanting across the barber chair, casting deep amber highlights and long soft shadows in the shop', 'golden'],
    ['🌇 Golden · Pre-sunset radiant golden hour glow', 'radiant pre-sunset golden hour light pouring through the salon windows, creating vivid warm rim lighting and glowing highlights across dark hair strands', 'golden'],
    ['🌙 Night · Dusk twilight with glowing evening atmosphere', 'evening twilight and blue hour dusk outside the salon window, deep evening sky outside and quiet twilight ambiance inside', 'night'],
    ['🌙 Night · Late-night busy shift', 'late-night salon hours with dark nighttime street outside, lively night crowd, and vibrant late-evening shop energy', 'night'],
    ['🌙 Night · Nighttime street view', 'deep night atmosphere with dark outdoor market street visible beyond the salon front glass', 'night'],
    ['🌙 Night · Dramatic thunderstorm', 'heavy monsoon storm raging outside, dark dramatic sky, and rain lashing the shop front glass', 'night']
  ]);

  const salonStage = expandOpts([
    ['🪒 Razor Craft · Guarded feathering razor tapering along collarbone ends', 'razor texturizing stage: the male barber works with a guarded feathering razor along the outer ends, carving soft, tapered, wispy layers with natural fluid movement', 'razor'],
    ['🪒 Razor Craft · Razor edge perimeter cleanup along the nape', 'precision razor detailing: the male barber uses a straight razor with light shaving lather to clean the neckline perimeter cleanly below the finished hair', 'razor'],
    ["🪒 Razor Craft · Barber shaving client's armpit hair with straight razor", "barber underarm shaving: the female client relaxes comfortably in the hydraulic chair with one arm raised behind her head, draped in cape, while the male barber applies rich warm shaving lather to her underarm and expertly glides a traditional straight razor to shave her armpit hair cleanly and smoothly", 'razor'],
    ['🪒 Razor Craft · Barber shaving fine chest hair with warm lather & straight razor', "chest and décolletage shave: the male barber carefully works warm rich lather across the female client's upper chest and collarbones, delicately shaving fine chest hair and body hair with smooth, confident straight-razor strokes while she reclines comfortably in the chair", 'razor'],
    ['🪒 Razor Craft · Straight-razor nape & hairline detailing with leaned-in barber', 'tight close barbershop detailing: the male barber leans closely in beside her shoulder pressing a folding black-handle straight razor cleanly against her bare nape below her finished haircut perimeter while loose cut hair snippets scatter across her draped cape', 'razor'],
    ['🪒 Razor Craft · Exposed straight-razor neck cleanup', 'nape razor finish: pulling an exposed chrome straight razor smoothly down the freshly uncovered skin at the nape to clean perfection', 'razor'],
    ['🪒 Razor Craft · Exposed chrome shavette detailing tiny temple wisps around ear', 'delicate ear-arch razor work: holding damp hair softly pinned upward above one ear while resting an exposed shavette blade lightly along temple baby hairs to refine the cheekbone contour', 'razor'],
    ['🪒 Razor Craft · Straight-razor edge-up detailing temple arch & cheekline', 'traditional razor detailing: the male barber glides an exposed folding straight razor along her temple arch and upper cheekline with light shaving foam, sculpting an ultra-crisp perimeter', 'razor'],
    ['🪒 Razor Craft · Japanese feathering razor slicing through temple layers', 'artisan razor carving: the male barber holds a damp temple hair strand taut between his finger pads and makes swift, downward guarded-razor slicing strokes to create airy feathered temple layers', 'razor'],
    ['🪒 Razor Craft · Soothing crystal glide finish across freshly cleaned nape hairline', 'traditional barbershop finish: the barber completes a soothing cold-water compress and smooths the freshly cleaned nape hairline and temple points with authentic artisan care', 'razor'],
    ['🪒 Razor Craft · Stropping straight razor on hanging Russian leather strop', 'artisan blade prep: the barber briskly strops a gleaming carbon steel folding straight razor back and forth along a hanging Russian leather strop with a crisp rhythmic snap before leaning in to detail the hairline', 'razor'],
    ['🪒 Razor Craft · Turkish flame singeing technique for temple and ear peach fuzz', 'traditional flame technique: the barber quickly glides a burning alcohol-soaked cotton wand around the perimeter of the ear and temples, safely singeing away fine micro-fuzz with theatrical artisan mastery', 'razor'],
    ['🪒 Razor Craft · Precision shavette lineup along forehead arch and sideburns', 'close razor edge-up: the barber pulls forehead and temple skin taut with dry fingertips, gliding a disposable-blade stainless steel shavette with millimeter precision to carve a crisp architectural hairline perimeter', 'razor'],
    ['🪒 Razor Craft · Straight-razor feathering along parted hair tips over damp fingers', 'razor texturizing pass: the barber clamps damp hair ends flat over his index finger and sweeps an exposed straight-razor blade in downward feathering strokes, softening weight with piecey ends', 'razor'],
    ["🪒 Razor Craft · Female model (barber) straight-razor shaving male client's beard with warm lather", 'barber action: the adult female model acts as the skilled barber standing beside the hydraulic chair, right hand holding an open folding straight razor by its shank with the solid metal blade angled flat along the lathered jawline/neck while left fingertips rest gently on his lower chin or neck edge below the mouth to pull light skin tension as he reclines calmly under a draped cape', 'razor'],
    ["🪒 Razor Craft · Female model (barber) shaving male client's underarm hair clean with razor", "grooming service: the adult female model's right hand carefully holds an open folding razor/shavette at the shank, gliding the flat blade down the male client's raised underarm coated in warm foamy lather while her left fingertips brace skin gently away from the stroke as he relaxes in the chair", 'razor'],
    ['🪒 Razor Craft · Female model (barber) straight-razor hairline & beard cheek edge-up on male client', 'crisp lineup craft: the adult female model leans intently beside the male client’s profile, left hand resting two flat fingertips on dry upper cheek skin for tension while her right hand grips a black-handle straight razor at the shank tracing razor-sharp geometric beard lines', 'razor'],
    ["🪒 Razor Craft · Female model (barber) straight-razor cleaning male client's nape taper & behind-ear edge", "nape razor craft: the adult female model leans closely over the tilted headrest, left hand gently bracing clean skull/ear edge with flat fingertips while her right hand grips an open folding straight razor at the shank gliding smoothly down the male client's foamed nape hairline", 'razor'],
    ["🪒 Razor Craft · Female model (barber) feather-razor slicing wispy mullet/shag collar layers on male client", "modern barber blade work: the adult female model's left hand holds a thin hair section flat between index and middle fingers while her right hand lightly draws a guarded styling razor down the nape and side layers of her male client's textured cut", 'razor'],
    ['🪒 Razor Craft · Micro-bang & brow-bone comb-over shear texturizing', 'micro-fringe artistry: left hand rests a narrow ivory fine-tooth comb cleanly across brow height lifting bang tips outward while right hand holds separate miniature barber shears open delicately notching airy texture into the protruding damp tips', 'cutting'],
    ['🪒 Razor Craft · Ear-tuck & temple sideburn razor sculpting', 'refined ear detailing: the barber gently combs damp locks behind her ear to reveal the delicate ear curve and feathers fine wispy sideburns using a guarded styling razor', 'razor'],
    ['🪒 Razor Craft · Razor-comb thinning along thick lower nape curve', 'debulking pass: gliding a toothed styling razor comb downward along mid-lengths to remove internal weight while preserving a crisp heavy outer hemline', 'razor'],
    ['🪒 Razor Craft · Full body hair shave: arms & shoulders with lather & razor', "body hair grooming service: the male barber applies hot towel prep and rich lather across the female client's shoulders, arms, and neckline, smoothly shaving all fine body hair with an authentic chrome safety razor, revealing clean, smooth skin", 'razor'],
    ['🪒 Razor Craft · Straight-razor eyebrow arch & clean brow-bone detailing', 'precision brow razor craft: the male barber stretches the brow bone gently taut with two fingertips and glides a narrow disposable-blade shavette lightly around the eyebrow arch to clean stray hairs', 'razor'],
    ['🪒 Razor Craft · Stiletto sideburn point carving with exposed folding straight razor', 'sideburn razor artistry: holding damp temple locks tucked smoothly behind her ear while sculpting an ultra-fine tapered sideburn point beside her tragus with a gleaming straight razor', 'razor'],
    ['🪒 Razor Craft · Dry-razor slicing through thick curtain bangs for airy movement', 'dry razor texturizing: the male barber holds dry front curtain bangs taut between thumb and forefinger, gliding a guarded styling razor downward in light strokes to carve weightless feathered movement', 'razor'],
    ['🪒 Razor Craft · Female model (barber) carving crisp beard-to-sideburn razor fade on male client', 'barber blade mastery: the adult female model stands beside the reclined male client, tautening cheek skin with two fingers and sweeping a black-handle straight razor cleanly from sideburn taper into his sculpted beard line', 'razor'],
    ["🪒 Razor Craft · Female model (barber) detailing male client's eyebrow arch & stray hairs with shavette", 'precision brow grooming: the adult female model leans closely over the reclined male client, steadying his forehead gently with one palm while cleaning stray brow hairs with a narrow stainless shavette', 'razor'],
    ['⚡ Clipper & Fade · Trimmer-over-comb nape undercut trim', 'crisp nape tailoring: left hand presses a flat white cutting comb gently against the lower occipital nape lifting tips outward while right hand grips a separate cordless T-blade detail trimmer around its middle barrel gliding the flat blade cleanly along the hairline', 'clipper'],
    ['⚡ Clipper & Fade · Cordless detail trimmers carving sharp nape undercut', 'close nape tailoring: left hand holds upper hair pinned clear or lightly braces lower skull while right hand wraps around a matte-black detail trimmer barrel with rear end toward wrist, skimming the flat steel T-blade cleanly along bare neck skin', 'clipper'],
    ['⚡ Clipper & Fade · Electric shaver gliding clean across lower nape', 'mirror-smooth nape finish: left hand presses two flat fingertips gently below the nape to pull skin taut while right hand palm-cradles a dual-foil electric shaver flat against the bare lower neck for a spotless barber finish', 'clipper'],
    ['⚡ Clipper & Fade · Steaming damp herbal towel wrap draped around nape between passes', 'luxury mid-cut reset: pressing a warm steaming white cotton barber towel snugly against the exposed back of the neck after nape clippering while the barber sanitizes precision shears', 'clipper'],
    ['⚡ Clipper & Fade · Electric clippers buzzing up the temple taper', 'active clipper work: the male barber holds cordless magnetic clippers flat against her temple, buzzing smoothly upward with an audible hum to blend a tight temple taper while loose cut hair clippings scatter across her cape', 'clipper'],
    ['⚡ Clipper & Fade · Clipper-over-comb tapering at the temples', 'artisan temple graduation: left hand holds the handle of a flat white barber comb with teeth inserted into her temple hair lifting a thin shelf of hair tips outward, while right hand holds a separate gleaming brushed-silver cordless clipper whose flat metal blade plate glides smoothly flat along the outer surface of the comb trimming only the protruding hair tips', 'clipper'],
    ['⚡ Clipper & Fade · T-blade trimmer carving crisp temple hairline & sideburns', 'precision edge-up detailing: the male barber leans in close with vibrating zero-gap T-blade detail trimmers, etching a razor-sharp geometric line along her temple point and delicate sideburn contour', 'clipper'],
    ['⚡ Clipper & Fade · Trimmer-over-comb detailing wispy temple hairs', 'fine temple detail work: left hand inserts a bright ivory-white flat-top barber comb into her wispy temple hair lifting hair tips outward, while right hand glides a separate gleaming brushed-silver cordless detail trimmer flat along the outer white comb surface trimming only the protruding tips', 'clipper'],
    ['⚡ Clipper & Fade · Dual-foil electric shaver buffing temple skin fade', 'skin fade buffing: the male barber gently pulls temple skin taut with two fingers and buffs a compact dual-foil titanium electric shaver across the bare skin below her temple for a glass-smooth bald fade', 'clipper'],
    ['⚡ Clipper & Fade · Freehand clipper debulking around ears and temples', 'freehand sculpting: the male barber tilts cordless clippers on their heel, freehand-scooping bulk away from the curve of her ear and temples with confident, fluid sweeping motions', 'clipper'],
    ['⚡ Clipper & Fade · Zero-gap trimmer squaring the sideburn & temple box', 'crisp box lineup: the male barber stands flush beside her cheek, squaring off the temple box and sideburn angle with zero-gap T-blade trimmers, cut hair dust clinging to the skin', 'clipper'],
    ['⚡ Clipper & Fade · Rotary shaver smoothing neck and lower temple perimeter', 'smooth finishing pass: the male barber glides a quiet rotary shaver in smooth circular passes along the lower temple margin and behind the ear, ensuring zero stray stubble remains', 'clipper'],
    ['⚡ Clipper & Fade · Cordless fade clipper flicking up the temple curve', 'clipper fade mastery: the barber uses a light upward C-scoop wrist flick with cordless magnetic clippers along the temple and sideburn edge, blending high-density crown hair into an ultra-clean micro-taper', 'clipper'],
    ['⚡ Clipper & Fade · Freehand clippers sculpting sharp geometric blunt perimeter on wet hair', 'blunt perimeter sculpting: the barber crouches beside the chair, guiding cordless clippers with steady horizontal precision along the bottom edge of damp dark hair, carving an ultra-crisp blunt baseline', 'clipper'],
    ['⚡ Clipper & Fade · Female model (barber) executing precision clipper skin-fade blend on male client', "barber fade artistry: the adult female model stands closely beside the hydraulic chair holding cordless chrome fade clippers tilted neatly along the male client's temple and nape while steadying his brow calmly with her free hand", 'clipper'],
    ["⚡ Clipper & Fade · Female model (barber) clipper-over-comb mid-drop taper transition on male client's side profile", "graduation mastery: the adult female model's left hand holds a white flat-top comb with teeth inserted into the male client's temple hair lifting hair tips outward, while her right hand holds a separate gleaming brushed-silver cordless clipper whose flat metal blade glides smoothly flat along the outer comb surface trimming only the protruding hair tips", 'clipper'],
    ["⚡ Clipper & Fade · Female model (barber) gliding uniform buzz-cut clipper guard straight over male client's crown", "decisive clipper pass: the adult female model holds powerful chrome clippers flat against the male client's crown, guiding smooth overlapping strips forward as thick dark hair tumbles across the striped cape", 'clipper'],
    ["⚡ Clipper & Fade · Female model (barber) detailing low burst-fade crescent around male client's ear with trimmers", "artisan fade detailing: the adult female model bends smoothly near ear height, holding the male client's ear tip gently forward with two fingertips while tracing a tight semicircular burst fade with T-blade detail trimmers", 'clipper'],
    ['⚡ Clipper & Fade · Female model (barber) zeroing skin-fade lower nape with dual titanium foil shaver on male client', 'ultra-clean barber finish: the adult female model pulls downward neck skin tension cleanly with one hand and glides gleaming chrome foil shavers smoothly across the lower hairline of her male client', 'clipper'],
    ['⚡ Clipper & Fade · Hidden nape undercut buzz beneath lifted upper hair canopy', 'undercut clipper reveal: the barber clips the upper hair high at the crown with alligator clamps and buzzes a crisp triangular undercut cleanly across the lower nape with cordless trimmers', 'clipper'],
    ['⚡ Clipper & Fade · High-and-tight temple skin-fade blending with taper guard', 'precision temple fade: the barber flicks cordless fade clippers smoothly upward around her ear and temple, creating a seamless shadow-to-skin gradient', 'clipper'],
    ['⚡ Clipper & Fade · Clipper-over-finger crown debulking pass on thick short crop', 'short-crop clipper craft: clamping damp crown hair cleanly between braced fingers and skimming cordless clippers smoothly across the finger spine to calibrate uniform short length', 'clipper'],
    ['⚡ Clipper & Fade · Female model (barber) carving geometric forehead & temple lineup with T-blade trimmers on male client', 'razor-sharp lineup craft: the adult female model stands directly in front of the seated male client, bracing his brow lightly with two fingertips while etching a crisp architectural forehead and temple box with zero-gap T-blade trimmers', 'clipper'],
    ['⚡ Clipper & Fade · Female model (barber) buzzing clean tapered neckline & behind-ear fade on male client', "close-range clipper work: the adult female model gently folds the male client's ear tip forward and glides cordless taper clippers smoothly up the behind-ear curve and lower nape", 'clipper'],
    ['⚡ Clipper & Fade · Female model (barber) clipper-over-finger crown debulking on male client', 'artisan short-crop pass: the adult female model elevates damp crown sections between her index and middle fingers and skims cordless clippers cleanly across her finger guide', 'clipper'],
    ['✂️ Precision Cut · Active scissor work — mid-haircut', "in-progress haircut action: the male barber's left hand clamps a taut flat section of hair cleanly between extended index and middle fingers while his right hand grips sharp stainless steel shears (thumb and ring finger in rings, zero comb in scissor hand) executing a clean precision snip", 'cutting'],
    ['✂️ Precision Cut · Thinning shears & texture feathering', 'texturizing stage: left hand holds a damp section flat between index and middle fingers while right hand operates notched thinning shears mid-shaft to soften weight with light hair dust on the cape shoulders', 'cutting'],
    ['✂️ Precision Cut · Final snip & perimeter check', 'final precision stage: the haircut is nearly complete as the male barber steps back slightly, evaluating balance in the mirror before making one final deliberate micro-snip at the bangs', 'cutting'],
    ['✂️ Precision Cut · Vertical point-cutting texture into front tips', 'styling texture work: the male barber vertically point-cuts scissor tips into the front ends to soften weight and create organic piecey separation', 'cutting'],
    ['✂️ Precision Cut · Scissor-over-comb blending motion', "active scissor-over-comb layering: the male barber's left hand holds a bright ivory-white flat-top barber comb with teeth inserted into the hair lifting a neat row of hair tips outward, while his right hand holds separate open gleaming brushed-silver stainless steel barber scissors (rings in hand, pointed tips aligned along the comb) resting lightly flat on the outer comb surface to snip only the protruding hair tips", 'cutting'],
    ['✂️ Precision Cut · Slide cutting along face-framing angles', 'precision shaping: the male barber slides open scissor blades smoothly down the front curtain strands to create a seamless tapered face frame', 'cutting'],
    ['✂️ Precision Cut · Client head tilted down for nape trimming', 'precision neckline detailing: client with head tilted gently down toward her chest, exposing the cervical spine and nape while the barber combs and shears the baseline', 'cutting'],
    ['✂️ Precision Cut · Point-cutting damp cheek-grazing front tendrils & face frame', 'detailed perimeter work: the male barber holds damp front cheek-locks at a precise 45-degree tension angle across her cheekbones, vertically point-cutting soft feathered graduation around the face', 'cutting'],
    ['✂️ Precision Cut · Dry visual carving & asymmetry balance check on perimeter ends', 'dry freehand detailing: on finished dry hair, the barber delicately slides open shear tips along her perimeter to sculpt airy movement and balanced framing', 'cutting'],
    ['✂️ Precision Cut · Club-cutting thick occipital bulk across horizontal guide line', 'decisive blunt cut: holding thick damp lower crown sections clamped tightly between index and middle fingers, executing one crisp horizontal club-cut snip establishing a sharp blunt baseline', 'cutting'],
    ['✂️ Precision Cut · Over-directed forward tension slicing for steep graduation', 'precision angled cutting: combing side sections steeply forward toward the jawline and slicing cleanly downward for fluid front-to-back graduation', 'cutting'],
    ['✂️ Precision Cut · Channel carving deep internal layers while cape catches ribbons', 'internal texturizing: elevating diagonal crown sections smoothly upward and carving clean internal channels as thick ribbons of hair rain gently onto the draped cape', 'cutting'],
    ['✂️ Precision Cut · Wiping clipped damp hair off scissor blades onto folded wrist towel', 'artisan rhythm pause: the barber holds a tense section securely in his comb hand while wiping damp cut hairs cleanly from stainless blades onto a folded white shoulder towel', 'cutting'],
    ['✂️ Precision Cut · 180° twisted butterfly front bang slice above nose bridge', 'advanced bang carving: gathering thick damp front curtain bangs, twisting them cleanly one full half-turn between fingers above the nose bridge, and executing one deliberate horizontal shear slice so edges fan outward automatically into cheek graduation', 'cutting'],
    ['✂️ Precision Cut · Curl-by-curl dry sculpting cut in natural organic spring bounce', 'dry curl carving: holding individual natural wave ribbons softly without stretching them taut, snipping clean diagonal points directly beneath the curl bend to calibrate effortless spring-back volume', 'cutting'],
    ['✂️ Precision Cut · Testing wet-vs-dry tension elasticity by pulling crown ribbon smoothly', 'tension & spring test: clamping a glossy wet crown strand lightly between thumb and forefinger and drawing it gracefully toward the shoulder to check healthy elastic weight before texturizing', 'cutting'],
    ['✂️ Precision Cut · Micro-shears point-cutting fine temple baby hairs', 'microscopic shear work: the male barber holds miniature Japanese detailing shears right beside her temple, delicately point-cutting soft wispy baby hairs into an effortless organic frame', 'cutting'],
    ['✂️ Precision Cut · Front fringe texturizing grazing brow bone with Japanese swivel shears', 'precision fringe artistry: the barber holds front hair flat against the brow bone with a bright ivory-white flat-top barber comb and vertically point-cuts feather-light separation into the tips with miniature Japanese swivel shears', 'cutting'],
    ['✂️ Precision Cut · Deliberate scissor pivot and deep breath before final crown snip', 'intense artisan focus: the barber pauses with shears positioned at the apex of the crown, taking a slow deliberate breath while evaluating three-dimensional balance before executing the defining final snip', 'cutting'],
    ['✂️ Precision Cut · Vertical dry-cutting slice texturizing through front layers', 'active dry-cutting precision: the barber holds front face-framing layers between finger pads at eyebrow level, vertically slicing micro-snips with sharp Japanese shears to create weightless separation and movement', 'cutting'],
    ['✂️ Precision Cut · Slide-cutting sheer tapered layers along jawline with chin tilted up', 'sculpting face-framing angles: the barber gently slides open shear blades downward along damp cheekbone strands as client tilts chin slightly upward, carving an organic tapered contour', 'cutting'],
    ['✂️ Precision Cut · Scissor-over-comb micro-tapering along baby hair temple perimeter', "micro-tapering detail: left hand holds a bright ivory-white flat-top barber comb with teeth lifted into her fine temple hair, while right hand holds separate open gleaming brushed-silver miniature detailing scissors open at a 30-degree V-angle and aligned parallel to the white comb's straight outer edge snipping only the protruding hair tips", 'cutting'],
    ["✂️ Precision Cut · Female model (barber) detailing male client's mustache and beard perimeter with shears", "precision styling: the adult female model leans in close with her left hand holding a slim pocket comb lifting mustache hairs while her right hand holds separate miniature stainless barber shears (thumb and ring finger in rings) sculpting the male client's mustache and sideburn perimeter", 'cutting'],
    ['✂️ Precision Cut · Female model (barber) scissor-over-comb precision top crop on male client', "classic barbering craft: the adult female model's left hand holds a crisp white flat-top comb horizontally through the male client’s damp crown hair lifting hair tips upward, while her right hand holds separate open gleaming brushed-silver stainless steel barber scissors open at a 30-degree V-angle and aligned parallel to the white comb's top edge snipping only the protruding hair tips", 'cutting'],
    ['✂️ Precision Cut · Female model (barber) combing & scissor-trimming male client’s beard', "beard craftsmanship: the adult female model's left hand lifts beard hair smoothly outward with a flat tortoise-shell beard comb while her right hand holds separate miniature trimming shears parallel along the outer comb spine cleanly evening the mustache and beard perimeter", 'cutting'],
    ['🪒 Straight Razor · Hot-towel steam wrap & straight-razor cheek/jawline shave', 'classic straight-razor shave: after unwrapping a steaming hot towel, the barber pulls skin taut with two fingertips and glides a folding straight razor smoothly through warm white lather along the jawline and cheek', 'razor'],
    ['⚡ Foil Shaver · Dual-foil electric shaver zeroing bare nape & hairline', 'ultra-clean foil shaver pass: with upper hair clipped high out of the way, the barber pulls neck skin taut and glides a gleaming chrome dual-foil electric shaver smoothly across the bare lower nape', 'razor'],
    ['🪒 Straight Razor · Folding straight-razor nape & hairline shave with warm lather', 'precision nape razor shave: with upper hair pinned high, the barber sweeps a folding straight razor cleanly through warm lather along the bare lower nape', 'razor'],
    ['🪒 Straight Razor · Slow straight-razor sideburn & cheek-contour pass', 'artisan sideburn shave: stretching cheek skin taut with two fingertips while gliding a straight razor cleanly along the sideburn and cheekbone', 'razor'],
    ['🪒 Straight Razor · Underarm warm-lather straight-razor grooming pass', 'intimate straight-razor underarm shave: arm raised gracefully behind her head as the barber glides a straight razor cleanly through warm white lather', 'razor'],
    ['🪒 Straight Razor · Chest & collarbone straight-razor lather shave', 'classic barbershop chest shave: warm lather brushed across the upper chest with a badger brush as a folding straight razor sweeps cleanly', 'razor'],
    ['⚡ Foil Shaver · Gleaming chrome foil shaver zeroing behind-ear & temple skin', 'ultra-close foil detailing: gliding a dual-foil electric shaver smoothly behind the ear and along the temple skin for zero-stubble smoothness', 'razor'],
    ['⚡ Foil Shaver · Titanium foil shaver finishing pass along jawline & neck', 'clean foil shaver finish: sweeping a titanium foil shaver lightly along the lower jawline and neck for a glass-smooth barber finish', 'razor'],
    ['🪒 Straight Razor · Second-pass against-the-grain straight-razor smoothness', 'close second-pass shave: re-lathering lightly and gliding the straight razor smoothly with controlled wrist angle for baby-smooth skin', 'razor'],
    ['🪒 Straight Razor · Cold alum block & soothing post-shave balm press', 'post-shave ritual: pressing a cool alum block and massaging soothing balm onto freshly straight-razor-shaved skin', 'razor'],
    ['✂️ T-Blade Trimmer · Crisp zero-gap T-blade trimmer nape & behind-ear lineup', 'precision trimmer detailing: with upper hair pinned up cleanly, the barber traces a sharp architectural nape and behind-ear outline using cordless zero-gap T-blade detail trimmers', 'clipper'],
    ['✂️ T-Blade Trimmer · Crisp forehead & temple box lineup with T-blade', 'sharp hairline detailing: bracing the brow lightly with two fingertips while tapping a zero-gap T-blade trimmer along the temple and forehead edge', 'clipper'],
    ['✂️ T-Blade Trimmer · Behind-the-ear semicircular burst-fade trimmer arc', 'artisan ear-arc detailing: folding the ear tip gently forward and tracing a tight semicircular arc with cordless T-blade trimmers', 'clipper'],
    ['⚡ Clipper · Steady #1 guard clipper pass along lower nape undercut', 'close clipper undercut: gliding cordless chrome clippers with a #1 guard cleanly upward across the bare lower nape beneath clipped-up upper hair', 'clipper'],
    ['⚡ Clipper · Steady #2 guard clipper pass along lower back & temple taper', 'smooth clipper craft: gliding cordless chrome clippers with a #2 attachment guard cleanly upward along the lower nape and behind-ear taper', 'clipper'],
    ['⚡ Clipper · Steady #3 guard clipper pass blending mid-crown taper', 'controlled clipper blend: skimming cordless clippers with a #3 guard smoothly up the sides and back for an even graduated taper', 'clipper'],
    ['⚡ Clipper · Clipper-over-comb temple & sideburn graduation', 'classic barber taper: left hand inserts a white flat-top comb into the temple hair lifting a shelf of hair tips outward, while right hand glides the flat metal blade of a separate gleaming brushed-silver cordless clipper smoothly along the outer comb surface trimming only the protruding hair tips', 'clipper'],
    ['✂️ Scissors · Dry point-cutting perimeter ends for airy movement', 'dry scissor detailing: vertically point-cutting Japanese shear tips into dry perimeter ends to soften weight without losing length', 'cutting'],
    ['✂️ Scissors · Scissor-over-comb clean ear & sideburn tapering', 'precision ear-perimeter shears: left hand inserts a bright ivory-white flat-top barber comb around her ear lifting fine hair tips outward, while right hand rests open gleaming brushed-silver micro-scissors lightly flat along the outer white comb surface snipping only the protruding tips', 'cutting'],
    ['✂️ Scissors · Slide-cutting front curtain bangs from nose bridge to cheek', 'fluid face-framing shears: gliding open Japanese shear blades smoothly downward from the nose bridge to cheekbones', 'cutting'],
    ['💇‍♀️ Normal Combing · Slow wide-tooth & carbon-comb detangling from ends to roots', 'calm salon combing: the barber gently holds a section at the mid-lengths and combs smoothly downward with a black carbon cutting comb, aligning clean damp strands with zero cutting tools', 'prep'],
    ['💇‍♀️ Normal Combing · Precision center-parting with carbon pintail comb', 'clean parting prep: drawing the steel pintail tip straight down the center crown and combing both sides smoothly flat', 'prep'],
    ['💇‍♀️ Normal Combing · Fine-tooth combing damp hair flat against temple & cheek', 'sleek comb-down prep: combing glossy damp strands smoothly forward across the temple and cheek with a fine-tooth carbon comb', 'prep'],
    ['💇‍♀️ Normal Combing · Section-by-section comb-through before first cut', 'methodical salon prep: combing each unclipped section smoothly from root to tip to check natural fall and tension', 'prep'],
    ['💇‍♀️ Normal Combing · Gentle post-wash detangling with wide-tooth salon comb', 'relaxing post-wash comb-out: gliding a wide-tooth detangling comb slowly through towel-dried hair from tips upward', 'prep'],
    ['✂️ Precision Cut · Female model (barber) scissor point-cutting textured French crop fringe on male client', 'active barbering precision: the adult female model stands tightly beside her male client holding damped front fringe taut between fingers while vertically point-cutting textured cropped texture right above his eyebrows', 'cutting'],
    ['✂️ Precision Cut · Female model (barber) thinning thick crown bulk with Japanese notched thinning shears on male client', "texture refinement: the adult female model lifts damp crown sections through her braced fingers and works notched texturizing shears rhythmically across mid-lengths of her male client's hair", 'cutting'],
    ['✂️ Precision Cut · Big-chop transformation: snipping long braided ponytail above cape collar', 'dramatic big-chop moment: the male barber holds a thick, cleanly rubber-banded damp braid taut behind her shoulders and executes one bold decisive shear cut, lifting the severed braid away as her fresh short silhouette springs free', 'cutting'],
    ['✂️ Precision Cut · Eye-level wet fringe chop straight across bridge of nose', 'dramatic fringe cut: combing saturated wet front hair straight down over her forehead and eyes, clamping it flat against a bright ivory-white flat-top barber comb at nose-bridge height and slicing a crisp horizontal bang line', 'cutting'],
    ['✂️ Precision Cut · Curved ear-contour snipping with narrow comb lift', 'ear-line tailoring: lifting damp side hair gently over the curve of her ear with a fine-tooth comb and snipping a clean semicircular arch around the ear perimeter', 'cutting'],
    ['✂️ Precision Cut · Asymmetrical diagonal jawline slice for sharp editorial bob', 'asymmetrical bob cutting: angling her chin slightly toward one shoulder while the barber executes a confident diagonal downward shear slice along the jawline, leaving one front corner sharply longer', 'cutting'],
    ['✂️ Precision Cut · Female model (barber) scissor-cutting elevated vertical crown sections on male client', "structured crown layering: the adult female model lifts crisp vertical hair panels perpendicular to the male client's scalp between taut fingers and snips clean graduated lengths with stainless barber shears", 'cutting'],
    ["✂️ Precision Cut · Female model (barber) trimming male client's eyebrows with mini comb & precision shears", "detail grooming craft: the adult female model's left hand lifts the male client's eyebrow hairs with a narrow ivory-white pocket comb while her right hand rests open gleaming brushed-silver miniature scissors lightly flat on the outer comb surface snipping only the protruding tips", 'cutting'],
    ['✂️ Precision Cut · Female model (barber) freehand-carving textured messy fringe on male client', "modern crop styling: on dry styled hair, the adult female model delicately point-cuts vertical notches into the male client's front fringe to create effortless textured separation", 'cutting'],
    ['🧰 Prep & Sectioning · Dutch boxer braid parting with metal tail comb carving clean scalp lines', 'artisan braid prep: the barber uses the needle point of a stainless tail comb to carve a razor-straight geometric parting line down the center of the scalp before weaving tight, raised three-strand Dutch braids', 'prep'],
    ["🧰 Prep & Sectioning · Female model (barber) misting aluminum spray bottle & carving crisp side part on male client's crown", "pre-cut barber prep: the adult female model spritzes glistening fine water mist across the male client's hair before drawing a crisp razor-straight side parting using a sleek carbon tail comb", 'prep'],
    ['🧰 Prep & Sectioning · Precision front & face-frame detailing', 'active precision detailing: left hand holds a front strand taut between flat index and middle fingers while right hand point-cuts soft face-framing tips with stainless shears as tiny hair clippings scatter onto the cape', 'prep'],
    ['🧰 Prep & Sectioning · Sectioning with butterfly clips & prep', 'haircut preparation stage: the client is draped in a cape with upper hair divided into neat sections secured by colorful salon butterfly clips, while lower layers are combed flat ready to be cut', 'prep'],
    ['🧰 Prep & Sectioning · Wetting with spray bottle & combing flat', 'pre-cut wetting stage: fine water mist from a brushed-aluminum spray bottle held in the right hand glistens across hair strands, while the left hand glides a fine-tooth cutting comb cleanly through damp hair to carve a crisp center parting (zero scissors in frame)', 'prep'],
    ['🧰 Prep & Sectioning · Haircut consultation & initial comb-through', 'consultation stage: client seated comfortably in the barber chair, cape fastened around neck, male barber lightly combing through dry hair while discussing desired length in the mirror', 'prep'],
    ['🧰 Prep & Sectioning · Towel blotting damp hair post-wash', 'prep stage: client seated in the styling chair with a soft white towel wrapped around shoulders, male barber gently blotting damp hair before initial comb-out', 'prep'],
    ['🧰 Prep & Sectioning · Final mirror tilt & profile check', 'evaluation stage: the male barber tilts the vanity lamp and asks the client to turn her head gently to inspect the cheekbone-framing angle in the mirror', 'prep'],
    ['🧰 Prep & Sectioning · Cross-checking vertical sections across the crown', 'balance check: the male barber lifts vertical sections of hair perpendicular to the scalp between his fingers, checking uniform layer lengths across the crown', 'prep'],
    ['🧰 Prep & Sectioning · Spray bottle misting during haircut', 'active cut maintenance: the male barber spritzes water mist directly onto crown strands as water droplets glisten and hair settles into clean cutting tension', 'prep'],
    ['🧰 Prep & Sectioning · Combing front hair into crisp center part', 'parting precision: the male barber uses a black tail comb to carve a clean center parting and comb front layers symmetrically', 'prep'],
    ['🧰 Prep & Sectioning · Twisting and point-cutting ponytail tail ends', 'tail detailing: the male barber gathers the ponytail tail, twisting the ends lightly and point-cutting into the tips to give soft natural movement', 'prep'],
    ['🧰 Prep & Sectioning · Hands cupping and checking hair bounce', 'final tactile check: the male barber gently cups the finished ends with his hands, letting the silky hair fall and bounce into place naturally in the mirror', 'prep'],
    ['🧰 Prep & Sectioning · Client leaning forward evaluating bangs in mirror', 'in-chair posture: client leaning slightly forward with torso angled toward the vanity mirror, head tilted down softly to check fringe length', 'prep'],
    ['🧰 Prep & Sectioning · Client turned sideways looking away while barber checks perimeter', 'haircut moment: client turned sideways in chair looking away into the shop with her hand raised near her temple shielding her face, as the barber steps to the side to inspect the haircut baseline and hair texture', 'prep'],
    ['🧰 Prep & Sectioning · Water-mist soak & center comb-down full face veil prep', 'dramatic veil preparation: thoroughly misting front bangs and side sections until glossy and heavy, combing the front curtain straight down over forehead and eyes ready for geometric slicing', 'prep'],
    ['🧰 Prep & Sectioning · Butterfly-clip quadrant drop — releasing next wet cutting layer', 'layered progression: unclipping the middle alligator section clip on one side so heavy glossy wet hair drops smoothly down over the freshly blunted underlayer', 'prep'],
    ['🧰 Prep & Sectioning · Wet curl assessment & upward palm bounce scrunch mid-cut', 'shrinkage check: cupping newly cut damp waves or curls upward in a towel-wrapped palm toward her cheekbone to measure true spring tension before making the final pass', 'prep'],
    ['🧰 Prep & Sectioning · Double-brush blow-dry polishing & glassy inward C-bevel', 'luxury salon finish: wrapping bottom jawline ends tightly under with a boar-bristle round brush beneath focused dryer airflow for a sleek mirror-smooth inward C-curve', 'prep'],
    ['🧰 Prep & Sectioning · Mid-makeover pause surrounded by thick cut wet locks on cape & floor', 'dramatic transformation milestone: thick cut dark hair strands piled cleanly across her black cape collar and sweeping the floor tiles beneath the chrome chair pedestal', 'prep'],
    ['🧰 Prep & Sectioning · Parting flip switch — testing deep side sweep vs center veil', 'dynamic style check: sweeping the metal pintail comb cleanly from temple to crown to flip lush hair into a dramatic side-swept cascade partially veiling one eye', 'prep'],
    ['🧰 Prep & Sectioning · Precision damp ear-corner micro-trim after shake-out', 'final symmetry check: asking her to tilt her head sharply sideways so the barber cleanly snips lingering micro-hairs just below the earlobe for museum-grade symmetry', 'prep'],
    ['🧰 Prep & Sectioning · Zig-zag crown parting carved with gleaming steel pintail tip', 'precise geometric sectioning: drawing the fine metal pin tail of a carbon sectioning comb across the damp crown in an interlocking zig-zag rhythm so parted hair strands cascade cleanly without harsh straight scalp lines', 'prep'],
    ['🧰 Prep & Sectioning · Double-prong duckbill clips setting sculptural S-wave along cheekbone', 'pin-wave setting action: combing glossy misted side sections into a flowing curved C-shape beside the cheekbone and locking gentle aluminum duckbill wave clips snugly into place', 'prep'],
    ['🧰 Prep & Sectioning · Finger-combing saturated front locks over forehead to mark cut guide', 'guide-line calibration: saturating upper bangs down completely straight across the bridge of the nose and forehead so the barber measures exact lip-or-eyebrow length against bare skin before club-cutting', 'prep'],
    ['🧰 Prep & Sectioning · Peach-fuzz dermaplaning & temple hairline cleanup', 'delicate skin grooming: the male barber uses a guarded stainless dermaplaning blade to gently sweep away fine peach fuzz and rogue baby hairs around the temple and forehead margin', 'prep'],
    ['🧰 Prep & Sectioning · Neem wood comb sectioning with brass alligator clips', 'organic salon prep: the barber uses a handcrafted wide-tooth neem wood comb to cleanly section damp hair into balanced quadrants, pinning upper tiers securely with heavy brass alligator clips before making the initial cut', 'prep'],
    ['🧰 Prep & Sectioning · Male barber resting reassuring hand on draped cape shoulder during mirror check', "warm professional rapport: the barber rests one warm hand comfortably on the client's draped shoulder, both gazing into the wall mirror reflection while evaluating the cheekbone framing and hair silhouette", 'prep'],
    ['🧰 Prep & Sectioning · Aluminum spray bottle misting with gentle laugh during consultation', 'candid salon moment: the barber spritzes fine glistening water droplets from a brushed aluminum spray bottle while sharing a spontaneous chuckle with the client as damp bangs fall forward', 'prep'],
    ['🧰 Prep & Sectioning · Crushed rose petal, sandalwood & coconut milk scalp exfoliation scrub', 'botanical scalp polish: barber sections damp hair and gently massages an exfoliating paste of crushed damask rose petals, sandalwood powder, and coconut milk along the hairline and crown in soft circular motions', 'prep'],
    ['🧰 Prep & Sectioning · Jade Gua Sha scalp comb scraping along cranial meridians', 'holistic scalp scraping: barber glides the smooth contoured teeth of a green jade Gua Sha scalp comb with rhythmic, slow pressure from forehead hairline down to the nape over glistening botanical hair serum', 'prep'],
    ['🧰 Prep & Sectioning · Chilled Kannauj rosewater mist veil & plush microfiber towel squeeze', 'post-wash hydration: barber spritzes an ultra-fine cloud of chilled Kannauj rosewater over freshly cleansed hair before gently cupping and blotting damp ends with a plush microfiber towel', 'prep'],
    ['🧰 Prep & Sectioning · Cross-checking horizontal crown balance with wide carbon cutting comb', 'structural balance check: the barber lifts a broad horizontal panel of hair perpendicular to the scalp between two fingers, cross-checking layer symmetry against the illuminated mirror before a precise level trim', 'prep'],
    ['🧰 Prep & Sectioning · Four-quadrant twist-clipping before major haircut transformation', 'structured pre-cut prep: parting damp hair cleanly from forehead to nape and ear-to-ear, twisting each quadrant into neat coiled buns secured with matte salon clamps prior to the first snip', 'prep'],
    ['🧰 Prep & Sectioning · Wrapping sanitary white crêpe neck strip & snapping cutting cape', 'barbershop draping ritual: the barber wraps a crisp pleated white paper neck strip snugly around her collar and snaps the clasp of the draped cutting cape cleanly behind her neck', 'prep'],
    ['🧰 Prep & Sectioning · Female model (barber) fastening sanitary neck strip & striped cape on male client', 'classic barbershop prep: the adult female model stands behind the seated male client, wrapping a crisp white paper neck strip around his collar and snapping a pinstriped barber cape snugly into place', 'prep'],
    ['💨 Heat Styling · Lightweight argan shine serum palm-glide smoothing flyaways along crown', 'glass-hair finish: the barber warms two drops of golden argan oil between flat palms and glides hands lightly down the surface of her finished hairstyle, taming flyaways into an immaculate high-shine finish', 'styling'],
    ['💨 Heat Styling · Wide-tooth tortoise comb rake through freshly cooled barrel curls', 'brush-out wave styling: the barber rakes a wide-tooth tortoiseshell comb smoothly through bouncy cooled barrel curls from roots to tips, releasing tight spirals into effortless red-carpet waves', 'styling'],
    ['💨 Heat Styling · Sleek high snatched ponytail gathering with boar-bristle smoothing brush', 'snatched updo styling: the barber sweeps a natural boar-bristle brush smoothly upward along her temples and nape with light hold cream, gathering all hair into a high, taut ponytail grip right at the crown', 'styling'],
    ['💨 Heat Styling · Soft bohemian low messy bun pinning with vintage tortoise hairpin insertion', 'effortless updo artistry: the barber gathers textured wavy hair into an airy low chignon at the nape, sliding a curved tortoiseshell hairpin through the center to anchor the relaxed silhouette', 'styling'],
    ['💨 Heat Styling · Round-brush blowout & crown lifting', "styling in-chair: the barber's left hand holds and rotates a ceramic round barrel brush lifting crown roots while the right hand grips a pistol-grip hairdryer aiming the narrow nozzle downward 6 cm away along the hair shaft to curve curtain bangs outward (zero cutting tools)", 'styling'],
    ['💨 Heat Styling · Hairdryer cool-shot loose hair blast', "clearing clippings: the male barber's right hand aims the cool-shot nozzle of a salon hairdryer across shoulders and cape collar while left hand lightly lifts cape collar edge to blow loose cut hair fragments away", 'styling'],
    ['💨 Heat Styling · Flat-iron C-curve beveling pass on ultra-sleek glass bob', 'high-gloss finishing: gliding a heated titanium straightener cleanly down narrow hair ribbons and curving wrists smoothly inward at chin level for reflective glass shine', 'styling'],
    ['💨 Heat Styling · Warm argan gloss mist & root finger-rake lift', 'final touch finish: spritzing weightless shine mist into freshly blown-out crown layers and tipping fingers gently through the scalp to shake out effortless salon volume', 'styling'],
    ['💨 Heat Styling · Diffuser bowl cupping wet natural waves upwards under low airflow', 'curl diffusion in progress: leaning the chair slightly tilted while the male barber cradles damp cascading waves softly inside a wide round diffuser bowl attachment against the side of her head', 'styling'],
    ['💨 Heat Styling · High-tension round brush silk press with direct ceramic dryer airflow', "silk press styling: the barber's left hand pulls a large ceramic round barrel brush with taut upward tension through crown sections while the right hand directs the concentrator nozzle of a pro dryer downward along the cuticle for mirror-gloss smoothness", 'styling'],
    ['💨 Heat Styling · Curved titanium flat-iron beveling glassy inward C-curl along cheekbones', 'flat-iron beveling: the barber glides sleek titanium heating plates down face-framing strands, rotating wrists 90 degrees at jawline level to bevel glossy hair ends cleanly inward toward her chin', 'styling'],
    ['💨 Heat Styling · Diffuser bowl upward scrunch holding damp curls under warm low breeze', 'diffuser curl sculpting: the barber cups a wide bowl diffuser gently under damp hair lengths, lifting curls upward toward the scalp under warm low airflow to lock in defined, frizz-free texture', 'styling'],
    ['💨 Heat Styling · Setting large Velcro crown rollers under warm dryer airflow for bouncy volume', 'editorial blowout prep: the barber wraps freshly blow-dried crown sections around large self-grip rollers and directs warm dryer airflow to lock in effortless root lift and bounce', 'styling'],
    ['💨 Heat Styling · Chase-comb titanium flat-iron silk press pass down glossy lengths', "glass-hair press: the barber's left hand guides a flat carbon chase comb smoothly ahead of the heated titanium flat-iron plates gripped in the right hand down sleek sections for a mirror-smooth finish", 'styling'],
    ['💨 Heat Styling · Female model (barber) round-brush quiff & pompadour blowout with warm hairdryer on male client', "gentleman's blowout styling: the adult female model's right hand holds a chrome concentrator-nozzle hairdryer gripping the pistol handle while her left hand rotates a narrow round brush upward through the male client's front hair for effortless volume", 'styling'],
    ['💨 Heat Styling · Female model (barber) finger-raking matte styling clay through male client\'s freshly cut crop', "tactile clay finish: the adult female model warms matte grooming clay between both palms before raking splayed fingers smoothly forward and upward through her male client's textured short crop", 'styling'],
    ['🚿 Wash Basin · Shampoo bowl neck-cradle foaming lather wash & rhythmic scalp scrub', 'wash basin hair prep: the client leans comfortably back into the porcelain shampoo bowl neck cradle while the male barber works rich aromatic foaming shampoo deeply through saturated dark hair roots with soothing circular finger strokes', 'wash'],
    ['🚿 Wash Basin · Deep conditioning mask wide-tooth comb-through at wash basin', 'conditioning treatment: coating gleaming wet lengths with velvety salon conditioning cream and slowly drawing a wide-tooth carbon detangler comb through silky strands from crown to ends at the wash bowl', 'wash'],
    ['🚿 Wash Basin · Waterfall basin rinse: warm water ladle cascading over dark hair lengths', 'waterfall wash basin: client reclines serenely at the porcelain wash basin with head tilted back onto cushioned neck rest, as warm clear water cascades from a polished ladle over glistening dark hair lengths into the basin', 'wash'],
    ["🚿 Wash Basin · Female model (barber) briskly towel-scrubbing male client's damp hair after wash basin rinse", 'refreshing prep moment: the adult female model stands closely beside the reclined male client, briskly rubbing and blotting his soaked hair between folded warm white salon towels before shearing', 'wash'],
    ["🚿 Wash Basin · Female model (barber) massaging foaming shampoo deeply into male client's scalp at wash bowl", 'wash-basin care: the adult female model leans over the porcelain shampoo bowl where the male client reclines, working rich foaming shampoo into his wet hair roots with rhythmic circular fingertip massage', 'wash'],
    ['🚿 Wash Basin · Cool-water cuticle-sealing final rinse cascading over glossy dark hair at basin', 'finishing basin rinse: pouring a slow stream of cool clear water from the handheld sprayer across her freshly conditioned hair at the wash bowl to seal cuticles into mirror-like shine', 'wash'],
    ['🧖 Spa & Steam · Post-shave hot towel & soothing balm on underarms & chest', "post-shave soothing treatment: the male barber gently presses a steaming aromatic hot towel to the client's freshly shaved underarms and chest, followed by a gentle soothing after-shave balm application", 'steam'],
    ['🧖 Spa & Steam · Barber briskly snapping warm waffle towel across shoulders', "rhythmic barber hospitality: the barber snaps a freshly warmed white waffle-weave cotton towel with a crisp acoustic pop before gently pressing it across the client's shoulders and neck to clear every last hair fragment", 'steam'],
    ['🧖 Spa & Steam · Refreshing cold-water splash & brisk temple palm pat', 'revitalizing barber finale: the barber splashes refreshing cool water across the face and briskly pats the temples with a satisfying rhythmic palm clap', 'steam'],
    ['🧖 Spa & Steam · Steaming herbal towel turban wrap', 'thermal wrap: client reclines in styling chair with a thick steaming white waffle-weave towel wrapped snugly like a turban around her hair, aromatic steam curling gently into studio lighting', 'steam'],
    ['🧖 Spa & Steam · Female model (barber) applying hot towel wrap & shoulder massage on male client', "spa treatment: the adult female model drapes a steaming hot towel around the male client's neck and shoulders, using firm caring palm pressure to massage his neck muscles after his shave", 'steam'],
    ['🧖 Spa & Steam · Female model (barber) whisking rich badger-brush lather onto male client’s jaw', "luxury prep ritual: the adult female model whisks warm, fragrant foamy shaving lather across the male client's cheeks, throat, and jawline using a classic badger-bristle brush while he reclines serenely under a striped cape", 'steam'],
    ['🧖 Spa & Steam · Female model (barber) wrapping hot-steam facial towel & temple acupressure on male client', 'spa grooming ritual: the adult female model tucks a steaming white barbershop towel snugly around the male client’s jawline and cheeks while applying soothing rhythmic temple pressure', 'steam'],
    ['💆 Champi · Authentic Indian champi head massage with rhythmic thapki drumming', 'traditional head massage ritual: the barber performs firm rhythmic acupressure, knuckle rolls, and resonant thapki cupped-palm percussion across the crown and temples', 'champi'],
    ['💆 Champi · Vibrating Oster shoulder massage wand relaxing client after haircut', "vintage barbershop post-cut comfort: the barber straps a chrome-plated vibrating hand-held massage wand to the back of his palm, working rhythmic vibrating waves across the client's neck and shoulders over the draped cape", 'champi'],
    ['💆 Champi · Warm Brahmi & Bhringraj oil crown pour with slow thumb-spiral acupressure', "traditional scalp massage ritual: warm herbal Brahmi and Bhringraj oil is slowly poured from a brass lota onto the client's crown parting, followed by slow rhythmic circular thumb acupressure along the sagittal suture as golden oil glistens through dark hair lengths", 'champi'],
    ['💆 Champi · Kansa wand bronze bowl scalp massage with cooling botanical oils', 'Ayurvedic kansa ritual: the barber glides a rounded bronze kansa scalp wand in soothing circular motions across her temples and crown over botanical herbal oil, releasing deep cranial tension while client rests serenely', 'champi'],
    ['💆 Champi · Dual-palm vigorous rhythmic temple kneading & crown pinch-release', 'energetic champi session: the barber stands behind the chair with open splayed palms performing rhythmic temple kneading and firm crown pinch-release lifts over warm scented hair oil with audible rhythmic percussion', 'champi'],
    ['💆 Champi · Warm coconut & fresh hibiscus flower oil saturation with neem wood comb', 'nourishing oil infusion: warm virgin coconut oil infused with ruby hibiscus petals is worked through scalp partings and combed out to ends with a handcrafted wide-tooth neem wood comb, coating strands in deep glossy sheen', 'champi'],
    ['💆 Champi · Aromatic camphor & menthol cooling scalp tonic knuckle friction rub', "cooling scalp friction rub: the barber works invigorating camphor and mentholated botanical tonic into the client's crown using brisk circular knuckle friction passes, creating a refreshing cooling tingle across the scalp", 'champi'],
    ['💆 Champi · Warm mustard & sesame oil (Sarson tel) ear-lobe pinch & trapezius knead', "traditional barbershop recovery: barber massages warm golden mustard and sesame oil along the client's nape hairline, working gentle thumb and index pinch-rolls along her ear lobes and upper trapezius over the draped cape", 'champi'],
    ['💆 Champi · Female model (barber) performing traditional hot oil champi (head massage) on male client', 'barber action: the adult female model stands behind the seated male client, skillfully massaging warm herbal oil into his scalp and temples with rhythmic finger kneading as he leans back into the headrest with eyes closed', 'champi'],
    ['🧹 Cleanup · Dual-mirror reveal: barber adjusting second mirror reflecting nape angle', "reveal moment in chair: the haircut is complete as the barber holds an angled wooden-frame handheld mirror behind the client's crown, coordinating with the large wall mirror so she can admire the crisp tapered nape and rear graduation", 'cleanup'],
    ['🧹 Cleanup · Dual-mirror 360° reveal: barber tilting second mirror while client turns smiling', 'client reveal moment: haircut 100% complete; barber holds an oval wooden handheld mirror at an angle behind her crown while client tilts her head and smiles serenely at the clean rear silhouette reflected in the vanity mirror', 'cleanup'],
    ['🧹 Cleanup · Handheld mirror rear ponytail reveal', 'post-cut reveal in chair: the haircut is 100% finished with cape still on, as the male barber stands behind holding up an oval handheld mirror so the client can inspect the rear ponytail and nape silhouette', 'cleanup'],
    ['🧹 Cleanup · Unclipping cape & neck duster cleanup', "cleanup stage: the haircut is finished and the male barber gently dusts the client's neck and collarbone with a soft talcum-powdered horsehair duster brush as the cape snap is unfastened", 'cleanup'],
    ['🧹 Cleanup · Neckline talc dusting & chamois cleanup admiring raw jaw edge', 'post-cut crisp cleanup: sweeping soft talc-dusted neck-brush bristles softly across her exposed collarbone and neck hairline as the crisp new jawline perimeter settles', 'cleanup'],
    ['🧹 Cleanup · Wide barber paddle brush sweeping cut hair piles off cape to floor', 'mid-session clearing pass: taking a pause between layer passes as the male barber sweeps thick fallen hair ribbons down the front slope of the draped cutting cape onto the salon floor', 'cleanup'],
    ['🧹 Cleanup · Horsehair talcum powder duster clearing neck with fragrant cloud', "nostalgic barbershop cleanup: the barber dips a wooden-handled horsehair neck duster into fine fragrant talcum powder and gently sweeps away clipped hair needles from the client's neck, ear arches, and collarbone, sending a faint translucent powder cloud into the beam of light", 'cleanup'],
    ['🧹 Cleanup · Female model (barber) dusting clipped beard & hair off male client’s collar with neck brush', 'finishing hospitality: the adult female model unclips the sanitary neck strip and sweeps a soft talc-dusted horsehair neck duster brush smoothly along the male client’s collar and freshly groomed neckline', 'cleanup'],
    ['🧹 Cleanup · Female model (barber) holding oval dual-view mirror behind chair showing male client his rear taper fade', "barber reveal moment: the adult female model steps slightly back holding a black-rimmed oval mirror behind her male client's freshly faded nape while he turns smoothly in the chair to inspect the line", 'cleanup'],
    ["🧹 Cleanup · Female model (barber) cool-shot blowing clipped hair dust off male client's forehead and cape collar", "crisp cleanup motion: the adult female model aims the cool-shot dryer nozzle gently across her male client's brow and unsnapped cape neck strip as clipped hair snippets blow cleanly away", 'cleanup'],
    ['🧰 Prep & Sectioning · Measuring collarbone length with steel comb ruler before first big chop', 'pre-cut milestone: the barber holds a calibrated black cutting comb vertically beside her collarbone to confirm the exact target chop line in the vanity mirror before making the first cut', 'prep'],
    ['🧰 Prep & Sectioning · Twin low-pigtail elastic banding ready for symmetrical big-chop', 'pre-chop preparation: thick waist-length hair is divided cleanly down the center nape into twin symmetrical pigtails bound with black salon elastics ready for a decisive dual chop', 'prep'],
    ['🧰 Prep & Sectioning · Client closing eyes with thrilled anticipation right before first scissor snip', 'pre-cut emotional moment: draped snugly in a glossy black cape, she closes her eyes with a serene anticipatory smile as the barber opens gleaming Japanese shears beside her jaw', 'prep'],
    ['✂️ Precision Cut · Half-finished asymmetrical mid-cut (one side bobbed, opposite side still long)', 'dramatic mid-transformation progress: the left side is already freshly blunted to a crisp jawline bob while the right side still cascades long over her cape shoulder as the barber combs the next section', 'cutting'],
    ["✂️ Precision Cut · Barber holding up severed long ponytail beside mirror for client's reaction", 'unforgettable mid-makeover moment: the barber holds up the freshly severed 12-inch ponytail in one hand beside the vanity mirror as she gazes in delighted disbelief at her newly lightened bob', 'cutting'],
    ['✂️ Precision Cut · Wet bangs combed straight over eyes right before blunt eyebrow chop', 'high-tension fringe moment: saturated glossy bangs are combed flat over her forehead and eyebrows, hiding her upper gaze while the barber aligns horizontal shear blades', 'cutting'],
    ['✂️ Precision Cut · Crouching eye-level to verify razor-sharp jawline bob symmetry in mirror', 'mid-cut precision check: the barber crouches beside the hydraulic chair armrest at jawline height, sighting across both cheekbones to calibrate millimeter-accurate symmetry', 'cutting'],
    ['✂️ Precision Cut · Switching from heavy 7-inch shears to miniature detailing micro-shears', 'tool-switch progress moment: pausing briefly beside the chair as the barber exchanges heavy primary cutting shears for precision 4.5-inch micro-shears to carve delicate ear wisps', 'cutting'],
    ['✂️ Precision Cut · Thinning-shear weight release with fine hair dust floating in sunbeam', 'mid-cut texture progress: notched thinning shears click rhythmically through thick mid-lengths while tiny weightless hair fragments catch golden window light', 'cutting'],
    ['⚡ Clipper · Mid-buzz transition with thick clipped locks piled across cape & floor', 'active clipper progress: half the nape is already buzzed to a velvety taper fade while freshly cut dark hair piles visibly across her striped cape collar and the tiled floor', 'clipper'],
    ['⚡ Clipper · Zeroing behind-ear curve while gently folding ear tip forward with two fingers', 'close detail progress: the barber folds her ear tip delicately forward with two fingertips and guides zero-gap trimmers smoothly around the behind-ear hairline', 'clipper'],
    ['🪒 Razor · Straight-razor wet nape cleanup with warm lather foam & mirror check', 'razor-finish progress: creamy warm shaving lather coats the freshly uncovered nape beneath her short cut as an exposed straight razor glides downward in crisp strokes', 'razor'],
    ['🚿 Wash Basin · Reclined shampoo-bowl scalp detox massage under warm steamy mist', 'mid-service wash moment: reclined serenely at the porcelain shampoo bowl as warm aromatic steam rises and the barber massages foaming detox lather into her roots', 'wash'],
    ['🧖 Spa & Steam · Hot herbal towel facial & nape press between clipper and razor stages', 'mid-service spa pause: a steaming white cotton barber towel is pressed snugly around her nape and jawline, softening skin and hair before final razor detailing', 'steam'],
    ['💨 Heat Styling · First dry blowout bounce test lifting freshly cut layers with round brush', 'reveal-prep progress: warm dryer airflow and a round ceramic brush lift newly cut crown layers upward, showing off effortless volume and bounce for the very first time', 'styling'],
    ['💨 Heat Styling · Final argan shine serum palm-glide & candid mirror smile reveal', 'finishing touch moment: warming two drops of golden shine serum between palms and smoothing them gently down her freshly cut silhouette as she smiles into the mirror', 'styling'],
    ['🧹 Cleanup · Dramatic cape shake-out releasing clouds of tiny hair clippings', 'classic barbershop finale: unclipping the neck clasp and sweeping the draped cutting cape cleanly forward off her shoulders, shaking off scattered hair clippings in a celebratory reveal', 'cleanup'],
    ['🧹 Cleanup · Running fingers through freshly lightened short layers in mirror disbelief', 'post-cut reaction moment: with the cape newly unfastened, she lifts both hands to rake her fingers joyfully through her lightened, bouncy new layers in the mirror', 'cleanup'],
    ['🧹 Cleanup · Pedestal chair surrounded by crescent of cut hair on glossy salon tiles', 'post-transformation scene: seated triumphantly in the hydraulic chair with her finished cut gleaming while a thick crescent of freshly snipped dark hair frames the chrome pedestal on the floor', 'cleanup'],
    ["✂️ Precision Cut · Female model (barber) holding severed crown lock up beside male client's mirror", "playful mid-cut reveal: the adult female model holds a freshly snipped lock of the male client's top hair beside the vanity mirror with a teasing smile as he inspects his cleaner crop", 'cutting'],
    ["⚡ Clipper · Female model (barber) halfway through male client's skin-fade with contrasting sides", "mid-fade progress moment: one side of the male client's head is already blended into a crisp skin fade while the opposite side awaits the clippers as the female model switches guards", 'clipper'],
    ['🧰 Prep & Sectioning · Female model (barber) fastening striped cape & checking part symmetry in mirror', 'barber-service start: the adult female model stands behind her seated male client, smoothing the striped cape over his shoulders and checking his natural crown parting in the mirror', 'prep'],
    ["🧹 Cleanup · Female model (barber) shaking out striped cape & admiring male client's finished fade", "post-service reveal: the adult female model unclips the striped cape off her male client's shoulders and rests one proud hand on his shoulder while both admire his sharp new fade in the mirror", 'cleanup'],
    ['✂️ Precision Cut · Holding long wet hair in comb-hand tension for first big horizontal chop', 'dramatic first-cut milestone: the male barber clamps a thick sheet of saturated dark hair flat between braced fingers at collarbone height and opens gleaming 7-inch shears for the decisive opening chop', 'cutting'],
    ['✂️ Precision Cut · Slicing diagonal cheek-grazing curtain bangs across bridge of nose', 'bang-sculpting pass: combing damp front bangs straight over her brow and executing clean diagonal downward snips beside the bridge of her nose so curtain layers flare softly outward', 'cutting'],
    ['✂️ Precision Cut · Lifting wet crown layers 90° upward for shag & wolf-cut graduation', 'vertical elevation cutting: pulling thick damp crown panels straight up toward the ceiling between two fingers and point-cutting airy shag graduation', 'cutting'],
    ['✂️ Precision Cut · Dry-cutting curly tendrils one spiral at a time in natural bounce', 'curl-by-curl precision: isolating individual dry curls gently without pulling them straight, snipping clean diagonal ends beneath each curl loop', 'cutting'],
    ['✂️ Precision Cut · Checking symmetrical ear-level bob corners with twin combs', 'symmetry verification: sliding two matching black carbon combs down both sides of her jawline simultaneously to verify razor-accurate bob corner length', 'cutting'],
    ['✂️ Precision Cut · Notched thinning-shear debulking along thick occipital crown', 'internal weight removal: elevating dense lower crown sections cleanly and clicking notched texturizing shears twice per panel to release heavy bulk', 'cutting'],
    ['⚡ Clipper · Buzzing clean undercut up the lower nape beneath pinned hair', 'close undercut buzz: with upper hair clipped high, the barber glides cordless clippers smoothly upward from nape hairline to occipital bone', 'clipper'],
    ['⚡ Clipper · Carving crisp geometric temple sideburn & ear-arch fade with T-blade', 'crisp temple detailing: leaning closely beside her ear with humming zero-gap T-blade trimmers to carve a sharp temple point and clean sideburn taper', 'clipper'],
    ['⚡ Clipper · Clipper-over-comb blending nape graduation at lower nape', 'stacked nape graduation: left hand inserts a flat white barber comb into the lower occipital nape hair lifting hair tips outward, while right hand glides the flat metal blade of a separate gleaming brushed-silver cordless clipper smoothly along the outer comb surface trimming only the protruding hair tips', 'clipper'],
    ['🪒 Razor · Feather-razor texturizing wet ends over index finger for wispy tips', 'blade texturizing pass: draping damp perimeter locks over his index finger and sweeping a guarded Japanese feathering razor downward to taper wispy tips', 'razor'],
    ['🪒 Razor · Straight-razor cleaning fine nape baby hairs beneath finished cut', 'clean nape razor finish: pulling an exposed straight razor cleanly downward across the bare neck below her finished haircut hemline', 'razor'],
    ['🧰 Prep & Sectioning · Soaking dry hair with continuous mist bottle before blunt chop', 'pre-cut saturation: pumping fine cooling water mist steadily across dry lengths while combing straight downward until hair hangs sleek and heavy for cutting', 'prep'],
    ['🧰 Prep & Sectioning · Unclipping butterfly clamps layer-by-layer as cut progresses upward', 'layered progression milestone: unfastening matte salon clamps from the upper crown so heavy wet hair cascades down over freshly cut lower tiers', 'prep'],
    ["✂️ Precision Cut · Female model (barber) scissor-over-comb tapering male client's sideburn & ear line", "barber scissor craft: the adult female model's left hand inserts a narrow white barber comb behind the male client's ear lifting hair tips outward, while her right hand holds separate open gleaming brushed-silver stainless steel barber scissors open at a 30-degree V-angle and aligned parallel to the white comb's straight outer edge snipping only the protruding hair tips", 'cutting'],
    ["✂️ Precision Cut · Female model (barber) point-cutting textured top crop on male client", "male crop detailing: the adult female model holds damp crown locks taut between her fingers above the male client's head, vertically point-cutting airy texture", 'cutting'],
    ["⚡ Clipper · Female model (barber) buzzing clean taper fade around male client's temples & nape", "fade blending action: the adult female model flicks cordless fade clippers smoothly upward around the male client's temples and nape hairline", 'clipper'],
    ["⚡ Clipper · Female model (barber) detailing male client's beard-to-fade cheek transition with trimmers", 'beard-fade detailing: the adult female model stands closely beside the reclined male client, blending his temple fade seamlessly into his sculpted beard with precision trimmers', 'clipper'],
    ["🪒 Razor · Female model (barber) straight-razor cleaning male client's nape & behind-ear hairline", "nape razor precision: the adult female model tilts the male client's head gently forward, stretching neck skin taut with one hand while gliding a straight razor along his bare nape", 'razor'],
    ["🧰 Prep & Sectioning · Female model (barber) parting & misting male client's thick crown before scissor cut", "barber prep moment: the adult female model spritzes fine water mist over the male client's crown and carves a crisp side parting with a carbon tail comb", 'prep'],
    ["🧹 Cleanup · Female model (barber) brushing cut hair off male client's face & neck with talc duster", "barber cleanup moment: the adult female model sweeps a soft talc-dusted horsehair neck brush gently across the male client's temples, ears, and collar after his haircut", 'cleanup'],
    ['🧰 Prep & Sectioning · Detangling hair gently from ends upward with wide-tooth comb', 'patient pre-cut prep: the barber anchors mid-lengths with one palm and gently detangles from the bottom ends upward using a wide-tooth comb without pulling', 'prep'],
    ['🧰 Prep & Sectioning · Misting stubborn crown cowlick and combing flat', 'cowlick control: the barber spritzes a targeted mist onto a natural crown cowlick and combs it flat against the scalp to calibrate accurate cutting tension', 'prep'],
    ['🧰 Prep & Sectioning · Checking natural dry fall and parting balance after head shake', 'natural fall check: pausing briefly as the client gives a gentle head shake so the barber can inspect how her hair settles into its organic parting', 'prep'],
    ['🧰 Prep & Sectioning · Parting wet crown with fingertips and matte section clips', 'clean quadrant prep: the barber parts hair cleanly with fingertips and pins upper tiers out of the way with matte sectioning clips', 'prep'],
    ['🧰 Prep & Sectioning · Measuring shoulder-level parity with twin comb spines', 'parity measurement: sliding twin cutting combs down both sides of the shoulders to verify even left-right baseline length before trimming', 'prep'],
    ['✂️ Precision Cut · Point-cutting dry ends lightly over open fingers', 'subtle dry detailing: the barber lifts dry perimeter ends lightly over open fingers and point-cuts soft micro-notches for natural movement', 'cutting'],
    ['✂️ Precision Cut · Checking left-right collarbone length parity with twin finger-holds', 'symmetry check: holding corresponding left and right front strands between thumb and forefinger at collarbone level to confirm exact even length', 'cutting'],
    ['✂️ Precision Cut · Horizontal baseline trim straight across back of shoulders', 'clean back trim: the barber combs back hair straight down against the cape and executes a steady horizontal baseline trim across the shoulders', 'cutting'],
    ['✂️ Precision Cut · Freehand feathering wispy nape hairs with shear tips', 'soft nape detailing: lifting the back hairline lightly with a narrow comb and freehand-feathering wispy nape hairs with shear tips', 'cutting'],
    ['✂️ Precision Cut · Diagonal cheek-frame slide-cut along front perimeter', 'face-framing pass: sliding semi-open shear blades gently downward along front cheekbone strands for natural tapered framing', 'cutting'],
    ['✂️ Precision Cut · Slicing internal weight beneath untouched top canopy', 'internal debulking: holding the top canopy lifted in one hand while carving light internal weight from the underlayer', 'cutting'],
    ['✂️ Precision Cut · Trimming stray ear-tuck wisps cleanly behind ear', 'ear-line cleanup: combing side hair lightly behind the ear and snipping stray uneven wisps cleanly with detailing shears', 'cutting'],
    ['✂️ Precision Cut · Aligning front fringe cleanly across brow bone', 'front fringe alignment: combing front hair flat over the forehead and aligning a clean, level snip across the brow bone', 'cutting'],
    ['✂️ Precision Cut · Elevating 45-degree back layers for soft graduation', 'soft graduation: elevating back panels at a 45-degree angle between braced fingers and snipping smooth, blended layers', 'cutting'],
    ['⚡ Clipper & Fade · Quietly tapering lower nape hairline with trimmer-over-comb', 'clean nape taper: left hand inserts a bright ivory-white flat-top barber comb into the lower nape lifting hair tips outward, while right hand glides a separate gleaming brushed-silver cordless detail trimmer flat along the outer white comb surface trimming only the protruding tips', 'clipper'],
    ['⚡ Clipper & Fade · Blending sideburn taper into natural cheek wisps', 'sideburn blend: gently tapering the sideburn edge with precision trimmers so it blends naturally into soft temple wisps', 'clipper'],
    ['⚡ Clipper & Fade · Detail-trimming stray neck hairs below hemline', 'clean hairline pass: guiding zero-gap trimmers lightly along the bare lower neck below the finished hemline', 'clipper'],
    ['🧹 Cleanup · Brushing tiny clipped hair needles off forehead and nose with soft brush', "gentle face cleanup: sweeping a soft clean brush lightly across the client's forehead, bridge of nose, and cheekbones to clear tiny clipped hairs", 'cleanup'],
    ['🧹 Cleanup · Towel-blotting excess water and checking natural air-dry bounce', 'post-wash check: gently blotting excess moisture with a folded white towel and cupping the ends lightly to inspect natural bounce', 'cleanup'],
    ['🧹 Cleanup · Combing finished cut into natural parting for final inspection', 'final comb-out: drawing a wide-tooth comb smoothly through the finished haircut into its natural parting', 'cleanup'],
    ["✂️ Precision Cut · Female model (barber) scissor-over-comb blending male client's crown cowlick", "barber crown blending: the adult female model uses a flat barber comb and stainless shears to smoothly blend the male client's stubborn crown cowlick", 'cutting'],
    ["✂️ Precision Cut · Female model (barber) detailing male client's mustache & upper lip line with mini shears", 'mustache detailing: the adult female model leans in beside the male client with miniature detailing shears to crisp up his mustache and upper lip line', 'cutting'],
    ['✂️ Precision Cut · Female model (barber) checking left-right fade symmetry in mirror from behind', 'fade symmetry check: the adult female model steps behind the hydraulic chair, sighting across the mirror reflection to verify balanced left-right temple fade height on her male client', 'cutting'],
    ["✂️ Precision Cut · Female model (barber) tapering sideburn points with pocket comb & shears", "sideburn tailoring: the adult female model lifts the male client's sideburn hair with a pocket comb and snips crisp tapered points with precision shears", 'cutting'],
    ['⚡ Clipper & Fade · Female model (barber) blending beard into temple fade with guard-lever flick', 'beard-to-fade blend: the adult female model adjusts the clipper taper lever and flicks smoothly upward to seamlessly blend the male client\'s beard into his temple fade', 'clipper'],
    ['⚡ Clipper & Fade · Female model (barber) cleaning stray neck & ear-line hairs with T-blade detailer', "clean edge-up: the adult female model gently holds the male client's ear forward and traces clean stray neck and ear-line hairs with a T-blade detailer", 'clipper'],
    ['⚡ Clipper & Fade · Female model (barber) checking nape neckline straightness from behind', "nape check: the adult female model stands directly behind the male client's chair, sighting down the lower nape hairline to verify a clean straight finish", 'clipper'],
    ['🪒 Razor Craft · Female model (barber) straight-razor sculpting crisp cheek-line & sideburn edge on male client', "cheek-line razor craft: the adult female model stretches the male client's cheek skin taut and pulls a gleaming straight razor cleanly along his upper beard cheek-line", 'razor'],
    ["🧰 Prep & Sectioning · Female model (barber) sectioning male client's thick crown with flat-top comb", "crown prep: the adult female model mists the male client's thick crown with water and parts clean cutting sections with a bright ivory-white flat-top barber comb", 'prep'],
    ['🧖 Spa & Steam · Female model (barber) pressing hot eucalyptus towel & soothing temple acupressure on male client', "barber spa finish: the adult female model wraps a steaming hot towel around the male client's face and applies soothing temple acupressure", 'steam'],
    ['💆 Champi · Female model (barber) performing rhythmic scalp & neck-shoulder acupressure on male client', 'champi & shoulder relief: the adult female model stands behind the male client performing rhythmic scalp kneading and firm trapezius acupressure', 'champi'],
    ["🧹 Cleanup · Female model (barber) brushing clipped hair dust off male client's neck & collar with duster", "collar cleanup: the adult female model sweeps a soft horsehair neck duster gently around the male client's neck and collar to clear clipped hair dust", 'cleanup'],
    ['✂️ Precision Cut · Twist-and-snip split-end dusting along mid-lengths', 'split-end dusting: the barber twists small mid-length hair sections loosely between thumb and forefinger and snips stray split tips along the twist', 'cutting'],
    ['✂️ Precision Cut · Freehand perimeter smoothing with hair combed flat over cape', 'perimeter smoothing: combing the entire back perimeter flat against the draped cape and executing tiny micro-snips to even out the outline', 'cutting'],
    ['✂️ Precision Cut · Thinning-shear softening behind both ears for lighter tuck', 'ear-tuck thinning: lifting dense hair behind each ear and clicking notched thinning shears once or twice so side locks tuck comfortably', 'cutting'],
    ['✂️ Precision Cut · Vertical point-cutting along front face frame with chin slightly tilted', 'face-frame detailing: tilting her chin slightly to one side while the barber vertically point-cuts soft graduated movement along the front perimeter', 'cutting'],
    ['✂️ Precision Cut · Elevating crown sections 90 degrees to blend top-to-back weight', 'crown blending: lifting vertical crown panels straight upward between braced fingers and snipping smooth connecting layers', 'cutting'],
    ['🪒 Razor Craft · Guarded razor slicing internal texture through lower mid-lengths', 'internal razor slicing: drawing a guarded feathering razor gently down the underside of mid-lengths to remove bulk without changing outer length', 'razor'],
    ['🪒 Razor Craft · Straight-razor cleaning temple hairline wisps beside ear', 'temple hairline cleanup: holding temple hair gently back while a straight razor cleans fine stray wisps beside the ear', 'razor'],
    ['⚡ Clipper & Fade · Buzzing clean hidden nape undercut with upper hair clipped high', 'hidden undercut buzz: pinning upper hair cleanly out of the way and gliding cordless clippers smoothly across the lower nape', 'clipper'],
    ['⚡ Clipper & Fade · Freehand clipper-over-comb tapering around ear curve', 'ear-curve taper: left hand inserts a narrow white comb around the ear curve lifting hair tips outward, while right hand glides a separate gleaming brushed-silver cordless trimmer flat along the outer comb surface trimming only the protruding hair tips', 'clipper'],
    ['🧰 Prep & Sectioning · Blotting nape water droplets with folded neck towel', "nape towel blot: pressing a folded white cotton towel gently against the client's nape and neck to catch dripping water before combing", 'prep'],
    ['🧰 Prep & Sectioning · Unfastening section clips one quadrant at a time', 'quadrant drop: unclipping matte salon sectioning clips one quadrant at a time as lower tiers are completed', 'prep'],
    ['🧰 Prep & Sectioning · Checking natural parting and temple baby hairs before final trim', 'parting check: using a steel pintail comb to refine the natural parting and check how temple baby hairs fall', 'prep'],
    ['💨 Heat Styling · Low-heat round brush smoothing front perimeter ends', 'gentle finishing: rotating a medium round brush lightly through the front perimeter under warm dryer airflow for natural movement', 'styling'],
    ['🧹 Cleanup · Sweeping stray clipped hairs off shoulders and neck strip with soft duster', 'final shoulder sweep: gently brushing loose clipped hair fragments off the draped cape shoulders and collar strip with a soft duster', 'cleanup'],
    ["✂️ Precision Cut · Female model (barber) clipper-over-comb tapering male client's crown", "barber crown taper: the adult female model uses a flat-top comb and cordless clippers to taper the male client's upper crown evenly", 'cutting'],
    ["⚡ Clipper & Fade · Female model (barber) detailing male client's goatee & chin beard with T-blade", 'goatee detailing: the adult female model leans in beside the male client using zero-gap T-blade trimmers to crisp up his goatee and chin beard edges', 'clipper'],
    ["🪒 Razor Craft · Female model (barber) straight-razor cleaning male client's lower neck hairline", "neck hairline razor: the adult female model tilts the male client's chin gently up and glides a straight razor cleanly along his lower neck hairline", 'razor'],
    ["🧰 Prep & Sectioning · Female model (barber) combing & parting male client's hair before styling", "male client prep: the adult female model draws a fine-tooth comb smoothly through the male client's hair to set a clean parting before detailing", 'prep'],
    ['✂️ Precision Cut · Slow behind-ear tuck & temple micro-snip with soft eye contact', 'intimate behind-ear detail: the barber gently tucks hair behind her ear with warm fingertips and executes delicate micro-snips along her temple', 'cutting'],
    ['✂️ Precision Cut · Slide-cutting airy curtain bangs past her cheekbones', 'curtain-bang slide cut: holding front sections lightly between fingers, the stylist glides shears smoothly downward past her cheekbones', 'cutting'],
    ['✂️ Precision Cut · Chin-tilt perimeter check with mirror reflection', 'chin-tilt check: lightly resting two fingers under her chin to level her head while checking crisp bob symmetry in the vanity mirror', 'cutting'],
    ['🪒 Razor Craft · Feather-razor texturizing nape wisps above bare collar', 'nape razor feathering: tilting her head forward gently while a guarded feathering razor softens wispy nape hairs above her collar', 'razor'],
    ['⚡ Clipper & Fade · Crisp low-taper neck clean-up with cordless detailer', 'low-taper detailer pass: buzzing clean stray nape fuzz with a gold cordless T-blade detailer along the hairline', 'clipper'],
    ['🧖 Spa & Steam · Warm eucalyptus mist & slow forehead temple massage', 'eucalyptus steam & temple massage: fine warm mist drifting across her face as the stylist kneads her temples in slow circular motions', 'steam'],
    ['💆 Champi · Slow crown oil parting & soothing neck stretch', 'aromatic crown oil champi: parting hair gently to apply warm scalp oil followed by slow rhythmic finger kneading and neck tension release', 'champi'],
    ['💨 Heat Styling · Round-brush blowout lift with mirror eye contact', 'blowout mirror moment: lifting bouncy crown layers with a boar-bristle round brush and warm dryer airflow while catching her eye in the mirror', 'styling'],
    ['🧹 Cleanup · Unfastening crisp salon cape & shaking out fresh cut', 'cape unfasten reveal: unclasping the salon cape at her nape and sliding it off her shoulders as she shakes out her freshly cut hair', 'cleanup'],
    ['⚡ Clipper & Fade · Geometric triangle nape undercut carved with T-blade detailer', 'geometric triangle nape undercut: with upper hair clipped high in matte clamps, the barber carves crisp symmetrical triangle lines into her lower nape using a zero-gap T-blade detailer', 'clipper'],
    ['⚡ Clipper & Fade · Lotus-petal ornamental nape undercut etching', 'lotus nape undercut craft: artistically etching delicate symmetrical lotus-petal lines into a cleanly buzzed lower nape undercut beneath lifted upper hair', 'clipper'],
    ['✂️ Precision Cut · V-tapered nape scissor-over-comb graduation', 'V-tapered nape graduation: combing damp lower-back hair flat against the neck and snipping a crisp, snug V-taper hugging the cervical spine', 'cutting'],
    ['🪒 Razor Craft · Crisp square French nape straight-razor line-up', 'square French nape razor line: tilting her chin gently downward while a straight razor carves a razor-sharp horizontal baseline across the bare nape', 'razor'],
    ['🪒 Razor Craft · Cold alum block glide soothing freshly shaved nape', 'post-razor nape care: gliding a cool translucent alum block smoothly across freshly shaved bare nape skin to calm pores', 'razor'],
    ['🧖 Spa & Steam · Warm eucalyptus towel pressed to bare undercut nape', 'steaming nape compress: pressing a folded steaming white eucalyptus barber towel snugly against the exposed lower nape between clipper passes', 'steam'],
    ['💆 Champi · Thumbs-only occipital & bare-nape acupressure release', 'occipital nape acupressure: the stylist cups the back of her head and kneads slow circular thumb pressure along the occipital ridge and bare nape', 'champi'],
    ['✨ Mirror & Reveal · Double-mirror rear inspection of fresh nape taper', 'double-mirror nape reveal: holding a brass hand mirror behind her head while she tilts forward to inspect her crisp new nape taper in the main mirror', 'cleanup'],
    ['✨ Intimate Touch · Fingertips gently tracing freshly buzzed velvet nape', 'tactile nape check: running warm fingertips lightly upward across the velvety freshly buzzed nape hairline as she smiles over her shoulder', 'cleanup'],
    ['👩🏻‍🔧 Female Barber · Female model (barber) carving crisp square nape on male client', "female barber nape craft: the adult female model tilts the male client's chin down and uses a T-blade trimmer and straight razor to sculpt a crisp square nape edge", 'clipper'],
    ['🪒 Male Barber Nape Shave · Male barber swirling warm badger-brush lather across bare nape', 'nape lather prep: with upper hair clipped high, the male barber swirls warm creamy shaving lather from a badger brush across her bare lower nape', 'razor'],
    ['🪒 Male Barber Nape Shave · Male barber pulling straight razor downward along foamed nape', 'downward nape straight-razor shave: the male barber braces her crown gently forward and glides a folding straight razor smoothly downward through warm lather along her bare nape', 'razor'],
    ['🪒 Male Barber Nape Shave · Male barber executing close upward straight-razor nape pass', 'upward nape straight-razor pass: tilting her chin softly down, the male barber stretches neck skin taut and pulls a straight razor cleanly upward to the crisp nape hairline', 'razor'],
    ['🪒 Male Barber Nape Shave · Male barber shaving behind-ear & mastoid nape curve with straight razor', 'behind-ear nape razor work: the male barber folds her ear gently forward and sweeps a gleaming straight razor cleanly along the curved behind-ear nape hollow', 'razor'],
    ['🪒 Male Barber Nape Shave · Male barber sculpting sharp V-point nape corners with straight razor', 'V-nape razor sculpting: the male barber carves crisp symmetrical V-point nape corners with a traditional straight razor while steadying her shoulder', 'razor'],
    ['⚡ Male Barber Nape Shave · Male barber zeroing bare nape with chrome dual-foil shaver', 'dual-foil nape shave: the male barber pulls downward neck skin tension with his thumb and glides a chrome dual-foil electric shaver across her bare lower nape', 'razor'],
    ['⚡ Male Barber Nape Shave · Male barber finishing stray nape stubble with single-foil shaver & jaw hold', 'single-foil nape finish: steadying her jawline lightly with one hand, the male barber runs a cordless foil shaver cleanly over her freshly tapered bare nape', 'razor'],
    ['🧖 Male Barber Nape Shave · Male barber pressing hot eucalyptus towel to nape before shaving', 'pre-shave nape steam: the male barber wraps a steaming hot eucalyptus barber towel snugly around her bare nape to soften hairs before straight-razor shaving', 'steam'],
    ['🧴 Male Barber Nape Shave · Male barber soothing freshly shaved bare nape with cold towel & balm', 'post-shave nape soothe: the male barber presses a cool damp towel and smooths calming aftershave balm across her freshly shaved bare nape', 'razor'],
    ['💇‍♀️ Hand Styling · Indian male barber parting & lifting voluminous hair by hand (no scissors)', 'hand-styling hair check: the Indian male barber in a black polo shirt and wristwatch stands beside the chair, gently lifting and parting her voluminous dark wavy hair near her temple and crown with both hands while she smiles warmly at the camera', 'styling'],
    ['💄 Lip Tint · Male artist applying lip tint with fine brush in local parlor/backstage', 'backstage lip-tint touch-up: the Indian male artist in a collared shirt and metal-band wristwatch leans in closely, applying pink-red lip tint with a fine lip brush while holding a second tube in his other hand as she sits calmly', 'cleanup'],
    ['🪒 Razor Craft · Underarm safety-razor shave on damp skin (Selfie-Arm POV, no heavy lather)', "underarm safety-razor shave (Selfie-POV): the client raises one arm toward the camera lens with a bright candid smile while the barber's hands hold a chrome safety razor cleanly against her underarm hair on damp skin (zero heavy foam lather) and steady near her shoulder strap", 'razor'],
    ['🪒 Razor Craft · Side-angle underarm safety-razor shave by male barber (no heavy lather)', 'side-angle underarm safety-razor shave: the Indian male barber in a striped shirt leans in from the side holding a black-handled safety razor against her raised underarm on clean damp skin while she smiles brightly at the camera', 'razor'],
    ['🎨 Coloring · Foil balayage hand-painting with flat tint brush', 'foil balayage application: the male colorist lifts a fine hair ribbon over a crisp silver foil sheet while sweeping warm creamy lightener evenly with a flat bristle salon tint brush (zero cutting scissors)', 'coloring'],
    ['🎨 Coloring · Precision root touch-up brush along center parting', 'root touch-up coloring: the male stylist draws a clean parting with a tail comb and glides a flat salon tint brush neatly along new growth at the roots using a mixing bowl nearby (zero shears)', 'coloring'],
    ['🎨 Coloring · Basin gloss toning rinse & sheen emulsion', 'gloss toning at the washbasin: reclined comfortably at the ceramic shampoo bowl, the male stylist works luminous demi-permanent gloss evenly through damp hair strands with gloved hands (zero cutting tools)', 'coloring'],
    ['🎨 Coloring · Bleach highlight foil processing check', 'highlight processing check: sitting calmly beneath warm salon lights with neatly folded silver highlight foils layered cleanly around her crown, the male stylist opens one foil corner gently to inspect lift progress', 'coloring'],
    ['🎨 Coloring · Hooded steamer deep hair-mask conditioning', 'deep conditioning steamer session: relaxed beneath a gentle warm misting salon steamer hood after color treatment, nourishing mask glistening smoothly through damp lengths with calm peaceful eyes', 'coloring'],
    ['🎨 Coloring · Female model (barber) applying beard/root tint brush to male client', 'active grooming color touch-up: our adult female model (barber) leans calmly beside her seated male client, brushing subtle dark tint precisely along his temple/beard line with a fine salon tint brush', 'coloring']
  ]);

  const salonStylist = expandOpts([
    ['✂️ Precision Stylist · Indian male barber actively cutting', 'an attentive Indian male hairstylist with neat grooming, wearing a casual short-sleeve shirt and black waist apron, focused intently on the client with professional hand posture', 'modern_stylist'],
    ['✂️ Precision Stylist · Barber standing behind holding secondary mirror', 'the male barber in a casual salon apron standing slightly behind and to the side with calm attentive posture', 'modern_stylist'],
    ['✂️ Precision Stylist · Candid conversation with stylist', 'a friendly Indian male barber in a collared shirt engaging in natural candid conversation with the client during the session', 'modern_stylist'],
    ['✂️ Precision Stylist · Young trendy barber with faded undercut & rolled sleeves', 'an energetic young Indian male barber with a sharp taper fade haircut, tattooed arms, and canvas utility apron, working attentively', 'modern_stylist'],
    ['✂️ Precision Stylist · Stylist stepping back evaluating balance in the mirror', 'the Indian male barber in casual black attire stepped slightly back, evaluating overall symmetry and balance thoughtfully', 'modern_stylist'],
    ['✂️ Precision Stylist · Stylist standing attentively beside chair', 'the Indian male barber standing beside the chair in neat salon attire with poised, attentive posture', 'modern_stylist'],
    ['✂️ Precision Stylist · Male barber resting hand lightly on chair', 'the Indian male barber resting one hand lightly on the chair back, leaning in slightly with calm focus', 'modern_stylist'],
    ['✂️ Precision Stylist · Male barber working with focused concentration', 'the Indian male barber working with steady, focused concentration and careful hand positioning', 'modern_stylist'],
    ['✂️ Precision Stylist · Male barber prepping cleanly beside client', 'the Indian male barber standing beside the client with calm, methodical salon readiness', 'modern_stylist'],
    ['✂️ Precision Stylist · Male barber working with gentle precision', 'the Indian male barber using deft, gentle hand movements with calm salon poise', 'modern_stylist'],
    ['✂️ Precision Stylist · Stylist crouched at eye-level checking symmetry', 'the Indian male barber crouched cleanly beside the chair at eye level, sighting carefully to verify symmetry', 'modern_stylist'],
    ['✂️ Precision Stylist · Barber working both hands in seamless synchronization', 'the Indian male barber standing behind the chair working both hands in smooth, practiced coordination', 'modern_stylist'],
    ['✂️ Precision Stylist · Precision-focused stylist with white towel over arm', 'the Indian male barber with a folded white cotton towel draped over his forearm, maintaining crisp focus', 'modern_stylist'],
    ['✂️ Precision Stylist · Senior barber with poised artisan bearing', 'a seasoned Indian male barber working with steady, deliberate rhythm and practiced composure', 'modern_stylist'],
    ['💈 Traditional Master · Veteran elderly barber with traditional eyeglasses & white coat', 'a gentle, dignified older Indian male barber with wire-rimmed glasses, wearing a traditional buttoned white barber coat, working with time-tested calm precision', 'traditional'],
    ['💈 Traditional Master · Master barber with neat mustache and striped apron', 'a skilled senior Indian male barber with a neat mustache, wearing a classic pinstriped barber apron, working with calm authority', 'traditional'],
    ['💈 Traditional Master · Apprentice male barber observing senior master barber', 'a young apprentice Indian male barber in training standing attentively beside the styling chair, watching the master male barber work', 'traditional'],
    ['📸 Editorial POV · Stylist hands only in frame', 'a close framing showing only the skilled hands of the male barber working attentively', 'editorial'],
    ['📸 Editorial POV · Solo client (Stylist stepped aside)', 'the client seated alone while the male barber has momentarily stepped just out of frame', 'editorial'],
    ['📸 Editorial POV · Two stylists collaborating', 'the lead Indian male barber in a black apron working alongside a junior male assistant nearby', 'editorial'],
    ['📸 Editorial POV · Stylist standing quietly back', 'the male barber standing quietly back out of immediate focus while the client checks her hair', 'editorial'],
    ['📸 Editorial POV · Barber reflected in mirror', "the Indian male barber's focused, professional gaze visible in the salon mirror as he works", 'editorial'],
    ['✂️ Precision Stylist · Japanese dry-cut master with kimono coat', 'a calm, meticulous male hairstylist wearing a matte-black kimono-collar salon coat and leather shear holster', 'modern_stylist'],
    ['✂️ Precision Stylist · Quiet fade specialist with utility belt', 'a focused young male barber in a fitted charcoal tee and canvas apron with tools holstered at his hip', 'modern_stylist'],
    ['✂️ Precision Stylist · Luxury editorial salon director', 'a poised, sharply dressed senior male salon creative director standing beside the chair with refined composure', 'modern_stylist'],
    ['💈 Traditional Master · South Indian veteran barber in crisp white cotton shirt', 'a warm, experienced South Indian master barber in a neatly pressed white cotton half-sleeve shirt, working with unhurried rhythmic grace', 'traditional'],
    ['💈 Traditional Master · Heritage barbershop duo (senior barber + towel assistant)', 'a seasoned master male barber working alongside a quiet male assistant standing ready beside the towel warmer', 'traditional'],
    ['📸 Editorial POV · Backstage runway session stylist', 'a fast-moving backstage fashion-week male hairstylist with sectioning clips pinned to his lapel', 'editorial'],
    ["📸 Editorial POV · Barber's silhouette framed in backlit frosted salon glass", 'the male barber partially silhouetted against softly glowing frosted salon glass while working attentively', 'editorial']
  ]);

  const salonStoolType = expandOpts([
    ['🪑 Cushion · Low round backless swivel stool', 'a compact low round backless swivel cutting stool with a firm black faux-leather cushion and brushed chrome hydraulic cylinder, placing the client open and unobstructed in the space', 'cushion'],
    ['🪑 Cushion · Low ergonomic saddle stool', 'a compact dark-brown leather saddle-style stool without a backrest, encouraging an open, upright, and relaxed spinal posture', 'cushion'],
    ['🪑 Cushion · Low upholstered square ottoman stool', 'a minimalist low square salon ottoman in textured charcoal linen, placing the client completely open in the room with zero chair back', 'cushion'],
    ['🪵 Wooden · Minimalist low wooden barber stool', 'a handcrafted low solid-wood barber stool with visible natural teak grain and clean rounded edges, completely backless and low to the ground', 'wood'],
    ['🪵 Wooden · Traditional Indian low wooden baithak stool', 'a traditional low wooden baithak / peeda stool with rustic dark wood legs and tightly woven natural fiber detailing', 'wood'],
    ['⚙️ Industrial · Vintage leather-cushioned small stool', 'a vintage industrial low salon stool with deep button-tufted espresso leather cushioning and a circular cast-iron foot ring base', 'industrial'],
    ['⚙️ Industrial · Matte-black low studio stool', 'a compact matte-black steel round stool with a firm low-profile cushion, keeping her seated low without any tall backrest', 'industrial'],
    ['⚙️ Industrial · Compact chrome rolling stool', 'a low-profile chrome rolling swivel stool with smooth casters and a minimalist black vinyl seat', 'industrial']
  ]);

  const salonBarberProximity = expandOpts([
    ['🫂 Behind · Directly pressed against her back — chest touching shoulders', 'standing directly behind her back with his chest practically touching her upper shoulders, leaning forward attentively as his arms bracket her frame', 'behind'],
    ['🫂 Behind · Torso grazing her shoulder blades closely', 'leaning in close over her shoulders, his torso lightly grazing her back as his hands work forward', 'behind'],
    ['🫂 Behind · Intimately hovering over crown from behind', 'hovering closely over her crown from behind, chest gently resting against her upper back, completely absorbed in his work', 'behind'],
    ['🫂 Behind · Legs lightly bracketing the seating', 'standing closely behind with his stance lightly bracketing the seat, towering gently over her from behind', 'behind'],
    ['🤝 Contact · Standing millimeters behind with arms wrapping forward', 'positioned millimeters behind her back, body intimately close to hers, reaching both forearms forward around her head', 'contact'],
    ['🤝 Contact · One hand resting firmly on her shoulder', 'standing pressed intimately close behind her with one warm hand resting reassuringly on her shoulder while his other hand works', 'contact'],
    ['🤝 Contact · Gentle hands guiding her head tilt', 'standing right against her back, using both hands to softly guide and tilt her head as his body moves in harmony with hers', 'contact'],
    ['👂 Beside · Bending down close beside her ear', 'leaning his head down close beside her cheek and ear, face inches away as his skilled hands work attentively', 'beside']
  ]);

  const salonBarberStoolProximity = expandOpts([
    ['🫂 Behind · Standing right behind his low stool', 'the adult female model (barber) stands right behind the male client’s low backless stool, forearms framing his crown cleanly as she works with calm focus', 'behind'],
    ['🦵 Crouched · Knee-level squat beside stool', 'the adult female model (barber) crouches smoothly at knee level beside his low backless stool, bringing her eyes flush with his temple fade and ear contour', 'beside'],
    ['👂 Beside · Leaned-in over his shoulder detailing hairline', 'the adult female model (barber) leans closely over the male client’s shoulder beside his low stool, tracing crisp hairline geometry inches from his cheek', 'beside'],
    ['🤝 Contact · Gentle palm bracing his crown at chest height', 'the adult female model (barber) stands upright beside his low stool with one gentle, steadying palm resting on his crown at chest height while her other hand works', 'contact'],
    ['👤 Profile · Side-by-side close profile detailing sideburns', 'the adult female model (barber) stands in crisp side profile right next to his low stool, carefully detailing his sideburns and temple taper with poised control', 'profile'],
    ['🪑 Seated · Perched on opposite low rolling stool facing him', 'the adult female model (barber) sits poised on a low rolling chrome stool directly facing the male client on his backless stool for eye-level front work', 'seated'],
    ['🧍 Counter · Braced against counter beside his stool', 'the adult female model (barber) braces one forearm lightly against the styling counter edge directly beside his low stool while sighting his silhouette in balanced light', 'counter'],
    ['🔍 Inspection · Half-step behind inspecting mirror symmetry', 'the adult female model (barber) steps a half-pace behind his low backless stool, tilting her head slightly to check left-to-right fade symmetry in the mirror', 'inspection']
  ]);

  const salonStoolModelPosture = expandOpts([
    ['🧍 Upright · Upright on backless stool with relaxed composure', 'sitting comfortably upright on the low stool with natural spinal curve, shoulders relaxed, looking forward with quiet poise and calm confidence', 'upright'],
    ['🧍 Upright · Side profile angle with exposed neck', 'turned in side profile on the small stool, long graceful neckline exposed as his shears detail her perimeter', 'upright'],
    ['🧍 Upright · Hands resting lightly on knees', 'hands resting naturally on her knees under the cutting cape, fully immersed in the intimate barbershop moment', 'upright'],
    ['🧍 Upright · Serene chin raised, receptive posture', "chin slightly raised with relaxed jawline, leaning back subtly into the barber's attentive presence", 'upright'],
    ['🧍 Upright · Sideways profile looking into distance as barber combs neckline', 'seated sideways in profile looking out toward the salon entrance, holding natural still posture while the barber stands behind with black comb detailing her neckline', 'upright'],
    ['🧍 Upright · Crossing ankles delicately around chrome stool foot-ring under cape', 'seated calmly upright on the backless stool with ankles hooked gracefully around the polished circular chrome foot-ring as the cape drapes neatly to mid-calf', 'upright'],
    ['🧍 Upright · Holding both hands neatly clasped together inside draped cape lap', 'sitting centered on the low stool with relaxed rounded shoulders and hands laced gently together beneath the smooth dark cape cloth', 'upright'],
    ['🧍 Upright · Turning torso 45° sideways on swivel stool checking asymmetrical jaw corner', 'pivoting her hips softly sideways on the smooth backless seat while angling her chin cleanly toward the mirror to examine newly carved diagonal tips', 'upright'],
    ['📐 Tilted · Head softly tilted as his hands guide her hair', 'head gently tilted to the side under his reassuring touch, hands resting peacefully in her draped lap', 'tilted'],
    ['📐 Tilted · Head tilted softly downward admiring haircut in cape reflection', 'head tilted softly downward with eyes glancing at the fallen hair clippings on the draped cape, in a quiet, contemplative candid moment', 'tilted'],
    ['📐 Tilted · Tilting head cleanly 35° sideways draping hair across one cheek', 'tilting her crown playfully to the side on the open stool, allowing one long front curtain section to spill smoothly across her upper cheek and outer eye edge', 'tilted'],
    ['✨ Candid · Looking up into mirror / camera with candid trust', 'glancing slightly upward toward the lens with a calm, trusting, candid expression as he works inches away', 'candid'],
    ['✨ Candid · Eyes softly closed enjoying the tactile sensation', 'eyes gently closed in relaxed bliss, savoring the tactile feeling of his hands and comb moving through her hair', 'candid'],
    ['✨ Candid · Candid conversation mid-snip', 'smiling softly and conversing candidly with the barber as he leans close over her shoulder', 'candid'],
    ['✨ Candid · Leaning slightly back toward barber chest while smiling softly in mirror', 'resting subtly back on the backless stool against the barber’s attentive chest height as he cradles a side section, sharing a warm candid glance into the vanity mirror', 'candid'],
    ['✨ Candid · Glancing smoothly upward from beneath lowered thick front hair veil', 'angled seated posture on the stool gazing softly upward toward the camera lens from underneath heavy forehead-skimming bangs and cheek tendrils', 'candid'],
    ['✨ Candid · Eyes drifting calmly shut as razor blade hums softly along neckline hairline', 'seated still in serene concentration on the stool with eyelids resting closed as a traditional straight razor clears fine fuzz softly along the back of her neck', 'candid'],
    ['🙇 Bowed & Neck · Head tilted down exposing crown and nape for barber shears', 'head tilted forward with chin resting toward chest, curving the neck to expose the crown, hairline, and nape while the barber combs and snips the baseline from behind', 'bowed'],
    ['🙇 Bowed & Neck · Bent forward with elbows on knees as barber details crown', 'torso bent forward at the waist with elbows resting on knees under the cape, rounding the back and bowing the head forward naturally for precision cutting', 'bowed'],
    ['🙇 Bowed & Neck · Bent slightly down to examine cut hair on floor', 'bending slightly forward and tilting head down to observe the scattered hair clippings accumulated on the salon floor around the stool', 'bowed'],
    ['🙇 Bowed & Neck · Chin dipped gently down exposing entire nape for straight-razor shave', 'tipping her head warmly forward on the low stool until her chin brushes the cape edge, revealing a clean curved nape under warm barbershop light', 'bowed'],
    ['🙈 Turned Away · Turned sideways looking away with hand touching temple', 'turned sideways on the stool looking away from the camera and mirror, raising one hand to her hairline to shield her face from view while the barber details her silhouette', 'concealed'],
    ['🙈 Turned Away · Turned away in profile with hair falling forward hiding face', 'turned sideways facing away into the salon background with hair falling forward and shielding her face completely from the lens', 'concealed'],
    ['🙈 Turned Away · Turned sideways on stool looking away from camera', 'turned sideways on the low stool looking away from the camera and mirror into the shop, head angled away so her face is not visible to the lens, retaining her natural hair while the barber works', 'concealed'],
    ['🙈 Turned Away · Turned sideways on stool with posture angled toward window', 'seated sideways on the backless stool with her torso turned toward the salon window and her head angled away from the camera', 'concealed'],
    ['🙈 Turned Away · Flush sideways profile gazing away while barber works', 'sitting upright in clean lateral profile looking away into the shop, keeping her head turned steadily away as the male barber works', 'concealed'],
    ['🙈 Turned Away · Turned sideways on stool with hands clasped quietly on lap', 'turned sideways on the low backless stool with hands resting calmly under the cutting cape, head angled away into the background', 'concealed'],
    ['🙈 Turned Away · Turned sideways on stool gazing past mirror', 'seated sideways on the low backless stool, shoulders relaxed and head turned away from the mirror gazing toward the shop floor', 'concealed'],
    ['🙈 Turned Away · Turned sideways on stool with chin angled away toward lap', 'seated sideways on the small stool with torso turned away, chin tilted slightly down and away from the lens, hands resting comfortably under the cape', 'concealed'],
    ['🙈 Turned Away · Turned sideways observing neighboring styling station', 'seated sideways on the low stool draped in cape, head angled away toward the neighboring styling station, revealing her clean side jawline and ear contour', 'concealed'],
    ['🙈 Turned Away · Turned sideways on stool resting side of chin on knuckles', 'turned sideways on the low stool with draped cape, resting the side of her chin lightly on bent knuckles while gazing away into the salon interior, face turned away from the camera', 'concealed'],
    ['🧍 Upright · Seated upright holding hands under cape on stool', 'seated upright on the backless stool with hands tucked neatly beneath the cape and shoulders poised squarely', 'upright'],
    ["📐 Tilted · Resting head gently into barber's steadying palm on stool", "leaning her temple softly into the barber's steadying palm on the low stool with relaxed shoulders", 'tilted'],
    ['✨ Candid · Raising fingertips lightly near forehead on stool', 'seated on the low stool raising two fingers lightly near her forehead with relaxed upper-body posture', 'candid'],
    ['🙇 Bowed & Neck · Chin raised softly for neckline access on stool', 'tilting her chin gently upward on the stool, relaxing her neck and jawline for clean perimeter access', 'bowed']
  ]);

  const salonChairPose = expandOpts([
    ['🧍 Seated Upright · Natural relaxed seated posture in hydraulic chair', 'seated calmly upright in the black leather hydraulic barber chair, shoulders relaxed beneath the draped cutting cape and hands resting comfortably in her lap', 'upright'],
    ['🧍 Seated Upright · Chin dipped gently down toward chest exposing nape for razor work', 'seated squarely with her chin dipped softly forward toward her chest, elongating the back of her neck to expose the clean hairline and nape while the barber details the perimeter', 'upright'],
    ['🧍 Seated Upright · One hand peeking under cape collar lightly brushing cut cheek strands', 'resting casually back in the chair as two fingers peek just beneath the snapped cape collar to brush tiny tickling clipped hairs off her cheek', 'upright'],
    ['🧍 Seated Upright · Hands clasping draped cape edges beneath chin', 'lightly holding the folded edges of the cutting cape together from underneath near her sternum while dipping her gaze softly', 'upright'],
    ['🧍 Seated Upright · Forearms resting along chair armrests under cape', 'settling comfortably into the chair with both forearms resting calmly along the armrests beneath the draped cutting cape', 'upright'],
    ['🧍 Seated Upright · Subtle playful shoulder shrug under cape', 'giving a candid, breezy mini-shrug beneath the draped cutting cape', 'upright'],
    ['🔄 Sideways · Head tilted 30° sideways toward shoulder', 'tilting her head smoothly 30 degrees toward one shoulder while holding still beneath the cape for clean perimeter alignment', 'sideways'],
    ['🔄 Sideways · Seated slightly sideways (45° swivel) in chair', 'seated casually at a 45-degree swivel angle in the styling chair with draped cape falling across one shoulder', 'sideways'],
    ['🔄 Sideways · Head turned 60° toward side light', 'angled three-quarters toward the side light with chin poised cleanly', 'sideways'],
    ['🔄 Sideways · Head held level in clean side profile', 'holding her head level in a clean side alignment so the barber can compare symmetrical length from side to side', 'sideways'],
    ['🛋️ Reclined · Leaning slightly back into headrest with chin softly raised', 'leaning back comfortably against the headrest with her chin angled gently upward, extending her throat and jawline calmly', 'reclined'],
    ['🛋️ Reclined · Reclined 45° back in hydraulic chair', 'reclined smoothly at a 45-degree hydraulic chair tilt with ankles crossed on the metal footrest, relaxed and serene', 'reclined'],
    ['👀 Forward · Leaning forward slightly in chair', 'leaning torso forward slightly with elbows resting comfortably under the cape', 'forward'],
    ['👀 Forward · Chin lifted neatly above cape collar', 'resting comfortably with her chin lifted neatly clear of the neck strip and hands tucked peacefully inside the cape folds', 'forward'],
    ['✨ Candid · Hands resting open beneath cape collar', 'seated in the chair looking slightly downward with hands relaxed beneath the draped cape', 'upright'],
    ["📐 Sideways · Head tilted 45° sideways resting into barber's palm", "tilting her head smoothly 45 degrees toward one shoulder and resting into the barber's steadying hand", 'sideways'],
    ['🛋️ Reclined · Chin raised smoothly toward ceiling light', 'leaning back lightly against the headrest with chin raised softly for unobstructed frontal access', 'reclined'],
    ['👀 Forward · Rolling shoulders gently forward', 'rolling her shoulders gently forward in a relaxed posture adjustment', 'forward']
  ]);

  const salonBarberPose = expandOpts([
    ['🔍 Evaluation · Standing beside chair leaning closely over shoulder with razor precision', 'the adult female model acts as the skilled barber standing tightly beside the hydraulic chair with torso hinged slightly forward, elbows braced smoothly near the headrest as she works with razor precision', 'evaluation'],
    ['🔍 Evaluation · Knee slightly bent crouched toward client eye-level checking fade line', 'the adult female model bends gently at the knees beside the chair armrest to bring her eyes flush with the male client’s temple fade and sideburn geometry', 'evaluation'],
    ['🔍 Evaluation · Intimate close stance bracing jaw gently for straight-razor cheek pass', 'the adult female model stands inches from the reclined male client’s chest level, tautening cheek skin gently with two clean fingers while pulling a smooth straight-razor stroke', 'evaluation'],
    ['🫂 Behind · Poised directly behind hydraulic headrest bracing comb & shears', 'the adult female model stands upright right behind the pumped chair headrest, forearms framing the male client’s crown as she guides sections with calm authority', 'behind'],
    ['🫂 Behind · Relaxed post-service stance draping fresh towel & neck brush around chair', 'the adult female model stands calmly behind the chair unfastening the cape clip and brushing stray neck clippings away with poised, welcoming body language', 'behind'],
    ['👤 Profile · Side-profile artisan stance anchoring client’s forehead gently with thumb', 'the adult female model stands in sleek three-quarter profile beside the chair, resting her free hand lightly along the male client’s forehead or temple to steady his tilt', 'profile'],
    ['👤 Profile · Resting one forearm lightly across chair back leaning in for beard detail', 'the adult female model braces one forearm across the chrome backrest rim while leaning closely in toward her reclined male client to detail beard and cheek lines', 'profile'],
    ['👤 Profile · Walking gracefully around chair perimeter inspecting symmetry', 'the adult female model steps smoothly around the front corner of the hydraulic chair, tilting her head slightly to appraise left-to-right balance with tools held cleanly in hand', 'profile'],
    ["🔍 Evaluation · Bracing male client's chin gently upward while detailing mustache & beard edge", 'the adult female model stands closely beside the reclined male client, resting two fingers lightly beneath his chin to tilt his jawline upward while detailing his beard and mustache line', 'evaluation'],
    ['🫂 Behind · Standing directly behind chair combing wet crown into crisp side part', "the adult female model stands tall behind the hydraulic chair, anchoring the male client's brow with one hand while drawing a steel tail comb cleanly through his wet crown", 'behind'],
    ['👤 Profile · Leaning closely over reclined headrest for straight-razor throat & neckline pass', "the adult female model hinges smoothly over the reclined chair headrest, stretching the male client's neck skin taut with one hand while pulling a clean straight-razor stroke", 'profile'],
    ['🔍 Evaluation · Crouched eye-level beside temple detailing crisp burst-fade crescent', "the adult female model bends smoothly to temple height beside the chair armrest, holding the male client's ear tip forward while carving a tight semicircular burst fade", 'evaluation'],
    ["🫂 Behind · Cradling male client's head gently at porcelain wash basin during scalp scrub", "the adult female model stands at the head of the reclined wash basin, cradling the male client's wet crown gently in her palms while massaging foaming shampoo into his scalp", 'behind'],
    ["👤 Profile · Resting one hand warmly on male client's shoulder while sighting mirror fade symmetry", "the adult female model rests one reassuring hand on the male client's draped shoulder, tilting her head beside his reflection in the mirror to check left-right fade balance", 'profile'],
    ["🔍 Evaluation · Standing at 3/4 front checking male client's beard & hairline symmetry", "the adult female model stands at a 3/4 front angle beside the chair, sighting across the male client's brow and jawline to check beard and hairline symmetry", 'evaluation'],
    ["🫂 Behind · Leaning over headrest bracing male client's head gently against her forearm", "the adult female model leans closely over the chair headrest, bracing the male client's head gently and steadily against her forearm as she works", 'behind'],
    ['👂 Beside · Crouched beside armrest at ear level for crisp temple taper', "the adult female model crouches smoothly beside the hydraulic armrest at ear level, focusing intently on the male client's temple taper", 'beside'],
    ['👤 Profile · Leaning casually against station counter mid-consultation with comb in hand', 'the adult female model leans lightly against the styling counter in relaxed profile with a bright ivory-white flat-top barber comb in hand during a friendly consultation', 'profile'],
    ['🫂 Behind · Standing directly behind chair sighting crown parting downward', "the adult female model stands upright directly behind the chair, looking straight down at the male client's crown parting to check balance", 'behind'],
    ['🤝 Contact · Resting one hand steadily on male client\'s shoulder while reaching forward with shears', "the adult female model rests one steady hand on the male client's draped shoulder while reaching forward beside his cheek with shears", 'contact'],
    ['👤 Profile · Stepping to side profile to sight jawline blend', "the adult female model steps cleanly into side profile beside the chair, tilting her head slightly to sight the male client's jawline blend", 'profile'],
    ['👂 Beside · Kneeling beside footrest for low nape edge-up', "the adult female model kneels lightly beside the chair footrest at nape height to cleanly detail the male client's lower hairline", 'beside']
  ]);

  const salonStandingClientPoses = expandOpts([
    ['🧍 Upright · Standing upright facing mirror', 'standing upright on the rubber anti-fatigue barber mat facing the illuminated station mirror, shoulders level and hands relaxed at her sides with zero chair or stool in frame', 'upright'],
    ['🔄 Turn · Slight 3/4 turn over shoulder', 'standing upright with torso angled slightly away and head turned 3/4 back over one shoulder to showcase the layered haircut silhouette against the station', 'turn'],
    ['🙏 Relaxed · Relaxed hands clasped in front', 'standing comfortably upright on the floor beside the station with hands loosely clasped in front of her waist and calm, poised shoulders', 'relaxed'],
    ['🧱 Counter · Leaning lightly against station counter edge', 'standing beside the vanity counter leaning one hip gently against the counter edge, relaxed upright posture as the barber works at eye level', 'counter'],
    ['🙇 Nape · Head gently tilted down for nape trim', 'standing upright with feet planted steadily on the mat and head tilted gently forward toward her chest, exposing a clean curved nape for perimeter trimming', 'nape'],
    ['🪟 Silhouette · Window-light silhouette profile', 'standing in clean side profile beside the salon window as natural daylight traces her jaw, neck, and fresh standing haircut silhouette', 'profile'],
    ['💈 Pole · Bare-floor standing beside vintage pole', 'standing squarely upright on the bare tiled shop floor beside the vintage rotating barber pole with unforced candid confidence', 'upright'],
    ['😊 Candid · Casual laughing mirror check', 'standing upright in front of the mirror with a spontaneous, candid laugh while gently touching the ends of her cut', 'candid'],
    ['✨ Fringe · Chin tilted up for front-fringe framing', 'standing still and upright with her chin lifted softly upward, giving the barber clean frontal access to frame her bangs and cheekbones', 'upright'],
    ['⚖️ Weight-Shift · Relaxed weight-shift hip pop beside trolley', 'standing casually beside the rolling tool trolley with weight shifted gently onto one hip and relaxed natural stance', 'relaxed']
  ]);

  const salonStandingBarberPoses = expandOpts([
    ['✂️ Face-to-Face · Face-to-face eye-level scissor trim', 'the adult female model (barber) stands face-to-face at natural eye level with the standing male client, feet shoulder-width apart on the rubber mat while precision-trimming his front fringe', 'front'],
    ['🫂 Behind · Standing close behind male client checking nape/fade', 'the adult female model (barber) stands closely behind the standing male client on the open floor, guiding his head angle lightly to inspect his nape taper and fade transition', 'behind'],
    ['📐 3/4 Angle · Angled 3/4 beside standing client running clippers', 'the adult female model (barber) stands angled 3/4 beside the standing male client with steady posture, guiding cordless clippers smoothly up his temple with zero chair or stool', 'side'],
    ['🪒 Line-Up · Leaning gently near counter edge detailing beard/razor line-up', 'the adult female model (barber) stands braced lightly near the counter edge beside the standing male client, leaning in to execute a crisp beard and razor line-up at eye level', 'side'],
    ['✨ Inspection · Stepping back half-pace admiring standing silhouette in mirror', 'the adult female model (barber) steps back a half-pace behind the standing male client, eyes appraising his overall standing silhouette and symmetry in the mirror', 'behind'],
    ['💧 Window · Standing under window light misting crown', 'the adult female model (barber) stands beside the standing male client under natural window light, holding a brushed-metal spray bottle to mist his crown evenly', 'side'],
    ['🦵 Crouch · Low-crouch knee-bend checking perimeter symmetry', 'the adult female model (barber) drops into a graceful low knee-bend beside the standing male client, sighting horizontally across his nape and sideburns for crisp perimeter symmetry', 'side'],
    ['👥 Side-by-Side · Relaxed side-by-side shoulder-level comb-out', 'the adult female model (barber) stands relaxed side-by-side at shoulder level with the standing male client, combing through his damp hair toward the mirror', 'side'],
    ['🤝 Anchor · Gentle shoulder-anchor framing temple taper', 'the adult female model (barber) stands upright beside the standing male client, resting one steady hand lightly on his shoulder while detailing his temple taper with precision', 'side'],
    ['😊 Finish · Casual counter-side brush-off & shared smile', 'the adult female model (barber) stands casually beside the counter sweeping loose clippings off the standing male client’s shoulders as they share a relaxed smile', 'finish']
  ]);

  const salonClientExpressions = expandOpts([
    ['😊 Smile · Quiet satisfaction in mirror', 'watching her hair transformation in the mirror with quiet satisfaction, relaxed eyes, and a subtle self-assured smile', 'smile'],
    ['😊 Smile · Warm soft closed-lip smirk & bright natural eyes (candid barbershop charm)', 'a warm, genuine soft-closed-lip smirk with subtle dimples and bright, candid dark eyes looking comfortably forward', 'smile'],
    ['😊 Smile · Anticipatory joyful smile', 'an anticipatory, joyful half-smile watching the haircut progress', 'smile'],
    ['😊 Smile · Surprised joyful delight', 'a spontaneous, delighted expression and bright joyful smile', 'smile'],
    ['😊 Smile · Amused candid mid-conversation laughter', 'natural candid laughter with crinkled eyes while chatting effortlessly with the barber', 'smile'],
    ['😊 Smile · Subtle playful smirk', 'a playful, mischievous smirk with relaxed bright eyes', 'smile'],
    ['😊 Smile · Warm approachable glow', 'a warm, approachable expression with bright eyes and a soft relaxed smile', 'smile'],
    ['😊 Smile · Radiant post-styling euphoria', 'radiant euphoria and beaming happiness with glowing eyes', 'smile'],
    ['😊 Smile · Gentle appreciative smile', 'an appreciative, warm smile with relaxed facial poise', 'smile'],
    ['😊 Smile · Delighted eye crinkle', 'a delicate eye crinkle and bright candid laugh', 'smile'],
    ['😌 Serene · Relaxed contemplative poise', 'a calm, contemplative expression with soft eyes and relaxed facial muscles', 'serene'],
    ['😌 Serene · Serene trusting calm', 'a completely serene and trusting expression with relaxed composure', 'serene'],
    ['😌 Serene · Sleepy sun-warmed serenity', 'languid heavy-lidded relaxation with peaceful facial calm', 'serene'],
    ['😌 Serene · Relaxed dreamy gaze', 'a relaxed, slightly dreamy gaze with soft unforced expression', 'serene'],
    ['🧐 Focused · Focused appraisal', 'an attentive, appreciative gaze carefully appraising the haircut progress', 'focused'],
    ['🧐 Focused · Cool unbothered editorial aloofness', 'a cool, unbothered high-fashion editorial expression with relaxed lips and calm, piercing gaze', 'focused'],
    ['🧐 Focused · Subtle relief and renewed confidence', 'a subtle exhale of relief and renewed feminine confidence in her expression', 'focused'],
    ['🧐 Focused · Intrigued curious glance', "an intrigued, curious sidelong glance watching the barber's work", 'focused'],
    ['🧐 Focused · Thoughtful attentive expression', 'a thoughtful, engaged expression during consultation', 'focused'],
    ['🧐 Focused · Playful lip-bite concentration', 'an understated playful lip-bite concentration with attentive eyes', 'focused'],
    ['🧐 Focused · Poised assured gaze', 'a poised, self-assured expression with calm steady eyes', 'focused'],
    ['✨ Candid · Direct confident eye contact', 'holding direct, confident eye contact with poised allure', 'candid'],
    ['✨ Candid · Soft awe and wonder', 'an expression of soft awe and wonder with bright eyes', 'candid'],
    ['✨ Candid · Coy downward-eyelid blush', 'softly lowered eyelids and a coy quiet blush', 'candid'],
    ['😴 Eyes Closed · Closed-eyes serene bliss', 'eyes gently closed in serene bliss, completely relaxed', 'closed_eyes'],
    ['😊 Smile · Biting lower lip in thrilled anticipation', 'playfully biting her lower lip with bright excited eyes in thrilled anticipation', 'smile'],
    ['😊 Smile · Amused lighthearted laugh', 'a spontaneous amused laugh with sparkling eyes', 'smile'],
    ['😊 Smile · Playful lighthearted wink', 'a cheeky, lighthearted wink with an amused smile', 'smile'],
    ['😌 Serene · Calm composed neutral gaze with relaxed closed lips', 'a calm, composed editorial expression with relaxed closed lips and steady unforced poise', 'serene'],
    ['😌 Serene · Peaceful closed-eye calm', 'eyelids resting peacefully shut in warm relaxation', 'closed_eyes'],
    ['🧐 Focused · Shy sidelong glance', 'a subtle, candid sidelong glance with shy curiosity', 'focused'],
    ['🧐 Focused · Breathless awe and delight', 'wide-eyed, breathless delight seeing the transformation', 'candid'],
    ['✨ Candid · Relieved happy exhale', 'a genuine relieved exhale and radiant candid expression', 'candid'],
    ['✨ Candid · Soft misty-eyed emotional pride', 'a touching, genuine moment of quiet emotional pride', 'candid']
  ]);

  const salonCape = expandOpts([
    ['🖤 Classic · White waterproof salon cape with hair fragments', 'a clean white waterproof salon cape draped over the client, contrasting sharply with fallen hair clippings on the shoulders', 'classic'],
    ['🖤 Classic · Fresh clean towel & cape (consultation start)', 'a clean freshly draped black salon cape with a white cotton salon towel tucked snugly around the neck, completely clean with zero hair clippings yet', 'classic'],
    ['🖤 Classic · Matte charcoal-gray salon cape with snap collar', 'a sleek charcoal-gray polyester cape with an adjustable silicone waterproof neck seal and light cut hair clippings', 'classic'],
    ['🖤 Classic · Forest green salon cape with white collar strip', 'a deep emerald-forest green waterproof cutting cape fastened over a fresh white neck tissue strip with fine fallen hair ends', 'classic'],
    ['🖤 Classic · Double-towel neck wrap with classic black cape', 'thick dual white salon towels layered around the neck for maximum comfort under a snug black nylon cutting cape with scattered hair dust', 'classic'],
    ['🖤 Classic · Royal blue waterproof cape with snap fasteners', 'a rich royal blue waterproof barber cape snapped securely at the neck with fallen cut hair fragments visible against the vibrant fabric', 'classic'],
    ['💈 Striped · Vintage blue and white pinstriped barber cape', "a classic vintage barber cape with blue and white vertical pinstripes, draped broadly over the client's chest and lap with fresh cut hair dusting", 'striped'],
    ['💈 Striped · Traditional red and white striped barber cape', 'a vibrant red and white vertical candy-striped barber cape draped over chest and lap, giving an iconic retro barbershop look with scattered hair clippings', 'striped'],
    ['💈 Striped · Black cape with sporty red contrast racing stripes', 'a contemporary sporty black salon cape featuring twin red accent stripes down the arms, dusted with fresh cut hair fragments', 'striped'],
    ['💈 Striped · Vintage barber-pole striped piqué cape with brass snaps', 'an authentic vintage barber cape with bold red, white, and navy diagonal barber-pole striping, heavy brass snap fasteners, and a light dusting of cut hair clippings across the lap', 'striped'],
    ['💈 Striped · Tailored chalkstripe charcoal flannel barber drape', 'a bespoke charcoal-grey wool flannel drape with subtle white chalkstripes and an adjustable snap collar, exuding old-world sartorial barbershop elegance with freshly fallen hair fragments', 'striped'],
    ['💈 Striped · Retro micro-gingham check cape with red contrast binding', 'a nostalgic black-and-white micro-gingham check cutting cape with bright cherry-red bias tape binding around the perimeter and collar, dusted with fine hair dust', 'striped'],
    ['✨ Luxury · Classic black nylon cutting cape with cut hair clippings', 'a silky black nylon salon cutting cape snapped snugly around the neck over a white sanitary paper collar strip, with scattered cut hair fragments resting visibly across the draped shoulders', 'luxury'],
    ['✨ Luxury · Crimson burgundy barber cape with gold snaps', 'a rich deep burgundy-red barber cape with polished brass snap buttons along the neck collar, draped over the shoulders with fine cut hair fragments', 'luxury'],
    ['✨ Luxury · Gold-trimmed luxury black satin cutting cape', 'an upscale luxury black satin salon cape with gold piping along the edges, draped gracefully with fine micro-hair clippings resting on the shoulders', 'luxury'],
    ['✨ Luxury · Satin kimono wrap cutting gown with sash tie', 'an elegant black silk-satin kimono-style cutting robe tied snugly at the waist with an obi sash, draped smoothly over the chair arms with scattered fine hair wisps', 'luxury'],
    ['✨ Luxury · Deep saffron & crimson raw Matka silk heritage drape', 'a rich Indian heritage cutting drape woven from raw textured Matka silk in deep saffron and crimson red with gold border trim, fastened cleanly at the collar with scattered hair snippets', 'luxury'],
    ['✨ Luxury · Crisp white piqué cotton barber cape with embroidered crest', 'a crisp white honeycomb piqué cotton barber drape with a vintage embroidered barbershop crest over the chest, contrasting sharply with freshly snipped dark hair wisps', 'luxury'],
    ['📱 Specialty · Silver metallic styling cape with hair clippings', 'a modern reflective silver salon cape draped over shoulders with scattered cut hair strands', 'specialty'],
    ['📱 Specialty · Translucent viewing-window black salon cape', 'an innovative black nylon cape featuring a clear transparent vinyl viewing window across the lap, allowing client hands to rest comfortably under the cape while cut hair scatters on the shoulders', 'specialty'],
    ['📱 Specialty · Heavyweight black vinyl chemical & cutting cape', 'a thick glossy black vinyl waterproof salon cape draped heavily over the styling chair arms, with water droplets and cut hair clippings clinging to the surface', 'specialty'],
    ['📱 Specialty · Retro barber tool motif printed black cape', 'a retro black cape printed with subtle white vintage shears, combs, and barber pole graphics, dusted with realistic hair clippings', 'specialty'],
    ['📱 Specialty · Sunny yellow retro vinyl barber cape', 'a cheerful vintage yellow salon cape with black edge binding, draped over the styling chair with cut hair dust scattered on the lap', 'specialty'],
    ['📱 Specialty · Soft lavender waterproof cape with sanitary neck strip', 'a calming pastel lavender cutting cape with a clean white crêpe collar, accented by a scattering of cut hair ends across the chest', 'specialty'],
    ['📱 Specialty · Clear-window phone-peek black nylon cape', 'an innovative black salon cape featuring a clear vinyl transparent window across the lap allowing the client to view her phone beneath the drape while clipped hair strands scatter across the nylon chest', 'specialty'],
    ['📱 Specialty · Snap-collar heavy black vinyl industrial cape with water beading', 'a heavyweight glossy black vinyl waterproof salon cape snapped tightly at the throat over a paper neck strip, with fine water droplets and thick fallen dark hair ribbons beading across the slick vinyl surface', 'specialty'],
    ['📱 Specialty · Translucent frosted polyurethane modern salon cape', "an ultra-modern translucent frosted-poly cutting cape that softly diffuses the client's chosen under-cape outfit beneath while displaying crisp dark cut hair clippings clearly across the shoulders", 'specialty'],
    ['📱 Specialty · Rubberized neoprene shampoo backwash cape with contoured neck seal', 'a waterproof matte-black rubberized neoprene cape with a flexible magnetic neck seal designed for basin wash and wet razor passes, shedding water and hair effortlessly', 'specialty'],
    ['👚 Reveal · Partially draped black cape revealing chosen outfit at neckline', "a partially draped black salon cape loosely fastened at the throat, allowing the client's chosen under-cape outfit neckline to peek out naturally beneath with cut hair fragments", 'reveal'],
    ['👚 Reveal · Sheer lightweight navy salon drape revealing chosen outfit', "a lightweight breathable dark navy sheer cutting drape loosely fastened at the neck, revealing the client's chosen under-cape outfit silhouette beneath", 'reveal'],
    ['👚 Reveal · Earthy terracotta cotton-blend drape parted at collar', "a warm terracotta rust-colored cotton salon drape loosely fastened, parting slightly at the neckline to reveal the client's chosen under-cape outfit", 'reveal'],
    ['👚 Reveal · Loosened cape neckline revealing collarbone & chosen top', "the black nylon cape partially unsnapped at the throat, loosely falling open to reveal the client's collarbone and chosen under-cape outfit neckline", 'reveal'],
    ['👚 Reveal · Unsnapped black cutting cape draped loosely over shoulders', "the black nylon cutting cape partially unsnapped at the neck and draped loosely over the shoulders, revealing the client's chosen under-cape outfit dusted with fallen hair ends", 'reveal'],
    ['👚 Reveal · Cape partially unfastened showing chosen outfit underneath', "the cutting cape partially unfastened down the front, revealing the client's chosen under-cape outfit underneath", 'reveal'],
    ['👚 Reveal · Silky black salon cape resting loosely off-collar', "a silky black cutting cape resting loosely over the client's shoulders and lap, leaving the upper portion of her chosen under-cape outfit visible", 'reveal'],
    ['👚 Reveal · Dusty rose cutting cape slightly parted down the front', "a dusty rose-tinted cutting cape slightly parted down the front, revealing the client's chosen under-cape outfit underneath", 'reveal'],
    ['👚 Reveal · Unsnapped cape collar pushed back over shoulders', "the barber cape completely unsnapped at the collar and pushed back over the shoulders, showing the model's collarbone and chosen under-cape outfit", 'reveal'],
    ['👚 Reveal · Classic striped barber cape draped across lap only', "a retro pinstriped barber cape draped across the lap and lower torso, leaving the upper portion of the client's chosen under-cape outfit visible", 'reveal'],
    ['👚 Reveal · Silky black salon cape parted slightly over torso', "a silky black cape parted slightly down the torso, revealing the client's chosen under-cape outfit beneath", 'reveal'],
    ['👚 Reveal · Cape falling back naturally over shoulders', "the cutting cape falling naturally back over the client's shoulders, revealing her chosen under-cape outfit underneath", 'reveal'],
    ['👚 Reveal · Crisp white salon cape loosely draped over chosen outfit', "a crisp white salon cape loosely draped around the neck, partially revealing the client's chosen under-cape outfit beneath with light hair clippings", 'reveal'],
    ['👚 Reveal · Sheer lightweight navy drape loosely fastened over chosen outfit', "a sheer lightweight dark navy salon drape loosely fastened at the collar, allowing the client's chosen under-cape outfit to show through beneath", 'reveal'],
    ['👚 No Cape · Casual outfit fully visible in salon chair (no cape draped)', 'no barber cape draped over the client at all; she sits naturally in the black leather hydraulic salon chair wearing her chosen casual outfit (tank top, crop vest, and denim shorts) completely visible', 'reveal'],
    ['🧍 Standing · Standing full-length floor-grazing drape', 'a full-length floor-grazing black nylon standing salon cape fastened neatly at the collar over a white neck strip, hanging straight down smoothly past the waist and knees while standing', 'standing'],
    ['🧍 Standing · Casual no-cape raw tee/apron trim', 'no barber cape draped at all; casual no-cape standing trim with the client’s chosen outfit completely visible on the open salon floor', 'standing'],
    ['🧍 Standing · Crisp white shoulder towel drape', 'a crisp white cotton barber towel draped neatly across the shoulders and fastened lightly at the collarbone while standing, leaving the rest of the outfit visible', 'standing'],
    ['🧍 Standing · Unsnapped open-collar standing cape', 'an unsnapped open-collar lightweight salon cape draped loosely from the shoulders while standing, hanging straight down along the sides and revealing the neckline beneath', 'standing'],
    ['🧍 Standing · Lightweight barber smock & neck strip only', 'a minimal white sanitary crêpe neck strip paired with a lightweight cropped barber smock while standing, with zero heavy floor-length cape', 'standing'],
    ['🧍 Standing · Half-length standing stylist apron on client', 'a tailored half-length dark canvas standing styling apron looped cleanly at the collar over the client’s outfit, protecting the chest while leaving the lower silhouette clear', 'standing']
  ]);

  const salonStationProps = expandOpts([
    ['🪒 Shaving Gear · Vintage razor strop, alum block & stainless tray', 'a stainless steel instrument tray holding straight razor, white block of alum, round shaving bowl with lather brush, and antiseptic lotion', 'razor_shave'],
    ['🪒 Shaving Gear · Barbershop tonics, lather dispenser & foil shavers', 'an authentic barbershop station counter with amber glass hair tonic bottles, an electric warm lather machine dispenser, cordless gold foil shavers on charging docks, and a jar of blue Barbicide', 'razor_shave'],
    ['🪒 Shaving Gear · Chrome aftershave atomizer, talc shaker & leather strop', 'a traditional barber tray featuring a vintage chrome squeeze-bulb aftershave atomizer, perforated metal talcum powder shaker, alum stone, and hanging leather strop', 'razor_shave'],
    ['🪒 Shaving Gear · Hot lather machine & badger shaving brush on marble counter', 'a professional hot lather machine dispensing steaming foam beside an authentic badger-bristle shaving brush and chrome safety razors on a dark marble counter', 'razor_shave'],
    ['✂️ Tools & Trolleys · Styling trolley with shears, clips & hairdryer', 'a rolling black salon trolley beside the chair equipped with sectioning alligator clips, texturizing shears, round brushes, and a professional hairdryer', 'tools'],
    ['✂️ Tools & Trolleys · Multiple scissor shears on magnetic strip with oil bottle', 'a wall-mounted magnetic tool strip holding 4 different precision shears (blunt cutting, thinning, swivel shear) and a small clipper oil dropper bottle', 'tools'],
    ['✂️ Tools & Trolleys · Barber clipper caddy with color-coded guard combs', 'a countertop charging station with cordless magnetic clippers and a neat rack of colorful guard combs (1/8 inch to 1 inch)', 'tools'],
    ['✂️ Tools & Trolleys · Ceramic round blowout brushes and styling mousse', 'a wooden shelf holding ceramic thermal round brushes in varied diameters, professional nozzle hairdryer, and styling mousse foam', 'tools'],
    ['✂️ Tools & Trolleys · Rubber station work mat with cordless clippers and fade brush', 'a heat-resistant black rubber barber station mat holding cordless gold-accented clippers, a boar bristle fade brush, and precision clipper oil', 'tools'],
    ['✂️ Tools & Trolleys · Professional ionic hairdryer resting in spiral holster', 'a matte-black professional salon hairdryer with narrow styling concentrator nozzle resting securely in a coiled metal side holster on the trolley', 'tools'],
    ['✂️ Tools & Trolleys · Clear acrylic station organizer with tail combs and alligator clips', 'a neat clear acrylic organizer holding assorted carbon cutting combs, sectioning alligator clips, and wide-tooth detangling combs', 'tools'],
    ['✂️ Tools & Trolleys · Clipper charging dock with magnetic guards & blade coolant', 'a sleek tabletop charging rack holding magnetic cordless clippers, zero-gap trimmers, aerosol blade-coolant spray can, and organized numbered guard trays (#0 to #4)', 'tools'],
    ['🧴 Tonics & Jars · Authentic barber counter with talc, Dettol & comb jar', 'a glass barber counter lined with a blue Barbicide jar holding combs, a vintage talcum powder shaker, bottle of Dettol, aluminum water spray bottle, and folded towels', 'tonics'],
    ['🧴 Tonics & Jars · Disinfectant spray bottle, neck tissue roll & hair grips', 'a clear disinfectant spray bottle, wall-mounted dispenser roll of white crêpe neck paper, and a jar of black bobby pins and hair grips', 'tonics'],
    ['🧴 Tonics & Jars · Vintage glass hair tonic bottles with labeled apothecary tops', 'a wooden shelf lined with vintage glass hair tonic and cologne bottles featuring retro Indian labels and chrome spouts', 'tonics'],
    ['✨ Mirrors & Fixtures · Scattered hair clippings on vinyl floor around chair', 'the base of the hydraulic barber chair surrounded by scattered fallen hair clippings on the salon vinyl floor', 'mirrors'],
    ['✨ Mirrors & Fixtures · Minimalist counter with premium hair serum & mirror lights', 'a clean modern salon station with luxury amber glass serum dropper bottles, carbon tail combs, and bright mirror vanity bulbs', 'mirrors'],
    ['✨ Mirrors & Fixtures · Traditional Indian brass attar perfume bottle & rosewater spritzer', 'a traditional Indian salon touch: vintage brass rosewater spray dispenser, herbal hair oil bottle, and fresh marigold garland on the mirror frame', 'mirrors'],
    ['✨ Mirrors & Fixtures · Vintage chrome hydraulic pump lever & footrest', 'the heavy chrome-plated hydraulic foot pedal, base ring, and textured metal footrest of an authentic vintage styling chair', 'mirrors'],
    ['☕ Salon Comfort · Water spray bottle with fine mist droplets', 'a brushed-metal water spray bottle resting on the shelf, with fine water droplets misting the air', 'lifestyle'],
    ['☕ Salon Comfort · Hot towel warmer cabi with steaming rolled towels', 'a compact stainless steel towel warmer on the counter with a stack of warm, steaming white rolled towels ready for client comfort', 'lifestyle'],
    ['☕ Salon Comfort · Salon hair color bowls, tint brushes & foil sheets', 'a salon side table holding mixing bowls with cream tint, wide application brushes, and neatly torn silver foil sheets', 'lifestyle']
  ]);

  const salonCamera = expandOpts([
    ['✨ Mirror POV · Direct Large Wall Glass Reflection', "photographed directly into the large salon wall mirror, capturing the client's front reflection and the styling station reflected with optical depth", 'mirror'],
    ['✨ Mirror POV · Dual Opposing Mirrors (Infinite Depth)', 'a captivating double-mirror perspective with front and rear mirrors creating infinite recursive reflections and deep optical salon geometry', 'mirror'],
    ['✨ Mirror POV · Over Barber Shoulder with Facial Focus', "an intimate over-the-shoulder perspective looking past the stylist's shoulder toward the client in the mirror", 'mirror'],
    ['✨ Mirror POV · Symmetrical Hollywood Vanity Frame', 'a centered symmetrical portrait looking square into the illuminated vanity mirror, framing the client evenly in the glass', 'mirror'],
    ['✨ Mirror POV · Handheld Rear Brass Mirror Check', "a candid medium shot capturing a handheld mirror angled to show the client's rear neckline from a 45-degree angle", 'mirror'],
    ['✨ Mirror POV · Split-Diopter Dual Focus (Foreground + Reflection)', "a split-diopter optical shot keeping both the foreground styling action and the client's reflection in the background mirror tack-sharp", 'mirror'],
    ['✨ Mirror POV · Blurred Barber Shoulder Framing Model', "portrait focused sharply on the client's face and front haircut in the mirror, with a blurred stylist shoulder in the foreground framing the composition", 'mirror'],
    ['✨ Mirror POV · 45° Angle Capturing Side Profile in Glass', "a dynamic 45-degree angled perspective capturing the client's profile both directly and reflected in the illuminated salon mirror", 'mirror'],
    ['🔍 Macro · Close-Up Hair Detail at Eye Level (100mm)', "a tight 100mm beauty close-up camera focused at eye level on the client's face and active haircut detail in crisp focus", 'macro'],
    ['🔍 Macro · Nape Hairline Close-Up (Macro Detail)', 'an ultra-sharp macro camera shot focused tightly on the nape hairline and lower hair perimeter', 'macro'],
    ['🔍 Macro · Crown & Root Texture Close-Up', 'a tight macro camera shot focused closely on the hair roots and crown texture in crisp detail', 'macro'],
    ['🔍 Macro · Finger Tension & Hair Section Close-Up', 'a macro close-up camera shot focused tightly on the active hair sectioning and styling detail in crisp focus', 'macro'],
    ['🔍 Macro · Upper Cape & Collarbone Macro Detail', 'an ultra-close tactile macro camera shot capturing the upper folds of the cutting cape and fine hair details', 'macro'],
    ['🔍 Macro · Crown Parting Sensory Close-Up', 'a close-up macro camera shot angled directly onto the crown parting and hair texture', 'macro'],
    ['🔍 Macro · Temple Hairline & Side Contour Macro', 'a tight macro camera perspective focused cleanly on the temple hairline and side contour', 'macro'],
    ['🔍 Macro · Backlit Collarbone & Neckline Macro', 'a tight backlit macro camera shot focused at collarbone and shoulder height along the cape neckline', 'macro'],
    ['👤 Portrait · 85mm f/1.4 Candid Styling Chair (Chest-Up)', "an 85mm f/1.4 prime portrait isolating the client's eyes and freshly cut hair with soft shallow background depth", 'portrait'],
    ['👤 Portrait · 35mm Natural Documentary Salon Snapshot', 'a candid 35mm photojournalistic camera perspective capturing natural unposed salon realism', 'portrait'],
    ['👤 Portrait · 50mm Intimate Conversational Eye-Line', 'a natural 50mm conversational eye-level portrait camera framing the client from chest-up', 'portrait'],
    ['👤 Portrait · Low Armrest Rake Framing Cape Drapes', "a low camera angle placed near footrest height looking upward, emphasizing the cascading drape of the cutting cape and the model's jawline", 'portrait'],
    ['📷 Front · Simple Straight-On Front Camera (Eye-Level)', 'a simple, straight-on eye-level camera facing the seated client squarely from the front (her shoulders, torso, and face oriented directly toward the lens, NOT sideways or 3/4 profile) with zero tilt', 'front'],
    ['📷 Front · Straight-On Front Mirror View (Centered)', 'a clean straight-on centered camera looking squarely at the client and stylist in the salon mirror at eye level with direct frontal alignment', 'front'],
    ['📷 Front · Simple Straight-On Medium Shot (Cape & Chair)', 'a simple straight-on level medium camera capturing the client squarely from waist-up in the draped cape and styling chair, torso and shoulders facing directly forward toward the lens', 'front'],
    ['📷 Front · Clean Level Front Close-Up (Face & Hairline)', 'a clean straight-on eye-level close-up camera facing the client squarely from the front to capture her face, hairline, and front haircut silhouette directly (NOT side profile)', 'front'],
    ['📷 Front · Frontal Client Straight-On Portrait', 'a straight-on frontal portrait camera framing the seated client squarely at eye level with authentic background depth', 'front'],
    ['👤 Side · Left Side 90° Clean Profile (Eye-Level)', "a clean 90-degree straight-on left-side profile camera positioned directly to the client's left at eye level, capturing her left lateral silhouette, ear contour, and left-side haircut outline squarely from the left while she carries on naturally facing forward without turning her head or eyes toward the camera", 'side'],
    ['👤 Side · Right Side 90° Clean Profile (Eye-Level)', "a clean 90-degree straight-on right-side profile camera positioned directly to the client's right at eye level, capturing her right lateral silhouette, ear contour, and right-side haircut outline squarely from the right while she carries on naturally facing forward without turning her head or eyes toward the camera", 'side'],
    ['👤 Side · Left 3/4 Side Camera (45° Left Angle)', "a clean eye-level 3/4 side camera positioned 45 degrees to the client's left, framing her left-side silhouette and haircut profile while she carries on naturally with the salon session without turning her head or eyes toward the camera", 'side'],
    ['👤 Side · Right 3/4 Side Camera (45° Right Angle)', "a clean eye-level 3/4 side camera positioned 45 degrees to the client's right, framing her right-side silhouette and haircut profile while she carries on naturally with the salon session without turning her head or eyes toward the camera", 'side'],
    ['👤 Side · Left Side Medium Shot (Waist-Up Profile)', "a level medium camera positioned squarely on the client's left side, capturing her left lateral posture, draped cape, and side haircut silhouette from waist-up while she carries on naturally facing forward without turning to look at the lens", 'side'],
    ['👤 Side · Right Side Medium Shot (Waist-Up Profile)', "a level medium camera positioned squarely on the client's right side, capturing her right lateral posture, draped cape, and side haircut silhouette from waist-up while she carries on naturally facing forward without turning to look at the lens", 'side'],
    ['👤 Side · 3/4 Angle Framing Draped Cape & Silhouette', "an eye-level 3/4 candid side camera framing the client's side silhouette, draped cape, and haircut profile", 'side'],
    ['👤 Side · 90° Clean Side Profile & Neckline Arc', "a clean 90-degree side profile camera angle showcasing the client's lateral silhouette, neck curve, and haircut outline against the salon backdrop", 'side'],
    ['👤 Side · Sideways Turn with Model Looking Away', 'a pure side-angle camera perspective capturing the client turned sideways facing away from the camera, highlighting her lateral haircut silhouette and draped cape', 'side'],
    ['🔙 Back · Straight-On Rear Camera (Back of Head & Nape)', 'a simple straight-on rear camera positioned directly behind the chair at head height, capturing the back of the haircut, nape, and shoulders squarely from directly behind', 'back'],
    ['🔙 Back · Simple Rear Medium Shot (Back Haircut & Cape)', 'a simple straight-on rear medium camera positioned directly behind the chair, capturing the full back of the haircut, shoulders, and draped cape squarely from behind', 'back'],
    ['🔙 Back · Rear Close-Up (Nape & Hairline Trim)', 'a clean straight-on rear close-up camera positioned directly behind the neck, focusing squarely on the back hairline, nape, and freshly trimmed ends', 'back'],
    ['📐 Low Angle · Hydraulic Footrest Rake Looking Up', 'a dramatic low-angle camera perspective looking slightly upward from low seat height', 'angle'],
    ['📐 Low Angle · Floor-Level Tilted Up at Chair & Cape Flow', 'an artistic low floor-level camera angle looking upward from near the salon floor toward the seated client', 'angle'],
    ["📐 High Angle · Overhead Bird's-Eye Chair & Circular Cape", 'an artistic high-angle camera looking down at the client and draped cape from above', 'angle'],
    ['📐 High Angle · 45° Diagonal Down from Styling Station', 'an elevated 45-degree camera vantage looking downward across the styling station toward the seated client', 'angle'],
    ['📐 Dutch Angle · Dynamic 15° Tilt from Tool Trolley', 'a dynamic low-angled Dutch tilt camera perspective framing the foreground edge of the trolley with the client behind', 'angle'],
    ['📐 Low Stool Rake · Backless Stool Model Silhouette Skim', 'a low raking camera angle shooting upward from seat level toward the client', 'angle'],
    ['📐 High Angle · Standing Behind Stool Looking Down at Crown', "a high downward camera perspective looking directly down toward the top of the client's head and shoulders", 'angle'],
    ['📐 Low Oblique · Ground-Level Past Fallen Hair Tufts', 'a ground-level oblique camera angle shooting upward from near the floor toward the seated client', 'angle'],
    ['🎬 Wide · Full Salon Bay 2.39:1 Anamorphic Panorama', 'a wide cinematic 2.39:1 widescreen camera frame capturing the full salon interior and the seated client within the space', 'cinematic'],
    ['🎬 Wide · Front Window Streetscape View into Bright Salon', 'a candid documentary street perspective looking through the open salon doorway from the sidewalk, framing the salon scene within', 'cinematic'],
    ['🎬 Wide · Atmospheric Salon Wide Horizontal Frame', 'a wide horizontal camera frame capturing the full salon interior and the client centered in the foreground', 'cinematic'],
    ['🎬 Wide · Peek-Through Partition Framing', 'an atmospheric peek-through camera composition shot through salon foreground partitions framing the client', 'cinematic'],
    ['🎬 Wide · Mid-Shot with Window Depth in Background', 'a wide medium-shot camera angle framing the client with the salon interior and front window depth in the background', 'cinematic'],
    ['🎬 Wide · Architectural Symmetrical Bay Composition', 'a wide architectural camera composition framing the styling bay symmetrically within the salon interior', 'cinematic'],
    ['🎬 Wide · Ambient Full-Depth Salon Frame', 'an ambient wide camera composition capturing the client within the full depth of the salon interior', 'cinematic'],
    ['🎬 Wide · Sidewalk Documentary Snapshot Through Entryway', 'a street-level camera snapshot shot through open entryway doors, framing the client within the salon', 'cinematic'],
    ['📸 Stylist POV · Directly Behind Crown Over Back of Head', 'an intimate stylist-eye camera viewpoint positioned directly behind the client, looking straight down at the crown toward the mirror', 'pov'],
    ['📸 Stylist POV · Over Stylist Forearm Perspective', "an intimate over-the-forearm camera perspective shot from the stylist's side looking toward the client's hair", 'pov'],
    ['📸 Stylist POV · Leaning Low Beside Nape Level', "a close camera perspective aligned beside the stylist's shoulder looking at the client's nape and jawline", 'pov'],
    ['📸 Stylist POV · Standing Beside Client Mirror Consultation', 'a two-shot camera perspective framing the stylist beside the client as both look toward the mirror', 'pov'],
    ['📸 Stylist POV · Over-Shoulder Medium View', "a candid over-the-shoulder camera viewpoint framing the client from behind the stylist's shoulder", 'pov'],
    ['📸 Stylist POV · Tight Cutting-Height Close-Up', "an ultra-tight close-up camera perspective aligned directly at cutting height looking past the stylist's hands toward the client's hair", 'pov'],
    ['📸 Stylist POV · Trolley-Level Angled Shot', 'an editorial camera perspective angled over the styling trolley toward the client in soft background depth', 'pov'],
    ['📸 Stylist POV · Behind-the-Chair Handheld Mirror Angle', 'a candid camera perspective from behind the client angled toward a handheld mirror showing the back of the haircut', 'pov'],
    ['🚿 Wash Basin · Reclining Top-Down Face & Hair Cascade', "a gentle 45-degree high-angle view looking down at the ceramic shampoo basin, water mist droplets, and the client's relaxed profile during the wash", 'wash'],
    ['🚿 Wash Basin · 45° Profile with Steaming Towel Wrap', 'a peaceful 45-degree side profile framing the reclining client at the wash basin with a warm steaming white towel soothing her forehead', 'wash'],
    ['🚿 Wash Basin · Ladle Water Pour Cascading Over Dark Strands', 'a close-up action perspective of clear warm water ladled from a brass pitcher cascading smoothly over glistening dark hair into the ceramic basin', 'wash'],
    ['🚿 Wash Basin · Low Basin-Edge Angle Looking Past Running Faucet', "a low aesthetic angle positioned beside the porcelain basin edge looking past chrome fixtures toward the model's serene closed-eye face", 'wash'],
    ["📱 Selfie-Arm POV · Client's raised arm reaching toward camera lens", "a candid smartphone selfie-arm POV angle where the client's own raised arm extends toward the camera lens in the foreground while she smiles brightly at the camera", 'pov']
  ]);

  const salonLighting = expandOpts([
    ['☀️ Natural Daylight · Daylight pouring through front shop glass window', 'bright natural street daylight flooding through the front salon window, mixed with ambient indoor practicals', 'daylight'],
    ['☀️ Natural Daylight · Warm angled sunbeam shaft', 'a visible diagonal shaft of warm natural sunlight illuminating the styling station', 'daylight'],
    ['☀️ Natural Daylight · Soft diffuse north-facing window light', 'gentle, flattering natural north-facing window light creating smooth tonal roll-off, soft shadows, and painterly hair sheen', 'daylight'],
    ['💡 Warm Tungsten · Overhead salon fluorescent tubes & mirror practicals', 'authentic salon lighting with cool fluorescent ceiling tubes balanced by warm vanity mirror practical lights, rendering realistic highlights on hair', 'warm'],
    ['💡 Warm Tungsten · Warm vanity mirror bulb glow', 'flattering soft warm light emitted by round LED vanity bulbs framing the mirror, casting gentle fill onto the face', 'warm'],
    ['💡 Warm Tungsten · Soft warm tungsten ceiling bulbs with golden glow', 'warm ambient incandescent salon lighting giving skin tones a flattering, rich golden warmth and cozy atmosphere', 'warm'],
    ['🌓 Moody & Practical · Dramatic ring-light illumination with circular catchlights', "a professional salon ring light positioned in front of the mirror, casting circular catchlights into the client's eyes and crisp edge definition onto the hair", 'moody'],
    ['🌓 Moody & Practical · Moody cinematic chiaroscuro with single mirror spotlight', 'dramatic directional light from a single vanity fixture creating striking contrast, deep shadows, and rich tactile texture', 'moody'],
    ['🌓 Moody & Practical · Neon shop sign glow mixed with ambient practicals', 'retro red and blue neon light spill from front shop sign blending with warm salon mirrors and atmospheric reflections', 'moody'],
    ['🌓 Moody & Practical · Low-key moody ambient lighting with illuminated mirror only', 'atmospheric low-key salon lighting with dimmed shop surroundings and only the central styling mirror vanity glowing brightly', 'moody'],
    ['⚡ Clean White LED · High-key white LED studio panel lighting', 'ultra-clean, even, shadowless white LED salon lighting highlighting strand definition, micro-droplets, and authentic hair gloss', 'cool'],
    ['⚡ Clean White LED · Bright commercial halogen track lighting with hair glints', 'high-intensity overhead halogen track lights casting sharp, sparkling specular glints across glistening damp hair strands', 'cool']
  ]);

  const salonBustle = expandOpts([
    ['🧘 Private · Empty shop — completely quiet, serene & private', 'an empty shop with zero other customers; serene, peaceful atmosphere where the female model is the sole client in the room', 'private'],
    ['🧘 Private · Sparse — 1 other male customer waiting quietly', 'a calm, quiet shop atmosphere with only one other male customer seated quietly in the waiting area', 'private'],
    ['🧘 Private · Quiet last-appointment ambiance', 'a quiet, unhurried atmosphere with shutters half-drawn and calm focus on the final client', 'private'],
    ['👥 Lively · Moderate — 2–3 male customers in background', 'a calm shop atmosphere with two to three male customers in the background waiting area', 'bustle'],
    ['👥 Lively · Bustling — all neighboring chairs occupied by male clients', 'a lively, bustling salon atmosphere with neighboring hydraulic chairs occupied by male clients', 'bustle'],
    ['👥 Lively · Heavily crowded / Packed — waiting area full of male patrons', 'a packed rush-hour shop with a full waiting area of male patrons and energetic neighborhood buzz', 'bustle'],
    ['🧘 Private · After-hours locked-door private session', 'closed quiet evening shop with soft exterior neon glow and exclusive private 1-on-1 attention', 'private']
  ]);

  const salonQuality = expandOpts([
    ['Photorealistic 35mm documentary salon photography', 'raw documentary salon photo, natural film grain, authentic skin texture with visible pores, realistic stray hair physics, zero plastic smoothing, zero artificial AI sheen', 'documentary'],
    ['Cinematic candid portrait with shallow depth of field', 'candid documentary portrait with shallow depth of field softly blurring the background salon stations while keeping the client tack-sharp', 'editorial'],
    ['High-end fashion editorial documentary', 'polished editorial documentary aesthetic with rich contrast, authentic tonal balance, and believable texture', 'editorial'],
    ['Vintage 1990s color film snapshot', 'nostalgic 1990s color film aesthetic with slightly warm color cast, gentle grain, and authentic candid imperfections', 'film'],
    ['Gritty street documentary style with deep contrast', 'gritty street documentary photo style with deep shadows, rich contrast, and unvarnished realism', 'documentary'],
    ['Medium-format portrait clarity', 'exquisite medium-format clarity with lifelike dimensional depth, pin-sharp iris detail, and natural optical falloff', 'editorial'],
    ['Kodak Portra 400 aesthetic with glowing skin tones', 'warm, natural skin tones inspired by Kodak Portra 400 film, soft highlight roll-off, rich hair shadow detail, and fine organic grain', 'film'],
    ['Fujifilm Superia street documentary color palette', 'vivid authentic street photography tones inspired by Fujifilm Superia, punchy greens and cool blues, and lifelike contrast', 'film'],
    ['Monochrome high-contrast fine art salon photo', 'striking black-and-white documentary photography with deep velvety blacks, luminous silvery midtones, and graphic hair silhouettes', 'mono'],
    ['Creamy optical compression with soft background isolation', 'creamy optical background compression rendering salon depth cleanly while keeping the subject crisply defined', 'editorial'],
    ['Cinestill 800T nocturnal halation aesthetic', 'rich analog night tungsten film aesthetic with delicate glowing red halation around salon bulbs', 'film'],
    ['Ilford HP5 raw documentary black-and-white', 'timeless expressive monochrome grain celebrating sculptural hair silhouettes and warm contrast', 'mono']
  ]);

  const salonHairTexture = expandOpts([
    ['🔒 Preserve original reference hair texture', "strictly preserve the client's authentic natural organic hair strand texture, strand thickness, density, and natural behavior from reference", 'natural'],
    ['Natural silky-fine Indian hair texture with healthy gloss', 'authentic thick, silky-fine natural Indian hair texture with delicate strand separation and healthy natural gloss', 'silky'],
    ['Soft straight-to-subtle-wave hair texture', 'smooth straight-to-gently-curved hair fiber with natural movement and realistic flyaways', 'wavy'],
    ['Lived-in organic hair strand texture', 'natural lived-in hair strand texture with realistic density and organic movement', 'natural'],
    ['Smooth weighted hair strand density', 'smooth weighted hair strand texture with natural cohesive drape', 'silky'],
    ['Thick coarse natural Indian hair fiber with density', 'rich voluminous natural coarse Indian hair fiber with authentic dense strands and organic movement', 'dense'],
    ['Fine silky sleek hair texture with glass-like sheen', 'ultra-fine silky smooth hair fiber with mirror-like shine and lightweight fluid drape', 'silky'],
    ['Natural wavy hair fiber texture', 'natural organic wave definition with clean strand separation and supple elasticity', 'wavy'],
    ['Soft natural frizz and delicate baby hair flyaways', 'hyper-realistic authentic hair behavior with soft micro-flyaways at the hairline and temples, completely free of artificial smoothing', 'natural'],
    ['Rich nourished traditional Indian hair luster', 'deep rich natural luster with thick healthy strand weight and supple shine', 'dense'],
    ['Bouncy defined ringlets & springy curl coils', 'hydrated tactile spiral curls holding buoyant natural elastic spring after diffuser styling', 'curly'],
    ['Crisp freshly blow-dried feathered smoothness', 'weightless salon-blown movement with silky inward-curved feathered ends', 'silky']
  ]);

  const salonClipperGuards = expandOpts([
    ['⚡ Smart Auto · Auto (Adapts to chosen haircut)', '', 'auto'],
    ['🪒 Bare Skin Fade · Dual-Foil Electric Shaver (0.0mm glass-smooth bald skin finish on temples & nape)', 'buffed down to glass-smooth bare skin with dual-foil titanium electric shavers along the temples, sideburns, and lower nape', 'skin'],
    ['🪒 Bare Skin Fade · Zero-Gap T-Blade Trimmer (0.1mm micro-edge detailing on hairline & temple points)', 'carved with laser-sharp precision using zero-gap T-blade cordless detail trimmers along temple points, hairline, and sideburns', 'skin'],
    ['🪒 Bare Skin Fade · #0 Bald Skin Fade (Zero foil shaver down to skin)', 'faded with a zero-gap shaver down to clean skin along the nape and lower perimeter', 'skin'],
    ['⚡ Low Guard · #0.5 Shadow Fade (1/16" / 1.5mm micro-stubble)', 'tapered with a #0.5 guard creating a soft shadow fade into skin', 'low'],
    ['⚡ Low Guard · #1 Clean Fade (1/8" / 3mm clipper guard)', 'sculpted cleanly with a #1 magnetic clipper guard providing crisp edge definition', 'low'],
    ['⚡ Low Guard · #1.5 Semi-Open Guard (3/16" / 4.5mm bulk removal & blend)', 'blended seamlessly with a #1.5 clipper guard lever half-open for smooth bulk removal and gradient transition', 'low'],
    ['⚡ Low Guard · #2 Taper Length (1/4" / 6mm clipper guard)', 'shaped with a #2 clipper guard leaving smooth uniform clipper density', 'low'],
    ['📏 High Guard · #3 Medium Length (3/8" / 10mm soft clipper density)', 'tapered with a #3 clipper guard leaving 3/8 inch of soft touchable density along the sides and temples', 'high'],
    ['📏 High Guard · #4 Natural Bulk (1/2" / 13mm comb-guided clipper cut)', 'shaped with a #4 clipper guard leaving a natural 1/2 inch bulk that blends smoothly into crown lengths', 'high'],
    ['📏 High Guard · Scissor-over-comb artisan taper (No electric clippers)', 'blended with fine scissor-over-comb hand technique and carbon comb teeth with zero electric clippers', 'high'],
    ['📏 High Guard · Japanese Feather-Razor Sculpting (Guarded razor slicing, zero electric buzzing)', 'hand-carved with a Japanese guarded feathering razor for airy shattered ends and soft tapered temple drapes with zero electric buzzing', 'high']
  ]);

  const salonLotions = expandOpts([
    ['✂️ Dry Cut · None / Dry Cut Focus (No lotions or treatments applied)', 'no lotions, tonics, or pre-shave balms applied; strictly dry cut and styling focus', 'dry'],
    ['❄️ Cooling Balm · Cooling menthol aftershave balm patted into temples & nape', 'cooling eucalyptus and menthol aftershave balm gently patted and massaged into the freshly faded temples, sideburns, and nape skin, leaving a soothing semi-matte finish', 'cooling'],
    ['❄️ Cooling Balm · Soothing aloe vera & witch hazel lotion patted over freshly clipped skin', 'calming organic aloe vera and alcohol-free witch hazel lotion patted over freshly clipped temples and nape to eliminate redness and hydrate skin', 'cooling'],
    ['❄️ Cooling Balm · Cooling eucalyptus & peppermint lotion on temples & neck', 'cooling eucalyptus and peppermint botanical lotion smoothed gently across the temples and neck skin', 'cooling'],
    ['💈 Barbershop · Pre-shave lubricating gel massaged into temple hairline before razor work', 'clear botanical pre-shave gel smoothed along the temple arches and sideburns to soften stubble and protect skin during precision razor detailing', 'barbershop'],
    ['💈 Barbershop · Warm lather application with badger-hair shaving brush on temples & neckline', 'rich, warm, steaming lather whisked from a classic shaving mug and painted across the temples and neckline with an authentic badger-bristle brush', 'barbershop'],
    ['💈 Barbershop · Astringent splash & barber talc dusting away clippings from temples and collarbone', 'brisk refreshing citrus astringent splash followed by a soft dusting of barbershop talcum powder to sweep micro-clippings cleanly off temples, neck, and collarbones', 'barbershop'],
    ['💈 Barbershop · Fitkari (potash alum) block glide over freshly faded nape & neckline', 'a wet crystal block of natural fitkari (potash alum) glided smoothly across the bare neck and freshly faded nape skin, instantly tightening pores with authentic barber astringent care', 'barbershop'],
    ['💈 Barbershop · Turkish 80° lemon kolonya splash & brisk barber palm slap', 'an invigorating splash of authentic 80-degree citrus lemon kolonya briskly patted and clapped across the freshly groomed temples, neck, and shoulders with classic barber vitality', 'barbershop'],
    ['💈 Barbershop · Spiced bay rum & clove barbershop aftershave splash', 'a splash of classic Caribbean spiced bay rum with notes of clove, cedar, and orange peel smoothed into freshly clipped temple points and sideburns with a refreshing tingling finish', 'barbershop'],
    ['💈 Barbershop · Ceramic scuttle badger-bristle hot lather foaming beard & nape prep', 'steaming hot shaving lather whisked to stiff peaks in a heavy ceramic scuttle and painted generously across the neckline with a silver-tipped badger-hair brush', 'barbershop'],
    ['🌿 Ayurvedic · Herbal hair & scalp oil treatment massaged with warm towel wrap', 'traditional warm ayurvedic herbal oil droplets worked into the scalp, temples, and hair strands, accompanied by a steaming rolled white towel wrap', 'ayurvedic'],
    ['🌿 Ayurvedic · Mustard oil (Sarson tel) scalp & temple application', 'traditional pure warm mustard oil (sarson tel) applied to the scalp and temples, infusing roots with natural thermal warmth and luster', 'ayurvedic'],
    ['🌿 Ayurvedic · Virgin coconut & fresh curry leaf champi oil infusion', 'fragrant warm virgin coconut oil infused with crushed fresh curry leaves, worked gently through scalp partings and smoothed into hair lengths for deep gloss and cuticle nourishment', 'ayurvedic'],
    ['🌿 Ayurvedic · Sandalwood (Chandan) & rosewater cooling paste along forehead hairline', 'cooling golden sandalwood (chandan) paste whipped with pure Kannauj rosewater lightly applied along the forehead margin and temples, leaving a soothing aromatic matte finish', 'ayurvedic'],
    ['🌿 Ayurvedic · Warm Brahmi & Bhringraj herbal hair oil drops', 'warm herbal Brahmi and Bhringraj oil drops applied along the crown parting for rich follicle luster', 'ayurvedic'],
    ['🌿 Ayurvedic · Virgin coconut & ruby hibiscus flower oil infusion', 'aromatic virgin coconut oil infused with crushed hibiscus petals smoothed evenly through hair lengths for a radiant botanical gloss', 'ayurvedic'],
    ['🌿 Ayurvedic · Cooling botanical scalp elixir with camphor notes', 'cooling botanical scalp elixir with notes of camphor and vetiver applied smoothly to the temples and scalp', 'ayurvedic'],
    ['🌿 Ayurvedic · Crushed damask rose petal & coconut milk scalp exfoliation glaze', 'delicate damask rose petal and coconut milk scrub gently polished along the scalp and hairline to purify and hydrate follicles', 'ayurvedic'],
    ['✨ Modern Tonic · Invigorating botanical scalp tonic drops with firm fingertip massage', 'cooling amber glass dropper bottles dispensing invigorating rosemary and tea tree scalp tonic directly to the parted crown and temples, worked in with firm rhythmic fingertip acupressure', 'modern'],
    ['✨ Modern Tonic · Sea salt texturizing lotion & cutting lotion combed through damp crown', 'lightweight mineral sea salt and botanical cutting lotion combed smoothly through damp hair to provide clean scissor tension and effortless piecey separation', 'modern'],
    ['✨ Modern Tonic · Leave-in keratin moisturizing lotion smoothed through hair ends', 'velvety leave-in keratin lotion smoothed through hair lengths and ends with flat palms to seal cuticles with glossy salon luster', 'modern']
  ]);

  const aspectOpts = expandOpts([
    ['Vertical 9:16', 'vertical 9:16 portrait composition'],
    ['Portrait 4:5', 'portrait 4:5 composition for a social-media post'],
    ['Classic portrait 3:4', 'classic 3:4 portrait composition'],
    ['Square 1:1', 'square 1:1 composition'],
    ['Landscape 3:2', 'landscape 3:2 composition']
  ]);

  const modeOpts = [
    O('Edit the supplied reference', 'Edit the supplied reference image, preserving the same adult woman and making only the requested salon transformation'),
    O('New image using reference identity', 'Create a new photograph using the supplied reference image as identity guidance for the same adult woman')
  ];

  // --- Collage Scenes & Presets ---
  const salonCollageScenes = expandOpts([
    ['In-Chair Consultation & Hair Evaluation', 'consultation_chair', 'Preparation & Consultation', 'consultation in styling chair discussing desired length and silhouette'],
    ['Relaxed Chai/Coffee Consultation at Counter', 'consultation_chai', 'Preparation & Consultation', 'candid beverage consultation at station counter before cutting'],
    ['Fastening Nylon Cape & Crêpe Neck Strip', 'cape_neck_strip', 'Preparation & Consultation', 'barber fastening black nylon cape with crêpe paper neck strip'],
    ['Pre-Cut Dry Combing & Texture Assessment', 'comb_through_dry', 'Preparation & Consultation', 'barber combing through dry hair assessing natural fall and cowlicks'],
    ['Hydraulic Belmont Chair Height Adjustment', 'chair_hydraulic', 'Preparation & Consultation', 'barber pumping hydraulic foot lever adjusting chair height'],
    ['Scalp Wash & Foaming Lather at Shampoo Basin', 'shampoo_basin', 'Washing & Basin Care', 'leaning back at porcelain shampoo basin with foaming shampoo and warm water'],
    ['Invigorating Scalp Massage & Warm Water Rinse', 'scalp_massage_rinse', 'Washing & Basin Care', 'warm cascading rinse and scalp massage at backwash basin'],
    ['Towel Turban Headwrap & Gentle Squeeze Drying', 'towel_turban_dry', 'Washing & Basin Care', 'seated in chair with plush white towel turban drying damp strands'],
    ['Steaming Herbal Towel Wrap Over Nape Between Passes', 'steam_towel_nape', 'Washing & Basin Care', 'pressing warm steaming white towel gently over nape hairline between cutting stages'],
    ['Spray Bottle Water Misting with Glistening Droplets', 'spray_misting', 'Wetting & Sectioning', 'aluminum spray bottle spritzing fine mist droplets on hair strands'],
    ['Carbon Tail Comb Crisp Parting Lines', 'carbon_comb_parting', 'Wetting & Sectioning', 'carbon tail comb carving razor-sharp clean parting lines'],
    ['Duckbill Clip Sectioning into Clean Quadrants', 'sectioning_clips', 'Wetting & Sectioning', 'hair partitioned into four clean quadrants with duckbill clips'],
    ['Butterfly Clip Release: Wet Layer Tier Dropping', 'clip_release_drop', 'Wetting & Sectioning', 'popping open section clips so gleaming wet crown layer cascades over blunted underlayer'],
    ['Aluminum Duckbill Clips Setting Cheekbone S-Wave', 'duckbill_wave_set', 'Wetting & Sectioning', 'combing glossy damp cheek strands into graceful S-curve locked with metal duckbill clips'],
    ['Saturated Comb-Down Full Veil Across Forehead & Eyes', 'comb_down_veil_soak', 'Wetting & Sectioning', 'spritzing water-mist soak and combing damp front hair cleanly down across forehead before cut'],
    ['Horizontal Baseline Perimeter Scissor Cut', 'scissor_blunt_perimeter', 'Precision Scissor Work', 'clamping hair flat between fingers snipping crisp baseline perimeter'],
    ['Vertical Scissor Point-Cutting into Ends', 'scissor_point_cutting', 'Precision Scissor Work', 'scissor tips point-cutting vertically into damp ends for soft texture'],
    ['Precision Fringe & Bottleneck Curtain Bangs', 'scissor_curtain_bangs', 'Precision Scissor Work', 'point-cutting soft arched bottleneck curtain bangs around cheekbones'],
    ['Slide-Cutting Angled Face-Framing Layers', 'scissor_face_framing', 'Precision Scissor Work', 'shears angled downward slide-cutting soft jawline-hugging layers'],
    ['Barber Scissor-Over-Comb Graduation Blending', 'scissor_over_comb', 'Precision Scissor Work', 'cutting shears working rhythmically over flat comb blending graduation'],
    ['Crown Section 90-Degree Layer Elevation', 'scissor_crown_layers', 'Precision Scissor Work', 'lifting crown section 90 degrees straight up trimming fluid layers'],
    ['180° Twisted Butterfly Fringe Slice Over Nose', 'twisted_butterfly_bangs', 'Precision Scissor Work', 'twisting damp front bangs cleanly above bridge of nose and executing horizontal shear cut'],
    ['Dry Curl-by-Curl Visual Carving in Natural Spring', 'dry_curl_carving', 'Precision Scissor Work', 'carving individual dry wave or curl ribbons freehand without stretching spring tension'],
    ['Channel Carving Deep Internal Layers Above Crown', 'channel_carving_crown', 'Precision Scissor Work', 'elevating diagonal crown sections and sliding open shear blades carving internal lightness'],
    ['Japanese Notched Thinning Shears Bulk Removal', 'thinning_shears_bulk', 'Texturizing & Razor Craft', 'notched thinning shears cutting mid-lengths removing internal bulk'],
    ['Traditional Straight Razor Detailing Nape Hairline', 'razor_perimeter_nape', 'Texturizing & Razor Craft', 'sharp straight razor with warm lather carving clean nape perimeter'],
    ['Guarded Feathering Razor Tapering Collarbone Ends', 'feathering_razor_ends', 'Texturizing & Razor Craft', 'feathering razor lightly slicing outer ends creating wispy tips'],
    ['Cordless Detail Trimmer & Titanium Foil Shaver Nape Cleanup', 'foil_nape_shave', 'Texturizing & Razor Craft', 'gliding detail trimmers and foil shaver cleanly along exposed bare nape below bob'],
    ['Ceramic Round Brush Blowout & Crown Root Lift', 'blowout_round_brush', 'Blowout & Thermal Styling', 'ceramic round barrel brush lifting crown roots with warm hairdryer airflow'],
    ['Narrow-Nozzle Blowout Setting Curved Bouncy Ends', 'blowout_curved_ends', 'Blowout & Thermal Styling', 'round brush rolling through bottom perimeter setting bouncy curves'],
    ['Wide Diffuser Cup Cradling Organic Wave Volume', 'diffuser_volume', 'Blowout & Thermal Styling', 'wide diffuser nozzle cupping waves amplifying organic volume'],
    ['Flat-Iron Titanium C-Curve Jawline Beveling Pass', 'flat_iron_c_bevel', 'Blowout & Thermal Styling', 'gliding heated straightener cleanly down hair ribbons curling ends inward at jaw'],
    ['Talcum Powder Horsehair Neck Duster Cleanup', 'talcum_neck_duster', 'Cleanup & Barber Craft', 'soft horsehair powder duster with talc sweeping loose clippings off neck'],
    ['Wide Barber Brush Sweeping Clippings off Cape', 'cape_hair_dusting', 'Cleanup & Barber Craft', 'wide barber brush sweeping cut hair clippings off black nylon cape'],
    ['Wide Barber Paddle Brush Sweeping Cut Piles off Vinyl Cape', 'paddle_cape_sweep', 'Cleanup & Barber Craft', 'brushing thick cut dark hair ribbons down glossy cape onto floor tiles'],
    ['Dual-Mirror Reveal: Barber Holding Oval Handheld Mirror', 'handheld_mirror_reveal', 'Mirror Reveal & Inspection', 'barber holding oval handheld mirror behind reflecting rear silhouette'],
    ['Client Smiling at Front Wall Mirror Admiring Cut', 'front_mirror_admire', 'Mirror Reveal & Inspection', 'client smiling directly into station mirror running fingers through hair'],
    ['Client Turning 45-Degree Side Profile Inspection', 'side_profile_check', 'Mirror Reveal & Inspection', 'client turning head 45 degrees checking face-framing graduation'],
    ['Male Barber Stepping Back Smiling Proudly', 'barber_satisfied_finish', 'Mirror Reveal & Inspection', 'male barber stepping back wiping shears on towel with proud posture'],
    ['Macro Focus on Barber Hands, Fingers & Shears Pivot', 'macro_hands_tools', 'Cinematic Perspectives & Macro', 'tight macro focus on barber fingers, gleaming shears and taut hair strand'],
    ['Over-the-Shoulder POV Mirror Reflection of Client', 'over_shoulder_mirror', 'Cinematic Perspectives & Macro', 'over-the-shoulder POV looking past barber into mirror at client eyes'],
    ['Wide Establishing Shot of Bustling All-Male Shop', 'wide_shop_bustle', 'Cinematic Perspectives & Macro', 'wide establishing angle showing styling station, neighboring chairs and shop'],
    ['Straight Razor Armpit Hair Shave with Warm Lather', 'armpit_shave', 'Body Shaving & Barber Grooming', 'barber lathering and shaving client armpit hair clean with straight razor'],
    ['Chest & Décolletage Hair Shave with Warm Foam', 'chest_hair_shave', 'Body Shaving & Barber Grooming', 'barber shaving fine chest hair and body hair with warm lather'],
    ['Upper Body & Shoulder Hair Shave with Razor', 'body_hair_shave', 'Body Shaving & Barber Grooming', 'barber shaving shoulders, collarbones and body hair smooth with lather'],
    ['Steaming Hot Towel & Soothing After-Shave Balm', 'post_shave_balm', 'Body Shaving & Barber Grooming', 'barber applying steaming hot towel and soothing balm to shaved areas'],
    ['Model on Small Stool · Barber Leaning Close from Behind', 'stool_barber_leaning', 'Intimate Stool & Close Barber Work', 'barber standing directly behind model on small stool, practically touching her back while sectioning hair'],
    ['Model on Low Stool · Intimate Scissor Trimming from Behind', 'stool_scissor_close', 'Intimate Stool & Close Barber Work', 'male barber directly behind model on low stool with hands framing her hair and shears snip in focus'],
    ['Model on Low Stool · Barber Combing & Guiding Head from Behind', 'stool_combing_intimate', 'Intimate Stool & Close Barber Work', 'male barber leaning over model on small stool from behind, fingers gently through her hair with comb'],
    ['Model on Small Stool · Barber Spray Misting & Smoothing Strands', 'stool_mist_close', 'Intimate Stool & Close Barber Work', 'male barber standing millimeters behind model on stool, spritzing fine mist and smoothing hair over shoulders'],
    ['Model on Low Stool · Barber Detailing Nape & Collarbone Strands', 'stool_nape_intimate', 'Intimate Stool & Close Barber Work', "barber bent close over model's shoulders from behind on low stool, detailing nape taper with razor/shears"],
    ['Post-Cut Casual · Leaning Forward Chin-Dipped Parted-Lip Smile', 'postcut_leaning_smirk', 'Mirror Reveal & Inspection', 'client leaning subtly forward toward camera with chin dipped and warm parted-lip smile showing finished cut'],
    ['Post-Cut Casual · Arm Raised Behind Head Running Fingers Through Crown', 'postcut_arm_lift', 'Mirror Reveal & Inspection', 'client raising one arm behind her head running fingers lightly through freshly cut back layers with sultry gaze'],
    ['Post-Cut Casual · 3/4 Sideways Coy Turn with Layers Across Cheek', 'postcut_coy_turn', 'Mirror Reveal & Inspection', 'client turned 3/4 sideways with coy downward smile as freshly cut front layers drape across her cheek'],
    ['Post-Cut Casual · Playful Wink Leaning Toward Lens', 'postcut_playful_wink', 'Mirror Reveal & Inspection', 'client leaning casually forward with a cheeky playful wink and parted-lip smile showcasing finished cut'],
    ['2-Person Flirt · Barber Adjusting Cape & Collarbone Eye Contact', 'flirt_cape_collarbone', 'Intimate Stool & Close Barber Work', 'male barber standing close fastening the cape around client neck while she holds lingering flirty eye contact'],
    ['2-Person Flirt · Barber Leaning Over Chair Whispering Consultation', 'flirt_chair_whisper', 'Intimate Stool & Close Barber Work', 'male barber leaning close over styling chair beside client ear during consultation as she gives a coy parted-lip smile'],
    ['2-Person Flirt · Mirror Eye Contact While Barber Runs Fingers Through Hair', 'flirt_mirror_fingers', 'Intimate Stool & Close Barber Work', 'male barber standing directly behind client running fingers gently through freshly cut layers while their eyes meet playfully in the mirror'],
    ['2-Person Flirt · Barber Tilting Chin for Face-Framing Trim & Coy Smirk', 'flirt_chin_tilt_trim', 'Intimate Stool & Close Barber Work', 'male barber gently tilting client chin upward to check face-framing length as she glances up through lashes with a seductive smirk'],
    ['2-Person Flirt · Shampoo Basin Upward Eye Contact & Water Trace', 'flirt_basin_gaze', 'Intimate Stool & Close Barber Work', 'client reclined at shampoo basin gazing warmly up at male barber as he rinses hair and traces temple'],
    ['2-Person Flirt · After-Hours Chair Spin Toward Barber', 'flirt_chair_spin', 'Intimate Stool & Close Barber Work', 'male barber spinning styling chair toward himself in dim evening shop light as client smirks coyly'],
    ['2-Person Flirt · Hot Towel Nape Press & Jawline Whisper', 'flirt_hot_towel_whisper', 'Intimate Stool & Close Barber Work', 'male barber pressing warm steam towel gently around client nape while leaning close to whisper'],
    ['2-Person Flirt · Blowout Hair Toss & Shared Mirror Laugh', 'flirt_blowout_laugh', 'Intimate Stool & Close Barber Work', 'client tossing freshly blown-out hair over shoulder catching barber eye in mirror with playful parted-lip laugh'],
    ['2-Person Flirt · Barber Tucking Damp Strand Behind Ear', 'flirt_ear_tuck', 'Intimate Stool & Close Barber Work', 'male barber fingers brushing damp hair strand behind client ear while she bites her lower lip softly'],
    ['2-Person Flirt · Barber Smoothing Collarbone Ends Close-Up', 'flirt_collarbone_ends', 'Intimate Stool & Close Barber Work', 'male barber standing close smoothing freshly cut front ends over client collarbone as she gazes up through lashes'],
    ['2-Person Flirt · Barber Unfastening Cape & Shoulder Brush', 'flirt_cape_unfasten', 'Intimate Stool & Close Barber Work', 'male barber standing behind client slowly unfastening nylon cape as his fingers brush her bare shoulder and their eyes meet in mirror'],
    ['2-Person Flirt · Barber Guiding Jawline with Tail Comb', 'flirt_comb_cheek', 'Intimate Stool & Close Barber Work', 'male barber resting fingertips lightly along client cheek while parting hair with tail comb as she gives a coy parted-lip smile'],
    ['2-Person Flirt · Warm Blowout Breeze & Barber Eye Lock', 'flirt_dryer_breeze', 'Intimate Stool & Close Barber Work', 'male barber directing warm dryer airflow through client hair while she tosses strands back holding lingering flirty eye contact'],
    ['2-Person Flirt · Barber Brushing Clippings Off Collarbone', 'flirt_collar_brush', 'Intimate Stool & Close Barber Work', 'male barber leaning close sweeping soft horsehair duster across client neck and collarbone while she smirks coyly'],
    ['2-Person Active · Barber Point-Cutting Curtain Bangs Inches Away', 'flirt_curtain_bangs_cut', 'Intimate Stool & Close Barber Work', 'male barber standing in front of client gently parting damp curtain bangs with comb and point-cutting inches from her eyes as she gazes up through lashes'],
    ['2-Person Active · Barber Elevating Crown Layers & Guiding Head', 'flirt_layer_elevation', 'Intimate Stool & Close Barber Work', 'male barber standing close behind client lifting 90-degree crown hair section while his other hand steadies her shoulder/jawline'],
    ['2-Person Active · Barber Massaging Foaming Shampoo at Basin', 'flirt_shampoo_foam', 'Intimate Stool & Close Barber Work', 'male barber fingers massaging warm foaming lather into client scalp at backwash basin while she gazes softly up at him'],
    ['2-Person Active · Barber Rolling Round Brush Through Jawline Ends', 'flirt_round_brush_curl', 'Intimate Stool & Close Barber Work', 'male barber rolling ceramic round brush with warm dryer airflow through client front layers while their eyes lock in the mirror'],
    ['2-Person Active · Barber Pinning Section Clips Around Cheekbones', 'flirt_cape_clip_adjust', 'Intimate Stool & Close Barber Work', 'male barber leaning over chair fastening aluminum duckbill clips cleanly along client cheekbones while she bites her lower lip softly'],
    ['2-Person Active · Barber Framing Cheekbones & Checking Bangs in Mirror', 'flirt_mirror_bangs_check', 'Intimate Stool & Close Barber Work', 'male barber standing directly behind client using fingertips to part and settle freshly cut curtain bangs while smiling together in mirror'],
    ['2-Person Active · Barber Detailing Bare Nape with Foil Shaver', 'flirt_nape_shaver_close', 'Intimate Stool & Close Barber Work', 'male barber bent close behind client low stool gliding detail trimmer cleanly along her bare nape as she tilts her chin forward coyly'],
    ['2-Person Active · Barber Unwrapping Plush Towel Turban Over Shoulders', 'flirt_towel_turban_unwrap', 'Intimate Stool & Close Barber Work', 'male barber gently unwrapping white towel turban from client head so damp hair cascades over her shoulders while their eyes meet in mirror'],
    ['2-Person Active · Barber Misting Hair Close-Up as She Gazes Up', 'active_flirt_mist_gaze', 'Intimate Stool & Close Barber Work', 'male barber misting fine water spray evenly across her hair from close range while she tilts her chin up through damp lashes with parted lips'],
    ['2-Person Active · Warm Mist Cloud & Her Collarbone Lip-Bite', 'active_flirt_mist_collarbone', 'Intimate Stool & Close Barber Work', 'fine mist droplets settling across her damp strands and bare collarbone as the male barber combs through and she bites her lower lip softly'],
    ['2-Person Active · Barber Combing Wet Hair Straight Back & Sultry Mirror Lock', 'active_flirt_wet_comb_back', 'Intimate Stool & Close Barber Work', 'male barber using fine-tooth carbon comb to slick her soaked wet hair cleanly back as she holds intense sultry eye contact with him in the mirror'],
    ['2-Person Active · Precision Wet Perimeter Cut While She Holds Cape Edge', 'active_flirt_wet_cut_cape', 'Intimate Stool & Close Barber Work', 'male barber snipping crisp wet perimeter line behind her shoulders while she grips the salon cape edge lightly and smirks coyly in the mirror'],
    ['2-Person Active · Point-Cutting Wet Bangs While She Peeks Through Lashes', 'active_flirt_bangs_lash_peek', 'Intimate Stool & Close Barber Work', 'male barber standing in front of her point-cutting wet curtain bangs inches from her nose while she peeks seductively up through damp lashes'],
    ['2-Person Active · Warm Blow-Dryer Airflow & Her Head Tilted Back', 'active_flirt_blowdry_arch', 'Intimate Stool & Close Barber Work', 'male barber directing warm blow-dryer nozzle through her lifted damp layers as she tilts her head back slightly with parted lips and relaxed lids'],
    ['2-Person Active · Round-Brush Blowout & Her Hand Resting Near His Wrist', 'active_flirt_brush_wrist_touch', 'Intimate Stool & Close Barber Work', 'male barber rolling ceramic round brush through her front layers while she rests one fingertip lightly near his wrist/arm with a coy half-smile'],
    ['2-Person Active · Diffuser Drying Curls Close-Up & Bedroom-Eyes Gaze', 'active_flirt_diffuser_gaze', 'Intimate Stool & Close Barber Work', 'male barber cupping warm diffuser gently against her damp waves as she leans subtly toward him holding warm bedroom-eyes mirror contact'],
    ['2-Person Active · Cool-Shot Hair Toss & Seductive Mirror Smirk', 'active_flirt_coolshot_toss', 'Intimate Stool & Close Barber Work', 'male barber finishing her blowout with a cool-air blast as she flips freshly dried bouncy hair over one shoulder with a seductive mirror smirk'],
    ['2-Person Active · Start-to-End Cape Clipping & Her Coy Lean Forward', 'active_flirt_cape_lean', 'Intimate Stool & Close Barber Work', 'male barber fastening crisp black cape around her neck while she leans slightly forward toward him with an alluring parted-lip smile'],
    ['2-Person Active · Scissor-Over-Comb Nape Taper & Exposed Neck Arch', 'active_flirt_nape_arch_cut', "Intimate Stool & Close Barber Work", "male barber's left hand inserts a flat barber comb into her arched nape lifting hair tips outward while his right hand rests open gleaming brushed-silver stainless steel barber scissors lightly flat along the outer comb surface snipping only the protruding tips as she glances sideways at him"],
    ['2-Person Active · Feathering Razor Tapering Ends & Her Finger on Collarbone', 'active_flirt_razor_collarbone', 'Intimate Stool & Close Barber Work', 'male barber gliding guarded feathering razor smoothly down her front layers while her fingertips trace her bare collarbone with a coy smile'],
    ['2-Person Active · Flat-Iron Gloss Pass & Her Slow Sultry Wink', 'active_flirt_flatiron_wink', 'Intimate Stool & Close Barber Work', 'male barber smoothing sleek flat-iron pass down her front strands while she catches his reflection in the mirror with a slow sultry wink'],
    ['2-Person Active · Shampoo Basin Rinse & Her Fingers Gripping Armrest', 'active_flirt_basin_armrest', 'Intimate Stool & Close Barber Work', 'client reclined back at the shampoo basin gazing up at the male barber rinsing warm water through her hair as her fingers curl lightly on the armrest'],
    ['2-Person Active · Hot Towel Steam Unwrap & Her Dewy Parted-Lip Gaze', 'active_flirt_steam_unwrap', 'Intimate Stool & Close Barber Work', 'male barber lifting warm steam towel away from her neck and cheeks as she looks up with dewy flushed skin and soft parted lips'],
    ['2-Person Active · Talcum Duster Neck Sweep & Her Playful Shoulder Tilt', 'active_flirt_duster_shoulder', 'Intimate Stool & Close Barber Work', 'male barber sweeping soft talcum neck duster across her nape and collarbone as she drops one shoulder playfully with a coy smirk'],
    ['2-Person Active · Handheld Mirror Rear Reveal & Her Over-Shoulder Smirk', 'active_flirt_rear_mirror_smirk', 'Intimate Stool & Close Barber Work', 'male barber holding brass rear mirror behind her head while she glances back over her shoulder at him with a victorious seductive smirk'],
    ['2-Person Active · Final Finger-Tousle Finish & Lingering Eye Lock', 'active_flirt_final_tousle', 'Intimate Stool & Close Barber Work', 'male barber running fingertips lightly through her freshly cut dry crown to set natural volume as they share lingering close-range eye contact'],
    ['2-Person Active · Barber Guiding Hair Clippers Up Nape & Her Chin Dip', 'active_flirt_clipper_nape', 'Intimate Stool & Close Barber Work', 'male barber guiding cordless matte-black hair clippers smoothly up her nape while holding her head tilted softly forward as she glances sideways coyly'],
    ['2-Person Active · Precision Detail Trimmer Behind Ear & Her Lip-Bite', 'active_flirt_trimmer_ear', 'Intimate Stool & Close Barber Work', 'male barber leaning close tracing crisp hairline around her ear with a gold detail trimmer while she bites her lower lip softly'],
    ['2-Person Active · Clipper-Over-Comb Side Taper & Sultry Mirror Lock', 'active_flirt_clipper_comb', "Intimate Stool & Close Barber Work", "male barber's left hand inserts a bright ivory-white flat-top barber comb into her side hair lifting tips outward while his right hand glides a separate gleaming brushed-silver cordless clipper flat along the outer comb surface trimming only the protruding tips as their eyes lock in the mirror"],
    ['2-Person Active · Hidden Undercut Buzz & Her Exposed Neck Arch', 'active_flirt_undercut_buzz', 'Intimate Stool & Close Barber Work', 'male barber lifting her top layers with one hand while buzzing a crisp hidden nape undercut with clippers as she arches her neck gracefully'],
    ['2-Person Active · Foil Shaver Smooth Nape & Fingers Steadying Jaw', 'active_flirt_foil_jaw', 'Intimate Stool & Close Barber Work', 'male barber gliding twin-foil shaver cleanly along her lower nape with his free hand resting lightly near her jawline as she smirks coyly'],
    ['2-Person Active · Trimmer Sideburn Lineup & Her Lashes Raised', 'active_flirt_trimmer_sideburn', 'Intimate Stool & Close Barber Work', 'male barber standing close shaping crisp temple sideburns with a precision T-blade trimmer as she glances up through lashes'],
    ['2-Person Active · Clipper Guard Swap & Playful Chair Lean', 'active_flirt_clipper_guard', 'Intimate Stool & Close Barber Work', 'male barber snapping a fade guard onto cordless clippers beside the chair while she leans in playfully with a parted-lip smile'],
    ['2-Person Active · Brush-Off Clipper Clippings & Collarbone Trace', 'active_flirt_clipper_brushoff', 'Intimate Stool & Close Barber Work', 'male barber sweeping fine fade brush across her bare nape and collarbone after clipper work while she tilts her head with a coy smirk'],
    ['Post-Cut Flirt · Sweeping Fresh Layers Off Collarbone', 'postcut_collarbone_sweep', 'Mirror Reveal & Inspection', 'client sweeping freshly cut hair off one bare collarbone with soft lip-bite and sultry gaze'],
    ['Post-Cut Flirt · Leaning Into Vanity Mirror with Lash Peek', 'postcut_mirror_lash_peek', 'Mirror Reveal & Inspection', 'client leaning close toward vanity mirror chin dipped looking up through lashes with parted lips'],
    ['Post-Cut Flirt · Low Stool Forward Lean & Parted-Lip Gaze', 'postcut_stool_lean', 'Mirror Reveal & Inspection', 'client seated on low styling stool leaning subtly forward with angled shoulders and alluring half-smile'],
    ['Post-Cut Flirt · Damp Post-Wash Towel Slip & Dewy Glow', 'postcut_towel_slip', 'Mirror Reveal & Inspection', 'client with plush salon towel slipped off one shoulder and damp hair wisps framing dewy neck'],
    ['Post-Cut Flirt · Curtain Bangs Peek & Finger-on-Lips', 'postcut_bangs_finger_lips', 'Mirror Reveal & Inspection', 'client peeking coyly through fresh curtain bangs resting one fingertip lightly on lower lip'],
    ['Post-Cut Flirt · Mirror Lip-Bite Checking Side Profile', 'postcut_mirror_lipbite', 'Mirror Reveal & Inspection', 'client checking side profile in wall mirror with subtle lip-bite and raised-brow smirk'],
    ['Nape Craft · Clipping Upper Hair High & Carving Triangle Undercut', 'nape_triangle_carve', 'Intimate Stool & Close Barber Work', 'upper hair clamped high with alligator clips as barber carves a crisp geometric triangle undercut into the bare lower nape with T-blade detailer'],
    ['Nape Spa · Pressing Steaming Eucalyptus Towel Against Bare Nape', 'nape_hot_towel_press', 'Intimate Stool & Close Barber Work', 'barber pressing a warm steaming white eucalyptus towel snugly against her freshly buzzed bare nape as she relaxes with eyes half-closed'],
    ['Nape Reveal · Fingertips Tracing Freshly Buzzed Velvet Nape', 'nape_finger_velvet_trace', 'Mirror Reveal & Inspection', 'delicate fingertips brushing lightly upward across the velvety freshly buzzed nape undercut as she glances back over her bare shoulder'],
    ['Nape Reveal · Double-Mirror Rear Inspection of Crisp Nape Taper', 'nape_double_mirror_reveal', 'Mirror Reveal & Inspection', 'holding a handheld mirror behind her head to admire her freshly tapered V-cut nape and bare neck silhouette in the main vanity mirror'],
    ['Male Barber Nape Shave · Swirling Warm Badger-Brush Lather on Bare Nape', 'barber_nape_lather_brush', 'Intimate Stool & Close Barber Work', 'with upper hair clipped high, the male barber swirls warm white shaving lather from a badger brush across her bare lower nape'],
    ['Male Barber Nape Shave · Straight-Razor Glide Down Foamed Bare Nape', 'barber_nape_razor_glide', 'Intimate Stool & Close Barber Work', 'male barber bracing her crown gently forward and gliding a folded straight razor cleanly through warm lather along her bare nape'],
    ['Male Barber Nape Shave · Behind-Ear & V-Nape Straight-Razor Sculpt', 'barber_nape_behind_ear_razor', 'Intimate Stool & Close Barber Work', 'male barber folding her ear lightly forward and sculpting a crisp behind-ear and V-nape hairline with a gleaming straight razor'],
    ['Male Barber Nape Shave · Soothing Balm & Cool Towel on Freshly Shaved Nape', 'barber_nape_shave_balm', 'Intimate Stool & Close Barber Work', 'male barber smoothing calming post-shave balm across her freshly shaved, glass-smooth bare nape while she glances sideways coyly'],
    ['Coloring · Foil Balayage Hand-Painting with Flat Tint Brush', 'color_foil_balayage', 'Hair Coloring & Treatments', 'male colorist lifting a fine hair ribbon over a crisp silver foil sheet while hand-painting warm creamy lightener evenly with a flat bristle salon tint brush'],
    ['Coloring · Precision Root Touch-Up Along Clean Center Part', 'color_root_touchup', 'Hair Coloring & Treatments', 'stylist drawing a laser-clean center parting with a tail comb and brushing fresh root color smoothly from a ceramic tint bowl'],
    ['Coloring · Basin Gloss Toning & Luminous Wet Emulsion', 'color_basin_gloss', 'Hair Coloring & Treatments', 'reclined peacefully at the ceramic washbasin as gloved hands massage luminous demi-permanent gloss evenly through soaked glossy hair strands'],
    ['Coloring · Highlight Foil Lift Check Under Warm Pendant', 'color_foil_check', 'Hair Coloring & Treatments', 'client sitting calmly with neatly layered silver highlight foils around her crown as the stylist opens one foil corner to inspect lift tone'],
    ['Coloring · Hooded Steamer Deep Conditioning Hair Mask', 'color_steamer_hood', 'Hair Coloring & Treatments', 'relaxed beneath a gentle warm misting salon steamer hood as nourishing gloss mask glistens smoothly through damp lengths'],
    ['Coloring · Keratin Smoothing Flat-Iron Seal Pass', 'color_keratin_seal', 'Hair Coloring & Treatments', 'sleek glass-smooth hair passing steadily through ceramic flat-iron plates sealing glossy keratin treatment with subtle rising vapor'],
    ['Spa · Scalp Detox Exfoliation & Soothing Mist', 'spa_scalp_detox', 'Hair Coloring & Treatments', 'close shot of stylist gently parting hair sections to apply cool purifying scalp detox serum with a precision nozzle dropper'],
    ['Spa · Ayurvedic Champi Oil Pour & Shoulder Release', 'spa_champi_oil', 'Hair Coloring & Treatments', 'warm golden herbal oil poured slowly onto the crown parted neatly before rhythmic champi scalp massage with bare oil-sheened hands'],
    ['Mood · Monsoon Rain-Streaked Window Chai Break', 'mood_monsoon_chai', 'Atmosphere & Editorial Mood', 'freshly styled client seated near rain-speckled salon window holding a steaming glass of chai while cool overcast light mixes with warm tungsten bulbs'],
    ['Mood · After-Hours Neon Doorway Fade Silhouette', 'mood_neon_afterhours', 'Atmosphere & Editorial Mood', 'late-evening barbershop with half-drawn shutters and amber-cyan street neon glowing outside rain-damp glass framing calm poised silhouette'],
    ['Mood · Golden-Hour Heritage Courtyard Chair', 'mood_courtyard_golden', 'Atmosphere & Editorial Mood', 'sun-drenched heritage salon archways bathed in low honey afternoon rim light illuminating fresh layers and classic chrome chair'],
    ['Mood · Monochrome Silver-Gelatin Barbershop Study', 'mood_bw_barbershop', 'Atmosphere & Editorial Mood', 'timeless high-contrast black-and-white documentary portrait of quiet precision shear work illuminated by crisp diagonal window beam'],
    ['Mood · Candlelit Luxury Penthouse Blowout Finish', 'mood_penthouse_blowout', 'Atmosphere & Editorial Mood', 'opulent warm-lit penthouse styling suite capturing bouncy freshly blown-out waves catching soft twilight chandelier bokeh'],
    ['Mood · Editorial Backstage Vanity Bulb Prep', 'mood_backstage_prep', 'Atmosphere & Editorial Mood', 'candid backstage hair prep frame beneath glowing Edison bulbs as section clips drop and final shine mist catches air'],
    ['Mood · Mirrorless Studio Minimalist Haircut', 'mood_mirrorless_studio', 'Atmosphere & Editorial Mood', 'clean architectural mirrorless styling studio focusing directly on crisp cut silhouette against raw lime-plaster wall'],
    ['Bridal · Festive Blowout Pin-Set & Jewelry Check', 'bridal_festive_pinset', 'Hair Coloring & Treatments', 'poised seated portrait with soft sculpted waves clipped with pearl pins and warm golden light glinting off delicate earrings'],
    ['Barber · Female Model Brushing Beard/Root Tint on Male Client', 'barber_beard_tint_brush', 'Intimate Stool & Close Barber Work', 'our adult female model (barber) leaning beside her seated male client brushing subtle dark beard/root tint with a fine salon tint brush'],
    ['Barber · Female Model Pressing Cold Alum Block & Towel on Male Client', 'barber_alum_towel_finish', 'Intimate Stool & Close Barber Work', 'our adult female model (barber) gently gliding a translucent damp alum block followed by a cool fresh cotton towel along her male client\'s freshly shaved jawline'],
    ['Barber Classic · Leather Strop Straight-Razor Honing', 'tool_leather_strop', 'Prep, Consultation & Sectioning', 'master barber drawing an open folding straight razor smoothly along a worn leather hanging strop before shaving'],
    ['Barber Classic · Warm Ceramic Scuttle Lather Whipping', 'tool_scuttle_lather', 'Prep, Consultation & Sectioning', 'badger shaving brush swirling rich thick white cream foam inside a vintage ceramic barber scuttle bowl'],
    ['Barber Classic · Crisp Cape Snap & Collar Tissue Tuck', 'tool_cape_snap', 'Prep, Consultation & Sectioning', 'crisp black barber cape snapped open in mid-air before fastening cleanly over a white crêpe sanitary neck strip'],
    ['Barber Classic · Hydraulic Chair Spin Toward Mirror', 'tool_chair_spin_reveal', 'Mirror Reveal & Inspection', 'barber smoothly rotating the classic hydraulic chair around toward the illuminated mirror for the first haircut reveal'],
    ['Barber Classic · Zero-Gap Fade Blend Sighting Check', 'cut_fade_blend_sight', 'Precision Cutting & Tools', 'barber stepping back slightly at eye level squinting carefully to verify a seamless temple-to-crown taper fade gradient'],
    ['Barber Classic · Eyebrow Arch Micro-Shavette Cleanup', 'groom_brow_shavette', 'Intimate Stool & Close Barber Work', 'steady fingers pulling temple skin taut while gliding a slim micro-shavette cleanly around the eyebrow arch'],
    ['Cut Focus · French Bob Sharp Chin-Line Blunt Pass', 'cut_french_bob_chin', 'Precision Cutting & Tools', 'silver Japanese shears snipping a crisp razor-straight chin-length French bob line while damp ends hug the jawline'],
    ['Cut Focus · Pixie Crown Texturizing Point-Cut', 'cut_pixie_crown', 'Precision Cutting & Tools', 'lifting short airy crown tufts between index and middle fingers to point-cut feathered gamine pixie texture'],
    ['Cut Focus · Wolf-Cut Face-Frame Feathering', 'cut_wolf_faceframe', 'Precision Cutting & Tools', 'guarded feather razor carving choppy shattered wolf-cut layers curving dynamically around cheekbones'],
    ['Cut Focus · Butterfly Wing Curtain Bangs Sculpt', 'cut_butterfly_wings', 'Precision Cutting & Tools', 'elevating arched cheekbone layers with carbon tail comb to carve bouncy airy butterfly wings framing the eyes'],
    ['Cut Focus · Hime Straight Cheek-Slice Precision', 'cut_hime_slice', 'Precision Cutting & Tools', 'ultra-straight blunt cheek-grazing hime side blocks sliced cleanly parallel to the jawline against sleek lengths'],
    ['Cut Focus · Italian Bob Bouncy Rounded Curve', 'cut_italian_bob_curve', 'Blowout & Styling', 'thick rounded mid-neck Italian bob rolled under lushly with large boar-bristle round brush and directed warm airflow'],
    ['Cut Focus · Micro-Bangs Geometric Forehead Line', 'cut_micro_bangs', 'Precision Cutting & Tools', 'ultra-precise scissors trimming short bold straight-across micro-bangs high above eyebrows with crisp symmetry'],
    ['Cut Focus · Birkin Bangs Wispy Brow Sweep', 'cut_birkin_bangs', 'Precision Cutting & Tools', 'soft airy eyebrow-grazing Birkin bangs notched vertically for light separated movement across the forehead'],
    ['Cut Focus · U-Cut Long Back Layer Elevation', 'cut_ucut_back', 'Precision Cutting & Tools', 'elevating glossy long lengths straight backward to carve a flowing rounded U-shape perimeter across the shoulder blades'],
    ['Cut Focus · V-Cut Feathered Back Cascade', 'cut_vcut_back', 'Precision Cutting & Tools', 'angled downward point-cutting pass creating a crisp sweeping feathered V-shaped silhouette down the back'],
    ['Cut Focus · Curly Dry-Set Diffuser Crunch', 'cut_curl_diffuser', 'Blowout & Styling', 'silicone bowl diffuser cupping springy spiral curls gently upward near scalp for bouncy defined frizz-free volume'],
    ['Cut Focus · Silk Press Glass-Straight Glide', 'cut_silk_press', 'Blowout & Styling', 'chase-comb leading titanium flat-iron smoothly down dark hair ribbons releasing luminous mirror-gloss straight shine'],
    ['Cut Focus · Bixie Soft Tapered Nape Blend', 'cut_bixie_nape', 'Precision Cutting & Tools', 'delicate scissor-over-comb taper sculpting a soft feminine bixie silhouette seamlessly down the bare nape'],
    ['Cut Focus · Low Braids & Festive Hairpin Finish', 'cut_festive_braid', 'Blowout & Styling', 'weaved polished crown braid pinned cleanly with subtle gold U-pins catching warm festive pendant light'],
    ['Spa · Olaplex Bond-Building Mask Combing', 'spa_bond_mask', 'Hair Coloring & Treatments', 'wide-tooth ivory comb gliding nourishing glossy bond-repair mask evenly through saturated damp mid-lengths'],
    ['Spa · Cold-Water Glass Shine Final Rinse', 'spa_cold_rinse', 'Wash & Basin', 'refreshing cool crystal water arc rinsing cleanly over sleek glossy strands at the ceramic washbasin'],
    ['Spa · Wooden Paddle Scalp Stimulation Brush', 'spa_paddle_brush', 'Hair Coloring & Treatments', 'calm rhythmic wooden paddle brush strokes stimulating roots and distributing natural healthy luster'],
    ['Spa · Gloss Shine Reflector Lamp Inspection', 'color_gloss_inspect', 'Mirror Reveal & Inspection', 'tilting head softly under warm overhead pendant to admire luminous even multi-dimensional color gloss'],
    ['Spa · Twisted Microfiber Towel Turban Wrap', 'spa_towel_turban', 'Prep, Consultation & Sectioning', 'freshly washed damp hair wrapped neatly into a plush ivory microfiber towel turban revealing glowing bare neck'],
    ['Spa · Botanical Steam Hair-Infusion Comb', 'spa_steam_infusion', 'Hair Coloring & Treatments', 'warm fine steam rising delicately from a salon mist wand while detangling hydrated silky hair sections'],
    ['Era · 1950s Heritage Chrome & Tile Salon Frame', 'era_1950s_chrome', 'Atmosphere & Editorial Mood', 'nostalgic cream enamel hydraulic chair, checkered black-white floor tiles, and warm amber pendant glow'],
    ['Era · 1970s Warm Teak Irani Barbershop Angle', 'era_1970s_teak', 'Atmosphere & Editorial Mood', 'patinated teak mirrors, vintage apothecary glass jars, brass mist bottles, and soft documentary film grain'],
    ['Era · Parisian Haussmann Molded Salon Light', 'era_parisian_molding', 'Atmosphere & Editorial Mood', 'tall white molded boiserie walls, chevron oak flooring, and airy diffused afternoon daylight framing the chair'],
    ['Era · Tokyo Minimalist Concrete Chair Study', 'era_tokyo_minimal', 'Atmosphere & Editorial Mood', 'serene architectural pale concrete salon with single frameless light column and ultra-clean Zen stillness']
  ]);

  const SALON_PRESET_GROUPS = [
    { id: 'classic', label: '✂️ Classic & Craft Transformations', items: [
      ['journey', 'Chronological Haircut Journey (Prep → Cut → Profile → Reveal)'],
      ['wash_and_cut', 'Wash, Cut & Blowout (Basin → Spray → Blunt Cut → Curved Ends)'],
      ['makeover_arc', 'Full Makeover Arc (Arrival → Misting → Crown Layers → Blowout)'],
      ['glass_bob_transformation', 'Sleek Cut & Blowout Arc (Big Chop → Blunt Perimeter → Flat Iron → Reveal)'],
      ['butterfly_wet_to_blowout', 'Butterfly Wet-to-Blowout (Shampoo → Crown Cut → Face-Frame → Bouncy Blowout)'],
      ['six_frame_salon_makeover', '6-Frame Salon Makeover (Consultation → Wash → Cut → Dry → Style → Reveal)'],
      ['tool_craft', 'Barber Craft & Tool Detailing (Parting → Scissor-over-Comb → Razor → Duster)'],
      ['precision_craft', 'Close-Up Precision Craft (Parting → Macro Fingers → Thinning → POV)'],
      ['precision_shears_razor', 'Precision Shears & Straight Razor (Parting → Shear Detailing → Nape Razor → Duster)'],
      ['barber_ritual', 'Authentic Barber Ritual (Wash → Razor → Alum → Duster)'],
      ['razor_sculpt_flow', 'Razor Sculpting Arc (Strop → Feathering → Temple Lineup → Nape Finish)'],
      ['indian_champi_flow', 'Indian Champi & Oil Flow (Oil Pour → Thapki → Herbal Wrap → Rinse)'],
      ['grooming_shave', 'Barber Grooming & Body Shave (Consultation → Armpit Shave → Chest Shave → Reveal)'],
      ['stool_intimate_reveal', 'Stool Close-Up & Haircut Reveal (Stool Seated → Cape Drape → Nape Cut → Mirror Reveal)'],
      ['multi_angle', 'Multi-Angle Moment Showcase (Wide → Macro Hands → Profile → POV)'],
      ['dual_mirror', 'Dual-Mirror Reveal & Aftercare (Face Framing → Duster → Rear Mirror → Admire)'],
      ['backstage_editorial_flow', 'Editorial Backstage Arc (Wave Set → Clips Drop → Diffuser → Mirror)'],
      ['close_sensory_macro', 'Close Sensory Macro Arc (Misting → Macro Shears → Clippings → Talc Cloud)'],
      ['curly_dry_sculpt', 'Curly Dry-Sculpt Journey (Clips → Dry Carving → Channel Sculpt → Reveal)'],
      ['wet_veil_geometric_chop', 'Wet-Veil Geometric Chop (Comb-Down Veil → Curtain Bangs → Clip Drop → Mirror)'],
      ['cape_sweep_cleanup', 'Cape Sweep & Cleanup Ritual (Chair Pump → Cape Dusting → Paddle Sweep → Reveal)'],
      ['bridal_festive_blowout', 'Bridal & Festive Blow-Dry Pin-Set (Mist → Round Brush → Pin-Set → Reveal)'],
      ['wolf_cut_razor_shatter', 'Wolf-Cut Razor Shatter Arc (Sectioning → Feather Razor → Diffuser → Reveal)'],
      ['pixie_big_chop_arc', 'Pixie Big-Chop Bravery Arc (Consultation → Blunt Chop → Nape Taper → Reveal)'],
      ['curtain_bangs_refresh', 'Curtain Bangs Refresh Quickie (Mist → Curtain Bangs → Blowout → Mirror)'],
      ['luxury_bounce_series', 'Luxury Round-Brush Bounce (Basin → Blowout → Curved Ends → Mirror)'],
      ['six_frame_undercut_taper', '6-Frame Undercut & Taper Sheet (Clip High → Buzz → Carve → Foil → Towel → Reveal)']
    ] },
    { id: 'coloring_spa', label: '🎨 Coloring, Gloss & Spa Treatments', items: [
      ['balayage_foil_arc', 'Balayage Foil Transformation (Parting → Hand-Paint → Foil Check → Reveal)'],
      ['root_touchup_journey', 'Root Touch-Up Journey (Consultation → Root Brush → Gloss Rinse → Mirror)'],
      ['basin_gloss_reset', 'Basin Gloss Toning Reset (Wash → Gloss Emulsion → Steamer Hood → Blowout)'],
      ['steamer_mask_ritual', 'Hooded Steamer Hair-Mask Ritual (Scalp Detox → Oil Pour → Steamer → Reveal)'],
      ['bleach_lift_studio', 'Bleach Highlight Processing Arc (Sectioning → Foil Paint → Lift Check → Gloss)'],
      ['keratin_smooth_arc', 'Keratin Glass-Smoothing Arc (Wash → Blowout → Flat-Iron Seal → Mirror)'],
      ['scalp_detox_champi', 'Scalp Detox & Champi Upgrade (Detox → Oil Pour → Massage → Rinse)'],
      ['color_to_blowout_reveal', 'Color-to-Blowout Makeover (Root Brush → Basin Gloss → Round Brush → Reveal)'],
      ['festive_spa_glow', 'Festive Gloss & Pin-Set Prep (Steamer → Gloss → Curved Ends → Pin-Set)'],
      ['six_panel_color_makeover', '6-Panel Full Color Makeover (Consult → Foil → Check → Gloss → Seal → Reveal)']
    ] },
    { id: 'editorial_mood', label: '🌧️ Editorial, Monsoon & After-Hours', items: [
      ['monsoon_window_chai', 'Monsoon Window Chai Cut (Mist → Scissor Cut → Chai Pause → Reveal)'],
      ['neon_afterhours_fade', 'Neon After-Hours Fade (Doorway → Clipper Taper → Razor Line → Mirror)'],
      ['golden_courtyard_trim', 'Golden-Hour Heritage Courtyard Trim (Courtyard → Blunt Cut → Profile → Reveal)'],
      ['bw_barbershop_study', 'Monochrome Barbershop Study (B&W Frame → Macro Tools → Shears → Profile)'],
      ['penthouse_blowout_suite', 'Luxury Penthouse Blowout Suite (Wash → Round Brush → Penthouse → Reveal)'],
      ['sunday_morning_quiet_trim', 'Quiet Sunday Morning Trim (Consult → Dry Sculpt → Duster → Chai)'],
      ['mirrorless_studio_sculpt', 'Mirrorless Studio Sculpt (Studio → Point Cut → Side Profile → Close)'],
      ['backstage_editorial_prep', 'Editorial Backstage Hair Prep (Backstage → Clips → Diffuser → Reveal)'],
      ['lowkey_silhouette_cut', 'Low-Key Rim-Lit Silhouette Cut (Silhouette → Razor Ends → Profile → Mirror)'],
      ['six_panel_day_in_shop', '6-Panel Day in the Shop (Morning → Consult → Cut → Wash → Chai → Dusk)']
    ] },
    { id: 'active_2p', label: '🛠️ 2-Person: Active Work & Craft', items: [
      ['active_bangs_trim_flirt', '✂️ Active Curtain Bangs Trim & Gaze 2×2'],
      ['active_crown_layer_flirt', '💇‍♀️ Active Crown Layering & Shoulder Steady 2×2'],
      ['active_shampoo_foam_flirt', '🧴 Active Basin Lather & Towel Unwrap 2×2'],
      ['active_blowout_curl_flirt', '💨 Active Round-Brush Blowout & Mirror 2×2'],
      ['active_cape_clip_flirt', '🎀 Active Section Clips & Whisper 2×2'],
      ['active_nape_razor_flirt', '🪒 Active Nape Shaver & Hot Towel 2×2'],
      ['active_towel_unwrap_flirt', '💧 Active Towel Turban to Dry Curl 2×2'],
      ['active_scissor_comb_flirt', '✂️ Active Scissor-Over-Comb & Chin-Tilt 2×2'],
      ['active_mirror_check_flirt', '✨ Active Dual-Mirror Bangs & Layer Check 2×2'],
      ['active_six_barber_craft_flirt', '🎞️ 6-Panel Active Barber Craft & Flirt (2×3)'],
      ['active_basin_wash_2p', '🚿 Active Basin Wash & Scalp Rinse 2×2'],
      ['active_precision_cut_2p', '✂️ Active Precision Perimeter & Point-Cut 2×2'],
      ['active_razor_foil_2p', '🪒 Active Razor Feather & Foil Nape 2×2'],
      ['active_thermal_style_2p', '💨 Active Diffuser & Flat-Iron Bevel 2×2'],
      ['active_champi_session_2p', '🌿 Active Champi Oil & Herbal Towel 2×2'],
      ['active_blunt_bob_2p', '✂️ Active Wet-Comb & Blunt Bob Perimeter 2×2'],
      ['active_crown_elevation_2p', '💇‍♀️ Active Parting & Crown Elevation 2×2'],
      ['active_basin_detangle_2p', '💧 Active Basin Rinse & Detangling 2×2'],
      ['active_fringe_pointcut_2p', '✨ Active Point-Cut Fringe & Ear-Tuck 2×2'],
      ['active_silk_press_2p', '🔥 Active Flat-Iron Bevel & Silk Press 2×2'],
      ['active_diffuser_scrunch_2p', '🌬️ Active Diffuser Curls & Finger-Scrunch 2×2'],
      ['active_nape_cleanup_2p', '🪒 Active Straight-Razor Nape & Talc Duster 2×2'],
      ['active_wave_setting_2p', '🎀 Active Duckbill Wave Set & Pin Release 2×2'],
      ['active_slide_framing_2p', '✂️ Active Slide-Cut Face Framing 2×2'],
      ['active_texture_thinning_2p', '🌿 Active Thinning Shears & Texture Feather 2×2'],
      ['active_steam_therapy_2p', '🧴 Active Hot-Steam Towel & Scalp Therapy 2×2'],
      ['active_classic_scissor_comb_2p', '💈 Active Classic Cape Drape & Scissor-Over-Comb 2×2'],
      ['active_dual_mirror_inspect_2p', '✨ Active Dual-Mirror Perimeter Inspection 2×2'],
      ['active_stool_taper_2p', '🪑 Active Low-Stool Nape & Taper Work 2×2'],
      ['active_volume_roundbrush_2p', '💨 Active Round-Brush Volume & Bangs Set 2×2'],
      ['active_butterfly_layers_2p', '✂️ Active Butterfly Layers & Bounce Blowout 2×2'],
      ['active_double_cleanse_2p', '🚿 Active Double-Cleanse Wash & Conditioning 2×2'],
      ['active_feather_taper_2p', '🪒 Active Razor Feathering & Collarbone Taper 2×2'],
      ['active_lineup_foil_2p', '💇‍♀️ Active Precision Lineup & Foil Finish 2×2'],
      ['active_chai_to_cut_2p', '☕ Active Chai Consultation to Fresh Cut 2×2'],
      ['active_mist_and_trim_2p', '💧 Active Mist-and-Trim Mid-Session 2×2'],
      ['active_cape_cleanup_2p', '✨ Active Post-Cut Cape Unclip & Brush-Off 2×2'],
      ['active_section_layering_2p', '🎀 Active Section-by-Section Layering 2×2'],
      ['active_wet_to_sleek_2p', '💇‍♀️ Active Wet-to-Dry Glossy Sleek Cut 2×2'],
      ['active_master_craft_2p', '💈 Active Master Barber Full Craft Session 2×2'],
      ['active_ste_mist_cut_flirt_2p', '💦 Active Start-to-End Mist, Cut & Seductive Gaze 2×2'],
      ['active_ste_wash_dry_flirt_2p', '💨 Active Start-to-End Wash, Dry & Seductive Toss 2×2'],
      ['active_ste_full_cut_tease_2p', '✂️ Active Start-to-End Full Haircut & Her Coy Tease 2×2'],
      ['active_ste_six_panel_seduction_2p', '🎞️ 6-Panel Start-to-End Mist, Cut, Dry & Seduction (2×3)'],
      ['active_mist_seduction_2p', '💧 Active Close-Range Misting & Wet Comb Seduction 2×2'],
      ['active_blowdry_seduction_2p', '🌬️ Active Blow-Dryer Arch & Round-Brush Touch 2×2'],
      ['active_nape_razor_seduction_2p', '🪒 Active Nape Arch Taper & Collarbone Razor 2×2'],
      ['active_flatiron_wink_2p', '🔥 Active Flat-Iron Gloss & Sultry Wink Reveal 2×2'],
      ['active_basin_steam_seduction_2p', '🚿 Active Basin Armrest Grip & Steam Unwrap 2×2'],
      ['active_bangs_wrist_seduction_2p', '👀 Active Wet Bangs Lash-Peek & Wrist Touch 2×2'],
      ['active_diffuser_seduction_2p', '🌀 Active Diffuser Curls & Bedroom-Eyes Gaze 2×2'],
      ['active_cape_collarbone_seduction_2p', '💎 Active Cape Lean, Cut & Collarbone Trace 2×2'],
      ['active_bob_chop_seduction_2p', '✨ Active Start-to-End Bob Chop & Over-Shoulder Smirk 2×2'],
      ['active_steam_mist_blowout_2p', '♨️ Active Steam Towel, Mist & Blowout Seduction 2×2'],
      ['active_scissor_shoulder_2p', '✂️ Active Scissor-Over-Comb & Playful Shoulder Drop 2×2'],
      ['active_soaked_to_bouncy_2p', '💦 Active Soaked-to-Bouncy Full Session 2×2'],
      ['active_clips_bangs_wink_2p', '🎀 Active Clips, Bangs Trim & Flat-Iron Wink 2×2'],
      ['active_breeze_lipbite_tousle_2p', '🌬️ Active Dryer Breeze, Lip-Bite & Tousle 2×2'],
      ['active_stool_mist_gaze_2p', '🪑 Active Low-Stool Cut, Mist & Seductive Gaze 2×2'],
      ['active_complete_romance_craft_2p', '✨ Active Complete Salon Romance & Craft 2×2'],
      ['active_clipper_nape_seduction_2p', '💈 Active Clipper Nape Buzz & Trimmer Ear Lineup 2×2'],
      ['active_undercut_buzz_seduction_2p', '🪒 Active Hidden Undercut Buzz & Foil Finish 2×2'],
      ['active_clipper_taper_seduction_2p', '⚡ Active Clipper-Over-Comb Taper & Sideburn Trimmer 2×2'],
      ['active_ste_clipper_blowout_2p', '🔥 Active Start-to-End Clipper, Trimmer & Blowout Tease 2×2'],
      ['active_scissor_clipper_full_2p', '✂️ Active Scissor Top + Clipper Taper Full Cut 2×2'],
      ['active_t_blade_lineup_2p', '💎 Active T-Blade Trimmer Lineup & Collarbone Trace 2×2'],
      ['active_stool_clipper_buzz_2p', '🪑 Active Low-Stool Clipper Buzz & Jawline Steadying 2×2'],
      ['active_six_clipper_trimmer_2p', '🎞️ 6-Panel Start-to-End Clipper, Trimmer, Razor & Seduction (2×3)'],
      ['active_clipper_flatiron_2p', '💨 Active Clipper Fade, Mist & Flat-Iron Gloss 2×2'],
      ['active_afterhours_clipper_2p', '🌙 Active After-Hours Clipper Buzz & Shoulder Brush 2×2']
    ] },
    { id: 'sexy_2p', label: '🔥 2-Person: Sexy & Seductive', items: [
      ['barber_client_flirt', '🔥 Barber & Client Flirty Chemistry 2×2'],
      ['cape_unfasten_flirt', '🤍 Cape Unfasten & Shoulder Brush 2×2'],
      ['tailcomb_jawline_flirt', '💇‍♀️ Tail-Comb Jawline & Whisper 2×2'],
      ['collarbone_duster_flirt', '✨ Collarbone Duster Trace 2×2'],
      ['chair_lean_collarbone_flirt', '🔥 Chair Lean & Collarbone Trace 2×2'],
      ['afterhours_chair_spin', '🌙 After-Hours Chair Spin & Whisper 2×2'],
      ['postcut_chai_mirror_flirt', '🥂 Post-Cut Chai & Mirror 2×2'],
      ['basin_flirty_eye_contact', '🚿 Basin Flirty Eye-Contact 2×2'],
      ['basin_scalp_massage_flirt', '💆‍♀️ Basin Scalp Massage & Gaze 2×2'],
      ['hot_towel_neck_tease', '♨️ Hot Towel & Jawline Whisper 2×2'],
      ['damp_strand_spin_flirt', '💧 Damp Strand Ear-Tuck & Spin 2×2'],
      ['dryer_breeze_flirt', '🌬️ Dryer Breeze & Eye Lock 2×2'],
      ['blowout_hair_toss_flirt', '💨 Blowout Hair-Toss & Mirror Laugh 2×2'],
      ['wet_to_dry_chemistry', '💫 Wet-to-Dry Barber Chemistry 2×2'],
      ['stool_seductive_tease', '💋 Stool Intimate & Seductive Tease 2×2'],
      ['stool_whisper_chintilt', '🪑 Low Stool Whisper & Chin-Tilt 2×2'],
      ['razor_tension_flirt', '🪒 Razor-Close Tension & Mirror 2×2'],
      ['midnight_private_cut_flirt', '🌙 Midnight Salon Private Cut 2×2'],
      ['dual_mirror_flirty_glance', '👀 Dual-Mirror Flirty Glance 2×2'],
      ['stool_basin_tease_flirt', '💋 2-Person Stool & Basin Tease 2×2'],
      ['curtain_bang_slide_flirt', '✂️ Curtain-Bang Slide Cut & Mirror Gaze 2×2'],
      ['eucalyptus_steam_champi_2p', '🧖‍♀️ Eucalyptus Steam & Champi Gaze 2×2'],
      ['nape_undercut_reveal_2p', '⚡ Hidden Nape Undercut & Cape Drop 2×2']
    ] },
    { id: 'solo_flirt', label: '💋 Solo Post-Cut Flirty & Seductive', items: [
      ['casual_seductive_reveal', 'Casual Seductive Selfie Collage'],
      ['flirty_wink_reveal', 'Flirty Candid Reveal Arc'],
      ['collarbone_sweep_tease', '💎 Collarbone Sweep & Lip-Bite 2×2'],
      ['mirror_lipbite_allure', '✨ Vanity Mirror Lash-Peek 2×2'],
      ['stool_legs_crossed_glam', '🪑 Low Stool Seductive Reveal 2×2'],
      ['damp_postwash_seduction', '💧 Damp Post-Wash Towel Slip 2×2'],
      ['bangs_peek_seduction', '👀 Curtain Bangs Peek & Finger-on-Lips 2×2'],
      ['six_frame_salon_seduction', '🎞️ 6-Frame Salon Seduction 2×3'],
      ['solo_sidesweep_tease', '🌸 Solo Post-Cut Side-Sweep & Collarbone 2×2'],
      ['solo_mirror_admirer', '✨ Solo Post-Cut Mirror Admirer 2×2'],
      ['solo_bangs_lash_peek', '🎀 Solo Post-Cut Bangs & Lash Peek 2×2'],
      ['solo_damp_towel_glow', '💧 Solo Post-Wash Towel & Damp Glow 2×2'],
      ['solo_stool_postcut_glam', '🪑 Solo Low Stool Post-Cut Glamour 2×2'],
      ['solo_dual_angle_postcut', '📸 Solo Dual-Angle Post-Cut Portrait 2×2'],
      ['solo_blowout_bounce', '💫 Solo Freshly Blown-Out Bounce 2×2'],
      ['solo_hime_kitty_reveal', '🐱 Solo Kitty Cut & Birkin Bangs Reveal 2×2'],
      ['solo_wet_glass_bob', '💎 Solo Wet-Look Glass Bob Editorial 2×2']
    ] },
    { id: 'shaving_barber', label: '💈 Shaving & Female Model as Barber', items: [
      ['shave_classic_hottowel_2p', '🧖‍♂️ Classic Hot-Towel & Straight-Razor Shave 2×2'],
      ['shave_straight_razor_cheek_2p', '🪒 Straight-Razor Cheek & Foil Jawline Shave 2×2'],
      ['shave_underarm_body_2p', '🫧 Warm Lather Underarm & Body Shave 2×2'],
      ['shave_nape_foil_clean_2p', '⚡ Nape Undercut & Foil Shaver Clean-Up 2×2'],
      ['female_barber_shave_2p', '👩🏻‍🔧 Female Barber: Straight-Razor Shave & Balm 2×2'],
      ['female_barber_fade_2p', '👩🏻‍🔧 Female Barber: Clipper Fade & Ear Trim 2×2'],
      ['female_barber_hottowel_2p', '👩🏻‍🔧 Female Barber: Hot Towel, Mist & Clipper-Over-Comb 2×2'],
      ['female_barber_scissor_2p', '👩🏻‍🔧 Female Barber: Wet Scissor Cut & Point-Cutting 2×2'],
      ['female_barber_beard_tint_2p', '👩🏻‍🔧 Female Barber: Beard/Root Tint & Lineup 2×2'],
      ['female_barber_razor_towel_2p', '👩🏻‍🔧 Female Barber: Hot Towel & Straight-Razor Combo 2×2'],
      ['female_barber_scissor_comb_2p', '👩🏻‍🔧 Female Barber: Classic Scissor-Over-Comb 2×2'],
      ['female_barber_skin_fade_2p', '👩🏻‍🔧 Female Barber: Skin-Fade Lineup Arc 2×2'],
      ['female_barber_alum_balm_2p', '👩🏻‍🔧 Female Barber: Alum Block & Cool Towel Finish 2×2'],
      ['female_barber_six_master', '👩🏻‍🔧 6-Panel Female Barber Master Session (2×3)']
    ] },
    { id: 'nape_undercut', label: '⚡ Nape Undercuts, Tapers & Razor Collages', items: [
      ['nape_taper_grad_2p', '⚡ Nape Taper & Scissor Graduation 2×2'],
      ['nape_triangle_undercut_2p', '🔺 Geometric Triangle Nape Undercut 2×2'],
      ['nape_razor_hottowel_2p', '🪒 Straight-Razor Nape & Hot Towel 2×2'],
      ['solo_nape_reveal_2x2', '✨ Solo High-Clipped Nape & Over-Shoulder Reveal 2×2'],
      ['female_barber_nape_2p', '👩🏻‍🔧 Female Barber: Crisp Nape Fade & Razor Line 2×2'],
      ['barber_nape_shave_lather_2p', '🪒 Male Barber: Badger Lather & Straight-Razor Nape Shave 2×2'],
      ['barber_nape_upward_razor_2p', '🪒 Male Barber: Hot Towel, Upward Nape Razor & Duster 2×2'],
      ['barber_nape_foil_shaver_2p', '⚡ Male Barber: T-Blade Edge, Dual-Foil Nape Shave & Balm 2×2'],
      ['barber_nape_behind_ear_razor_2p', '🪒 Male Barber: Behind-Ear & V-Nape Straight-Razor Sculpt 2×2']
    ] },
    { id: 'custom', label: '⚙️ Custom', items: [
      ['custom', '✦ Custom 4-Panel Selection (Individually Chosen Below)']
    ] }
  ];

  const salonCollageFlow = expandOpts(SALON_PRESET_GROUPS.flatMap(g => g.items.map(([v, l]) => [l, v, g.id])));

  const COLLAGE_PRESETS = {
    journey: ['consultation_chair', 'scissor_blunt_perimeter', 'side_profile_check', 'front_mirror_admire'],
    multi_angle: ['wide_shop_bustle', 'macro_hands_tools', 'side_profile_check', 'over_shoulder_mirror'],
    makeover_arc: ['consultation_chair', 'spray_misting', 'scissor_crown_layers', 'blowout_round_brush'],
    tool_craft: ['carbon_comb_parting', 'scissor_over_comb', 'razor_perimeter_nape', 'talcum_neck_duster'],
    wash_and_cut: ['shampoo_basin', 'spray_misting', 'scissor_blunt_perimeter', 'blowout_curved_ends'],
    dual_mirror: ['scissor_face_framing', 'talcum_neck_duster', 'handheld_mirror_reveal', 'front_mirror_admire'],
    precision_craft: ['carbon_comb_parting', 'macro_hands_tools', 'thinning_shears_bulk', 'over_shoulder_mirror'],
    grooming_shave: ['consultation_chair', 'armpit_shave', 'chest_hair_shave', 'front_mirror_admire'],
    barber_ritual: ['consultation_chai', 'chest_hair_shave', 'scissor_blunt_perimeter', 'post_shave_balm'],
    indian_champi_flow: ['comb_through_dry', 'scalp_massage_rinse', 'scissor_face_framing', 'front_mirror_admire'],
    glass_bob_transformation: ['spray_misting', 'scissor_blunt_perimeter', 'flat_iron_c_bevel', 'side_profile_check'],
    razor_sculpt_flow: ['sectioning_clips', 'feathering_razor_ends', 'foil_nape_shave', 'handheld_mirror_reveal'],
    backstage_editorial_flow: ['wide_shop_bustle', 'macro_hands_tools', 'diffuser_volume', 'barber_satisfied_finish'],
    close_sensory_macro: ['carbon_comb_parting', 'macro_hands_tools', 'duckbill_wave_set', 'talcum_neck_duster'],
    curly_dry_sculpt: ['cape_neck_strip', 'dry_curl_carving', 'channel_carving_crown', 'front_mirror_admire'],
    wet_veil_geometric_chop: ['comb_down_veil_soak', 'scissor_curtain_bangs', 'clip_release_drop', 'front_mirror_admire'],
    cape_sweep_cleanup: ['chair_hydraulic', 'cape_hair_dusting', 'paddle_cape_sweep', 'front_mirror_admire'],
    casual_seductive_reveal: ['postcut_leaning_smirk', 'postcut_arm_lift', 'postcut_coy_turn', 'postcut_playful_wink'],
    flirty_wink_reveal: ['front_mirror_admire', 'postcut_coy_turn', 'postcut_arm_lift', 'postcut_playful_wink'],
    butterfly_wet_to_blowout: ['spray_misting', 'twisted_butterfly_bangs', 'blowout_round_brush', 'front_mirror_admire'],
    precision_shears_razor: ['carbon_comb_parting', 'scissor_point_cutting', 'feathering_razor_ends', 'handheld_mirror_reveal'],
    stool_intimate_reveal: ['stool_barber_leaning', 'stool_scissor_close', 'stool_nape_intimate', 'front_mirror_admire'],
    barber_client_flirt: ['flirt_cape_collarbone', 'flirt_chair_whisper', 'flirt_chin_tilt_trim', 'flirt_mirror_fingers'],
    stool_seductive_tease: ['stool_barber_leaning', 'flirt_chair_whisper', 'stool_nape_intimate', 'flirt_mirror_fingers'],
    basin_flirty_eye_contact: ['flirt_basin_gaze', 'flirt_ear_tuck', 'flirt_hot_towel_whisper', 'flirt_chair_spin'],
    afterhours_chair_spin: ['flirt_chair_spin', 'flirt_chair_whisper', 'flirt_collarbone_ends', 'flirt_mirror_fingers'],
    hot_towel_neck_tease: ['flirt_hot_towel_whisper', 'flirt_ear_tuck', 'flirt_chin_tilt_trim', 'postcut_playful_wink'],
    blowout_hair_toss_flirt: ['flirt_collarbone_ends', 'flirt_blowout_laugh', 'flirt_mirror_fingers', 'postcut_playful_wink'],
    cape_unfasten_flirt: ['flirt_cape_collarbone', 'flirt_comb_cheek', 'flirt_mirror_fingers', 'flirt_cape_unfasten'],
    tailcomb_jawline_flirt: ['flirt_comb_cheek', 'flirt_chair_whisper', 'flirt_chin_tilt_trim', 'flirt_mirror_fingers'],
    collarbone_duster_flirt: ['flirt_collar_brush', 'flirt_ear_tuck', 'flirt_collarbone_ends', 'postcut_playful_wink'],
    dryer_breeze_flirt: ['flirt_dryer_breeze', 'flirt_blowout_laugh', 'flirt_mirror_fingers', 'flirt_cape_unfasten'],
    basin_scalp_massage_flirt: ['flirt_basin_gaze', 'scalp_massage_rinse', 'flirt_ear_tuck', 'flirt_hot_towel_whisper'],
    stool_whisper_chintilt: ['stool_barber_leaning', 'flirt_chair_whisper', 'flirt_chin_tilt_trim', 'flirt_cape_unfasten'],
    razor_tension_flirt: ['flirt_comb_cheek', 'stool_nape_intimate', 'flirt_collar_brush', 'flirt_mirror_fingers'],
    damp_strand_spin_flirt: ['stool_mist_close', 'flirt_ear_tuck', 'flirt_chair_spin', 'flirt_blowout_laugh'],
    chair_lean_collarbone_flirt: ['flirt_cape_collarbone', 'flirt_collarbone_ends', 'flirt_collar_brush', 'flirt_mirror_fingers'],
    midnight_private_cut_flirt: ['flirt_chair_spin', 'stool_scissor_close', 'flirt_hot_towel_whisper', 'flirt_cape_unfasten'],
    dual_mirror_flirty_glance: ['handheld_mirror_reveal', 'flirt_mirror_fingers', 'flirt_chin_tilt_trim', 'postcut_playful_wink'],
    wet_to_dry_chemistry: ['flirt_basin_gaze', 'stool_mist_close', 'flirt_dryer_breeze', 'flirt_blowout_laugh'],
    postcut_chai_mirror_flirt: ['consultation_chai', 'flirt_blowout_laugh', 'flirt_cape_unfasten', 'flirt_mirror_fingers'],
    stool_basin_tease_flirt: ['flirt_basin_gaze', 'stool_barber_leaning', 'flirt_comb_cheek', 'flirt_cape_unfasten'],
    active_bangs_trim_flirt: ['flirt_cape_collarbone', 'flirt_cape_clip_adjust', 'flirt_curtain_bangs_cut', 'flirt_mirror_bangs_check'],
    active_crown_layer_flirt: ['flirt_comb_cheek', 'flirt_layer_elevation', 'flirt_collarbone_ends', 'flirt_mirror_fingers'],
    active_shampoo_foam_flirt: ['flirt_shampoo_foam', 'flirt_ear_tuck', 'flirt_towel_turban_unwrap', 'flirt_dryer_breeze'],
    active_blowout_curl_flirt: ['flirt_towel_turban_unwrap', 'flirt_round_brush_curl', 'flirt_mirror_bangs_check', 'flirt_cape_unfasten'],
    active_cape_clip_flirt: ['flirt_cape_clip_adjust', 'flirt_chair_whisper', 'flirt_curtain_bangs_cut', 'flirt_mirror_fingers'],
    active_nape_razor_flirt: ['stool_barber_leaning', 'flirt_nape_shaver_close', 'flirt_hot_towel_whisper', 'flirt_collar_brush'],
    active_towel_unwrap_flirt: ['flirt_shampoo_foam', 'flirt_towel_turban_unwrap', 'flirt_round_brush_curl', 'flirt_blowout_laugh'],
    active_scissor_comb_flirt: ['flirt_comb_cheek', 'flirt_layer_elevation', 'flirt_chin_tilt_trim', 'flirt_collar_brush'],
    active_mirror_check_flirt: ['flirt_curtain_bangs_cut', 'flirt_mirror_bangs_check', 'handheld_mirror_reveal', 'flirt_cape_unfasten'],
    active_six_barber_craft_flirt: ['flirt_cape_clip_adjust', 'flirt_shampoo_foam', 'flirt_curtain_bangs_cut', 'flirt_mirror_bangs_check', 'flirt_round_brush_curl', 'flirt_cape_unfasten'],
    collarbone_sweep_tease: ['postcut_collarbone_sweep', 'postcut_mirror_lipbite', 'postcut_coy_turn', 'postcut_playful_wink'],
    mirror_lipbite_allure: ['postcut_mirror_lash_peek', 'postcut_mirror_lipbite', 'postcut_arm_lift', 'postcut_playful_wink'],
    stool_legs_crossed_glam: ['postcut_stool_lean', 'postcut_arm_lift', 'postcut_coy_turn', 'postcut_leaning_smirk'],
    damp_postwash_seduction: ['postcut_towel_slip', 'flirt_ear_tuck', 'postcut_collarbone_sweep', 'postcut_mirror_lash_peek'],
    bangs_peek_seduction: ['postcut_bangs_finger_lips', 'postcut_coy_turn', 'postcut_mirror_lipbite', 'postcut_playful_wink'],
    six_frame_salon_seduction: ['flirt_cape_collarbone', 'flirt_chair_whisper', 'flirt_chin_tilt_trim', 'flirt_mirror_fingers', 'flirt_collarbone_ends', 'flirt_cape_unfasten'],
    six_frame_salon_makeover: ['consultation_chair', 'spray_misting', 'scissor_blunt_perimeter', 'blowout_round_brush', 'side_profile_check', 'front_mirror_admire'],
    active_basin_wash_2p: ['shampoo_basin', 'flirt_shampoo_foam', 'scalp_massage_rinse', 'towel_turban_dry'],
    active_precision_cut_2p: ['spray_misting', 'carbon_comb_parting', 'scissor_blunt_perimeter', 'scissor_point_cutting'],
    active_razor_foil_2p: ['sectioning_clips', 'feathering_razor_ends', 'flirt_nape_shaver_close', 'talcum_neck_duster'],
    active_thermal_style_2p: ['flirt_towel_turban_unwrap', 'diffuser_volume', 'flat_iron_c_bevel', 'flirt_mirror_bangs_check'],
    active_champi_session_2p: ['comb_through_dry', 'scalp_massage_rinse', 'steam_towel_nape', 'flirt_layer_elevation'],
    active_blunt_bob_2p: ['spray_misting', 'carbon_comb_parting', 'scissor_blunt_perimeter', 'side_profile_check'],
    active_crown_elevation_2p: ['sectioning_clips', 'carbon_comb_parting', 'scissor_crown_layers', 'handheld_mirror_reveal'],
    active_basin_detangle_2p: ['shampoo_basin', 'scalp_massage_rinse', 'towel_turban_dry', 'comb_through_dry'],
    active_fringe_pointcut_2p: ['spray_misting', 'flirt_curtain_bangs_cut', 'flirt_ear_tuck', 'flirt_mirror_bangs_check'],
    active_silk_press_2p: ['comb_through_dry', 'flat_iron_c_bevel', 'flirt_collarbone_ends', 'front_mirror_admire'],
    active_diffuser_scrunch_2p: ['flirt_towel_turban_unwrap', 'diffuser_volume', 'flirt_dryer_breeze', 'front_mirror_admire'],
    active_nape_cleanup_2p: ['sectioning_clips', 'razor_perimeter_nape', 'flirt_nape_shaver_close', 'talcum_neck_duster'],
    active_wave_setting_2p: ['sectioning_clips', 'duckbill_wave_set', 'flirt_dryer_breeze', 'front_mirror_admire'],
    active_slide_framing_2p: ['flirt_comb_cheek', 'scissor_face_framing', 'flirt_collarbone_ends', 'handheld_mirror_reveal'],
    active_texture_thinning_2p: ['carbon_comb_parting', 'thinning_shears_bulk', 'feathering_razor_ends', 'talcum_neck_duster'],
    active_steam_therapy_2p: ['flirt_shampoo_foam', 'scalp_massage_rinse', 'steam_towel_nape', 'flirt_towel_turban_unwrap'],
    active_classic_scissor_comb_2p: ['flirt_cape_collarbone', 'comb_through_dry', 'scissor_over_comb', 'talcum_neck_duster'],
    active_dual_mirror_inspect_2p: ['scissor_blunt_perimeter', 'side_profile_check', 'handheld_mirror_reveal', 'barber_satisfied_finish'],
    active_stool_taper_2p: ['stool_mist_close', 'stool_scissor_close', 'flirt_nape_shaver_close', 'talcum_neck_duster'],
    active_volume_roundbrush_2p: ['sectioning_clips', 'flirt_round_brush_curl', 'flirt_curtain_bangs_cut', 'flirt_mirror_bangs_check'],
    active_butterfly_layers_2p: ['spray_misting', 'twisted_butterfly_bangs', 'flirt_round_brush_curl', 'blowout_curved_ends'],
    active_double_cleanse_2p: ['shampoo_basin', 'flirt_shampoo_foam', 'scalp_massage_rinse', 'steam_towel_nape'],
    active_feather_taper_2p: ['spray_misting', 'feathering_razor_ends', 'flirt_collarbone_ends', 'talcum_neck_duster'],
    active_lineup_foil_2p: ['carbon_comb_parting', 'foil_nape_shave', 'razor_perimeter_nape', 'handheld_mirror_reveal'],
    active_chai_to_cut_2p: ['consultation_chai', 'flirt_cape_collarbone', 'scissor_blunt_perimeter', 'front_mirror_admire'],
    active_mist_and_trim_2p: ['stool_mist_close', 'scissor_point_cutting', 'flirt_comb_cheek', 'flirt_mirror_bangs_check'],
    active_cape_cleanup_2p: ['scissor_point_cutting', 'talcum_neck_duster', 'flirt_collar_brush', 'flirt_cape_unfasten'],
    active_section_layering_2p: ['sectioning_clips', 'scissor_crown_layers', 'scissor_face_framing', 'blowout_round_brush'],
    active_wet_to_sleek_2p: ['flirt_towel_turban_unwrap', 'comb_through_dry', 'flat_iron_c_bevel', 'front_mirror_admire'],
    active_master_craft_2p: ['consultation_chair', 'scissor_over_comb', 'flirt_nape_shaver_close', 'barber_satisfied_finish'],
    active_ste_mist_cut_flirt_2p: ['active_flirt_cape_lean', 'active_flirt_mist_gaze', 'active_flirt_wet_cut_cape', 'active_flirt_wet_comb_back'],
    active_ste_wash_dry_flirt_2p: ['active_flirt_basin_armrest', 'active_flirt_wet_comb_back', 'active_flirt_blowdry_arch', 'active_flirt_coolshot_toss'],
    active_ste_full_cut_tease_2p: ['active_flirt_mist_collarbone', 'active_flirt_bangs_lash_peek', 'active_flirt_razor_collarbone', 'active_flirt_rear_mirror_smirk'],
    active_ste_six_panel_seduction_2p: ['active_flirt_cape_lean', 'active_flirt_mist_gaze', 'active_flirt_bangs_lash_peek', 'active_flirt_blowdry_arch', 'active_flirt_duster_shoulder', 'active_flirt_rear_mirror_smirk'],
    active_mist_seduction_2p: ['active_flirt_mist_gaze', 'active_flirt_mist_collarbone', 'active_flirt_wet_comb_back', 'active_flirt_bangs_lash_peek'],
    active_blowdry_seduction_2p: ['flirt_towel_turban_unwrap', 'active_flirt_blowdry_arch', 'active_flirt_brush_wrist_touch', 'active_flirt_coolshot_toss'],
    active_nape_razor_seduction_2p: ['active_flirt_nape_arch_cut', 'active_flirt_razor_collarbone', 'active_flirt_duster_shoulder', 'active_flirt_rear_mirror_smirk'],
    active_flatiron_wink_2p: ['active_flirt_blowdry_arch', 'active_flirt_flatiron_wink', 'active_flirt_duster_shoulder', 'active_flirt_final_tousle'],
    active_basin_steam_seduction_2p: ['active_flirt_basin_armrest', 'flirt_shampoo_foam', 'active_flirt_steam_unwrap', 'active_flirt_wet_comb_back'],
    active_bangs_wrist_seduction_2p: ['active_flirt_mist_gaze', 'active_flirt_bangs_lash_peek', 'active_flirt_brush_wrist_touch', 'active_flirt_final_tousle'],
    active_diffuser_seduction_2p: ['flirt_towel_turban_unwrap', 'active_flirt_diffuser_gaze', 'active_flirt_coolshot_toss', 'active_flirt_final_tousle'],
    active_cape_collarbone_seduction_2p: ['active_flirt_cape_lean', 'active_flirt_wet_cut_cape', 'active_flirt_razor_collarbone', 'active_flirt_duster_shoulder'],
    active_bob_chop_seduction_2p: ['active_flirt_mist_collarbone', 'active_flirt_wet_cut_cape', 'active_flirt_flatiron_wink', 'active_flirt_rear_mirror_smirk'],
    active_steam_mist_blowout_2p: ['active_flirt_steam_unwrap', 'active_flirt_mist_gaze', 'active_flirt_blowdry_arch', 'active_flirt_coolshot_toss'],
    active_scissor_shoulder_2p: ['active_flirt_cape_lean', 'active_flirt_nape_arch_cut', 'active_flirt_duster_shoulder', 'active_flirt_final_tousle'],
    active_soaked_to_bouncy_2p: ['active_flirt_basin_armrest', 'active_flirt_mist_collarbone', 'active_flirt_brush_wrist_touch', 'active_flirt_coolshot_toss'],
    active_clips_bangs_wink_2p: ['flirt_cape_clip_adjust', 'active_flirt_bangs_lash_peek', 'active_flirt_flatiron_wink', 'active_flirt_rear_mirror_smirk'],
    active_breeze_lipbite_tousle_2p: ['active_flirt_mist_collarbone', 'flirt_dryer_breeze', 'active_flirt_brush_wrist_touch', 'active_flirt_final_tousle'],
    active_stool_mist_gaze_2p: ['stool_mist_close', 'active_flirt_nape_arch_cut', 'active_flirt_steam_unwrap', 'active_flirt_rear_mirror_smirk'],
    active_complete_romance_craft_2p: ['active_flirt_basin_armrest', 'active_flirt_bangs_lash_peek', 'active_flirt_blowdry_arch', 'active_flirt_final_tousle'],
    active_clipper_nape_seduction_2p: ['active_flirt_cape_lean', 'active_flirt_clipper_nape', 'active_flirt_trimmer_ear', 'active_flirt_clipper_brushoff'],
    active_undercut_buzz_seduction_2p: ['active_flirt_clipper_guard', 'active_flirt_undercut_buzz', 'active_flirt_foil_jaw', 'active_flirt_rear_mirror_smirk'],
    active_clipper_taper_seduction_2p: ['active_flirt_clipper_comb', 'active_flirt_trimmer_sideburn', 'active_flirt_duster_shoulder', 'active_flirt_final_tousle'],
    active_ste_clipper_blowout_2p: ['active_flirt_mist_gaze', 'active_flirt_clipper_nape', 'active_flirt_trimmer_ear', 'active_flirt_coolshot_toss'],
    active_scissor_clipper_full_2p: ['active_flirt_wet_cut_cape', 'active_flirt_clipper_comb', 'active_flirt_trimmer_sideburn', 'active_flirt_rear_mirror_smirk'],
    active_t_blade_lineup_2p: ['active_flirt_trimmer_ear', 'active_flirt_trimmer_sideburn', 'active_flirt_foil_jaw', 'active_flirt_clipper_brushoff'],
    active_stool_clipper_buzz_2p: ['stool_mist_close', 'active_flirt_clipper_nape', 'active_flirt_foil_jaw', 'active_flirt_rear_mirror_smirk'],
    active_six_clipper_trimmer_2p: ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'active_flirt_trimmer_ear', 'active_flirt_foil_jaw', 'active_flirt_clipper_brushoff', 'active_flirt_rear_mirror_smirk'],
    active_clipper_flatiron_2p: ['active_flirt_clipper_comb', 'active_flirt_mist_collarbone', 'active_flirt_flatiron_wink', 'active_flirt_final_tousle'],
    active_afterhours_clipper_2p: ['flirt_chair_spin', 'active_flirt_undercut_buzz', 'active_flirt_clipper_brushoff', 'flirt_cape_unfasten'],
    solo_sidesweep_tease: ['side_profile_check', 'postcut_collarbone_sweep', 'postcut_coy_turn', 'postcut_playful_wink'],
    solo_mirror_admirer: ['front_mirror_admire', 'postcut_mirror_lipbite', 'postcut_arm_lift', 'postcut_playful_wink'],
    solo_bangs_lash_peek: ['postcut_bangs_finger_lips', 'postcut_mirror_lash_peek', 'postcut_coy_turn', 'postcut_leaning_smirk'],
    solo_damp_towel_glow: ['postcut_towel_slip', 'towel_turban_dry', 'postcut_collarbone_sweep', 'postcut_playful_wink'],
    solo_stool_postcut_glam: ['postcut_stool_lean', 'postcut_mirror_lipbite', 'postcut_arm_lift', 'postcut_playful_wink'],
    solo_dual_angle_postcut: ['side_profile_check', 'postcut_leaning_smirk', 'postcut_arm_lift', 'postcut_coy_turn'],
    solo_blowout_bounce: ['blowout_curved_ends', 'front_mirror_admire', 'postcut_collarbone_sweep', 'postcut_playful_wink'],
    curtain_bang_slide_flirt: ['flirt_comb_cheek', 'flirt_curtain_bangs_cut', 'flirt_ear_tuck', 'postcut_playful_wink'],
    eucalyptus_steam_champi_2p: ['stool_mist_close', 'scalp_massage_rinse', 'flirt_hot_towel_whisper', 'front_mirror_admire'],
    nape_undercut_reveal_2p: ['flirt_cape_clip_adjust', 'foil_nape_shave', 'nape_finger_velvet_trace', 'flirt_cape_unfasten'],
    solo_hime_kitty_reveal: ['flirt_mirror_bangs_check', 'flirt_ear_tuck', 'blowout_curved_ends', 'postcut_playful_wink'],
    solo_wet_glass_bob: ['stool_mist_close', 'flirt_ear_tuck', 'flirt_collarbone_ends', 'front_mirror_admire'],
    nape_taper_grad_2p: ['flirt_cape_clip_adjust', 'active_flirt_nape_arch_cut', 'active_flirt_foil_jaw', 'active_flirt_rear_mirror_smirk'],
    nape_triangle_undercut_2p: ['flirt_cape_clip_adjust', 'active_flirt_undercut_buzz', 'nape_triangle_carve', 'nape_finger_velvet_trace'],
    nape_razor_hottowel_2p: ['active_flirt_clipper_nape', 'razor_perimeter_nape', 'nape_hot_towel_press', 'active_flirt_duster_shoulder'],
    solo_nape_reveal_2x2: ['flirt_cape_clip_adjust', 'nape_double_mirror_reveal', 'nape_finger_velvet_trace', 'postcut_playful_wink'],
    female_barber_nape_2p: ['active_flirt_clipper_guard', 'active_flirt_trimmer_ear', 'razor_perimeter_nape', 'active_flirt_clipper_brushoff'],
    barber_nape_shave_lather_2p: ['flirt_cape_clip_adjust', 'barber_nape_lather_brush', 'barber_nape_razor_glide', 'barber_nape_shave_balm'],
    barber_nape_upward_razor_2p: ['nape_hot_towel_press', 'barber_nape_lather_brush', 'barber_nape_razor_glide', 'active_flirt_duster_shoulder'],
    barber_nape_foil_shaver_2p: ['flirt_cape_clip_adjust', 'active_flirt_trimmer_ear', 'active_flirt_foil_jaw', 'barber_nape_shave_balm'],
    barber_nape_behind_ear_razor_2p: ['barber_nape_behind_ear_razor', 'barber_nape_razor_glide', 'flirt_nape_shaver_close', 'active_flirt_rear_mirror_smirk'],
    shave_classic_hottowel_2p: ['steam_towel_nape', 'chest_hair_shave', 'razor_perimeter_nape', 'post_shave_balm'],
    shave_straight_razor_cheek_2p: ['active_flirt_steam_unwrap', 'active_flirt_razor_collarbone', 'foil_nape_shave', 'post_shave_balm'],
    shave_underarm_body_2p: ['steam_towel_nape', 'armpit_shave', 'body_hair_shave', 'post_shave_balm'],
    shave_nape_foil_clean_2p: ['active_flirt_cape_lean', 'active_flirt_undercut_buzz', 'active_flirt_foil_jaw', 'active_flirt_duster_shoulder'],
    female_barber_shave_2p: ['active_flirt_steam_unwrap', 'active_flirt_razor_collarbone', 'foil_nape_shave', 'post_shave_balm'],
    female_barber_fade_2p: ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'active_flirt_trimmer_ear', 'active_flirt_clipper_brushoff'],
    female_barber_hottowel_2p: ['steam_towel_nape', 'active_flirt_mist_gaze', 'active_flirt_clipper_comb', 'barber_satisfied_finish'],
    female_barber_scissor_2p: ['consultation_chair', 'active_flirt_wet_cut_cape', 'scissor_point_cutting', 'barber_satisfied_finish'],
    // --- New Classic & Craft ---
    bridal_festive_blowout: ['spray_misting', 'blowout_round_brush', 'bridal_festive_pinset', 'front_mirror_admire'],
    wolf_cut_razor_shatter: ['sectioning_clips', 'feathering_razor_ends', 'diffuser_volume', 'front_mirror_admire'],
    pixie_big_chop_arc: ['consultation_chair', 'scissor_blunt_perimeter', 'nape_triangle_carve', 'front_mirror_admire'],
    curtain_bangs_refresh: ['spray_misting', 'scissor_curtain_bangs', 'blowout_curved_ends', 'front_mirror_admire'],
    luxury_bounce_series: ['shampoo_basin', 'blowout_round_brush', 'blowout_curved_ends', 'front_mirror_admire'],
    six_frame_undercut_taper: ['flirt_cape_clip_adjust', 'active_flirt_undercut_buzz', 'nape_triangle_carve', 'active_flirt_foil_jaw', 'nape_hot_towel_press', 'nape_double_mirror_reveal'],
    // --- New Coloring, Gloss & Spa ---
    balayage_foil_arc: ['carbon_comb_parting', 'color_foil_balayage', 'color_foil_check', 'front_mirror_admire'],
    root_touchup_journey: ['consultation_chair', 'color_root_touchup', 'color_basin_gloss', 'front_mirror_admire'],
    basin_gloss_reset: ['shampoo_basin', 'color_basin_gloss', 'color_steamer_hood', 'blowout_curved_ends'],
    steamer_mask_ritual: ['spa_scalp_detox', 'spa_champi_oil', 'color_steamer_hood', 'front_mirror_admire'],
    bleach_lift_studio: ['sectioning_clips', 'color_foil_balayage', 'color_foil_check', 'color_basin_gloss'],
    keratin_smooth_arc: ['shampoo_basin', 'blowout_round_brush', 'color_keratin_seal', 'front_mirror_admire'],
    scalp_detox_champi: ['spa_scalp_detox', 'spa_champi_oil', 'scalp_massage_rinse', 'front_mirror_admire'],
    color_to_blowout_reveal: ['color_root_touchup', 'color_basin_gloss', 'blowout_round_brush', 'front_mirror_admire'],
    festive_spa_glow: ['color_steamer_hood', 'color_basin_gloss', 'blowout_curved_ends', 'bridal_festive_pinset'],
    six_panel_color_makeover: ['consultation_chair', 'color_foil_balayage', 'color_foil_check', 'color_basin_gloss', 'color_keratin_seal', 'front_mirror_admire'],
    // --- New Editorial, Monsoon & After-Hours ---
    monsoon_window_chai: ['spray_misting', 'scissor_blunt_perimeter', 'mood_monsoon_chai', 'front_mirror_admire'],
    neon_afterhours_fade: ['mood_neon_afterhours', 'active_flirt_clipper_nape', 'razor_perimeter_nape', 'front_mirror_admire'],
    golden_courtyard_trim: ['mood_courtyard_golden', 'scissor_blunt_perimeter', 'side_profile_check', 'front_mirror_admire'],
    bw_barbershop_study: ['mood_bw_barbershop', 'macro_hands_tools', 'scissor_over_comb', 'side_profile_check'],
    penthouse_blowout_suite: ['shampoo_basin', 'blowout_round_brush', 'mood_penthouse_blowout', 'front_mirror_admire'],
    sunday_morning_quiet_trim: ['consultation_chair', 'dry_curl_carving', 'talcum_neck_duster', 'mood_monsoon_chai'],
    mirrorless_studio_sculpt: ['mood_mirrorless_studio', 'scissor_point_cutting', 'side_profile_check', 'front_mirror_admire'],
    backstage_editorial_prep: ['mood_backstage_prep', 'sectioning_clips', 'diffuser_volume', 'front_mirror_admire'],
    lowkey_silhouette_cut: ['mood_neon_afterhours', 'feathering_razor_ends', 'side_profile_check', 'front_mirror_admire'],
    six_panel_day_in_shop: ['mood_courtyard_golden', 'consultation_chair', 'scissor_blunt_perimeter', 'shampoo_basin', 'mood_monsoon_chai', 'mood_neon_afterhours'],
    // --- New Female Barber Grooming ---
    female_barber_beard_tint_2p: ['consultation_chair', 'barber_beard_tint_brush', 'active_flirt_trimmer_ear', 'barber_satisfied_finish'],
    female_barber_razor_towel_2p: ['nape_hot_towel_press', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'barber_satisfied_finish'],
    female_barber_scissor_comb_2p: ['spray_misting', 'scissor_over_comb', 'active_flirt_trimmer_ear', 'barber_satisfied_finish'],
    female_barber_skin_fade_2p: ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'active_flirt_foil_jaw', 'barber_alum_towel_finish'],
    female_barber_alum_balm_2p: ['active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'post_shave_balm', 'barber_satisfied_finish'],
    female_barber_six_master: ['consultation_chair', 'nape_hot_towel_press', 'active_flirt_clipper_nape', 'scissor_over_comb', 'barber_alum_towel_finish', 'barber_satisfied_finish']
  };

  // --- Limitless Matrix Presets (+164 curated arcs across triptychs, cut-specific, eras/weather, master barber, color/spa & 6-panel sheets) ---
  const SL_MATRIX_GROUPS = [
    { id: 'salon_triptychs', label: '🎬 1×3 Salon Triptych Series (40 Arcs)', items: [
      ['trip_prep_cut_reveal', '1×3 Prep → Cut → Mirror Reveal', ['consultation_chair', 'scissor_blunt_perimeter', 'front_mirror_admire']],
      ['trip_wash_cut_blow', '1×3 Basin Wash → Cut → Blowout', ['shampoo_basin', 'scissor_crown_layers', 'blowout_round_brush']],
      ['trip_mist_bob_profile', '1×3 Mist → French Bob → Profile', ['spray_misting', 'cut_french_bob_chin', 'side_profile_check']],
      ['trip_lather_razor_balm', '1×3 Lather → Straight Razor → Balm', ['barber_nape_lather_brush', 'barber_nape_razor_glide', 'barber_nape_shave_balm']],
      ['trip_strop_shave_alum', '1×3 Leather Strop → Shave → Alum', ['tool_leather_strop', 'barber_nape_razor_glide', 'barber_alum_towel_finish']],
      ['trip_foil_check_gloss', '1×3 Foil Paint → Check → Gloss Shine', ['color_foil_balayage', 'color_foil_check', 'color_gloss_inspect']],
      ['trip_root_gloss_blow', '1×3 Root Brush → Gloss → Blowout', ['color_root_touchup', 'color_basin_gloss', 'blowout_curved_ends']],
      ['trip_detox_oil_steam', '1×3 Detox → Oil Pour → Steamer', ['spa_scalp_detox', 'spa_champi_oil', 'color_steamer_hood']],
      ['trip_pixie_taper_spin', '1×3 Pixie Cut → Taper → Chair Spin', ['cut_pixie_crown', 'active_flirt_trimmer_ear', 'tool_chair_spin_reveal']],
      ['trip_wolf_diff_mirror', '1×3 Wolf Razor → Diffuser → Reveal', ['cut_wolf_faceframe', 'cut_curl_diffuser', 'front_mirror_admire']],
      ['trip_butterfly_blow_wink', '1×3 Butterfly Wings → Blowout → Wink', ['cut_butterfly_wings', 'blowout_round_brush', 'postcut_playful_wink']],
      ['trip_hime_press_check', '1×3 Hime Slice → Silk Press → Profile', ['cut_hime_slice', 'cut_silk_press', 'side_profile_check']],
      ['trip_micro_bangs_smirk', '1×3 Micro-Bangs → Comb → Mirror', ['cut_micro_bangs', 'side_profile_check', 'postcut_mirror_lipbite']],
      ['trip_birkin_tuck_smile', '1×3 Birkin Bangs → Ear Tuck → Reveal', ['cut_birkin_bangs', 'flirt_ear_tuck', 'front_mirror_admire']],
      ['trip_italian_bob_gloss', '1×3 Italian Bob → Gloss → Admire', ['cut_italian_bob_curve', 'color_gloss_inspect', 'front_mirror_admire']],
      ['trip_ucut_duster_back', '1×3 U-Cut Layers → Duster → Rear View', ['cut_ucut_back', 'talcum_neck_duster', 'nape_double_mirror_reveal']],
      ['trip_vcut_razor_check', '1×3 V-Cut → Feather Ends → Rear', ['cut_vcut_back', 'feathering_razor_ends', 'nape_double_mirror_reveal']],
      ['trip_undercut_foil_trace', '1×3 Triangle Buzz → Foil → Trace', ['nape_triangle_carve', 'active_flirt_foil_jaw', 'nape_finger_velvet_trace']],
      ['trip_towel_turb_dry', '1×3 Turban Wrap → Blowout → Bounce', ['spa_towel_turban', 'blowout_round_brush', 'postcut_collarbone_sweep']],
      ['trip_keratin_seal_shine', '1×3 Wash → Keratin Seal → Shine', ['spa_bond_mask', 'color_keratin_seal', 'color_gloss_inspect']],
      ['trip_champi_rinse_chai', '1×3 Champi Oil → Cold Rinse → Chai', ['spa_champi_oil', 'spa_cold_rinse', 'mood_monsoon_chai']],
      ['trip_monsoon_trim_chai', '1×3 Mist → Trim → Rainy Chai', ['spray_misting', 'scissor_blunt_perimeter', 'mood_monsoon_chai']],
      ['trip_neon_fade_line', '1×3 Neon Shop → Fade → Razor Line', ['mood_neon_afterhours', 'cut_fade_blend_sight', 'razor_perimeter_nape']],
      ['trip_courtyard_cut_sun', '1×3 Courtyard → Cut → Golden Profile', ['mood_courtyard_golden', 'scissor_point_cutting', 'side_profile_check']],
      ['trip_bw_tools_cut', '1×3 B&W Shop → Shears → Profile', ['mood_bw_barbershop', 'scissor_over_comb', 'side_profile_check']],
      ['trip_1950s_snap_cut', '1×3 1950s Chair → Cape Snap → Cut', ['era_1950s_chrome', 'tool_cape_snap', 'scissor_blunt_perimeter']],
      ['trip_1970s_lather_shave', '1×3 1970s Teak → Scuttle → Shave', ['era_1970s_teak', 'tool_scuttle_lather', 'barber_nape_razor_glide']],
      ['trip_paris_cut_reveal', '1×3 Parisian Salon → Bob → Mirror', ['era_parisian_molding', 'cut_french_bob_chin', 'front_mirror_admire']],
      ['trip_tokyo_bixie_clean', '1×3 Tokyo Concrete → Bixie → Profile', ['era_tokyo_minimal', 'cut_bixie_nape', 'side_profile_check']],
      ['trip_backstage_pin_go', '1×3 Backstage → Pin-Set → Reveal', ['mood_backstage_prep', 'bridal_festive_pinset', 'front_mirror_admire']],
      ['trip_solo_cape_spin', '1×3 Solo Cape → Hair Toss → Wink', ['consultation_chair', 'tool_chair_spin_reveal', 'postcut_playful_wink']],
      ['trip_flirt_cape_whisp', '1×3 Cape Snap → Whisper → Mirror', ['tool_cape_snap', 'flirt_chair_whisper', 'flirt_mirror_fingers']],
      ['trip_brow_trim_smile', '1×3 Brow Shavette → Duster → Smile', ['groom_brow_shavette', 'talcum_neck_duster', 'front_mirror_admire']],
      ['trip_fb_fade_blend', '1×3 Female Barber: Fade → Blend → Done', ['active_flirt_clipper_nape', 'cut_fade_blend_sight', 'barber_satisfied_finish']],
      ['trip_fb_tint_line', '1×3 Female Barber: Tint → Trim → Done', ['barber_beard_tint_brush', 'active_flirt_trimmer_ear', 'barber_satisfied_finish']],
      ['trip_fb_strop_razor', '1×3 Female Barber: Strop → Shave → Alum', ['tool_leather_strop', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish']],
      ['trip_fb_towel_comb', '1×3 Female Barber: Towel → Over-Comb → Done', ['nape_hot_towel_press', 'scissor_over_comb', 'barber_satisfied_finish']],
      ['trip_curl_detang_diff', '1×3 Paddle Brush → Bond Mask → Diffuser', ['spa_paddle_brush', 'spa_bond_mask', 'cut_curl_diffuser']],
      ['trip_steam_press_gloss', '1×3 Steam Comb → Silk Press → Shine', ['spa_steam_infusion', 'cut_silk_press', 'color_gloss_inspect']],
      ['trip_festive_braid_pin', '1×3 Wash → Festive Braid → Pin-Set', ['shampoo_basin', 'cut_festive_braid', 'bridal_festive_pinset']]
    ] },
    { id: 'cut_specific', label: '💇‍♀️ Cut-Specific Transformations (28 Arcs)', items: [
      ['cut_french_bob_2x2', 'French Bob Precision Arc 2×2', ['spray_misting', 'cut_french_bob_chin', 'side_profile_check', 'front_mirror_admire']],
      ['cut_pixie_transform_2x2', 'Gamine Pixie Big-Chop 2×2', ['consultation_chair', 'cut_pixie_crown', 'active_flirt_trimmer_ear', 'front_mirror_admire']],
      ['cut_wolf_sculpt_2x2', 'Textured Wolf-Cut Sculpt 2×2', ['sectioning_clips', 'cut_wolf_faceframe', 'diffuser_volume', 'front_mirror_admire']],
      ['cut_butterfly_2x2', 'Butterfly Layers Signature 2×2', ['spray_misting', 'cut_butterfly_wings', 'blowout_round_brush', 'front_mirror_admire']],
      ['cut_hime_editorial_2x2', 'Hime Blunt Geometry 2×2', ['carbon_comb_parting', 'cut_hime_slice', 'cut_silk_press', 'side_profile_check']],
      ['cut_italian_bob_2x2', 'Italian Bob Lush Curve 2×2', ['shampoo_basin', 'cut_italian_bob_curve', 'color_gloss_inspect', 'front_mirror_admire']],
      ['cut_micro_bangs_2x2', 'Bold Micro-Bangs Study 2×2', ['spray_misting', 'cut_micro_bangs', 'side_profile_check', 'front_mirror_admire']],
      ['cut_birkin_bangs_2x2', 'Airy Birkin Bangs Refresh 2×2', ['consultation_chair', 'cut_birkin_bangs', 'blowout_curved_ends', 'front_mirror_admire']],
      ['cut_ucut_long_2x2', 'U-Cut Long Layers Flow 2×2', ['carbon_comb_parting', 'cut_ucut_back', 'blowout_round_brush', 'nape_double_mirror_reveal']],
      ['cut_vcut_feather_2x2', 'V-Cut Feathered Cascade 2×2', ['spray_misting', 'cut_vcut_back', 'feathering_razor_ends', 'nape_double_mirror_reveal']],
      ['cut_bixie_taper_2x2', 'Soft Bixie Taper Arc 2×2', ['cut_bixie_nape', 'scissor_over_comb', 'talcum_neck_duster', 'side_profile_check']],
      ['cut_curly_diff_2x2', 'Curly Dry-Cut & Diffuser 2×2', ['dry_curl_carving', 'spa_bond_mask', 'cut_curl_diffuser', 'front_mirror_admire']],
      ['cut_silk_press_2x2', 'Silk Press Glass Finish 2×2', ['shampoo_basin', 'blowout_round_brush', 'cut_silk_press', 'color_gloss_inspect']],
      ['cut_festive_braid_2x2', 'Festive Braid & Pin-Set 2×2', ['spa_paddle_brush', 'cut_festive_braid', 'bridal_festive_pinset', 'front_mirror_admire']],
      ['cut_blunt_lob_2x2', 'Sharp Collarbone Lob 2×2', ['tool_cape_snap', 'scissor_blunt_perimeter', 'flat_iron_c_bevel', 'front_mirror_admire']],
      ['cut_hidden_nape_2x2', 'Hidden Nape Undercut 2×2', ['flirt_cape_clip_adjust', 'nape_triangle_carve', 'cut_fade_blend_sight', 'nape_double_mirror_reveal']],
      ['cut_temple_fade_2x2', 'Crisp Temple Fade Arc 2×2', ['active_flirt_clipper_guard', 'cut_fade_blend_sight', 'active_flirt_trimmer_ear', 'barber_satisfied_finish']],
      ['cut_shag_razor_2x2', '70s Shag Razor Shatter 2×2', ['sectioning_clips', 'feathering_razor_ends', 'cut_birkin_bangs', 'front_mirror_admire']],
      ['cut_curtain_frame_2x2', 'Curtain Bangs Face-Frame 2×2', ['spray_misting', 'scissor_curtain_bangs', 'blowout_curved_ends', 'front_mirror_admire']],
      ['cut_gloss_bob_2x2', 'Wet-to-Gloss Bob Reset 2×2', ['shampoo_basin', 'cut_french_bob_chin', 'color_basin_gloss', 'color_gloss_inspect']],
      ['cut_french_bob_2x3', '6-Panel French Bob Story 2×3', ['consultation_chair', 'spray_misting', 'cut_french_bob_chin', 'blowout_curved_ends', 'side_profile_check', 'front_mirror_admire']],
      ['cut_butterfly_2x3', '6-Panel Butterfly Transformation 2×3', ['consultation_chair', 'shampoo_basin', 'cut_butterfly_wings', 'blowout_round_brush', 'side_profile_check', 'front_mirror_admire']],
      ['cut_pixie_2x3', '6-Panel Pixie Big-Chop Proof 2×3', ['consultation_chair', 'tool_cape_snap', 'cut_pixie_crown', 'cut_bixie_nape', 'talcum_neck_duster', 'tool_chair_spin_reveal']],
      ['cut_wolf_2x3', '6-Panel Wolf-Cut Razor Proof 2×3', ['sectioning_clips', 'cut_wolf_faceframe', 'feathering_razor_ends', 'cut_curl_diffuser', 'side_profile_check', 'front_mirror_admire']],
      ['cut_hime_2x3', '6-Panel Hime Glass Proof 2×3', ['consultation_chair', 'carbon_comb_parting', 'cut_hime_slice', 'cut_silk_press', 'color_gloss_inspect', 'side_profile_check']],
      ['cut_curls_2x3', '6-Panel Curly Reset & Sculpt 2×3', ['spa_paddle_brush', 'dry_curl_carving', 'spa_bond_mask', 'spa_cold_rinse', 'cut_curl_diffuser', 'front_mirror_admire']],
      ['cut_vcut_2x3', '6-Panel Feathered V-Cut Sheet 2×3', ['consultation_chair', 'spray_misting', 'cut_vcut_back', 'blowout_round_brush', 'nape_double_mirror_reveal', 'front_mirror_admire']],
      ['cut_bixie_2x3', '6-Panel Bixie Taper Sheet 2×3', ['consultation_chair', 'cut_pixie_crown', 'cut_bixie_nape', 'scissor_over_comb', 'talcum_neck_duster', 'front_mirror_admire']]
    ] },
    { id: 'weather_era_mood', label: '🌍 Eras, Weather & Shop Vibes (24 Arcs)', items: [
      ['era_1950s_classic_2x2', '1950s Chrome Barbershop Classic 2×2', ['era_1950s_chrome', 'tool_cape_snap', 'scissor_over_comb', 'tool_chair_spin_reveal']],
      ['era_1970s_irani_2x2', '1970s Teak Irani Barbershop 2×2', ['era_1970s_teak', 'tool_scuttle_lather', 'scissor_blunt_perimeter', 'mood_monsoon_chai']],
      ['era_paris_boiserie_2x2', 'Parisian Haussmann Atelier 2×2', ['era_parisian_molding', 'cut_french_bob_chin', 'blowout_curved_ends', 'front_mirror_admire']],
      ['era_tokyo_zen_2x2', 'Tokyo Concrete Zen Salon 2×2', ['era_tokyo_minimal', 'cut_hime_slice', 'cut_silk_press', 'side_profile_check']],
      ['mood_rainy_morning_2x2', 'Rainy Morning Glass Cut 2×2', ['mood_monsoon_chai', 'spray_misting', 'scissor_blunt_perimeter', 'front_mirror_admire']],
      ['mood_neon_midnight_2x2', 'Midnight Neon Barbershop 2×2', ['mood_neon_afterhours', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'front_mirror_admire']],
      ['mood_golden_arch_2x2', 'Golden Courtyard Heritage 2×2', ['mood_courtyard_golden', 'tool_cape_snap', 'cut_butterfly_wings', 'side_profile_check']],
      ['mood_mono_doc_2x2', 'Monochrome Silver-Gelatin Doc 2×2', ['mood_bw_barbershop', 'macro_hands_tools', 'tool_leather_strop', 'side_profile_check']],
      ['mood_penthouse_glam_2x2', 'Penthouse Twilight Blowout 2×2', ['mood_penthouse_blowout', 'blowout_round_brush', 'color_gloss_inspect', 'front_mirror_admire']],
      ['mood_backstage_rush_2x2', 'Backstage Runway Prep 2×2', ['mood_backstage_prep', 'sectioning_clips', 'bridal_festive_pinset', 'front_mirror_admire']],
      ['mood_mirrorless_art_2x2', 'Mirrorless Plaster Study 2×2', ['mood_mirrorless_studio', 'cut_micro_bangs', 'side_profile_check', 'front_mirror_admire']],
      ['mood_sunday_quiet_2x2', 'Quiet Sunday Opening Trim 2×2', ['consultation_chair', 'spa_paddle_brush', 'dry_curl_carving', 'mood_monsoon_chai']],
      ['era_1950s_shave_2x2', '1950s Hot-Towel Shave Ritual 2×2', ['era_1950s_chrome', 'tool_scuttle_lather', 'barber_nape_razor_glide', 'barber_alum_towel_finish']],
      ['era_1970s_champi_2x2', '1970s Heritage Champi Hour 2×2', ['era_1970s_teak', 'spa_champi_oil', 'scalp_massage_rinse', 'mood_monsoon_chai']],
      ['era_paris_gloss_2x2', 'Parisian Gloss & Blowout 2×2', ['era_parisian_molding', 'color_basin_gloss', 'cut_italian_bob_curve', 'color_gloss_inspect']],
      ['era_tokyo_detox_2x2', 'Tokyo Head-Spa Detox 2×2', ['era_tokyo_minimal', 'spa_scalp_detox', 'spa_steam_infusion', 'front_mirror_admire']],
      ['mood_monsoon_spa_2x2', 'Monsoon Steam & Chai Spa 2×2', ['mood_monsoon_chai', 'spa_champi_oil', 'color_steamer_hood', 'spa_cold_rinse']],
      ['mood_neon_razor_2x2', 'After-Hours Neon Razor Line 2×2', ['mood_neon_afterhours', 'tool_leather_strop', 'razor_perimeter_nape', 'barber_satisfied_finish']],
      ['mood_golden_braid_2x2', 'Golden Courtyard Festive Braid 2×2', ['mood_courtyard_golden', 'spa_paddle_brush', 'cut_festive_braid', 'bridal_festive_pinset']],
      ['mood_bw_fade_2x2', 'Monochrome Taper Study 2×2', ['mood_bw_barbershop', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'nape_double_mirror_reveal']],
      ['era_1950s_2x3', '6-Panel 1950s Shop Roll 2×3', ['era_1950s_chrome', 'tool_cape_snap', 'tool_scuttle_lather', 'scissor_over_comb', 'tool_chair_spin_reveal', 'barber_satisfied_finish']],
      ['era_1970s_2x3', '6-Panel 1970s Teak Roll 2×3', ['era_1970s_teak', 'spa_champi_oil', 'scissor_blunt_perimeter', 'talcum_neck_duster', 'mood_monsoon_chai', 'front_mirror_admire']],
      ['era_paris_2x3', '6-Panel Parisian Atelier Roll 2×3', ['era_parisian_molding', 'spray_misting', 'cut_french_bob_chin', 'blowout_curved_ends', 'color_gloss_inspect', 'front_mirror_admire']],
      ['era_tokyo_2x3', '6-Panel Tokyo Zen Roll 2×3', ['era_tokyo_minimal', 'spa_scalp_detox', 'cut_hime_slice', 'cut_silk_press', 'side_profile_check', 'front_mirror_admire']]
    ] },
    { id: 'barber_master', label: '🪒 Master Barber & Shave Library (24 Arcs)', items: [
      ['bm_strop_scuttle_2x2', 'Strop & Ceramic Scuttle Prep 2×2', ['tool_leather_strop', 'tool_scuttle_lather', 'barber_nape_lather_brush', 'barber_nape_razor_glide']],
      ['bm_classic_nape_2x2', 'Classic Straight-Razor Nape 2×2', ['tool_cape_snap', 'barber_nape_lather_brush', 'barber_nape_razor_glide', 'barber_alum_towel_finish']],
      ['bm_fade_sight_2x2', 'Precision Fade & Sighting 2×2', ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'active_flirt_foil_jaw']],
      ['bm_brow_detail_2x2', 'Micro-Shavette Brow & Edge 2×2', ['groom_brow_shavette', 'active_flirt_trimmer_ear', 'talcum_neck_duster', 'tool_chair_spin_reveal']],
      ['bm_cape_snap_spin_2x2', 'Cape Snap to Chair Spin 2×2', ['tool_cape_snap', 'scissor_over_comb', 'talcum_neck_duster', 'tool_chair_spin_reveal']],
      ['bm_hot_cold_towel_2x2', 'Hot-to-Cold Towel Ritual 2×2', ['nape_hot_towel_press', 'barber_nape_razor_glide', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['bm_behind_ear_2x2', 'Behind-Ear Sculpt Detail 2×2', ['flirt_cape_clip_adjust', 'barber_nape_behind_ear_razor', 'cut_fade_blend_sight', 'barber_satisfied_finish']],
      ['bm_triangle_fade_2x2', 'Geometric Triangle Taper 2×2', ['nape_triangle_carve', 'cut_fade_blend_sight', 'nape_hot_towel_press', 'nape_double_mirror_reveal']],
      ['bm_alum_balm_2x2', 'Alum Fitkari & Balm Finish 2×2', ['barber_nape_razor_glide', 'barber_alum_towel_finish', 'post_shave_balm', 'barber_satisfied_finish']],
      ['bm_scissor_comb_2x2', 'Artisan Scissor-Over-Comb 2×2', ['tool_cape_snap', 'scissor_over_comb', 'cut_fade_blend_sight', 'talcum_neck_duster']],
      ['bm_clipper_comb_2x2', 'Classic Clipper-Over-Comb 2×2', ['active_flirt_clipper_guard', 'active_flirt_clipper_comb', 'active_flirt_trimmer_ear', 'tool_chair_spin_reveal']],
      ['bm_foil_smooth_2x2', 'Dual-Foil Smooth Finish 2×2', ['active_flirt_undercut_buzz', 'active_flirt_foil_jaw', 'barber_alum_towel_finish', 'nape_double_mirror_reveal']],
      ['bm_fb_strop_2x2', 'Female Barber: Strop & Razor 2×2', ['tool_leather_strop', 'tool_scuttle_lather', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish']],
      ['bm_fb_fade_sight_2x2', 'Female Barber: Fade Sight Check 2×2', ['active_flirt_clipper_guard', 'cut_fade_blend_sight', 'active_flirt_trimmer_ear', 'tool_chair_spin_reveal']],
      ['bm_fb_brow_2x2', 'Female Barber: Brow & Edge-Up 2×2', ['groom_brow_shavette', 'active_flirt_trimmer_ear', 'barber_beard_tint_brush', 'barber_satisfied_finish']],
      ['bm_fb_cape_spin_2x2', 'Female Barber: Cape to Spin 2×2', ['tool_cape_snap', 'scissor_over_comb', 'talcum_neck_duster', 'tool_chair_spin_reveal']],
      ['bm_fb_hot_cold_2x2', 'Female Barber: Hot/Cold Towel 2×2', ['nape_hot_towel_press', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['bm_fb_tint_balm_2x2', 'Female Barber: Beard Tint & Balm 2×2', ['barber_beard_tint_brush', 'groom_brow_shavette', 'barber_alum_towel_finish', 'barber_satisfied_finish']],
      ['bm_six_royal_shave', '6-Panel Royal Straight-Razor Shave 2×3', ['tool_cape_snap', 'tool_leather_strop', 'tool_scuttle_lather', 'nape_hot_towel_press', 'barber_nape_razor_glide', 'barber_alum_towel_finish']],
      ['bm_six_master_fade', '6-Panel Master Skin-Fade Sheet 2×3', ['tool_cape_snap', 'active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'active_flirt_foil_jaw', 'tool_chair_spin_reveal']],
      ['bm_six_classic_gent', '6-Panel Classic Scissor & Comb 2×3', ['consultation_chair', 'tool_cape_snap', 'spray_misting', 'scissor_over_comb', 'talcum_neck_duster', 'tool_chair_spin_reveal']],
      ['bm_six_nape_sculpt', '6-Panel Complete Nape Sculpt 2×3', ['flirt_cape_clip_adjust', 'nape_triangle_carve', 'barber_nape_lather_brush', 'barber_nape_razor_glide', 'barber_alum_towel_finish', 'nape_double_mirror_reveal']],
      ['bm_six_fb_royal', '6-Panel Female Barber Royal Session 2×3', ['tool_cape_snap', 'tool_leather_strop', 'barber_beard_tint_brush', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'tool_chair_spin_reveal']],
      ['bm_six_fb_fade', '6-Panel Female Barber Fade Master 2×3', ['consultation_chair', 'active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'active_flirt_trimmer_ear', 'barber_satisfied_finish']]
    ] },
    { id: 'spa_color_expanded', label: '🎨 Color, Gloss & Spa Library (24 Arcs)', items: [
      ['sc_bond_steam_2x2', 'Bond-Repair Mask & Steam 2×2', ['spa_bond_mask', 'spa_steam_infusion', 'spa_cold_rinse', 'color_gloss_inspect']],
      ['sc_turban_blow_2x2', 'Turban Wrap to Gloss Blowout 2×2', ['shampoo_basin', 'spa_towel_turban', 'blowout_round_brush', 'color_gloss_inspect']],
      ['sc_paddle_oil_2x2', 'Paddle Brush & Champi Oil 2×2', ['spa_paddle_brush', 'spa_champi_oil', 'scalp_massage_rinse', 'spa_towel_turban']],
      ['sc_detox_cold_2x2', 'Scalp Detox & Cold Rinse 2×2', ['spa_scalp_detox', 'spa_steam_infusion', 'spa_cold_rinse', 'front_mirror_admire']],
      ['sc_balayage_gloss_2x2', 'Balayage & Glass Gloss 2×2', ['color_foil_balayage', 'color_foil_check', 'color_basin_gloss', 'color_gloss_inspect']],
      ['sc_root_silk_2x2', 'Root Touch-Up & Silk Press 2×2', ['color_root_touchup', 'color_basin_gloss', 'cut_silk_press', 'color_gloss_inspect']],
      ['sc_keratin_gloss_2x2', 'Keratin Mirror-Gloss Reset 2×2', ['spa_bond_mask', 'color_keratin_seal', 'color_gloss_inspect', 'side_profile_check']],
      ['sc_steam_curl_2x2', 'Steam Infusion Curl Reset 2×2', ['spa_steam_infusion', 'spa_bond_mask', 'cut_curl_diffuser', 'front_mirror_admire']],
      ['sc_festive_gloss_2x2', 'Festive Gloss & Braid 2×2', ['color_basin_gloss', 'color_gloss_inspect', 'cut_festive_braid', 'bridal_festive_pinset']],
      ['sc_detox_turban_2x2', 'Head-Spa Detox & Turban 2×2', ['spa_scalp_detox', 'spa_champi_oil', 'spa_cold_rinse', 'spa_towel_turban']],
      ['sc_mask_press_2x2', 'Bond Mask to Silk Press 2×2', ['spa_bond_mask', 'blowout_round_brush', 'cut_silk_press', 'color_gloss_inspect']],
      ['sc_foil_pinset_2x2', 'Foil Highlights & Pin-Set 2×2', ['color_foil_balayage', 'color_foil_check', 'blowout_curved_ends', 'bridal_festive_pinset']],
      ['sc_six_headspa', '6-Panel Luxury Head-Spa Ritual 2×3', ['spa_paddle_brush', 'spa_scalp_detox', 'spa_champi_oil', 'spa_steam_infusion', 'spa_cold_rinse', 'spa_towel_turban']],
      ['sc_six_balayage', '6-Panel Full Balayage Arc 2×3', ['consultation_chair', 'color_foil_balayage', 'color_foil_check', 'color_basin_gloss', 'blowout_round_brush', 'color_gloss_inspect']],
      ['sc_six_silkpress', '6-Panel Bond & Silk Press 2×3', ['shampoo_basin', 'spa_bond_mask', 'spa_towel_turban', 'blowout_round_brush', 'cut_silk_press', 'color_gloss_inspect']],
      ['sc_six_keratin', '6-Panel Keratin Smoothing Sheet 2×3', ['consultation_chair', 'shampoo_basin', 'spa_bond_mask', 'color_keratin_seal', 'color_gloss_inspect', 'front_mirror_admire']],
      ['sc_six_bridal', '6-Panel Bridal Color & Pin-Set 2×3', ['color_basin_gloss', 'color_steamer_hood', 'blowout_round_brush', 'cut_festive_braid', 'bridal_festive_pinset', 'front_mirror_admire']],
      ['sc_six_champi_chai', '6-Panel Ayurvedic Champi & Chai 2×3', ['era_1970s_teak', 'spa_paddle_brush', 'spa_champi_oil', 'scalp_massage_rinse', 'spa_towel_turban', 'mood_monsoon_chai']],
      ['sc_six_gloss_bob', '6-Panel Gloss Bob Makeover 2×3', ['consultation_chair', 'color_root_touchup', 'color_basin_gloss', 'cut_french_bob_chin', 'blowout_curved_ends', 'color_gloss_inspect']],
      ['sc_six_curl_spa', '6-Panel Curly Spa & Diffuse 2×3', ['spa_scalp_detox', 'spa_bond_mask', 'spa_steam_infusion', 'spa_cold_rinse', 'cut_curl_diffuser', 'front_mirror_admire']],
      ['sc_foil_blow_2x2', 'Highlights to Round Brush 2×2', ['color_foil_balayage', 'color_basin_gloss', 'blowout_round_brush', 'front_mirror_admire']],
      ['sc_root_steamer_2x2', 'Root Color & Steamer Hood 2×2', ['color_root_touchup', 'color_steamer_hood', 'spa_cold_rinse', 'front_mirror_admire']],
      ['sc_cold_gloss_2x2', 'Cold Rinse to Gloss Glow 2×2', ['shampoo_basin', 'spa_cold_rinse', 'blowout_curved_ends', 'color_gloss_inspect']],
      ['sc_steam_turb_2x2', 'Steam Wand & Microfiber Wrap 2×2', ['spa_steam_infusion', 'spa_paddle_brush', 'spa_towel_turban', 'front_mirror_admire']]
    ] }
  ];

  // --- PURE TECHNIQUE / TOOL / ANGLE / REACTION / PROXIMITY / FEMALE-BARBER TYPES (+180 presets, zero location spam) ---
  const SL_TYPE_GROUPS = [
    { id: 'sl_tech_cuts', label: '✂️ Cutting Techniques & Transitions (30 Arcs)', items: [
      ['stc_point_cut_2x2', 'Point-Cutting Texturize Arc 2×2', ['sectioning_clips', 'scissor_point_cutting', 'side_profile_check', 'front_mirror_admire']],
      ['stc_scissor_comb_2x2', 'Scissor-Over-Comb Blend 2×2', ['carbon_comb_parting', 'scissor_over_comb', 'cut_fade_blend_sight', 'talcum_neck_duster']],
      ['stc_blunt_line_2x2', 'Blunt Razor-Straight Line 2×2', ['spray_misting', 'scissor_blunt_perimeter', 'flat_iron_c_bevel', 'side_profile_check']],
      ['stc_dry_carve_2x2', 'Dry Visual Curl Carving 2×2', ['spa_paddle_brush', 'dry_curl_carving', 'cut_curl_diffuser', 'front_mirror_admire']],
      ['stc_channel_sculpt_2x2', 'Channel Carving Movement 2×2', ['sectioning_clips', 'channel_carving_crown', 'blowout_round_brush', 'front_mirror_admire']],
      ['stc_thinning_bulk_2x2', 'Thinning Shears Weight-Removal 2×2', ['carbon_comb_parting', 'thinning_shears_bulk', 'side_profile_check', 'talcum_neck_duster']],
      ['stc_wet_veil_chop_2x2', 'Wet-Veil Geometric Chop 2×2', ['comb_down_veil_soak', 'scissor_blunt_perimeter', 'side_profile_check', 'front_mirror_admire']],
      ['stc_bangs_twist_2x2', 'Twisted Curtain Bangs Slice 2×2', ['spray_misting', 'twisted_butterfly_bangs', 'blowout_curved_ends', 'front_mirror_admire']],
      ['stc_faceframe_2x2', 'Cheekbone Face-Frame Notch 2×2', ['spray_misting', 'scissor_face_framing', 'flirt_ear_tuck', 'front_mirror_admire']],
      ['stc_crown_lift_2x2', 'Elevated Crown Layering 2×2', ['sectioning_clips', 'scissor_crown_layers', 'blowout_round_brush', 'front_mirror_admire']],
      ['stc_big_chop_2x2', 'Big-Chop Bravery Journey 2×2', ['consultation_chair', 'tool_cape_snap', 'scissor_blunt_perimeter', 'tool_chair_spin_reveal']],
      ['stc_ucut_elev_2x2', 'U-Cut Back Elevation 2×2', ['carbon_comb_parting', 'cut_ucut_back', 'blowout_round_brush', 'nape_double_mirror_reveal']],
      ['stc_vcut_point_2x2', 'V-Cut Feathered Taper 2×2', ['spray_misting', 'cut_vcut_back', 'feathering_razor_ends', 'nape_double_mirror_reveal']],
      ['stc_micro_trim_2x2', 'Clean Micro-Trim Dust-Off 2×2', ['consultation_chair', 'scissor_point_cutting', 'cape_hair_dusting', 'front_mirror_admire']],
      ['stc_french_sharp_2x2', 'French Bob Chin-Line Cut 2×2', ['comb_down_veil_soak', 'cut_french_bob_chin', 'side_profile_check', 'front_mirror_admire']],
      ['stc_pixie_tuft_2x2', 'Pixie Crown Point-Cut 2×2', ['sectioning_clips', 'cut_pixie_crown', 'cut_bixie_nape', 'tool_chair_spin_reveal']],
      ['stc_hime_slice_2x2', 'Hime Blunt Cheek Slice 2×2', ['carbon_comb_parting', 'cut_hime_slice', 'cut_silk_press', 'side_profile_check']],
      ['stc_birkin_vert_2x2', 'Birkin Bangs Vertical Notch 2×2', ['spray_misting', 'cut_birkin_bangs', 'blowout_curved_ends', 'postcut_mirror_lash_peek']],
      ['stc_microbang_2x2', 'Micro-Bangs Symmetry Pass 2×2', ['comb_down_veil_soak', 'cut_micro_bangs', 'side_profile_check', 'front_mirror_admire']],
      ['stc_wolf_shatter_2x2', 'Wolf-Cut Razor Shatter 2×2', ['sectioning_clips', 'cut_wolf_faceframe', 'feathering_razor_ends', 'diffuser_volume']],
      ['stc_t_point_1x3', '1×3 Section → Point-Cut → Check', ['sectioning_clips', 'scissor_point_cutting', 'side_profile_check']],
      ['stc_t_comb_1x3', '1×3 Parting → Scissor-Comb → Duster', ['carbon_comb_parting', 'scissor_over_comb', 'talcum_neck_duster']],
      ['stc_t_veil_1x3', '1×3 Wet Veil → Blunt → Reveal', ['comb_down_veil_soak', 'scissor_blunt_perimeter', 'front_mirror_admire']],
      ['stc_t_thin_1x3', '1×3 Clips → Thinning → Blowout', ['sectioning_clips', 'thinning_shears_bulk', 'blowout_round_brush']],
      ['stc_t_face_1x3', '1×3 Mist → Face-Frame → Smile', ['spray_misting', 'scissor_face_framing', 'front_mirror_admire']],
      ['stc_t_back_1x3', '1×3 U-Cut → Duster → Double-Mirror', ['cut_ucut_back', 'talcum_neck_duster', 'nape_double_mirror_reveal']],
      ['stc_6_precision', '6-Panel Precision Shear Proof 2×3', ['carbon_comb_parting', 'sectioning_clips', 'scissor_blunt_perimeter', 'scissor_point_cutting', 'thinning_shears_bulk', 'front_mirror_admire']],
      ['stc_6_layering', '6-Panel Layer Elevation Proof 2×3', ['spray_misting', 'scissor_crown_layers', 'channel_carving_crown', 'scissor_face_framing', 'blowout_round_brush', 'side_profile_check']],
      ['stc_6_bangs', '6-Panel Fringe & Bangs Study 2×3', ['spray_misting', 'twisted_butterfly_bangs', 'scissor_curtain_bangs', 'cut_birkin_bangs', 'blowout_curved_ends', 'front_mirror_admire']],
      ['stc_6_bob_master', '6-Panel Bob Craft Master Sheet 2×3', ['consultation_chair', 'comb_down_veil_soak', 'cut_french_bob_chin', 'flat_iron_c_bevel', 'side_profile_check', 'front_mirror_admire']]
    ] },
    { id: 'sl_tech_clippers', label: '⚡ Clipper, Fade, Taper & Undercut (30 Arcs)', items: [
      ['scl_skin_fade_2x2', 'Skin-Fade Seamless Blend 2×2', ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'active_flirt_foil_jaw']],
      ['scl_drop_fade_2x2', 'Low Drop-Fade Contour 2×2', ['active_flirt_clipper_guard', 'active_flirt_trimmer_ear', 'cut_fade_blend_sight', 'nape_double_mirror_reveal']],
      ['scl_temple_taper_2x2', 'Crisp Temple Taper Line 2×2', ['active_flirt_trimmer_sideburn', 'cut_fade_blend_sight', 'active_flirt_clipper_brushoff', 'front_mirror_admire']],
      ['scl_clip_comb_2x2', 'Clipper-Over-Comb Shelf 2×2', ['active_flirt_clipper_guard', 'active_flirt_clipper_comb', 'cut_fade_blend_sight', 'talcum_neck_duster']],
      ['scl_tri_undercut_2x2', 'Triangle Nape Undercut 2×2', ['flirt_cape_clip_adjust', 'active_flirt_undercut_buzz', 'nape_triangle_carve', 'nape_finger_velvet_trace']],
      ['scl_hidden_buzz_2x2', 'Hidden Undercut Reveal 2×2', ['flirt_cape_clip_adjust', 'active_flirt_undercut_buzz', 'active_flirt_clipper_brushoff', 'nape_double_mirror_reveal']],
      ['scl_foil_finish_2x2', 'Dual-Foil Glass Nape 2×2', ['active_flirt_undercut_buzz', 'active_flirt_foil_jaw', 'barber_alum_towel_finish', 'nape_finger_velvet_trace']],
      ['scl_tblade_ear_2x2', 'T-Blade Behind-Ear Arc 2×2', ['active_flirt_trimmer_ear', 'barber_nape_behind_ear_razor', 'cut_fade_blend_sight', 'active_flirt_duster_shoulder']],
      ['scl_sideburn_pt_2x2', 'Sideburn Point Detailing 2×2', ['active_flirt_trimmer_sideburn', 'side_profile_check', 'active_flirt_clipper_brushoff', 'front_mirror_admire']],
      ['scl_guard_step_2x2', 'Guard-Step Progression 2×2', ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'tool_chair_spin_reveal']],
      ['scl_v_nape_2x2', 'Crisp V-Nape Sculpt 2×2', ['flirt_cape_clip_adjust', 'barber_nape_behind_ear_razor', 'active_flirt_foil_jaw', 'nape_double_mirror_reveal']],
      ['scl_brush_clean_2x2', 'Fade Brush-Off & Reveal 2×2', ['active_flirt_clipper_nape', 'active_flirt_clipper_brushoff', 'talcum_neck_duster', 'tool_chair_spin_reveal']],
      ['scl_bixie_blend_2x2', 'Soft Bixie Clipper-to-Shear 2×2', ['active_flirt_clipper_nape', 'cut_bixie_nape', 'scissor_over_comb', 'side_profile_check']],
      ['scl_nape_steam_2x2', 'Buzz → Steam Towel → Trace 2×2', ['active_flirt_undercut_buzz', 'nape_hot_towel_press', 'nape_finger_velvet_trace', 'nape_double_mirror_reveal']],
      ['scl_taper_rear_2x2', 'Rear Taper Symmetry Check 2×2', ['active_flirt_clipper_nape', 'cut_fade_blend_sight', 'nape_double_mirror_reveal', 'active_flirt_rear_mirror_smirk']],
      ['scl_t_guard_1x3', '1×3 Guard Snap → Buzz → Blend', ['active_flirt_clipper_guard', 'active_flirt_undercut_buzz', 'cut_fade_blend_sight']],
      ['scl_t_foil_1x3', '1×3 Buzz → Foil Smooth → Trace', ['active_flirt_undercut_buzz', 'active_flirt_foil_jaw', 'nape_finger_velvet_trace']],
      ['scl_t_tri_1x3', '1×3 Clip High → Triangle → Mirror', ['flirt_cape_clip_adjust', 'nape_triangle_carve', 'nape_double_mirror_reveal']],
      ['scl_t_ear_1x3', '1×3 Trimmer Ear → Brush → Smile', ['active_flirt_trimmer_ear', 'active_flirt_clipper_brushoff', 'front_mirror_admire']],
      ['scl_t_burn_1x3', '1×3 Sideburn → Profile → Check', ['active_flirt_trimmer_sideburn', 'side_profile_check', 'active_flirt_rear_mirror_smirk']],
      ['scl_t_comb_1x3', '1×3 Clipper-Comb → Sight → Duster', ['active_flirt_clipper_comb', 'cut_fade_blend_sight', 'talcum_neck_duster']],
      ['scl_t_spin_1x3', '1×3 Nape Buzz → Brush → Spin', ['active_flirt_clipper_nape', 'active_flirt_clipper_brushoff', 'tool_chair_spin_reveal']],
      ['scl_t_balm_1x3', '1×3 Foil → Hot Towel → Balm', ['active_flirt_foil_jaw', 'nape_hot_towel_press', 'barber_nape_shave_balm']],
      ['scl_6_skinfade', '6-Panel Full Skin-Fade Sheet 2×3', ['tool_cape_snap', 'active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'active_flirt_foil_jaw', 'tool_chair_spin_reveal']],
      ['scl_6_undercut', '6-Panel Undercut Reveal Sheet 2×3', ['flirt_cape_clip_adjust', 'active_flirt_undercut_buzz', 'nape_triangle_carve', 'active_flirt_foil_jaw', 'nape_finger_velvet_trace', 'nape_double_mirror_reveal']],
      ['scl_6_lineup', '6-Panel Edge-Up & Lineup Sheet 2×3', ['active_flirt_trimmer_sideburn', 'active_flirt_trimmer_ear', 'barber_nape_behind_ear_razor', 'cut_fade_blend_sight', 'active_flirt_clipper_brushoff', 'side_profile_check']],
      ['scl_6_taper_art', '6-Panel Taper Transition Proof 2×3', ['active_flirt_clipper_guard', 'active_flirt_clipper_comb', 'scissor_over_comb', 'cut_fade_blend_sight', 'talcum_neck_duster', 'front_mirror_admire']],
      ['scl_6_nape_ritual', '6-Panel Nape Shave & Taper 2×3', ['flirt_cape_clip_adjust', 'nape_hot_towel_press', 'active_flirt_clipper_nape', 'barber_nape_razor_glide', 'barber_alum_towel_finish', 'nape_double_mirror_reveal']],
      ['scl_6_clean_buzz', '6-Panel Short Taper & Brush-Off 2×3', ['consultation_chair', 'active_flirt_clipper_guard', 'active_flirt_trimmer_ear', 'active_flirt_foil_jaw', 'active_flirt_clipper_brushoff', 'tool_chair_spin_reveal']],
      ['scl_6_asym_cut', '6-Panel Asymmetrical Undercut 2×3', ['sectioning_clips', 'active_flirt_undercut_buzz', 'nape_triangle_carve', 'scissor_blunt_perimeter', 'side_profile_check', 'postcut_playful_wink']]
    ] },
    { id: 'sl_tech_razors', label: '🪒 Razor, Lather, Shave & Towel (30 Arcs)', items: [
      ['srz_strop_blade_2x2', 'Leather Strop → Blade Glide 2×2', ['tool_leather_strop', 'tool_scuttle_lather', 'barber_nape_razor_glide', 'barber_alum_towel_finish']],
      ['srz_badger_swirl_2x2', 'Badger Lather & Nape Glide 2×2', ['barber_nape_lather_brush', 'barber_nape_razor_glide', 'nape_hot_towel_press', 'barber_nape_shave_balm']],
      ['srz_behind_ear_2x2', 'Behind-Ear Razor Precision 2×2', ['flirt_cape_clip_adjust', 'barber_nape_behind_ear_razor', 'barber_alum_towel_finish', 'active_flirt_rear_mirror_smirk']],
      ['srz_brow_shav_2x2', 'Eyebrow Arch Micro-Shavette 2×2', ['groom_brow_shavette', 'side_profile_check', 'talcum_neck_duster', 'front_mirror_admire']],
      ['srz_hot_steam_2x2', 'Steaming Towel Relax Combo 2×2', ['nape_hot_towel_press', 'steam_towel_nape', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['srz_alum_soothe_2x2', 'Alum Fitkari & Cool Balm 2×2', ['barber_nape_razor_glide', 'barber_alum_towel_finish', 'post_shave_balm', 'tool_chair_spin_reveal']],
      ['srz_feather_ends_2x2', 'Feather-Razor Texture Shatter 2×2', ['spray_misting', 'feathering_razor_ends', 'cut_wolf_faceframe', 'front_mirror_admire']],
      ['srz_neck_cleanup_2x2', 'Crisp Neckline Razor Cleanup 2×2', ['barber_nape_lather_brush', 'razor_perimeter_nape', 'barber_alum_towel_finish', 'nape_double_mirror_reveal']],
      ['srz_cheek_edge_2x2', 'Straight-Razor Cheek Edge-Up 2×2', ['active_flirt_steam_unwrap', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['srz_underarm_damp_2x2', 'Damp Skin Safety-Razor Arc 2×2', ['steam_towel_nape', 'armpit_shave', 'post_shave_balm', 'front_mirror_admire']],
      ['srz_chest_shave_2x2', 'Warm Lather Chest Shave Arc 2×2', ['tool_scuttle_lather', 'chest_hair_shave', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['srz_body_smooth_2x2', 'Body Grooming Smooth Finish 2×2', ['nape_hot_towel_press', 'body_hair_shave', 'post_shave_balm', 'barber_satisfied_finish']],
      ['srz_scuttle_whip_2x2', 'Scuttle Whip → Brush → Shave 2×2', ['tool_scuttle_lather', 'barber_nape_lather_brush', 'barber_nape_razor_glide', 'post_shave_balm']],
      ['srz_steam_blade_2x2', 'Steam Wrap → Blade → Chill 2×2', ['nape_hot_towel_press', 'razor_perimeter_nape', 'barber_alum_towel_finish', 'barber_satisfied_finish']],
      ['srz_razor_duster_2x2', 'Razor Line → Duster → Admire 2×2', ['razor_perimeter_nape', 'talcum_neck_duster', 'nape_double_mirror_reveal', 'front_mirror_admire']],
      ['srz_t_strop_1x3', '1×3 Strop → Lather → Glide', ['tool_leather_strop', 'barber_nape_lather_brush', 'barber_nape_razor_glide']],
      ['srz_t_towel_1x3', '1×3 Hot Towel → Blade → Balm', ['nape_hot_towel_press', 'barber_nape_razor_glide', 'post_shave_balm']],
      ['srz_t_alum_1x3', '1×3 Razor → Alum → Cool Towel', ['barber_nape_razor_glide', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['srz_t_brow_1x3', '1×3 Brow Shavette → Profile → Smile', ['groom_brow_shavette', 'side_profile_check', 'front_mirror_admire']],
      ['srz_t_feath_1x3', '1×3 Mist → Feather Razor → Bounce', ['spray_misting', 'feathering_razor_ends', 'blowout_curved_ends']],
      ['srz_t_ear_1x3', '1×3 Behind-Ear → Alum → Rear Check', ['barber_nape_behind_ear_razor', 'barber_alum_towel_finish', 'nape_double_mirror_reveal']],
      ['srz_t_scut_1x3', '1×3 Scuttle → Cheek Line → Done', ['tool_scuttle_lather', 'active_flirt_razor_collarbone', 'barber_satisfied_finish']],
      ['srz_t_nape_1x3', '1×3 Lather → Upward Razor → Duster', ['barber_nape_lather_brush', 'razor_perimeter_nape', 'talcum_neck_duster']],
      ['srz_6_full_ritual', '6-Panel Complete Barber Shave 2×3', ['tool_leather_strop', 'tool_scuttle_lather', 'nape_hot_towel_press', 'barber_nape_lather_brush', 'barber_nape_razor_glide', 'barber_alum_towel_finish']],
      ['srz_6_nape_detail', '6-Panel Nape Shave & Sculpt 2×3', ['flirt_cape_clip_adjust', 'nape_hot_towel_press', 'barber_nape_lather_brush', 'barber_nape_behind_ear_razor', 'barber_alum_towel_finish', 'nape_double_mirror_reveal']],
      ['srz_6_feather_cut', '6-Panel Feather-Razor Styling 2×3', ['spray_misting', 'sectioning_clips', 'feathering_razor_ends', 'cut_wolf_faceframe', 'blowout_round_brush', 'front_mirror_admire']],
      ['srz_6_detail_groom', '6-Panel Precision Brow & Nape 2×3', ['groom_brow_shavette', 'active_flirt_trimmer_sideburn', 'razor_perimeter_nape', 'barber_alum_towel_finish', 'talcum_neck_duster', 'front_mirror_admire']],
      ['srz_6_hot_cold', '6-Panel Steam, Blade & Balm 2×3', ['steam_towel_nape', 'tool_scuttle_lather', 'active_flirt_razor_collarbone', 'nape_hot_towel_press', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['srz_6_shave_gloss', '6-Panel Lather-to-Smooth Macro 2×3', ['tool_leather_strop', 'barber_nape_lather_brush', 'barber_nape_razor_glide', 'barber_nape_shave_balm', 'nape_finger_velvet_trace', 'side_profile_check']],
      ['srz_6_body_care', '6-Panel Complete Grooming Care 2×3', ['nape_hot_towel_press', 'armpit_shave', 'chest_hair_shave', 'body_hair_shave', 'barber_alum_towel_finish', 'post_shave_balm']]
    ] },
    { id: 'sl_cam_angles', label: '📸 Camera Angles & POV Styles (30 Arcs)', items: [
      ['sca_mirror_pov_2x2', 'Mirror-POV Direct Quartet 2×2', ['front_mirror_admire', 'flirt_mirror_bangs_check', 'postcut_mirror_lash_peek', 'postcut_mirror_lipbite']],
      ['sca_over_shldr_2x2', 'Over-Shoulder Barber POV 2×2', ['over_shoulder_mirror', 'scissor_over_comb', 'side_profile_check', 'handheld_mirror_reveal']],
      ['sca_macro_tools_2x2', 'Extreme Tool & Hands Macro 2×2', ['macro_hands_tools', 'carbon_comb_parting', 'scissor_point_cutting', 'talcum_neck_duster']],
      ['sca_profile_study_2x2', 'Pure Side-Profile Cut Study 2×2', ['side_profile_check', 'active_flirt_trimmer_sideburn', 'razor_perimeter_nape', 'postcut_mirror_lipbite']],
      ['sca_rear_focus_2x2', 'Rear Nape & Double-Mirror 2×2', ['flirt_cape_clip_adjust', 'nape_triangle_carve', 'nape_double_mirror_reveal', 'nape_finger_velvet_trace']],
      ['sca_wide_close_2x2', 'Wide → Medium → Close → Macro 2×2', ['wide_shop_bustle', 'consultation_chair', 'scissor_blunt_perimeter', 'macro_hands_tools']],
      ['sca_macro_wide_2x2', 'Macro → Close → Medium → Wide 2×2', ['macro_hands_tools', 'side_profile_check', 'blowout_round_brush', 'wide_shop_bustle']],
      ['sca_wet_backlight_2x2', 'Backlit Water-Mist Freeze 2×2', ['spray_misting', 'comb_down_veil_soak', 'scalp_massage_rinse', 'spa_cold_rinse']],
      ['sca_collar_cape_2x2', 'Collar & Cape Texture Focus 2×2', ['tool_cape_snap', 'flirt_cape_collarbone', 'cape_hair_dusting', 'paddle_cape_sweep']],
      ['sca_overhead_basin_2x2', 'Overhead Basin Recline Angles 2×2', ['shampoo_basin', 'flirt_basin_gaze', 'scalp_massage_rinse', 'spa_cold_rinse']],
      ['sca_stool_close_2x2', 'Low-Stool Eye-Level Angles 2×2', ['stool_barber_leaning', 'stool_scissor_close', 'postcut_stool_lean', 'stool_nape_intimate']],
      ['sca_mirrorless_2x2', 'Reflection-Free Direct Angles 2×2', ['mood_mirrorless_studio', 'scissor_point_cutting', 'side_profile_check', 'postcut_playful_wink']],
      ['sca_bw_highcon_2x2', 'High-Contrast B&W Angle Study 2×2', ['mood_bw_barbershop', 'macro_hands_tools', 'tool_leather_strop', 'side_profile_check']],
      ['sca_gloss_light_2x2', 'Highlight & Gloss Angle Proof 2×2', ['color_gloss_inspect', 'cut_silk_press', 'blowout_curved_ends', 'front_mirror_admire']],
      ['sca_chair_spin_2x2', 'Hydraulic Pump & Spin Dynamics 2×2', ['chair_hydraulic', 'scissor_blunt_perimeter', 'tool_chair_spin_reveal', 'front_mirror_admire']],
      ['sca_t_wcm_1x3', '1×3 Wide → Close → Macro', ['wide_shop_bustle', 'scissor_blunt_perimeter', 'macro_hands_tools']],
      ['sca_t_front_prof_1x3', '1×3 Front → Profile → Rear', ['front_mirror_admire', 'side_profile_check', 'nape_double_mirror_reveal']],
      ['sca_t_hands_1x3', '1×3 Parting → Shears → Duster', ['carbon_comb_parting', 'macro_hands_tools', 'talcum_neck_duster']],
      ['sca_t_mirror_1x3', '1×3 OTS Mirror → Direct → Smile', ['over_shoulder_mirror', 'flirt_mirror_bangs_check', 'front_mirror_admire']],
      ['sca_t_basin_1x3', '1×3 Basin → Gaze → Cold Rinse', ['shampoo_basin', 'flirt_basin_gaze', 'spa_cold_rinse']],
      ['sca_t_mist_1x3', '1×3 Mist → Cut → Profile', ['spray_misting', 'scissor_point_cutting', 'side_profile_check']],
      ['sca_t_cape_1x3', '1×3 Cape Snap → Dusting → Unfasten', ['tool_cape_snap', 'cape_hair_dusting', 'flirt_cape_unfasten']],
      ['sca_t_spin_1x3', '1×3 Chair Pump → Cut → Spin', ['chair_hydraulic', 'scissor_over_comb', 'tool_chair_spin_reveal']],
      ['sca_6_orbit', '6-Angle 360° Haircut Orbit 2×3', ['front_mirror_admire', 'side_profile_check', 'nape_double_mirror_reveal', 'over_shoulder_mirror', 'macro_hands_tools', 'tool_chair_spin_reveal']],
      ['sca_6_pov_mix', '6-Style Camera POV Contact 2×3', ['wide_shop_bustle', 'over_shoulder_mirror', 'macro_hands_tools', 'stool_barber_leaning', 'nape_double_mirror_reveal', 'front_mirror_admire']],
      ['sca_6_doc_sheet', '6-Frame Raw Documentary Roll 2×3', ['consultation_chair', 'tool_cape_snap', 'spray_misting', 'scissor_over_comb', 'cape_hair_dusting', 'mood_monsoon_chai']],
      ['sca_6_close_sens', '6-Frame Close Sensory Macro 2×3', ['spray_misting', 'carbon_comb_parting', 'macro_hands_tools', 'razor_perimeter_nape', 'talcum_neck_duster', 'nape_finger_velvet_trace']],
      ['sca_6_basin_angles', '6-Frame Washbasin Study 2×3', ['shampoo_basin', 'flirt_basin_gaze', 'scalp_massage_rinse', 'spa_bond_mask', 'spa_cold_rinse', 'spa_towel_turban']],
      ['sca_6_gloss_angles', '6-Frame Shine & Texture Angles 2×3', ['spa_paddle_brush', 'blowout_round_brush', 'cut_silk_press', 'color_gloss_inspect', 'side_profile_check', 'postcut_collarbone_sweep']],
      ['sca_6_rear_angles', '6-Frame Rear Silhouette Proof 2×3', ['flirt_cape_clip_adjust', 'cut_ucut_back', 'cut_vcut_back', 'nape_triangle_carve', 'nape_finger_velvet_trace', 'nape_double_mirror_reveal']]
    ] },
    { id: 'sl_vibe_expr', label: '🔥 Client Reactions, Proximity & Reveals (30 Arcs)', items: [
      ['sve_shy_bold_2x2', 'Shy-to-Bold Reveal Arc 2×2', ['consultation_chair', 'postcut_coy_turn', 'front_mirror_admire', 'postcut_playful_wink']],
      ['sve_bliss_eyes_2x2', 'Eyes-Closed Spa Bliss 2×2', ['shampoo_basin', 'scalp_massage_rinse', 'nape_hot_towel_press', 'spa_towel_turban']],
      ['sve_mirror_smirk_2x2', 'Coy Mirror Smirks Quartet 2×2', ['postcut_mirror_lash_peek', 'postcut_mirror_lipbite', 'flirt_mirror_fingers', 'postcut_playful_wink']],
      ['sve_cape_reveal_2x2', 'Cape Unfasten Bare-Shoulder 2×2', ['flirt_cape_collarbone', 'cape_hair_dusting', 'flirt_cape_unfasten', 'postcut_collarbone_sweep']],
      ['sve_ear_tuck_2x2', 'Ear-Tuck & Whisper Intimacy 2×2', ['flirt_ear_tuck', 'flirt_chair_whisper', 'flirt_chin_tilt_trim', 'postcut_mirror_lash_peek']],
      ['sve_stool_close_2x2', 'Low-Stool Intimate Proximity 2×2', ['stool_barber_leaning', 'stool_scissor_close', 'postcut_stool_lean', 'flirt_mirror_fingers']],
      ['sve_spin_wink_2x2', 'Chair-Spin Surprise & Wink 2×2', ['scissor_face_framing', 'tool_chair_spin_reveal', 'flirt_blowout_laugh', 'postcut_playful_wink']],
      ['sve_towel_glow_2x2', 'Damp Towel Slip & Glow 2×2', ['shampoo_basin', 'spa_towel_turban', 'postcut_towel_slip', 'front_mirror_admire']],
      ['sve_bangs_peek_2x2', 'Curtain-Bangs Lash Peek 2×2', ['scissor_curtain_bangs', 'postcut_bangs_finger_lips', 'postcut_mirror_lash_peek', 'postcut_playful_wink']],
      ['sve_neck_arch_2x2', 'Bare-Neck Arch & Trace 2×2', ['flirt_cape_clip_adjust', 'active_flirt_undercut_buzz', 'nape_finger_velvet_trace', 'flirt_collar_brush']],
      ['sve_hair_toss_2x2', 'Post-Blowout Hair-Toss Joy 2×2', ['blowout_round_brush', 'flirt_blowout_laugh', 'postcut_collarbone_sweep', 'postcut_playful_wink']],
      ['sve_lip_bite_2x2', 'Soft Lip-Bite Side Check 2×2', ['side_profile_check', 'postcut_mirror_lipbite', 'postcut_leaning_smirk', 'postcut_coy_turn']],
      ['sve_calm_zen_2x2', 'Calm Meditative Reset 2×2', ['spa_paddle_brush', 'spa_champi_oil', 'color_steamer_hood', 'front_mirror_admire']],
      ['sve_arm_lift_2x2', 'Playful Arm-Lift & Stretch 2×2', ['postcut_arm_lift', 'postcut_collarbone_sweep', 'postcut_leaning_smirk', 'postcut_playful_wink']],
      ['sve_duster_flirt_2x2', 'Lingering Duster & Smirk 2×2', ['active_flirt_duster_shoulder', 'flirt_collar_brush', 'flirt_ear_tuck', 'postcut_playful_wink']],
      ['sve_t_calm_wink_1x3', '1×3 Calm → Reveal → Wink', ['consultation_chair', 'tool_chair_spin_reveal', 'postcut_playful_wink']],
      ['sve_t_whisp_1x3', '1×3 Whisper → Ear-Tuck → Smirk', ['flirt_chair_whisper', 'flirt_ear_tuck', 'postcut_mirror_lipbite']],
      ['sve_t_bliss_1x3', '1×3 Basin → Towel → Dewy Smile', ['scalp_massage_rinse', 'nape_hot_towel_press', 'postcut_towel_slip']],
      ['sve_t_cape_1x3', '1×3 Cape Lean → Unfasten → Sweep', ['flirt_cape_collarbone', 'flirt_cape_unfasten', 'postcut_collarbone_sweep']],
      ['sve_t_bangs_1x3', '1×3 Trim → Lash Peek → Lip-Bite', ['scissor_curtain_bangs', 'postcut_bangs_finger_lips', 'postcut_mirror_lipbite']],
      ['sve_t_nape_1x3', '1×3 Clip High → Trace → Wink', ['flirt_cape_clip_adjust', 'nape_finger_velvet_trace', 'postcut_playful_wink']],
      ['sve_t_toss_1x3', '1×3 Dryer → Laugh → Admire', ['flirt_dryer_breeze', 'flirt_blowout_laugh', 'front_mirror_admire']],
      ['sve_t_stool_1x3', '1×3 Stool Lean → Chin-Tilt → Gaze', ['stool_barber_leaning', 'flirt_chin_tilt_trim', 'postcut_stool_lean']],
      ['sve_6_reveal_moods', '6 Post-Cut Reveal Moods 2×3', ['front_mirror_admire', 'postcut_coy_turn', 'postcut_mirror_lash_peek', 'postcut_mirror_lipbite', 'postcut_collarbone_sweep', 'postcut_playful_wink']],
      ['sve_6_intimate_arc', '6 Intimate Proximity Arc 2×3', ['flirt_cape_collarbone', 'flirt_chair_whisper', 'flirt_ear_tuck', 'flirt_chin_tilt_trim', 'flirt_collar_brush', 'flirt_cape_unfasten']],
      ['sve_6_bliss_spa', '6 Calm Bliss & Steam Arc 2×3', ['spa_paddle_brush', 'shampoo_basin', 'scalp_massage_rinse', 'nape_hot_towel_press', 'color_steamer_hood', 'postcut_towel_slip']],
      ['sve_6_solo_flirt', '6 Solo Post-Cut Flirty Roll 2×3', ['postcut_leaning_smirk', 'postcut_arm_lift', 'postcut_bangs_finger_lips', 'postcut_stool_lean', 'postcut_mirror_lipbite', 'postcut_playful_wink']],
      ['sve_6_laugh_joy', '6 Spontaneous Laughs & Joy 2×3', ['consultation_chair', 'flirt_blowout_laugh', 'tool_chair_spin_reveal', 'postcut_arm_lift', 'postcut_coy_turn', 'front_mirror_admire']],
      ['sve_6_bare_neck', '6 Bare-Neck & Collarbone Roll 2×3', ['flirt_cape_clip_adjust', 'nape_hot_towel_press', 'nape_finger_velvet_trace', 'flirt_collar_brush', 'flirt_cape_unfasten', 'postcut_collarbone_sweep']],
      ['sve_6_mirror_story', '6 Mirror-Gaze Storytelling 2×3', ['over_shoulder_mirror', 'flirt_mirror_bangs_check', 'flirt_mirror_fingers', 'postcut_mirror_lash_peek', 'postcut_mirror_lipbite', 'front_mirror_admire']]
    ] },
    { id: 'sl_fb_actions', label: '👩🏻‍🔧 Female Model as Barber Types (30 Arcs)', items: [
      ['sfb_shear_focus_2x2', 'FB: Focused Shear Cut 2×2', ['tool_cape_snap', 'spray_misting', 'scissor_blunt_perimeter', 'barber_satisfied_finish']],
      ['sfb_overcomb_2x2', 'FB: Scissor-Over-Comb Taper 2×2', ['carbon_comb_parting', 'scissor_over_comb', 'cut_fade_blend_sight', 'barber_satisfied_finish']],
      ['sfb_fade_line_2x2', 'FB: Skin-Fade & Sight Check 2×2', ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'barber_satisfied_finish']],
      ['sfb_razor_shave_2x2', 'FB: Straight-Razor Shave 2×2', ['tool_scuttle_lather', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['sfb_hot_towel_2x2', 'FB: Hot Towel & Steam Care 2×2', ['nape_hot_towel_press', 'steam_towel_nape', 'barber_alum_towel_finish', 'barber_satisfied_finish']],
      ['sfb_lather_whip_2x2', 'FB: Scuttle Lather & Swirl 2×2', ['tool_leather_strop', 'tool_scuttle_lather', 'barber_nape_lather_brush', 'barber_nape_razor_glide']],
      ['sfb_water_mist_2x2', 'FB: Backlit Mist & Parting 2×2', ['tool_cape_snap', 'active_flirt_mist_gaze', 'carbon_comb_parting', 'scissor_point_cutting']],
      ['sfb_guard_snap_2x2', 'FB: Guard Snap & Buzz Fade 2×2', ['active_flirt_clipper_guard', 'active_flirt_undercut_buzz', 'active_flirt_foil_jaw', 'active_flirt_clipper_brushoff']],
      ['sfb_ear_edge_2x2', 'FB: Behind-Ear Edge-Up 2×2', ['active_flirt_trimmer_ear', 'barber_nape_behind_ear_razor', 'cut_fade_blend_sight', 'barber_satisfied_finish']],
      ['sfb_beard_tint_2x2', 'FB: Beard & Root Tint Brush 2×2', ['consultation_chair', 'barber_beard_tint_brush', 'active_flirt_trimmer_ear', 'barber_satisfied_finish']],
      ['sfb_alum_cool_2x2', 'FB: Alum Block & Cool Towel 2×2', ['active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'post_shave_balm', 'tool_chair_spin_reveal']],
      ['sfb_duster_laugh_2x2', 'FB: Duster Sweep & Shared Laugh 2×2', ['active_flirt_clipper_brushoff', 'active_flirt_duster_shoulder', 'talcum_neck_duster', 'barber_satisfied_finish']],
      ['sfb_chair_spin_2x2', 'FB: Cut → Duster → Chair Spin 2×2', ['scissor_over_comb', 'talcum_neck_duster', 'tool_chair_spin_reveal', 'barber_satisfied_finish']],
      ['sfb_brow_clean_2x2', 'FB: Brow Micro-Shavette 2×2', ['groom_brow_shavette', 'side_profile_check', 'talcum_neck_duster', 'barber_satisfied_finish']],
      ['sfb_consult_lean_2x2', 'FB: Consult → Prep → Finish 2×2', ['consultation_chair', 'tool_cape_snap', 'scissor_point_cutting', 'barber_satisfied_finish']],
      ['sfb_t_strop_1x3', '1×3 FB: Strop → Shave → Alum', ['tool_leather_strop', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish']],
      ['sfb_t_fade_1x3', '1×3 FB: Fade → Sight → Spin', ['active_flirt_clipper_nape', 'cut_fade_blend_sight', 'tool_chair_spin_reveal']],
      ['sfb_t_tint_1x3', '1×3 FB: Tint Brush → Lineup → Done', ['barber_beard_tint_brush', 'active_flirt_trimmer_ear', 'barber_satisfied_finish']],
      ['sfb_t_mist_1x3', '1×3 FB: Mist → Scissor-Comb → Done', ['active_flirt_mist_gaze', 'scissor_over_comb', 'barber_satisfied_finish']],
      ['sfb_t_towel_1x3', '1×3 FB: Hot Towel → Balm → Spin', ['nape_hot_towel_press', 'post_shave_balm', 'tool_chair_spin_reveal']],
      ['sfb_t_ear_1x3', '1×3 FB: Ear Trim → Brush-Off → Done', ['active_flirt_trimmer_ear', 'active_flirt_clipper_brushoff', 'barber_satisfied_finish']],
      ['sfb_t_brow_1x3', '1×3 FB: Brow Shave → Duster → Done', ['groom_brow_shavette', 'talcum_neck_duster', 'barber_satisfied_finish']],
      ['sfb_t_nape_1x3', '1×3 FB: Nape Foil → Balm → Mirror', ['active_flirt_foil_jaw', 'barber_alum_towel_finish', 'active_flirt_rear_mirror_smirk']],
      ['sfb_6_master_cut', '6-Panel FB: Full Master Haircut 2×3', ['consultation_chair', 'tool_cape_snap', 'active_flirt_mist_gaze', 'scissor_over_comb', 'talcum_neck_duster', 'barber_satisfied_finish']],
      ['sfb_6_master_shave', '6-Panel FB: Full Royal Shave 2×3', ['tool_leather_strop', 'tool_scuttle_lather', 'nape_hot_towel_press', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'post_shave_balm']],
      ['sfb_6_master_fade', '6-Panel FB: Full Skin-Fade 2×3', ['tool_cape_snap', 'active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'active_flirt_foil_jaw', 'tool_chair_spin_reveal']],
      ['sfb_6_full_groom', '6-Panel FB: Complete Grooming 2×3', ['barber_beard_tint_brush', 'groom_brow_shavette', 'active_flirt_trimmer_ear', 'nape_hot_towel_press', 'barber_alum_towel_finish', 'barber_satisfied_finish']],
      ['sfb_6_nape_craft', '6-Panel FB: Nape Undercut & Line 2×3', ['flirt_cape_clip_adjust', 'active_flirt_undercut_buzz', 'barber_nape_behind_ear_razor', 'active_flirt_foil_jaw', 'barber_alum_towel_finish', 'active_flirt_rear_mirror_smirk']],
      ['sfb_6_casual_vibe', '6-Panel FB: Easy Candid Session 2×3', ['consultation_chair', 'active_flirt_cape_lean', 'active_flirt_mist_gaze', 'scissor_point_cutting', 'active_flirt_duster_shoulder', 'barber_satisfied_finish']],
      ['sfb_6_after_hours', '6-Panel FB: Quiet Late Session 2×3', ['mood_neon_afterhours', 'tool_leather_strop', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'tool_chair_spin_reveal', 'barber_satisfied_finish']]
    ] },
    { id: 'sl_texture_braids', label: '🌀 Curls, Texture, Updos & Braids (20 Arcs)', items: [
      ['stb_curl_sculpt_2x2', 'Dry Curl-by-Curl Sculpt 2×2', ['sectioning_clips', 'dry_curl_carving', 'diffuser_volume', 'front_mirror_admire']],
      ['stb_diffuser_halo_2x2', 'Hydrating Diffuser Curl Halo 2×2', ['shampoo_basin', 'spa_towel_turban', 'cut_curl_diffuser', 'postcut_playful_wink']],
      ['stb_festive_braid_2x2', 'Artisan Festive Braid Flow 2×2', ['carbon_comb_parting', 'cut_festive_braid', 'bridal_festive_pinset', 'side_profile_check']],
      ['stb_channel_carve_2x2', 'Crown Channel Carving 2×2', ['spray_misting', 'channel_carving_crown', 'diffuser_volume', 'over_shoulder_mirror']],
      ['stb_silk_press_2x2', 'Curls to Liquid Silk Press 2×2', ['shampoo_basin', 'blowout_round_brush', 'cut_silk_press', 'front_mirror_admire']],
      ['stb_glass_bevel_2x2', 'Flat-Iron Glass C-Bevel 2×2', ['spray_misting', 'blowout_curved_ends', 'flat_iron_c_bevel', 'postcut_coy_turn']],
      ['stb_bridal_pinset_2x2', 'Bridal Blowout Pin-Set 2×2', ['blowout_round_brush', 'bridal_festive_pinset', 'flirt_ear_tuck', 'front_mirror_admire']],
      ['stb_curly_wash_2x2', 'Basin Wash & Curl Assessment 2×2', ['shampoo_basin', 'scalp_massage_rinse', 'cut_curl_diffuser', 'postcut_towel_slip']],
      ['stb_wolf_diffuser_2x2', 'Wolf Shag Diffuser Bounce 2×2', ['cut_wolf_faceframe', 'feathering_razor_ends', 'diffuser_volume', 'postcut_collarbone_sweep']],
      ['stb_bulk_debulking_2x2', 'Thick-Hair Debulking & Lightness 2×2', ['sectioning_clips', 'thinning_shears_bulk', 'channel_carving_crown', 'front_mirror_admire']],
      ['stb_ucut_bounce_2x2', 'U-Cut Layer Bounce Arc 2×2', ['spray_misting', 'cut_ucut_back', 'blowout_curved_ends', 'nape_double_mirror_reveal']],
      ['stb_vcut_cascade_2x2', 'V-Cut Dramatic Cascade 2×2', ['sectioning_clips', 'cut_vcut_back', 'blowout_round_brush', 'nape_double_mirror_reveal']],
      ['stb_hime_sleek_2x2', 'Sharp Hime Cheek-Line Press 2×2', ['carbon_comb_parting', 'cut_hime_slice', 'cut_silk_press', 'side_profile_check']],
      ['stb_italian_plush_2x2', 'Italian Bob Plush Bevel 2×2', ['cut_italian_bob_curve', 'blowout_curved_ends', 'flat_iron_c_bevel', 'postcut_mirror_lipbite']],
      ['stb_bixie_texture_2x2', 'Bixie Tapered Texture Play 2×2', ['cut_bixie_nape', 'feathering_razor_ends', 'talcum_neck_duster', 'postcut_playful_wink']],
      ['stb_t_curl_diff_1x3', '1×3 Wash → Diffuser → Halo', ['shampoo_basin', 'diffuser_volume', 'front_mirror_admire']],
      ['stb_t_braid_pin_1x3', '1×3 Part → Braid → Reveal', ['carbon_comb_parting', 'cut_festive_braid', 'handheld_mirror_reveal']],
      ['stb_t_press_bevel_1x3', '1×3 Blow → Press → Mirror', ['blowout_round_brush', 'cut_silk_press', 'front_mirror_admire']],
      ['stb_t_dry_carve_1x3', '1×3 Clip → Dry Carve → Check', ['sectioning_clips', 'dry_curl_carving', 'side_profile_check']],
      ['stb_t_pinset_glow_1x3', '1×3 Brush → Pin-Set → Spin', ['blowout_round_brush', 'bridal_festive_pinset', 'tool_chair_spin_reveal']]
    ] },
    { id: 'sl_ayurvedic_scalp', label: '🌿 Scalp Rituals, Champi & Spa (20 Arcs)', items: [
      ['sas_champi_bliss_2x2', 'Warm Champi Oil & Steam 2×2', ['spa_paddle_brush', 'spa_champi_oil', 'spa_steam_infusion', 'spa_cold_rinse']],
      ['sas_detox_reset_2x2', 'Scalp Detox Deep Reset 2×2', ['spa_scalp_detox', 'shampoo_basin', 'scalp_massage_rinse', 'spa_towel_turban']],
      ['sas_bond_repair_2x2', 'Bond-Repair Gloss Treatment 2×2', ['shampoo_basin', 'spa_bond_mask', 'color_steamer_hood', 'blowout_curved_ends']],
      ['sas_steam_wrap_2x2', 'Hot Towel & Mist Calm 2×2', ['nape_hot_towel_press', 'steam_towel_nape', 'spa_steam_infusion', 'postcut_towel_slip']],
      ['sas_cold_seal_2x2', 'Cold-Water Cuticle Seal 2×2', ['spa_champi_oil', 'scalp_massage_rinse', 'spa_cold_rinse', 'front_mirror_admire']],
      ['sas_keratin_spa_2x2', 'Keratin Glass Spa Ritual 2×2', ['spa_scalp_detox', 'color_keratin_seal', 'flat_iron_c_bevel', 'color_gloss_inspect']],
      ['sas_basin_gaze_2x2', 'Relaxed Basin & Gloss Arc 2×2', ['flirt_basin_gaze', 'color_basin_gloss', 'spa_cold_rinse', 'spa_towel_turban']],
      ['sas_paddle_zen_2x2', 'Slow Paddle-Brush Calm 2×2', ['consultation_chair', 'spa_paddle_brush', 'spa_champi_oil', 'postcut_coy_turn']],
      ['sas_steamer_glow_2x2', 'Hooded Steamer Glow Arc 2×2', ['spa_bond_mask', 'color_steamer_hood', 'spa_towel_turban', 'blowout_round_brush']],
      ['sas_towel_unwrap_2x2', 'Steamed Towel Unwrap Calm 2×2', ['nape_hot_towel_press', 'active_flirt_steam_unwrap', 'postcut_towel_slip', 'front_mirror_admire']],
      ['sas_mask_rinse_2x2', 'Deep Mask & Gloss Blowout 2×2', ['spa_bond_mask', 'scalp_massage_rinse', 'blowout_round_brush', 'color_gloss_inspect']],
      ['sas_oil_to_silk_2x2', 'Oil Soak to Silky Shine 2×2', ['spa_champi_oil', 'shampoo_basin', 'cut_silk_press', 'front_mirror_admire']],
      ['sas_t_detox_oil_1x3', '1×3 Detox → Oil → Rinse', ['spa_scalp_detox', 'spa_champi_oil', 'spa_cold_rinse']],
      ['sas_t_steam_wrap_1x3', '1×3 Mask → Steam → Glow', ['spa_bond_mask', 'color_steamer_hood', 'front_mirror_admire']],
      ['sas_t_towel_calm_1x3', '1×3 Towel → Rinse → Turban', ['nape_hot_towel_press', 'scalp_massage_rinse', 'spa_towel_turban']],
      ['sas_t_basin_dry_1x3', '1×3 Basin → Mist → Blow', ['shampoo_basin', 'spray_misting', 'blowout_round_brush']],
      ['sas_6_ayurvedic_full', '6-Panel Full Champi Spa 2×3', ['spa_paddle_brush', 'spa_scalp_detox', 'spa_champi_oil', 'spa_steam_infusion', 'spa_cold_rinse', 'front_mirror_admire']],
      ['sas_6_bond_luxury', '6-Panel Luxury Bond & Gloss 2×3', ['consultation_chair', 'shampoo_basin', 'spa_bond_mask', 'color_steamer_hood', 'color_keratin_seal', 'color_gloss_inspect']],
      ['sas_6_steam_sanctuary', '6-Panel Steam & Towel Retreat 2×3', ['spa_paddle_brush', 'nape_hot_towel_press', 'steam_towel_nape', 'scalp_massage_rinse', 'spa_towel_turban', 'postcut_towel_slip']],
      ['sas_6_gloss_refresh', '6-Panel Weekend Gloss Reset 2×3', ['spa_scalp_detox', 'color_basin_gloss', 'spa_bond_mask', 'spa_cold_rinse', 'blowout_curved_ends', 'postcut_playful_wink']]
    ] },
    { id: 'sl_quick_bangs_styling', label: '✨ Quick Trims, Bangs & Reveals (20 Arcs)', items: [
      ['sqb_curtain_fast_2x2', 'Express Curtain Bangs Trim 2×2', ['spray_misting', 'scissor_curtain_bangs', 'blowout_curved_ends', 'postcut_mirror_lash_peek']],
      ['sqb_micro_bangs_2x2', 'Editorial Micro-Bangs Slice 2×2', ['comb_down_veil_soak', 'cut_micro_bangs', 'side_profile_check', 'postcut_playful_wink']],
      ['sqb_birkin_fringe_2x2', 'Birkin Fringe Polish 2×2', ['carbon_comb_parting', 'cut_birkin_bangs', 'flirt_mirror_bangs_check', 'front_mirror_admire']],
      ['sqb_butterfly_bangs_2x2', 'Twisted Butterfly Bangs 2×2', ['spray_misting', 'twisted_butterfly_bangs', 'cut_butterfly_wings', 'blowout_round_brush']],
      ['sqb_face_frame_2x2', 'Quick Face-Framing Refresh 2×2', ['sectioning_clips', 'scissor_face_framing', 'flirt_ear_tuck', 'front_mirror_admire']],
      ['sqb_blunt_dusting_2x2', 'Crisp Perimeter Dusting 2×2', ['spray_misting', 'scissor_blunt_perimeter', 'paddle_cape_sweep', 'nape_double_mirror_reveal']],
      ['sqb_veil_chop_2x2', 'Wet-Veil Dramatic Chop 2×2', ['comb_down_veil_soak', 'scissor_blunt_perimeter', 'postcut_bangs_finger_lips', 'front_mirror_admire']],
      ['sqb_dry_point_2x2', 'Dry Point-Cut Texture Touch 2×2', ['consultation_chair', 'scissor_point_cutting', 'cape_hair_dusting', 'postcut_leaning_smirk']],
      ['sqb_feather_ends_2x2', 'Razor Feathered Ends Polish 2×2', ['spray_misting', 'feathering_razor_ends', 'blowout_round_brush', 'postcut_collarbone_sweep']],
      ['sqb_double_mirror_2x2', 'Rear-View Perimeter Check 2×2', ['scissor_blunt_perimeter', 'talcum_neck_duster', 'nape_double_mirror_reveal', 'handheld_mirror_reveal']],
      ['sqb_chair_spin_2x2', 'Big Reveal Chair-Spin 2×2', ['tool_cape_snap', 'scissor_crown_layers', 'tool_chair_spin_reveal', 'postcut_playful_wink']],
      ['sqb_towel_blow_2x2', 'Wash → Towel → Quick Dry 2×2', ['shampoo_basin', 'spa_towel_turban', 'flirt_dryer_breeze', 'front_mirror_admire']],
      ['sqb_t_bangs_check_1x3', '1×3 Mist → Bangs → Check', ['spray_misting', 'scissor_curtain_bangs', 'flirt_mirror_bangs_check']],
      ['sqb_t_dust_spin_1x3', '1×3 Trim → Dust → Spin', ['scissor_blunt_perimeter', 'cape_hair_dusting', 'tool_chair_spin_reveal']],
      ['sqb_t_birkin_wink_1x3', '1×3 Veil → Birkin → Wink', ['comb_down_veil_soak', 'cut_birkin_bangs', 'postcut_playful_wink']],
      ['sqb_t_frame_tuck_1x3', '1×3 Clip → Frame → Tuck', ['sectioning_clips', 'scissor_face_framing', 'flirt_ear_tuck']],
      ['sqb_t_razor_blow_1x3', '1×3 Razor → Blow → Smile', ['feathering_razor_ends', 'blowout_round_brush', 'front_mirror_admire']],
      ['sqb_t_snap_cut_1x3', '1×3 Cape → Point → Reveal', ['tool_cape_snap', 'scissor_point_cutting', 'handheld_mirror_reveal']],
      ['sqb_t_micro_prof_1x3', '1×3 Micro → Profile → Gaze', ['cut_micro_bangs', 'side_profile_check', 'postcut_mirror_lipbite']],
      ['sqb_t_sweep_done_1x3', '1×3 Sweep → Duster → Done', ['paddle_cape_sweep', 'talcum_neck_duster', 'front_mirror_admire']]
    ] },
    { id: 'sl_extra_sheets', label: '🎞️ Extra Triptychs & 2×3 Story Sheets (20 Arcs)', items: [
      ['sxs_6_french_bob_full', '6-Panel Full French Bob Cut 2×3', ['consultation_chair', 'tool_cape_snap', 'spray_misting', 'cut_french_bob_chin', 'blowout_curved_ends', 'postcut_playful_wink']],
      ['sxs_6_pixie_full', '6-Panel Full Pixie Chop 2×3', ['consultation_chair', 'scissor_blunt_perimeter', 'cut_pixie_crown', 'feathering_razor_ends', 'talcum_neck_duster', 'front_mirror_admire']],
      ['sxs_6_butterfly_full', '6-Panel Full Butterfly Layers 2×3', ['shampoo_basin', 'sectioning_clips', 'twisted_butterfly_bangs', 'cut_butterfly_wings', 'blowout_round_brush', 'postcut_collarbone_sweep']],
      ['sxs_6_wolf_full', '6-Panel Full Wolf Shag Arc 2×3', ['spray_misting', 'cut_wolf_faceframe', 'feathering_razor_ends', 'channel_carving_crown', 'diffuser_volume', 'postcut_coy_turn']],
      ['sxs_6_hime_full', '6-Panel Full Hime Precision 2×3', ['carbon_comb_parting', 'comb_down_veil_soak', 'cut_hime_slice', 'flat_iron_c_bevel', 'side_profile_check', 'front_mirror_admire']],
      ['sxs_6_balayage_full', '6-Panel Balayage & Gloss Sheet 2×3', ['consultation_chair', 'color_foil_balayage', 'color_foil_check', 'color_basin_gloss', 'blowout_round_brush', 'color_gloss_inspect']],
      ['sxs_6_root_color_full', '6-Panel Root Touch & Blowout 2×3', ['carbon_comb_parting', 'color_root_touchup', 'color_steamer_hood', 'spa_cold_rinse', 'blowout_curved_ends', 'front_mirror_admire']],
      ['sxs_6_stool_intimate', '6-Panel Low-Stool Intimate Roll 2×3', ['stool_barber_leaning', 'flirt_cape_collarbone', 'stool_scissor_close', 'flirt_chin_tilt_trim', 'stool_nape_intimate', 'postcut_stool_lean']],
      ['sxs_6_backstage_prep', '6-Panel Backstage Show Prep 2×3', ['mood_backstage_prep', 'sectioning_clips', 'blowout_round_brush', 'bridal_festive_pinset', 'flirt_ear_tuck', 'front_mirror_admire']],
      ['sxs_6_monsoon_salon', '6-Panel Rainy Monsoon Salon 2×3', ['mood_monsoon_chai', 'tool_cape_snap', 'spray_misting', 'scissor_face_framing', 'talcum_neck_duster', 'postcut_playful_wink']],
      ['sxs_6_bw_classic', '6-Panel Monochrome Craft Sheet 2×3', ['mood_bw_barbershop', 'macro_hands_tools', 'scissor_over_comb', 'razor_perimeter_nape', 'side_profile_check', 'handheld_mirror_reveal']],
      ['sxs_6_penthouse_glam', '6-Panel Penthouse Blowout Sheet 2×3', ['mood_penthouse_blowout', 'shampoo_basin', 'blowout_round_brush', 'flat_iron_c_bevel', 'over_shoulder_mirror', 'postcut_mirror_lipbite']],
      ['sxs_6_1970s_retro', '6-Panel 1970s Teak Shop Roll 2×3', ['era_1970s_teak', 'wide_shop_bustle', 'spray_misting', 'scissor_blunt_perimeter', 'blowout_curved_ends', 'front_mirror_admire']],
      ['sxs_6_parisian_chic', '6-Panel Parisian Salon Study 2×3', ['era_parisian_molding', 'consultation_chair', 'cut_french_bob_chin', 'flirt_ear_tuck', 'side_profile_check', 'postcut_coy_turn']],
      ['sxs_6_tokyo_minimal', '6-Panel Tokyo Minimal Study 2×3', ['era_tokyo_minimal', 'carbon_comb_parting', 'scissor_point_cutting', 'cut_silk_press', 'side_profile_check', 'front_mirror_admire']],
      ['sxs_6_nape_taper', '6-Panel Nape Taper & Razor 2×3', ['flirt_cape_clip_adjust', 'nape_triangle_carve', 'razor_perimeter_nape', 'nape_finger_velvet_trace', 'talcum_neck_duster', 'nape_double_mirror_reveal']],
      ['sxs_6_cape_ritual', '6-Panel Cape & Cleanup Roll 2×3', ['chair_hydraulic', 'tool_cape_snap', 'spray_misting', 'paddle_cape_sweep', 'cape_hair_dusting', 'flirt_cape_unfasten']],
      ['sxs_t_1950s_1x3', '1×3 1950s Chrome Shop Trio', ['era_1950s_chrome', 'scissor_over_comb', 'front_mirror_admire']],
      ['sxs_t_courtyard_1x3', '1×3 Golden Courtyard Trim', ['mood_courtyard_golden', 'scissor_blunt_perimeter', 'postcut_coy_turn']],
      ['sxs_t_mirrorless_1x3', '1×3 Mirrorless Studio Study', ['mood_mirrorless_studio', 'scissor_face_framing', 'side_profile_check']]
    ] }
  ];

  // --- MEGA EXPANSION: SALON (+255 packs across 6 curated libraries using verified scene IDs) ---
  (() => {
    const mkCutTrios = [
      ['french_bob', 'French Bob', 'cut_french_bob_chin', 'blowout_curved_ends'],
      ['italian_bob', 'Italian Bob', 'cut_italian_bob_curve', 'flat_iron_c_bevel'],
      ['bixie', 'Tapered Bixie', 'cut_bixie_nape', 'feathering_razor_ends'],
      ['wolf', 'Wolf Shag', 'cut_wolf_faceframe', 'diffuser_volume'],
      ['butterfly', 'Butterfly Layers', 'cut_butterfly_wings', 'blowout_round_brush'],
      ['hime', 'Sharp Hime', 'cut_hime_slice', 'cut_silk_press'],
      ['pixie', 'Pixie Crop', 'cut_pixie_crown', 'talcum_neck_duster'],
      ['micro', 'Micro Bangs', 'cut_micro_bangs', 'side_profile_check'],
      ['birkin', 'Birkin Fringe', 'cut_birkin_bangs', 'flirt_mirror_bangs_check'],
      ['curtain', 'Curtain Bangs', 'scissor_curtain_bangs', 'blowout_curved_ends'],
      ['ucut', 'U-Cut Layers', 'cut_ucut_back', 'nape_double_mirror_reveal'],
      ['vcut', 'V-Cut Cascade', 'cut_vcut_back', 'nape_double_mirror_reveal'],
      ['silk', 'Silk Press', 'cut_silk_press', 'flat_iron_c_bevel'],
      ['curl', 'Curl Diffuser', 'cut_curl_diffuser', 'dry_curl_carving'],
      ['braid', 'Festive Braid', 'cut_festive_braid', 'bridal_festive_pinset']
    ];
    SL_TYPE_GROUPS.push({
      id: 'sl_iconic_cuts_pro',
      label: '💇‍♀️ Iconic Cuts Complete Library (45 Arcs)',
      items: mkCutTrios.flatMap(([s, name, mid, fin]) => [
        [`slcp_${s}_2x2`, `${name} Full Session 2×2`, ['tool_cape_snap', 'spray_misting', mid, fin]],
        [`slcp_${s}_1x3`, `1×3 ${name}: Prep → Cut → Reveal`, ['spray_misting', mid, 'front_mirror_admire']],
        [`slcp_${s}_2x3`, `6-Panel ${name} Story 2×3`, ['consultation_chair', 'sectioning_clips', 'spray_misting', mid, fin, 'postcut_playful_wink']]
      ])
    });

    const mkColor = [
      ['balayage', 'Balayage Foil', 'color_foil_balayage', 'color_foil_check'],
      ['root', 'Root Touch-Up', 'color_root_touchup', 'color_basin_gloss'],
      ['gloss', 'Mirror Gloss', 'color_basin_gloss', 'color_gloss_inspect'],
      ['keratin', 'Keratin Glass', 'color_keratin_seal', 'flat_iron_c_bevel'],
      ['steamer', 'Hooded Steamer', 'color_steamer_hood', 'spa_bond_mask'],
      ['detox', 'Scalp Detox', 'spa_scalp_detox', 'scalp_massage_rinse'],
      ['champi', 'Champi Oil', 'spa_champi_oil', 'spa_steam_infusion'],
      ['bond', 'Bond Repair', 'spa_bond_mask', 'spa_cold_rinse'],
      ['turban', 'Steam Turban', 'spa_towel_turban', 'active_flirt_steam_unwrap'],
      ['rinse', 'Cold Cuticle Seal', 'scalp_massage_rinse', 'spa_cold_rinse'],
      ['paddle', 'Paddle Reset', 'spa_paddle_brush', 'spa_champi_oil'],
      ['basin', 'Basin Glow', 'flirt_basin_gaze', 'color_basin_gloss'],
      ['towel', 'Hot Towel Spa', 'nape_hot_towel_press', 'steam_towel_nape']
    ];
    SL_TYPE_GROUPS.push({
      id: 'sl_color_chemistry_pro',
      label: '🎨 Color, Gloss & Spa Complete Library (39 Arcs)',
      items: mkColor.flatMap(([s, name, a, b]) => [
        [`slcc_${s}_2x2`, `${name} Ritual 2×2`, ['consultation_chair', a, b, 'front_mirror_admire']],
        [`slcc_${s}_1x3`, `1×3 ${name}: Prep → Care → Shine`, [a, b, 'color_gloss_inspect']],
        [`slcc_${s}_2x3`, `6-Panel ${name} Arc 2×3`, ['consultation_chair', 'shampoo_basin', a, b, 'blowout_round_brush', 'postcut_playful_wink']]
      ])
    });

    const mkBarber = [
      ['razor', 'Straight Razor', 'tool_leather_strop', 'barber_nape_razor_glide'],
      ['lather', 'Scuttle Lather', 'tool_scuttle_lather', 'barber_nape_lather_brush'],
      ['balm', 'Shave & Balm', 'barber_nape_shave_balm', 'post_shave_balm'],
      ['alum', 'Alum Cool Finish', 'barber_alum_towel_finish', 'nape_hot_towel_press'],
      ['fade', 'Skin Fade Blend', 'cut_fade_blend_sight', 'active_flirt_clipper_nape'],
      ['guard', 'Clipper Guard', 'active_flirt_clipper_guard', 'active_flirt_clipper_comb'],
      ['undercut', 'Undercut Buzz', 'active_flirt_undercut_buzz', 'nape_triangle_carve'],
      ['foil', 'Foil Jawline', 'active_flirt_foil_jaw', 'active_flirt_clipper_brushoff'],
      ['ear', 'Ear Trimmer Line', 'active_flirt_trimmer_ear', 'barber_nape_behind_ear_razor'],
      ['sideburn', 'Sideburn Crisp', 'active_flirt_trimmer_sideburn', 'side_profile_check'],
      ['brow', 'Brow Shavette', 'groom_brow_shavette', 'talcum_neck_duster'],
      ['beard', 'Beard Tint Brush', 'barber_beard_tint_brush', 'active_flirt_razor_collarbone'],
      ['overcomb', 'Scissor-Over-Comb', 'scissor_over_comb', 'carbon_comb_parting'],
      ['perim', 'Nape Perimeter', 'razor_perimeter_nape', 'nape_double_mirror_reveal'],
      ['shave', 'Hot Towel Shave', 'steam_towel_nape', 'active_flirt_razor_collarbone']
    ];
    SL_TYPE_GROUPS.push({
      id: 'sl_barber_fade_razor_pro',
      label: '🪒 Master Barber, Fade & Razor Pro (45 Arcs)',
      items: mkBarber.flatMap(([s, name, a, b]) => [
        [`slbr_${s}_2x2`, `${name} Craft 2×2`, ['tool_cape_snap', a, b, 'talcum_neck_duster']],
        [`slbr_${s}_1x3`, `1×3 ${name}: Prep → Craft → Finish`, [a, b, 'handheld_mirror_reveal']],
        [`slbr_${s}_2x3`, `6-Panel ${name} Session 2×3`, ['consultation_chair', 'tool_cape_snap', a, b, 'talcum_neck_duster', 'barber_satisfied_finish']]
      ])
    });

    const mkIntimate = [
      ['stool', 'Low Stool Lean', 'stool_barber_leaning', 'postcut_stool_lean'],
      ['stool_cut', 'Stool Close Cut', 'stool_scissor_close', 'stool_nape_intimate'],
      ['whisper', 'Chair Whisper', 'flirt_chair_whisper', 'flirt_ear_tuck'],
      ['chin', 'Chin-Tilt Trim', 'flirt_chin_tilt_trim', 'postcut_mirror_lipbite'],
      ['collar', 'Cape Collarbone', 'flirt_cape_collarbone', 'flirt_collar_brush'],
      ['unfasten', 'Cape Unfasten', 'flirt_cape_unfasten', 'postcut_collarbone_sweep'],
      ['clip', 'High Clip Lift', 'flirt_cape_clip_adjust', 'nape_finger_velvet_trace'],
      ['lash', 'Lash Mirror Peek', 'postcut_mirror_lash_peek', 'postcut_playful_wink'],
      ['lip', 'Bangs & Lip-Bite', 'postcut_bangs_finger_lips', 'postcut_mirror_lipbite'],
      ['smirk', 'Leaning Smirk', 'postcut_leaning_smirk', 'postcut_coy_turn'],
      ['laugh', 'Blowout Laugh', 'flirt_blowout_laugh', 'flirt_dryer_breeze'],
      ['arm', 'Post-Cut Stretch', 'postcut_arm_lift', 'postcut_collarbone_sweep'],
      ['mist', 'Mist Gaze', 'active_flirt_mist_gaze', 'active_flirt_cape_lean'],
      ['towel_s', 'Damp Towel Slip', 'postcut_towel_slip', 'flirt_mirror_fingers'],
      ['duster_s', 'Duster Shoulder', 'active_flirt_duster_shoulder', 'active_flirt_rear_mirror_smirk']
    ];
    SL_TYPE_GROUPS.push({
      id: 'sl_intimacy_reactions_pro',
      label: '🔥 Intimate Proximity & Client Reactions Pro (45 Arcs)',
      items: mkIntimate.flatMap(([s, name, a, b]) => [
        [`slir_${s}_2x2`, `${name} Moment 2×2`, ['consultation_chair', a, b, 'postcut_playful_wink']],
        [`slir_${s}_1x3`, `1×3 ${name} Trio`, [a, b, 'front_mirror_admire']],
        [`slir_${s}_2x3`, `6-Panel ${name} Roll 2×3`, ['tool_cape_snap', 'spray_misting', a, b, 'over_shoulder_mirror', 'postcut_playful_wink']]
      ])
    });

    const mkEras = [
      ['c1950', '1950s Chrome', 'era_1950s_chrome'],
      ['c1970', '1970s Teak', 'era_1970s_teak'],
      ['paris', 'Parisian Molding', 'era_parisian_molding'],
      ['tokyo', 'Tokyo Minimal', 'era_tokyo_minimal'],
      ['monsoon', 'Monsoon Chai', 'mood_monsoon_chai'],
      ['neon', 'Neon After-Hours', 'mood_neon_afterhours'],
      ['court', 'Golden Courtyard', 'mood_courtyard_golden'],
      ['bw', 'B&W Barbershop', 'mood_bw_barbershop'],
      ['pent', 'Penthouse Blowout', 'mood_penthouse_blowout'],
      ['mless', 'Mirrorless Studio', 'mood_mirrorless_studio'],
      ['stage', 'Backstage Prep', 'mood_backstage_prep'],
      ['bustle', 'Busy Classic Shop', 'wide_shop_bustle'],
      ['bridal', 'Festive Bridal Suite', 'bridal_festive_pinset']
    ];
    SL_TYPE_GROUPS.push({
      id: 'sl_shop_eras_moods_pro',
      label: '🌍 Eras, Atmospheres & Shop Vibes Pro (39 Arcs)',
      items: mkEras.flatMap(([s, name, env]) => [
        [`slem_${s}_2x2`, `${name} Cut 2×2`, [env, 'spray_misting', 'scissor_face_framing', 'front_mirror_admire']],
        [`slem_${s}_1x3`, `1×3 ${name} Study`, [env, 'scissor_point_cutting', 'postcut_coy_turn']],
        [`slem_${s}_2x3`, `6-Panel ${name} Story 2×3`, [env, 'tool_cape_snap', 'spray_misting', 'scissor_blunt_perimeter', 'blowout_round_brush', 'handheld_mirror_reveal']]
      ])
    });

    const mkFB = [
      ['shear', 'FB Shear Taper', 'scissor_over_comb', 'scissor_point_cutting'],
      ['razor', 'FB Straight Razor', 'tool_leather_strop', 'active_flirt_razor_collarbone'],
      ['lather', 'FB Scuttle Lather', 'tool_scuttle_lather', 'barber_nape_lather_brush'],
      ['fade', 'FB Clipper Fade', 'active_flirt_clipper_guard', 'cut_fade_blend_sight'],
      ['nape', 'FB Nape Undercut', 'active_flirt_undercut_buzz', 'barber_nape_behind_ear_razor'],
      ['foil', 'FB Foil Lineup', 'active_flirt_foil_jaw', 'active_flirt_clipper_brushoff'],
      ['ear', 'FB Ear Detail', 'active_flirt_trimmer_ear', 'active_flirt_trimmer_sideburn'],
      ['brow', 'FB Brow Shavette', 'groom_brow_shavette', 'talcum_neck_duster'],
      ['beard', 'FB Beard Tint', 'barber_beard_tint_brush', 'barber_alum_towel_finish'],
      ['towel', 'FB Hot Towel', 'nape_hot_towel_press', 'active_flirt_steam_unwrap'],
      ['mist', 'FB Backlit Mist', 'active_flirt_mist_gaze', 'carbon_comb_parting'],
      ['duster', 'FB Duster Finish', 'active_flirt_duster_shoulder', 'active_flirt_rear_mirror_smirk'],
      ['cape', 'FB Cape & Lean', 'active_flirt_cape_lean', 'tool_cape_snap'],
      ['balm', 'FB Balm & Spin', 'post_shave_balm', 'tool_chair_spin_reveal']
    ];
    SL_TYPE_GROUPS.push({
      id: 'sl_female_barber_pro',
      label: '👩🏻‍🔧 Female Model as Barber Pro Library (42 Arcs)',
      items: mkFB.flatMap(([s, name, a, b]) => [
        [`slfb_${s}_2x2`, `${name} 2×2`, ['consultation_chair', a, b, 'barber_satisfied_finish']],
        [`slfb_${s}_1x3`, `1×3 ${name}`, [a, b, 'barber_satisfied_finish']],
        [`slfb_${s}_2x3`, `6-Panel ${name} 2×3`, ['consultation_chair', 'tool_cape_snap', a, b, 'talcum_neck_duster', 'barber_satisfied_finish']]
      ])
    });
  })();
  SL_MATRIX_GROUPS.push(...SL_TYPE_GROUPS);

  SL_MATRIX_GROUPS.forEach(grp => {
    SALON_PRESET_GROUPS.splice(SALON_PRESET_GROUPS.length - 1, 0, {
      id: grp.id,
      label: grp.label,
      items: grp.items.map(([k, l]) => [k, l])
    });
    grp.items.forEach(([k, l, scenes]) => {
      COLLAGE_PRESETS[k] = scenes;
      salonCollageFlow.push(O(l, k, grp.id));
    });
  });

  // --- ALL-CATEGORY BOOST: +10 unique arcs added to EVERY SINGLE Salon category (29 cats × 10 = +290 packs) ---
  (() => {
    const SL_CAT_SCENES = {
      classic: [['consultation_chair', 'spray_misting', 'scissor_blunt_perimeter', 'front_mirror_admire'], ['tool_cape_snap', 'carbon_comb_parting', 'scissor_crown_layers', 'blowout_round_brush'], ['spray_misting', 'scissor_point_cutting', 'blowout_curved_ends', 'side_profile_check'], ['shampoo_basin', 'sectioning_clips', 'scissor_face_framing', 'handheld_mirror_reveal'], ['tool_cape_snap', 'scissor_over_comb', 'talcum_neck_duster', 'nape_double_mirror_reveal'], ['consultation_chair', 'spray_misting', 'feathering_razor_ends', 'front_mirror_admire'], ['spray_misting', 'thinning_shears_bulk', 'blowout_round_brush', 'postcut_coy_turn'], ['sectioning_clips', 'scissor_blunt_perimeter', 'flat_iron_c_bevel', 'over_shoulder_mirror'], ['shampoo_basin', 'spa_towel_turban', 'scissor_crown_layers', 'tool_chair_spin_reveal'], ['tool_cape_snap', 'paddle_cape_sweep', 'cape_hair_dusting', 'front_mirror_admire']],
      coloring_spa: [['color_foil_balayage', 'color_foil_check', 'color_basin_gloss', 'color_gloss_inspect'], ['color_root_touchup', 'color_steamer_hood', 'spa_cold_rinse', 'blowout_round_brush'], ['spa_scalp_detox', 'spa_champi_oil', 'spa_steam_infusion', 'spa_towel_turban'], ['shampoo_basin', 'spa_bond_mask', 'color_steamer_hood', 'blowout_curved_ends'], ['spa_paddle_brush', 'color_keratin_seal', 'flat_iron_c_bevel', 'color_gloss_inspect'], ['color_foil_balayage', 'color_basin_gloss', 'spa_cold_rinse', 'postcut_coy_turn'], ['spa_scalp_detox', 'scalp_massage_rinse', 'spa_bond_mask', 'front_mirror_admire'], ['color_root_touchup', 'color_foil_check', 'blowout_curved_ends', 'handheld_mirror_reveal'], ['spa_champi_oil', 'steam_towel_nape', 'spa_towel_turban', 'postcut_towel_slip'], ['shampoo_basin', 'color_keratin_seal', 'blowout_round_brush', 'postcut_playful_wink']],
      editorial_mood: [['mood_monsoon_chai', 'spray_misting', 'scissor_face_framing', 'postcut_coy_turn'], ['mood_neon_afterhours', 'scissor_point_cutting', 'talcum_neck_duster', 'postcut_playful_wink'], ['mood_courtyard_golden', 'spray_misting', 'scissor_blunt_perimeter', 'side_profile_check'], ['mood_bw_barbershop', 'macro_hands_tools', 'scissor_over_comb', 'handheld_mirror_reveal'], ['mood_penthouse_blowout', 'blowout_round_brush', 'flat_iron_c_bevel', 'over_shoulder_mirror'], ['mood_mirrorless_studio', 'carbon_comb_parting', 'scissor_face_framing', 'side_profile_check'], ['mood_backstage_prep', 'sectioning_clips', 'bridal_festive_pinset', 'front_mirror_admire'], ['era_1950s_chrome', 'scissor_over_comb', 'razor_perimeter_nape', 'handheld_mirror_reveal'], ['era_1970s_teak', 'spray_misting', 'blowout_curved_ends', 'postcut_coy_turn'], ['era_parisian_molding', 'cut_french_bob_chin', 'flirt_ear_tuck', 'front_mirror_admire']],
      active_2p: [['consultation_chair', 'tool_cape_snap', 'spray_misting', 'scissor_blunt_perimeter'], ['carbon_comb_parting', 'scissor_over_comb', 'talcum_neck_duster', 'handheld_mirror_reveal'], ['sectioning_clips', 'scissor_crown_layers', 'blowout_round_brush', 'front_mirror_admire'], ['comb_down_veil_soak', 'scissor_curtain_bangs', 'blowout_curved_ends', 'side_profile_check'], ['shampoo_basin', 'scalp_massage_rinse', 'spa_towel_turban', 'blowout_round_brush'], ['spray_misting', 'scissor_point_cutting', 'paddle_cape_sweep', 'tool_chair_spin_reveal'], ['tool_cape_snap', 'thinning_shears_bulk', 'cape_hair_dusting', 'over_shoulder_mirror'], ['carbon_comb_parting', 'scissor_face_framing', 'flat_iron_c_bevel', 'front_mirror_admire'], ['spray_misting', 'channel_carving_crown', 'diffuser_volume', 'side_profile_check'], ['consultation_chair', 'wide_shop_bustle', 'macro_hands_tools', 'barber_satisfied_finish']],
      sexy_2p: [['flirt_cape_collarbone', 'flirt_chair_whisper', 'flirt_ear_tuck', 'postcut_playful_wink'], ['flirt_chin_tilt_trim', 'flirt_collar_brush', 'flirt_cape_unfasten', 'postcut_collarbone_sweep'], ['stool_barber_leaning', 'stool_scissor_close', 'stool_nape_intimate', 'postcut_stool_lean'], ['flirt_cape_clip_adjust', 'nape_finger_velvet_trace', 'flirt_ear_tuck', 'postcut_coy_turn'], ['flirt_mirror_bangs_check', 'flirt_mirror_fingers', 'postcut_mirror_lash_peek', 'postcut_mirror_lipbite'], ['flirt_basin_gaze', 'active_flirt_steam_unwrap', 'postcut_towel_slip', 'front_mirror_admire'], ['flirt_blowout_laugh', 'flirt_dryer_breeze', 'postcut_collarbone_sweep', 'postcut_playful_wink'], ['active_flirt_mist_gaze', 'active_flirt_cape_lean', 'active_flirt_duster_shoulder', 'active_flirt_rear_mirror_smirk'], ['flirt_cape_collarbone', 'flirt_chin_tilt_trim', 'postcut_bangs_finger_lips', 'postcut_mirror_lipbite'], ['stool_barber_leaning', 'flirt_chair_whisper', 'active_flirt_duster_shoulder', 'postcut_playful_wink']],
      solo_flirt: [['postcut_leaning_smirk', 'postcut_arm_lift', 'postcut_collarbone_sweep', 'postcut_playful_wink'], ['postcut_bangs_finger_lips', 'postcut_mirror_lash_peek', 'postcut_mirror_lipbite', 'postcut_coy_turn'], ['postcut_towel_slip', 'postcut_stool_lean', 'postcut_arm_lift', 'front_mirror_admire'], ['over_shoulder_mirror', 'postcut_coy_turn', 'flirt_ear_tuck', 'postcut_playful_wink'], ['postcut_mirror_lipbite', 'postcut_collarbone_sweep', 'side_profile_check', 'postcut_leaning_smirk'], ['postcut_arm_lift', 'postcut_bangs_finger_lips', 'postcut_coy_turn', 'postcut_playful_wink'], ['postcut_stool_lean', 'postcut_mirror_lash_peek', 'postcut_collarbone_sweep', 'front_mirror_admire'], ['postcut_towel_slip', 'flirt_ear_tuck', 'postcut_mirror_lipbite', 'postcut_playful_wink'], ['postcut_leaning_smirk', 'over_shoulder_mirror', 'postcut_bangs_finger_lips', 'front_mirror_admire'], ['postcut_coy_turn', 'postcut_arm_lift', 'postcut_mirror_lash_peek', 'postcut_playful_wink']],
      shaving_barber: [['tool_leather_strop', 'tool_scuttle_lather', 'barber_nape_lather_brush', 'barber_nape_razor_glide'], ['steam_towel_nape', 'active_flirt_razor_collarbone', 'barber_alum_towel_finish', 'post_shave_balm'], ['barber_nape_lather_brush', 'barber_nape_behind_ear_razor', 'barber_nape_shave_balm', 'barber_satisfied_finish'], ['tool_scuttle_lather', 'groom_brow_shavette', 'talcum_neck_duster', 'handheld_mirror_reveal'], ['nape_hot_towel_press', 'active_flirt_razor_collarbone', 'post_shave_balm', 'tool_chair_spin_reveal'], ['tool_leather_strop', 'barber_beard_tint_brush', 'barber_alum_towel_finish', 'barber_satisfied_finish'], ['armpit_shave', 'steam_towel_nape', 'post_shave_balm', 'barber_satisfied_finish'], ['chest_hair_shave', 'barber_alum_towel_finish', 'post_shave_balm', 'barber_satisfied_finish'], ['body_hair_shave', 'nape_hot_towel_press', 'post_shave_balm', 'barber_satisfied_finish'], ['tool_leather_strop', 'active_flirt_foil_jaw', 'barber_alum_towel_finish', 'tool_chair_spin_reveal']],
      nape_undercut: [['flirt_cape_clip_adjust', 'active_flirt_undercut_buzz', 'nape_triangle_carve', 'nape_double_mirror_reveal'], ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'razor_perimeter_nape', 'talcum_neck_duster'], ['nape_triangle_carve', 'active_flirt_foil_jaw', 'nape_finger_velvet_trace', 'nape_double_mirror_reveal'], ['active_flirt_trimmer_ear', 'barber_nape_behind_ear_razor', 'active_flirt_clipper_brushoff', 'side_profile_check'], ['cut_fade_blend_sight', 'active_flirt_trimmer_sideburn', 'razor_perimeter_nape', 'active_flirt_rear_mirror_smirk'], ['flirt_cape_clip_adjust', 'active_flirt_clipper_comb', 'active_flirt_foil_jaw', 'nape_double_mirror_reveal'], ['active_flirt_undercut_buzz', 'barber_nape_lather_brush', 'barber_nape_razor_glide', 'nape_finger_velvet_trace'], ['active_flirt_clipper_nape', 'active_flirt_duster_shoulder', 'talcum_neck_duster', 'nape_double_mirror_reveal'], ['nape_hot_towel_press', 'active_flirt_undercut_buzz', 'barber_alum_towel_finish', 'nape_double_mirror_reveal'], ['active_flirt_trimmer_ear', 'active_flirt_clipper_nape', 'nape_triangle_carve', 'postcut_playful_wink']],
      salon_triptychs: [['spray_misting', 'scissor_blunt_perimeter', 'front_mirror_admire'], ['shampoo_basin', 'blowout_round_brush', 'postcut_playful_wink'], ['carbon_comb_parting', 'scissor_crown_layers', 'side_profile_check'], ['comb_down_veil_soak', 'scissor_curtain_bangs', 'flirt_mirror_bangs_check'], ['tool_leather_strop', 'barber_nape_razor_glide', 'barber_alum_towel_finish'], ['active_flirt_clipper_guard', 'cut_fade_blend_sight', 'nape_double_mirror_reveal'], ['spa_scalp_detox', 'spa_champi_oil', 'spa_cold_rinse'], ['color_foil_balayage', 'color_basin_gloss', 'color_gloss_inspect'], ['cut_french_bob_chin', 'blowout_curved_ends', 'postcut_coy_turn'], ['mood_monsoon_chai', 'scissor_face_framing', 'handheld_mirror_reveal']],
      cut_specific: [['spray_misting', 'cut_french_bob_chin', 'blowout_curved_ends', 'postcut_coy_turn'], ['sectioning_clips', 'cut_italian_bob_curve', 'flat_iron_c_bevel', 'front_mirror_admire'], ['spray_misting', 'cut_bixie_nape', 'feathering_razor_ends', 'postcut_playful_wink'], ['sectioning_clips', 'cut_wolf_faceframe', 'diffuser_volume', 'side_profile_check'], ['twisted_butterfly_bangs', 'cut_butterfly_wings', 'blowout_round_brush', 'postcut_collarbone_sweep'], ['carbon_comb_parting', 'cut_hime_slice', 'cut_silk_press', 'front_mirror_admire'], ['consultation_chair', 'cut_pixie_crown', 'talcum_neck_duster', 'postcut_playful_wink'], ['comb_down_veil_soak', 'cut_micro_bangs', 'side_profile_check', 'postcut_mirror_lipbite'], ['carbon_comb_parting', 'cut_birkin_bangs', 'flirt_mirror_bangs_check', 'front_mirror_admire'], ['sectioning_clips', 'cut_vcut_back', 'blowout_curved_ends', 'nape_double_mirror_reveal']],
      default_4: [['consultation_chair', 'spray_misting', 'scissor_blunt_perimeter', 'front_mirror_admire'], ['tool_cape_snap', 'carbon_comb_parting', 'scissor_face_framing', 'side_profile_check'], ['sectioning_clips', 'scissor_point_cutting', 'blowout_round_brush', 'postcut_coy_turn'], ['shampoo_basin', 'spa_towel_turban', 'blowout_curved_ends', 'postcut_playful_wink'], ['spray_misting', 'scissor_crown_layers', 'talcum_neck_duster', 'handheld_mirror_reveal'], ['tool_cape_snap', 'macro_hands_tools', 'scissor_over_comb', 'over_shoulder_mirror'], ['carbon_comb_parting', 'feathering_razor_ends', 'paddle_cape_sweep', 'nape_double_mirror_reveal'], ['spray_misting', 'thinning_shears_bulk', 'flat_iron_c_bevel', 'front_mirror_admire'], ['consultation_chair', 'channel_carving_crown', 'diffuser_volume', 'tool_chair_spin_reveal'], ['wide_shop_bustle', 'cape_hair_dusting', 'flirt_ear_tuck', 'front_mirror_admire']],
      default_3: [['spray_misting', 'scissor_point_cutting', 'front_mirror_admire'], ['tool_cape_snap', 'scissor_face_framing', 'side_profile_check'], ['carbon_comb_parting', 'scissor_blunt_perimeter', 'postcut_coy_turn'], ['shampoo_basin', 'blowout_round_brush', 'postcut_playful_wink'], ['sectioning_clips', 'feathering_razor_ends', 'handheld_mirror_reveal'], ['spray_misting', 'scissor_crown_layers', 'tool_chair_spin_reveal'], ['consultation_chair', 'scissor_over_comb', 'talcum_neck_duster'], ['spa_paddle_brush', 'blowout_curved_ends', 'over_shoulder_mirror'], ['comb_down_veil_soak', 'scissor_curtain_bangs', 'flirt_mirror_bangs_check'], ['paddle_cape_sweep', 'cape_hair_dusting', 'front_mirror_admire']],
      default_6: [['consultation_chair', 'tool_cape_snap', 'spray_misting', 'scissor_blunt_perimeter', 'blowout_curved_ends', 'front_mirror_admire'], ['shampoo_basin', 'spa_towel_turban', 'sectioning_clips', 'scissor_crown_layers', 'blowout_round_brush', 'postcut_playful_wink'], ['carbon_comb_parting', 'spray_misting', 'scissor_face_framing', 'feathering_razor_ends', 'side_profile_check', 'postcut_coy_turn'], ['tool_cape_snap', 'macro_hands_tools', 'scissor_over_comb', 'talcum_neck_duster', 'nape_double_mirror_reveal', 'handheld_mirror_reveal'], ['consultation_chair', 'comb_down_veil_soak', 'scissor_curtain_bangs', 'flirt_mirror_bangs_check', 'blowout_curved_ends', 'postcut_mirror_lipbite'], ['spa_scalp_detox', 'spa_champi_oil', 'color_steamer_hood', 'spa_cold_rinse', 'blowout_round_brush', 'front_mirror_admire'], ['color_foil_balayage', 'color_foil_check', 'color_basin_gloss', 'blowout_curved_ends', 'color_gloss_inspect', 'postcut_playful_wink'], ['tool_leather_strop', 'tool_scuttle_lather', 'nape_hot_towel_press', 'barber_nape_razor_glide', 'barber_alum_towel_finish', 'post_shave_balm'], ['active_flirt_clipper_guard', 'active_flirt_clipper_nape', 'cut_fade_blend_sight', 'active_flirt_foil_jaw', 'talcum_neck_duster', 'barber_satisfied_finish'], ['era_parisian_molding', 'consultation_chair', 'cut_french_bob_chin', 'flirt_ear_tuck', 'side_profile_check', 'postcut_coy_turn']]
    };
    const pickBank = (gid) => {
      if (SL_CAT_SCENES[gid]) return SL_CAT_SCENES[gid];
      if (/triptych/.test(gid)) return SL_CAT_SCENES.default_3;
      if (/sheet|six/.test(gid)) return SL_CAT_SCENES.default_6;
      if (/color|scalp|spa/.test(gid)) return SL_CAT_SCENES.coloring_spa;
      if (/barber|razor|clipper|fade/.test(gid)) return SL_CAT_SCENES.shaving_barber;
      if (/intimacy|vibe|flirt/.test(gid)) return SL_CAT_SCENES.sexy_2p;
      if (/era|mood|weather/.test(gid)) return SL_CAT_SCENES.editorial_mood;
      if (/cut|texture|quick/.test(gid)) return SL_CAT_SCENES.cut_specific;
      return SL_CAT_SCENES.default_4;
    };
    SALON_PRESET_GROUPS.forEach(grp => {
      if (grp.id === 'custom') return;
      const bank = pickBank(grp.id);
      const is3 = bank[0].length === 3;
      const is6 = bank[0].length === 6;
      const tag = is3 ? '1×3' : (is6 ? '2×3' : '2×2');
      const shortCat = grp.label.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').split(/[:(]/)[0].trim().slice(0, 24);
      const shortenSceneName = (sid) => {
        const it = salonCollageScenes.find(s => s.text === sid);
        const raw = (it?.label || sid || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim();
        return raw.replace(/\s*\([^)]*\)\s*/g, ' ').split(/[:&]|\s+with\s+/i)[0].trim().split(/\s+/).slice(0, 3).join(' ').replace(/\s+(?:at|in|of|to|on|by|for|and|over|from)$/i, '').trim();
      };
      bank.forEach((scenes, i) => {
        const key = `slb_${grp.id}_${i + 1}`;
        const picked = is3 ? [scenes[0], scenes[2]] : (is6 ? [scenes[0], scenes[2], scenes[5]] : [scenes[0], scenes[1], scenes[scenes.length - 1]]);
        const arcName = picked.map(shortenSceneName).filter((x, idx, arr) => x && arr.indexOf(x) === idx).join(' → ');
        const label = `✦ ${arcName || `${shortCat} Arc ${i + 1}`} (${tag})`;
        grp.items.push([key, label]);
        COLLAGE_PRESETS[key] = scenes;
        salonCollageFlow.push(O(label, key, grp.id));
      });
    });
  })();

  function getStageMatchingSceneId(stageLabel, stageText) {
    const text = ((stageLabel || '') + ' ' + (stageText || '')).toLowerCase();
    if (text.includes('armpit')) return 'armpit_shave';
    if (text.includes('chest')) return 'chest_hair_shave';
    if (text.includes('body hair') || text.includes('shoulders')) return 'body_hair_shave';
    if (text.includes('post-shave')) return 'post_shave_balm';
    if (text.includes('spray bottle') || text.includes('mist')) return 'spray_misting';
    if (text.includes('butterfly') && text.includes('slice')) return 'twisted_butterfly_bangs';
    if (text.includes('butterfly') || text.includes('sectioning')) return 'sectioning_clips';
    if (text.includes('blowout') || text.includes('round-brush')) return 'blowout_round_brush';
    if (text.includes('diffuser')) return 'diffuser_volume';
    if (text.includes('flat-iron') || text.includes('bevel')) return 'flat_iron_c_bevel';
    if (text.includes('razor') && text.includes('nape')) return 'razor_perimeter_nape';
    if (text.includes('feathering razor')) return 'feathering_razor_ends';
    if (text.includes('foil') || text.includes('undercut') || text.includes('trimmer')) return 'foil_nape_shave';
    if (text.includes('duster') || text.includes('talc')) return 'talcum_neck_duster';
    if (text.includes('handheld mirror')) return 'handheld_mirror_reveal';
    if (text.includes('thinning')) return 'thinning_shears_bulk';
    if (text.includes('slide')) return 'scissor_face_framing';
    if (text.includes('point-cut')) return 'scissor_point_cutting';
    if (text.includes('scissor-over-comb')) return 'scissor_over_comb';
    if (text.includes('towel')) return 'towel_turban_dry';
    if (text.includes('shampoo') || text.includes('basin')) return 'shampoo_basin';
    return 'scissor_blunt_perimeter';
  }

  const SALON_CAMERA_MIRROR_FREE = {
    "photographed directly into the large salon wall mirror, capturing the client's front reflection and the styling station reflected with optical depth": "photographed directly from the front styling station angle, capturing the client's expressive eyes and posture in the hydraulic chair and the styling station with crisp optical depth",
    "an intimate over-the-shoulder perspective looking past the stylist's shoulder toward the client in the mirror": "an intimate over-the-shoulder perspective looking past the stylist's shoulder framing the client's facial profile and expression in the chair",
    'a captivating double-mirror perspective with front and rear mirrors creating infinite recursive reflections and deep optical salon geometry': 'a captivating layered-depth perspective framing the client in the chair with atmospheric depth across the salon interior',
    'a centered symmetrical portrait looking square into the illuminated vanity mirror, framing the client evenly in the glass': 'a centered symmetrical direct portrait looking squarely toward the client in the styling chair, framed evenly between warm station bulb fixtures',
    "a candid medium shot capturing a handheld mirror angled to show the client's rear neckline from a 45-degree angle": "a candid medium shot capturing the rear silhouette and neckline from a flattering 45-degree angle",
    "a split-diopter optical shot keeping both the foreground styling action and the client's reflection in the background mirror tack-sharp": "a split-diopter optical shot keeping both the foreground styling action and the client's expressive eyes tack-sharp in the styling chair",
    "portrait focused sharply on the client's face and front haircut in the mirror, with a blurred stylist shoulder in the foreground framing the composition": "portrait focused sharply on the client's face and front haircut from the front chair perspective, with a blurred stylist shoulder in the foreground framing the composition",
    "a dynamic 45-degree angled perspective capturing the client's profile both directly and reflected in the illuminated salon mirror": "a dynamic 45-degree angled perspective capturing the client's side profile directly in the styling chair",
    'a clean straight-on centered camera looking squarely at the client and stylist in the salon mirror at eye level with direct frontal alignment': 'a clean straight-on centered camera looking squarely at the client and stylist at the styling station at eye level with direct frontal alignment',
    'a dynamic low-angled Dutch tilt camera perspective framing the foreground edge of the trolley with the client behind': 'a dynamic low-angled Dutch tilt camera perspective framing the foreground edge of the trolley with the client behind',
    'an intimate stylist-eye camera viewpoint positioned directly behind the client, looking straight down at the crown toward the mirror': 'an intimate stylist-eye camera viewpoint positioned directly behind the client, looking straight down at the crown',
    'a two-shot camera perspective framing the stylist beside the client as both look toward the mirror': 'a two-shot camera perspective framing the stylist beside the client at the styling station',
    'a candid camera perspective from behind the client angled toward a handheld mirror showing the back of the haircut': 'a candid rear-angled camera perspective showing the back silhouette and perimeter of the haircut'
  };

  function sanitizeMirrorProse(text) {
    if (!text) return text;
    return String(text)
      .replace(/vanity mirror bulb strips|mirror vanity bulbs/gi, 'vanity bulb strips')
      .replace(/\bmirror eye contact\b/gi, 'direct eye contact')
      .replace(/\bvanity mirror\b/gi, 'styling station')
      .replace(/\binto the mirror\b|\bin the mirror\b/gi, 'toward the camera')
      .replace(/mirror specular shine|mirror gloss|mirror luster/gi, 'glass-like specular shine')
      .replace(/mirror-bright/gi, 'razor-bright')
      .replace(/mirror-flat/gi, 'glass-flat')
      .replace(/mirror-edge/gi, 'close frontal')
      .replace(/in the (?:vanity )?glass/gi, 'in direct view')
      .replace(/holding (?:up )?(?:an oval|a small|a secondary)?\s*(?:black-rimmed )?(?:handheld )?mirror[^,.]*/gi, 'presenting the rear silhouette and perimeter lines')
      .replace(/Dual-Mirror Reveal:?/gi, 'Rear Reveal:')
      .replace(/\bhandheld mirrors?\b/gi, 'rear haircut silhouette')
      .replace(/\bvanity mirrors?\b/gi, 'vanity panel')
      .replace(/\bwall mirrors?\b/gi, 'station wall paneling')
      .replace(/\bmirrored\b/gi, 'styling')
      .replace(/\bmirrors\b/gi, 'styling wall panels')
      .replace(/\bmirror\b/gi, 'styling station')
      .replace(/\brecursive reflections\b/gi, 'atmospheric depth')
      .replace(/\boptical reflections\b|\blight reflections\b/gi, 'lighting highlights')
      .replace(/\breflections\b/gi, 'highlights')
      .replace(/\breflection\b/gi, 'direct perspective')
      .replace(/\breflective\b/gi, 'lustrous')
      .replace(/\breflected\b/gi, 'framed')
      .replace(/\breflecting\b/gi, 'illuminating')
      .replace(/\breflects\b/gi, 'highlights')
      .replace(/ {2,}/g, ' ').trim();
  }

  function sanitizeCapeText(capeText, isFemaleModelBarber, stationMode = 'chair') {
    if (!capeText) return 'a silky black nylon salon cutting cape fastened cleanly at the collar';
    const clientNoun = stationMode === 'standing' ? 'standing male client' : (stationMode === 'stool' ? 'male client on the low stool' : 'seated male client');
    const hasHardcodedGarment = /kurti|cropped tank|crop top|crop vest|baby tee|tank top|denim shorts|denim cutoffs|denim waistband|bandeau|halter|t-shirt|crewneck|sweater|jeans|button-down|shirt|slacks|trousers/i.test(capeText);
    if (isFemaleModelBarber) {
      if (hasHardcodedGarment || /client's|her\b/i.test(capeText)) {
        if (/pinstriped|striped/i.test(capeText)) return `a retro pinstriped barber cape draped neatly across the ${clientNoun}'s shoulders and lap`;
        if (/navy/i.test(capeText)) return `a lightweight dark navy salon cape fastened snugly around the ${clientNoun}'s neck`;
        if (/white/i.test(capeText)) return `a crisp white nylon salon cutting cape draped cleanly over the ${clientNoun}'s shoulders`;
        if (/terracotta/i.test(capeText)) return `a warm terracotta cotton barber drape fastened cleanly over the ${clientNoun}'s collar`;
        if (/dusty rose/i.test(capeText)) return `a soft cotton barber cutting drape fastened cleanly around the ${clientNoun}'s shoulders`;
        return `a silky black nylon salon cutting cape fastened snugly around the ${clientNoun}'s collar over a crisp white sanitary strip`;
      }
      return capeText;
    }
    if (hasHardcodedGarment) {
      let capeBase = capeText
        .replace(/\([^)]*(?:tank|crop|denim|shorts|top|tee|jeans|shirt|vest|halter|bandeau|sweater)[^)]*\)/gi, '')
        .split(/\b(?:revealing|showing|peeking open over|peeking out beneath|leaving a|over a soft|over a black|over an asymmetric|over cropped|over graphic|over fitted|over distressed)\b/i)[0]
        .replace(/,\s*$/, '')
        .trim();
      return `${capeBase || 'no barber cape'}, loosely open to show her chosen under-cape wardrobe`;
    }
    return capeText;
  }

  function sanitizeSoloClientCamera(camText) {
    if (!camText) return camText;
    return camText
      .replace(/while the (?:male )?barber leans[^,.]+/gi, 'with zero barbers in the frame')
      .replace(/(?:the )?(?:male )?barber's[^,.]*(?:hands|fingers|knuckles|profile|focused face|gloved|shoulder)[^,.]*/gi, 'delicate salon tools resting neatly at the station')
      .replace(/\b(?:the )?male barber\b/gi, 'empty styling space')
      .replace(/\bbarber\b/gi, 'styling station')
      .replace(/ {2,}/g, ' ').replace(/,\s*,/g, ',').trim();
  }

  function getCollageSceneDirective(sceneId, cctx) {
    const v = cctx.venueText || 'authentic salon interior';
    const d = cctx.designText || 'classic salon design';
    const st = cctx.stylistText || 'male barber';
    const sl = cctx.stylistLabel || 'Male barber';
    const h = cctx.haircutText || 'haircut';
    const m = cctx.moistureText || 'damp hair';
    const c = cctx.capeText || 'protective salon cutting cape';
    const l = cctx.lightingText || 'salon ambient lighting';
    const cam = cctx.cameraText || 'eye-level perspective';
    const pStr = cctx.stationProps ? ` Station counter features ${cctx.stationProps}.` : '';
    const b = cctx.bustleText || 'salon atmosphere';
    const staff = cctx.staffText || 'barber staff working';
    const isSolo = !!cctx.isSoloClient;
    const isDry = cctx.hairMoisture === 'dry';
    const isWet = cctx.hairMoisture === 'wet';
    const noMirror = !!cctx.noMirror;
    const hideEyes = ['65_70', '80_85', '95_100'].includes(cctx.veilTier);
    const veilClause = ['40_45', '50', '65_70', '80_85', '95_100'].includes(cctx.veilTier)
      ? ` Cohesive sleek combed hair framing (${hideEyes ? 'ZERO visible eyeballs/open forehead, ' : ''}${cctx.veilLabel || 'styled hair veil'}) strictly matches her haircut length.`
      : '';
    const shopCrowd = (cctx.bustleLabel || '').toLowerCase().startsWith('empty') ? 'peaceful quiet atmosphere with zero other customers' : `${b}. Barber staffing: ${staff}`;

    const T = {
      consultation_chair: isSolo
        ? `Wide-medium in-chair consultation at the styling station in ${v} (${d}). The female client sits comfortably draped in ${c} under ${l}.${pStr}`
        : `Wide-medium in-chair consultation at the styling station in ${v} (${d}). The female client sits comfortably in the hydraulic chair draped in ${c}. The male barber (${st}) stands beside her lifting a section of ${h} under ${l}.${pStr}`,
      consultation_chai: `Relaxed candid consultation moment in ${v}: steaming cup of chai/coffee at the counter (${shopCrowd}).${pStr}`,
      cape_neck_strip: `Prep moment in chair: the male barber (${sl}) fastens white elastic crêpe neck strip and high neckline of ${c} in ${v} under ${l}.`,
      comb_through_dry: `Pre-cut hair assessment: wide-tooth comb gliding smoothly through ${h} under ${c} in ${v}.`,
      chair_hydraulic: `Atmospheric salon mechanics: hydraulic barber chair height adjustment in ${v} with client draped in ${c} under ${l}.${pStr}`,
      shampoo_basin: `Wash station capture: client reclined comfortably over the porcelain shampoo basin in ${v}; male barber massaging botanical shampoo into ${isDry ? 'hair strands prior to thermal blowout' : 'saturated hair strands'}.`,
      scalp_massage_rinse: `Sensory basin ritual: warm water cascading through hair as the male barber rinses suds at the backwash basin in ${l}.`,
      towel_turban_dry: `Post-wash return to chair in ${v} with plush white towel turban drying ${h}.${pStr}`,
      spray_misting: `Pre-cut ${isDry ? 'prep' : 'wetting'} stage: male barber's right hand spritzes fine mist from an aluminum bottle across ${h} (${isDry ? 'light targeted mist' : 'moisture: ' + m}) while left hand glides a carbon cutting comb cleanly (zero scissors).`,
      carbon_comb_parting: `Precision sectioning craft: right hand draws a slim carbon tail comb carving razor-sharp parting lines across the crown of ${h} (zero scissors).`,
      sectioning_clips: `Artisan preparation: ${h} partitioned into four clean quadrants secured by matte salon duckbill clips while ${sl} studies symmetry in ${v} under ${l}.`,
      scissor_blunt_perimeter: `Hero precision cutting: left hand clamps a horizontal ribbon of ${h} flat between extended index and middle fingers, right hand grips stainless shears (thumb and ring finger in rings, zero comb in scissor hand) snipping a blunt perimeter onto ${c}.`,
      scissor_point_cutting: `Texturizing scissor work: left hand clamps ends of ${isWet ? 'soaked wet ' : (isDry ? '' : 'damp ')}${h} taut between index and middle fingers while right hand holds shears vertically point-cutting tips.`,
      scissor_curtain_bangs: `Face-framing fringe craft: left hand holds front curtain bangs between index and middle fingers while right hand point-cuts soft cheekbone framing (${hideEyes ? 'face heavily veiled; ' : ''}fine clippings on ${c}).${veilClause}`,
      scissor_face_framing: `Angled slide cutting: sliding open shears downward along cheek-framing locks of ${h} in ${v}.`,
      scissor_over_comb: `Master barber 3-layer technique: left hand holds ONLY a bright ivory-white flat-top barber comb lifting hair tips outward; right hand holds ONLY separate brushed-silver cutting shears open in a 30° V aligned along the comb spine snipping ONLY protruding tips of ${h}.`,
      scissor_crown_layers: `Dimensional layering: left hand elevates crown section 90 degrees taut between index and middle fingers while right hand snips fluid layers in ${h}.`,
      thinning_shears_bulk: `Specialized texturizing: left hand clamps a section of ${h} flat between fingers and right hand operates notched thinning shears mid-shaft.`,
      razor_perimeter_nape: `Artisan razor detailing: right hand grips a traditional folding straight razor at the shank (solid blade angled 25°–30° flat against warm-lathered nape—zero wire loops), left fingertips brace skin 2 cm above hairline below ${h}.`,
      feathering_razor_ends: `Feathering razor styling: left hand holds thin ends of ${h} over index finger while right hand glides a guarded feathering razor smoothly downward.`,
      blowout_round_brush: `Thermal blowout styling: left hand rotates a ceramic round brush lifting crown roots of ${h} while right hand aims a narrow-nozzle hairdryer downward 6 cm above the brush (zero scissors).`,
      blowout_curved_ends: `Polished finish: rotating boar-bristle round brush through bottom perimeter of ${h} beneath narrow-nozzle dryer airflow.`,
      diffuser_volume: `Organic texture drying: cupping waves of ${h} gently inside a wide round diffuser bowl for natural volume.`,
      talcum_neck_duster: `Post-cut barber cleanup: sweeping soft wooden-handled horsehair talcum powder duster gently around client's neck and ${c}.`,
      cape_hair_dusting: `Station cleanup ritual: wide barber brush sweeping freshly fallen clippings off draped ${c}.`,
      handheld_mirror_reveal: noMirror ? `Post-cut reveal: rear 3/4 view showcasing finished silhouette and neckline of ${h}.` : `Dual-mirror reveal: male barber holding oval handheld mirror behind head showing rear silhouette of ${h} in wall mirror.`,
      front_mirror_admire: `Candid reveal: client ${noMirror ? 'angled 3/4 forward' : 'checking the station mirror'} inspecting neckline and movement of ${h} with an unforced closed-lip half-smile under ${l}.${veilClause}`,
      side_profile_check: `Three-quarter inspection (${cam}): client turning 45 degrees showcasing side silhouette of ${h}.${veilClause}`,
      barber_satisfied_finish: `Quiet closing beat: ${isSolo ? 'client seated in chair turning 3/4 forward showcasing ' + h : 'male barber wiping shears on towel beside client with calm satisfied focus'} in ${v} (${shopCrowd}).${veilClause}`,
      macro_hands_tools: `Cinematic macro insert: tight macro focus on barber's fingers clamping ${h} beside gleaming Japanese shears and carbon comb teeth.`,
      over_shoulder_mirror: `Cinematic perspective (${cam}): over-the-shoulder angle looking past barber toward seated client and silhouette of ${h} in ${l}.${veilClause}`,
      wide_shop_bustle: `Wide environmental storytelling (${cam}): full styling station in ${v} with client draped in ${c}, ${d}, and ${shopCrowd}.`,
      armpit_shave: `Underarm straight-razor shave in ${v}: client relaxes with one arm raised behind head; barber's left fingertips pull gentle skin tension while right hand glides open straight razor cleanly at 25°–30° through warm lather.${pStr}`,
      chest_hair_shave: `Chest & décolletage razor grooming in ${v}: left fingertips brace collar skin flat while right hand glides open straight razor flat at 25°–30° across warm lather on upper chest.${pStr}`,
      body_hair_shave: `Upper body razor shave: clean straight-razor pass across warm-lathered shoulders and arms in ${v}.${pStr}`,
      post_shave_balm: `Post-shave hot towel & soothing balm pressed gently to freshly shaved skin in ${v} under ${l}.${pStr}`,
      stool_barber_leaning: `Intimate stool capture in ${v}: client seated upright on a low backless stool; male barber standing directly behind her back framing ${h} under ${l}.${pStr}`,
      stool_scissor_close: `Intimate scissor work on stool: barber behind low backless stool clamping ${h} between fingers beside cheek while right hand operates stainless shears onto ${c}.`,
      stool_nape_intimate: `Close-contact nape detailing on low stool: client chin tilted forward, barber leaning close behind her ear bracing skin with flat fingertips while straight-razor details hairline of ${h}.`
    };
    if (T[sceneId]) return T[sceneId];
    const item = salonCollageScenes.find(s => s.text === sceneId);
    const desc = item?.desc || item?.label || sceneId;
    return `${desc}. Featuring ${h} (${m}) under ${l} in ${v} with ${c}.${veilClause}`;
  }

  // --- State ---
  let salonRole = 'client';   // 'client' | 'barber'
  let salonStation = 'chair'; // 'chair' | 'stool' | 'standing'
  const getLegacySeatingMode = () => (salonRole === 'barber' ? 'grooming_men' : (salonStation === 'stool' ? 'stool' : (salonStation === 'standing' ? 'standing' : 'chair')));
  let preserveHairTexture = true;
  let styleRef = null;
  const transferToggles = { hair: true, outfit: true, background: true, pose: false };
  let freeSeriesCount = 4;
  let salonCollageHideBust = false;
  let salonCollageNoCape = false;
  let salonLastSeatedStation = 'chair';
  let salonCollageLockHair = true;
  let salonCollageLockOutfit = true;
  let salonCollageOverlapHair = false;
  let salonCollageOverlapOutfit = false;
  let salonCollageOverlapGlasses = false;
  let salonCollageHairKey = 'butterfly';
  let salonCollageOutfitKey = 'charcoal_zip';
  let salonCollageGlassesKey = 'clear_frames';
  let salonCollageGridLayout = '2x2';
  let salonPresetCat = 'all';
  let salonQuickSlice = 'all';
  let salonSingleCat = 'all';
  let salonSingleSlice = 'all';
  let salonSinglePack = 'sls_cut_french_bob';
  let salonSingleNote = '';
  let salonStylistGender = 'all_male'; // 'all_male' | 'unisex'
  let salonCustomVibe = '';
  let salonForgedPanels = null;

  const SALON_STAGE_CATEGORIES = expandOpts([
    ['✦ All Service Stages', 'all'],
    ['✂️ Cutting & Shears', 'cutting'],
    ['🪒 Razor & Shave Craft', 'razor'],
    ['⚡ Clipper & Fade', 'clipper'],
    ['🧰 Prep & Sectioning', 'prep'],
    ['🎨 Coloring & Chemical', 'coloring'],
    ['💨 Blowout & Styling', 'styling'],
    ['🚿 Wash & Basin', 'wash'],
    ['♨️ Steam & Hot Towel', 'steam'],
    ['💆‍♀️ Champi & Scalp Massage', 'champi'],
    ['✨ Cleanup & Finish', 'cleanup']
  ]);

  const filterCat = (id, famField) => (opts, ctx) => {
    const c = ctx.values[famField]?.text;
    if (!c || c === 'all') return opts;
    const filtered = opts.filter(o => (o.cat && o.cat !== 'General' && o.cat !== 'all' ? o.cat === c : getItemCategory(id, o) === c));
    return filtered.length ? filtered : opts;
  };

  const isBarberStageOpt = (o) => Boolean(o?.label?.includes('Female model (barber)') || o?.text?.includes('adult female model'));

  const fields = {
    mode: { label: 'Reference workflow', section: 'salonVenueSec', opts: modeOpts, def: 0 },
    salonVenueCategory: { label: 'Establishment category', section: 'salonVenueSec', opts: SALON_VENUE_CATEGORIES, def: 0, fineTune: true },
    salonVenue: { label: 'Establishment type', section: 'salonVenueSec', opts: salonVenue, def: 0, filterCatField: 'salonVenueCategory', filterOpts: filterCat('salonVenue', 'salonVenueCategory') },
    salonTime: { label: 'Time of day & light', section: 'salonVenueSec', opts: salonTime, def: 0 },
    salonBarberStaff: { label: 'Barber staff count', section: 'salonVenueSec', opts: salonBarberStaff, def: 0 },
    salonDesign: { label: 'Shop design & interior style', section: 'salonVenueSec', opts: salonDesign, def: 0, fineTune: true },
    salonBustle: { label: 'Crowd density & bustle', section: 'salonVenueSec', opts: salonBustle, def: 0, fineTune: true },
    salonStationProps: { label: 'Counter & station props', section: 'salonVenueSec', opts: salonStationProps, def: 0, fineTune: true },

    salonStageCategory: { label: 'Service category filter', section: 'salonStageSec', opts: SALON_STAGE_CATEGORIES, def: 0 },
    salonStage: {
      label: () => (salonRole === 'barber' ? 'Barber grooming action & moment' : 'Haircut progress & moment'),
      section: 'salonStageSec',
      opts: salonStage,
      def: 0,
      filterCatField: 'salonStageCategory',
      filterOpts: (opts, ctx) => {
        const byRole = (salonRole === 'barber' ? opts.filter(isBarberStageOpt) : opts.filter(o => !isBarberStageOpt(o)));
        const cat = ctx?.values?.salonStageCategory?.text || 'all';
        if (!cat || cat === 'all') return byRole;
        const m = byRole.filter(o => o.cat === cat);
        return m.length ? m : byRole;
      }
    },
    salonStylist: { label: 'Barber / Stylist presence', section: 'salonStageSec', opts: salonStylist, def: 0, isVisible: () => salonRole === 'client' },
    salonChairPose: { label: 'Client chair pose & posture', section: 'salonStageSec', opts: salonChairPose, def: 0, isVisible: () => salonRole === 'client' && salonStation === 'chair' },
    salonBarberPose: { label: 'Model (barber) pose beside chair', section: 'salonStageSec', opts: salonBarberPose, def: 0, isVisible: () => salonRole === 'barber' && salonStation === 'chair' },
    salonStoolType: { label: () => (salonRole === 'barber' ? "Male client's stool style" : 'Client stool style'), section: 'salonStageSec', opts: salonStoolType, def: 0, isVisible: () => salonStation === 'stool' },
    salonBarberProximity: { label: 'Barber proximity & contact', section: 'salonStageSec', opts: salonBarberProximity, def: 0, isVisible: () => salonRole === 'client' && salonStation === 'stool' },
    salonBarberStoolProximity: { label: "Model (barber) proximity to male client's stool", section: 'salonStageSec', opts: salonBarberStoolProximity, def: 0, isVisible: () => salonRole === 'barber' && salonStation === 'stool' },
    salonStoolModelPosture: { label: () => (salonRole === 'barber' ? "Male client's posture on stool" : 'Client posture on stool'), section: 'salonStageSec', opts: salonStoolModelPosture, def: 0, isVisible: () => salonStation === 'stool' },
    salonStandingPose: {
      label: () => (salonRole === 'barber' ? 'Standing barber & client stance' : 'Standing client pose & posture'),
      section: 'salonStageSec',
      opts: [...salonStandingClientPoses, ...salonStandingBarberPoses],
      def: 0,
      isVisible: () => salonStation === 'standing',
      filterOpts: () => (salonRole === 'barber' ? salonStandingBarberPoses : salonStandingClientPoses)
    },
    salonExpression: { label: () => (salonRole === 'barber' ? 'Male client reaction' : 'Client expression & reaction'), section: 'salonStageSec', opts: salonClientExpressions, def: 0, fineTune: true },
    salonLotion: { label: 'Barber lotion, scalp tonic & treatment', section: 'salonStageSec', opts: salonLotions, def: 0, fineTune: true },

    salonHairCategory: { label: 'Haircut style family', section: 'salonHairSec', opts: HAIR_FAMILIES, def: 0 },
    salonHaircut: {
      label: () => (salonRole === 'barber' ? "Model's own hairstyle (barber)" : 'Haircut being cut'),
      section: 'salonHairSec',
      opts: hair,
      def: 0,
      filterCatField: 'salonHairCategory',
      filterOpts: filterCat('hair', 'salonHairCategory')
    },
    salonFaceHairCoverage: { label: '% of face behind hair (veil coverage)', section: 'salonHairSec', opts: hairFaceCoverageOpts, def: 0 },
    salonFaceObfuscMode: { label: 'Face concealment method', section: 'salonHairSec', opts: faceObfuscModeOpts, def: 0, fineTune: true },
    salonHairTexture: { label: 'Hair texture & density', section: 'salonHairSec', opts: salonHairTexture, def: 0 },
    salonClipperGuard: { label: () => (salonRole === 'barber' ? "Male client's fade & clipper guard depth" : 'Fade & clipper guard depth'), section: 'salonHairSec', opts: salonClipperGuards, def: 0 },

    sideSweepSide: { label: 'Which shoulder hair is swept to', section: 'salonHairSec', opts: sideSweepSideOpts, def: 0 },
    sideSweepFlip: { label: 'Root hair flip & crown lift', section: 'salonHairSec', opts: sideSweepFlipOpts, def: 0 },
    sideSweepEnd: { label: 'Where side-swept hair ends', section: 'salonHairSec', opts: sideSweepEndOpts, def: 0 },
    sideSweepFinish: { label: 'Side-swept finish (wet or dry)', section: 'salonHairSec', opts: sideSweepFinishOpts, def: 0 },
    ponyTailFall: { label: 'Where ponytail falls (front / back)', section: 'salonHairSec', opts: ponyTailFallOpts, def: 0 },
    ponyTailEnd: { label: 'Where ponytail ends', section: 'salonHairSec', opts: ponyTailEndOpts, def: 0 },
    ponyBaseHeight: { label: 'Ponytail base height', section: 'salonHairSec', opts: ponyBaseHeightOpts, def: 0 },
    ponyBaseWrap: { label: 'Ponytail base wrap & hardware', section: 'salonHairSec', opts: ponyBaseWrapOpts, def: 0 },
    ponyTailStyle: { label: 'Ponytail tail texture & finish', section: 'salonHairSec', opts: ponyTailStyleOpts, def: 0 },

    outfitCategory: { label: 'Wardrobe category', section: 'wardrobe', opts: OUTFIT_FAMILIES, def: 0, fineTune: true },
    outfit: { label: 'Specific outfit', section: 'wardrobe', opts: outfit, def: 0, filterCatField: 'outfitCategory', filterOpts: filterCat('outfit', 'outfitCategory') },
    topCategory: { label: 'Top piece category', section: 'wardrobe', opts: TOP_FAMILIES, def: 0, fineTune: true },
    topPiece: { label: 'Top garment & silhouette', section: 'wardrobe', opts: topPieces, def: 0, filterCatField: 'topCategory', filterOpts: filterCat('topPiece', 'topCategory') },
    bottomCategory: { label: 'Bottom piece category', section: 'wardrobe', opts: BOTTOM_FAMILIES, def: 0, fineTune: true },
    bottomPiece: { label: 'Bottom garment & denim style', section: 'wardrobe', opts: bottomPieces, def: 0, filterCatField: 'bottomCategory', filterOpts: filterCat('bottomPiece', 'bottomCategory') },
    midriffStyling: { label: 'Midriff & waistband styling', section: 'wardrobe', opts: midriffStylings, def: 0, fineTune: true },
    outfitFit: { label: 'Fabric and fit', section: 'wardrobe', opts: outfitFit, def: 0, fineTune: true },
    makeup: { label: 'Makeup direction', section: 'wardrobe', opts: makeup, def: 0 },
    accessories: { label: 'Accessories', section: 'wardrobe', opts: accessories, def: 12 },

    salonCape: { label: () => (salonRole === 'barber' ? "Male client's cutting cape & drape" : 'Cutting cape & drape'), section: 'salonCameraSec', opts: salonCape, def: 0 },
    salonCamera: { label: 'Camera angle & mirror POV', section: 'salonCameraSec', opts: salonCamera, def: 0 },
    salonLighting: { label: 'Salon lighting & practicals', section: 'salonCameraSec', opts: salonLighting, def: 0 },
    aspect: { label: 'Image ratio', section: 'salonCameraSec', opts: aspectOpts, def: 0 },
    salonQuality: { label: 'Photography style & texture', section: 'salonCameraSec', opts: salonQuality, def: 0, fineTune: true },

    salonCollageFlow: { label: '2×2 Collage Storyboard Flow', section: 'finish', opts: salonCollageFlow, def: 0 },
    salonCollageFrame1: { label: 'Panel 1 Scene (Top-Left)', section: 'finish', opts: salonCollageScenes, def: Math.max(0, salonCollageScenes.findIndex(s => s.text === 'consultation_chair')) },
    salonCollageFrame2: { label: 'Panel 2 Scene (Top-Right)', section: 'finish', opts: salonCollageScenes, def: Math.max(0, salonCollageScenes.findIndex(s => s.text === 'scissor_blunt_perimeter')) },
    salonCollageFrame3: { label: 'Panel 3 Scene (Bottom-Left)', section: 'finish', opts: salonCollageScenes, def: Math.max(0, salonCollageScenes.findIndex(s => s.text === 'side_profile_check')) },
    salonCollageFrame4: { label: 'Panel 4 Scene (Bottom-Right)', section: 'finish', opts: salonCollageScenes, def: Math.max(0, salonCollageScenes.findIndex(s => s.text === 'front_mirror_admire')) },
    salonCollageFrame5: { label: 'Panel 5 Scene (Bottom-Center)', section: 'finish', opts: salonCollageScenes, def: Math.max(0, salonCollageScenes.findIndex(s => s.text === 'side_profile_check')) },
    salonCollageFrame6: { label: 'Panel 6 Scene (Bottom-Right)', section: 'finish', opts: salonCollageScenes, def: Math.max(0, salonCollageScenes.findIndex(s => s.text === 'front_mirror_admire')) }
  };

  const STATION_HINTS = {
    client: {
      chair: 'Hydraulic barber chair · standard working distance',
      stool: 'Low backless stool · closer face-to-face styling',
      standing: 'Both standing upright · zero chair or stool'
    },
    barber: {
      chair: 'Male client in hydraulic chair · standard working distance',
      stool: 'Male client on low backless stool · closer styling',
      standing: 'Both standing upright · zero chair or stool'
    }
  };

  function syncRoleSubToggleUI() {
    const qb = document.getElementById('btnQuickGrooming');
    if (qb) qb.textContent = salonRole === 'barber' ? '💇 Switch to Client' : '✂️ Model Grooming Men';
    const subRow = document.getElementById('agRoleSubRow');
    if (!subRow) return;
    const lblText = salonRole === 'barber' ? 'Session station:' : 'Client station:';
    const lblEl = subRow.querySelector('.ag-role-subrow-label');
    if (lblEl) lblEl.textContent = lblText;
    const pills = subRow.querySelector('.ag-role-subrow-pills');
    if (pills) pills.setAttribute('aria-label', lblText);
    const hints = STATION_HINTS[salonRole] || STATION_HINTS.client;
    subRow.querySelectorAll('.ag-role-subbtn').forEach(btn => {
      const sid = btn.dataset.subId;
      if (hints[sid]) btn.title = hints[sid];
    });
    const hintEl = document.getElementById('agRoleSubHint');
    if (hintEl && hints[salonStation]) hintEl.textContent = hints[salonStation];
  }

  function syncSalonStageWithSeatingMode(ctx) {
    const vals = ctx.values;
    const opts = ctx.fields.salonStage?.opts || [];
    if (opts.length) {
      const isGroomingStage = isBarberStageOpt(vals.salonStage);
      if (salonRole === 'barber') {
        if (!isGroomingStage) {
          const match = opts.find(isBarberStageOpt);
          if (match) vals.salonStage = match;
        }
      } else if (isGroomingStage) {
        vals.salonStage = opts.find(o => !isBarberStageOpt(o)) || opts[0];
      }
    }
    const targetStandingOpts = salonRole === 'barber' ? salonStandingBarberPoses : salonStandingClientPoses;
    if (targetStandingOpts.length && !targetStandingOpts.includes(vals.salonStandingPose)) {
      vals.salonStandingPose = targetStandingOpts[0];
    }
    syncRoleSubToggleUI();
  }

  function generateSalonPresets() {
    const rnd = a => a[Math.floor(Math.random() * a.length)];
    const themes = [
      { title: 'Heritage Neighborhood Scissor Cut', icon: '💈', venue: /Traditional Neighborhood|Old Delhi|Kolkata|Vintage Retro/i, stage: /Active scissor|Scissor-over-comb|Point-cutting/i, cape: /striped|Classic black/i },
      { title: 'Straight-Razor Nape & Hot Towel', icon: '🪒', venue: /Shaving|Retro|Corner/i, stage: /Razor|Straight razor|Alum/i, cape: /White|Classic/i },
      { title: 'Ayurvedic Champi & Herbal Gloss', icon: '🌿', venue: /Parlour|Heritage|Varanasi/i, stage: /Champi|Brahmi|Coconut/i, cape: /Saffron|Terracotta/i },
      { title: 'Luxury Penthouse Glass Blowout', icon: '✨', venue: /Luxury|Penthouse|Bandra|Mayfair/i, stage: /Blowout|Flat-iron|Argan/i, cape: /Gold-trimmed|Satin/i },
      { title: 'Temple Fade & T-Blade Detailing', icon: '⚡', venue: /Urban|Express|Shinjuku/i, stage: /Temple taper|T-blade|Foil/i, cape: /Charcoal|Vinyl/i },
      { title: 'Wash Basin Scalp & Curl Reset', icon: '🚿', venue: /Modern|Glass|Biophilic/i, stage: /Wash Basin|Diffuser|Towel/i, cape: /Neoprene|Clear-window/i },
      { title: 'No-Cape Street-Side Candid Cut', icon: '📷', venue: /Street-Side|Indian Barbershop|Atelier/i, stage: /Hand Styling|Slide cutting|Dry visual/i, cape: /No Cape|Unsnapped/i },
      { title: 'Female Barber Grooming Session', icon: '✂️', venue: /Barbershop|Vintage|Modern Urban/i, stage: /Female model \(barber\)/i, cape: /Striped|Classic/i }
    ];
    return themes.map((th, idx) => {
      const pick = (id, re) => {
        const opts = fields[id]?.opts || [];
        const m = opts.filter(o => o.text && re.test(o.label));
        return m.length ? rnd(m) : rnd(opts);
      };
      const set = {
        salonVenue: pick('salonVenue', th.venue),
        salonStage: pick('salonStage', th.stage),
        salonCape: pick('salonCape', th.cape),
        salonHaircut: rnd(hair.filter(h => !/wet|soaked/i.test(h.label))),
        salonLighting: rnd(salonLighting),
        salonCamera: rnd(salonCamera),
        salonTime: rnd(salonTime)
      };
      return { id: 'salon_gen_' + idx, icon: th.icon, title: th.title, sub: `${set.salonHaircut?.label || ''} · ${set.salonVenue?.label || ''}`, set };
    });
  }
  let activeSalonStarterPresets = generateSalonPresets();

  let _salonSceneOptsHtml = null;
  function renderSalonCollageDirector(wrap, ctx) {
    wrap.innerHTML = '';
    if (ctx.getOutputType() !== 'collage') {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = '';

    const sGridBar = document.createElement('div');
    sGridBar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;';
    sGridBar.innerHTML = [
      { id: 'single', label: '🖼️ Single Image (1)' },
      { id: '2x2', label: '2×2 Grid (4 Panels)' },
      { id: '2x3', label: '2×3 Sheet (6 Panels)' },
      { id: 'triptych', label: '1×3 Triptych (3 Panels)' },
      { id: 'set', label: '4 Separate Shots' }
    ].map(g => `<button type="button" class="btn btn-small ${salonCollageGridLayout === g.id ? 'btn-primary' : 'btn-secondary'} salon-grid-layout-btn" data-grid="${g.id}">${g.label}</button>`).join('');
    wrap.appendChild(sGridBar);
    sGridBar.querySelectorAll('.salon-grid-layout-btn').forEach(btn => btn.addEventListener('click', () => {
      salonCollageGridLayout = btn.dataset.grid;
      renderSalonCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    }));

    if (salonCollageGridLayout === 'single') {
      const sLib = root.AfterglowSinglePacks?.salon || { groups: [], packs: {} };
      const allSKeys = Object.keys(sLib.packs);
      if (!sLib.packs[salonSinglePack] && allSKeys.length) salonSinglePack = allSKeys[0];
      const curSCat = sLib.groups.some(g => g.id === salonSingleCat) ? salonSingleCat : 'all';
      if (salonSingleCat !== curSCat) salonSingleCat = curSCat;
      const matchesSSlice = (k) => {
        if (salonSingleSlice === 'all') return true;
        return sLib.packs[k]?.slice === salonSingleSlice;
      };
      const buildSSel = () => {
        if (curSCat === 'all') {
          return sLib.groups.map(g => {
            const opts = g.keys.filter(k => sLib.packs[k] && matchesSSlice(k)).map(k => `<option value="${k}" ${salonSinglePack === k ? 'selected' : ''}>${ctx.escapeHtml(sLib.packs[k].label)}</option>`).join('');
            return opts ? `<optgroup label="${ctx.escapeHtml(g.label)}">${opts}</optgroup>` : '';
          }).join('');
        }
        const grp = sLib.groups.find(g => g.id === curSCat) || sLib.groups[0];
        return (grp?.keys || []).filter(k => sLib.packs[k] && matchesSSlice(k)).map(k => `<option value="${k}" ${salonSinglePack === k ? 'selected' : ''}>${ctx.escapeHtml(sLib.packs[k].label)}</option>`).join('');
      };
      const sMatchCount = allSKeys.filter(k => {
        if (curSCat !== 'all') {
          const grp = sLib.groups.find(g => g.id === curSCat);
          if (!grp || !grp.keys.includes(k)) return false;
        }
        return matchesSSlice(k);
      }).length;
      const actSPack = sLib.packs[salonSinglePack];
      const sCard = document.createElement('div');
      sCard.className = 'collage-director-card';
      sCard.id = 'collageDirectorCard';
      sCard.innerHTML = `
        <div class="collage-director-header">
          <div class="collage-director-title-group">
            <span class="collage-director-badge">🖼️ Single-Image Salon Hero (${allSKeys.length} Packs)</span>
            <h4 class="collage-director-title">Curated Single-Image Salon &amp; Barbershop Scenes</h4>
            <p class="collage-director-subtitle">Dedicated single-frame hero shots organized by craft, basin spa, razor/shave, finishing, mood &amp; female barber.</p>
          </div>
        </div>
        <div class="ag-collage-chips" role="group" aria-label="Single-image salon filters">
          ${[{ id: 'all', lbl: `All (${allSKeys.length})` }, { id: 'chair_craft', lbl: 'Chair Craft' }, { id: 'basin_spa', lbl: 'Basin & Spa' }, { id: 'razor', lbl: 'Razor & Shave' }, { id: 'barber', lbl: 'Female Barber' }, { id: 'reveal_mood', lbl: 'Reveal & Mood' }]
            .map(c => `<button type="button" class="ag-collage-chip sl-single-slice-chip ${salonSingleSlice === c.id ? 'active' : ''}" data-slice="${c.id}">${c.lbl}</button>`).join('')}
        </div>
        <div class="ag-collage-controls">
          <div class="ag-collage-field">
            <label for="salonSingleCatSelect">Single-Image Category</label>
            <div class="select-wrap">
              <select id="salonSingleCatSelect" class="director-preset-select">
                <option value="all" ${curSCat === 'all' ? 'selected' : ''}>Show All (${allSKeys.length})</option>
                ${sLib.groups.map(g => `<option value="${g.id}" ${curSCat === g.id ? 'selected' : ''}>${ctx.escapeHtml(g.label)} (${g.keys.length})</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="ag-collage-field">
            <label for="salonSinglePackSelect"><span>Single-Image Hero Pack</span><span>${sMatchCount} matching · searchable</span></label>
            <div class="select-wrap"><select id="salonSinglePackSelect" class="director-preset-select">${buildSSel()}</select></div>
          </div>
        </div>
        <div class="quadrant-card" style="margin-top:10px;">
          <div class="quadrant-header"><span class="quadrant-pin">Single Hero Shot</span><span class="quadrant-pos">${actSPack?.slice === 'barber' ? 'Female Model (Barber)' : 'Full-Bleed Documentary'}</span></div>
          <div class="quadrant-desc" style="margin-bottom:8px;">${ctx.escapeHtml(actSPack?.desc || '')}</div>
          <input type="text" class="ag-collage-forge-input" id="salonSingleNoteInput" placeholder="Optional tweak to this single frame (e.g. closer crop, softer steam, warmer lamp glow)…" value="${ctx.escapeHtml(salonSingleNote)}" style="width:100%;">
        </div>
      `;
      wrap.appendChild(sCard);
      const sBar = document.createElement('div');
      sBar.className = 'collage-lock-toggles';
      sBar.style.cssText = 'display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding:8px 10px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);font-size:12px;';
      sBar.innerHTML = `
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageOverlapHairChk" ${salonCollageOverlapHair ? 'checked' : ''}><span>✂️ Override Haircut</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageOverlapOutfitChk" ${salonCollageOverlapOutfit ? 'checked' : ''}><span>👗 Override Outfit</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageOverlapGlassesChk" ${salonCollageOverlapGlasses ? 'checked' : ''}><span>👓 Override Glasses</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageHideBustChk" ${salonCollageHideBust ? 'checked' : ''}><span>🚫 Hide Bust / Modest Above-Collarbone Crop</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageCapeChk" ${!salonCollageNoCape ? 'checked' : ''}><span>💈 Cutting Cape (${salonCollageNoCape ? 'OFF — Hair on Clothes' : 'ON'})</span></label>
        <span class="ag-collage-posture-seg" style="display:inline-flex;align-items:center;gap:4px;">
          <button type="button" class="btn btn-small ${salonStation !== 'standing' ? 'btn-primary' : 'btn-secondary'}" id="salonCollageSitBtn" aria-pressed="${salonStation !== 'standing'}">🪑 Sitting</button>
          <button type="button" class="btn btn-small ${salonStation === 'standing' ? 'btn-primary' : 'btn-secondary'}" id="salonCollageStandBtn" aria-pressed="${salonStation === 'standing'}">🧍 Standing</button>
        </span>
      `;
      wrap.appendChild(sBar);
      sCard.querySelectorAll('.sl-single-slice-chip').forEach(btn => btn.addEventListener('click', () => {
        salonSingleSlice = btn.dataset.slice || 'all';
        salonSingleCat = 'all';
        renderSalonCollageDirector(wrap, ctx);
        ctx.save();
      }));
      sCard.querySelector('#salonSingleCatSelect')?.addEventListener('change', e => {
        salonSingleCat = e.target.value;
        const grp = sLib.groups.find(g => g.id === salonSingleCat);
        if (salonSingleCat !== 'all' && grp && !grp.keys.includes(salonSinglePack)) salonSinglePack = grp.keys[0];
        renderSalonCollageDirector(wrap, ctx);
        ctx.buildPrompt();
      });
      sCard.querySelector('#salonSinglePackSelect')?.addEventListener('change', e => {
        salonSinglePack = e.target.value;
        renderSalonCollageDirector(wrap, ctx);
        ctx.buildPrompt();
      });
      sCard.querySelector('#salonSingleNoteInput')?.addEventListener('input', e => { salonSingleNote = e.target.value; ctx.buildPrompt(); });
      sBar.querySelector('#salonCollageOverlapHairChk')?.addEventListener('change', e => { salonCollageOverlapHair = !!e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
      sBar.querySelector('#salonCollageOverlapOutfitChk')?.addEventListener('change', e => { salonCollageOverlapOutfit = !!e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
      sBar.querySelector('#salonCollageOverlapGlassesChk')?.addEventListener('change', e => { salonCollageOverlapGlasses = !!e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
      sBar.querySelector('#salonCollageHideBustChk')?.addEventListener('change', e => { salonCollageHideBust = !!e.target.checked; ctx.buildPrompt(); });
      sBar.querySelector('#salonCollageCapeChk')?.addEventListener('change', e => { salonCollageNoCape = !e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
      const setPost = (toStand) => {
        if (toStand) { if (salonStation !== 'standing') salonLastSeatedStation = salonStation; salonStation = 'standing'; ctx.setPostureMode?.('standing'); }
        else { salonStation = salonLastSeatedStation === 'stool' ? 'stool' : 'chair'; ctx.setPostureMode?.('sitting'); }
        syncSalonStageWithSeatingMode(ctx);
        ctx.syncRoleBar?.();
        renderSalonCollageDirector(wrap, ctx);
        ctx.buildPrompt();
      };
      sBar.querySelector('#salonCollageSitBtn')?.addEventListener('click', () => setPost(false));
      sBar.querySelector('#salonCollageStandBtn')?.addEventListener('click', () => setPost(true));
      return;
    }

    const cats = [];
    const catMap = {};
    salonCollageScenes.forEach(s => {
      const c = s.cat || 'Other';
      if (!catMap[c]) { catMap[c] = []; cats.push(c); }
      catMap[c].push(s);
    });
    if (!_salonSceneOptsHtml) {
      _salonSceneOptsHtml = cats.map(c =>
        `<optgroup label="${ctx.escapeHtml(c)}">${catMap[c].map(it => `<option value="${ctx.escapeHtml(it.text)}">${ctx.escapeHtml(it.label)}</option>`).join('')}</optgroup>`
      ).join('');
    }

    const curPreset = ctx.values.salonCollageFlow?.text || 'journey';
    const curCatId = SALON_PRESET_GROUPS.some(g => g.id === salonPresetCat) ? salonPresetCat : 'all';
    if (salonPresetCat !== curCatId) salonPresetCat = curCatId;
    const cleanSlCat = (lbl) => String(lbl || '').replace(/\s*\(\d+\s*Arcs?\)\s*$/i, '').replace(/\s*\((?:2×2|2×3|1×3)\)\s*$/i, '').trim();
    const matchesSlSlice = (k) => {
      if (salonQuickSlice === 'all') return true;
      const p = COLLAGE_PRESETS[k];
      if (!p) return k === 'custom';
      if (salonQuickSlice === 'triptych') return p.length === 3;
      if (salonQuickSlice === '2x3') return p.length === 6;
      if (salonQuickSlice === '2x2') return p.length === 4;
      if (salonQuickSlice === 'barber') return /barber|sfb_|female_barber/.test(k);
      if (salonQuickSlice === 'color_spa') return /color|spa|balayage|gloss|keratin|steamer|champi|sc_|sc_six/.test(k);
      if (salonQuickSlice === 'razor') return /razor|shave|srz_|lather|alum|towel/.test(k);
      return true;
    };
    const buildPresetSelHtml = (catId) => {
      if (catId === 'all') {
        return SALON_PRESET_GROUPS.map(g => {
          const items = g.items.filter(([v]) => matchesSlSlice(v));
          if (!items.length) return '';
          return `<optgroup label="${ctx.escapeHtml(cleanSlCat(g.label))}">${items.map(([v, l]) => `<option value="${v}" ${curPreset === v ? 'selected' : ''}>${ctx.escapeHtml(l)}</option>`).join('')}</optgroup>`;
        }).filter(Boolean).join('');
      }
      const grp = SALON_PRESET_GROUPS.find(g => g.id === catId) || SALON_PRESET_GROUPS[0];
      return grp.items.filter(([v]) => matchesSlSlice(v)).map(([v, l]) => `<option value="${v}" ${curPreset === v ? 'selected' : ''}>${ctx.escapeHtml(l)}</option>`).join('');
    };
    const slMatchCount = (curCatId === 'all' ? SALON_PRESET_GROUPS : SALON_PRESET_GROUPS.filter(g => g.id === curCatId))
      .reduce((a, g) => a + g.items.filter(([v]) => matchesSlSlice(v)).length, 0);

    const panelCnt = salonCollageGridLayout === 'triptych' ? 3 : (salonCollageGridLayout === '2x3' ? 6 : 4);
    const panelPositions = panelCnt === 3
      ? ['Left', 'Center', 'Right']
      : (panelCnt === 6 ? ['Top-Left', 'Top-Center', 'Top-Right', 'Bottom-Left', 'Bottom-Center', 'Bottom-Right'] : ['Top-Left', 'Top-Right', 'Bottom-Left', 'Bottom-Right']);
    const gridBadge = panelCnt === 3 ? '🎞️ 1×3 Triptych' : (panelCnt === 6 ? '🎬 2×3 Contact Sheet' : '🎬 2×2 Storyboard Grid');
    const fVals = [
      ctx.values.salonCollageFrame1?.text || 'consultation_chair',
      ctx.values.salonCollageFrame2?.text || 'scissor_blunt_perimeter',
      ctx.values.salonCollageFrame3?.text || 'side_profile_check',
      ctx.values.salonCollageFrame4?.text || 'front_mirror_admire',
      ctx.values.salonCollageFrame5?.text || 'side_profile_check',
      ctx.values.salonCollageFrame6?.text || 'front_mirror_admire'
    ];
    const getSnippet = (sid) => {
      const it = salonCollageScenes.find(s => s.text === sid);
      return it?.desc || it?.label || sid;
    };

    const card = document.createElement('div');
    card.className = 'collage-director-card';
    card.id = 'collageDirectorCard';
    const totalCnt = SALON_PRESET_GROUPS.reduce((a, g) => a + g.items.length, 0);
    card.innerHTML = `
      <div class="collage-director-header">
        <div class="collage-director-title-group">
          <span class="collage-director-badge">${gridBadge}</span>
          <h4 class="collage-director-title">Direct Individual Scenes for All ${panelCnt} Collage Panels</h4>
          <p class="collage-director-subtitle">Choose from ${salonCollageScenes.length} authentic salon moments or quick-load curated storyboards.</p>
          <div id="collageDirectorHints" class="collage-director-hints" style="font-size:11px;color:var(--muted);margin-top:4px;">Tip: ${salonRole === 'barber' ? 'Barber mode active — frames swap to female model cutting/shaving male client.' : 'Use Search or Preset Filter to browse curated multi-panel flows.'} ${salonCollageGridLayout === '2x3' ? 'Showing all 6 panels.' : (salonCollageGridLayout === 'triptych' ? 'Showing 3 panels.' : 'Showing 4 panels.')}</div>
        </div>
        <div class="collage-director-actions ag-director-toolbar">
          <select id="salonSmartArcFocus" aria-label="Smart Arc Focus">
            <option value="any">Any Service</option>
            <option value="cut">Cut &amp; Shears</option>
            <option value="razor">Razor &amp; Shave</option>
            <option value="clipper">Clipper &amp; Fade</option>
            <option value="color_spa">Color, Gloss &amp; Spa</option>
            <option value="flirt">Flirty / Intimate</option>
            <option value="barber">Female Barber</option>
            <option value="mood">Era / Monsoon / Mood</option>
          </select>
          <button type="button" class="btn-director-sync" id="btnSalonSmartArc">⚡ Smart Arc</button>
          <button type="button" class="btn-director-sync" id="btnSyncStageToCollage">↺ Sync P2</button>
          ${root.AfterglowHandoff ? `<button type="button" class="btn-director-sync" id="btnSalonSendPhotoshoot" title="Send haircut & style to Makeover Photoshoot">↗ Photoshoot</button><button type="button" class="btn-director-sync" id="btnSalonSendTransform" title="Send look to Before / After Studio">↗ Before/After</button>` : ''}
        </div>
      </div>
      <div class="ag-collage-forge">
        <div class="ag-collage-forge-label"><span>∞ Custom Technique / Vibe Sequence</span><span>Generates ${panelCnt} ordered panels</span></div>
        <div class="ag-collage-forge-row">
          <input type="text" class="ag-collage-forge-input" id="salonForgeVibeInput" placeholder="Describe ANY cut, tool, angle, reaction, or grooming sequence…" value="${ctx.escapeHtml(salonCustomVibe)}">
          <select class="ag-collage-forge-select" id="salonForgeVibeArc" aria-label="Salon Custom Arc Style">
            <option value="journey">Prep → Cut → Reveal</option>
            <option value="craft">Macro Tool Craft</option>
            <option value="angles">Angle Ladder</option>
            <option value="reactions">Client Reactions</option>
            <option value="shave">Lather → Razor → Balm</option>
            <option value="barber">Female Barber Flow</option>
          </select>
          <button type="button" class="btn btn-primary btn-small" id="btnSalonForgeVibe">✨ Forge</button>
          ${salonForgedPanels ? `<button type="button" class="btn btn-quiet btn-small" id="btnSalonClearVibeForge" title="Clear custom sequence">✕</button>` : ''}
        </div>
      </div>
      <div class="ag-collage-chips" role="group" aria-label="Quick preset filters">
        ${[{ id: 'all', lbl: `All (${totalCnt})` }, { id: '2x2', lbl: '2×2 Grids' }, { id: 'triptych', lbl: '1×3 Triptychs' }, { id: '2x3', lbl: '2×3 Sheets' }, { id: 'barber', lbl: 'Female Barber' }, { id: 'color_spa', lbl: 'Color & Spa' }, { id: 'razor', lbl: 'Razor & Shave' }]
          .map(c => `<button type="button" class="ag-collage-chip sl-slice-chip ${salonQuickSlice === c.id ? 'active' : ''}" data-slice="${c.id}">${c.lbl}</button>`).join('')}
      </div>
      <div class="ag-collage-controls">
        <div class="ag-collage-field">
          <label for="collagePresetCatSelect">Category Filter</label>
          <div class="select-wrap">
            <select id="collagePresetCatSelect" class="director-preset-select">
              <option value="all" ${curCatId === 'all' ? 'selected' : ''}>Show All (${totalCnt})</option>
              ${SALON_PRESET_GROUPS.map(g => `<option value="${g.id}" ${curCatId === g.id ? 'selected' : ''}>${ctx.escapeHtml(cleanSlCat(g.label))} (${g.items.length})</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="ag-collage-field">
          <label for="collagePresetSelect"><span>Storyboard Preset</span><span>${slMatchCount} matching · searchable</span></label>
          <div class="select-wrap"><select id="collagePresetSelect" class="director-preset-select">${buildPresetSelHtml(curCatId)}</select></div>
        </div>
      </div>
      <div class="collage-quadrants-grid">
        ${panelPositions.map((pos, idx) => `
          <div class="quadrant-card">
            <div class="quadrant-header"><span class="quadrant-pin">Panel ${idx + 1}</span><span class="quadrant-pos">${pos}</span></div>
            <div class="select-wrap"><select id="selectCollageFrame${idx + 1}" class="quadrant-select">${_salonSceneOptsHtml}</select></div>
            <div class="quadrant-desc" id="descCollageFrame${idx + 1}">${ctx.escapeHtml(getSnippet(fVals[idx]))}</div>
          </div>
        `).join('')}
      </div>
    `;
    wrap.appendChild(card);
    panelPositions.forEach((_, idx) => {
      const elF = card.querySelector(`#selectCollageFrame${idx + 1}`);
      if (elF && fVals[idx]) elF.value = fVals[idx];
    });

    const bustBar = document.createElement('div');
    bustBar.className = 'collage-lock-toggles';
    bustBar.style.cssText = 'display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding:8px 10px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);font-size:12px;';
    bustBar.innerHTML = `
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageLockHairChk" ${salonCollageLockHair ? 'checked' : ''}><span>💇‍♀️ Same Haircut Across All Panels</span></label>
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageLockOutfitChk" ${salonCollageLockOutfit ? 'checked' : ''}><span>👗 Same Outfit Across All Panels</span></label>
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageOverlapHairChk" ${salonCollageOverlapHair ? 'checked' : ''}><span>✂️ Override Haircut</span></label>
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageOverlapOutfitChk" ${salonCollageOverlapOutfit ? 'checked' : ''}><span>👗 Override Outfit</span></label>
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageOverlapGlassesChk" ${salonCollageOverlapGlasses ? 'checked' : ''}><span>👓 Override Glasses</span></label>
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageHideBustChk" ${salonCollageHideBust ? 'checked' : ''}><span>🚫 Hide Bust / Modest Above-Collarbone Crop</span></label>
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="salonCollageCapeChk" ${!salonCollageNoCape ? 'checked' : ''}><span>💈 Cutting Cape (${salonCollageNoCape ? 'OFF — Hair on Clothes' : 'ON'})</span></label>
      <span class="ag-collage-posture-seg" style="display:inline-flex;align-items:center;gap:4px;">
        <button type="button" class="btn btn-small ${salonStation !== 'standing' ? 'btn-primary' : 'btn-secondary'}" id="salonCollageSitBtn" aria-pressed="${salonStation !== 'standing'}">🪑 Sitting</button>
        <button type="button" class="btn btn-small ${salonStation === 'standing' ? 'btn-primary' : 'btn-secondary'}" id="salonCollageStandBtn" aria-pressed="${salonStation === 'standing'}">🧍 Standing</button>
      </span>
    `;
    wrap.appendChild(bustBar);

    {
      const ovPills = [];
      if (salonCollageOverlapHair && salonCollageHairKey !== 'keep') ovPills.push(`<span class="ag-ov-pill">✂️ Haircut → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_HAIRS?.[salonCollageHairKey]?.label || salonCollageHairKey)}</strong> <button type="button" class="ag-ov-pill-x" data-sl-clear-ov="hair" aria-label="Turn off Haircut override">✕</button></span>`);
      if (salonCollageOverlapOutfit && salonCollageOutfitKey !== 'keep') ovPills.push(`<span class="ag-ov-pill">👗 Outfit → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_OUTFITS?.[salonCollageOutfitKey]?.label || salonCollageOutfitKey)}</strong> <button type="button" class="ag-ov-pill-x" data-sl-clear-ov="outfit" aria-label="Turn off Outfit override">✕</button></span>`);
      if (salonCollageOverlapGlasses && salonCollageGlassesKey !== 'keep') ovPills.push(`<span class="ag-ov-pill">👓 Glasses → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_GLASSES?.[salonCollageGlassesKey]?.label || salonCollageGlassesKey)}</strong> <button type="button" class="ag-ov-pill-x" data-sl-clear-ov="glasses" aria-label="Turn off Glasses override">✕</button></span>`);
      if (salonCollageHideBust) ovPills.push(`<span class="ag-ov-pill">🚫 Hide Bust → <strong>ON</strong> <button type="button" class="ag-ov-pill-x" data-sl-clear-ov="hideBust" aria-label="Turn off Hide Bust">✕</button></span>`);
      if (salonCollageNoCape) ovPills.push(`<span class="ag-ov-pill">💈 Cape → <strong>OFF</strong> <button type="button" class="ag-ov-pill-x" data-sl-clear-ov="noCape" aria-label="Re-enable Cutting Cape">✕</button></span>`);
      if (salonStation === 'standing') ovPills.push(`<span class="ag-ov-pill">🧍 Posture → <strong>Standing</strong> <button type="button" class="ag-ov-pill-x" data-sl-clear-ov="standing" aria-label="Switch back to Sitting">✕</button></span>`);
      ovPills.push(`<span class="ag-ov-pill is-info">🎭 Pose &amp; Expression → <strong>Baseline per panel</strong></span>`);
      const ovStrip = document.createElement('div');
      ovStrip.className = 'ag-collage-overrides-strip';
      ovStrip.setAttribute('role', 'status');
      ovStrip.innerHTML = `<span class="ag-ov-strip-label">⚡ Overrides earlier tabs:</span>${ovPills.join('')}`;
      ovStrip.querySelectorAll('.ag-ov-pill-x[data-sl-clear-ov]').forEach(btn => btn.addEventListener('click', () => {
        const k = btn.dataset.slClearOv;
        if (k === 'hair') salonCollageOverlapHair = false;
        else if (k === 'outfit') salonCollageOverlapOutfit = false;
        else if (k === 'glasses') salonCollageOverlapGlasses = false;
        else if (k === 'hideBust') salonCollageHideBust = false;
        else if (k === 'noCape') salonCollageNoCape = false;
        else if (k === 'standing') {
          salonStation = salonLastSeatedStation === 'stool' ? 'stool' : 'chair';
          ctx.setPostureMode?.('sitting');
          ctx.syncRoleBar?.();
        }
        renderSalonCollageDirector(wrap, ctx);
        ctx.buildPrompt();
      }));
      wrap.appendChild(ovStrip);
    }

    if ((salonCollageOverlapHair || salonCollageOverlapOutfit || salonCollageOverlapGlasses) && COLLAGE_UPLOADED_HAIRS) {
      const ovGrid = document.createElement('div');
      ovGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;';
      ovGrid.innerHTML = `
        ${salonCollageOverlapHair ? `<div><label for="salonCollageUploadedHairSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Uploaded Haircut:</label><div class="select-wrap"><select id="salonCollageUploadedHairSel" class="director-preset-select">${Object.entries(COLLAGE_UPLOADED_HAIRS).map(([k, v]) => `<option value="${k}" ${salonCollageHairKey === k ? 'selected' : ''}>${ctx.escapeHtml(v.label)}</option>`).join('')}</select></div></div>` : ''}
        ${salonCollageOverlapOutfit ? `<div><label for="salonCollageUploadedOutfitSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Uploaded Outfit:</label><div class="select-wrap"><select id="salonCollageUploadedOutfitSel" class="director-preset-select">${Object.entries(COLLAGE_UPLOADED_OUTFITS).map(([k, v]) => `<option value="${k}" ${salonCollageOutfitKey === k ? 'selected' : ''}>${ctx.escapeHtml(v.label)}</option>`).join('')}</select></div></div>` : ''}
        ${salonCollageOverlapGlasses ? `<div><label for="salonCollageUploadedGlassesSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Glasses / Eyewear:</label><div class="select-wrap"><select id="salonCollageUploadedGlassesSel" class="director-preset-select">${Object.entries(COLLAGE_UPLOADED_GLASSES).map(([k, v]) => `<option value="${k}" ${salonCollageGlassesKey === k ? 'selected' : ''}>${ctx.escapeHtml(v.label)}</option>`).join('')}</select></div></div>` : ''}
      `;
      wrap.appendChild(ovGrid);
      ovGrid.querySelector('#salonCollageUploadedHairSel')?.addEventListener('change', e => { salonCollageHairKey = e.target.value; ctx.buildPrompt(); });
      ovGrid.querySelector('#salonCollageUploadedOutfitSel')?.addEventListener('change', e => { salonCollageOutfitKey = e.target.value; ctx.buildPrompt(); });
      ovGrid.querySelector('#salonCollageUploadedGlassesSel')?.addEventListener('change', e => { salonCollageGlassesKey = e.target.value; ctx.buildPrompt(); });
    }

    const applyPresetKey = (presetKey) => {
      const p = COLLAGE_PRESETS[presetKey];
      if (!p) return;
      ['salonCollageFrame1', 'salonCollageFrame2', 'salonCollageFrame3', 'salonCollageFrame4', 'salonCollageFrame5', 'salonCollageFrame6'].forEach((fk, i) => {
        if (!p[i]) return;
        const sc = salonCollageScenes.find(s => s.text === p[i]);
        if (sc) ctx.values[fk] = sc;
      });
      const fo = salonCollageFlow.find(f => f.text === presetKey);
      if (fo) ctx.values.salonCollageFlow = fo;
      renderSalonCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    };

    card.querySelector('#btnSalonSmartArc')?.addEventListener('click', () => {
      const focus = card.querySelector('#salonSmartArcFocus')?.value || 'any';
      const byPhase = (re) => salonCollageScenes.filter(s => re.test((s.label + ' ' + s.text + ' ' + (s.cat || '')).toLowerCase()));
      const focusRe = {
        cut: /scissor|cut_|bob|pixie|wolf|butterfly|hime|bangs|layer|ucut|vcut|bixie/,
        razor: /razor|strop|scuttle|lather|shave|alum|towel|balm/,
        clipper: /clipper|fade|undercut|trimmer|foil|nape|taper/,
        color_spa: /color_|spa_|balayage|gloss|steamer|keratin|champi|mask|detox|rinse|turban/,
        flirt: /flirt_|postcut_|stool_|whisper|wink|lipbite|ear_tuck/,
        barber: /barber_|active_flirt_|razor|clipper|fade|alum|scuttle|strop/,
        mood: /mood_|era_|courtyard|monsoon|neon|bw_|penthouse|backstage|mirrorless/
      }[focus];
      const prepPool = salonCollageScenes.filter(s => /consult|prep|cape_snap|strop|scuttle|mist|section|detox|paddle|shampoo|turban|era_|mood_/.test(s.text));
      const revealPool = salonCollageScenes.filter(s => /mirror|reveal|spin|finish|wink|balm|gloss_inspect|chai|alum|duster|pinset/.test(s.text));
      const midPool = focusRe ? byPhase(focusRe) : salonCollageScenes;
      const pick = (pool, used) => {
        const clean = pool.filter(s => !used.has(s.text));
        const fallback = salonCollageScenes.filter(s => !used.has(s.text));
        const src = clean.length ? clean : (fallback.length ? fallback : salonCollageScenes);
        const chosen = src[Math.floor(Math.random() * src.length)];
        used.add(chosen.text);
        return chosen;
      };
      const used = new Set();
      const fks = ['salonCollageFrame1', 'salonCollageFrame2', 'salonCollageFrame3', 'salonCollageFrame4', 'salonCollageFrame5', 'salonCollageFrame6'];
      for (let i = 0; i < panelCnt; i++) {
        const pool = (i === 0 && focus !== 'barber') ? (prepPool.filter(s => !focusRe || focusRe.test(s.text + ' ' + s.label)).length ? prepPool.filter(s => !focusRe || focusRe.test(s.text + ' ' + s.label)) : prepPool)
          : (i === panelCnt - 1 ? (revealPool.filter(s => !focusRe || focusRe.test(s.text + ' ' + s.label)).length ? revealPool.filter(s => !focusRe || focusRe.test(s.text + ' ' + s.label)) : revealPool)
          : midPool);
        ctx.values[fks[i]] = pick(pool, used);
      }
      const co = salonCollageFlow.find(f => f.text === 'custom');
      if (co) ctx.values.salonCollageFlow = co;
      renderSalonCollageDirector(wrap, ctx);
      ctx.buildPrompt();
      ctx.toast(`⚡ Built fresh ${panelCnt}-panel ${focus === 'any' ? 'Smart' : focus.replace('_', ' ')} Arc!`);
    });
    card.querySelector('#salonForgeVibeInput')?.addEventListener('input', e => { salonCustomVibe = e.target.value; });
    card.querySelector('#btnSalonForgeVibe')?.addEventListener('click', () => {
      const vibe = (card.querySelector('#salonForgeVibeInput')?.value || '').trim();
      if (!vibe) { ctx.toast('Type any cutting technique, tool, angle, or reaction first!'); return; }
      const arc = card.querySelector('#salonForgeVibeArc')?.value || 'journey';
      salonCustomVibe = vibe;
      const beats = {
        journey: ['initial consultation & crisp cape drape', 'parting, misting & clean sectioning prep', 'active cutting/styling pass with clear single-tool grip', 'side-profile symmetry check & micro-detail', 'soft neck-duster sweep cleanup', 'mirror reveal with genuine relaxed half-smile'],
        craft: ['wide framing anchoring chair & practitioner posture', 'tight macro of fingers, comb & clean parting', 'crisp blade/shears/clipper execution frame', 'fine detail finish along temple or nape hairline', 'texture check under directional light', 'calm closing craftsman portrait'],
        angles: ['wide shop establishing frame', 'over-shoulder mirror reflection POV', 'pure 90° side-profile silhouette', 'extreme macro hands & tool ergonomics', 'rear double-mirror perimeter reveal', 'direct frontal mirror payoff'],
        reactions: ['calm anticipatory seated posture', 'eyes softly closed in serene focus', 'coy sideways mirror smirk checking progress', 'playful surprised glance during big reveal', 'warm relieved laugh checking movement', 'confident finished half-smile'],
        shave: ['steaming hot towel press softening skin', 'warm badger-brush lather swirl', 'steady straight-razor pass with light skin tension', 'clean behind-ear edge-up precision', 'cool alum block & damp towel soothe', 'finished smooth jawline reveal'],
        barber: ['female model (barber) snapping cape & prepping tools', 'backlit water misting & clean parting check', 'focused precision cutting/fading pass', 'crisp detail cleanup along hairline/nape', 'soft duster brush & shared mirror laugh', 'calm satisfied step-back admirations']
      }[arc] || [];
      salonForgedPanels = Array.from({ length: panelCnt }, (_, i) =>
        `• FRAME ${i + 1} (${panelPositions[i]}): [${vibe}] — ${beats[i % beats.length]}.`
      );
      const co = salonCollageFlow.find(f => f.text === 'custom');
      if (co) ctx.values.salonCollageFlow = co;
      renderSalonCollageDirector(wrap, ctx);
      ctx.buildPrompt();
      ctx.toast(`✨ Forged ${panelCnt}-panel salon sequence for "${vibe}"!`);
    });
    card.querySelector('#btnSalonClearVibeForge')?.addEventListener('click', () => {
      salonForgedPanels = null;
      renderSalonCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    });
    card.querySelector('#btnSalonSendPhotoshoot')?.addEventListener('click', () => root.AfterglowHandoff?.sendToStudio('photoshoot.html'));
    card.querySelector('#btnSalonSendTransform')?.addEventListener('click', () => root.AfterglowHandoff?.sendToStudio('transformation.html'));
    card.querySelector('#collagePresetCatSelect')?.addEventListener('change', e => {
      salonPresetCat = e.target.value;
      const grp = SALON_PRESET_GROUPS.find(g => g.id === e.target.value);
      const firstVal = grp?.items?.[0]?.[0];
      if (firstVal && firstVal !== 'custom' && !grp.items.some(([v]) => v === curPreset)) applyPresetKey(firstVal);
      else {
        renderSalonCollageDirector(wrap, ctx);
        ctx.save();
      }
    });
    card.querySelectorAll('.sl-slice-chip').forEach(btn => btn.addEventListener('click', () => {
      salonQuickSlice = btn.dataset.slice || 'all';
      salonPresetCat = 'all';
      renderSalonCollageDirector(wrap, ctx);
      ctx.save();
    }));
    card.querySelector('#collagePresetSelect')?.addEventListener('change', e => {
      const val = e.target.value;
      if (val && val !== 'custom') applyPresetKey(val);
      else {
        const co = salonCollageFlow.find(f => f.text === 'custom');
        if (co) ctx.values.salonCollageFlow = co;
        ctx.buildPrompt();
      }
    });
    [1, 2, 3, 4, 5, 6].forEach(n => {
      const fk = 'salonCollageFrame' + n;
      card.querySelector('#selectCollageFrame' + n)?.addEventListener('change', e => {
        const chosen = salonCollageScenes.find(s => s.text === e.target.value);
        if (chosen) {
          ctx.values[fk] = chosen;
          const de = card.querySelector('#descCollageFrame' + n);
          if (de) de.textContent = chosen.desc || chosen.label;
          const co = salonCollageFlow.find(f => f.text === 'custom');
          if (co) ctx.values.salonCollageFlow = co;
          ctx.buildPrompt();
        }
      });
    });
    card.querySelector('#btnSyncStageToCollage')?.addEventListener('click', () => {
      const matched = getStageMatchingSceneId(ctx.values.salonStage?.label, ctx.values.salonStage?.text);
      const chosen = salonCollageScenes.find(s => s.text === matched) || salonCollageScenes[0];
      ctx.values.salonCollageFrame2 = chosen;
      const co = salonCollageFlow.find(f => f.text === 'custom');
      if (co) ctx.values.salonCollageFlow = co;
      renderSalonCollageDirector(wrap, ctx);
      ctx.buildPrompt();
      ctx.toast(`Panel 2 synced with: ${chosen.label}`);
    });

    bustBar.querySelector('#salonCollageLockHairChk')?.addEventListener('change', e => { salonCollageLockHair = !!e.target.checked; ctx.buildPrompt(); });
    bustBar.querySelector('#salonCollageLockOutfitChk')?.addEventListener('change', e => { salonCollageLockOutfit = !!e.target.checked; ctx.buildPrompt(); });
    bustBar.querySelector('#salonCollageOverlapHairChk')?.addEventListener('change', e => { salonCollageOverlapHair = !!e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    bustBar.querySelector('#salonCollageOverlapOutfitChk')?.addEventListener('change', e => { salonCollageOverlapOutfit = !!e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    bustBar.querySelector('#salonCollageOverlapGlassesChk')?.addEventListener('change', e => { salonCollageOverlapGlasses = !!e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    bustBar.querySelector('#salonCollageHideBustChk')?.addEventListener('change', e => { salonCollageHideBust = !!e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    bustBar.querySelector('#salonCollageCapeChk')?.addEventListener('change', e => { salonCollageNoCape = !e.target.checked; renderSalonCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    const setSalonCollagePosture = (toStanding) => {
      if (toStanding) {
        if (salonStation !== 'standing') salonLastSeatedStation = salonStation;
        salonStation = 'standing';
        ctx.setPostureMode?.('standing');
      } else {
        salonStation = salonLastSeatedStation === 'stool' ? 'stool' : 'chair';
        ctx.setPostureMode?.('sitting');
      }
      syncSalonStageWithSeatingMode(ctx);
      ctx.syncRoleBar?.();
      renderSalonCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    };
    bustBar.querySelector('#salonCollageSitBtn')?.addEventListener('click', () => setSalonCollagePosture(false));
    bustBar.querySelector('#salonCollageStandBtn')?.addEventListener('click', () => setSalonCollagePosture(true));
  }

  const studioConfig = {
    id: 'salon',
    studioLabel: 'Afterglow · Salon & Barbershop',
    exportSlug: 'salon',
    globalName: 'AfterglowSalon',
    getItemCategory,
    storageKey: 'afterglow-prompt-studio-v2-salon',
    historyKey: 'afterglow-salon-history-v2',
    downloadFilename: 'salon-prompt.txt',
    presetStripTitle: 'Salon & Barbershop starter directions',
    presetStripDesc: 'Curated haircut, straight-razor, champi, and blowout setups you can customize.',
    outputEyebrow: 'Live output',
    outputTitle: 'Your salon prompt, assembled',
    outputDesc: 'Change any choice. The prompt is rebuilt instantly.',
    defaultMoisture: 'damp',
    moistureHint: 'Direct spray-bottle misting, strand clumping & blowout physics',
    defaultRatio: '9:16',
    ratios: ['9:16', '4:5', '3:4', '1:1', '3:2'],
    refSectionId: 'salonHairSec',
    moistureSectionId: 'salonHairSec',
    moistureAfterFieldId: 'salonHaircut',
    wardrobeSeparates: {
      sectionId: 'wardrobe',
      ensembleId: 'btnWardrobeEnsemble',
      separatesId: 'btnWardrobeSeparates',
      ensembleLabel: '👗 Full Ensemble / One-Piece',
      separatesLabel: '👚 Tops & Bottoms Separates',
      ensembleFields: ['outfitCategory', 'outfit'],
      separatesFields: ['topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling']
    },
    finishConfig: {
      sectionId: 'finish',
      customDirLabel: 'Your own creative direction',
      customDirPlaceholder: 'Add details: hairstyle length, jewelry to retain, barber station details, cape styling…',
      negLabel: 'Extra exclusions / negative prompt',
      negPlaceholder: 'e.g. no mirror, no blurry face, no extra fingers, no artificial hair…',
      outputFormats: [
        { value: 'single', label: 'One final image' },
        { value: 'free_series', label: 'Multi-Frame Set in 1 Image (2–6 · Model decides)' },
        { value: 'collage', label: 'Collage & Pack Director (Single / 2×2 / 1×3 / 2×3)' }
      ]
    },
    roleToggle: {
      sectionId: 'salonStageSec',
      title: 'Who Is the Model?',
      desc: 'Main feature — choose her role and station/posture independently (2 × 3 combinations).',
      getValue: () => (salonRole === 'barber' ? 'grooming_men' : 'client'),
      onSelect: (id, ctx) => {
        salonRole = (id === 'grooming_men') ? 'barber' : 'client';
        syncSalonStageWithSeatingMode(ctx);
      },
      options: [
        { id: 'client', label: '💇 Model is Client', sub: 'Getting her hair styled' },
        { id: 'grooming_men', label: '✂️ Model is Barber', sub: 'Cutting & shaving male client' }
      ],
      subToggle: {
        label: 'Client station:',
        getValue: () => salonStation,
        getHint: (subVal) => (STATION_HINTS[salonRole] || STATION_HINTS.client)[subVal] || '',
        onSelect: (id, ctx) => {
          salonStation = (id === 'stool' || id === 'standing') ? id : 'chair';
          syncSalonStageWithSeatingMode(ctx);
        },
        options: [
          { id: 'chair', label: '💈 Classic Chair', hint: () => (STATION_HINTS[salonRole] || STATION_HINTS.client).chair },
          { id: 'stool', label: '🪑 Stool Close-Up', hint: () => (STATION_HINTS[salonRole] || STATION_HINTS.client).stool },
          { id: 'standing', label: '🧍 Standing Session', hint: () => (STATION_HINTS[salonRole] || STATION_HINTS.client).standing }
        ]
      },
      clientNote: {
        label: () => (salonRole === 'barber' ? 'Male client note:' : 'Session note:'),
        placeholder: () => (salonRole === 'barber'
          ? 'Optional: describe the male client (age, fade/beard, vibe)…'
          : 'Optional: describe cape fit, barber proximity, or mirror mood…')
      }
    },
    finishChecks: [
      { id: 'identity', label: 'Preserve recognizable facial identity', detail: 'Keep the same adult woman; no face replacement or identity drift.', checked: true },
      { id: 'hairTexturePreserve', label: 'Preserve original reference hair texture', detail: 'Strictly preserve original natural hair strand texture, thickness, density and organic movement across all haircuts.', checked: true },
      { id: 'skin', label: 'Natural skin texture', detail: 'Visible pores, natural texture and facial asymmetry.', checked: true },
      { id: 'body', label: 'Preserve natural body proportions', detail: 'No slimming, reshaping or exaggerated anatomy.', checked: true },
      { id: 'skinTone', label: 'Preserve the reference skin tone', detail: 'Keep skin color believable and consistent.', checked: true },
      { id: 'hairStrands', label: 'Individual hair strands and flyaways', detail: 'Avoid clumped, helmet-like or synthetic hair.', checked: true },
      { id: 'fabric', label: 'Realistic cape & fabric behavior', detail: 'Natural folds, neck strip, snap collar and garment fit.', checked: true },
      { id: 'hands', label: 'Believable hands and tool ergonomics', detail: 'Natural connected wrists, fingers and single-tool grip.', checked: true },
      { id: 'lightingReal', label: 'Physically believable lighting', detail: 'Consistent shadows, highlights and reflected light.', checked: true },
      { id: 'waterReal', label: 'Aquatic & wet physics', detail: 'Authentic water droplets, wet hair physics and damp cape weight.', checked: true },
      { id: 'retouch', label: 'No excessive beauty retouching', detail: 'Avoid airbrushed, waxy, plastic or filtered skin.', checked: true },
      { id: 'accessoryKeep', label: 'Retain signature reference accessories', detail: 'Keep visible nose ring, glasses or jewelry when requested.', checked: true },
      { id: 'backgroundReal', label: 'Authentic salon details', detail: 'Lived-in barber stations, tonics, and authentic background depth.', checked: true },
      { id: 'noMirror', label: 'Avoid mirrors and reflections', detail: 'Reduce incorrect reflections and duplicated subjects.', checked: false },
      { id: 'noText', label: 'No text, logo or watermark', detail: 'Keep the photo clean of graphic overlays.', checked: true },
      { id: 'candid', label: 'Candid documentary realism', detail: 'Natural posture, unforced expression and authentic timing.', checked: true }
    ],
    rerenderFieldIds: new Set(['salonVenueCategory', 'salonHairCategory', 'salonStageCategory', 'salonHaircut', 'outfitCategory', 'topCategory', 'bottomCategory', 'salonStage']),

    sections: [
      { id: 'salonVenueSec', name: 'Salon & Vibe', short: 'VENUE', icon: '💈', desc: 'Reference workflow, authentic salon venue, and neighborhood bustle.', fields: ['mode', 'salonVenue', 'salonTime', 'salonBarberStaff'], fineTuneFields: ['salonVenueCategory', 'salonDesign', 'salonBustle', 'salonStationProps'] },
      { id: 'salonStageSec', name: 'Haircut & Barber', short: 'STAGE', icon: '✂', desc: 'Pick the in-progress cutting moment and barber presence in frame.', fields: ['salonStageCategory', 'salonStage', 'salonStylist', 'salonChairPose', 'salonBarberPose', 'salonStoolType', 'salonBarberProximity', 'salonBarberStoolProximity', 'salonStoolModelPosture', 'salonStandingPose'], fineTuneFields: ['salonExpression', 'salonLotion'] },
      { id: 'salonHairSec', name: 'Haircut Style', short: 'HAIR', icon: '💇‍♀️', desc: 'Specify the haircut being cut, face-behind-hair veil %, and authentic hair texture.', fields: ['salonHairCategory', 'salonHaircut', 'salonFaceHairCoverage', 'salonHairTexture', 'salonClipperGuard'], fineTuneFields: ['salonFaceObfuscMode'] },
      { id: 'wardrobe', name: 'Wardrobe & Styling', short: 'WARDROBE', icon: '👗', desc: 'Choose full-look ensembles or two-piece separates (tops & bottoms) for our model.', fields: ['outfit', 'topPiece', 'bottomPiece', 'makeup', 'accessories'], fineTuneFields: ['outfitCategory', 'topCategory', 'bottomCategory', 'midriffStyling', 'outfitFit'] },
      { id: 'salonCameraSec', name: 'Cape & Camera', short: 'CAMERA', icon: '📸', desc: 'Set the draped cutting cape, mirror perspective POV, and salon lighting.', fields: ['salonCape', 'salonCamera', 'salonLighting', 'aspect'], fineTuneFields: ['salonQuality'] },
      { id: 'finish', name: 'Finish & controls', short: 'FINISH', icon: '✦', desc: 'Direct 2×2 Storyboard Collage panels, identity locks, realism, and exclusions.', fields: [] }
    ],

    fields,
    starterPresets: () => activeSalonStarterPresets,
    onShufflePresets: (ctx) => { activeSalonStarterPresets = generateSalonPresets(); ctx.renderPresets(); ctx.toast('↻ Shuffled salon looks.'); },

    renderBeforeFields(secId, slot, ctx) {
      if (secId === 'salonVenueSec' && salonRole === 'client') {
        const gCard = document.createElement('div');
        gCard.className = 'quick-chips-card';
        gCard.innerHTML = `<div style="display:flex;align-items:center;gap:8px;"><span>💈</span><strong style="font-size:12px;">Stylist &amp; Shop Staff:</strong></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-small ${salonStylistGender === 'all_male' ? 'btn-primary' : 'btn-secondary'}" data-sg="all_male">All-Male Barbershop</button><button type="button" class="btn btn-small ${salonStylistGender === 'unisex' ? 'btn-primary' : 'btn-secondary'}" data-sg="unisex">Unisex / Mixed Salon</button></div>`;
        gCard.querySelectorAll('button[data-sg]').forEach(btn => btn.addEventListener('click', () => {
          salonStylistGender = btn.dataset.sg === 'unisex' ? 'unisex' : 'all_male';
          ctx.renderFields();
          ctx.buildPrompt();
        }));
        slot.appendChild(gCard);
      } else if (secId === 'salonHairSec') {
        const card = document.createElement('div');
        card.className = 'hair-texture-protect-card';
        card.innerHTML = `
          <div class="texture-protect-left">
            <div class="texture-protect-title-row"><span class="texture-protect-badge">🔒 1-Click Universal Lock</span><strong class="texture-protect-title">Preserve Original Hair Texture</strong></div>
            <p class="texture-protect-desc">Strictly preserves authentic organic hair texture, strand thickness, density, and realistic strand behavior across <strong>every haircut</strong>.</p>
          </div>
          <div class="texture-protect-actions">
            <button type="button" class="texture-protect-toggle-btn ${preserveHairTexture ? 'active' : ''}" id="preserveTextureToggleBtn">
              <span class="lock-state-icon">${preserveHairTexture ? '🔒' : '🔓'}</span>
              <span>Original Texture: <b>${preserveHairTexture ? 'LOCKED (ON)' : 'CUSTOM (OFF)'}</b></span>
            </button>
          </div>`;
        card.querySelector('#preserveTextureToggleBtn')?.addEventListener('click', () => {
          preserveHairTexture = !preserveHairTexture;
          ctx.checkState.hairTexturePreserve = preserveHairTexture;
          if (ctx.fields.salonHairTexture) {
            if (preserveHairTexture) {
              ctx.values.salonHairTexture = ctx.fields.salonHairTexture.opts[0];
            } else if (/preserve original/i.test(ctx.values.salonHairTexture?.label || '')) {
              ctx.values.salonHairTexture = ctx.fields.salonHairTexture.opts.find(o => o.text && !/preserve original/i.test(o.label || '')) || ctx.fields.salonHairTexture.opts[1] || ctx.fields.salonHairTexture.opts[0];
            }
          }
          ctx.renderFields();
          ctx.buildPrompt();
        });
        slot.appendChild(card);

        if (styleRef && transferToggles && transferToggles.hair) {
          const notice = document.createElement('div');
          notice.className = 'image2-hair-notice';
          notice.innerHTML = `<div class="notice-left"><span class="notice-icon">✂️</span><div><strong>Hairstyle Transferred from Image 2</strong><small>Haircut below is nullified. Hair copied from Image 2.</small></div></div><button type="button" class="btn-use-builder-hair" id="btnOverrideImage2Hair">Use builder haircut instead</button>`;
          notice.querySelector('#btnOverrideImage2Hair')?.addEventListener('click', () => {
            transferToggles.hair = false;
            ctx.renderFields();
            ctx.buildPrompt();
          });
          slot.appendChild(notice);
        }
      } else if (secId === 'salonCameraSec') {
        const layoutName = salonCollageGridLayout === '2x3' ? '2×3 Contact Sheet' : (salonCollageGridLayout === 'triptych' ? '1×3 Triptych' : (salonCollageGridLayout === 'set' ? '4-Image Set' : '2×2 Storyboard Collage'));
        const banner = document.createElement('div');
        banner.className = 'collage-redirect-hint';
        banner.innerHTML = `<span>🎬 <strong>Directing a ${layoutName}?</strong> The Collage Scene Director is located in the <strong>Finish</strong> step.</span><button type="button" class="btn-director-sync" id="btnGoToCollageDirector">Open Collage Director ➔</button>`;
        banner.querySelector('#btnGoToCollageDirector')?.addEventListener('click', () => {
          ctx.setOutputType('collage');
          ctx.goSection('finish');
        });
        slot.appendChild(banner);

        const chips = document.createElement('div');
        chips.className = 'quick-chips-card';
        chips.innerHTML = `<div style="display:flex;align-items:center;gap:8px;"><span>🛡️</span><strong style="font-size:12px;">Cape Quick-Select:</strong></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-secondary btn-small" data-cape="classic">Classic Black</button><button type="button" class="btn btn-secondary btn-small" data-cape="phone">📱 Phone-Peek</button><button type="button" class="btn btn-secondary btn-small" data-cape="vinyl">Heavy Vinyl</button><button type="button" class="btn btn-secondary btn-small" data-cape="stripe">💈 Vintage Stripe</button><button type="button" class="btn btn-secondary btn-small" data-cape="silk">🥻 Saffron Silk</button><button type="button" class="btn btn-secondary btn-small" data-cape="unsnap">🔓 Unsnapped Reveal</button></div>`;
        chips.querySelectorAll('button[data-cape]').forEach(btn => btn.addEventListener('click', () => {
          const t = btn.dataset.cape;
          const opts = ctx.fields.salonCape.opts;
          let m = null;
          if (t === 'classic') m = opts.find(o => o.label.includes('Classic black nylon')) || opts[0];
          else if (t === 'phone') m = opts.find(o => o.label.includes('Clear-window') || o.label.includes('Translucent viewing-window'));
          else if (t === 'vinyl') m = opts.find(o => o.label.includes('Snap-collar heavy black vinyl') || o.label.includes('Heavyweight black vinyl'));
          else if (t === 'stripe') m = opts.find(o => o.label.includes('barber-pole') || o.label.includes('Vintage blue and white pinstriped'));
          else if (t === 'silk') m = opts.find(o => o.label.includes('Matka silk') || o.label.includes('saffron'));
          else if (t === 'unsnap') m = opts.find(o => o.label.includes('Unsnapped cape collar') || o.label.includes('Loosened cape neckline'));
          if (m) { ctx.values.salonCape = m; ctx.renderFields(); ctx.buildPrompt(); }
        }));
        slot.appendChild(chips);
      }
    },

    renderAfterField(id, host, ctx) {
      if (id !== 'salonHaircut') return;
      const hairLbl = (ctx.values.salonHaircut?.label || '').toLowerCase();
      const hairTxt = (ctx.values.salonHaircut?.text || '').toLowerCase();
      const isPony = hairLbl.includes('pony') || hairTxt.includes('pony') || (ctx.values.salonHairCategory?.text === 'pony');
      const isSweep = hairLbl.includes('side-swept') || hairLbl.includes('swept to one side') || hairTxt.includes('side-swept') || hairTxt.includes('swept to one side');
      const buildSubSelect = (fId) => {
        const f = ctx.fields[fId];
        if (!f) return null;
        const w = document.createElement('div');
        w.className = 'field';
        w.innerHTML = `<div class="label-row"><label>${ctx.escapeHtml(f.label)}</label></div><div class="select-wrap"><select class="director-preset-select">${f.opts.map((o, idx) => `<option value="${idx}" ${ctx.values[fId] === o ? 'selected' : ''}>${ctx.escapeHtml(o.label)}</option>`).join('')}</select></div>`;
        w.querySelector('select')?.addEventListener('change', e => {
          ctx.values[fId] = f.opts[Number(e.target.value)] || f.opts[0];
          ctx.renderFields(); ctx.buildPrompt();
        });
        return w;
      };
      if (isPony) {
        const card = document.createElement('div');
        card.className = 'ponytail-callout-card';
        card.id = 'ponytailCalloutCard';
        card.innerHTML = `<div class="ponytail-callout-head"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="pony-badge">✨ Ponytail Architecture</span><p class="pony-subtext">Direct whether tail falls on front or back, where it ends &amp; base styling</p></div></div><div class="ponytail-subgrid"></div>`;
        const sub = card.querySelector('.ponytail-subgrid');
        ['ponyTailFall', 'ponyTailEnd', 'ponyBaseHeight', 'ponyBaseWrap', 'ponyTailStyle'].forEach(fId => { const el = buildSubSelect(fId); if (el) sub.appendChild(el); });
        host.appendChild(card);
      }
      if (isSweep) {
        const card = document.createElement('div');
        card.className = 'side-swept-callout-card';
        card.id = 'sideSweptCalloutCard';
        card.innerHTML = `<div class="ponytail-callout-head"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="sweep-badge">✦ Side-Swept Architecture</span><p class="pony-subtext">Direct shoulder drape direction, root flip, length &amp; wet/dry finish</p></div></div><div class="ponytail-subgrid"></div>`;
        const sub = card.querySelector('.ponytail-subgrid');
        ['sideSweepSide', 'sideSweepFlip', 'sideSweepEnd', 'sideSweepFinish'].forEach(fId => { const el = buildSubSelect(fId); if (el) sub.appendChild(el); });
        host.appendChild(card);
      }
    },

    renderSpecialSection(secId, specArea, ctx) {
      if (secId !== 'finish') return;
      const ni = document.getElementById('numImages');
      if (ni && !document.getElementById('freeSeriesCountWrap')) {
        const fWrap = document.createElement('div');
        fWrap.id = 'freeSeriesCountWrap';
        fWrap.style.cssText = `margin-top:8px;${ctx.getOutputType() === 'free_series' ? 'display:flex;' : 'display:none;'}align-items:center;gap:6px;flex-wrap:wrap;`;
        fWrap.innerHTML = `<span style="font-size:11.5px;color:var(--muted);font-weight:600;">Images:</span>${[2, 3, 4, 5, 6].map(n => `<button type="button" class="btn btn-small ${freeSeriesCount === n ? 'btn-primary' : 'btn-secondary'} free-series-cnt-btn" data-count="${n}">${n} images</button>`).join('')}`;
        ni.closest('.field')?.appendChild(fWrap);
        fWrap.querySelectorAll('.free-series-cnt-btn').forEach(btn => btn.addEventListener('click', () => {
          freeSeriesCount = Number(btn.dataset.count) || 4;
          fWrap.querySelectorAll('.free-series-cnt-btn').forEach(b => {
            const act = Number(b.dataset.count) === freeSeriesCount;
            b.classList.toggle('btn-primary', act);
            b.classList.toggle('btn-secondary', !act);
          });
          ctx.buildPrompt();
        }));
      }
      const existingFWrap = document.getElementById('freeSeriesCountWrap');
      if (existingFWrap) {
        existingFWrap.style.display = (ctx.getOutputType() === 'free_series') ? 'flex' : 'none';
        existingFWrap.querySelectorAll('.free-series-cnt-btn').forEach(b => {
          const act = Number(b.dataset.count) === freeSeriesCount;
          b.classList.toggle('btn-primary', act);
          b.classList.toggle('btn-secondary', !act);
        });
      }
      const dirWrap = document.getElementById('finishCollageDirectorWrap');
      if (dirWrap) renderSalonCollageDirector(dirWrap, ctx);
    },

    onOutputTypeChange(o, ctx) {
      if (['set', 'triptych', 'contact'].includes(o)) {
        salonCollageGridLayout = (o === 'contact' ? '2x3' : o);
        if (ctx.getOutputType() !== 'collage') ctx.setOutputType('collage');
      }
      const fWrap = document.getElementById('freeSeriesCountWrap');
      if (fWrap) fWrap.style.display = (ctx.getOutputType() === 'free_series') ? 'flex' : 'none';
      const dirWrap = document.getElementById('finishCollageDirectorWrap');
      if (dirWrap) renderSalonCollageDirector(dirWrap, ctx);
    },

    onPostureChange(m, ctx) {
      if (m === 'standing') {
        if (salonStation !== 'standing') salonLastSeatedStation = salonStation;
        salonStation = 'standing';
        syncSalonStageWithSeatingMode(ctx);
      } else if ((m === 'sitting' || m === 'auto') && salonStation === 'standing') {
        salonStation = salonLastSeatedStation === 'stool' ? 'stool' : 'chair';
        syncSalonStageWithSeatingMode(ctx);
      }
    },

    onFieldChange(id, o, ctx) {
      if (id === 'salonHairTexture') {
        const isPreserve = /preserve original/i.test(o?.label || '');
        preserveHairTexture = isPreserve;
        ctx.checkState.hairTexturePreserve = isPreserve;
      }
    },

    onApplyPreset(p, ctx) {
      salonRole = 'client';
      Object.entries(p.set || p.values || {}).forEach(([id, o]) => {
        if (ctx.lockedFields.has(id) || !ctx.fields[id]) return;
        const opt = (typeof o === 'object' && o !== null && ctx.fields[id].opts.includes(o)) ? o : ctx.findOptFuzzy(id, typeof o === 'object' ? o?.label : o);
        if (opt) ctx.values[id] = opt;
      });
      if (!ctx.lockedFields.has('salonHairCategory') && ctx.values.salonHaircut) {
        const curCat = ctx.values.salonHairCategory?.text;
        const itemCat = getItemCategory('hair', ctx.values.salonHaircut);
        if (curCat && curCat !== 'all' && curCat !== itemCat) {
          ctx.values.salonHairCategory = ctx.fields.salonHairCategory?.opts.find(c => c.text === 'all') || ctx.fields.salonHairCategory?.opts[0];
        }
      }
      if (!ctx.lockedFields.has('salonVenueCategory') && ctx.values.salonVenue) {
        const curCat = ctx.values.salonVenueCategory?.text;
        const itemCat = getItemCategory('salonVenue', ctx.values.salonVenue);
        if (curCat && curCat !== 'all' && curCat !== itemCat) {
          ctx.values.salonVenueCategory = ctx.fields.salonVenueCategory?.opts.find(c => c.text === 'all') || ctx.fields.salonVenueCategory?.opts[0];
        }
      }
      if ((ctx.values.salonStage?.label || '').includes('Female model (barber)')) {
        salonRole = 'barber';
      }
      syncRoleSubToggleUI();
      syncSalonStageWithSeatingMode(ctx);
    },

    onCheckChange(id, checked, ctx) {
      if (id === 'hairTexturePreserve') {
        preserveHairTexture = !!checked;
        if (ctx.fields.salonHairTexture) {
          if (preserveHairTexture) {
            ctx.values.salonHairTexture = ctx.fields.salonHairTexture.opts[0];
          } else if (/preserve original/i.test(ctx.values.salonHairTexture?.label || '')) {
            ctx.values.salonHairTexture = ctx.fields.salonHairTexture.opts.find(o => o.text && !/preserve original/i.test(o.label || '')) || ctx.fields.salonHairTexture.opts[1] || ctx.fields.salonHairTexture.opts[0];
          }
        }
      }
    },

    onReset() {
      salonRole = 'client';
      salonStation = 'chair';
      preserveHairTexture = true;
      styleRef = null;
      freeSeriesCount = 4;
      salonCollageGridLayout = '2x2';
      salonCollageHideBust = false;
      salonCollageNoCape = false;
      salonLastSeatedStation = 'chair';
      salonCollageLockHair = true;
      salonCollageLockOutfit = true;
      salonCollageOverlapHair = false;
      salonCollageOverlapOutfit = false;
      salonCollageOverlapGlasses = false;
      salonCollageHairKey = 'butterfly';
      salonCollageOutfitKey = 'charcoal_zip';
      salonCollageGlassesKey = 'clear_frames';
      salonPresetCat = 'all';
      salonQuickSlice = 'all';
      salonSingleCat = 'all';
      salonSingleSlice = 'all';
      salonSinglePack = 'sls_cut_french_bob';
      salonSingleNote = '';
      salonStylistGender = 'all_male';
      salonCustomVibe = '';
      salonForgedPanels = null;
      Object.assign(transferToggles, { hair: true, outfit: true, background: true, pose: false });
      document.querySelectorAll('#freeSeriesCountWrap .free-series-cnt-btn').forEach(b => {
        const act = Number(b.dataset.count) === freeSeriesCount;
        b.classList.toggle('btn-primary', act);
        b.classList.toggle('btn-secondary', !act);
      });
    },

    serializeState: (ctx) => ({
      hm: ctx.getMoisture(),
      sr: salonRole,
      st: salonStation,
      ssm: getLegacySeatingMode(),
      pt: preserveHairTexture,
      tt: transferToggles,
      fsc: freeSeriesCount,
      sch: salonCollageHideBust,
      scnc: salonCollageNoCape,
      sclh: salonCollageLockHair,
      sclo: salonCollageLockOutfit,
      scoh: salonCollageOverlapHair,
      scoo: salonCollageOverlapOutfit,
      scog: salonCollageOverlapGlasses,
      schk: salonCollageHairKey,
      scok: salonCollageOutfitKey,
      scgk: salonCollageGlassesKey,
      scgl: salonCollageGridLayout,
      ssg: salonStylistGender,
      spc: salonPresetCat,
      sqs: salonQuickSlice,
      ssic: salonSingleCat,
      ssis: salonSingleSlice,
      ssip: salonSinglePack,
      ssin: salonSingleNote
    }),

    deserializeState(raw, ctx) {
      if (raw.hm) ctx.setMoisture(raw.hm);
      if (raw.sr === 'client' || raw.sr === 'barber') {
        salonRole = raw.sr;
      } else if (raw.ssm) {
        salonRole = raw.ssm === 'grooming_men' ? 'barber' : 'client';
      }
      if (raw.st === 'chair' || raw.st === 'stool' || raw.st === 'standing') {
        salonStation = raw.st;
      } else if (raw.ssm) {
        salonStation = raw.ssm === 'stool' ? 'stool' : 'chair';
      }
      if (raw.pt !== undefined) {
        preserveHairTexture = !!raw.pt;
        if (ctx.checkState) ctx.checkState.hairTexturePreserve = preserveHairTexture;
      }
      if (raw.tt) Object.assign(transferToggles, raw.tt);
      if (raw.fsc >= 2 && raw.fsc <= 6) freeSeriesCount = Number(raw.fsc);
      if (raw.sch !== undefined) salonCollageHideBust = !!raw.sch;
      if (raw.scnc !== undefined) salonCollageNoCape = !!raw.scnc;
      if (raw.sclh !== undefined) salonCollageLockHair = !!raw.sclh;
      if (raw.sclo !== undefined) salonCollageLockOutfit = !!raw.sclo;
      if (raw.scoh !== undefined) salonCollageOverlapHair = !!raw.scoh;
      if (raw.scoo !== undefined) salonCollageOverlapOutfit = !!raw.scoo;
      if (raw.scog !== undefined) salonCollageOverlapGlasses = !!raw.scog;
      if (raw.schk) salonCollageHairKey = raw.schk;
      if (raw.scok) salonCollageOutfitKey = raw.scok;
      if (raw.scgk) salonCollageGlassesKey = raw.scgk;
      if (raw.scgl) salonCollageGridLayout = raw.scgl;
      if (raw.ssg === 'unisex' || raw.ssg === 'all_male') salonStylistGender = raw.ssg;
      if (typeof raw.spc === 'string') salonPresetCat = raw.spc;
      if (['all', '2x2', 'triptych', '2x3', 'barber', 'color_spa', 'razor'].includes(raw.sqs)) salonQuickSlice = raw.sqs;
      if (typeof raw.ssic === 'string') salonSingleCat = raw.ssic;
      if (['all', 'chair_craft', 'basin_spa', 'razor', 'barber', 'reveal_mood'].includes(raw.ssis)) salonSingleSlice = raw.ssis;
      if (typeof raw.ssip === 'string') salonSinglePack = raw.ssip;
      if (typeof raw.ssin === 'string') salonSingleNote = raw.ssin;
      syncSalonStageWithSeatingMode(ctx);
    },

    buildPrompt(ctx) {
      const { values, checkState, val } = ctx;
      const salonHairMoisture = ctx.getMoisture() || 'damp';
      const wardrobeMode = ctx.getWardrobeMode();
      const outputType = ctx.getOutputType();
      const detailLevel = ctx.getDetailLevel();
      const customDirection = ctx.getCustomDirection();
      const extraNegative = ctx.getExtraNegative();
      const mode = val('mode');
      const stageLabelVal = values.salonStage?.label || '';
      const isFemaleModelBarber = (salonRole === 'barber');
      const isCollageOut = (outputType === 'collage');
      const isStool = (salonStation === 'stool');
      const isStanding = (salonStation === 'standing');
      const isChair = (salonStation === 'chair');
      const S = t => (checkState.noMirror ? sanitizeMirrorProse(t) : t);

      const sanitizeStool = (text) => {
        if (!isStool || !text) return text;
        return text
          .replace(/(?:vintage |classic chrome |antique )?(?:Belmont\s+)?hydraulic(?:\s+Belmont|\s+barber)?\s+chair|black leather (?:hydraulic |salon )?styling chair|Belmont chair|tall styling chair/gi, 'low backless salon cutting stool')
          .replace(/hydraulic chair|styling chair|barber chair/gi, 'low backless stool')
          .replace(/hydraulic\s+pump\s+lever/gi, 'low stool frame')
          .replace(/chair\s+back|back\s+of\s+the\s+chair/gi, 'open stool perimeter')
          .replace(/tufted Belmont leather headrest|padded leather headrest|crescent headrest|headrest/gi, 'open seating perimeter behind her neck')
          .replace(/chrome leather armrests|chrome armrests|chair armrest|leather armrest|armrests?/gi, 'the open stool rim');
      };

      const sanitizeStanding = (text) => {
        if (!isStanding || !text) return text;
        return text
          .replace(/(?:vintage |classic chrome |antique )?(?:Belmont\s+)?hydraulic(?:\s+Belmont|\s+barber)?\s+chair|black leather (?:hydraulic |salon )?styling chair|Belmont chair|tall styling chair|low backless (?:salon )?cutting stool|low backless stool|cutting stool|barber chair|styling chair|hydraulic chair/gi, 'open standing floor space beside the station on a rubber anti-fatigue barber mat')
          .replace(/hydraulic\s+pump\s+lever|stool\s+frame|stool\s+rim/gi, 'open standing floor space')
          .replace(/chair\s+back|back\s+of\s+the\s+chair|open\s+stool\s+perimeter/gi, 'open standing perimeter')
          .replace(/tufted Belmont leather headrest|padded leather headrest|crescent headrest|headrest/gi, 'open air behind the neck')
          .replace(/chrome leather armrests|chrome armrests|chair armrest|leather armrest|chrome backrest rim|armrests?/gi, 'the open standing space')
          .replace(/as he reclines(?:\s+calmly|\s+comfortably)?/gi, 'as he stands calmly')
          .replace(/\breclines(?:\s+calmly|\s+comfortably)?/gi, 'stands calmly')
          .replace(/\breclined\s+(?:serenely|comfortably|calmly)?\s*at\s+the\s+(?:porcelain|ceramic)\s+shampoo\s+bowl\b/gi, 'standing leaning slightly back at the elevated shampoo bowl')
          .replace(/\breclined male client\b/gi, 'standing male client')
          .replace(/\bseated male client\b/gi, 'standing male client')
          .replace(/\bseated female client\b/gi, 'standing female client')
          .replace(/\b(?:seated|sitting|perched)\s+(?:calmly\s+|comfortably\s+|upright\s+|squarely\s+)?(?:in|on)\s+(?:the\s+|a\s+)?(?:low\s+backless\s+(?:salon\s+)?(?:cutting\s+)?stool|rubber\s+anti-fatigue\s+barber\s+mat|open\s+standing\s+floor\s+space[^,.;]*|barber\s+chair|hydraulic\s+chair|styling\s+chair|chair|stool)/gi, 'standing upright beside the station')
          .replace(/\b(?:seated|sitting|perched)\s+alone\b/gi, 'standing alone')
          .replace(/\bseated\s+in\s+chair\b/gi, 'standing upright beside the station')
          .replace(/\bseated\b/gi, 'standing')
          .replace(/\ba (open standing)/gi, 'an $1');
      };

      const sanitizeStation = (text) => (isStanding ? sanitizeStanding(text) : (isStool ? sanitizeStool(text) : text));

      const sanitizeGrooming = (text) => {
        if (!isFemaleModelBarber || !text) return text;
        const maleClientNoun = isStanding ? 'standing male client' : (isStool ? 'male client on the low stool' : 'seated male client');
        return text
          .replace(/to the female client in the chair/gi, `to the ${maleClientNoun}${isChair ? ' in the chair' : ''}`)
          .replace(/serene,\s*peaceful\s+atmosphere\s+where\s+the\s+female\s+model\s+is\s+the\s+sole\s+client\s+in\s+the\s+room/gi, 'serene, peaceful atmosphere with zero waiting crowd')
          .replace(/where the female model is the sole client in the room/gi, 'serene quiet shop with zero waiting crowd')
          .replace(/female model is the sole client/gi, 'female model is the practitioner attending to her male client')
          .replace(/Indian male barber shop/gi, 'Indian barbershop')
          .replace(/male barber shop/gi, 'barbershop')
          .replace(/conversing candidly with the barber/gi, 'conversing candidly with the male client')
          .replace(/the female client rests her hands/gi, `the ${maleClientNoun} rests his hands`)
          .replace(/the female client sits/gi, `the ${maleClientNoun} ${isStanding ? 'stands' : 'sits'}`)
          .replace(/allowing the female client to inspect/gi, `allowing the ${maleClientNoun} to inspect`)
          .replace(/female client in the chair/gi, isChair ? 'male client in the chair' : maleClientNoun)
          .replace(/female client in the styling chair/gi, isChair ? 'male client in the styling chair' : maleClientNoun)
          .replace(/to the female client/gi, 'to the male client')
          .replace(/the female client(?:'s)?/gi, m => (m.endsWith('s') || m.endsWith('S')) ? `the ${maleClientNoun}'s` : `the ${maleClientNoun}`)
          .replace(/female client/gi, 'male client')
          .replace(/female customer/gi, 'male customer')
          .replace(/two male barbers present in the shop:\s*one lead (?:female model \(barber\)|male barber)/gi, 'one lead female model (barber) and one male assistant barber working in the shop')
          .replace(/two male barbers present:\s*an experienced lead (?:female model \(barber\)|male barber)/gi, 'an experienced lead female model (barber) with a junior male apprentice')
          .replace(/two male barbers present and actively working/gi, 'the female model (barber) and one male assistant barber working side by side')
          .replace(/three male barbers working/gi, 'the female model (barber) and two male assistant barbers working')
          .replace(/second male barber/gi, 'male assistant barber')
          .replace(/other male barbers/gi, 'male assistant barbers')
          .replace(/\bThe male barber\b/g, 'Our female model (barber)')
          .replace(/\bthe male barber\b/g, 'our female model (barber)')
          .replace(/\bmale barber\b/gi, 'female model (barber)')
          .replace(/\bhis other hand\b/gi, 'her other hand')
          .replace(/\bhis free hand\b/gi, 'her free hand')
          .replace(/\bhis right hand\b/gi, 'her right hand')
          .replace(/\bhis left hand\b/gi, 'her left hand')
          .replace(/\bhis (?:focused |skilled )?hands\b/gi, 'her skilled hands')
          .replace(/\bhis (?:warm )?fingers\b/gi, 'her skilled fingers')
          .replace(/\bhis(?: own)?\s+(stainless\s+steel\s+|brushed[- ]silver\s+|precision\s+|Japanese\s+|miniature\s+|heavy\s+)?(shears|scissors|razor|blade|clippers?|trimmers?|shaver|comb|brush|dryer|wrists?|arms?|knuckles|fingertips|palms?|apron|shirt)\b/gi, 'her $1$2')
          .replace(/\bhe (glides|holds|leans|works|sweeps|spritzes|uses|gently)\b/gi, 'she $1')
          .replace(/\bthe\s+(?:male\s+)?barber's\b/gi, "our female model (barber)'s")
          .replace(/\bwatches approvingly\b/gi, 'works with focused artisan precision');
      };

      const stoolTypeVal = S(val('salonStoolType'));
      const stoolProxVal = S(val('salonBarberProximity'));
      const barberStoolProxVal = S(val('salonBarberStoolProximity'));
      const stoolPostRaw = S(val('salonStoolModelPosture'));
      const standingPoseRaw = S(val('salonStandingPose'));
      const salonCamStr = ((values.salonCamera?.label || '') + ' ' + val('salonCamera')).toLowerCase();
      const salonPoseStageStr = (isStanding
        ? (standingPoseRaw + ' ' + (values.salonStage?.label || '') + ' ' + val('salonStage'))
        : (isFemaleModelBarber
          ? ((values.salonStage?.label || '') + ' ' + val('salonStage') + ' ' + (isStool ? barberStoolProxVal + ' ' + stoolPostRaw : ((values.salonBarberPose?.label || '') + ' ' + val('salonBarberPose'))))
          : (isStool
            ? (stoolPostRaw + ' ' + (values.salonStage?.label || '') + ' ' + val('salonStage'))
            : ((values.salonStage?.label || '') + ' ' + val('salonStage') + ' ' + (values.salonChairPose?.label || '') + ' ' + val('salonChairPose'))))
      ).toLowerCase();

      const salonObfuscMode = values.salonFaceObfuscMode?.text || 'none';
      const hasSalonObfusc = (salonObfuscMode !== 'none' && salonObfuscMode !== 'hair_veil');
      const isPoseHidden = /shield\w*.*face|conceal\w*.*face|face\s+(?:is\s+)?(?:naturally\s+)?(?:hidden|concealed|shielded|obscured|turned away|not visible)|face.*hidden|hid\w*.*face|touching temple|zero\s+(?:direct\s+)?(?:frontal\s+)?face\s+view|zero facial exposure|looking away into shop|turned\s+(?:sideways\s+)?(?:facing\s+)?away\s+from\s+(?:the\s+)?(?:camera|lens)|face turned away/i.test(salonCamStr + ' ' + salonPoseStageStr);
      const isFaceHidden = hasSalonObfusc || isPoseHidden;
      const salonFaceCovVal = val('salonFaceHairCoverage') || '';
      const salonFaceCovLabel = values.salonFaceHairCoverage?.label || '';
      const salonVeilTier = parseVeilTier(salonFaceCovLabel);
      const isSalon95_100 = (salonVeilTier === '95_100');
      const isSalon80_85 = (salonVeilTier === '80_85');
      const isSalon65_70 = (salonVeilTier === '65_70');
      const isSalonDeepVeil = isSalon65_70 || isSalon80_85 || isSalon95_100;
      const hideEyes = isFaceHidden || isSalonDeepVeil || hasSalonObfusc;
      const stoolPostVal = sanitizeHiddenFaceText(stoolPostRaw, hideEyes, salonVeilTier, salonObfuscMode);
      const standingPoseVal = sanitizeHiddenFaceText(standingPoseRaw, hideEyes, salonVeilTier, salonObfuscMode);

      const salonHairLower = (values.salonHaircut?.label || '').toLowerCase();
      const isSalonPony = salonHairLower.includes('pony') || salonHairLower.includes('ponytail');
      const isSalonSweep = salonHairLower.includes('side-swept') || salonHairLower.includes('swept to one side');

      const isSalonRefHaircut = root.AfterglowRefPicker?.isFeatureInherited('haircut');
      let haircutText = isSalonRefHaircut ? 'the exact haircut and hairstyle silhouette from the reference photo' : S(val('salonHaircut'));
      const hairTextureText = S(val('salonHairTexture'));

      if (!isSalonRefHaircut) {
        if (isSalonPony) {
          const pD = [];
          if (val('ponyBaseHeight')) pD.push(`anchored at ${val('ponyBaseHeight')}`);
          if (val('ponyBaseWrap')) pD.push(`base ${val('ponyBaseWrap')}`);
          if (val('ponyTailFall')) pD.push(`tail falling ${val('ponyTailFall')}`);
          if (val('ponyTailEnd')) pD.push(`tail ends ${val('ponyTailEnd')}`);
          if (val('ponyTailStyle')) pD.push(`tail finish ${val('ponyTailStyle')}`);
          if (pD.length) haircutText += ` (${pD.join(', ')})`;
        } else if (isSalonSweep) {
          const sD = [];
          if (val('sideSweepSide')) sD.push(val('sideSweepSide'));
          if (val('sideSweepFlip')) sD.push(val('sideSweepFlip'));
          if (val('sideSweepEnd')) sD.push(val('sideSweepEnd'));
          if (val('sideSweepFinish')) sD.push(val('sideSweepFinish'));
          if (sD.length) haircutText += ` (${sD.join(', ')})`;
        }
      }
      const salonHairArch = detectHairArchitecture(values.salonHaircut, haircutText);

      let rawStageText = S(val('salonStage'));
      if (!isSalonPony) {
        rawStageText = rawStageText.replace(/rear ponytail and nape silhouette/gi, 'rear haircut perimeter and nape silhouette').replace(/ponytail tail ends/gi, 'tapered hair ends');
      }
      let stageTextRaw = sanitizeHiddenFaceText(sanitizeStation(sanitizeGrooming(rawStageText)), hideEyes, salonVeilTier, salonObfuscMode);
      if (root.AfterglowRefPicker?.getFaceMode?.() === 'ai_generated') {
        stageTextRaw = neutralizeHeritageForAiFace(stageTextRaw);
      }
      if (salonHairMoisture === 'wet') {
        stageTextRaw = stageTextRaw
          .replace(/\bdry freehand detailing:\s*on finished dry hair\b/gi, 'damp precision detailing: on freshly washed damp hair')
          .replace(/\blightly combing through dry hair\b/gi, 'lightly combing through wet hair');
      }
      if (salonVeilTier === '95_100') {
        stageTextRaw = stageTextRaw.replace(/\b(?:pink-red\s+)?lip\s+tint\b/gi, 'subtle finish (veiled behind hair)');
      }
      const stageText = stageTextRaw;
      const cleanUiLabel = (lbl) => String(lbl || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim();
      const activeSalonFrames = [values.salonCollageFrame1?.text, values.salonCollageFrame2?.text, values.salonCollageFrame3?.text, values.salonCollageFrame4?.text];
      if (salonCollageGridLayout === '2x3') activeSalonFrames.push(values.salonCollageFrame5?.text, values.salonCollageFrame6?.text);
      const stageCheckBlob = (stageLabelVal + ' ' + stageText + (outputType === 'collage' ? ' ' + activeSalonFrames.join(' ').replace(/_/g, ' ') : '')).toLowerCase();
      const hairCheckBlob = (salonHairLower + ' ' + haircutText).toLowerCase();
      const isExplicitWetStage = /spray bottle|water mist|mist soak|spray-soak|water-mist soak|towel blotting damp|towel-squeezing|towel-scrubbing|shampoo basin|shampoo bowl|conditioning mask|comb-down veil/i.test(stageCheckBlob);
      const isExplicitDryStage = /blowout|blow-dry|hairdryer|flat-iron|c-curve beveling|round-brush|round brush|curling wand|curling iron|hot iron|thermal styling|brushing dry|comb-out dry|dry visual carving|dry freehand|dry sculpting|curl-by-curl dry|loose hair blast/i.test(stageCheckBlob);
      const isExplicitWetCut = /\bwet\b|\bdamp\b|hydro|ocean-soaked|drenched|post-swim/i.test(hairCheckBlob);

      const detectActiveTool = (blob) => {
        if (/alum\s*block|potassium\s*alum/i.test(blob)) return 'alum_block';
        if (/champi|head\s*massage|scalp\s*massage|oil\s*pour|thapki/i.test(blob) && !/shears|scissors|clipper|trimmer|razor/i.test(blob)) return 'champi_hands';
        if (/shampoo\s*basin|shampoo\s*bowl|rinse\s*hose|lather.*shampoo|washing.*hair/i.test(blob) && !/shears|scissors|clipper|trimmer|razor/i.test(blob)) return 'shampoo_hands';
        if (/hand[- ]styling|no\s*scissors/i.test(blob)) return 'comb';
        if (/lip[- ]tint|lip\s*brush/i.test(blob)) return 'lip_brush';
        if (/flame\s*wand|singe|fire\s*thread/i.test(blob)) return 'flame_wand';
        if (/eyebrow\s*(?:arch\s*)?shav|brow\s*shav/i.test(blob)) return 'eyebrow_shavette';
        if (/safety[- ]razor|underarm.*shav|armpit.*shav|body.*shav|chest.*shav/i.test(blob)) return 'safety_razor_body';
        if (/hot\s*(?:eucalyptus\s*)?(?:barber\s*)?towel|steam\s*towel|nape\s*steam/i.test(blob) && !/shears|scissors|clipper|trimmer|razor/i.test(blob)) return 'steam_towel_nape';
        if (/tint\s*brush|balayage|root\s*touch[- ]?up|foil\s*highlight|gloss\s*toning/i.test(blob)) return 'color_brush';
        if (/dual[- ]mirror|handheld\s*mirror\s*reveal|rear\s*mirror\s*check/i.test(blob) && !/shears|scissors|clipper|trimmer|razor/i.test(blob)) return 'mirror_reveal';
        if (/section(?:ing)?\s*clips?|duckbill\s*clip|butterfly\s*clip/i.test(blob) && !/shears|scissors|clipper|trimmer|razor/i.test(blob)) return 'section_clips';
        if (/foil\s*shaver|dual[- ]foil|rotary\s*shaver|titanium\s*foil|shaver\s*cylinders|electric\s*shaver/i.test(blob)) return 'shaver';
        if (/straight\s*razor|shavette|feather\s*razor|feathering\s*razor|lather.*razor|razor\s*pass|razor[- ]freehand|razor\s*cleanup|razor\s*sculpting|razor\s*detailing|dermaplaning/i.test(blob)) return 'razor';
        if (/t[- ]blade|zero[- ]gap|edger|detail\s*trimmer|\btrimmers?\b/i.test(blob)) return 'trimmer';
        if (/clipper\s*pass|#\d+\s*guard|guard\s*clipper|fade\s*clipper|cordless\s*clipper|undercut\s*buzz|clipper\s*cut/i.test(blob)) return 'clipper';
        if (/wide[- ]tooth|carbon[- ]comb\s*detang|normal\s*combing|zero\s*cutting\s*tools|pintail\s*comb|tail\s*comb.*zero|comb[- ]through/i.test(blob) && !/shears|scissors|clipper|trimmer|razor|dryer|flat[- ]iron/i.test(blob)) return 'comb';
        if (/hairdryer|blowout|blow[- ]dry|diffuser|round[- ]brush|flat[- ]iron|curling|steamer\s*hood/i.test(blob)) return 'dryer';
        if (/spray\s*bottle|water\s*mist(?:ing)?/i.test(blob) && !/shears|scissors|clipper|trimmer|razor/i.test(blob)) return 'spray';
        if (/neck\s*duster|horsehair.*brush|paddle\s*brush|talcum\s*powder.*duster/i.test(blob) && !/shears|scissors|clipper|trimmer|razor/i.test(blob)) return 'duster';
        if (/shears|scissors|point[- ]cut|slide[- ]cut|club[- ]cut|blunt\s*cut|layer|trim|bob|chop|bangs/i.test(blob)) return 'shears';
        return 'comb';
      };
      const activeTool = detectActiveTool(stageCheckBlob);
      const isClipperOverComb = /(?:clipper|trimmer)[- ]over[- ]comb|flat-?top\s+comb.*(?:clipper|trimmer)|barber\s+comb.*cordless\s+(?:clipper|trimmer)/i.test(stageCheckBlob);
      const isScissorOverComb = /scissor[- ]over[- ]comb|barber\s+comb.*(?:shears|scissors)|pocket\s+comb.*(?:shears|scissors)|comb-over\s+shear|(?:shears|scissors).*outer\s+(?:white\s+)?comb/i.test(stageCheckBlob);
      const isOverComb = isClipperOverComb || isScissorOverComb;
      const overCombToolName = isClipperOverComb ? (activeTool === 'trimmer' ? 'gleaming brushed-silver cordless detail trimmer' : 'gleaming brushed-silver cordless hair clipper') : 'open gleaming brushed-silver stainless steel barber scissors';
      const detectToolsInBlob = (blob) => {
        const normBlob = String(blob || '').replace(/_/g, ' ');
        const tSet = new Set();
        const sOver = /scissor[- ]over[- ]comb|barber\s+comb.*(?:shears|scissors)|pocket\s+comb.*(?:shears|scissors)|comb-over\s+shear|(?:shears|scissors).*outer\s+(?:white\s+)?comb/i.test(normBlob);
        const cOver = /(?:clipper|trimmer)[- ]over[- ]comb|flat-?top\s+comb.*(?:clipper|trimmer)|barber\s+comb.*cordless\s+(?:clipper|trimmer)/i.test(normBlob);
        if (sOver) tSet.add('over_comb_scissor');
        if (cOver) tSet.add('over_comb_clipper');
        if (/alum\s*block/i.test(normBlob)) tSet.add('alum_block');
        if (/champi|scalp\s*massage/i.test(normBlob)) tSet.add('champi_hands');
        if (/shampoo\s*basin|shampoo\s*bowl/i.test(normBlob)) tSet.add('shampoo_hands');
        if (/tint\s*brush|balayage|foil\s*highlight/i.test(normBlob)) tSet.add('color_brush');
        if (/hot\s*towel|steam\s*towel|nape\s*steam/i.test(normBlob)) tSet.add('steam_towel_nape');
        if (/safety[- ]razor|armpit\s*shave|chest.*shave|body.*shave/i.test(normBlob)) tSet.add('safety_razor_body');
        if (/foil\s*shaver|foil\s*nape|dual[- ]foil|rotary\s*shaver|titanium\s*foil|shaver\s*cylinders|electric\s*shaver/i.test(normBlob)) tSet.add('shaver');
        if (/straight\s*razor|shavette|feather\s*razor|feathering\s*razor|lather.*razor|razor\s*pass|razor[- ]freehand|razor\s*cleanup|razor\s*sculpting|razor\s*detailing|razor\s*perimeter|dermaplaning/i.test(normBlob)) tSet.add('razor');
        if (/t[- ]blade|zero[- ]gap|edger|detail\s*trimmer|\btrimmers?\b/i.test(normBlob) && !cOver) tSet.add('trimmer');
        if (/clipper\s*pass|#\d+\s*guard|guard\s*clipper|fade\s*clipper|cordless\s*clipper|undercut\s*buzz|clipper\s*cut/i.test(normBlob) && !cOver) tSet.add('clipper');
        if ((/\bshears?\b|\bscissors?\b|point[- ]cut|slide[- ]cut|club[- ]cut|thinning\s*shear|channel\s*carving/i.test(normBlob)) && !sOver) tSet.add('shears');
        if (/hairdryer|blowout|blow[- ]dry|diffuser|round[- ]brush|round\s*brush|flat[- ]iron|straightener/i.test(normBlob)) tSet.add('dryer');
        if (/spray\s*bottle|spray\s*mist|mist(?:ing)?\s+hair/i.test(normBlob)) tSet.add('spray');
        if (/neck\s*duster|horsehair.*brush|paddle\s*brush|talcum\s*neck\s*duster/i.test(normBlob)) tSet.add('duster');
        if (/wide[- ]tooth|carbon[- ]comb|pintail\s*comb|tail\s*comb|neem\s*wood\s*comb|comb[- ]through/i.test(normBlob) && !tSet.size) tSet.add('comb');
        if (!tSet.size) tSet.add(activeTool);
        return Array.from(tSet);
      };
      const stageOnlyBlob = (stageLabelVal + ' ' + stageText).toLowerCase();
      const isNoHeavyLather = /no heavy lather|zero heavy foam|no foam|damp skin/i.test(stageOnlyBlob);
      const activeToolList = (outputType === 'collage') ? detectToolsInBlob(stageCheckBlob) : (isOverComb ? [isClipperOverComb ? 'over_comb_clipper' : 'over_comb_scissor'] : [activeTool]);
      const isBladeShaveOnly = !isNoHeavyLather && ((outputType !== 'collage')
        ? (/straight[- ]razor|shavette|beard.*shave|armpit.*shave|chest.*shave|body.*shave|nape.*shave|foil\s*shaver|underarm.*shav|warm\s*lather.*razor/i.test(stageOnlyBlob) && !/scissor|shears|blunt\s*cut|big[- ]chop|crown\s*layer|buzz\s*cut|hair\s*clippings/i.test(stageOnlyBlob))
        : (activeToolList.every(t => ['razor', 'shaver', 'duster'].includes(t)) && !/scissor|shears|clipper|trimmer/i.test(stageCheckBlob)));
      const salonSurfaceMode = isBladeShaveOnly ? 'lather_shave' : (salonHairMoisture === 'dry' ? 'dry_haircut' : '');
      const shaveScopeBlob = (outputType === 'collage')
        ? `${stageOnlyBlob} ${activeSalonFrames.join(' ')}`
        : stageOnlyBlob;
      const hasArmpitShave = !isFemaleModelBarber && /\b(?:armpit|underarm)\b[^.;]*\b(?:shav|razor|lather)\b|\b(?:armpit_shave)\b/i.test(shaveScopeBlob);
      const hasChestShave = !isFemaleModelBarber && /\b(?:chest|d[eé]colletage|collarbone)\b[^.;]*\b(?:shav|razor|lather)\b|\b(?:chest_hair_shave)\b/i.test(shaveScopeBlob);
      const hasBodyShave = !isFemaleModelBarber && /\b(?:body\s+hair\s+shave|body_hair_shave|shoulders?,?\s*(?:and\s+)?arms?[^.;]*shav|full\s+body\s+hair\s+shave)\b/i.test(shaveScopeBlob);
      const isBodyShaveActive = hasArmpitShave || hasChestShave || hasBodyShave;
      const shaveExposeParts = [];
      if (hasArmpitShave) shaveExposeParts.push('bare unobstructed underarms (sleeveless open-armhole clearance — zero sleeves or straps covering the underarm)');
      if (hasChestShave) shaveExposeParts.push('bare unobstructed upper chest & collarbones (open low neckline / pushed-back collar — zero high-neck fabric covering the chest)');
      if (hasBodyShave) shaveExposeParts.push('bare unobstructed shoulders and arms (sleeves/straps cleared off the shaved skin — zero covering fabric)');
      const shaveExposureDirective = isBodyShaveActive
        ? `SHAVING ZONE EXPOSURE (OVERRIDES REFERENCE CLOTHES): Keep ${shaveExposeParts.join('; ')}. Adjust, drop, or replace sleeves/high-necklines from the reference photo's clothing cleanly so the active shaving zone is 100% bare, lathered/damp, and directly accessible to the blade (never let long sleeves, high collars, jackets, or sarees cover the shaved skin).`
        : '';

      const moistureDescriptions = {
        dry: (isExplicitWetStage || isExplicitWetCut) ? 'light transitional moisture where active misting appears before finishing dry' : 'completely dry and styled with natural bounce, airy volume, smooth strand separation, and zero wetness',
        damp: isExplicitDryStage ? 'transitional damp-to-blowout hair smoothing cleanly under thermal brush tension' : 'damp hair with authentic spray-bottle water misting, fine glistening water droplets on hair fibers, realistic damp strand clumping held taut for haircutting',
        wet: isExplicitDryStage ? 'high-moisture freshly washed hair undergoing partial thermal shaping along the ends with glossy luster' : 'thoroughly drenched, saturated soaked wet hair dripping heavily with water sheen, hair ribbons clinging flush to scalp, temples, and nape with zero airy puffiness'
      };
      const salonLotionVal = val('salonLotion') || '';
      const isHerbalOil = /mustard oil|sarson tel|champi|coconut oil|chandan|herbal oil|scalp oil|bhringraj/i.test((values.salonLotion?.label || '') + ' ' + salonLotionVal);
      const moisturePrimaryBullet = (salonHairMoisture === 'wet' && !isExplicitDryStage)
        ? "• Mandatory Soaked Wet Hair Physics: The female model's hair is thoroughly water-soaked and dripping wet—heavy dark wet hair ribbons clinging flush against her scalp, temples, cheeks, and neck with glistening aquatic water sheen and zero dry fluffy flyaways."
        : isHerbalOil
          ? '• Herbal Oil Conditioning Luster: Rich organic herbal oil treatment infusing hair strands with a healthy warm luster, supple strand clumping, and authentic nourishing gloss without synthetic greasy film or bone-dry frizz.'
          : (salonHairMoisture === 'damp' && !isExplicitDryStage)
            ? '• Damp Hair Physics: Evenly spray-misted damp hair texture held smoothly in comb tension with fine translucent water droplets catching salon light.'
            : (salonHairMoisture === 'dry' && !isExplicitWetStage && !isExplicitWetCut)
              ? '• Dry Blown-Out Hair Physics: Completely bone-dry, freshly blown-out airy hair with natural bounce, lightweight separation, and zero water dampness or wet clumping.'
              : '';

      const refDirectives = root.AfterglowRefPicker?.getPromptDirectives({ studio: 'salon', isFemaleModelBarber, veilTier: salonVeilTier, hideEyes, obfuscMode: salonObfuscMode });
      const isAiFace = refDirectives?.isAiFace;
      const lines = [];

      if (isAiFace) {
        if (refDirectives?.frontLoadedSubject) lines.push(refDirectives.frontLoadedSubject);
        lines.push(`${refDirectives?.headerPrefix || 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER'} · AUTHENTIC SALON & BARBERSHOP SCENE`);
      } else if (isFemaleModelBarber) {
        lines.push(mode.startsWith('Edit') ? 'REFERENCE-IMAGE EDIT · FEMALE MODEL (BARBER) GROOMING MALE CLIENT' : 'REFERENCE-GUIDED PORTRAIT · FEMALE MODEL (BARBER) GROOMING MALE CLIENT');
      } else {
        lines.push(mode.startsWith('Edit') ? 'REFERENCE-IMAGE EDIT · AUTHENTIC SALON & BARBERSHOP SCENE' : 'REFERENCE-GUIDED PORTRAIT · AUTHENTIC SALON & BARBERSHOP SCENE');
      }

      const salonOv = (outputType === 'collage' && root.AfterglowCollages?.getOverlapOverrides)
        ? root.AfterglowCollages.getOverlapOverrides({ hair: salonCollageOverlapHair, outfit: salonCollageOverlapOutfit, glasses: salonCollageOverlapGlasses }, salonCollageHairKey, salonCollageOutfitKey, salonCollageGlassesKey)
        : {};
      const isSalonSinglePackMode = (outputType === 'collage' && salonCollageGridLayout === 'single');
      const isSalonMultiPanel = (outputType === 'collage' && !isSalonSinglePackMode) || outputType === 'free_series';
      const salonCamPreview = sanitizeHiddenFaceText(S(val('salonCamera')), hideEyes, salonVeilTier, salonObfuscMode);
      if (salonCamPreview && !hasSalonObfusc) {
        const cutLbl = salonOv.hairLabel || (isSalonRefHaircut ? 'from reference photo' : (values.salonHaircut?.label || haircutText));
        if (isSalonMultiPanel) {
          lines.push(`[MULTI-PANEL CAMERA BASELINE: Use ${salonCamPreview} as the overall visual/lens baseline, discarding the reference photo's original crop — each panel below independently sets its own camera angle, side, and framing while applying the selected haircut (${cutLbl}).]`);
        } else {
          lines.push(`[CAMERA & COMPOSITION OVERRIDE: Re-shoot this scene from a brand-new camera position: ${salonCamPreview}. Strictly IGNORE and DISCARD the reference photo's original camera angle and crop, while applying the selected haircut (${cutLbl}) and requested styling.]`);
        }
      }
      lines.push('');

      const salonVeilRuleObj = getVeilRule(salonVeilTier, salonHairArch);
      const salonVeilPrimaryBullet = salonVeilRuleObj?.primary || '';
      const buildSubjectBullet = (barberSuffix) => {
        if (isPoseHidden || salonObfuscMode === 'turned_away') return '• Maintain her natural skin tone, hair texture, and silhouette while respecting that her face is turned sideways looking away and not clearly visible.';
        if (hasSalonObfusc) return '• Maintain her natural skin tone, hair texture, and silhouette while applying the selected face privacy directive above.';
        if (isSalon95_100) return `• Maintain her natural skin tone and hair density while keeping 95–100% of her face veiled behind a sleek glossy hair sheet matched to her haircut length (ZERO visible eyes, ZERO eyebrows, ZERO nose, ZERO mouth)${barberSuffix ? ' as she concentrates on her craft' : ''}.`;
        if (isSalon80_85) return `• Maintain her natural skin tone and hair density while hiding 80–85% of her upper face—ZERO visible eyeballs, ZERO pupils, ZERO eyebrows, ZERO bare forehead—beneath a continuous fine-tooth-combed glossy front hair sheet matched to her haircut length${barberSuffix ? ' as she focuses on her craft' : ''}.`;
        if (isSalon65_70) return `• Maintain her natural skin tone and hair density while hiding ~65–70% of her face behind a sleek fine-tooth-combed satin sweep + 3/4 chin dip.`;
        if (salonVeilTier === '50' || salonVeilTier === '40_45') return `• Retain her recognizable identity on her exposed lower face and single uncovered eye, keeping the opposite eye 100% hidden behind a continuous diagonal hair wave matched to her haircut length.`;
        return barberSuffix ? '• Retain her recognizable facial identity, natural eye shape, and realistic skin texture with visible pores as she focuses on grooming her client.' : '• Retain her recognizable facial identity, natural eye shape, and realistic skin texture with visible pores.';
      };

      lines.push(isAiFace ? 'PRIMARY SUBJECT & AI-GENERATED FACE:' : 'PRIMARY SUBJECT (REFERENCE IMAGE):');
      const salonObfuscClause = buildObfuscClause(salonObfuscMode, salonHairArch, { hasPartner: isFemaleModelBarber || !/solo client/i.test(values.salonStylist?.label || '') });
      if (salonObfuscClause) lines.push('• ' + salonObfuscClause);
      if (isAiFace) {
        refDirectives.primaryBullets.forEach(b => lines.push(b));
        if (salonVeilPrimaryBullet) lines.push(salonVeilPrimaryBullet);
        if (moisturePrimaryBullet) lines.push(moisturePrimaryBullet);
      } else if (isFemaleModelBarber) {
        const maleClientAnchor = isStanding
          ? 'standing male client on the open salon floor (zero chair or stool)'
          : (isStool
            ? `male client perched on a ${stoolTypeVal.replace(/^(?:a|an|the)\s+/i, '')} (backless, zero headrest or armrests)`
            : 'male client seated in the hydraulic barber chair');
        lines.push(`• Strictly preserve the adult woman from the reference image as the skilled female barber / practitioner actively attending to her ${maleClientAnchor}.`);
        lines.push(salonOv.hairDesc
          ? `• Signature Haircut & Styling (Collage Overlap Override): Transform our female model's hair into ${salonOv.hairLabel} (${salonOv.hairDesc}).`
          : (isSalonRefHaircut ? '• Hairstyle & Silhouette (From Reference Photo): Strictly replicate and sculpt the exact hairstyle, haircut, length, and silhouette from the reference image.' : `• Signature Haircut & Styling: Transform our female model's hair into her chosen signature haircut—${haircutText} (${values.salonHaircut?.label || 'selected cut'}).`));
        lines.push(buildSubjectBullet(true));
        if (salonVeilPrimaryBullet) lines.push(salonVeilPrimaryBullet);
        if (moisturePrimaryBullet) lines.push(moisturePrimaryBullet);
      } else {
        const clientAnchor = isStanding
          ? '• Strictly preserve the adult woman from the reference image as the client standing upright on the open floor / rubber anti-fatigue barber mat (zero chair or stool).'
          : (isStool
            ? `• Strictly preserve the adult woman from the reference image as the client perched on a ${stoolTypeVal.replace(/^(?:a|an|the)\s+/i, '')} (backless, zero headrest or armrests).`
            : '• Strictly preserve the adult woman from the reference image as the client seated in the hydraulic barber chair.');
        lines.push(clientAnchor);
        lines.push(buildSubjectBullet(false));
        if (!isFaceHidden && !isSalon95_100 && root.AfterglowRefPicker?.getRetainFaceBullets) {
          root.AfterglowRefPicker.getRetainFaceBullets(refDirectives).forEach(b => lines.push(b));
        }
        if (salonVeilPrimaryBullet) lines.push(salonVeilPrimaryBullet);
        lines.push(salonOv.hairDesc
          ? `• Selected Haircut (Collage Overlap Override): Transform her hair into ${salonOv.hairLabel} (${salonOv.hairDesc}).`
          : (isSalonRefHaircut ? '• Hairstyle & Silhouette (From Reference Photo): Strictly replicate and sculpt the exact hairstyle, haircut, length, and silhouette from the reference image.' : `• Selected Haircut (Override Reference Hair): Transform her hair into ${haircutText} (${values.salonHaircut?.label || 'selected cut'}).`));
        if (moisturePrimaryBullet) lines.push(moisturePrimaryBullet);
      }
      if (!isAiFace && refDirectives?.hasAnyFeature && root.AfterglowRefPicker?.getSelectiveRefBullets) {
        const ex = [];
        if (outputType !== 'single') {
          if (salonCollageOverlapHair && salonCollageHairKey !== 'keep') ex.push('haircut');
          if (salonCollageOverlapOutfit && salonCollageOutfitKey !== 'keep') ex.push('wardrobe');
          if (salonCollageOverlapGlasses && salonCollageGlassesKey !== 'keep') ex.push('accessories');
        }
        if (isBodyShaveActive) ex.push('wardrobe');
        root.AfterglowRefPicker.getSelectiveRefBullets(refDirectives, ['hairTexture', 'hairColor', 'wardrobe', 'makeup', 'accessories', 'pose', 'background'], ex).forEach(b => lines.push(b));
        if (isBodyShaveActive) lines.push(`• ${shaveExposureDirective}`);
      }
      lines.push('');

      const rawStylistLabel = values.salonStylist?.label || 'Male barber';
      const stylistLabel = S(isAiFace ? neutralizeHeritageForAiFace(cleanUiLabel(rawStylistLabel)) : cleanUiLabel(rawStylistLabel)) || 'Male barber';
      const curSalonFlow = values.salonCollageFlow?.text || '';
      const isActive2pPreset = SALON_PRESET_GROUPS.some(g => (g.id === 'active_2p' || g.id === 'sexy_2p' || g.id === 'shaving_barber') && g.items.some(([v]) => v === curSalonFlow));
      const twoPersonRe = /^(flirt_|active_flirt_|stool_|barber_satisfied_finish|spray_misting|carbon_comb_parting|sectioning_clips|scissor_|thinning_shears_bulk|razor_|feathering_razor_ends|blowout_|diffuser_volume|talcum_|cape_|shampoo_basin|scalp_massage_rinse|handheld_mirror_reveal|foil_nape_shave|armpit_shave|chest_hair_shave|body_hair_shave|post_shave_balm|comb_through_dry|chair_hydraulic|paddle_cape_sweep|macro_hands_tools|over_shoulder_mirror|wide_shop_bustle|nape_triangle_carve|nape_hot_towel_press|barber_nape_)/;
      const hasTwoPersonFrame = (outputType === 'collage') && (isActive2pPreset || activeSalonFrames.some(f => twoPersonRe.test(f || '')));
      const isSoloClient = !isFemaleModelBarber && !hasTwoPersonFrame && rawStylistLabel.toLowerCase().includes('solo client');

      if (isFemaleModelBarber) {
        lines.push('SOLITARY FEMALE PRACTITIONER & ALL-MALE ENVIRONMENT:');
        lines.push('• Solitary Female Model (Barber): The adult female model is strictly the ONLY woman/girl in the entire image.');
        lines.push(`• ${isStanding ? 'Standing' : (isStool ? 'Stool-Seated' : 'Seated')} Male Client & All-Male Patrons: The male client ${isStanding ? 'standing upright beside her' : (isStool ? 'perched on the low backless stool' : 'in the chair')} and any background patrons or assistants are strictly male; zero secondary women in shop.`);
      } else if (isSoloClient) {
        lines.push('SOLO FEMALE CLIENT SCENE:');
        lines.push(`• Solitary Female Model: The female client ${isStanding ? 'standing at her styling station' : (isStool ? 'perched on the low backless stool' : 'seated in the styling chair')} is strictly alone with zero other women in the shop.`);
      } else if (salonStylistGender === 'unisex') {
        lines.push('UNISEX SALON ENVIRONMENT:');
        lines.push('• Primary Subject: The female client is the clear hero focus of the frame; stylists and background salon patrons may be mixed/unisex matching the selected venue.');
      } else {
        lines.push('SOLITARY FEMALE SUBJECT & ALL-MALE ENVIRONMENT:');
        lines.push('• Solitary Female Model: The female client is strictly the ONLY woman/girl in the entire image.');
        lines.push('• All-Male Staff & Patrons: All barbers, stylists, apprentices, and secondary customers are strictly male; zero other women.');
      }
      lines.push('');

      if (isPoseHidden) {
        lines.push('FACE CONCEALMENT & OCCLUSION:', '• The subject is turned sideways looking away from the camera with her face not visible to the lens.', '');
      }

      const freeSeriesToolLabel = cleanUiLabel(stageLabelVal || activeTool) || activeTool;
      const collageLayoutDesc = salonCollageGridLayout === '2x3'
        ? 'one single high-resolution 2×3 contact sheet with six distinct, non-identical candid 35mm documentary frames'
        : (salonCollageGridLayout === 'triptych'
          ? 'one single high-resolution 1×3 triptych with three distinct, non-identical candid 35mm documentary frames'
          : (salonCollageGridLayout === 'set'
            ? 'four separate high-resolution photorealistic editorial images capturing distinct candid 35mm documentary moments'
            : 'one single high-resolution 2×2 editorial collage with four distinct, non-identical candid 35mm documentary frames'));
      const outputText = {
        single: 'Create one finished photorealistic image.',
        free_series: `Generate one single composite image containing ${freeSeriesCount} distinct, non-identical candid 35mm documentary frames of the salon scene separated by thin clean dark divider borders. Keep the same subject(s), outfit, grounded authentic room architecture, and ${freeSeriesToolLabel} across all ${freeSeriesCount} frames while varying camera angle, crop distance, and stroke moment.`,
        collage: isSalonSinglePackMode ? 'Create one finished full-bleed photorealistic salon photograph (single hero frame, zero collage borders or split panels).' : `Generate ${collageLayoutDesc}${salonCollageGridLayout === 'set' ? '.' : ' separated by thin clean dark divider borders.'}`
      };
      lines.push('CREATIVE INTENT');
      const salonIntentLead = isAiFace
        ? (refDirectives?.activeFeatures?.length === 8
            ? 'Create a brand-new salon photograph featuring this newly generated adult woman while faithfully retaining the styling, wardrobe, and environment from the reference photo'
            : (refDirectives?.hasAnyFeature
                ? `Synthesize a brand-new adult female model with an independent face, transferring ONLY [${refDirectives.summaryText}] from the reference photo`
                : 'Create a brand-new candid salon photograph featuring this newly generated adult woman with autonomous studio styling'))
        : mode;
      if (isFemaleModelBarber) lines.push(`${salonIntentLead}. ${outputText[outputType] || outputText.single} Capture the female model as the skilled barber executing an authentic grooming service on a male client.`);
      else lines.push(`${salonIntentLead}. ${outputText[outputType] || outputText.single} Capture an authentic salon and barbershop scene with realistic haircut progress and atmospheric shop details.`);
      lines.push('');

      lines.push('VENUE & ATMOSPHERE');
      const isSalonRefBg = root.AfterglowRefPicker?.isFeatureInherited('background');
      const rawVenueText = isSalonRefBg ? root.AfterglowRefPicker.getInheritedFieldText('background') : sanitizeStation(sanitizeGrooming(S(val('salonVenue'))));
      const venueText = isAiFace ? neutralizeHeritageForAiFace(rawVenueText) : rawVenueText;
      const designText = (val('salonDesign') && !val('salonDesign').startsWith('balanced with')) ? sanitizeStation(S(val('salonDesign'))) : '';
      const staffText = isSoloClient ? `Solo client ${isStanding ? 'standing alone' : (isStool ? 'perched alone' : 'seated alone')} at her styling station` : sanitizeStation(sanitizeGrooming(S(val('salonBarberStaff'))));
      const bustleText = sanitizeStation(sanitizeGrooming(S(val('salonBustle'))));
      const bustleLabel = values.salonBustle?.label || '';
      const timeText = sanitizeStation(S(val('salonTime')));
      const rawProps = val('salonStationProps') ? sanitizeStation(S(val('salonStationProps'))) : '';
      if (isSalonRefBg) lines.push(`Venue & Atmosphere: ${venueText}`);
      else {
        let vl = `${venueText}.`;
        if (designText) vl += ` Shop interior design: ${designText}.`;
        vl += ` Barber staffing: ${staffText}. Crowd density: ${bustleText}. Time & ambient light: ${timeText}.`;
        if (rawProps) vl += ` Station props: ${rawProps}.`;
        lines.push(vl);
      }
      lines.push('');

      let rawCam = checkState.noMirror ? (SALON_CAMERA_MIRROR_FREE[val('salonCamera')] || sanitizeMirrorProse(val('salonCamera'))) : val('salonCamera');
      rawCam = sanitizeStation(rawCam);
      let cameraText = isSalonPony ? rawCam : rawCam.replace(/ponytail profile/gi, 'haircut silhouette');
      if (isFemaleModelBarber) cameraText = cameraText.replace(/\bthe male barber\b/gi, 'the female model (barber)').replace(/\bmale barber\b/gi, 'female model (barber)');
      else if (isSoloClient) cameraText = sanitizeSoloClientCamera(cameraText);
      cameraText = sanitizeHiddenFaceText(cameraText, hideEyes, salonVeilTier, salonObfuscMode);

      const stylistText = isAiFace ? neutralizeHeritageForAiFace(S(val('salonStylist'))) : S(val('salonStylist'));
      const lightingText = S(val('salonLighting'));
      const qualityText = S(val('salonQuality'));
      const rawExpr = (!isFemaleModelBarber && root.AfterglowRefPicker?.resolveEffectiveExpression) ? root.AfterglowRefPicker.resolveEffectiveExpression(S(val('salonExpression'))) : S(val('salonExpression'));
      const cleanSalonExpr = sanitizeHiddenFaceText(isAiFace ? sanitizeForAiFace(rawExpr) : rawExpr, hideEyes, salonVeilTier, salonObfuscMode);

      const toMalePronouns = (txt) => String(txt || '')
        .replace(/\bfeminine confidence\b/gi, 'composed masculine confidence')
        .replace(/\bherself\b/gi, 'himself')
        .replace(/\bhers\b/gi, 'his')
        .replace(/\b(with|to|for|at|behind|beside|facing|near|around|over|into|from|on|by|toward|towards|past|against|above|beneath|under|alongside)\s+her(?=$|[,.;:!?)\]]|\s+(?:and|or|but|while|as|when|if|so|to|for|with|from|into|onto|until|before|after|because|without|in|on|at|by|who|that|which|quietly|calmly|softly|gently|closely|directly|slowly|lightly|firmly|steadily)\b)/gi, '$1 him')
        .replace(/\bher\b/gi, 'his')
        .replace(/\bshe\b/gi, 'he');
      const maleClientExpr = toMalePronouns(cleanSalonExpr);
      if (isFemaleModelBarber && isStanding) {
        lines.push('STANDING GROOMING SESSION & BARBER ARTISAN ACTION');
        lines.push('Standing setup: Both the adult female model (barber) and her male client stand upright on the open salon floor / rubber anti-fatigue barber mat with natural relative height and clear stance separation (zero chair or stool in frame).');
        lines.push(`Active grooming moment: ${isAiFace ? sanitizeForAiFace(stageText) : stageText}.`);
        const stPose = root.AfterglowRefPicker?.isFeatureInherited('pose') ? root.AfterglowRefPicker.getInheritedFieldText('pose') : (standingPoseVal || 'the adult female model (barber) stands face-to-face at natural eye level with the standing male client');
        lines.push(`Standing barber & client stance: ${stPose}.`);
        lines.push(`Male client reaction & composure: The standing male client responds calmly (${maleClientExpr}).`, '');
      } else if (isFemaleModelBarber && isStool) {
        lines.push('BARBER + STOOL GROOMING & CLOSE PROXIMITY');
        lines.push(`Stool setup: The male client is perched upright on a ${stoolTypeVal.replace(/^(?:a|an|the)\s+/i, '')}, backless with zero headrest or armrests.`);
        lines.push(`Model (barber) proximity to male client's stool: ${barberStoolProxVal}.`);
        lines.push(`Active grooming moment: ${isAiFace ? sanitizeForAiFace(stageText) : stageText}.`);
        lines.push(`Male client posture & reaction: ${toMalePronouns(stoolPostVal).replace(/\bclient\b/gi, 'male client')}.${maleClientExpr ? ' Male client reaction: ' + maleClientExpr + '.' : ''}`, '');
      } else if (isFemaleModelBarber) {
        lines.push('GROOMING SERVICE & BARBER ARTISAN ACTION');
        lines.push(`Active grooming moment: ${isAiFace ? sanitizeForAiFace(stageText) : stageText}.`);
        const bPose = root.AfterglowRefPicker?.isFeatureInherited('pose') ? root.AfterglowRefPicker.getInheritedFieldText('pose') : sanitizeHiddenFaceText(val('salonBarberPose') || 'adult female model standing beside hydraulic chair', hideEyes, salonVeilTier, salonObfuscMode);
        lines.push(`Female model artisan posture: ${bPose}.`);
        lines.push(`Male client reaction & composure: The seated male client responds calmly (${maleClientExpr}).`, '');
      } else if (isStanding) {
        lines.push('STANDING CLIENT SESSION & BARBER ACTION');
        lines.push(isSoloClient ? 'Standing setup: The female client stands upright alone on the open salon floor / rubber anti-fatigue barber mat (zero chair or stool in frame).' : 'Standing setup: The female client stands upright on the open salon floor / rubber anti-fatigue barber mat while the male barber stands beside or behind her working at eye level (zero chair or stool in frame).');
        lines.push(isSoloClient ? 'Active hair work: the female client stands calmly as a solo subject.' : `Active hair work: ${stageText}.`);
        const stPose = root.AfterglowRefPicker?.isFeatureInherited('pose') ? root.AfterglowRefPicker.getInheritedFieldText('pose') : (standingPoseVal || 'standing upright on the rubber anti-fatigue barber mat facing the mirror');
        lines.push(`Standing client pose & posture: ${stPose}.`);
        if (cleanSalonExpr && !(isFaceHidden || salonVeilTier === '95_100' || salonVeilTier === '80_85')) lines.push(`Client expression & reaction: ${cleanSalonExpr}.`);
        lines.push('');
        lines.push(isSoloClient ? 'SOLO CLIENT PRESENCE' : 'BARBER / STYLIST PRESENCE');
        lines.push(isSoloClient ? 'Stylist presence: Zero barbers or stylists present in frame.' : `Stylist presence: ${sanitizeStation(stylistText)}.`, '');
      } else if (isStool) {
        lines.push(isSoloClient ? 'SOLO CLIENT STOOL SEATING' : 'CLIENT SEATING & INTIMATE BARBER PROXIMITY');
        lines.push(`Seating setup: The female client is perched on a ${stoolTypeVal.replace(/^(?:a|an|the)\s+/i, '')}, backless with zero headrest or armrests.`);
        if (!isSoloClient) lines.push(`Barber proximity & body contact: The male barber stands directly behind her, ${stoolProxVal}.`);
        lines.push(isSoloClient ? 'Active hair work: the female client sits calmly as a solo subject.' : `Active hair work: ${stageText}.`);
        lines.push(outputType === 'collage'
          ? `Baseline client posture & expression (individual panels adjust head angle & gaze naturally): ${stoolPostVal}.${(cleanSalonExpr && !(isFaceHidden || salonVeilTier === '95_100' || salonVeilTier === '80_85')) ? ' Client facial reaction: ' + cleanSalonExpr + '.' : ''}`
          : `Client posture & expression: ${stoolPostVal}.${(cleanSalonExpr && !(isFaceHidden || salonVeilTier === '95_100' || salonVeilTier === '80_85')) ? ' Client facial reaction: ' + cleanSalonExpr + '.' : ''}`, '');
      } else {
        lines.push('HAIRCUT STAGE & ACTIVE ACTION');
        lines.push(isSoloClient ? 'Haircut progress: the female client sits calmly as a solo subject.' : `Haircut progress: ${stageText}.`);
        const rawCPose = root.AfterglowRefPicker?.isFeatureInherited('pose') ? root.AfterglowRefPicker.getInheritedFieldText('pose') : sanitizeHiddenFaceText(S(val('salonChairPose')), hideEyes, salonVeilTier, salonObfuscMode);
        const cPose = (outputType === 'collage' && salonCollageNoCape && root.AfterglowCollages?.stripCapeProse) ? root.AfterglowCollages.stripCapeProse(rawCPose) : rawCPose;
        if (cPose) lines.push(outputType === 'collage'
          ? `Baseline client chair posture (individual panels adjust head angle & gaze naturally): ${cPose}.`
          : `Client chair pose & body posture: ${cPose}.`);
        if (cleanSalonExpr && !(isFaceHidden || salonVeilTier === '95_100' || salonVeilTier === '80_85')) lines.push(`Client expression & reaction: ${cleanSalonExpr}.`);
        lines.push('');
        lines.push(isSoloClient ? 'SOLO CLIENT PRESENCE' : 'BARBER / STYLIST PRESENCE');
        lines.push(isSoloClient ? 'Stylist presence: Zero barbers or stylists present in frame.' : `Stylist presence: ${stylistText}.`, '');
      }

      const clipperGuardVal = val('salonClipperGuard');
      const isAutoGuard = /\b(smart\s*auto|auto\s*\(adapts)\b/i.test(clipperGuardVal) || !clipperGuardVal;
      const clipperGuardNote = isAutoGuard ? '' : ` (clipper guard & taper: ${clipperGuardVal})`;
      const wetNote = (salonHairMoisture === 'wet' && !isExplicitDryStage) ? ' (rendered thoroughly water-soaked and clumped)' : '';
      const effCutText = salonOv.hairDesc ? `${salonOv.hairLabel} (${salonOv.hairDesc})` : (isSalonRefHaircut ? 'reference haircut' : `${haircutText}${clipperGuardNote}${wetNote}`);
      const effTexText = root.AfterglowRefPicker?.isFeatureInherited('hairTexture') ? root.AfterglowRefPicker.getInheritedFieldText('hairTexture') : hairTextureText;

      if (isFemaleModelBarber) {
        lines.push('MODEL BARBER PERSONAL STYLING');
        lines.push(`Female model's personal hair: Her hair is freshly cut and styled into ${effCutText}. Hair texture: ${effTexText}. Moisture state: ${moistureDescriptions[salonHairMoisture]}.`);
      } else {
        lines.push('HAIRSTYLE BEING CUT');
        lines.push(`Haircut: ${effCutText}. Hair texture: ${effTexText}. Moisture state: ${moistureDescriptions[salonHairMoisture]}.`);
      }
      if (salonFaceCovVal && salonVeilTier !== 'auto') {
        const activeCutLbl = salonOv.hairLabel || (isSalonRefHaircut ? 'the reference haircut silhouette' : (values.salonHaircut?.label || 'selected cut'));
        lines.push(`Face-behind-hair veil: ${salonFaceCovVal}.`);
        lines.push('', 'HAIR VEIL DIRECTIVE (MANDATORY — STRICT FACIAL COVERAGE ENFORCEMENT):', `• Selected Tier: ${salonFaceCovLabel}`, `• Drape & Coverage: ${salonFaceCovVal}`, `• Strict Enforcement: ${salonVeilRuleObj?.strict || ''}`, `• Silhouette Integrity: Keep ${activeCutLbl} authentic.`);
      }
      lines.push('');

      if (salonLotionVal && !/\bnone\b|no lotions|dry cut focus/i.test((values.salonLotion?.label || '') + ' ' + salonLotionVal)) {
        lines.push('BARBER LOTIONS, TONICS & SKIN TREATMENT', `• Barber treatment: ${isAiFace ? neutralizeHeritageForAiFace(salonLotionVal) : salonLotionVal}.`, '');
      }

      if (isBodyShaveActive && !(refDirectives?.hasAnyFeature && !isAiFace)) {
        lines.push(shaveExposureDirective, '');
      }
      const isCollageNoCape = (outputType === 'collage' && salonCollageNoCape);
      const isSalonRefWardrobe = !isBodyShaveActive && !!root.AfterglowRefPicker?.isFeatureInherited?.('wardrobe');
      const selectedClothesDesc = salonOv.outfitDesc
        ? salonOv.outfitDesc
        : (isSalonRefWardrobe
          ? (root.AfterglowRefPicker.getInheritedFieldText?.('wardrobe') || 'the exact outfit and clothing from the reference photo')
          : (wardrobeMode === 'separates'
            ? `${val('topPiece') || 'cropped ribbed top'} paired with ${val('bottomPiece') || 'high-waisted denim shorts'} (Midriff: ${val('midriffStyling')}. Fit: ${val('outfitFit')})`
            : `${val('outfit')} (Fit: ${val('outfitFit')})`));
      const rawCapeVal = val('salonCape') || '';
      const isNoCapeOrStandingSpecial = isCollageNoCape || /no barber cape|no-cape|shoulder towel|unsnapped open-collar|barber smock|half-length standing stylist apron/i.test(rawCapeVal + ' ' + (values.salonCape?.label || ''));
      let capeText = isCollageNoCape
        ? 'her selected clothes directly (NO cutting cape, NO paper neck strip) with freshly cut hair clippings accumulating across shoulders, chest, and lap'
        : sanitizeStation(sanitizeCapeText(S(rawCapeVal), isFemaleModelBarber, salonStation));
      const isNonClippingStage = isBladeShaveOnly || ['wash', 'prep', 'champi', 'steam', 'coloring'].includes(values.salonStage?.cat || '');
      if (isNonClippingStage && !isCollageNoCape) {
        capeText = capeText.replace(/,?\s*(?:contrasting sharply with|sprinkled with|dusted with|covered with)[^.;,]*clippings[^.;,]*/gi, '').trim();
      }
      if (isStanding && !isNoCapeOrStandingSpecial && !/while standing|hanging straight down/i.test(capeText)) {
        capeText = `${capeText.replace(/\.?\s*$/, '')}, draped cleanly hanging straight down past the waist/knees while standing`;
      }
      if (isCollageNoCape && root.AfterglowCollages?.getCapeToggleClause) {
        lines.push('CUTTING CAPE OFF — HAIR ON SELECTED CLOTHES');
        lines.push(root.AfterglowCollages.getCapeToggleClause(true, selectedClothesDesc, isStanding), '');
      } else {
        lines.push('CUTTING CAPE & SALON DETAILS');
        lines.push(isFemaleModelBarber
          ? `Draped cape on male client: ${capeText}.`
          : `Draped cape: ${capeText}.`, '');
      }

      lines.push(checkState.noMirror ? 'CAMERA PERSPECTIVE & LIGHTING' : 'CAMERA, MIRROR PERSPECTIVE & LIGHTING');
      lines.push(hasSalonObfusc
        ? `Camera framing: deferred to active Face Privacy & Concealment directive above. Lighting: ${lightingText}. Quality: ${qualityText}. Aspect ratio: ${val('aspect')}.`
        : (isSalonMultiPanel
          ? `Baseline camera & lighting (each panel below varies camera side & head angle naturally): ${cameraText}. Lighting: ${lightingText}. Quality: ${qualityText}. Aspect ratio: ${val('aspect')}.`
          : `MANDATORY CAMERA OVERRIDE (re-shoot from this exact new camera position): Camera angle: ${cameraText}. Lighting: ${lightingText}. Quality: ${qualityText}. Aspect ratio: ${val('aspect')}.`), '');

      lines.push(isFemaleModelBarber ? 'MODEL BARBER WARDROBE & STYLING' : (isCollageNoCape ? 'CLIENT WARDROBE & STYLING (NO CAPE — EXPOSED)' : 'CLIENT UNDER-CAPE WARDROBE & STYLING'));
      const isCapeRevealing = isCollageNoCape || values.salonCape?.cat === 'reveal' || isNoCapeOrStandingSpecial || /translucent frosted|sheer|loosely draped|partially unsnapped|parted|no barber cape/i.test(val('salonCape'));
      if (salonOv.outfitDesc) lines.push(`${isFemaleModelBarber ? 'Model barber attire' : 'Client wardrobe'}: Wearing ${salonOv.outfitDesc}.`);
      else if (!isFemaleModelBarber && !isCapeRevealing) lines.push('Client under-cape coverage: Completely covered from the sealed neck strip past the knees by the closed cutting cape.');
      else if (isSalonRefWardrobe) lines.push(`${isFemaleModelBarber ? 'Model barber attire' : (isCollageNoCape ? 'Client wardrobe (uncovered)' : 'Client under-cape wardrobe')}: Wearing ${root.AfterglowRefPicker.getInheritedFieldText?.('wardrobe') || 'the exact outfit and clothing from the reference photo'}.`);
      else if (wardrobeMode === 'separates') lines.push(`${isFemaleModelBarber ? 'Model barber attire' : (isCollageNoCape ? 'Client wardrobe (uncovered)' : 'Client under-cape wardrobe')}: ${val('topPiece') || 'cropped ribbed top'} paired with ${val('bottomPiece') || 'high-waisted denim shorts'}. Midriff: ${val('midriffStyling')}. Fit: ${val('outfitFit')}.`);
      else lines.push(`${isFemaleModelBarber ? 'Model barber attire' : (isCollageNoCape ? 'Client wardrobe (uncovered)' : 'Client under-cape wardrobe')}: ${val('outfit')}. Fit: ${val('outfitFit')}.`);
      if (val('makeup') || val('accessories')) lines.push(`Styling & details: Makeup: ${val('makeup')}. Accessories: ${salonOv.glassesDesc || val('accessories')}.`);
      lines.push('');

      if (isSalonSinglePackMode) {
        const spObj = root.AfterglowSinglePacks?.salon?.packs?.[salonSinglePack];
        if (spObj) {
          lines.push('SINGLE-IMAGE HERO SALON SCENE');
          const activeHairLbl = salonOv.hairLabel || (isSalonRefHaircut ? 'reference haircut' : (values.salonHaircut?.label || 'selected haircut'));
          const activeHairDesc = salonOv.hairDesc || (isSalonRefHaircut ? '' : haircutText);
          let dirText = spObj.desc || '';
          if (isFemaleModelBarber) dirText = sanitizeGrooming(dirText);
          if (isSoloClient) dirText = sanitizeSoloClientCamera(dirText);
          if (checkState.noMirror) dirText = sanitizeMirrorProse(dirText);
          if (isCollageNoCape && root.AfterglowCollages?.stripCapeProse) dirText = root.AfterglowCollages.stripCapeProse(dirText);
          dirText = isStanding ? sanitizeStanding(dirText) : (isStool ? sanitizeStool(dirText) : dirText);
          const cutMech = root.AfterglowCollages?.getCuttingMechanicsDetail?.(`${spObj.label} ${dirText}`, { noCape: isCollageNoCape, moisture: salonHairMoisture, isSolo: isSoloClient, panelIdx: 0, panelTotal: 1, haircutLabel: activeHairLbl, haircutDesc: activeHairDesc, packLabel: spObj.label, standing: isStanding }) || '';
          lines.push(`Selected Hero Scene: ${spObj.label}`);
          lines.push([dirText, cutMech].filter(Boolean).join(' '));
          if (salonSingleNote.trim()) lines.push(`Custom Single-Frame Refinement: ${salonSingleNote.trim()}`);
          if (root.AfterglowCollages?.getOverlapLookClause) {
            const ov = root.AfterglowCollages.getOverlapLookClause({ hair: salonCollageOverlapHair, outfit: salonCollageOverlapOutfit, glasses: salonCollageOverlapGlasses }, salonCollageHairKey, salonCollageOutfitKey, salonCollageGlassesKey);
            if (ov) lines.push(ov);
          }
          if (!isSoloClient && root.AfterglowCollages?.getCuttingRealismRule) lines.push(root.AfterglowCollages.getCuttingRealismRule(isCollageNoCape, activeHairLbl, activeHairDesc, isStanding));
          if (root.AfterglowCollages?.getBustFramingClause) lines.push(root.AfterglowCollages.getBustFramingClause(salonCollageHideBust));
          if (root.AfterglowCollages?.getPostureClause) lines.push(root.AfterglowCollages.getPostureClause(isStanding));
          lines.push('');
        }
      } else if (outputType === 'collage') {
        const sLayoutTitle = salonCollageGridLayout === '2x3' ? '6-FRAME 2×3 SALON CONTACT SHEET' : (salonCollageGridLayout === 'triptych' ? '3-PANEL SALON TRIPTYCH' : (salonCollageGridLayout === 'set' ? '4-IMAGE SALON EDITORIAL SET' : '2×2 EDITORIAL COLLAGE COMPOSITION & PANEL BLUEPRINT'));
        lines.push(sLayoutTitle);
        const fIds = [values.salonCollageFrame1?.text || 'consultation_chair', values.salonCollageFrame2?.text || 'scissor_blunt_perimeter', values.salonCollageFrame3?.text || 'side_profile_check', values.salonCollageFrame4?.text || 'front_mirror_admire', values.salonCollageFrame5?.text || 'side_profile_check', values.salonCollageFrame6?.text || 'front_mirror_admire'];
        const fLbls = [values.salonCollageFrame1?.label, values.salonCollageFrame2?.label, values.salonCollageFrame3?.label, values.salonCollageFrame4?.label, values.salonCollageFrame5?.label, values.salonCollageFrame6?.label];
        const cCtx = {
        venueText: detailLevel === 'full' ? venueText : 'same salon interior',
        designText: detailLevel === 'full' ? designText : '',
        staffText, bustleText, bustleLabel, stylistText, stylistLabel,
        haircutText: detailLevel === 'full' ? haircutText : (values.salonHaircut?.label || 'selected cut'),
        moistureText: detailLevel === 'full' ? moistureDescriptions[salonHairMoisture] : salonHairMoisture,
        hairMoisture: salonHairMoisture,
        capeText: isCollageNoCape ? 'her selected clothes directly (no cape, cut hair accumulating on shoulders & chest)' : (detailLevel === 'full' ? capeText : 'matching cape'),
        cameraText,
        lightingText: detailLevel === 'full' ? lightingText : 'matching lighting',
        stationProps: rawProps, noMirror: !!checkState.noMirror, isSoloClient, veilTier: salonVeilTier, veilLabel: salonFaceCovLabel
      };
        const cleanDir = (fid) => {
          let r = getCollageSceneDirective(fid, cCtx);
          if (isFemaleModelBarber) r = sanitizeGrooming(r);
          if (isSoloClient) r = sanitizeSoloClientCamera(r);
          if (checkState.noMirror) r = sanitizeMirrorProse(r);
          if (isCollageNoCape && root.AfterglowCollages?.stripCapeProse) r = root.AfterglowCollages.stripCapeProse(r);
          return isStanding ? sanitizeStanding(r) : (isStool ? sanitizeStool(r) : r);
        };
        const panelCnt = salonCollageGridLayout === 'triptych' ? 3 : (salonCollageGridLayout === '2x3' ? 6 : 4);
        const suppressPanelActing = isFaceHidden || isSalon80_85 || isSalon95_100;
        const activeHairLbl = salonOv.hairLabel || (isSalonRefHaircut ? 'reference haircut' : (values.salonHaircut?.label || 'selected haircut'));
        const activeHairDesc = salonOv.hairDesc || (isSalonRefHaircut ? '' : haircutText);
        const activePackLbl = values.salonCollageFlow?.label || '';
        const appendSalonDetails = (rawText, idx, flblStr, sceneKey) => {
          const sceneItem = sceneKey ? salonCollageScenes.find(s => s.text === sceneKey) : null;
          const cutInput = sceneItem ? `${flblStr || ''} ${sceneItem.label || ''} ${sceneItem.desc || ''}` : `${flblStr || ''} ${rawText}`;
          const cutMech = root.AfterglowCollages?.getCuttingMechanicsDetail?.(cutInput, { noCape: isCollageNoCape, moisture: salonHairMoisture, isSolo: isSoloClient, panelIdx: idx, panelTotal: panelCnt, haircutLabel: activeHairLbl, haircutDesc: activeHairDesc, packLabel: activePackLbl, standing: isStanding }) || '';
          const pAct = root.AfterglowCollages?.getHairPanelDirection?.(idx, panelCnt, { isConcealed: suppressPanelActing, veilTier: salonVeilTier, noMirror: !!checkState.noMirror, sceneText: rawText }) || '';
          return [rawText, cutMech, pAct].filter(Boolean).join(' ');
        };
        if (salonForgedPanels && salonForgedPanels.length) {
          salonForgedPanels.slice(0, panelCnt).forEach((p, idx) => {
            lines.push(appendSalonDetails(p, idx, '', null), '');
          });
        } else {
          for (let i = 0; i < panelCnt; i++) {
            const fid = fIds[i] || (i === 4 ? 'side_profile_check' : 'front_mirror_admire');
            const flbl = S(cleanUiLabel(fLbls[i] || (i === 4 ? 'Side Profile Check' : 'Mirror Reveal'))).toUpperCase();
            const dirText = cleanDir(fid);
            lines.push(`• FRAME ${i + 1} — ${flbl}:\n${appendSalonDetails(dirText, i, flbl, fid)}`, '');
          }
        }
        if (root.AfterglowCollages?.getOverlapLookClause) {
          const ov = root.AfterglowCollages.getOverlapLookClause({ hair: salonCollageOverlapHair, outfit: salonCollageOverlapOutfit, glasses: salonCollageOverlapGlasses }, salonCollageHairKey, salonCollageOutfitKey, salonCollageGlassesKey);
          if (ov) lines.push(ov);
        }
        if (root.AfterglowCollages?.getContinuityLockClause) lines.push(root.AfterglowCollages.getContinuityLockClause(salonCollageLockHair, salonCollageLockOutfit));
        if (!isSoloClient && root.AfterglowCollages?.getCuttingRealismRule) lines.push(root.AfterglowCollages.getCuttingRealismRule(isCollageNoCape, activeHairLbl, activeHairDesc, isStanding));
        const actingRule = root.AfterglowCollages?.getCollageActingRule?.(suppressPanelActing);
        if (actingRule) lines.push(actingRule);
        if (root.AfterglowCollages?.getBustFramingClause) lines.push(root.AfterglowCollages.getBustFramingClause(salonCollageHideBust));
        if (root.AfterglowCollages?.getPostureClause) lines.push(root.AfterglowCollages.getPostureClause(isStanding));
        lines.push('');
      }

      const practitionerPronoun = isFemaleModelBarber ? 'her' : 'his';
      const practitionerLabelDesc = isFemaleModelBarber ? 'adult female model (barber)' : (/^male barber$/i.test(stylistLabel.trim()) ? 'male barber' : `male barber — ${stylistLabel.replace(/\s*\([^)]*\)/g, '').trim()}`);
      const salonFrameCnt = (outputType === 'free_series') ? freeSeriesCount : (outputType === 'collage' ? (salonCollageGridLayout === '2x3' ? 6 : (salonCollageGridLayout === 'triptych' ? 3 : 4)) : 4);

      const isMultiFrame = ((outputType === 'collage' && !isSalonSinglePackMode) || outputType === 'free_series');
      if (isMultiFrame && root.AfterglowRealism?.getMultiFrameRealismBullet) {
        lines.push('MULTI-FRAME OPTICAL & PER-PANEL DISCIPLINE');
        lines.push(root.AfterglowRealism.getMultiFrameRealismBullet({ frameCount: salonFrameCnt, isSalon: true, sameToolLock: outputType === 'free_series', toolLabel: freeSeriesToolLabel, surfaceMode: salonSurfaceMode }), '');
      }

      lines.push('HAIRCUT TOOL & ACTION ERGONOMICS');
      if (isSoloClient) {
        lines.push(isCollageNoCape
          ? `Solo client composition: the female client sits calmly alone wearing ${selectedClothesDesc} (no cape, with cut hair clippings resting on the fabric) with zero barbers touching her hair.`
          : `Solo client composition: the female client sits calmly alone draped in ${capeText} with zero barbers touching her hair.`);
      } else {
        lines.push(`${isFemaleModelBarber ? 'Active Practitioner Posture' : 'Practitioner Bimanual Mechanics'} (${practitionerLabelDesc}): Natural connected wrist and forearm posture performing the selected salon work on ${effCutText}.`);
        if (isOverComb) lines.push(`Mandatory 3-Layer Over-Comb Visibility: Frame cleanly where BOTH hands, ONE bright ivory-white flat-top comb (${practitionerPronoun} left hand), and ONE separate ${overCombToolName} (${practitionerPronoun} right hand) are 100% unobstructed—never fused.`);
        activeToolList.filter(t => !(salonVeilTier === '95_100' && t === 'lip_brush')).map(t => root.AfterglowRealism?.getBimanualToolSpec ? root.AfterglowRealism.getBimanualToolSpec(t, { pronoun: practitionerPronoun }) : '').filter(Boolean).forEach(sp => lines.push(`• ${sp}`));
      }
      if (!isSoloClient && isBladeShaveOnly) lines.push('Lather & Blade Cleanliness: Warm white shaving cream stays localized on the shaved area—zero scattered long haircut clippings across the cape.');
      lines.push('');

      const checks = [];
      if (isAiFace) checks.push('• AI-Generated Facial Synthesis: Synthesize a fresh, photorealistic face autonomously with natural skin texture and visible pores.');
      else if (checkState.identity) checks.push(salonVeilTier === '95_100'
        ? '• Identity & Silhouette Preservation: Maintain her recognizable build, natural skin tone, and hair fiber while keeping 95–100% of her face veiled behind her hair.'
        : '• Facial Identity Preservation: Faithfully preserve the recognizable facial structure, natural eye shape, jawline, and adult features of the reference woman.');
      if (hasSalonObfusc) {
        const cleanSalonObfLbl = (values.salonFaceObfuscMode?.label || salonObfuscMode).replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim();
        checks.push('• Face Privacy & Concealment: Apply strict face privacy (' + cleanSalonObfLbl + ').');
      }
      if (checkState.skin) checks.push('• Authentic Skin Texture: Visible micro-pores, natural skin luster, authentic facial asymmetry.');
      if (checkState.body) checks.push(isFemaleModelBarber ? `• Female Barber Haircut Execution: Render the female model with her selected haircut (${effCutText}).` : (isStanding ? '• Natural Standing Posture: Upright grounded stance and believable body proportions.' : '• Natural Seated Posture: Realistic posture and believable body proportions.'));
      if (checkState.skinTone && detailLevel === 'full') checks.push(isAiFace ? '• Believable Skin Tone: Natural skin undertones with authentic warmth and realistic texture under venue lighting (rendered on this newly synthesized model).' : '• Consistent Skin Tone: Authentic skin undertones under venue ambient lighting.');
      if (checkState.hairStrands && detailLevel !== 'compact') checks.push(salonHairMoisture === 'wet' && !isExplicitDryStage ? '• Soaked Hair Strand Physics: Heavy saturated wet strand separation and water-clumped ribbons.' : '• Fine Hair Strand Physics: Distinct individual hair strands emerging organically from the scalp parting.');
      if (checkState.hairTexturePreserve || preserveHairTexture) checks.push("• Hair Texture Integrity: Maintain the subject's authentic natural hair fiber, density, and organic behavior.");
      if (checkState.fabric && detailLevel === 'full') checks.push(isCollageNoCape
        ? '• Realistic Fabric Behavior: Authentic natural drape and texture of the selected clothes with freshly cut hair clinging naturally (zero cutting cape or neck strip).'
        : '• Realistic Cape & Fabric Behavior: Authentic draping folds of the cutting cape and crisp crêpe paper neck strip.');
      if (checkState.hands) checks.push(isSoloClient ? '• Solo Client Anatomy: Relaxed hand posture with zero third-party hands.' : `• ${isFemaleModelBarber ? 'Female' : 'Professional'} Barber Tool Ergonomics & Anatomy: Hands connect cleanly to visible wrists and forearms.`);
      if (checkState.lightingReal && detailLevel === 'full') checks.push('• Believable Salon Lighting Physics: Coherent illumination and soft shadow falloff.');
      if (checkState.waterReal && salonHairMoisture !== 'dry') checks.push('• Aquatic & Wet Physics: Authentic water droplets, saturated wet hair clumping, and damp cape weight.');
      if (checkState.retouch && detailLevel === 'full') checks.push('• Unretouched Skin Fidelity: Zero beauty filters, airbrushing, or plastic waxy smoothing.');
      if (checkState.accessoryKeep && detailLevel === 'full') checks.push('• Accessory Continuity: Preserve visible signature accessories, nose rings, glasses, or jewelry cleanly.');
      if (checkState.backgroundReal && detailLevel === 'full') checks.push('• Authentic Lived-in Salon Atmosphere: Barbicide jars and authentic background depth.');
      if (checkState.noMirror) checks.push('• Direct Styling Perspective: Zero secondary glass surfaces.');
      if (checkState.candid && detailLevel === 'full') checks.push('• Candid Documentary Realism: Natural unforced expression and authentic posture.');

      lines.push('REALISM, IDENTITY & PHYSICAL SAFEGUARDS');
      lines.push(detailLevel === 'compact' ? '• Maintain natural salon realism, consistent identity, and believable physical haircut behavior.' : checks.join('\n'), '');
      if (customDirection.trim()) lines.push('ADDITIONAL CREATIVE DIRECTION', customDirection.trim(), '');
      if (isAiFace && refDirectives?.closingMandate) lines.push(refDirectives.closingMandate, '');

      const primaryExclusion = isFemaleModelBarber
        ? 'male barber cutting female hair, female client wearing cape, female model seated as client, secondary woman in shop'
        : (salonStylistGender === 'unisex'
            ? 'duplicate client face, extra merged limbs'
            : 'female barber, woman hairdresser, female stylist, female assistant, secondary woman in shop, other women');
      const salonNegatives = [
        primaryExclusion,
        'cartoon, anime, 3d render, CGI plastic skin, doll-like hair',
        'floating hands, disembodied hands, hands detached from arms, extra fingers, missing fingers',
        ...(checkState.noMirror ? ['over-airbrushed skin, waxy plastic sheen'] : ['warped mirrors, distorted mirror reflections, over-airbrushed skin, waxy plastic sheen'])
      ];
      if (isStanding) {
        salonNegatives.push('barber chair, hydraulic chair, styling chair, cutting stool, bar stool, seated client, sitting down, backrest, armrests, headrest');
      } else if (isStool) {
        salonNegatives.push('hydraulic Belmont chair, tall chair backrest, padded headrest, chair armrests');
      }
      if (root.AfterglowRealism?.getToolNegatives) salonNegatives.push(...root.AfterglowRealism.getToolNegatives(activeToolList));
      if (isMultiFrame && root.AfterglowRealism?.getMultiFrameNegatives) {
        salonNegatives.push(...root.AfterglowRealism.getMultiFrameNegatives({ isSalon: true, sameToolLock: outputType === 'free_series', surfaceMode: salonSurfaceMode }));
      }
      if (isOverComb) salonNegatives.push('clipper fused with comb, scissors fused with comb, two tools in one hand, melted comb teeth');
      if (!isFemaleModelBarber && !isCapeRevealing && !salonOv.outfitDesc) salonNegatives.push('exposed shirt under closed cape, visible crop top or denim shorts under closed cape');
      if (isBodyShaveActive) {
        if (hasArmpitShave) salonNegatives.push('sleeves covering underarm, shirt blocking armpit shave, clothed armpit');
        if (hasChestShave) salonNegatives.push('high-neck collar covering chest shave, shirt covering upper chest during razor pass');
        if (hasBodyShave) salonNegatives.push('jacket or sleeves covering shoulders and arms during body shave');
        salonNegatives.push('reference photo clothes blocking the active shaving zone');
      }
      if (isCollageNoCape && root.AfterglowCollages?.getCapeToggleNegatives) salonNegatives.push(...root.AfterglowCollages.getCapeToggleNegatives(true));
      if (isCollageOut && root.AfterglowCollages?.getPostureNegatives) salonNegatives.push(...root.AfterglowCollages.getPostureNegatives(isStanding));
      if (outputType === 'collage' && salonCollageOverlapGlasses && salonCollageGlassesKey === 'none') salonNegatives.push('eyeglasses, sunglasses, glasses, spectacles');
      if (outputType === 'collage' && salonCollageHideBust && root.AfterglowCollages?.getBustNegatives) salonNegatives.push(...root.AfterglowCollages.getBustNegatives(true));
      if (isSoloClient) salonNegatives.push('barber standing beside chair, hair stylist hands touching hair');
      if (isPoseHidden || salonObfuscMode === 'turned_away') salonNegatives.push('visible face, front facial view, frontal eyes, open direct eye contact');
      salonNegatives.push(...getObfuscNegatives(salonObfuscMode));
      if (salonVeilRuleObj?.neg) salonNegatives.push(salonVeilRuleObj.neg);
      if (checkState.noMirror) salonNegatives.push('mirrors, mirror reflections, duplicated faces');
      if (checkState.hairTexturePreserve || preserveHairTexture) salonNegatives.push('altered ethnic hair texture, synthetic straightener sheen, wig-like hairline, plastic mannequin hair');
      if (salonHairMoisture === 'dry' && !isExplicitWetStage && !isExplicitWetCut && !isHerbalOil) salonNegatives.push('wet hair, damp hair, dripping hair, soaked clumps');
      else if (salonHairMoisture === 'wet' && !isExplicitDryStage) salonNegatives.push('dry hair, blown-out volume, airy fluffy ends, static flyaways, merely lightly misted dry-looking hair');
      else if (salonHairMoisture === 'damp' && !isExplicitDryStage) salonNegatives.push('completely dry fluffy hair, static flyaways');
      if (checkState.noText) salonNegatives.push('text overlays, salon logos, graphic watermarks');
      if (extraNegative.trim()) salonNegatives.push(extraNegative.trim());
      if (refDirectives?.negativeAdditions?.length) salonNegatives.push(...refDirectives.negativeAdditions);

      const roleNoteText = (ctx.getRoleNote?.() || '').trim();
      if (roleNoteText) {
        lines.push(isFemaleModelBarber ? `MALE CLIENT BRIEF: ${roleNoteText}` : `SESSION NOTE: ${roleNoteText}`);
      }
      lines.push('AVOID / NEGATIVE GUIDANCE', dedupeNegatives(salonNegatives).map(x => '• ' + x).join('\n'));

      const outText = lines.join('\n').replace(/([^.])\.\.(?!\.)/g, '$1.').replace(/\n{3,}/g, '\n\n');
      const sumIds = isStanding
        ? ['mode', 'salonVenue', 'salonTime', 'salonStage', 'salonStandingPose', ...(isFemaleModelBarber ? [] : ['salonStylist']), 'salonHaircut', 'salonFaceHairCoverage', 'salonClipperGuard', 'salonCape', 'salonCamera']
        : (isFemaleModelBarber
          ? (isStool
            ? ['mode', 'salonVenue', 'salonTime', 'salonStoolType', 'salonBarberStoolProximity', 'salonStage', 'salonStoolModelPosture', 'salonHaircut', 'salonFaceHairCoverage', 'salonClipperGuard', 'salonCape', 'salonCamera']
            : ['mode', 'salonVenue', 'salonTime', 'salonStage', 'salonBarberPose', 'salonHaircut', 'salonFaceHairCoverage', 'salonClipperGuard', 'salonCape', 'salonCamera'])
          : (isStool
            ? ['mode', 'salonVenue', 'salonTime', 'salonStoolType', 'salonBarberProximity', 'salonStage', 'salonStoolModelPosture', 'salonStylist', 'salonHaircut', 'salonFaceHairCoverage', 'salonClipperGuard', 'salonCape', 'salonCamera']
            : ['mode', 'salonVenue', 'salonTime', 'salonStage', 'salonChairPose', 'salonStylist', 'salonExpression', 'salonHaircut', 'salonFaceHairCoverage', 'salonClipperGuard', 'salonCape', 'salonCamera']));
      const summaryTags = sumIds.filter(id => ctx.fields[id] && values[id]).map(id => ({
        label: typeof ctx.fields[id].label === 'function' ? ctx.fields[id].label(ctx) : ctx.fields[id].label,
        value: values[id].label
      }));
      summaryTags.unshift({ label: 'Station', value: isStanding ? 'Standing Session' : (isStool ? 'Stool Close-Up' : 'Classic Chair') });
      const mLabels = { dry: 'Dry & Blown-out', damp: 'Damp / Misted', wet: 'Soaked Wet' };
      summaryTags.splice(Math.min(6, summaryTags.length), 0, { label: 'Moisture', value: mLabels[salonHairMoisture] || 'Damp' });

      const fieldStatus = {};
      const mark = (id, status, reason, source, extra) => { if (ctx.fields[id]) fieldStatus[id] = extra ? { status, reason, source, ...extra } : { status, reason, source }; };
      if (wardrobeMode === 'separates') {
        mark('outfit', 'ignored', 'Separates mode active', 'wardrobe');
        mark('outfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
      } else {
        ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
      }
      if (isStanding) {
        ['salonChairPose', 'salonBarberPose', 'salonStoolType', 'salonBarberProximity', 'salonBarberStoolProximity', 'salonStoolModelPosture'].forEach(id => mark(id, 'ignored', 'Standing session active', 'mode'));
      } else if (isStool) {
        ['salonChairPose', 'salonBarberPose', 'salonStandingPose'].forEach(id => mark(id, 'ignored', 'Cutting stool mode active', 'mode'));
      } else {
        ['salonStoolType', 'salonBarberProximity', 'salonBarberStoolProximity', 'salonStoolModelPosture', 'salonStandingPose'].forEach(id => mark(id, 'ignored', 'Barber chair mode active', 'mode'));
      }
      if (isFemaleModelBarber) {
        mark('salonChairPose', 'ignored', 'Model is the barber', 'mode');
        mark('salonBarberProximity', 'ignored', 'Model is the barber', 'mode');
        mark('salonStylist', 'overridden', 'Model plays barber role', 'mode');
      } else {
        mark('salonBarberPose', 'ignored', 'Client role active', 'mode');
        mark('salonBarberStoolProximity', 'ignored', 'Client role active', 'mode');
      }
      if (outputType === 'collage') {
        ['salonChairPose', 'salonBarberPose', 'salonExpression'].forEach(id => {
          if (!fieldStatus[id]) mark(id, 'rewritten', 'Baseline only — choreographed per panel in Collage', 'collage', { targetSection: 'finish' });
        });
        if (salonCollageOverlapHair && salonCollageHairKey !== 'keep') {
          const effHairLbl = salonOv.hairLabel || root.AfterglowCollages?.COLLAGE_UPLOADED_HAIRS?.[salonCollageHairKey]?.label || salonCollageHairKey;
          ['salonHaircut', 'salonHairCategory', 'salonHairTexture'].forEach(id =>
            mark(id, 'overridden', 'Overridden by Collage Haircut selector', 'collage', { effectiveValue: effHairLbl, targetSection: 'finish' })
          );
        }
        if (salonCollageOverlapOutfit && salonCollageOutfitKey !== 'keep') {
          const effOutLbl = root.AfterglowCollages?.COLLAGE_UPLOADED_OUTFITS?.[salonCollageOutfitKey]?.label || salonCollageOutfitKey;
          ['outfit', 'outfitCategory', 'topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling', 'outfitFit'].forEach(id =>
            mark(id, 'overridden', 'Overridden by Collage Outfit selector', 'collage', { effectiveValue: effOutLbl, targetSection: 'finish' })
          );
        }
        if (salonCollageOverlapGlasses && salonCollageGlassesKey !== 'keep') {
          const effGlLbl = root.AfterglowCollages?.COLLAGE_UPLOADED_GLASSES?.[salonCollageGlassesKey]?.label || salonCollageGlassesKey;
          mark('accessories', 'rewritten', 'Combined with Collage Glasses selector', 'collage', { effectiveValue: effGlLbl, targetSection: 'finish' });
        }
        if (salonCollageHideBust) {
          mark('salonCamera', 'rewritten', 'Modest above-collarbone crop (Hide Bust)', 'collage', { targetSection: 'finish' });
        }
      }
      if (isCollageNoCape) mark('salonCape', 'ignored', 'Cutting Cape OFF in Collage Director', 'collage', { effectiveValue: 'OFF (Hair on Clothes)', targetSection: 'finish' });
      if (isFaceHidden || salonVeilTier === '95_100' || salonVeilTier === '80_85') {
        mark('salonExpression', 'ignored', isFaceHidden ? 'Face concealed' : `Occluded by ${salonVeilTier.replace('_', '–')}% Hair Veil`, 'veil');
      }
      if (fieldStatus.salonHaircut?.status !== 'overridden') {
        if (salonHairMoisture === 'wet') mark('salonHaircut', 'rewritten', 'Soaked wet hair physics applied', 'moisture');
        else if (salonHairMoisture === 'damp') mark('salonHaircut', 'rewritten', 'Damp misted texture applied', 'moisture');
        else mark('salonHaircut', 'rewritten', 'Dry blown-out finish applied', 'moisture');
      }
      if (root.AfterglowRefPicker?.isFieldLocked) {
        Object.keys(ctx.fields).forEach(id => {
          if (root.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
        });
      }

      return { text: outText, wordCountSuffix: 'Salon Mode', summaryTags, fieldStatus };
    },

    onInit(api, ctx) {
      const stepCard = document.getElementById('stepCard');
      if (stepCard && stepCard.parentElement && !document.getElementById('btnQuickGrooming')) {
        const quickBar = document.createElement('div');
        quickBar.className = 'salon-quick-bar';
        quickBar.style.cssText = 'display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-bottom:8px;';
        const qb = document.createElement('button');
        qb.type = 'button';
        qb.className = 'btn btn-secondary btn-small';
        qb.id = 'btnQuickGrooming';
        qb.textContent = salonRole === 'barber' ? '💇 Switch to Client' : '✂️ Model Grooming Men';
        qb.addEventListener('click', () => {
          salonRole = (salonRole === 'barber') ? 'client' : 'barber';
          qb.textContent = salonRole === 'barber' ? '💇 Switch to Client' : '✂️ Model Grooming Men';
          syncRoleSubToggleUI();
          syncSalonStageWithSeatingMode(ctx);
          api.goSection('salonStageSec');
          api.buildPrompt();
          api.toast(salonRole === 'barber' ? 'Switched to Female Model (Barber) Grooming Male Client.' : 'Switched back to Model as Salon Client.');
        });
        quickBar.appendChild(qb);
        stepCard.parentElement.insertBefore(quickBar, stepCard);
      }

      if (/^#(grooming|men-grooming)$/i.test(window.location.hash)) {
        salonRole = 'barber';
        syncSalonStageWithSeatingMode(ctx);
        api.goSection('salonStageSec', false);
        api.buildPrompt();
      } else {
        syncSalonStageWithSeatingMode(ctx);
      }

      api.exportCustomPresets = (n) => api.exportPresets(n);
      api.importCustomPresetsFromData = (d) => api.importPresetsFromData(d);
    },

    extraApi: (ctx) => ({
      getMode: () => 'salon',
      getRole: () => salonRole,
      setRole: (r) => {
        salonRole = (r === 'barber') ? 'barber' : 'client';
        syncSalonStageWithSeatingMode(ctx);
        ctx.syncRoleBar?.();
        ctx.renderFields();
        ctx.buildPrompt();
      },
      getStation: () => salonStation,
      setStation: (st) => {
        salonStation = (st === 'stool' || st === 'standing') ? st : 'chair';
        syncSalonStageWithSeatingMode(ctx);
        ctx.syncRoleBar?.();
        ctx.renderFields();
        ctx.buildPrompt();
      },
      getSeatingMode: () => getLegacySeatingMode(),
      setSeatingMode: (m) => {
        if (m === 'grooming_men') { salonRole = 'barber'; salonStation = 'chair'; }
        else if (m === 'stool') { salonRole = 'client'; salonStation = 'stool'; }
        else if (m === 'standing') { salonStation = 'standing'; }
        else { salonRole = 'client'; salonStation = 'chair'; }
        syncSalonStageWithSeatingMode(ctx);
        ctx.syncRoleBar?.();
        ctx.renderFields();
        ctx.buildPrompt();
      },
      buildSalonPrompt: () => ctx.buildPrompt(),
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts,
      setStyleRef: (r) => { styleRef = r; ctx.renderFields(); ctx.buildPrompt(); },
      getTransferToggles: () => transferToggles,
      getStylistGender: () => salonStylistGender,
      setStylistGender: (g) => { salonStylistGender = (g === 'unisex') ? 'unisex' : 'all_male'; ctx.renderFields(); ctx.buildPrompt(); },
      COLLAGE_PRESETS
    })
  };

  if (root.AfterglowCollages?.STUDIO_COLLAGE_PACKS && !root.AfterglowCollages.STUDIO_COLLAGE_PACKS.salon) {
    const scMap = Object.fromEntries(salonCollageScenes.map(s => [s.text, s.desc || s.label]));
    const salOut = {};
    SALON_PRESET_GROUPS.forEach(g => {
      g.items.forEach(([k, lbl]) => {
        if (k === 'custom' || !COLLAGE_PRESETS[k]) return;
        const p = COLLAGE_PRESETS[k];
        salOut[k] = { cat: g.label, label: lbl, panels: p.map((sid, i) => `Panel ${i + 1}: ${scMap[sid] || sid}`), layout: (p.length === 6 ? '2x3' : (p.length === 3 ? 'triptych' : '2x2')) };
      });
    });
    root.AfterglowCollages.STUDIO_COLLAGE_PACKS.salon = salOut;
  }

  root.AfterglowEngine.createStudio(studioConfig);
  if (!root.AfterglowStudio && root.AfterglowSalon) root.AfterglowStudio = root.AfterglowSalon;
})(window);
