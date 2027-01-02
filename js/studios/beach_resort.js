(function () {
  'use strict';
  const D = window.AfterglowDatasets;
  const V = window.AfterglowVeil;
  const R = window.AfterglowRealism;
  const {
    O, expandOpts, HAIR_FAMILIES, hair, hairFaceCoverageOpts,
    TOP_FAMILIES, topPieces, BOTTOM_FAMILIES, bottomPieces, midriffStylings,
    faceObfuscModeOpts, expression, lighting, framing, angle, lens, aspect
  } = D;
  const {
    parseVeilTier, detectHairArchitecture, getVeilRule, sanitizeHairForVeil,
    sanitizeMakeupForVeil, sanitizeHiddenFaceText, dedupeNegatives, buildObfuscClause, getObfuscNegatives,
    sanitizeForAiFace, neutralizeHeritageForAiFace
  } = V;

  const CATS = {
    all: '✦ All Options', ocean: '🌊 Ocean & Cove', pool: '🏊 Infinity Pool & Cabana',
    yacht: '⛵ Yacht & Jetty', bikini: '👙 Bikinis & Two-Pieces', onepiece: '🩱 Sculpted One-Pieces',
    resort: '👗 Resort Dresses & Sarongs', linen: '🤍 Coastal Linen & Knit'
  };

  const beachVenueCategories = [
    O('✦ All Coastal & Resort Venues (21 options)', 'all'),
    O('🌊 Tropical Beaches, Coves & Cliffs (8 options)', 'ocean'),
    O('🏊 Infinity Pools, Villas & Cabanas (8 options)', 'pool'),
    O('⛵ Yacht Decks, Wooden Jetties & Piers (5 options)', 'yacht')
  ];

  const beachVenues = expandOpts([
    ['Cliffside Mediterranean infinity pool overlooking deep Aegean horizon', 'a sun-drenched travertine cliffside infinity pool blending into the deep blue Mediterranean horizon, gentle water ripples reflecting late afternoon sun', 'pool'],
    ['Private whitewashed Amalfi sun terrace with terracotta planters & lemons', 'a breezy whitewashed stone Amalfi terrace overlooking sparkling sea below, textured linen loungers, and warm terracotta citrus pots', 'pool'],
    ['Maldivian turquoise lagoon shoreline with powdery white coral sand', 'a pristine tropical coral sandbar washed by crystalline shallow turquoise lagoon ripples under golden sun', 'ocean'],
    ['Volcanic black-sand Bali surf cove with wet basalt rock formations', 'a dramatic volcanic black-sand beach cove with glistening wet basalt boulders, sea mist spray, and crashing white surf foam', 'ocean'],
    ['Amalfi pebbled beach cove lined with striped vintage canvas umbrellas', 'a sunlit Mediterranean pebble cove dotted softly out of focus with striped canvas parasols and warm coastal breeze', 'ocean'],
    ['Golden California sandstone sea bluff above Pacific tide pools', 'a rugged golden sandstone coastal cliff overlooking foamy surf and warm afternoon haze', 'ocean'],
    ['Goan monsoon-kissed palm beach at silver-gold twilight', 'a serene palm-fringed tropical beach at warm twilight with damp golden sand and gentle incoming tide lines', 'ocean'],
    ['Secluded coral limestone grotto opening to calm turquoise cove water', 'a natural sunlit limestone sea cave framing calm translucent turquoise water with caustic sunbeams dancing across stone', 'ocean'],
    ['Luxury teak resort pool deck shaded by billowing cream linen cabanas', 'an upscale resort pool deck with weathered teak planking, sheer cream linen curtains catching coastal breeze, and stone sunbeds', 'pool'],
    ['Moroccan desert-chic courtyard plunge pool with zellige tile rim', 'a warm terracotta plaster villa courtyard with emerald zellige-tiled plunge pool, palm shadows, and lantern glow', 'pool'],
    ['St. Tropez beach club wooden daybeds with crisp navy-striped cushions', 'a chic French Riviera beach club deck with whitewashed timber daybeds, rattan lanterns, and sea sparkle behind', 'pool'],
    ['Minimalist Balinese jungle villa edge pool surrounded by frangipani', 'a tranquil stone edge pool nestled among lush tropical palms and floating white frangipani petals', 'pool'],
    ['Private teak superyacht sun deck anchored in calm emerald bay', 'the warm oiled teak foredeck of a luxury yacht anchored in a calm bay with stainless rails and shimmering water reflections', 'yacht'],
    ['Weathered cedarwood lake/sea jetty stretching into glassy dusk water', 'a sun-bleached wooden boardwalk pier extending over still glassy dusk water with warm golden sky reflections', 'yacht'],
    ['Classic varnished mahogany Riva cruiser stern on calm coastal water', 'the polished mahogany stern bench of a vintage coastal runabout boat idling across sun-dappled blue water', 'yacht'],
    ['Santorini caldera white-marble plunge pool at violet dusk', 'a curved whitewashed Santorini cliffside plunge pool reflecting deep sapphire sea and soft sunset glow', 'pool'],
    ['Minimalist Tulum jungle cenote deck framed by limestone roots', 'an organic dark-timber deck perched above crystal-clear emerald cenote water dappled with sunlit canopy rays', 'ocean'],
    ['Secluded pink-sand Caribbean cove framed by calm glassy shallows', 'a soft blush-coral tropical beach curving gently beside crystalline waist-deep turquoise ripples', 'ocean'],
    ['Mediterranean olive-grove stone pool terrace in late afternoon light', 'a warm limestone villa pool tucked beneath silver-green olive trees and fluttering white linen sunbeds', 'pool'],
    ['Sleek catamaran trampoline net suspended above glittering reef water', 'stretched white catamaran bow netting skimming gently over sunlit clear azure ocean swell', 'yacht'],
    ['Candlelit private wooden pontoon pier drifting into calm lagoon dusk', 'a quiet lantern-lit teak dock stretching across mirror-still amber twilight lagoon water', 'yacht']
  ]);

  const beachTimes = expandOpts([
    ['🌅 Golden Hour · Warm honey sunlight & long amber highlights', 'low late-afternoon golden-hour sun casting honeyed warmth across damp skin and water sparkles', 'golden'],
    ['☀️ High Noon · Crisp Mediterranean bright sun & turquoise caustics', 'bright crisp coastal daylight illuminating crystal water clarity and sharp sun shadows', 'day'],
    ['🌇 Rose-Amber Sunset · Soft peach horizon & warm reflection', 'glowing sunset horizon bathing the shoreline in soft rose-amber warmth and twilight shimmer', 'golden'],
    ['🌤️ Misty Coastal Dawn · Cool pastel sky & calm morning stillness', 'soft diffused early-morning coastal light with gentle pastel ocean mist', 'morning'],
    ['🌙 Blue-Hour Twilight · Lantern glow & deep indigo sea', 'deep cobalt post-sunset sky contrasted softly by warm pool lights and lantern reflections', 'night'],
    ['☁️ Soft Overcast Breeze · Milky coastal light & velvety skin tones', 'even cloud-diffused ocean skylight delivering flattering shadowless warmth', 'day'],
    ['☀️ Mid-Morning Sun · Sparkling crystal sea & crisp linen shadows', 'bright inviting 10am coastal sunlight sculpting natural skin contours without harsh midday glare', 'morning'],
    ['🔥 Late-Afternoon Sun Flare · Backlit hair halo & amber rim', 'warm low coastal rays cutting diagonally behind hair ends and glistening sea spray', 'golden'],
    ['🌩️ Passing Monsoon Squall · Moody teal horizon & wet stone sheen', 'dramatic steel-blue storm sky contrasting warmly against candlelit teak terraces', 'night']
  ]);

  const beachActions = expandOpts([
    ['Emerging up pool ladder or ocean shallows slicking damp hair back', 'stepping gracefully out of glistening water, one hand brushing damp salt-kissed strands away from her neck', 'water'],
    ['Lounging casually sideways on linen daybed propped on one elbow', 'reclining effortlessly on a sunlit textured linen sunbed, legs relaxed, looking calmly toward the sea or camera', 'lounging'],
    ['Walking barefoot along wet shoreline tide edge with gentle hip sway', 'walking barefoot right along the wet glistening waterline as gentle white surf foams around her ankles', 'walking'],
    ['Seated on infinity pool rim dangling feet into cool turquoise water', 'seated casually on the warm travertine pool coping with her calves submerged in shimmering water', 'water'],
    ['Leaning against weathered teak yacht railing facing sea breeze', 'leaning relaxed against smooth teak boat rails as ocean wind lifts loose wisps of hair', 'yacht'],
    ['Walking slowly down stone steps carrying woven raffia tote', 'descending sun-warmed coastal stone steps with natural relaxed stride and straw sun bag resting lightly on her shoulder', 'walking'],
    ['Seated cross-legged on sand towel shielding eyes gently from sun', 'seated relaxed on a thick striped cotton beach towel squinting softly against golden coastal sunbeams', 'lounging'],
    ['Floating effortlessly on back in calm translucent shallows', 'floating serenely in crystal pool or cove water with sunlit ripples fanning around her shoulders', 'water'],
    ['Standing beneath open outdoor stone beach shower rinsing salt', 'tilting chin softly upward beneath a warm outdoor teak/stone rain shower catching glistening sunlit water beads', 'water'],
    ['Perched sideways on wooden yacht bow cushions with knee drawn up', 'lounging gracefully on crisp cream boat cushions watching glittering wake trail behind', 'yacht'],
    ['Pausing mid-stride looking back over shoulder in sea breeze', 'glancing back softly over one bare shoulder as damp breeze sweeps airy fabric past her legs', 'walking']
  ]);

  const beachVibes = expandOpts([
    ['🌊 Effortless sun-soaked Mediterranean summer leisure', 'unhurried sun-drenched Riviera editorial calm with authentic candid ease', 'editorial'],
    ['💧 Fresh out-of-water crisp salt-air vitality', 'invigorated fresh-from-the-swim natural energy with wet skin droplets', 'fresh'],
    ['✨ Warm golden-hour barefoot luxury aesthetic', 'quietly opulent barefoot coastal lifestyle warmth captured on 35mm film', 'luxury'],
    ['🌙 Moody candlelit resort twilight allure', 'quiet nocturnal coastal sensuality lit softly by warm sconces and ocean breeze', 'moody'],
    ['🎞️ Sun-bleached vintage 1970s Capri postcard feel', 'nostalgic warm analog beach film aesthetic with effortless unposed charm', 'vintage'],
    ['🤍 Minimalist quiet-luxury Amalfi stillness', 'hushed architectural stone terraces, crisp white linen, and effortless timeless calm', 'luxury'],
    ['🌴 Tropical monsoon-fresh island sanctuary', 'lush rain-kissed palms, glistening stone coping, and warm humid ocean breeze', 'fresh'],
    ['⛵ Breezy private-yacht deck spontaneity', 'wind-swept candid afternoon sailing energy across sunlit teak and sparkling wake', 'editorial'],
    ['☀️ Raw sun-warmed surf-club naturalism', 'authentic zero-polish beach-club afternoon warmth with sandy ankles and salty hair', 'fresh']
  ]);

  const beachSkinStates = expandOpts([
    ['💧 Fresh Out-of-Water · Glistening droplets & sunlit salt sheen', 'glistening water droplets beading naturally on sun-kissed shoulders, collarbones, and calves with authentic unretouched pores', 'wet'],
    ['☀️ Sun-Warm Satin · Natural bronzed radiance & fine beach sand dust', 'warm sun-kissed natural skin glow with fine sand grains clinging lightly to ankles and forearms', 'sunlit'],
    ['✨ Dry Dewy Coastal · Healthy hydrated skin under gentle sea breeze', 'natural breathable bare-skin radiance with zero heavy makeup sheen', 'dry'],
    ['🌊 Sea-Mist Shimmer · Fine damp salt spray across shoulders', 'delicate damp sea-mist gleam across collarbones and cheeks in brisk ocean breeze', 'wet'],
    ['🧴 Sun-Oil Luminance · Subtle gleaming botanical SPF sheen', 'refined glossy body-oil sheen catching honeyed sunset highlights without artificial plastic shine', 'sunlit'],
    ['🌿 Post-Shower Fresh · Cool matte coastal rinse glow', 'clean freshly rinsed post-beach skin cooled in shade beside soft linen towel texture', 'dry'],
    ['💦 Monsoon Rain-Kissed · Glossy rainfall beads & damp collarbone', 'crisp natural rain droplets clinging evenly over warm bronzed skin beneath overcast skylight', 'wet']
  ]);

  const beachOutfitCategories = [
    O('✦ All Swim & Resortwear (38 options)', 'all'),
    O('👙 Sculpted Bikinis & Two-Pieces (12 options)', 'bikini'),
    O('🩱 Minimalist One-Piece Swimsuits (9 options)', 'onepiece'),
    O('👗 Flowing Resort Dresses & Sarongs (9 options)', 'resort'),
    O('🤍 Breezy Coastal Linen & Crochet (8 options)', 'linen')
  ];

  const beachOutfits = expandOpts([
    ['Minimalist terracotta ribbed matte triangle bikini with tie sides', 'a minimalist terracotta matte ribbed triangle bikini top paired with slender tie-side bottoms', 'bikini'],
    ['Classic jet-black sculpted bandeau bikini with high-cut briefs', 'a sleek matte jet-black strapless bandeau bikini top with clean high-cut briefs', 'bikini'],
    ['Espresso brown micro-crinkle bikini with delicate gold ring clasp', 'a rich espresso brown crinkle-textured bikini accented with a small brushed gold center ring', 'bikini'],
    ['Ivory ribbed scoop-neck bralette bikini with sleek mid-rise bottoms', 'a crisp ivory ribbed athletic-cut scoop bikini top and clean matching mid-rise bottoms', 'bikini'],
    ['Olive-sage matte satin underwire bikini with French-cut silhouette', 'a muted olive-sage matte underwire bikini top with flattering French-cut high-leg bottoms', 'bikini'],
    ['Burgundy ribbed halter bikini tied cleanly behind nape', 'a deep wine-burgundy halter-tie bikini showcasing bare shoulders and sun-kissed back', 'bikini'],
    ['Vintage cream-and-navy fine pinstripe French triangle bikini', 'a timeless cream-and-navy fine pinstripe two-piece bikini with delicate spaghetti ties', 'bikini'],
    ['Burnt sienna textured terry-cloth bikini set', 'a tactile burnt sienna looped cotton-terry bikini set with soft sporty-chic silhouette', 'bikini'],
    ['Pearl white asymmetrical one-shoulder bikini with clean hardware', 'a crisp pearl-white asymmetrical single-shoulder bikini top and matching sleek bottoms', 'bikini'],
    ['Deep ocean teal matte swim bralette & high-waisted retro briefs', 'a rich teal matte jersey swim bralette paired with tailored high-waisted Riviera swim briefs', 'bikini'],
    ['Sculpted black low-back square-neck one-piece swimsuit', 'a minimalist jet-black square-neck one-piece swimsuit with a deep architectural open back', 'onepiece'],
    ['Warm caramel plunge halter one-piece swimsuit with clean seams', 'a warm caramel matte stretch one-piece swimsuit with clean plunging halter neckline', 'onepiece'],
    ['Crisp ivory ribbed scoop-back tank swimsuit', 'a fresh ivory ribbed nylon-blend one-piece tank swimsuit catching golden sun cleanly', 'onepiece'],
    ['Deep forest-emerald belted retro one-piece with subtle gold buckle', 'a Riviera-inspired emerald green one-piece cinched lightly at the waist with a subtle tortoiseshell buckle', 'onepiece'],
    ['Terracotta asymmetrical single-shoulder cutout swimsuit', 'a sculpted terracotta asymmetrical one-shoulder swimsuit with refined side waist cutout', 'onepiece'],
    ['Chocolate brown matte strapless Maillot one-piece', 'a sleek chocolate-brown strapless maillot one-piece hugging naturally along the torso', 'onepiece'],
    ['Navy-and-white Breton striped low-back swim maillot', 'a nautical navy-and-white fine-striped one-piece with open low-cut back', 'onepiece'],
    ['Sheer ivory gauze sarong wrap tied over minimalist black bikini', 'a breezy translucent ivory cotton-gauze sarong knotted loosely at the hip over a black bikini', 'resort'],
    ['Backless champagne silk bias-cut resort slip dress', 'a fluid champagne silk halter slip dress grazing bare sun-kissed shoulders in coastal breeze', 'resort'],
    ['Flowing burnt-orange linen halter maxi resort dress', 'a lightweight burnt-orange European flax linen halter maxi dress billowing softly around bare ankles', 'resort'],
    ['Cream open-knit beach midi dress layered over nude swimwear', 'a sheer hand-knit cream cotton beach dress revealing a minimalist tone-on-tone bikini underneath', 'resort'],
    ['Breezy pale-blue striped poplin wrap skirt over crisp white one-piece', 'an airy sky-blue striped cotton poplin sarong skirt wrapped lightly over a crisp white swimsuit', 'resort'],
    ['Emerald botanical silk pareo draped asymmetrically at waist', 'a jewel-toned silk pareo scarf knotted gracefully at the hip over a sleek solid bandeau', 'resort'],
    ['Soft butter-yellow backless linen tie-back sundress', 'a sunlit butter-yellow organic linen sundress with delicate open tie-back detail', 'resort'],
    ['Oversized crisp white Belgian linen button-down unbuttoned over bikini', 'an airy oversized crisp white linen shirt worn casually unbuttoned with rolled cuffs over a sleek bikini', 'linen'],
    ['Hand-crocheted ecru cotton halter top & drawstring beach trousers', 'an artisanal ecru hand-crocheted halter top paired with wide-leg gauze drawstring resort pants', 'linen'],
    ['Sand-beige open-weave knit cardigan slipped off shoulder over swim', 'a relaxed sand-toned open-stitch knit sweater falling casually off one shoulder over swimwear', 'linen'],
    ['Crisp white tailored linen waistcoat & wide resort shorts', 'a tailored sleeveless white linen vest worn bare-armed with matching wide coastal linen shorts', 'linen'],
    ['Sheer taupe mesh kimono cover-up drifting softly in sea wind', 'a gossamer taupe beach kimono drifting effortlessly behind her in salty ocean breeze', 'linen'],
    ['Oatmeal organic cotton terry resort polo & relaxed drawcord shorts', 'a plush oatmeal cotton terry sleeveless resort polo paired with breezy high-cut terry shorts', 'linen'],
    ['Champagne shimmer ribbed string bikini with delicate pearl tips', 'a softly luminous champagne-gold fine ribbed triangle bikini finished with subtle freshwater pearl tie ends', 'bikini'],
    ['Matte sage-green balconette bikini with sleek mid-cut bottoms', 'a sculpted muted sage underwire balconette bikini top with clean high-leg Riviera bottoms', 'bikini'],
    ['Glossy obsidian neoprene zip-front athletic one-piece', 'a sleek minimalist black zip-front neoprene surf swimsuit contoured smoothly along shoulders', 'onepiece'],
    ['Soft coral ruched sweetheart one-piece maillot', 'a sun-warmed muted coral stretch swimsuit with delicate sweetheart bust ruching and open back', 'onepiece'],
    ['Sheer midnight-black chiffon halter kaftan catching ocean breeze', 'a weightless translucent black chiffon resort kaftan billowing effortlessly behind her in sea wind', 'resort'],
    ['Ivory satin tie-front wrap midi skirt over matching triangle top', 'a flowing bias-cut ivory satin beach skirt tied lightly at the hip over tonal swimwear', 'resort'],
    ['Breezy terracotta striped linen palazzo pants & crisp bralette', 'wide flowing terracotta-and-cream striped flax trousers worn effortlessly with a sleek neutral bikini top', 'linen'],
    ['Natural raw-silk airy beach shirt knotted loosely at waist', 'a delicate sun-washed ivory silk shirt knotted gently at the midriff with sleeves pushed above elbows', 'linen']
  ]);

  const beachAccessories = expandOpts([
    ['Minimalist 18k gold hoop earrings & delicate ankle chain', 'thin minimalist 18k gold hoops and a fine gold anklet catching sunlit sparkles', 'jewelry'],
    ['Woven raffia sun tote & tortoiseshell cat-eye sunglasses perched on head', 'a structured woven raffia beach tote and tortoiseshell sunglasses pushed casually onto crown or held in hand', 'props'],
    ['No sunglasses / bare natural sunlit jewelry only', 'minimal dainty gold studs and bare sun-kissed skin without eyewear obstructing gaze', 'minimal'],
    ['Sheer cream silk head scarf / bandana knotted beneath damp nape', 'a soft cream silk square scarf tied lightly behind the nape leaving wispy damp bangs visible', 'scarves'],
    ['Wide-brim natural straw sun hat held lightly against breeze', 'an airy woven wide-brim straw hat angled playfully casting soft lacework sun shadows', 'props'],
    ['Stacked slim gold waterproof bangles & subtle body chain', 'delicate glistening gold cuffs catching bright coastal reflection against bare sun-kissed skin', 'jewelry'],
    ['Vintage silver shell-pendant cord necklace', 'an artisanal minimal silver pendant resting gracefully at the collarbone hollow', 'jewelry']
  ]);

  const beachOutputFormats = [
    O('Single sunlit coastal editorial shot', 'single'),
    O('2×2 Editorial Resort & Beach Collage', 'collage')
  ];

  const col = {
    gridLayout: '2x2', packKey: 'beach_solo_infinity_edge_2x2', hideBust: false,
    lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false,
    overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames'
  };

  const fields = {
    beachVenueCategory: { label: 'Coastal Setting Filter', kind: 'cat', target: 'beachVenue', opts: beachVenueCategories, rerenderOnChange: true },
    beachVenue: { label: 'Beach, Pool & Yacht Venue', opts: beachVenues, hasCats: true, categoryField: 'beachVenueCategory' },
    beachTime: { label: 'Sun & Time of Day', opts: beachTimes },

    beachAction: { label: 'Pose & Coastal Action', opts: beachActions },
    beachExpression: { label: 'Gaze & Candid Mood', opts: expression, hasCats: true },
    beachVibe: { label: 'Editorial Atmosphere', opts: beachVibes },

    beachHairCategory: { label: 'Haircut Family', kind: 'cat', target: 'beachHair', opts: HAIR_FAMILIES, rerenderOnChange: true },
    beachHair: { label: 'Hairstyle & Cut', opts: hair, hasCats: true, categoryField: 'beachHairCategory' },
    beachHairFaceCoverage: { label: 'Hair Face Coverage / Veil', opts: hairFaceCoverageOpts },
    beachSkinState: { label: 'Water Droplets & Skin Sheen', opts: beachSkinStates },
    beachFaceObfuscMode: { label: 'Privacy & Face Obfuscation', opts: faceObfuscModeOpts, fineTune: true },

    beachOutfitCategory: { label: 'Swim & Resort Category', kind: 'cat', target: 'beachOutfit', opts: beachOutfitCategories, rerenderOnChange: true },
    beachOutfit: { label: 'Swimwear / Resort Ensemble', opts: beachOutfits, hasCats: true, categoryField: 'beachOutfitCategory' },
    topCategory: { label: 'Top Category', kind: 'cat', target: 'topPiece', opts: TOP_FAMILIES, rerenderOnChange: true },
    topPiece: { label: 'Resort Top / Bikini Top', opts: topPieces, hasCats: true, categoryField: 'topCategory' },
    bottomCategory: { label: 'Bottom Category', kind: 'cat', target: 'bottomPiece', opts: BOTTOM_FAMILIES, rerenderOnChange: true },
    bottomPiece: { label: 'Skirt / Shorts / Bottoms', opts: bottomPieces, hasCats: true, categoryField: 'bottomCategory' },
    midriffStyling: { label: 'Midriff & Waistline Cut', opts: midriffStylings },
    beachAccessory: { label: 'Jewelry & Coastal Props', opts: beachAccessories, fineTune: true },

    beachLighting: { label: 'Sunlight & Reflections', opts: lighting, hasCats: true },
    beachFraming: { label: 'Shot Framing', opts: framing, hasCats: true },
    beachAngle: { label: 'Camera Angle', opts: angle, fineTune: true },
    beachLens: { label: 'Optical Lens', opts: lens, fineTune: true },
    aspect: { label: 'Aspect Ratio', opts: aspect, fineTune: true },
    numImages: { label: 'Output Layout', opts: beachOutputFormats, hidden: true }
  };

  const sections = [
    { id: 'beachVenueSec', label: 'Coast & Pool', icon: '🏝️', title: '1 · Beach, Pool & Yacht Setting', desc: 'Select Mediterranean cliffside pools, tropical coves, black-sand beaches, or yachts.', fields: ['beachVenueCategory', 'beachVenue', 'beachTime'] },
    { id: 'beachActionSec', label: 'Pose & Mood', icon: '🌊', title: '2 · Action, Gaze & Vibes', desc: 'Set natural emerging-from-water motion, poolside lounging, and sunlit mood.', fields: ['beachAction', 'beachExpression', 'beachVibe'] },
    { id: 'beachPhysiqueSec', label: 'Hair & Water', icon: '💧', title: '3 · Hair Moisture & Sunlit Skin', desc: 'Control salt-mist or pool-soaked wet hair physics, droplets, and privacy framing.', fields: ['beachHairCategory', 'beachHair', 'beachHairFaceCoverage', 'beachSkinState', 'beachFaceObfuscMode'], fineTuneFields: ['beachFaceObfuscMode'] },
    { id: 'beachWardrobeSec', label: 'Swim & Resort', icon: '👙', title: '4 · Swimwear & Resort Separates', desc: 'Pick 38 sculpted swim & resort looks or pair coastal two-piece separates.', fields: ['beachOutfitCategory', 'beachOutfit', 'topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling', 'beachAccessory'], fineTuneFields: ['beachAccessory'] },
    { id: 'beachCameraSec', label: 'Light & Optics', icon: '📷', title: '5 · Sun Reflections & Film Optics', desc: 'Fine-tune sunlight bounce, water sparkle, camera lens, and 2×2 resort layout.', fields: ['beachLighting', 'beachFraming', 'beachAngle', 'beachLens', 'aspect'], fineTuneFields: ['beachAngle', 'beachLens', 'aspect'] },
    { id: 'finish', label: 'Finish & Collage', icon: '✦', title: '6 · Finish & Safeguards', desc: 'Toggle Single shot vs 2×2 Resort Series collage and review realism checks.', fields: [] }
  ];

  const starterPresets = [
    { id: 'beach_aegean_infinity', title: 'Aegean Infinity Edge', badge: 'Poolside', desc: 'Cliffside pool rim, damp hair & terracotta bikini at golden hour', ratio: '3:4', hairMoisture: 'damp', set: { beachVenue: 'Aegean', beachOutfit: 'terracotta ribbed', beachAction: 'infinity pool rim' } },
    { id: 'beach_maldives_lagoon', title: 'Maldives Lagoon Walk', badge: 'Ocean', desc: 'Powdery white sand, wet slicked-back swim & crystal surf foam', ratio: '3:4', hairMoisture: 'wet', set: { beachVenue: 'Maldivian', beachOutfit: 'ivory ribbed scoop', beachAction: 'wet shoreline' } },
    { id: 'beach_amalfi_terrace', title: 'Amalfi Linen Terrace', badge: 'Riviera', desc: 'Sunlit stone terrace, oversized Belgian linen over sleek bikini', ratio: '4:5', hairMoisture: 'dry', set: { beachVenue: 'Amalfi sun terrace', beachOutfit: 'Belgian linen', beachAction: 'Lounging' } },
    { id: 'beach_yacht_foredeck', title: 'Superyacht Teak Foredeck', badge: 'Yacht', desc: 'Anchored emerald bay, champagne slip dress & sea breeze strands', ratio: '3:4', hairMoisture: 'damp', set: { beachVenue: 'superyacht', beachOutfit: 'champagne silk', beachAction: 'teak yacht' } },
    { id: 'beach_bali_blacksand', title: 'Volcanic Cove After Swim', badge: 'Editorial', desc: 'Wet basalt rocks, black square-neck maillot & glistening droplets', ratio: '3:4', hairMoisture: 'wet', set: { beachVenue: 'Volcanic black-sand', beachOutfit: 'square-neck one-piece', beachAction: 'Emerging' } },
    { id: 'beach_cabana_golden', title: 'Cabana Linen Afternoon', badge: 'Resort', desc: 'Sheer billowing curtains, caramel plunge maillot & honey sun', ratio: '4:5', hairMoisture: 'damp', set: { beachVenue: 'cabanas', beachOutfit: 'caramel plunge', beachAction: 'Lounging' } },
    { id: 'beach_goa_monsoon', title: 'Monsoon Palm Twilight', badge: 'Twilight', desc: 'Warm silver-gold surf twilight, cream crochet knit & bare feet', ratio: '3:4', hairMoisture: 'wet', set: { beachVenue: 'Goan monsoon', beachOutfit: 'Hand-crocheted', beachAction: 'wet shoreline' } }
  ];

  function buildPrompt(ctx) {
    const { values, checkState, el, getWardrobeMode, getMoisture, getCustomDirection, getExtraNegative } = ctx;
    const hairMoisture = getMoisture();
    const wardrobeMode = getWardrobeMode();
    const numMode = values.numImages?.text || 'single';
    const rp = window.AfterglowRefPicker;
    const veilRaw = values.beachHairFaceCoverage?.label || '';
    const veilTier = parseVeilTier(veilRaw);
    const obfuscObj = values.beachFaceObfuscMode || faceObfuscModeOpts[0];
    const obfuscMode = obfuscObj.text || 'none';
    const isHidden = ['65_70', '80_85', '95_100'].includes(veilTier) || (obfuscMode !== 'none' && obfuscMode !== 'hair_veil');
    const refDir = rp ? rp.getPromptDirectives({ studio: 'beach_resort', veilTier, obfuscMode, hideEyes: isHidden }) : null;
    const isAiFace = !!(refDir && refDir.isAiFace);
    const cleanAi = (s) => isAiFace ? sanitizeForAiFace(neutralizeHeritageForAiFace(s || '')) : (s || '');
    const hideWrap = (s) => isHidden ? sanitizeHiddenFaceText(s, true, veilTier, obfuscMode) : s;

    const ov = (numMode === 'collage' && window.AfterglowCollages?.getOverlapOverrides)
      ? window.AfterglowCollages.getOverlapOverrides({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey)
      : {};

    const hairLabel = ov.hairLabel || (rp?.isFeatureInherited('haircut') ? '📷 From Ref Photo' : (values.beachHair?.label || ''));
    let hairText = ov.hairDesc
      ? `${ov.hairLabel} (${ov.hairDesc})`
      : (rp?.isFeatureInherited('haircut')
        ? rp.getInheritedFieldText('haircut')
        : (values.beachHair?.text || 'effortless salt-tousled hair'));
    hairText = hideWrap(cleanAi(sanitizeHairForVeil(hairText, veilTier)));

    let outfitText = '';
    if (ov.outfitDesc) {
      outfitText = ov.outfitDesc;
    } else if (rp?.isFeatureInherited('wardrobe')) {
      outfitText = rp.getInheritedFieldText('wardrobe');
    } else if (wardrobeMode === 'separates') {
      const topT = values.topPiece?.text || 'knotted linen resort shirt';
      const botT = values.bottomPiece?.text || 'breezy linen drawstring shorts';
      const midT = values.midriffStyling?.text || 'relaxed sun-kissed waist reveal';
      outfitText = `coastal separates pairing: ${topT} with ${botT} (${midT})`;
    } else {
      outfitText = values.beachOutfit?.text || 'sculpted terracotta matte bikini';
    }
    outfitText = cleanAi(outfitText);

    const skinStateT = hideWrap(cleanAi(values.beachSkinState?.text || 'glistening water droplets and real sun-warmed skin micro-pores'));
    const accessoryT = hideWrap(cleanAi(values.beachAccessory?.text || 'delicate gold beach jewelry'));
    const venueT = hideWrap(cleanAi(values.beachVenue?.text || 'Aegean infinity pool'));
    const actionT = hideWrap(cleanAi(values.beachAction?.text || 'relaxed poolside poise'));
    const vibeT = hideWrap(cleanAi(values.beachVibe?.text || 'effortless coastal luxury'));

    const exprT = isHidden
      ? 'face concealed per selected veil/privacy setting'
      : (isAiFace
        ? 'relaxed sunlit composure with neutral calm lips'
        : cleanAi(rp?.resolveEffectiveExpression ? rp.resolveEffectiveExpression(values.beachExpression?.text || '') : (values.beachExpression?.text || 'warm sunlit candid mood')));

    const hairArch = detectHairArchitecture(values.beachHair, hairText);
    const veilRule = getVeilRule(veilTier, hairArch);
    const obfClause = buildObfuscClause(obfuscMode, hairArch, {});

    const lines = [];
    if (numMode === 'collage') {
      lines.push(isAiFace ? `${refDir.headerPrefix} · 2×2 EDITORIAL RESORT & BEACH COLLAGE` : '2×2 EDITORIAL RESORT & BEACH COLLAGE · COASTAL & SWIMWEAR STUDIO');
    } else {
      lines.push(isAiFace ? `${refDir.headerPrefix} · COASTAL & RESORT EDITORIAL` : 'SUN-DRENCHED COASTAL & RESORT PHOTOGRAPHY · BEACH & SWIMWEAR STUDIO');
    }
    if (refDir?.frontLoadedSubject) lines.push('', refDir.frontLoadedSubject);
    if (refDir?.primaryBullets?.length) {
      lines.push('');
      refDir.primaryBullets.forEach(b => lines.push(b));
    }

    lines.push('', 'COASTAL SUBJECT, HAIR & WATER PHYSICS:');
    lines.push(`• Hairstyle & Movement: ${hairText}`);
    if (hairMoisture === 'wet') lines.push('• Pool-Soaked Wet Hair Physics: Freshly submerged wet hair slicking naturally across temples and collarbone with heavy water-darkened locks and crystal water droplets.');
    else if (hairMoisture === 'damp') lines.push('• Damp Salt-Mist Hair Physics: Post-swim damp ocean-kissed strands drying softly in coastal wind with natural texture separation.');
    else lines.push('• Sun-Dried Coastal Hair: Warm dry windblown hair catching backlit golden sunbeams.');
    if (veilRule?.primary) lines.push(veilRule.primary);
    if (veilRule?.strict) lines.push(`• Veil & Hair Coverage: ${veilRule.strict}`);
    if (obfClause) lines.push(`• Privacy & Obfuscation Direction: ${obfClause}`);
    lines.push(`• Skin & Water Realism: ${skinStateT}.`);
    lines.push(`• Swimwear & Resort Styling: ${outfitText}; ${accessoryT}${ov.glassesDesc ? '; Eyewear: ' + ov.glassesDesc : ''}.`);

    lines.push('', 'VENUE, ACTION & OPTICS:');
    lines.push(`• Coastal Setting & Time: ${venueT}, ${values.beachTime?.text || 'golden hour sun'}.`);
    lines.push(`• Pose & Vibe: ${actionT}; ${exprT}; ${vibeT}.`);
    lines.push(`• Light & Film Camera: ${values.beachLighting?.text || 'warm golden coastal bounce'}, ${values.beachFraming?.text || 'medium-full editorial portrait'}, ${values.beachAngle?.text || 'eye-level lens'}, ${values.beachLens?.text || '50mm f/1.8 prime'}, ${values.aspect?.text || '3:4 portrait'}, authentic 35mm film grain.`);

    if (numMode === 'collage' && window.AfterglowCollages) {
      const panels = window.AfterglowCollages.getResolvedPanels('beach_resort', col.packKey, col.gridLayout) || [];
      lines.push('', `2×2 RESORT SERIES COLLAGE (${col.gridLayout.toUpperCase()}):`);
      panels.forEach(pl => lines.push('• ' + cleanAi(pl)));
      const ovC = window.AfterglowCollages.getOverlapLookClause?.({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey);
      if (ovC) lines.push(ovC);
      if (window.AfterglowCollages.getContinuityLockClause) lines.push(window.AfterglowCollages.getContinuityLockClause(col.lockHair, col.lockOutfit));
      const bustC = window.AfterglowCollages.getBustFramingClause?.(col.hideBust);
      if (bustC) lines.push(bustC);
    }

    if (getCustomDirection().trim()) lines.push('', `Additional Creative Direction: ${getCustomDirection().trim()}`);
    if (isAiFace && refDir?.closingMandate) lines.push('', refDir.closingMandate);

    const negs = ['plastic bronze spray tan, waxy CGI skin, artificial neon ocean water, distorted hands or feet, six toes, floating swimwear', ...R.getAntiAiNegatives({ isAiFace, moisture: hairMoisture })];
    lines.push('', 'REALISM & SAFEGUARDS:');
    if (checkState.identity && !isAiFace) lines.push('• Identity Preservation: Keep exact facial identity, bone structure, and natural body proportions from the reference photo.');
    lines.push('• ' + R.getBodyProportionBullet({ isAiFace }));
    if (checkState.waterSkin) lines.push('• ' + R.getSkinRealismBullet());
    if (checkState.horizon) { lines.push('• Horizon & Shadow Lock: Keep ocean/pool horizon strictly level with physically coherent sun shadows.'); negs.push('warped horizon line, tilted ocean'); }
    if (checkState.hairPhysics) lines.push('• ' + R.getHairRealismBullet({ moisture: hairMoisture }));
    lines.push('• ' + R.getDocumentaryPhotoBullet());
    if (checkState.noWatermark) negs.push('watermarks, resort signage, text overlays, brand logos');
    if (refDir?.negativeAdditions) negs.push(...refDir.negativeAdditions);
    if (hairMoisture === 'wet') negs.push('dry hair, fluffy blown-out dry volume');
    else if (hairMoisture === 'damp') negs.push('bone-dry crisp hair');
    else negs.push('soaked dripping hair');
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

    const moistMap = { dry: 'Sun-Dried', damp: 'Damp Salt-Mist', wet: 'Pool-Soaked Wet' };
    const summaryTags = [
      { label: 'Venue', value: values.beachVenue?.label || '' },
      { label: 'Action', value: values.beachAction?.label || '' },
      { label: 'Moisture', value: moistMap[hairMoisture] || 'Damp' },
      { label: 'Haircut', value: hairLabel },
      { label: 'Mode', value: isCollage ? '2×2 Resort Collage' : 'Single Shot' }
    ];
    const fieldStatus = {};
    const mark = (id, status, reason, source, extra) => { if (ctx.fields?.[id]) fieldStatus[id] = extra ? { status, reason, source, ...extra } : { status, reason, source }; };
    if (wardrobeMode === 'separates') {
      mark('beachOutfit', 'ignored', 'Separates mode active', 'wardrobe');
      mark('beachOutfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
    } else {
      ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
    }
    if (isCollage) {
      mark('beachAction', 'rewritten', 'Panel-driven in Collage Director', 'collage', { targetSection: 'finish' });
      if (col.overlapHair && col.hairKey !== 'keep') {
        const effLbl = ov.hairLabel || window.AfterglowCollages?.COLLAGE_UPLOADED_HAIRS?.[col.hairKey]?.label || col.hairKey;
        ['beachHair', 'beachHairCategory'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Haircut selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.overlapOutfit && col.outfitKey !== 'keep') {
        const effLbl = window.AfterglowCollages?.COLLAGE_UPLOADED_OUTFITS?.[col.outfitKey]?.label || col.outfitKey;
        ['beachOutfit', 'beachOutfitCategory', 'topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Outfit selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.overlapGlasses && col.glassesKey !== 'keep') {
        const effLbl = window.AfterglowCollages?.COLLAGE_UPLOADED_GLASSES?.[col.glassesKey]?.label || col.glassesKey;
        mark('beachAccessory', 'rewritten', 'Combined with Collage Glasses selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' });
      }
      if (col.hideBust) mark('beachCamera', 'rewritten', 'Modest above-collarbone crop (Hide Bust)', 'collage', { targetSection: 'finish' });
    }
    if (fieldStatus.beachHair?.status !== 'overridden') {
      if (hairMoisture === 'wet') mark('beachHair', 'rewritten', 'Pool-soaked wet hair physics applied', 'moisture');
      else if (hairMoisture === 'damp') mark('beachHair', 'rewritten', 'Damp sea-spray texture applied', 'moisture');
    }
    if (veilTier === '80_85' || veilTier === '95_100') {
      mark('beachExpression', 'ignored', `Occluded by ${veilTier.replace('_', '–')}% Hair Veil`, 'veil');
    }
    if (window.AfterglowRefPicker?.isFieldLocked) {
      Object.keys(ctx.fields || {}).forEach(id => {
        if (window.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
      });
    }
    return { text: lines.join('\n').replace(/\n{3,}/g, '\n\n'), wordCountSuffix: 'Beach & Resort', summaryTags, fieldStatus };
  }

  function mountCollageIfNeeded(host, ctx) {
    if (ctx.val('numImages') === 'collage' && window.AfterglowCollages) {
      const slot = ctx.el('finishCollageDirectorWrap') || host;
      slot.appendChild(window.AfterglowCollages.renderStudioCollageCard({
        studio: 'beach_resort', ...col,
        onChange: (next) => { Object.assign(col, next); ctx.renderFields(); ctx.buildPrompt(); }
      }));
    }
  }

  window.AfterglowEngine.createStudio({
    id: 'beach_resort',
    studioLabel: 'Beach & Resort',
    globalName: 'AfterglowBeachResort',
    storageKey: 'afterglow_beach_resort_v1',
    historyKey: 'afterglow_beach_resort_hist_v1',
    exportSlug: 'beach-resort',
    downloadFilename: 'afterglow-beach-resort-prompt.txt',
    defaultRatio: '3:4',
    defaultMoisture: 'damp',
    ratios: ['9:16', '4:5', '3:4', '1:1', '16:9'],
    modeToggle: { idA: 'btnSingleMode', labelA: 'Single shot', idB: 'btnLookbookMode', labelB: '✦ 2×2 Resort Series' },
    refSectionId: 'beachPhysiqueSec',
    moistureSectionId: 'beachPhysiqueSec',
    moistureAfterFieldId: 'beachHairFaceCoverage',
    wardrobeSeparates: {
      sectionId: 'beachWardrobeSec',
      ensembleId: 'btnBeachEnsemble',
      ensembleLabel: '👙 Swim & Resortwear',
      separatesId: 'btnBeachSeparates',
      separatesLabel: '👚 Two-Piece Separates',
      ensembleFields: ['beachOutfitCategory', 'beachOutfit'],
      desc: 'Select curated swim & resortwear ensembles or build custom coastal separates.'
    },
    sections,
    fields,
    formatCat: (c) => CATS[c] || (c.charAt(0).toUpperCase() + c.slice(1)),
    getItemCategory: D.getItemCategory,
    starterPresets,
    finishChecks: [
      { id: 'identity', label: 'Preserve Reference Model Identity', checked: true },
      { id: 'waterSkin', label: 'Real Water Caustics & Natural Skin Droplets', checked: true },
      { id: 'horizon', label: 'True Level Ocean Horizon & Natural Shadows', checked: true },
      { id: 'hairPhysics', label: 'Authentic Salt-Mist & Pool-Soaked Hair', checked: true },
      { id: 'noWatermark', label: 'Zero Watermarks or Resort Signage', checked: true }
    ],
    finishConfig: {
      hideDetailLevel: true,
      customDirLabel: 'Additional Creative Direction',
      customDirPlaceholder: 'e.g., vintage glass Aperol spritz on stone table, drifting silk scarf…',
      negLabel: 'Extra Exclusions (Negative)',
      negPlaceholder: 'e.g., neon saturated sky, plastic inflatable props, crowds…'
    },
    rerenderFieldIds: new Set(['numImages']),
    serializeState: () => ({ col }),
    deserializeState: (o) => { if (o.col) Object.assign(col, o.col); },
    onReset: () => Object.assign(col, { gridLayout: '2x2', packKey: 'beach_solo_infinity_edge_2x2', hideBust: false, lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false, overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames' }),
    renderSpecialSection: (secId, host, ctx) => {
      if (secId === 'finish') mountCollageIfNeeded(host, ctx);
    },
    buildPrompt,
    onInit: (api, ctx) => {
      ctx.el('btnSingleMode')?.addEventListener('click', () => { ctx.values.numImages = beachOutputFormats[0]; ctx.renderFields(); ctx.buildPrompt(); });
      ctx.el('btnLookbookMode')?.addEventListener('click', () => { ctx.values.numImages = beachOutputFormats[1]; ctx.renderFields(); ctx.buildPrompt(); });
    },
    extraApi: (ctx) => ({
      saveCustomBeachPreset: (n) => window.AfterglowEngine.getStudio('beach_resort').saveCustomPreset(n),
      deleteCustomPreset: (id) => { const list = ctx.getCustomPresets(); const i = list.findIndex(p => p.id === id); if (i >= 0) { list.splice(i, 1); ctx.save(); ctx.renderPresets(); } },
      exportBeachPresets: (n) => window.AfterglowEngine.getStudio('beach_resort').exportPresets(n),
      importBeachPresetsFromData: (d) => window.AfterglowEngine.getStudio('beach_resort').importPresetsFromData(d),
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts
    })
  });
})();
