(function () {
  'use strict';
  const D = window.AfterglowDatasets;
  const V = window.AfterglowVeil;
  const R = window.AfterglowRealism;
  const { O, expandOpts, HAIR_FAMILIES, hair, hairFaceCoverageOpts, TOP_FAMILIES, topPieces, BOTTOM_FAMILIES, bottomPieces, midriffStylings, faceObfuscModeOpts } = D;
  const { parseVeilTier, detectHairArchitecture, getVeilRule, sanitizeMakeupForVeil, sanitizeHiddenFaceText, dedupeNegatives, buildObfuscClause, getObfuscNegatives, sanitizeForAiFace, neutralizeHeritageForAiFace } = V;

  const CATS = {
    vanity: '✨ Vanity & Bulbs', macro: '🔍 Macro & Close-Up', portrait: '👤 Eye-Level & Portraits', spa: '🧖 Spa Table & Reclining', wide: '🎬 Wide & Backstage',
    mua: '💄 MUA Application', skincare: '✨ Skincare & Serums', spa_ritual: '🧖 Spa Rituals & Steam', hair_prep: '✂️ Hair Prep & Blowout', artist: '🖌️ Artist Touch', solo: '💄 Solo Vanity',
    ritual: '🧘 Mindful Ritual', hustle: '⚡ Backstage Energy', steam: '🧖 Steam Sanctuary', crisp: '✨ Crisp Clarity', plume: '💨 Facial Mist Plumes', dense: '☁️ Dense Mist Sanctuary',
    clip: '📎 Sectioning Clips', band: '🎀 Headbands & Wraps', wrap: '🧖 Spa Turban / Wraps', natural: '✨ Natural Uncovered', robe: '👘 Silk Robes', lounge: '🧶 Loungewear & Slips',
    upright: '🧍 Seated & Vanity', reclined: '🛋️ Reclined & Cushioned', side: '🔄 Side & Profile', concealed: '🙈 Turned Away',
    serene: '😌 Serene & Blissful', poised: '🎯 Calm Poise', smile: '😊 Subtle Smirk & Smile',
    glass: '💎 Glass-Skin Radiance', tint: '💄 Lip Tint & Velvet', bold: '💋 Statement Lip', bare: '✨ Bare Hydrated', clean: '👁️ Bare Lashes & Gloss', liner: '🖋️ Precision Tightliner',
    daylight: '☀️ Soft North Daylight', candle: '🕯️ Candlelit Ambience', studio: '📸 Beauty-Dish & Flash', portra: '🎞️ Kodak Portra 400', digital: '💎 Medium-Format RAW', cinestill: '🎬 Cinestill Warm Halation'
  };

  const prepLocationCategories = [
    O('✦ All Vanity & Spa Settings (25 options)', 'all'), O('💡 Backstage Dressing Rooms & Vanity Stations (6 options)', 'vanity'),
    O('🌿 Luxury Facial Spas & Thermal Suites (7 options)', 'spa'), O('☀️ Sunlit Apartments, Marble Baths & Suites (6 options)', 'bath'),
    O('🏛️ Heritage Bridal Suites & Velvet Lounges (6 options)', 'heritage')
  ];

  const prepLocations = expandOpts([
    ['Paris Fashion Week backstage vanity framed with warm Edison bulbs', 'an authentic backstage dressing room vanity counter illuminated by warm circular Edison bulbs, cluttered tastefully with open eyeshadow palettes, sable brushes in leather cups, atomizers, and blurred wardrobe racks behind', 'vanity'],
    ['Minimalist marble makeup artist atelier with sleek leather chair', 'a high-end studio makeup atelier featuring a tall reclining black leather hydraulic makeup chair, white Calacatta marble counter, illuminated frameless halo mirror panel, and chrome trays of artist tools', 'vanity'],
    ['Boutique celebrity trailer vanity with brushed aluminum tool cases', 'an intimate production vanity trailer with brushed aluminum train cases opened neatly, warm tungsten sconce glow, soft velvet stool, and crisp cotton towels', 'vanity'],
    ['Dark walnut vanity desk in dim hotel suite before evening gala', 'an atmospheric luxury hotel suite dressing table in dark walnut wood, moody warm brass table lamps, cut crystal perfume bottles, and heavy drapery in soft focus', 'vanity'],
    ['Soho industrial loft prep corner by oversized tall loft window', 'a sunlit Soho loft makeup station positioned right beside industrial black steel-framed windows, casting soft directional morning light across brushes, serum bottles, and linen curtains', 'vanity'],
    ['Velvet theater dressing nook with chrome swivel vanity stool', 'an intimate backstage dressing nook with deep plum velvet curtains, chrome swivel makeup stool, and warm golden practical vanity lighting', 'vanity'],
    ['Seoul minimalist glass-skin facial cabin with warm diffused cove glow', 'an ultra-serene Seoul facial treatment cabin featuring warm beige plaster walls, plush cream linen heated facial bed, ceramic bowls of botanical serums, and diffused amber architectural cove lighting', 'spa'],
    ['Volcanic basalt thermal spa suite with rising eucalyptus steam', 'an atmospheric private thermal spa room clad in dark textured basalt stone, subtle plumes of warm herbal facial steam drifting through backlight, and folded dark organic cotton towels', 'spa'],
    ['Kyoto hinoki cedarwood holistic facial room with paper shoji screens', 'a peaceful Kyoto holistics cabin paneled in pale aromatic hinoki cypress wood, diffused daylight filtering through shoji rice-paper screens, ceramic oil warmers, and bamboo trays', 'spa'],
    ['Private Mediterranean stone hammam treatment alcove with marble plinth', 'an authentic stone treatment alcove with warm cream travertine heated marble slabs, hammered brass water bowls, olive-oil vials, and dappled skylight sunbeams', 'spa'],
    ['Luxury botanical cryo-facial conservatory with misty fern foliage', 'an airy glass spa treatment room surrounded by tropical indoor ferns and monstera leaves, plush white spa table, frosted crystal cryo-globes resting on ice', 'spa'],
    ['Five-star resort spa cabana beside calm infinity pool at dusk', 'a breezy luxury resort spa pavilion with sheer cream billowing linen curtains, dark teak wood treatment lounger, glowing candles in hurricane glass, and soft twilight reflection', 'spa'],
    ['Luxury athletic club wellness suite & herbal steam lounge', 'a serene private athletic club wellness suite with Scandinavian cedar paneling, chilled eucalyptus towels, soft ambient under-bench glow, and delicate rising herbal steam', 'spa'],
    ['Rain-streaked master marble bathroom vanity at quiet twilight', 'an opulent pale veined Carrara marble master bathroom bathed in moody warm sconce glow, delicate condensation haze near brass faucets, and crisp folded waffle towels', 'bath'],
    ['Sun-drenched whitewashed Parisian bath with vintage gold vanity mirror', 'a sun-drenched Haussmann apartment bathroom with carved wainscoting, freestanding soaking tub softly blurred in background, travertine vanity ledge, and crisp French daylight', 'bath'],
    ['Bright modern sea-facing Mumbai suite dressing ledge at golden hour', 'a contemporary sea-facing luxury apartment dressing counter glowing in warm late-afternoon golden light, alabaster skincare jars, and soft sheer curtains', 'bath'],
    ['Minimalist brutalist concrete bathroom with overhead diffused skylight', 'an architectural minimalist concrete bathroom flooded with clean overhead natural skylight, matte black fixtures, folded stone-grey linen robes, and sculptural shadow play', 'bath'],
    ['Cosy sunlit bedroom morning skincare nook on crisp white linen', 'an intimate sun-washed bedroom corner with rumpled white organic linen sheets, a handheld silver compact, glass dropper serum bottle, and golden morning sunbeams', 'bath'],
    ['Private teak dressing room bathed in soft cloudy north daylight', 'an organized private walnut and teak dressing suite flooded with soft overcast north window light, displaying velvet trays of lipsticks, perfume flacons, and silk robes', 'bath'],
    ['Rajasthani heritage palace jharokha dressing chamber with brass lamps', 'an exquisite restored Rajasthan heritage dressing chamber with carved sandstone archways, antique inlaid vanity mirror frame, silver rosewater sprinklers, and warm brass diya glow', 'heritage'],
    ['Art Deco velvet vanity salon with curved fluted glass dividers', 'a glamorous 1930s Art Deco vanity lounge featuring curved fluted champagne glass dividers, brushed brass light fixtures, dark rosewood console, and ruby velvet seating', 'heritage'],
    ['Chettinad teakwood heritage verandah bridal prep alcove', 'a tranquil heritage mansion inner verandah with carved Burma teak pillars, colorful Athangudi floor tiles, brass trays with jasmine flowers and organic ubtan', 'heritage'],
    ['Opulent Venetian palazzo boudoir with soft chandelier bounce', 'an intimate Venetian palazzo dressing room with lime-plastered fresco tones, antique gilt stool, linen drapery, and luminous northern window light', 'heritage'],
    ['Moody speakeasy emerald velvet powder room with amber bulbs', 'a decadent jewel-toned emerald velvet powder room lit by warm amber filament bulbs, fluted marble pedestal basin, and vintage crystal atomizers', 'heritage'],
    ['Intimate Kashmir carved walnut vanity suite overlooking misty morning', 'a richly textured Kashmiri walnut woodwork dressing nook with intricate lattice screens softening the diffused misty dawn daylight', 'heritage']
  ]);

  const prepAtmospheres = expandOpts([
    ['⚡ Backstage · Energetic backstage pre-shoot hustle', 'electric behind-the-scenes backstage energy minutes before stepping onto set', 'hustle'],
    ['⚡ Backstage · Candid unscripted getting-ready moment', 'spontaneous getting-ready slice-of-life warmth captured mid-motion', 'hustle'],
    ['🧘 Intimate Ritual · Calm, intimate personal ritual', 'quiet, unhurried personal beauty ritual energy with zero stiff posing', 'ritual'],
    ['🧘 Intimate Ritual · Golden-hour slow luxury indulgence', 'slow, luminous late-afternoon indulgence soaked in golden ambient warmth', 'ritual'],
    ['🧖 Spa Serenity · Deeply tranquil steam-warmed spa serenity', 'deeply serene, warm, humid spa atmosphere with tranquil breathing rhythm', 'steam'],
    ['🕯️ Nocturnal Sanctuary · Candlelit late-evening unwind hush', 'hushed after-hours stillness lit by flickering amber tapers and warm linen shadows', 'steam'],
    ['🌧️ Monsoon Cozy · Rain-streaked window sanctuary warmth', 'cool misty monsoon rain outside contrasting against a cozy aromatic indoor prep suite', 'ritual'],
    ['🌸 Bridal Morning · Soft heirloom morning anticipation', 'tender unhurried bridal-morning calm scented with fresh jasmine and sunlight across brass trays', 'ritual'],
    ['💎 Clinical Luxury · Crisp quiet Swiss-spa precision calm', 'immaculate serene skin-clinic minimalism with hushed spotless surfaces and focused calm', 'ritual'],
    ['☀️ Sunlit Riviera · Airy morning breeze & citrus freshness', 'bright unhurried coastal morning energy with billowing sheer linen and clean daylight', 'hustle']
  ]);

  const prepSteamDensities = expandOpts([
    ['✨ Crisp Air · Crisp Ambient Air (No Mist)', 'crisp ambient air with clean optical clarity and zero ambient steam mist', 'crisp'],
    ['💨 Mist Plumes · Delicate Facial Mist Plumes', 'delicate plumes of fine translucent hydrosol steam floating softly in the air, catching soft directional rim light', 'plume'],
    ['☁️ Steam Sanctuary · Dense Steam Sanctuary / Condensation', 'warm, deeply humid spa steam atmosphere with soft mist haze diffusing the background and subtle condensation droplets on polished marble surfaces', 'dense'],
    ['🌿 Herbal Vapor · Aromatic Eucalyptus Steam Ribbon', 'curling ribbons of soft herbal vapor rising gently past warm brass bowls and jawline contours', 'plume'],
    ['💧 Fresh Dew · Fine Backlit Atomizer Spritz Cloud', 'a crisp burst of micro-droplet hydrosol mist suspended momentarily in directional morning light', 'plume'],
    ['✨ Fogged Glass · Softly Misted Mirror Edge & Clear Face', 'subtle condensation halo blooming along the outer mirror frame while skin pores and eyes stay razor-sharp', 'dense']
  ]);

  const prepHairHolds = expandOpts([
    ['✦ Natural · Uncovered & natural (no clips or bands — pure chosen haircut)', 'hair worn completely uncovered without clips or bands so her selected haircut silhouette frames her face organically', 'natural'],
    ['🎀 Spa Headband · Plush cream spa velcro headband lifting hairline cleanly', 'a plush soft cream terry-cotton spa headband worn snugly across the crown hairline, holding front hair cleanly off her forehead and ears while letting the back haircut lengths rest naturally', 'band'],
    ['🎀 Spa Headband · Sleek satin wrap headband with loose wispy temple tendrils', 'a lustrous champagne silk spa band tied softly over the crown with a few fine organic wispy tendrils escaping gracefully around the ears', 'band'],
    ['📎 Sectioning Clips · Matte black duckbill sectioning clips pinning front wings back', 'two matte black creaseless duckbill sectioning clips slid cleanly into the temples to hold her front strands back off her cheekbones while preserving the rest of the haircut shape', 'clip'],
    ['📎 Sectioning Clips · Claw clip twist loosely catching mid-lengths off collarbone', 'a dark tortoiseshell claw clip gathering the bulk gently at the occipital crown while delicate front layers frame her jawline freely', 'clip'],
    ['🧖 Spa Turban · Waffle-weave cotton spa hair wrap with damp nape wisps', 'a neatly wrapped cream waffle-cotton post-wash hair turban leaving fine damp wisps along her temples, ears, and nape', 'wrap']
  ]);

  const PREP_OUTFIT_FAMILIES = [
    O('✦ All Robes, Wraps & Spa Apparel (23 options)', 'all'), O('👘 Silk & Satin Dressing Robes (7 options)', 'robe'),
    O('🧖‍♀️ Strapless Spa Towel Wraps & Bandeaus (6 options)', 'wrap'), O('🧶 Bare-Shoulder Slip Camis & Loungewear (10 options)', 'lounge')
  ];

  const prepEnsembles = expandOpts([
    ['Champagne mulberry silk kimono robe tied loosely at waist', 'a fluid champagne mulberry silk kimono dressing robe belted loosely at the waist with relaxed V-neckline revealing bare collarbones and upper shoulders', 'robe'],
    ['Deep espresso liquid-satin wrap robe slipped slightly off shoulder', 'a rich espresso liquid-satin dressing robe draping softly and slipping slightly off one bare shoulder to expose her collarbone and neck', 'robe'],
    ['Blush pink piping silk pajama shirt worn effortlessly unbuttoned at collar', 'a tailored dusty-blush silk prep pajama set with contrast ivory piping and top two buttons undone along the throat', 'robe'],
    ['Crisp white organic cotton kimono spa robe with wide sleeves', 'a fresh crisp white organic waffle-cotton kimono robe tied loosely, sleeves pushed cleanly above the forearms', 'robe'],
    ['Midnight black sheer chiffon dressing gown over minimalist silk cami', 'a sheer black silk chiffon prep robe layered cleanly over a minimalist delicate satin camisole', 'robe'],
    ['Emerald jewel-tone satin bridal prep robe with clean draping', 'a deep emerald satin prep robe with flowing draped sleeves and bare neckline framing jewelry and skin glow', 'robe'],
    ['Full-coverage plush waffle-knit spa bathrobe with shawl collar and tie belt', 'a heavy plush white cotton waffle-knit spa bathrobe with a cozy shawl collar, full-length sleeves, and securely tied fabric sash providing comfortable full coverage', 'robe'],
    ['Strapless cream cotton spa towel wrap fastened above bust (bare shoulders)', 'a thick plush cream organic cotton spa wrap fastened cleanly straight across the upper bust, leaving neck, collarbones, shoulders, and back completely bare for facial skincare', 'wrap'],
    ['Minimalist black seamless strapless spa tube bandeau', 'a matte black seamless stretch spa tube bandeau hugging cleanly across the chest with completely unobstructed neck and collarbone canvas', 'wrap'],
    ['Charcoal stone-washed linen spa wrap with bare upper decolletage', 'a breathable charcoal stone-washed linen treatment wrap tucked neatly above the chest leaving bare shoulders and radiant hydrated skin visible', 'wrap'],
    ['Soft oat ribbed knit strapless aesthetician prep band + linen drape', 'a soft oat-beige ribbed knit strapless spa chest band paired with a crisp draped linen lap sheet', 'wrap'],
    ['Clean white hotel terry spa sarong wrap with crisp folded top edge', 'a crisp snow-white thick terry cotton spa chest wrap leaving collarbones, throat, and arms cleanly open to mist and warm steam', 'wrap'],
    ['Warm terracotta waffle-knit strapless spa bandeau', 'a warm terracotta waffle-weave cotton strapless prep bandeau framing Indian skin undertones cleanly across open shoulders', 'wrap'],
    ['Ultra-thin black silk bias-cut spaghetti-strap camisole slip', 'a delicate matte-sheen black silk slip camisole with hairline spaghetti straps and fluid cowl neckline exposing collarbones', 'lounge'],
    ['Ivory ribbed cotton square-neck lounge tank top', 'a clean ivory finely ribbed cotton fitted tank top with wide square neckline showing decolletage naturally', 'lounge'],
    ['Oversized crisp white men-tailored cotton shirt draped off one shoulder', 'an oversized unbuttoned white cotton poplin shirt draped casually off one shoulder over a minimalist bralette', 'lounge'],
    ['Pearl-grey cashmere knit off-shoulder lounge sweater', 'a plush featherlight pearl-grey cashmere sweater slipped gracefully off one shoulder to reveal smooth skin glow', 'lounge'],
    ['Delicate chocolate-brown satin lace-trim bralette & silk shorts', 'an understated dark chocolate mulberry silk camisole trimmed subtly with fine matte lace along the neckline', 'lounge'],
    ['Minimalist olive ribbed racerback crop singlet', 'a sporty minimalist olive ribbed cotton racerback crop singlet showcasing natural shoulder contour and clean collarbone shadow', 'lounge'],
    ['Cream waffle-knit button henley left softly open at collarbone', 'a soft cream waffle-knit cotton henley top with small mother-of-pearl buttons undone gently at the throat', 'lounge'],
    ['Warm sand linen slip dress with narrow delicate straps', 'a breathable sand-toned raw linen slip dress with slim shoulder straps and soft organic skin drape', 'lounge'],
    ['Cozy long-sleeve cotton fleece loungewear set in heather grey', 'a comfortable long-sleeve heather-grey cotton fleece loungewear set featuring a modest crewneck top and relaxed full-length lounge trousers', 'lounge'],
    ['Modest oversized linen pajama set with button-up shirt and relaxed pants', 'a modest breathable sand-colored linen pajama set with a loose-fitting long-sleeve button-up shirt and straight-leg relaxed trousers', 'lounge']
  ]);

  const prepRitualCategories = [
    O('✦ All Makeup & Spa Rituals (44 options)', 'all'), O('🖌️ Live Makeup Artist Chair (11 options)', 'mua'),
    O('❄️ Glass-Skin Skincare, Serums & Cryo Tools (9 options)', 'skincare'), O('🧖‍♀️ Facial Spa, Steam & Hot Towel (10 options)', 'spa_ritual'),
    O('💆 Hair Prep, Champi & Heat Styling (7 options)', 'hair_prep'), O('💄 Solo Vanity Touch-Up & Mirror Prep (7 options)', 'solo')
  ];

  const prepPhases = expandOpts([
    ['Continuous In-Progress Prep Flow', 'natural unscripted flow mid-session'],
    ['Phase 1: Pre-Cleanse Steam & Hair Sectioning', 'Phase 1 prep stage: pre-treatment skin priming, warm steam misting, and hair sectioning with creaseless clips'],
    ['Phase 2: Active Targeted Treatment Stroke', 'Phase 2 active stage: hands-on precision cosmetic application, cold roller glide, or delicate brush stroke mid-motion'],
    ['Phase 3: Radiant Reveal & Final Moisture Glaze', 'Phase 3 reveal stage: completed skincare infusion, gleaming hydrated skin glaze, and fresh serene composure'],
    ['Phase 4: Setting Mist & Final Mirror Check', 'Phase 4 finishing pause: cooling fine setting spray settling across dewy skin during an effortless mirror glance'],
    ['Transition Pause: Switching Tools & Fresh Towel', 'quiet candid in-between beat resetting tools, blotting excess moisture, and draping a fresh warm towel'],
    ['Deep Rest Interval: Compress & Stillness', 'unhurried restorative pause reclining serenely under cooling eye pads or steaming herbal cloth'],
    ['First-Touch Arrival: Robe Drape & Hair Pin', 'opening arrival moment fastening the plush spa wrap and clipping front tendrils clear of cheekbones']
  ]);

  const prepActions = expandOpts([
    ['Male MUA feathering sharp winged liner with steady pinky rest on cheek', 'a focused male makeup artist resting one steady pinky lightly along her outer cheekbone while drawing a razor-fine jet-black winged eyeliner stroke with a fine angled sable brush', 'mua'],
    ['Male MUA dusting translucent setting powder under eyes with soft fan brush', 'the male makeup artist gently sweeping translucent micro-fine setting powder beneath her lower lash line using a fluffy squirrel-hair tapered brush, fine powder catching backlight faintly', 'mua'],
    ['Male MUA applying glossy berry-nude lip tint with precision studio brush', 'the male makeup artist outlining and filling her gently parted lips with a sleek fine-tip studio lip brush holding rich satin berry-rose pigment', 'mua'],
    ['Male MUA buffing cream blush onto apple of cheek with duo-fiber stippler', 'the male makeup artist blending warm terracotta cream blush organically into the pores of her cheekbone using soft circular stippling brush strokes', 'mua'],
    ['Male MUA misting hydrating setting spray across finished complexion', 'the male makeup artist holding an ultra-fine aerosol mist atomizer ten inches away, enveloping her face in an iridescent backlit veil of settling droplets', 'mua'],
    ['Male MUA pressing damp beauty sponge softly beneath orbital contour', 'the male makeup artist lightly bouncing a soft teardrop blending sponge along her concealer edge and nose bridge while tilting her chin gently', 'mua'],
    ['Male MUA brushing feathery brows upward with clear lamination spoolie', 'the male makeup artist combing her natural brows gently upward with a slender mascara spoolie wand, sculpting airy feather definition without heavy pencil', 'mua'],
    ['Male MUA tapping luminous pearl liquid highlighter along upper cheekbone', 'the male makeup artist tapping tiny drops of champagne glass-skin highlighter cleanly across the high ridge of her cheekbone with his ring fingertip', 'mua'],
    ['Gliding smooth rose-quartz gua sha stone upward along sculpted jawline', 'a contoured rose-quartz gua sha tool gliding gently upward from chin along her oiled jawline, catching glistening botanical serum sheen across visible micro-pores', 'skincare'],
    ['Pressing chilled frosted glass cryo ice globes softly under cheekbones', 'a pair of translucent frosted glass cryo-facial globes pressed lightly across her flushed lower cheekbones with dewy condensation droplets', 'skincare'],
    ['Glass dropper squeezing glistening hyaluronic serum bead onto cheekbone', 'a clear apothecary glass dropper held just above her cheek, releasing one viscous crystal-clear serum bead trailing down naturally onto glowing bare skin', 'skincare'],
    ['Spritzing micro-fine rosewater hydrosol mist from frosted bottle', 'spritzing an ultra-fine botanical rosewater mist upward into warm sunbeams so microscopic glowing mist droplets settle softly across her temples and collarbones', 'skincare'],
    ['24k gold hydrogel under-eye patches catching light beneath clean eyes', 'a pair of shimmering translucent 24k gold hydrogel crescent patches resting snugly beneath her eyes on fresh serum-prepped skin with realistic pore texture across cheeks', 'skincare'],
    ['Peeling back sheer hydrogel bio-cellulose sheet mask halfway off cheek', 'gently peeling one corner of a soaked translucent bio-cellulose hydrogel mask away from her lower jawline to reveal luminous plump drenched skin underneath', 'skincare'],
    ['Gentle orbital lymphatic massage with warm dry-oil fingertips', 'skilled male facialist hands performing featherlight rhythmic upward temple and cheekbone lymphatic drainage sweeps over glistening botanical facial oil', 'skincare'],
    ['Fan brush glazing translucent honey-enzyme glow mask cleanly across cheeks', 'a wide soft synthetic fan brush painting a smooth translucent golden enzyme facial glaze evenly across her cheek contour leaving eyes and lips clear', 'skincare'],
    ['Warm aromatic micro-mist facial steamer billowing gently past profile', 'a fine warm micro-mist ozone facial steamer nozzle casting a luminous backlit cloud of soft hydrating steam across her tranquil closed-eye profile and damp temple wisps', 'spa_ritual'],
    ['Steamed linen hot towel compress pressed soothingly around jawline', 'steaming rolled thick organic cotton facial towels cradled gently under her jaw and temples by an aesthetician’s hands, softening pores with cozy spa warmth', 'spa_ritual'],
    ['Cool silk eye pillow or fresh rosewater cotton pads during deep spa rest', 'serenely reclining back on fresh linen spa bedding with cool dampened rosewater cotton compresses pressed over closed lids while glowing cheeks gleam softly', 'spa_ritual'],
    ['Chilled polished obsidian facial roller tracing cleanly down neck & clavicle', 'rolling a dark polished obsidian facial stone smoothly down the side of her throat and collarbone to drain puffiness over glistening hydrating oil', 'spa_ritual'],
    ['Satin-gloved facialist smoothing warm cream mask edge away with damp sponge', 'a serene aesthetician using two soft dampened round cellulose facial sponges to wipe away soothing cream mask cleanly along her hairline and jaw', 'spa_ritual'],
    ['Deep shoulder & trap tension release massage at spa treatment edge', 'warm scented massage oil gleaming along bare shoulders and upper trapezius as an aesthetician presses slow relaxing thumb tension cleanly beneath her collarbones', 'spa_ritual'],
    ['Leaning slightly forward over vanity self-lining lips with velvet lipstick', 'leaning softly closer toward vanity warmth, holding a sleek brushed-gold lipstick bullet lightly near her parted bottom lip for an effortless solo touch-up', 'solo'],
    ['Self-curling lashes with brushed chrome eyelash curler in morning light', 'holding a precision chrome eyelash curler delicately with relaxed fingers while tilting her chin up slightly in clear morning window light', 'solo'],
    ['Unclipping front matte duckbill hair clip at temple after setting makeup', 'sliding two fingers smoothly up to unclip a dark duckbill sectioning clip beside her temple as fresh front hair layers begin to fall around her cheekbone', 'solo'],
    ['Holding frosted glass mist bottle mid-air refreshing dewy cheek glow', 'resting her chin calmly up while her own hand holds a minimalist glass atomizer bottle spritzing fine hydrated mist droplets over freshly finished skin', 'solo'],
    ['Patting subtle translucent rice powder lightly across T-zone with velour puff', 'lightly pressing a soft cream cotton-velour powder puff along her nose bridge while checking finished sheen effortlessly', 'solo'],
    ['Resting chin lightly in cupped palm at vanity gazing serenely in between steps', 'seated comfortably alone before the illuminated vanity, resting her chin lightly near manicured fingertips in a quiet candid pause', 'solo'],
    ['💆 Champi · Warm Ayurvedic scalp oiling with rhythmic finger kneading', 'the practitioner massaging warm herbal Brahmi and coconut oil deeply into her scalp partings with gentle circular thumb kneading while she relaxes at the vanity with eyes closed', 'hair_prep'],
    ['🧖 Spa Hair · Steaming herbal hot towel turban wrap infusing botanical oils', 'a thick steaming white waffle-weave towel snugly wrapped around her oiled hair like a turban, aromatic steam rising past vanity bulbs while heat locks hydration into roots', 'hair_prep'],
    ['🧖 Spa Hair · Jade Gua Sha comb scraping along hairline and temple meridians', 'the practitioner gently gliding the smooth contoured teeth of a green jade Gua Sha comb along her hairline and temples over glistening botanical hair serum', 'hair_prep'],
    ['💨 Heat Styling · Sleek round-brush blowout lifting crown roots with warm dryer', 'the stylist rotating a round ceramic barrel brush through crown sections under the directed airflow of a pro dryer nozzle, sculpting glossy root volume and soft curtain bangs', 'hair_prep'],
    ['💨 Heat Styling · Curved flat-iron glide beveling face-framing C-curl at jawline', 'the stylist smoothly drawing heated titanium styling plates down face-framing strands, beveling a silky inward C-curve contour cleanly around her cheekbone and chin', 'hair_prep'],
    ['🎀 Updo & Braid · Metal tail comb carving clean center part for sleek low bun', 'the stylist using a fine stainless tail comb to carve a razor-straight center parting before smoothing hair back into an immaculate low chignon with boar-bristle brush', 'hair_prep'],
    ['✨ Artist Touch · Artist brushing translucent setting powder with fluffy kabuki', 'the makeup artist lightly dusting sheer translucent powder under her eyes and along cheekbones with a soft dome brush while steadying her temple', 'mua'],
    ['💄 Artist Touch · Artist lining lip border with sharpened neutral pencil', 'the makeup artist bracing her pinky gently against her chin while tracing a clean natural lip contour with a sharpened rose-nude pencil', 'mua'],
    ['💆 Spa Facial · Cooling ice-globe massage gliding under cheekbones', 'the aesthetician gliding chilled frosted glass facial globes smoothly beneath her cheekbones and jawline for crisp lymphatic glow', 'spa_ritual'],
    ['🧖 Spa Facial · Peeling off glossy hydrogel gold eye patches', 'gently lifting shimmering gold hydrogel under-eye patches away from fresh dewy skin in soft morning vanity light', 'spa_ritual'],
    ['💨 Hair Prep · Diffusing damp natural curls with warm low-speed airflow', 'cupping damp natural curls upward in a wide bowl diffuser attachment to set bouncy, frizz-free spirals', 'hair_prep'],
    ['✨ Solo Vanity · Testing velvet blush warmth on back of hand before dabbing cheeks', 'seated before the warm vanity bulbs tapping cream blush lightly from the back of her hand onto apples of cheeks', 'solo'],
    ['💄 Model as Artist · Female model (MUA) applying matte grooming powder to male client', 'makeup artist role: the adult female model stands attentively beside the vanity chair acting as the skilled MUA, holding one soft wooden-handle powder brush in her right hand to lightly dust translucent anti-shine powder along the seated male client\'s cheekbone with natural focus and effortless beauty', 'mua'],
    ['♨️ Model as Facialist · Female model (aesthetician) pressing steaming herbal towel on male client', 'spa facialist role: the adult female model leans calmly beside the facial bed cradling a steaming folded white cotton herbal towel gently against the seated male client\'s jawline and cheeks while gentle steam wisps rise into soft warm daylight', 'spa_ritual'],
    ['💆 Model as Facialist · Female model (practitioner) performing relaxing champi scalp massage on male client', 'holistic spa role: the adult female model stands poised behind the seated male client performing a soothing warm Ayurvedic champi scalp and temple massage with relaxed rhythmic fingertips and a gentle serene smile', 'spa_ritual'],
    ['💎 Model as Facialist · Female model (aesthetician) gliding jade gua sha along male client\'s jawline', 'skincare craft role: the adult female model leans in gently holding one smooth pale-green jade gua sha stone at a calm 15-degree angle gliding along the reclined male client\'s jawline while steadying skin softly with her opposite fingertips', 'skincare']
  ]);

  const prepPractitioners = expandOpts([
    ['Solo protagonist only (model prepping herself — zero crew)', 'Strictly solitary solo female model prepping herself at the vanity or spa bed with zero makeup artists, aestheticians, or extra hands anywhere in frame', 'solo'],
    ['Male makeup artist attending beside chair (solitary female model rule)', 'A focused male makeup artist (groomed, dark minimalist studio apparel, fully connected arms) stands neatly beside the makeup chair attending to our solitary female model', 'duo'],
    ['Male holistic spa facialist / aesthetician (solitary female model rule)', 'A calm, professional male holistic aesthetician (neutral linen spa tunic, clean steady hands fully connected to arms) conducts the facial treatment beside our solitary female protagonist', 'duo'],
    ['Female bridal/editorial makeup artist leaning gently beside vanity', 'A poised female makeup artist in clean matte black studio attire leaning attentively beside the vanity chair detailing finish touches', 'duo'],
    ['Partner seated behind her watching softly in vanity mirror', 'Her partner standing quietly behind the chair resting hands softly on her shoulders while observing in warm vanity reflection', 'duo'],
    ['Ayurvedic scalp specialist in crisp raw-linen tunic', 'A seasoned holistic practitioner in muted sand raw-linen tunic performing slow traditional warm-oil temple work with steady hands', 'duo'],
    ['Celebrity hairstylist wielding round brush & matte dryer', 'An attentive studio hairstylist in understated monochrome attire sculpting airy volume beside the styling chair', 'duo'],
    ['Discreet hands-only aesthetician crop at frame edge', 'Only a calm aesthetician’s clean manicured hands and linen sleeve cuff entering softly at frame edge to glide tools across skin', 'duo'],
    ['Solo hands-on self-care macro (model’s own fingertips only)', 'Strictly solo framing showcasing only the model’s own relaxed hands applying serum, jade roller, or mist cleanly', 'solo']
  ]);

  const prepSkinFinishes = expandOpts([
    ['Glass-skin dewy serum luminescence + visible real micro-pores', 'high-hydration glass-skin luminescence coated softly in translucent serum glow while preserving authentic facial pores, fine peach fuzz, and natural texture', 'dewy'],
    ['Fresh clean steam-flushed bare skin (zero foundation)', 'fresh bare un-made-up post-steam skin glowing softly with healthy warm rose flush across cheekbones, real pores, and zero heavy foundation', 'natural'],
    ['Satin velvet editorial skin (lightweight breathability)', 'refined natural satin-velvet skin finish that evens tone gently while retaining delicate undereye creases, pores, and authentic freckles', 'matte'],
    ['Crisp candlelit oil-glazed decolletage & dewy cheeks', 'subtle hydrated sheen catching warm light along collarbone hollows, brow bone, and upper cheekbones with completely natural texture', 'dewy'],
    ['Sun-kissed sheer bronzing balm with freckled warmth', 'sheer luminous cream bronzer dusted across cheekbones and nose bridge leaving authentic skin freckles visible', 'natural'],
    ['Cooling botanical hydro-gel mask translucent sheen', 'fresh glassy skincare moisture film glistening delicately across cheekbones before blot and serum press', 'dewy']
  ]);

  const prepPoses = expandOpts([
    ['🧍 Vanity Seated · Seated upright with chin raised 20° catching soft light', 'seated relaxed in the styling chair with her chin raised slightly toward the key light, neck elongated and shoulders dropped loosely', 'upright'],
    ['🧍 Vanity Seated · Leaning elbows lightly on marble vanity resting near chin', 'leaning slightly forward at the vanity counter with forearms propped casually on marble and relaxed open posture', 'upright'],
    ['🧍 Vanity Seated · Sideways looking away — hand raised to temple concealing face', 'turned sideways looking away from the lens with one hand raised lightly near her temple/forehead shielding her facial profile from view while highlighting bare collarbone, hair sheen, and serene ritual context', 'upright'],
    ['🛋️ Reclining · Reclining serenely on plush spa pillow with chest open', 'reclining comfortably at a 35-degree angle against crisp stacked linen pillows on the facial bed, exposing throat and bare collarbones cleanly', 'reclined'],
    ['🔄 Side Profile · Side-profile 3/4 tilt showcasing cheek & hair prep silhouette', 'head angled gracefully in a 3/4 side profile showing jawline curvature, pinned clips or waves, and brush contact along the cheek', 'side'],
    ['🙈 Turned Away · Turned away into soft background — zero direct frontal face view', 'head turned smoothly three-quarters away into the serene suite background so her face remains concealed from the camera while lighting sculpts her jawline perimeter, hair clips/waves, and shoulder drape', 'concealed']
  ]);

  const prepExpressions = expandOpts([
    ['😌 Serene Bliss · Tranquil closed-eyes spa bliss with soft parted lips', 'serene tranquil composure with eyes resting gently shut in blissful relaxation and subtly parted soft lips', 'serene'],
    ['😌 Serene Bliss · Contemplative serene gaze slightly past the lens', 'a gentle, contemplative gaze angled slightly away from the lens with soft natural facial asymmetry', 'serene'],
    ['🎯 Calm Poise · Calm poised stillness holding steady during precision liner', 'calm, composed focus holding her facial muscles comfortably still with quiet effortless grace', 'poised'],
    ['😊 Candid Smile · Soft candid post-prep half-smile & warm eyes', 'an authentic, understated closed-lip half-smile with warm, unforced natural eyes and relaxed cheeks', 'smile'],
    ['😊 Candid Smile · Tiny amused behind-the-scenes smirk', 'a playful tiny smirk during an unscripted backstage pause between makeup steps', 'smile'],
    ['🔥 Sultry Gaze · Heavy-lidded vanity mirror check with parted lips', 'magnetic calm confidence gazing into warm mirror bulbs with softly parted hydrated lips', 'serene'],
    ['😌 Serene Bliss · Peaceful sigh as warm steam mist drifts across skin', 'softly parted breath and dropped shoulders soaking in warm spa stillness', 'serene']
  ]);

  const prepLipLooks = expandOpts([
    ['💎 Hydrated Gloss · Glossed clear hyaluronic peptide lip balm', 'plump bare natural lips glistening softly under clear hydrating peptide balm', 'glass'],
    ['💄 Satin Tint · Muted rosewood velvet satin lip', 'softly diffused rosewood satin pigment pressed organically into natural lip lines', 'tint'],
    ['💄 Satin Tint · Warm chai-terracotta sheer blurred stain', 'modern blurred chai-terracotta stain softened seamlessly at the outer lip border', 'tint'],
    ['💋 Crimson Silk · Classic editorial crimson silk lip', 'crisp, richly pigmented deep crimson lipstick with natural skin contrast', 'bold'],
    ['✨ Bare Lips · Bare hydrated lips cleanly prepped', 'completely natural bare hydrated lips with organic lip grain and gentle sheen', 'bare'],
    ['💎 Hydrated Gloss · Tinted espresso-berry glass lip oil', 'translucent sheer plum-brown gloss catching soft candlelit highlights', 'glass'],
    ['💋 Deep Berry · Smoked oxblood satin evening lip', 'rich muted oxblood lip gently blotted along edges for timeless nocturnal polish', 'bold']
  ]);

  const prepEyeLooks = expandOpts([
    ['👁️ Curled & Glossed · Clean bare curled lashes (fresh skincare focus)', 'freshly curled natural bare eyelashes and naturally brushed un-penciled brows', 'clean'],
    ['👁️ Curled & Glossed · Warm bronzed lid gloss & lifted fluffy brows', 'translucent warm bronze balm across the eyelids paired with airy soap-brushed brows', 'clean'],
    ['🖋️ Liner & Kohl · Razor-thin jet-black winged tightliner', 'a delicate, razor-sharp winged black eyeliner accenting natural eye contour without heavy shadow', 'liner'],
    ['🖋️ Liner & Kohl · Soft smudged kohl waterline editorial gleam', 'understated charcoal-brown smudged kohl softly framing the upper lash line', 'liner'],
    ['✨ Shimmer & Glow · Pearl champagne inner-corner highlight & wispy lash', 'delicate luminous champagne shimmer catching soft studio light at inner corners', 'shimmer'],
    ['🎨 Soft Smoke · Espresso halo shadow crease with feathered outer tail', 'diffused warm taupe-espresso eyeshadow elongating the eye shape organically', 'smoky']
  ]);

  const prepCameras = expandOpts([
    ['✨ Vanity POV · Direct Reflection Framed by Edison Bulbs', 'photographed squarely into the illuminated vanity mirror, framing the client evenly between warm bulb fixtures with soft optical depth', 'vanity'],
    ['✨ Vanity POV · Split-Diopter Model Eyes & Makeup Brushes', 'a split-diopter optical framing keeping both the soft makeup brushes in the extreme foreground and the model\'s expressive eyes in the vanity mirror tack-sharp', 'vanity'],
    ['✨ Vanity Profile · 45° Angle Capturing Profile & Glass', 'a dynamic 45-degree angle capturing both her direct side profile and her serene reflection in the illuminated mirror simultaneously', 'vanity'],
    ['✨ Vanity Angle · Symmetrical Ring-Light Eye Catchlights', 'a centered symmetrical beauty framing shot through a circular ring-light with luminous halo catchlights in her eyes', 'vanity'],
    ['✨ Vanity POV · Over-the-Shoulder Past Vanity Counter', 'an intimate over-the-shoulder perspective looking cleanly past her draped robe shoulder toward the glowing vanity mirror and skincare bottles', 'vanity'],
    ['🔍 Macro · 100mm f/2.8 Extreme Eye, Lash & Spoolie Detail', 'an intimate 100mm f/2.8 macro beauty framing tightly cropped on cheekbone sheen, fine mascara spoolie, and natural iris/lash clarity', 'macro'],
    ['🔍 Macro · Dewy Hydrating Lip Balm & Gloss Application', 'an ultra-close macro detail focused on her plump parted lips as glistening peptide lip balm catches soft studio catchlights', 'macro'],
    ['🔍 Macro · Glistening Facial Serum Bead & Micro-Pores', 'a tight macro close-up capturing a single crystal-clear botanical serum bead trickling down the glowing ridge of her cheekbone over natural skin pores', 'macro'],
    ['🔍 Macro · Rose Quartz Gua Sha Gliding Across Jawline', 'a tactile macro perspective following a curved rose-quartz gua sha stone sculpting upward along her oiled jawline contour', 'macro'],
    ['🔍 Macro · 24k Gold Hydrogel Under-Eye Patch Texture', 'a crisp macro detail shot resolving the shimmering texture of translucent 24k gold crescent patches beneath her serene eyes', 'macro'],
    ['👤 Portrait · 85mm f/1.4 Intimate Chest-Up Vanity Bokeh', 'shot on an 85mm f/1.4 portrait lens at chest-up beauty distance, keeping skin micro-pores, brush bristles, and hair strands razor-sharp against creamy studio bokeh', 'portrait'],
    ['👤 Portrait · 50mm Relaxed Backstage Dressing Nook Candid', 'a classic 50mm natural eye-level portrait capturing relaxed backstage composure and genuine candid beauty between steps', 'portrait'],
    ['👤 Side Profile · Head Tilted Up 20° Bathing in Key Light', 'a clean side profile composition with chin raised 20 degrees, exposing her graceful throat, collarbone, and jawline contour to soft key light', 'portrait'],
    ['👤 3/4 Candid · Hand Resting at Chin Gazing into Soft Light', 'a gentle three-quarter candid portrait showing the model resting her chin near relaxed fingertips, bathed in warm window glow', 'portrait'],
    ['👤 Portrait · Sideways Concealed-Face 3/4 Profile', 'a discreet side-angle 3/4 profile where the model is turned away and her face stays naturally hidden from the lens, centering tactile skincare sheen, hair prep clips, and shoulder lighting', 'portrait'],
    ['🧖 Spa Table · Reclining Top-Down View on White Linens', 'a peaceful overhead top-down perspective looking directly down at the model reclining serenely on stacked crisp white spa linens', 'spa'],
    ['🧖 Spa Table · 45° Profile Through Backlit Ozone Steam Mist', 'an atmospheric 45-degree profile shot through soft billowing ozone steam mist catching backlit morning window beams', 'spa'],
    ['🧖 Spa Table · Aesthetician Hands POV Over Headrest', 'an intimate practitioner viewpoint looking directly past gentle manicured hands framing her closed-eye tranquil face from above the headrest', 'spa'],
    ['🧖 Spa Table · Low Bed-Level Angle Framing Bare Shoulders', 'a low raking angle level with the plush spa mattress, emphasizing bare shoulders, collarbone hollows, and hydrating oil sheen', 'spa'],
    ['🧖 Spa Table · Relaxed Eye Compresses & Towel Roll Support', 'a serene medium-close spa crop showing cool dampened rosewater cotton pads resting over closed lids with a supportive linen neck roll', 'spa'],
    ['🎬 Wide · Full Backstage Atelier Room with Wardrobe', 'a 35mm behind-the-scenes environmental medium shot capturing the vanity table clutter, draped robe silhouette, and full room depth', 'wide'],
    ['🎬 Wide · Moody Luxury Hotel Suite Vanity with Warm Lamps', 'an ambient wide composition in a moody hotel dressing suite with glowing brass table lamps and velvet curtains in soft focus', 'wide'],
    ['🎬 Wide · Sunlit Soho Industrial Loft Window Prep Station', 'a wide architectural framing showing tall black steel-framed loft windows streaming morning daylight across the vanity workstation', 'wide'],
    ['🎬 Wide · 2.39:1 Anamorphic Widescreen Backstage Panorama', 'a wide cinematic 2.39:1 widescreen frame capturing the full length of the preparation studio with hair styling tools and ambient mirror lights', 'wide']
  ]);

  const prepLightings = expandOpts([
    ['✨ Hollywood Vanity · Warm Edison Hollywood vanity bulbs mixed with cool daylight', 'warm amber tungsten glow from frosted vanity bulbs balanced subtly against cool ambient morning window fill', 'vanity'],
    ['☀️ Natural Window · Pure soft diffused north window light catching dewy droplets', 'clean, directional diffused morning daylight streaming across the skin to illuminate tiny hydrosol mist droplets and natural micro-pores', 'daylight'],
    ['🕯️ Candlelit Twilight · Intimate amber candlelit spa twilight with subtle rim light', 'warm flickering candlelit amber ambience paired with delicate cool-blue twilight rim separation along hair contours', 'candle'],
    ['📸 Studio Beauty · Focused beauty-dish key sculpt with natural shadow falloff', 'controlled soft beauty-dish key lighting modeling cheekbones and collarbones without flattening authentic skin texture', 'studio'],
    ['📸 Studio Beauty · Raw backstage direct 35mm flash candid contrast', 'spontaneous on-camera flash aesthetic creating crisp specular catches on glossy lips, serum oil, and metallic brush ferrules', 'studio']
  ]);

  const prepFilms = expandOpts([
    ['🎞️ Portra 400 · Kodak Portra 400 organic skin fidelity & fine grain', 'classic Kodak Portra 400 film emulation delivering rich warm golden Indian skin tones, gentle highlight roll-off, and fine organic grain', 'portra'],
    ['🎬 Cinestill Warm · Cinestill atmospheric warm halation aesthetic', 'subtle nocturnal halation around warm tungsten vanity bulbs paired with balanced cinematic shadows', 'cinestill'],
    ['💎 Medium-Format RAW · Hasselblad medium-format raw digital crispness', 'medium-format Hasselblad micro-contrast resolving individual eyebrow hairs, serum glints, and woven linen fibers crisply', 'digital'],
    ['💎 Medium-Format RAW · Natural ungraded DSLR behind-the-scenes realism', 'unfiltered behind-the-scenes DSLR photography with true-to-life color temperature and authentic indoor texture', 'digital'],
    ['🎞️ Fuji Pro 400H · Airy cool-pastel editorial freshness', 'clean soft Fuji Pro 400H color palette with luminous creamy whites and delicate porcelain-cool highlights', 'portra'],
    ['🎞️ Gold 200 · Sun-drenched honey nostalgia & gentle warmth', 'warm amber Kodak Gold 200 film tone evoking nostalgic sunlit morning skin glow and organic grain', 'portra'],
    ['🏁 Ilford HP5 · Soft silver-gelatin intimate monochrome', 'refined black-and-white analog tonality highlighting skin micro-pores, serum sheen, and wisps of backlit steam', 'digital'],
    ['📹 Contax 35mm Flash · Candid backstage point-and-shoot pop', 'authentic direct 35mm point-and-shoot texture with crisp glossy speculars and relaxed unposed warmth', 'cinestill'],
    ['🎬 Arri Alexa Beauty · Velvety commercial cinema roll-off', 'silky large-format cinema color grading balancing true-to-life skin texture with soft shadow depth', 'digital']
  ]);

  const prepAspects = expandOpts([
    ['Classic portrait 3:4', 'classic 3:4 portrait composition'],
    ['Portrait 4:5', 'portrait 4:5 composition ideal for beauty editorial'],
    ['Vertical 9:16', 'vertical 9:16 tall portrait framing'],
    ['Square 1:1', 'square 1:1 intimate macro composition'],
    ['Landscape 3:2', 'cinematic 3:2 horizontal composition']
  ]);

  const prepOutputFormats = expandOpts([
    ['Single finished candid photograph', 'single'],
    ['Collage / Multi-Panel Grid', 'collage']
  ]);

  let prepRoleMode = 'client'; // 'client' | 'artist'
  function syncPrepActionWithRole(ctx) {
    const opts = ctx.fields.prepActiveAction?.opts || [];
    if (opts.length) {
      const isArtistOpt = Boolean(ctx.values.prepActiveAction?.label?.includes('Model as Artist') || ctx.values.prepActiveAction?.label?.includes('Model as Facialist'));
      if (prepRoleMode === 'artist' && !isArtistOpt) {
        const m = opts.find(o => o.label.includes('Model as Artist') || o.label.includes('Model as Facialist'));
        if (m) ctx.values.prepActiveAction = m;
      } else if (prepRoleMode !== 'artist' && isArtistOpt) {
        const m = opts.find(o => !o.label.includes('Model as Artist') && !o.label.includes('Model as Facialist'));
        if (m) ctx.values.prepActiveAction = m;
      }
    }
    if (prepRoleMode === 'artist') {
      const pOpts = ctx.fields.prepPose?.opts || [];
      if (ctx.values.prepPose?.cat === 'reclined') {
        const safeP = pOpts.find(o => o.cat !== 'reclined');
        if (safeP) ctx.values.prepPose = safeP;
      }
      const eOpts = ctx.fields.prepExpression?.opts || [];
      if (/closed-eyes/i.test(ctx.values.prepExpression?.label || '')) {
        const safeE = eOpts.find(o => !/closed-eyes/i.test(o.label));
        if (safeE) ctx.values.prepExpression = safeE;
      }
      const cOpts = ctx.fields.prepCamera?.opts || [];
      if (/eye compresses|top-down view on white linens/i.test(ctx.values.prepCamera?.label || '')) {
        const safeC = cOpts.find(o => !/eye compresses|top-down view on white linens/i.test(o.label));
        if (safeC) ctx.values.prepCamera = safeC;
      }
    }
  }
  function sanitizePrepArtist(text) {
    if (prepRoleMode !== 'artist' || !text) return text;
    return text
      .replace(/\bmale makeup artist\b/gi, 'female model (makeup artist)')
      .replace(/\bmale holistic aesthetician\b/gi, 'female model (facialist)')
      .replace(/\bmale practitioner\b/gi, 'female model (practitioner)')
      .replace(/eyes resting gently shut in blissful relaxation and subtly parted soft lips/gi, 'focused calm attention and composed warm poise while tending to the male client')
      .replace(/holding her facial muscles comfortably still with quiet effortless grace/gi, 'steady attentive poise guiding her tools with effortless grace')
      .replace(/framing the client evenly/gi, 'framing the female makeup artist and seated male client evenly')
      .replace(/reclining comfortably at a 35-degree angle against crisp stacked linen pillows on the facial bed, exposing throat and bare collarbones cleanly/gi, 'standing poised beside the facial bed leaning calmly over the reclined male client')
      .replace(/seated relaxed in the styling chair with her chin raised slightly toward the key light, neck elongated and shoulders dropped loosely/gi, 'standing poised beside the styling chair angled gracefully toward the key light as she attends to the seated male client')
      .replace(/looking directly down at the model reclining serenely on stacked crisp white spa linens/gi, 'looking gently down at the female practitioner attending calmly beside the reclined male client')
      .replace(/framing her closed-eye tranquil face from above the headrest/gi, 'framing the female aesthetician\'s focused hands and calm expression beside the male client\'s headrest')
      .replace(/model reclining serenely/gi, 'female practitioner attending calmly beside the reclined male client')
      .replace(/closed-eye tranquil/gi, 'focused calm');
  }

  const col = { gridLayout: '2x2', packKey: 'prep_vanity_arc', hideBust: false, lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false, overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames' };

  const fields = {
    prepLocationCategory: { label: 'Suite Category Filter', opts: prepLocationCategories, def: 0, section: 'prepVenueSec', group: 'Setting & Environment', rerenderOnChange: true, fullWidth: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = prepLocations.find(x => x.cat === o.text); if (m) ctx.values.prepLocation = m; } } },
    prepLocation: { label: 'Vanity / Spa Location', opts: prepLocations, def: 0, section: 'prepVenueSec', group: 'Setting & Environment', categoryField: 'prepLocationCategory', fullWidth: true },
    prepAtmosphere: { label: 'Room Atmosphere & Rhythm', opts: prepAtmospheres, def: 0, section: 'prepVenueSec', group: 'Setting & Environment', fineTune: true },
    prepSteamDensity: { label: 'Room Humidity & Mist Density', opts: prepSteamDensities, def: 0, section: 'prepVenueSec', group: 'Setting & Environment', fineTune: true },

    prepHairCategory: { label: `Haircut Family Filter (${hair.length}+ styles)`, opts: HAIR_FAMILIES, def: 0, section: 'prepHairWardrobeSec', group: 'Haircut, Prep Clips & Moisture', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = hair.find(x => x.cat === o.text); if (m) ctx.values.prepHair = m; } } },
    prepHair: { label: 'Chosen Haircut Silhouette', opts: hair, def: 0, section: 'prepHairWardrobeSec', group: 'Haircut, Prep Clips & Moisture', categoryField: 'prepHairCategory', fullWidth: true },
    prepHairHold: { label: 'Hair Clips, Headbands & Restraint', opts: prepHairHolds, def: 0, section: 'prepHairWardrobeSec', group: 'Haircut, Prep Clips & Moisture' },
    prepHairFaceCoverage: { label: '% of face behind hair (veil coverage)', opts: hairFaceCoverageOpts, def: 0, section: 'prepHairWardrobeSec', group: 'Haircut, Prep Clips & Moisture' },
    prepFaceObfuscMode: { label: 'Face concealment method', opts: faceObfuscModeOpts, def: 0, section: 'prepHairWardrobeSec', group: 'Haircut, Prep Clips & Moisture', fineTune: true },
    prepOutfitCategory: { label: 'Robe & Spa Apparel Family', opts: PREP_OUTFIT_FAMILIES, def: 0, section: 'prepHairWardrobeSec', group: 'Robes, Wraps & Separates', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = prepEnsembles.find(x => x.cat === o.text); if (m) ctx.values.prepOutfit = m; } } },
    prepOutfit: { label: 'Spa Robe / Wrap / Modest Loungewear', opts: prepEnsembles, def: 0, section: 'prepHairWardrobeSec', group: 'Robes, Wraps & Separates', categoryField: 'prepOutfitCategory', fullWidth: true },
    topCategory: { label: 'Top Piece Category', opts: TOP_FAMILIES, def: 0, section: 'prepHairWardrobeSec', group: 'Robes, Wraps & Separates', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = topPieces.find(x => x.cat === o.text); if (m) ctx.values.topPiece = m; } } },
    topPiece: { label: 'Top Garment (Tees, Shirts, Sweaters, Tops)', opts: topPieces, def: 0, section: 'prepHairWardrobeSec', group: 'Robes, Wraps & Separates', categoryField: 'topCategory' },
    bottomCategory: { label: 'Bottom Piece Category', opts: BOTTOM_FAMILIES, def: 0, section: 'prepHairWardrobeSec', group: 'Robes, Wraps & Separates', rerenderOnChange: true, onChange: (o, ctx) => { if (o.text !== 'all') { const m = bottomPieces.find(x => x.cat === o.text); if (m) ctx.values.bottomPiece = m; } } },
    bottomPiece: { label: 'Bottom Garment (Trousers, Jeans, Skirts, Shorts)', opts: bottomPieces, def: 0, section: 'prepHairWardrobeSec', group: 'Robes, Wraps & Separates', categoryField: 'bottomCategory' },
    midriffStyling: { label: 'Waistline & Midriff Styling', opts: midriffStylings, def: 0, section: 'prepHairWardrobeSec', group: 'Robes, Wraps & Separates' },

    prepDiscipline: { label: 'Ritual Discipline Filter', opts: prepRitualCategories, def: 0, section: 'prepRitualSec', group: 'Active Application & Spa Ritual', rerenderOnChange: true, isVisible: () => prepRoleMode !== 'artist', onChange: (o, ctx) => { if (o.text !== 'all') { const m = prepActions.find(x => x.cat === o.text); if (m) ctx.values.prepActiveAction = m; } } },
    prepPhase: { label: 'Treatment Phase Stage', opts: prepPhases, def: 0, section: 'prepRitualSec', group: 'Active Application & Spa Ritual', fineTune: true },
    prepActiveAction: {
      label: () => (prepRoleMode === 'artist' ? 'MUA / Facialist Action on Male Client' : 'Primary Makeup / Spa Moment'),
      opts: prepActions,
      def: 0,
      section: 'prepRitualSec',
      group: 'Active Application & Spa Ritual',
      categoryField: 'prepDiscipline',
      fullWidth: true,
      rerenderOnChange: true,
      filterOpts: (opts) => prepRoleMode === 'artist'
        ? opts.filter(o => /Model as Artist|Model as Facialist/i.test(o.label))
        : opts.filter(o => !/Model as Artist|Model as Facialist/i.test(o.label)),
      onChange: (o, ctx) => { if (prepRoleMode === 'artist') return; if (o.cat === 'solo') ctx.values.prepPractitioner = prepPractitioners[0]; else if (o.cat === 'mua' && ctx.values.prepPractitioner?.text.includes('Zero')) ctx.values.prepPractitioner = prepPractitioners[1]; else if (o.cat === 'spa_ritual' && ctx.values.prepPractitioner?.text.includes('Zero')) ctx.values.prepPractitioner = prepPractitioners[2]; }
    },
    prepPractitioner: {
      label: 'Artist / Spa Practitioner Setup',
      opts: prepPractitioners,
      def: 1,
      section: 'prepRitualSec',
      group: 'Active Application & Spa Ritual',
      isVisible: () => prepRoleMode !== 'artist'
    },

    prepPose: {
      label: () => (prepRoleMode === 'artist' ? 'Model (MUA / Facialist) Stance' : 'Chair / Treatment Bed Posture'),
      opts: prepPoses,
      def: 0,
      section: 'prepGlamSec',
      group: 'Posture & Composure',
      filterOpts: (opts) => prepRoleMode === 'artist' ? opts.filter(o => o.cat !== 'reclined') : opts
    },
    prepExpression: {
      label: () => (prepRoleMode === 'artist' ? 'Practitioner Expression & Focus' : 'Facial Expression & Mood'),
      opts: prepExpressions,
      def: 0,
      section: 'prepGlamSec',
      group: 'Posture & Composure',
      filterOpts: (opts) => prepRoleMode === 'artist' ? opts.filter(o => !/closed-eyes/i.test(o.label)) : opts
    },
    prepSkinFinish: { label: () => (prepRoleMode === 'artist' ? "Male Client's Skin Finish" : 'Complexion & Skin Finish'), opts: prepSkinFinishes, def: 0, section: 'prepGlamSec', group: 'Skin, Lips & Eye Prep' },
    prepLipLook: { label: 'Lip Prep / Pigment Tone', opts: prepLipLooks, def: 0, section: 'prepGlamSec', group: 'Skin, Lips & Eye Prep', fineTune: true, isVisible: () => prepRoleMode !== 'artist' },
    prepEyeDetail: { label: 'Eye Prep & Liner Focus', opts: prepEyeLooks, def: 1, section: 'prepGlamSec', group: 'Skin, Lips & Eye Prep', fineTune: true, isVisible: () => prepRoleMode !== 'artist' },

    prepCamera: {
      label: 'Macro Framing & Perspective',
      opts: prepCameras,
      def: 0,
      section: 'prepCameraSec',
      group: 'Optics & Vanity Lighting',
      filterOpts: (opts) => prepRoleMode === 'artist' ? opts.filter(o => !/eye compresses|top-down view on white linens/i.test(o.label)) : opts
    },
    prepLighting: { label: 'Lighting & Practicals', opts: prepLightings, def: 0, section: 'prepCameraSec', group: 'Optics & Vanity Lighting' },
    prepFilmFeel: { label: 'Film Grade & Texture', opts: prepFilms, def: 0, section: 'prepCameraSec', group: 'Optics & Vanity Lighting', fineTune: true },
    aspect: { label: 'Image Aspect Ratio', opts: prepAspects, def: 0, section: 'prepCameraSec', group: 'Optics & Vanity Lighting', fineTune: true },

    numImages: { label: 'Image Output Format', opts: prepOutputFormats, def: 0, section: 'finish', group: 'Output Format', rerenderOnChange: true, fullWidth: true }
  };

  const starterPresets = [
    { id: 'backstage-liner', title: 'Backstage Winged Liner', sub: 'Edison vanity bulbs · Duckbill clips · Male MUA steady hand', icon: '💄', wardrobeMode: 'ensemble', hairMoisture: 'dry', values: { prepLocation: prepLocations.find(x => /Paris Fashion Week/i.test(x.label)) || prepLocations[0], prepHairHold: prepHairHolds.find(x => /duckbill/i.test(x.label)) || prepHairHolds[0], prepOutfit: prepEnsembles.find(x => /champagne mulberry silk/i.test(x.label)) || prepEnsembles[0], prepActiveAction: prepActions.find(x => /feathering sharp winged liner/i.test(x.label)) || prepActions[0], prepPractitioner: prepPractitioners.find(x => /Male makeup artist/i.test(x.label)) || prepPractitioners[1], prepSkinFinish: prepSkinFinishes.find(x => /Satin velvet/i.test(x.label)) || prepSkinFinishes[2], prepEyeDetail: prepEyeLooks.find(x => /winged tightliner/i.test(x.label)) || prepEyeLooks[2], prepLighting: prepLightings.find(x => /Edison Hollywood/i.test(x.label)) || prepLightings[0] } },
    { id: 'seoul-glass-guasha', title: 'Seoul Glass-Skin Gua Sha', sub: 'Rose-quartz serum glow · Strapless spa wrap · Soft cove glow', icon: '💎', wardrobeMode: 'ensemble', hairMoisture: 'damp', values: { prepLocation: prepLocations.find(x => /Seoul minimalist/i.test(x.label)) || prepLocations[6], prepHairHold: prepHairHolds.find(x => /terry-cotton spa headband/i.test(x.label)) || prepHairHolds[1], prepOutfit: prepEnsembles.find(x => /Strapless cream cotton spa towel wrap/i.test(x.label)) || prepEnsembles[7], prepActiveAction: prepActions.find(x => /rose-quartz gua sha/i.test(x.label)) || prepActions[8], prepPractitioner: prepPractitioners.find(x => /holistic spa facialist/i.test(x.label)) || prepPractitioners[2], prepSkinFinish: prepSkinFinishes.find(x => /Glass-skin dewy/i.test(x.label)) || prepSkinFinishes[0], prepLighting: prepLightings.find(x => /north window/i.test(x.label)) || prepLightings[1], prepCamera: prepCameras.find(x => /Rose Quartz Gua Sha/i.test(x.label)) || prepCameras[8] } },
    { id: 'gold-eyepatch-morning', title: '24k Eye-Patch Rose Mist', sub: 'Sunlit Parisian marble bath · Silk robe · Backlit mist droplets', icon: '✨', wardrobeMode: 'ensemble', hairMoisture: 'damp', values: { prepLocation: prepLocations.find(x => /Parisian bath/i.test(x.label)) || prepLocations[14], prepHairHold: prepHairHolds.find(x => /satin wrap headband/i.test(x.label)) || prepHairHolds[2], prepOutfit: prepEnsembles.find(x => /espresso liquid-satin/i.test(x.label)) || prepEnsembles[1], prepActiveAction: prepActions.find(x => /24k gold hydrogel/i.test(x.label)) || prepActions[12], prepPractitioner: prepPractitioners.find(x => /Solo protagonist/i.test(x.label)) || prepPractitioners[0], prepSkinFinish: prepSkinFinishes.find(x => /Glass-skin dewy/i.test(x.label)) || prepSkinFinishes[0], prepLighting: prepLightings.find(x => /north window/i.test(x.label)) || prepLightings[1] } },
    { id: 'steamy-basalt-spa', title: 'Steamy Basalt Facial Steam', sub: 'Eucalyptus steam mist · Hot towel compress · Wet-look wisps', icon: '♨️', wardrobeMode: 'ensemble', hairMoisture: 'wet', values: { prepLocation: prepLocations.find(x => /basalt thermal spa/i.test(x.label)) || prepLocations[7], prepHairHold: prepHairHolds.find(x => /Waffle-weave cotton spa hair wrap/i.test(x.label)) || prepHairHolds[5], prepOutfit: prepEnsembles.find(x => /tube bandeau/i.test(x.label)) || prepEnsembles[8], prepActiveAction: prepActions.find(x => /hot towel compress/i.test(x.label)) || prepActions[17], prepPractitioner: prepPractitioners.find(x => /holistic spa facialist/i.test(x.label)) || prepPractitioners[2], prepSkinFinish: prepSkinFinishes.find(x => /steam-flushed bare/i.test(x.label)) || prepSkinFinishes[1], prepLighting: prepLightings.find(x => /Candlelit/i.test(x.label)) || prepLightings[2] } },
    { id: 'solo-velvet-touchup', title: 'Solo Velvet Lip Touch-Up', sub: 'Hotel dark walnut desk · Unclipping duckbill clip · Rose lip', icon: '🌹', wardrobeMode: 'separates', hairMoisture: 'dry', values: { prepLocation: prepLocations.find(x => /dark walnut vanity desk/i.test(x.label)) || prepLocations[3], prepHairHold: prepHairHolds.find(x => /duckbill/i.test(x.label)) || prepHairHolds[3], prepActiveAction: prepActions.find(x => /self-lining lips/i.test(x.label)) || prepActions[22], prepPractitioner: prepPractitioners.find(x => /Solo protagonist/i.test(x.label)) || prepPractitioners[0], prepLipLook: prepLipLooks.find(x => /rosewood velvet satin/i.test(x.label)) || prepLipLooks[1], prepLighting: prepLightings.find(x => /Candlelit/i.test(x.label)) || prepLightings[2] } },
    { id: 'kyoto-cryo-serum', title: 'Kyoto Hinoki Cryo & Drops', sub: 'Shoji morning light · Hyaluronic serum dropper · Linen wrap', icon: '🌿', wardrobeMode: 'ensemble', hairMoisture: 'damp', values: { prepLocation: prepLocations.find(x => /Kyoto hinoki/i.test(x.label)) || prepLocations[8], prepHairHold: prepHairHolds.find(x => /Claw clip/i.test(x.label)) || prepHairHolds[4], prepOutfit: prepEnsembles.find(x => /linen spa wrap/i.test(x.label)) || prepEnsembles[9], prepActiveAction: prepActions.find(x => /hyaluronic serum/i.test(x.label)) || prepActions[10], prepPractitioner: prepPractitioners.find(x => /Solo protagonist/i.test(x.label)) || prepPractitioners[0], prepSkinFinish: prepSkinFinishes.find(x => /Glass-skin dewy/i.test(x.label)) || prepSkinFinishes[0], prepCamera: prepCameras.find(x => /Serum Bead/i.test(x.label)) || prepCameras[7] } }
  ];

  const sections = [
    { id: 'prepVenueSec', name: 'Vanity & Spa Suite', short: 'VENUE', icon: '🕯️', desc: 'Set the backstage vanity table, candlelit facial treatment cabin, or sunlit suite.', fields: ['prepLocationCategory', 'prepLocation'], fineTuneFields: ['prepAtmosphere', 'prepSteamDensity'] },
    { id: 'prepHairWardrobeSec', name: 'Hair Prep & Apparel', short: 'PREP', icon: '🧖‍♀️', desc: 'Restrain or release hair with clips, adjust moisture, veil %, robes, or separates.', fields: ['prepHairCategory', 'prepHair', 'prepHairHold', 'prepHairFaceCoverage', 'prepOutfitCategory', 'prepOutfit', 'topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling'], fineTuneFields: ['prepFaceObfuscMode'] },
    { id: 'prepRitualSec', name: 'Skincare & Makeup Action', short: 'RITUAL', icon: '💄', desc: 'Direct live liner/powder strokes, cryo gua sha, hydrosol misting, or steam rituals.', fields: ['prepDiscipline', 'prepActiveAction', 'prepPractitioner'], fineTuneFields: ['prepPhase'] },
    { id: 'prepGlamSec', name: 'Pose & Glam Detail', short: 'GLAM', icon: '✨', desc: 'Fine-tune chin tilt, serene expression, skin finish, lip balm/tint, and eye prep.', fields: ['prepPose', 'prepExpression', 'prepSkinFinish'], fineTuneFields: ['prepLipLook', 'prepEyeDetail'] },
    { id: 'prepCameraSec', name: 'Camera & Vanity Light', short: 'CAMERA', icon: '📷', desc: 'Dial in 85mm/100mm macro framing, Edison vanity bulbs, candlelight, and film feel.', fields: ['prepCamera', 'prepLighting'], fineTuneFields: ['prepFilmFeel', 'aspect'] },
    { id: 'finish', name: 'Finish & Controls', short: 'FINISH', icon: '✦', desc: 'Identity locks, 2×2 prep progression collage, custom notes, and exclusions.', fields: ['numImages'] }
  ];

  function sanitizeNoMirror(text, noMirror) {
    if (!text || !noMirror) return text;
    return text
      .replace(/over-the-shoulder perspective looking cleanly past her shoulder toward the illuminated vanity reflection/gi, 'direct un-reflected vanity station framing looking cleanly past her shoulder')
      .replace(/illuminated frameless halo mirror panel/gi, 'illuminated frameless LED backlit vanity wall panel')
      .replace(/antique inlaid vanity mirror frame/gi, 'antique inlaid vanity wooden frame')
      .replace(/illuminated vanity mirror/gi, 'illuminated vanity wall panel')
      .replace(/vanity mirror/gi, 'vanity wall panel')
      .replace(/steamed mirror/gi, 'steamed travertine vanity ledge')
      .replace(/mirror/gi, 'vanity panel');
  }

  function buildPrompt(ctx) {
    const { values, val, checkState, getMoisture, getWardrobeMode, getCustomDirection, getExtraNegative, el } = ctx;
    const S = t => sanitizeNoMirror(t, checkState.noMirror);
    const hairMoisture = getMoisture(), wardrobeMode = getWardrobeMode();
    const lines = [];

    const loc = S(val('prepLocation')), atmo = S(val('prepAtmosphere')), steam = val('prepSteamDensity'), phase = val('prepPhase');
    const hairText = S(val('prepHair')), hairHold = val('prepHairHold');
    const covLbl = values.prepHairFaceCoverage?.label || '', covVal = val('prepHairFaceCoverage');
    const tier = parseVeilTier(covLbl), hairArch = detectHairArchitecture(values.prepHair, hairText), veilRule = getVeilRule(tier, hairArch);
    const actionText = S(val('prepActiveAction')), practitionerText = val('prepPractitioner');
    const isPrepArtist = prepRoleMode === 'artist';
    const isSolo = !isPrepArtist && (practitionerText.includes('Strictly solitary') || values.prepActiveAction?.cat === 'solo');
    const poseText = S(val('prepPose')), camText = S(val('prepCamera'));
    const isFaceHidden = /shield\w*.*face|conceal\w*.*face|face.*hidden|hid\w*.*face|hand raised.*temple|turned away.*concealed|face remains concealed/i.test(poseText + ' ' + camText);
    const obfMode = values.prepFaceObfuscMode?.text || 'none', hasObf = obfMode !== 'none' && obfMode !== 'hair_veil';
    const hideEyes = isFaceHidden || ['65_70', '80_85', '95_100'].includes(tier) || hasObf;

    const refDir = window.AfterglowRefPicker?.getPromptDirectives({ studio: 'makeup_spa', veilTier: tier, hideEyes, obfuscMode: obfMode });
    const isAiFace = refDir?.isAiFace;
    const cleanAi = (s) => isAiFace ? neutralizeHeritageForAiFace(s || '') : (s || '');

    let exprText = hideEyes ? '' : (isAiFace ? sanitizeForAiFace(S(val('prepExpression'))) : S(val('prepExpression')));
    if (exprText) exprText = sanitizePrepArtist(sanitizeHiddenFaceText(exprText, false, tier, obfMode));
    const rawLip = cleanAi(val('prepLipLook'));
    const lipText = (tier === '95_100' || obfMode === 'turned_away' || obfMode === 'chiaroscuro_shadow') ? '' : (hideEyes ? sanitizeHiddenFaceText(rawLip, true, tier, obfMode) : rawLip);
    const eyeText = cleanAi(sanitizeMakeupForVeil(val('prepEyeDetail'), tier));
    const skinFinishText = cleanAi(val('prepSkinFinish'));
    const lightText = S(val('prepLighting')), filmText = isAiFace ? neutralizeHeritageForAiFace(val('prepFilmFeel')) : val('prepFilmFeel');
    const numMode = val('numImages');
    const safeAction = cleanAi(hideEyes ? sanitizeHiddenFaceText(actionText, true, tier, obfMode) : actionText);
    const effAction = sanitizePrepArtist((isSolo && /male makeup artist|makeup artist|\bmua\b/i.test(safeAction)) ? 'calm self-directed solo skincare and beauty prep moment' : safeAction);
    const safePose = sanitizePrepArtist(hideEyes ? sanitizeHiddenFaceText(poseText, true, tier, obfMode) : poseText);
    const safeCamText = sanitizePrepArtist(hideEyes ? sanitizeHiddenFaceText(camText, true, tier, obfMode) : camText);
    const safeLoc = cleanAi(loc);

    let apparelText = wardrobeMode === 'separates'
      ? `a casual getting-ready two-piece separates pairing featuring ${val('topPiece') || 'a minimalist cream crop cami'} with ${val('bottomPiece') || 'relaxed cutoff shorts'}, with ${val('midriffStyling') || 'bare midriff with natural texture'}`
      : (val('prepOutfit') || 'a fluid champagne silk kimono robe loosely belted at the waist');
    if (isAiFace) apparelText = neutralizeHeritageForAiFace(apparelText);

    const isExplicitWetCut = /\bwet\b|\bdamp\b|hydro|ocean-soaked|drenched|post-swim|wet-look/i.test((values.prepHair?.label || '') + ' ' + hairText);
    const ov = (numMode === 'collage' && window.AfterglowCollages?.getOverlapOverrides)
      ? window.AfterglowCollages.getOverlapOverrides({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey) : {};

    if (isAiFace) {
      if (refDir?.frontLoadedSubject) lines.push(refDir.frontLoadedSubject);
      lines.push(`${refDir?.headerPrefix || 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER'} · MAKEUP CHAIR & FACIAL SPA PREP`);
    } else lines.push('REFERENCE-IMAGE GUIDED PORTRAIT · MAKEUP CHAIR & FACIAL SPA PREP');
    lines.push('', isAiFace ? 'PRIMARY SUBJECT & AI-GENERATED FACE:' : 'PRIMARY SUBJECT (REFERENCE IMAGE):');

    if (isAiFace) {
      refDir.primaryBullets.forEach(b => lines.push(b));
      if (veilRule?.primary) lines.push(veilRule.primary);
    } else {
      lines.push('• Strictly preserve the adult woman from the reference image as the solitary female model / protagonist in the scene.');
      if (!ov.hairDesc && window.AfterglowRefPicker?.isFeatureInherited('haircut')) lines.push('• Hairstyle & Silhouette (From Reference Photo): Strictly replicate and sculpt the exact hairstyle, haircut, length, and silhouette from the reference image.');
      const obfClause = buildObfuscClause(obfMode, hairArch, { hasPartner: isPrepArtist || !isSolo || (numMode === 'collage' && window.AfterglowCollages?.isTwoPersonPack?.('makeup_spa', col.packKey)) });
      if (obfClause) lines.push('• ' + obfClause);
      if (isFaceHidden) lines.push('• Maintain her authentic Indian heritage features, warm skin tone, natural hair texture, and silhouette while respecting that her face is turned sideways looking away and concealed from the lens.');
      else if (tier === '95_100') lines.push('• Maintain her authentic Indian heritage features, warm skin tone, natural hair density, and lower silhouette while keeping 95–100% of her face frontally veiled behind a continuous, sleek, fine-tooth-combed glossy hair veil matched strictly to her haircut length + chin-tucked poise (ZERO visible eyes, ZERO eyebrows, ZERO nose, ZERO mouth).');
      else if (tier === '80_85') lines.push('• Maintain her authentic Indian heritage features, warm skin tone, hair density, and lower-chin/lip texture while hiding 80–85% of her upper face—ZERO visible eyeballs, ZERO pupils, ZERO eyebrows, ZERO bare forehead—beneath a continuous, fine-tooth-combed glossy front hair sheet matched to her haircut length.');
      else if (tier === '65_70') lines.push('• Maintain her authentic Indian heritage features, warm skin tone, and hair density while hiding ~65–70% of her face (forehead, both eyebrows, nose bridge, and one full eye 100% unseen; zero wide open eyes) behind a sleek satin sweep + 3/4 chin dip.');
      else if (tier === '50' || tier === '40_45') lines.push('• Retain her recognizable Indian heritage identity on her exposed lower face and single uncovered eye, while keeping the covered eye 100% hidden (ZERO covered eyeball visible) behind a continuous diagonal hair wave matched strictly to her haircut length.');
      else lines.push('• Retain her recognizable facial identity, Indian heritage bone structure, natural eye shape, and authentic dermal pore texture without beauty filters.');
      if (veilRule?.primary) lines.push(veilRule.primary);
      if (refDir?.hasAnyFeature) {
        const ex = numMode === 'collage' ? [...(col.overlapHair && col.hairKey !== 'keep' ? ['haircut'] : []), ...(col.overlapOutfit && col.outfitKey !== 'keep' ? ['wardrobe'] : []), ...(col.overlapGlasses && col.glassesKey !== 'keep' ? ['accessories'] : [])] : [];
        window.AfterglowRefPicker?.getSelectiveRefBullets?.(refDir, ['hairTexture', 'hairColor', 'wardrobe', 'makeup', 'accessories', 'pose', 'background'], ex).forEach(b => lines.push(b));
      }
    }
    lines.push(isAiFace ? '• Maintain authentic natural hair strand density and fiber behavior (rendered on this newly synthesized model).' : '• Maintain her authentic natural Indian hair strand density and fiber behavior.');
    if (hairMoisture === 'wet') lines.push('• Mandatory Soaked Wet Hair Physics: The model\'s hair is thoroughly water-soaked and dripping wet—heavy wet hair ribbons clinging flush against her scalp, temples, and collarbone with glistening moisture sheen and zero dry fluffy flyaways.');
    else if (hairMoisture === 'damp') lines.push('• Damp Hair Physics: Evenly misted damp hair texture with delicate translucent mist droplets and softly clumped organic strand separation.');
    else if (!isExplicitWetCut) lines.push('• Dry Blown-Out Hair Physics: Completely dry, soft airy hair strands pinned cleanly or falling smoothly with natural bounce and zero wet clumping.');
    lines.push('');

    const isTwoP = isPrepArtist || (numMode === 'collage' && window.AfterglowCollages?.isTwoPersonPack?.('makeup_spa', col.packKey));
    if (isPrepArtist) {
      const isStandingMode = ctx.getPostureMode?.() === 'standing';
      const rn = (ctx.getRoleNote?.() || '').trim();
      lines.push(
        'DUAL-ROLE SCENE — MODEL AS MUA / FACIALIST (DEDICATED BLUEPRINT):',
        `• Practitioner Subject (Star of Frame): Our adult female model is the skilled makeup artist / holistic facialist attending attentively to a ${isStandingMode ? 'standing' : 'seated or reclined'} adult male client; keep her face, natural beauty, hair, hands, and warm focused expression clearly featured as the visual star of the shot.`,
        `• Client Subject: An adult male client ${isStandingMode ? 'standing upright beside the station' : 'seated in the vanity chair or reclined on the spa bed'} receiving care (secondary framing, natural scale, zero female makeup applied unless subtle grooming matte finish).`,
        rn ? `• Male Client Note: ${rn}` : '',
        '• Strictly zero secondary women in frame.',
        ''
      );
    } else if (!isSolo || isTwoP) {
      lines.push('SOLITARY FEMALE MODEL & PRACTITIONER DISCIPLINE:', `• ${isTwoP && isSolo ? 'Female model alongside one male MUA/spa practitioner as depicted in the collage panels' : practitionerText}. Strictly zero secondary women, female assistants, or female bystanders anywhere in the frame or background.`, '');
    } else {
      lines.push('SOLO PROTAGONIST RULE:', `• ${/strictly solitary/i.test(practitionerText) ? practitionerText : 'Strictly solitary female model preparing alone at the vanity with zero makeup artist or assistant present'}.`, '');
    }

    if (numMode === 'collage') {
      if (col.gridLayout === '2x2') lines.push('2×2 EDITORIAL PREP COLLAGE PROGRESSION:', 'Create one unified 2×2 four-panel photography collage documenting four chronological prep moments with strict identity and room continuity:');
      else if (col.gridLayout === '2x3') lines.push('6-FRAME EDITORIAL PREP CONTACT SHEET:', 'Create a classic six-frame 35mm behind-the-scenes contact sheet capturing unscripted prep gestures, skincare misting, and vanity pauses:');
      else if (col.gridLayout === 'triptych') {
        lines.push(isTwoP ? 'THREE-PANEL GLAM & PREP TRIPTYCH:' : 'THREE-PANEL VANITY TRIPTYCH:', isTwoP
          ? `Create one three-frame horizontal triptych tracing the connected three-step studio sequence (${effAction}) across panels with strict identity and room continuity:`
          : `Create one three-frame horizontal triptych tracing hair clip prep, active serum/makeup stroke (${effAction}), and finished luminous skin glow across panels:`);
      } else lines.push('FOUR-IMAGE BEAUTY PREP SET:', 'Create four separate cohesive beauty-prep photographs with strict identity and vanity continuity:');
      (window.AfterglowCollages?.getResolvedPanels('makeup_spa', col.packKey, col.gridLayout) || []).forEach(pl => {
        const cleanPl = ['65_70', '80_85', '95_100'].includes(tier) ? sanitizeMakeupForVeil(S(pl), tier) : S(pl);
        lines.push('• ' + cleanPl);
      });
      const ovC = window.AfterglowCollages?.getOverlapLookClause?.({ hair: col.overlapHair, outfit: col.overlapOutfit, glasses: col.overlapGlasses }, col.hairKey, col.outfitKey, col.glassesKey);
      if (ovC) lines.push(ovC);
      if (window.AfterglowCollages?.getContinuityLockClause) lines.push(window.AfterglowCollages.getContinuityLockClause(col.lockHair, col.lockOutfit));
      if (window.AfterglowCollages?.getBustFramingClause) lines.push(window.AfterglowCollages.getBustFramingClause(col.hideBust));
    } else lines.push('Create one finished photorealistic candid beauty-prep / facial-spa photograph.');
    lines.push('');

    const isRefBg = window.AfterglowRefPicker?.isFeatureInherited('background'), isRefHair = window.AfterglowRefPicker?.isFeatureInherited('haircut'), isRefWard = window.AfterglowRefPicker?.isFeatureInherited('wardrobe'), isRefMk = window.AfterglowRefPicker?.isFeatureInherited('makeup'), isRefPose = window.AfterglowRefPicker?.isFeatureInherited('pose');
    const veilSafePrep = (s) => ['65_70', '80_85', '95_100'].includes(tier) ? sanitizeMakeupForVeil(s, tier) : s;
    const postureSafePrep = (s) => ctx.getPostureMode?.() === 'standing' ? String(s || '').replace(/\breclined male client\b/gi, 'standing male client') : s;
    const effLoc = isRefBg ? window.AfterglowRefPicker.getInheritedFieldText('background') : `${veilSafePrep(safeLoc)}. Atmosphere: ${atmo}. Room humidity: ${steam}.`;
    const effHair = ov.hairDesc ? `${ov.hairLabel} (${ov.hairDesc})` : (isRefHair ? window.AfterglowRefPicker.getInheritedFieldText('haircut') : `${hairText}; styled with ${hairHold}`);
    const effWardrobe = ov.outfitDesc ? `Wearing ${ov.outfitDesc}` : (isRefWard ? window.AfterglowRefPicker.getInheritedFieldText('wardrobe') : `Wearing ${apparelText}`);
    const effMakeup = isRefMk ? window.AfterglowRefPicker.getInheritedFieldText('makeup') : `${skinFinishText}.${(!isPrepArtist && lipText) ? ' Lip finish: ' + lipText + '.' : ''}${(!isPrepArtist && !hideEyes) ? ' Eye detail: ' + eyeText + '.' : ''}`;
    const effPose = isRefPose ? window.AfterglowRefPicker.getInheritedFieldText('pose') : safePose;
    const safePrepAct = numMode === 'collage' ? 'multi-panel beauty and spa preparation sequence as depicted in the collage panels below' : postureSafePrep(veilSafePrep((isTwoP && /seated comfortably alone|solo skincare/i.test(effAction)) ? 'intimate two-person vanity and spa preparation session as depicted in the collage panels' : effAction));

    lines.push('VANITY / SPA SETTING & ACTION', `Environment: ${effLoc}`, `Treatment Phase: ${phase}. Active Prep Moment: ${safePrepAct}.`, '');
    const moistNote = hairMoisture === 'wet' ? ' Hair moisture: thoroughly water-soaked wet ribbons gleaming cleanly.' : (hairMoisture === 'damp' ? ' Hair moisture: lightly misted damp strands with fine droplets.' : (!isExplicitWetCut ? ' Hair moisture: completely dry, natural airy strands with zero wetness.' : ''));
    lines.push('HAIR, APPAREL & GLAM PREPARATION', `Haircut & Prep Hold: ${effHair}.${covVal ? ' Face-behind-hair veil: ' + covVal + ' (preserve chosen haircut length).' : ''}${moistNote}`, `Prep Apparel: ${effWardrobe}.${ov.glassesDesc ? ' Eyewear: ' + ov.glassesDesc + '.' : ''}`, `Skin, Lips & Eye Prep: ${effMakeup.replace(/\.+$/, '')}.`);
    lines.push(exprText && !isRefPose ? `Model Posture & Expression: ${effPose}. Expression: ${exprText}.` : `Model Posture: ${effPose}.`, '');

    if (covVal && tier !== 'auto') {
      lines.push('HAIR VEIL DIRECTIVE (MANDATORY — STRICT FACIAL COVERAGE ENFORCEMENT):', `• Selected Tier: ${covLbl}`, `• Drape & Coverage: ${covVal}`, `• Strict Enforcement: ${veilRule?.strict || ''}`, `• Silhouette Integrity: Preserve chosen haircut (${ov.hairLabel || (isRefHair ? 'the reference haircut' : (values.prepHair?.label || 'cut'))}) architecture cleanly.`, '');
    }
    lines.push('CAMERA, OPTICS & LIGHTING', hasObf
      ? `Camera framing: deferred to active Face Privacy & Concealment directive above. Lighting: ${lightText}. Film character: ${filmText}. Aspect ratio: ${val('aspect')}.`
      : `MANDATORY CAMERA OVERRIDE (ignore reference photo's camera angle & crop; re-shoot from this exact position): Camera: ${safeCamText}. Lighting: ${lightText}. Film character: ${filmText}. Aspect ratio: ${val('aspect')}.`);
    if (getCustomDirection().trim()) lines.push('', 'ADDITIONAL CREATIVE DIRECTION', getCustomDirection().trim());

    const checks = [];
    if (hasObf) checks.push(`Apply strict face privacy (${(values.prepFaceObfuscMode?.label || obfMode).replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim()}): facial features must remain concealed per chosen obfuscation method.`);
    if (isAiFace) checks.push('Synthesize a fresh, photorealistic, unique face autonomously with natural skin texture, visible pores, and authentic facial proportions; completely decoupled from reference facial identity.');
    else if (checkState.identity) checks.push('Strictly preserve the recognizable adult woman from the reference image without identity drift.');
    if (checkState.skin) checks.push('Authentic dermal micro-pores, natural skin sheen from serums/steam, and delicate fine vellus texture.');
    if (checkState.retouch) checks.push(R.getSkinRealismBullet());
    checks.push(R.getBodyProportionBullet({ isAiFace, isTwoPerson: !isSolo || isTwoP }));
    if (checkState.hands) checks.push('All artist/model hands naturally articulated with zero floating limbs or disembodied fingers.');
    if ((!isSolo || isTwoP) && R.getBimanualToolSpec) {
      const toolId = /hot towel|steaming/i.test(effAction) ? 'hot_towel' : (/gua sha/i.test(effAction) ? 'gua_sha' : (/brush|powder/i.test(effAction) ? 'facial_brush' : 'makeup_brush'));
      checks.push(R.getBimanualToolSpec(toolId, { pronoun: isPrepArtist ? 'her' : 'his' }));
    }
    if (checkState.hairStrands) checks.push(R.getHairRealismBullet({ moisture: hairMoisture }));
    checks.push(R.getDocumentaryPhotoBullet());
    if (numMode === 'collage' && R.getMultiFrameRealismBullet) checks.push(R.getMultiFrameRealismBullet({ frameCount: col.gridLayout === '2x3' ? 6 : (col.gridLayout === 'triptych' ? 3 : 4), isSalon: false }));
    if (checkState.noMirror) checks.push('Direct un-reflected vanity perspective with zero reflective glass panels or duplicated subjects.');
    if (checkState.noText) checks.push('Strictly zero brand logos, watermarks, cosmetic typography, or text overlays.');

    lines.push('', 'IDENTITY & REALISM SAFEGUARDS:');
    checks.forEach(c => lines.push('• ' + c));

    const negs = [isPrepArtist ? 'secondary women, multiple women in background, female model receiving facial, heavy lipstick on male client, female model wearing spa sheet mask, male artist replacing female model, missing male client' : 'secondary women, multiple women in background, female makeup artist, female aesthetician', ...R.getAntiAiNegatives({ isAiFace, isTwoPerson: !isSolo || isTwoP, moisture: hairMoisture }), 'warped brushes, distorted dropper bottles'];
    if (isAiFace && refDir?.negativeAdditions?.length) negs.push(...refDir.negativeAdditions);
    if (isSolo && !isTwoP) negs.push('second person standing behind chair, extra hands touching face');
    if (isFaceHidden) negs.push('visible front facial view, frontal eye contact, revealing turned-away face');
    negs.push(...getObfuscNegatives(obfMode));
    if (veilRule?.neg) negs.push(veilRule.neg);
    if (hairMoisture === 'wet') negs.push('dry hair, airy blown-out volume, static flyaways, cottony dryness');
    else if (hairMoisture === 'damp') negs.push('bone-dry fluffy hair, frizzy static dryness');
    else if (!isExplicitWetCut) negs.push('soaked wet dripping hair, drenched slicked clumps');
    if (checkState.noMirror) negs.push('mirrors, mirror reflections, duplicated faces in glass');
    if (checkState.noText) negs.push('text overlays, brand names, cosmetic packaging fonts, watermarks');
    if (numMode === 'collage' && col.overlapGlasses && col.glassesKey === 'none') negs.push('eyeglasses, sunglasses, glasses, spectacles');
    if (numMode === 'collage' && window.AfterglowCollages?.getBustNegatives) negs.push(...window.AfterglowCollages.getBustNegatives(col.hideBust));
    if ((!isSolo || isTwoP) && R.getToolNegatives) {
      const tIds = /hot towel|steaming/i.test(effAction) ? ['hot_towel'] : (/gua sha/i.test(effAction) ? ['gua_sha'] : (/brush|powder/i.test(effAction) ? ['facial_brush'] : ['makeup_brush']));
      negs.push(...R.getToolNegatives(tIds));
    }
    if (numMode === 'collage' && R.getMultiFrameNegatives) negs.push(...R.getMultiFrameNegatives({ isSalon: false }));
    if (getExtraNegative().trim()) negs.push(getExtraNegative().trim());

    if (isAiFace && refDir?.closingMandate) lines.push('', refDir.closingMandate);
    lines.push('', 'AVOID / NEGATIVE GUIDANCE:');
    dedupeNegatives(negs).forEach(n => lines.push('• ' + n));

    const isCollage = numMode === 'collage';
    el('btnSingleMode')?.classList.toggle('active', !isCollage);
    el('btnLookbookMode')?.classList.toggle('active', isCollage);

    const moistMap = { dry: 'Dry & Blown-out', damp: 'Damp / Misted', wet: 'Soaked Wet' };
    const summaryTags = [
      { label: 'Location', value: values.prepLocation?.label || '' },
      { label: 'Ritual', value: values.prepActiveAction?.label || '' },
      { label: 'Moisture', value: moistMap[hairMoisture] || 'Dry' },
      { label: 'Haircut', value: values.prepHair?.label || '' },
      { label: 'Lighting', value: values.prepLighting?.label || '' }
    ];
    const fieldStatus = {};
    const mark = (id, status, reason, source, extra) => { if (ctx.fields?.[id]) fieldStatus[id] = extra ? { status, reason, source, ...extra } : { status, reason, source }; };
    if (wardrobeMode === 'separates') {
      mark('prepOutfit', 'ignored', 'Separates mode active', 'wardrobe');
      mark('prepOutfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
    } else {
      ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
    }
    if (isCollage) {
      mark('prepActiveAction', 'rewritten', 'Panel-driven in Collage Director', 'collage', { targetSection: 'finish' });
      mark('prepPose', 'rewritten', 'Panel-driven in Collage Director', 'collage', { targetSection: 'finish' });
      if (col.overlapHair && col.hairKey !== 'keep') {
        const effLbl = ov.hairLabel || window.AfterglowCollages?.COLLAGE_UPLOADED_HAIRS?.[col.hairKey]?.label || col.hairKey;
        ['prepHair', 'prepHairCategory'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Haircut selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.overlapOutfit && col.outfitKey !== 'keep') {
        const effLbl = window.AfterglowCollages?.COLLAGE_UPLOADED_OUTFITS?.[col.outfitKey]?.label || col.outfitKey;
        ['prepOutfit', 'prepOutfitCategory', 'topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'overridden', 'Overridden by Collage Outfit selector', 'collage', { effectiveValue: effLbl, targetSection: 'finish' }));
      }
      if (col.hideBust) mark('prepCamera', 'rewritten', 'Modest above-collarbone crop (Hide Bust)', 'collage', { targetSection: 'finish' });
    }
    if (fieldStatus.prepHair?.status !== 'overridden') {
      if (hairMoisture === 'wet') mark('prepHair', 'rewritten', 'Soaked wet hair physics applied', 'moisture');
      else if (hairMoisture === 'damp') mark('prepHair', 'rewritten', 'Damp misted texture applied', 'moisture');
    }
    if (isFaceHidden) {
      mark('prepSkinFinish', 'ignored', 'Face concealed', 'veil');
      mark('prepLipLook', 'ignored', 'Face concealed', 'veil');
      mark('prepEyeDetail', 'ignored', 'Face concealed', 'veil');
      mark('prepExpression', 'ignored', 'Face concealed', 'veil');
    }
    if (window.AfterglowRefPicker?.isFieldLocked) {
      Object.keys(ctx.fields || {}).forEach(id => {
        if (window.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
      });
    }
    return { text: lines.join('\n').replace(/\n{3,}/g, '\n\n'), wordCountSuffix: 'Makeup & Spa', summaryTags, fieldStatus };
  }

  window.AfterglowEngine.createStudio({
    id: 'makeup_spa',
    studioLabel: 'Makeup & Spa',
    globalName: 'AfterglowMakeupSpa',
    storageKey: 'afterglow_makeup_spa_v1',
    historyKey: 'afterglow_makeup_spa_hist_v1',
    exportSlug: 'makeup-spa',
    downloadFilename: 'afterglow-makeup-spa-prompt.txt',
    defaultRatio: '3:4',
    ratios: ['9:16', '4:5', '3:4', '1:1', '3:2'],
    modeToggle: { idA: 'btnSingleMode', labelA: 'Single shot', idB: 'btnLookbookMode', labelB: '✦ 2×2 Prep Collage' },
    roleToggle: {
      sectionId: 'prepRitualSec',
      title: 'Who Is the Model?',
      desc: 'Main feature — capture her receiving glam/spa care or attending a male client.',
      getValue: () => prepRoleMode,
      onSelect: (id, ctx) => {
        prepRoleMode = id === 'artist' ? 'artist' : 'client';
        syncPrepActionWithRole(ctx);
      },
      options: [
        { id: 'client', label: '✨ Receiving Care', sub: 'Model is client' },
        { id: 'artist', label: '💄 Model is MUA / Spa', sub: 'Grooming male client' }
      ],
      clientNote: {
        label: () => (prepRoleMode === 'artist' ? 'Male client note:' : 'Session note:'),
        placeholder: () => (prepRoleMode === 'artist'
          ? 'Optional: describe the male client (skin tone, beard, spa vibe)…'
          : 'Optional: describe mirror mood, lighting, or treatment feel…')
      }
    },
    refSectionId: 'prepHairWardrobeSec',
    moistureSectionId: 'prepHairWardrobeSec',
    moistureAfterFieldId: 'prepHairFaceCoverage',
    wardrobeSeparates: { sectionId: 'prepHairWardrobeSec', ensembleId: 'btnPrepEnsemble', ensembleLabel: '👘 Robes & Spa Wraps', separatesId: 'btnPrepSeparates', separatesLabel: '👚 Two-Piece Separates', ensembleFields: ['prepOutfitCategory', 'prepOutfit'], desc: 'Choose silk robes & strapless spa wraps, or two-piece separates.' },
    sections,
    fields,
    formatCat: (c) => CATS[c] || (c.charAt(0).toUpperCase() + c.slice(1)),
    starterPresets,
    finishChecks: [
      { id: 'identity', label: 'Preserve Reference Model Identity', checked: true },
      { id: 'skin', label: 'Authentic Pores & Serum Texture', checked: true },
      { id: 'retouch', label: 'Zero Waxy Beauty Filters', checked: true },
      { id: 'hands', label: 'Connected Arms & Artist Hands', checked: true },
      { id: 'hairStrands', label: 'Natural Hair Strands & Moisture Physics', checked: true },
      { id: 'noMirror', label: 'Avoid Mirrors / Duplicate Reflections', checked: false },
      { id: 'noText', label: 'Exclude Watermarks & Brand Text', checked: true }
    ],
    finishConfig: { hideDetailLevel: true, customDirLabel: 'Additional Creative Direction', customDirPlaceholder: 'e.g., silver rosewater spritzer on counter…', negLabel: 'Extra Exclusions (Negative)', negPlaceholder: 'e.g., heavy cake makeup, sunglasses…' },
    rerenderFieldIds: new Set(['numImages']),
    serializeState: () => ({ col, prepRoleMode }),
    deserializeState: (o) => {
      if (o.prepRoleMode === 'artist' || o.prepRoleMode === 'client') prepRoleMode = o.prepRoleMode;
      if (o.col) Object.assign(col, { gridLayout: o.col.g || o.col.gridLayout || '2x2', packKey: o.col.p || o.col.packKey || 'prep_vanity_arc', hideBust: !!(o.col.hb ?? o.col.hideBust), lockHair: (o.col.lh ?? o.col.lockHair) !== false, lockOutfit: (o.col.lo ?? o.col.lockOutfit) !== false, overlapHair: !!(o.col.oh ?? o.col.overlapHair), overlapOutfit: !!(o.col.oo ?? o.col.overlapOutfit), overlapGlasses: !!(o.col.og ?? o.col.overlapGlasses), hairKey: o.col.hk || 'butterfly', outfitKey: o.col.ok || 'charcoal_zip', glassesKey: o.col.gk || 'clear_frames' });
    },
    onReset: () => { prepRoleMode = 'client'; Object.assign(col, { gridLayout: '2x2', packKey: 'prep_vanity_arc', hideBust: false, lockHair: true, lockOutfit: true, overlapHair: false, overlapOutfit: false, overlapGlasses: false, hairKey: 'butterfly', outfitKey: 'charcoal_zip', glassesKey: 'clear_frames' }); },
    renderBeforeFields: (secId, slot, ctx) => {
      if (secId === 'prepRitualSec') {
        syncPrepActionWithRole(ctx);
      }
    },
    renderSpecialSection: (secId, host, ctx) => {
      if (secId === 'finish') {
        const chkNoMirror = host.querySelector('#finishChecks input[data-check="noMirror"]');
        if (chkNoMirror) chkNoMirror.id = 'chkNoMirror';
        const chkId = host.querySelector('#finishChecks input[data-check="identity"]');
        if (chkId) {
          chkId.id = 'chkId';
          if (window.AfterglowRefPicker?.getFaceMode() === 'ai_generated' && chkId.closest('label')) chkId.closest('label').style.display = 'none';
        }
        if (ctx.val('numImages') === 'collage' && window.AfterglowCollages) {
          const slot = ctx.el('finishCollageDirectorWrap') || host;
          slot.appendChild(window.AfterglowCollages.renderStudioCollageCard({
            studio: 'makeup_spa', ...col,
            onChange: (next) => { Object.assign(col, next); ctx.renderFields(); ctx.buildPrompt(); }
          }));
        }
      }
    },
    buildPrompt,
    onInit: (api, ctx) => {
      ctx.el('btnSingleMode')?.addEventListener('click', () => { ctx.values.numImages = prepOutputFormats[0]; ctx.renderFields(); ctx.buildPrompt(); });
      ctx.el('btnLookbookMode')?.addEventListener('click', () => { ctx.values.numImages = prepOutputFormats[1]; ctx.renderFields(); ctx.buildPrompt(); });
    },
    extraApi: (ctx) => ({
      saveCustomPrepPreset: (n) => window.AfterglowEngine.getStudio('makeup_spa').saveCustomPreset(n),
      deleteCustomPreset: (id) => { const list = ctx.getCustomPresets(); const i = list.findIndex(p => p.id === id); if (i >= 0) { list.splice(i, 1); ctx.save(); ctx.renderPresets(); } },
      exportPrepPresets: (n) => window.AfterglowEngine.getStudio('makeup_spa').exportPresets(n),
      importPrepPresetsFromData: (d) => window.AfterglowEngine.getStudio('makeup_spa').importPresetsFromData(d),
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts
    })
  });
})();
