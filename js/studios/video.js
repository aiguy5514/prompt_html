(function (root) {
  'use strict';

  const {
    O, expandOpts, expandCat,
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
    dolly: '🚂 Push-In & Tracking', orbit: '🔄 Orbit Arcs & 360°',
    handheld: '📹 Handheld & Steadicam', crane: '🏗️ Crane, Boom & Tilt',
    macro: '🔍 Micro-Tool Macro', cinema: '🎬 24fps Cinema Cadence',
    slowmo: '⏳ Slow-Motion High Speed', hfr: '⚡ 60fps Fluid Digital',
    portrait: '👤 50mm / 85mm Cinema Prime', wide: '📐 24mm / 35mm Environmental',
    macro_lens: '🔍 100mm Macro Cine Prime', daylight: '☀️ Clean Studio Daylight',
    dramatic: '⚡ Dramatic Chiaroscuro', warm: '💡 Warm Tungsten & Edison',
    neon: '🌙 Moody Neon & Night', film: '🎞️ 35mm Celluloid Vision3',
    digital: '💎 Arri Alexa Large-Format', doc: '📹 16mm Raw Documentary',
    pipeline_anim: '🖼️ Image-to-Video Animation',
    pipeline_synth: '✨ Reference-Guided Synthesis',
    pipeline_bridge: '🌉 Keyframe Bridge & Loop',
    dur_quick: '⚡ 3s - 5s Quick Take', dur_long: '⏳ 7s - 15s Extended Sequence',
    speed_realtime: '⏱️ Realtime 24fps', speed_ramp: '🎢 Cinematic Speed Ramp',
    speed_slowmo: '⏳ Hyper Slow-Motion'
  };

  const vidPipelineModes = expandOpts([
    ['🖼️ Animate · Image-to-Video (animate uploaded Afterglow still seamlessly)', 'Animate the supplied starting reference photograph into smooth continuous motion, preserving 100% of the subject face, haircut silhouette, wardrobe, and environment already visible in the initial frame', 'pipeline_anim'],
    ['✨ Synthesize · Reference-Guided Text-to-Video (synthesize full scene from portrait ref)', 'Generate a complete cinematic live-action video clip preserving the exact facial identity, Indian heritage structure, skin texture, and hair fiber of the supplied portrait reference', 'pipeline_synth'],
    ['🌉 Keyframe · Start-to-End Keyframe Bridge (smooth continuous transition between frames)', 'Create an ultra-smooth continuous physical transition bridging the opening pose and composition organically into the ending posture with believable weight shift and hair inertia', 'pipeline_bridge'],
    ['🌉 Loop · Seamless Infinite Slow-Motion Loop (ambient hair & mist movement)', 'Design a calm hypnotic seamless-loop video clip with continuous ambient breeze in hair strands, drifting steam or light caustics, and steady subtle breathing motion', 'pipeline_bridge']
  ]);

  const vidCameraFamilies = [
    O('✦ All Camera Movements (34 paths)', 'all'),
    O('🚂 Push-In, Dolly & Tracking (9 paths)', 'dolly'),
    O('🔄 Orbit Arcs & Semi-360 Reveals (7 paths)', 'orbit'),
    O('📹 Handheld, Steadicam & Candid BTS (6 paths)', 'handheld'),
    O('🏗️ Crane, Boom, Tilt & Pedestal (6 paths)', 'crane'),
    O('🎯 Locked Tripod & Rack-Focus Macros (6 paths)', 'macro')
  ];

  const vidCameraMoves = [
    ...expandCat('dolly', [
      ['Slow 35mm whisper dolly push-in from waist toward cheekbones', 'ultra-smooth motorized dolly push-in gliding slowly forward from a waist-up medium frame into a tight cheekbone beauty portrait without camera shake'],
      ['Reverse dolly track pulling smoothly backward as model strides forward', 'fluid backward dolly tracking shot matching the model’s confident walking pace step-for-step while keeping background architecture sliding past smoothly'],
      ['Horizontal lateral slider glide across backlit window & salon chair', 'silky low horizontal slider tracking left-to-right past the styling chair, revealing changing rim light along hair perimeter and foreground depth objects'],
      ['Intimate slow creep-in locking onto razor blade & wet jawline contour', 'gradual whisper-quiet macro push-in closing from 24 inches to 8 inches beside the neckline and tool edge with razor-thin shallow focal plane'],
      ['Quick dynamic whip-track sweeping into a sharp stopped 3/4 portrait', 'energetic sideways tracking whip smoothly decelerating with damped inertia right into a crisp three-quarter editorial close-up'],
      ['Over-the-shoulder forward creep peering past barber into station', 'subtle over-the-shoulder forward glide drifting slowly past the barber’s dark sleeve to center the seated female protagonist cleanly'],
      ['Diagonal ascending push-in from lower collarbone up to veiled brow', 'diagonal rising dolly movement climbing gradually from bare clavicle shadows up across lips toward the glossy hair curtain'],
      ['Smooth parallel sidewalk tracking shot alongside flowing fabric', 'long-lens parallel sidewalk tracking shot following the subject from profile view as traffic bokeh and trees streak gently behind']
    ]),
    ...expandCat('orbit', [
      ['Smooth 180-degree semi-orbit sweeping from profile into 3/4 frontal', 'cinematic curved 180-degree orbital arc gliding effortlessly around the model from a pure rear-profile neckline view to an intimate front 3/4 angle'],
      ['Slow 90-degree orbital wrap showcasing asymmetric hair drape & veil', 'graceful 90-degree slow orbital rotation circling around the covered side of her face to showcase satin hair curtain continuity'],
      ['Tight macro arc circling around ear, neck tattoo, or serum cheek glow', 'tight close-up orbital pan gliding smoothly around her sculpted shoulder blade and cheekbone while glancing highlights roll across wet skin'],
      ['Counter-orbit reveal as model turns left while camera tracks right', 'dynamic opposing motion where the model turns her chin slowly clockwise as the camera orbits smoothly counter-clockwise for rich 3D parallax'],
      ['Wide 270-degree Steadicam room sweep showcasing full loft & entourage', 'sweeping 270-degree continuous Steadicam circle capturing the bustling studio or salon interior receding into soft depth around the poised subject'],
      ['Gentle 30-degree micro-arc adding subtle 3D depth on seated subject', 'restraint-focused micro-arc drifting barely 30 degrees around her chair—giving unmistakable real-world 3D parallax with zero geometric warping']
    ]),
    ...expandCat('handheld', [
      ['Intimate organic 50mm documentary handheld breathing sway', 'authentic operator-held 50mm cinema camera exhibiting tiny organic breathing micro-sway, lending raw backstage documentary intimacy'],
      ['Candid BTS follow-cam trailing two paces behind through doorway', 'behind-the-scenes handheld follow-cam stepping behind her through a sunlit doorway before she turns naturally toward the lens'],
      ['Spontaneous eye-level paparazzi/lookbook handheld with micro pan', 'lively fashion-week street-style handheld camera subtly adjusting framing to track a quick hair toss and smirk'],
      ['Low-raking waist-level Steadicam follow accentuating stride & silhouette', 'grounded waist-level Steadicam tracking upward slightly to lend statuesque runway dominance across wet cobblestone or concrete'],
      ['Dutch-angle 12-degree handheld drift building tension during prep', 'subtly tilted 12-degree handheld perspective slowly leveling horizontal as she completes her head turn'],
      ['Direct handheld phone-candid jitter mimicking raw behind-the-scenes clip', 'authentic smartphone-held natural micro-motion capturing an unscripted backstage laughter moment between formal takes']
    ]),
    ...expandCat('crane', [
      ['Graceful downward crane boom from chandelier/skylight to chair level', 'elevated overhead crane jib lowering smoothly down through atmospheric ceiling beams and warm pendant haze into an intimate eye-level portrait'],
      ['Rising pedestal reveal climbing from wet floor reflections up full figure', 'slow vertical pedestal elevator glide rising seamlessly from mirror-wet marble puddles past hemline, waist, and collarbone up to jawline'],
      ['Top-down 45-degree bird’s-eye drift descending gently onto spa bed', 'high overhead boom lowering steadily toward a reclined treatment bed as rose-quartz tools and facial steam cross the foreground'],
      ['Reverse high-pullaway jib ascending smoothly into wide cityscape dusk', 'cinematic closing crane pullback ascending upward and outward over a rooftop terrace, gradually revealing endless dusk skyline bokeh'],
      ['Subtle upward chin-to-crown tilt emphasizing layered haircut bounce', 'slow fluid vertical tripod tilt rising cleanly from collarbone detail across mouth and cheekbone hair tips up to lifted crown volume'],
      ['Sweep-down rain tilt moving from illuminated neon awnings onto wet model', 'atmospheric vertical tilt descending from glowing monsoon street awnings through backlit rain streaks onto her drenched hair silhouette']
    ]),
    ...expandCat('macro', [
      ['Locked-off tripod still frame allowing pure subject & wind micro-motion', 'rock-steady locked-off cinema tripod composition holding architecture 100% still so every movement comes purely from hair strands, mist, and posture'],
      ['Crisp manual rack-focus pull from foreground scissor blades to her cheek', 'tactile cinema follow-focus pull shifting sharply from glistening foreground shear blades and falling clippings deep into focus on her face/veil'],
      ['Shallow 100mm rack-focus from serum dropper bead onto damp jawline curve', 'ultra-shallow macro rack-focus transitioning smoothly off a suspended serum droplet tip onto translucent skin micro-pores below'],
      ['Steady mirror-perspective static frame watching subtle barber comb tension', 'stationary vanity framing capturing authentic calm reflection symmetry while comb teeth draw straight tension down through damp ends'],
      ['Split-diopter vintage lock keeping foreground clip & background door sharp', 'retro editorial cinema composition keeping an extreme foreground hand gesture and distant background silhouette crisply readable simultaneously'],
      ['Slow breath-hold lock centered squarely on 100mm lip/cheekbone glow', 'stationary 100mm beauty frame calibrated so even subtle exhales, eyelid flutters, and mist settling read with hyper-real texture']
    ]),
    O('Smooth 180-degree Steadicam arc around salon chair', 'fluid Steadicam orbit sweeping 180 degrees around the salon chair from back profile to mirror-front reveal', '', 'orbit'),
    O('Low-angle tracking dolly pushing up along coastal boardwalk', 'low-angle tracking dolly pushing forward as dress hem and hair sway in golden-hour coastal wind', '', 'dolly')
  ];

  const vidFramerates = expandOpts([
    ['🎬 24fps · Classic Cinema Natural Motion (180° shutter)', 'filmed cleanly at 24fps cinema cadence with organic 180-degree shutter motion blur and lifelike human tempo', 'cinema'],
    ['⏳ 48fps · Silky Fluid Movement (subtle dreamy deceleration)', 'captured at 48fps subtly slowed to 24fps (0.5× slow-mo) giving hair turns, hand gestures, and draped fabric liquid silk grace', 'slowmo'],
    ['⏳ 120fps · Hyper-Slow Motion Cinema (hair & droplet suspended)', 'shot at 120fps hyper-slow-motion playback so every swinging hair ribbon, falling water droplet, and floating hair clipping glides weightlessly', 'slowmo'],
    ['⏳ 240fps · Ultra-High-Speed Splash & Scissor Detail', 'ultra-high-speed 240fps slow-motion capture freezing airborne spray-bottle droplets, rain spray, and crisp shear blade closure in razor clarity', 'slowmo'],
    ['⚡ 60fps · Hyper-Crisp Modern Digital Documentary', 'smooth high-frame-rate 60fps behind-the-scenes documentary clarity with crisp tactile sharpness on skin and texture', 'hfr']
  ]);

  const vidFocalLenses = expandOpts([
    ['👤 50mm · 50mm f/1.2 Noctilux Cinema Prime (luminous skin & cream bokeh)', 'shot on a vintage 50mm f/1.2 cinema prime with velvety organic highlight roll-off and creamy background separation', 'portrait'],
    ['👤 85mm · 85mm f/1.4 Master Anamorphic (oval bokeh & portrait magic)', '85mm T1.4 anamorphic prime delivering gentle horizontal oval bokeh streaks, dimensional subject pop, and flattering facial optics', 'portrait'],
    ['📐 35mm · 35mm f/1.4 Cooke S4 (intimate spatial proximity & film warmth)', '35mm T1.4 Cooke S4 cinema lens preserving warm golden Indian skin tones and immersive near-field room presence', 'wide'],
    ['📐 24mm · 24mm f/1.8 Wide Kinetic Prime (spacious room perspective)', 'wide 24mm prime capturing full styling station architecture, background motion, and foreground spatial depth', 'wide'],
    ['🔍 100mm · 100mm f/2.8 Macro Cine Prime (pores, blade edges & water beads)', '100mm macro cinema prime resolving microscopic water beads, scissor steel texture, skin pores, and crisp strand edge gleams', 'macro_lens'],
    ['👤 40mm · 40mm T2 Anamorphic (balanced intimate cinema horizon)', 'classic 40mm anamorphic cinema glass blending environmental storytelling with soft organic edge falloff', 'portrait'],
    ['👤 135mm · 135mm f/1.8 Telephoto Compression (dreamy silhouette pop)', 'long 135mm telephoto cinema prime compressing distant lights into buttery luminous bokeh discs', 'portrait'],
    ['📐 28mm · 28mm f/2 Vintage Leica R (raw handheld doc immediacy)', 'intimate 28mm vintage prime delivering spontaneous close-quarters documentary energy', 'wide'],
    ['🔍 65mm · 65mm T2.8 Close-Focus Prime (hands, texture & eyes)', 'versatile medium-close cinema optic shifting smoothly between tactile hand detail and warm portrait framing', 'macro_lens']
  ]);

  const vidActionDomains = [
    O('✦ All Motion Domains (75+ beat actions)', 'all'),
    O('✂️ Haircut, Barber & Salon Chair', 'salon'),
    O('💃 Editorial Fashion & Stride', 'editorial'),
    O('💄 Makeup Chair, Serums & Spa Steam', 'spa'),
    O('🌊 Monsoon Rain, Pool & Wind Physics', 'aquatic'),
    O('🖋️ Tattoo Macro & Skin Canvas', 'tattoo')
  ];

  const vidBeatStarts = [
    ...expandCat('salon', [
      ['0–2s: Seated still in black salon cape under fine spray-bottle mist cloud', 'model sits calmly draped in a silky black cutting cape as an aluminum bottle sprays fine glistening water mist across her crown hair'],
      ['0–2s: Damp comb-down hair veil resting completely smoothly across closed upper face', 'camera opens on her freshly combed damp glossy front hair sheet resting cleanly over forehead and eyes while hands position steel shears'],
      ['0–2s: Perched on low backless cutting stool, head tilted 25° downward calmly', 'opens on the model seated poised on a low backless stool with chin dipped smoothly forward, dark hair combed sleekly over cheeks'],
      ['0–2s: Barber checking wet side-part line carefully with carbon pintail comb', 'male barber draws slender carbon pintail divider across crown hairline before slicing first guide section'],
      ['0–2s: Female barber standing attentively above reclined male client in soap lather', 'our female protagonist leans poised over her seated male client resting a steamed razor gently beside dense beard lather'],
      ['0–2s: Resting chin lightly forward while clippers/shears hover ready at nape', 'begins from a crisp nape profile view showing fine loose strands brushed clear above fresh cape paper strip']
    ]),
    ...expandCat('editorial', [
      ['0–2s: Standing poised in 3/4 silhouette facing slightly away into soft key light', 'begins from a quiet still three-quarter back/side stance illuminated cleanly by window rim light before motion initiates'],
      ['0–2s: Leaning casually against concrete wall/railing looking calmly off-frame', 'opens with model leaning relaxed against textured stone/glass, hands resting lightly at hip/collar with steady breathing'],
      ['0–2s: Seated on velvet studio cube with fingers resting lightly beside temple hair', 'begins seated balanced on a minimal cube, fingertips hovering calmly near her cheek wisps as tension builds'],
      ['0–2s: Standing motionless inside tall shadowed doorway waiting on photographer cue', 'begins framed starkly against glowing corridor doorway before stepping calmly forward into studio key light'],
      ['0–2s: Back turned to lens facing ocean/city dusk balcony railing in wind', 'opens purely on silhouette back, shoulder line, and gentle fluttering strands against twilight horizon'],
      ['0–2s: Adjusting oversized coat lapel lazily with eyes cast softly downward', 'opens in candid unposed in-between calm as slender fingers smooth fabric collar quietly'],
      ['0–2s: Paused at bottom of grand stone staircase glancing softly back over bare shoulder', 'begins anchored cleanly on stepped stone with spine elongated and calm chin poised toward stairwell light']
    ]),
    ...expandCat('spa', [
      ['0–2s: Reclined peacefully on heated spa linen with warm steam drifting past cheek', 'opens in serene 100mm macro profile as aromatic mist curls softly over freshly oiled bare shoulders and cheek pores'],
      ['0–2s: Seated before warm Edison vanity bulbs holding clipped duckbill waves in check', 'begins centered in glowing tungsten vanity light with front waves pinned cleanly back behind temples via matte clips'],
      ['0–2s: Wearing cool frosted cryo-globes resting delicately beneath flushed cheekbones', 'opens silently on translucent frosted spa globes cooling radiant cheek skin amidst tranquil spa candle flicker'],
      ['0–2s: Male MUA inspecting eyebrow arch subtly in tungsten dressing glow before stroke', 'attending male makeup artist holds fine angled brush poised inches from lash line beneath warm mirror bulb haze'],
      ['0–2s: Wrapped in strapless cream spa towel resting elbows on cool Carrara marble', 'opens with bare collarbones and radiant serum skin framed softly beside steaming glass atomizer on white marble'],
      ['0–2s: Resting peacefully under damp lavender towel compress along lower jawline', 'begins with soothing steaming cloth cupping jaw contour while stray temple wisps gleam gently in warm light']
    ]),
    ...expandCat('aquatic', [
      ['0–2s: Emerging calmly chest-deep from mirror-still turquoise pool/rainlight', 'opens chest-deep in dark luminous water with drenched slicked strands resting flat along collarbones'],
      ['0–2s: Standing beneath covered dark marquee watching heavy monsoon streaks fall', 'begins motionless inside sheltered warm awning shadow looking gently outward toward falling rain curtains'],
      ['0–2s: Standing under outdoor warm marble rain shower head holding eyes softly closed', 'opens under cascading transparent rainfall catching warm backlit droplets across wet slicked hair crown'],
      ['0–2s: Sitting on wet travertine pool ledge dangling ankles quietly over glowing caustics', 'begins relaxed poolside as turquoise light ripples across damp satin fabric and shimmering shoulders'],
      ['0–2s: Rainwater streaking steadily down misty window glass directly beside her profile', 'opens through wet rain-dotted window pane framing serene silhouette behind warm café amber bokeh']
    ]),
    ...expandCat('tattoo', [
      ['0–2s: Close 100mm focus on freshly inked/healed fine-line clavicle/rib tattoo', 'opens macro-tight on sharp single-needle dermal ink contouring bare sunlit skin while breath subtly lifts the ribcage'],
      ['0–2s: Sideways concealed profile showcasing bare tattooed nape beneath high bun/updo', 'begins cleanly framed from three-quarter back/side highlighting bare neck ink under a sculpted updo before head turns'],
      ['0–2s: Artist black-gloved fingertips stretching taut skin beside delicate floral stencil', 'opens close-up on purple fine-line stencil contour across bare flank under cool skylight studio wash'],
      ['0–2s: Sitting calmly barefoot on rumpled white morning sheets admiring forearm ink', 'opens in gentle golden morning beam catching fine skin goosebumps and crisp dark forearm linework']
    ]),
    O('0–2s: Barber lifting fresh sectioned hair with carbon tail comb', 'opens standing behind the salon chair parting damp crown hair with a carbon tail comb in soft mirror light', '', 'salon'),
    O('0–2s: Leaning elbows on sun-warmed balcony railing gazing out', 'opens leaning on a sun-warmed stone balcony railing as morning breeze stirs loose temple strands', '', 'editorial'),
    O('0–2s: Clipping upper hair high with alligator clamp to bare nape', 'opens from behind as slender fingers gather and clip upper hair high, exposing the bare nape before detailing', '', 'salon')
  ];

  const vidBeatMids = [
    ...expandCat('salon', [
      ['2–4s: Male barber lifts comb smoothly through damp section & snips crisp clean line', 'the male barber slides a black carbon comb cleanly through the middle section, holding damp hair fibers taut between index and middle fingers as Japanese steel shears execute two clean deliberate snips, releasing tiny damp clippings down onto the matte black cape'],
      ['2–4s: Barber gently sweeps heavy wet/damp front veil panel deliberately over eye', 'focused male barber uses wide-tooth comb and steady fingertips to drape a solid, continuous glossy satin panel of front hair smoothly downward across the upper face in one fluid sheet'],
      ['2–4s: Model softly lifts palm brushing loose freshly trimmed clippings off shoulder', 'seated model slowly raises one slender hand to dust fine damp freshly snipped hair tips off her cape collar with understated calm poise'],
      ['2–4s: Wide blowout brush twirling ends outward as warm dryer air billows silhouette', 'warm salon airflow catches newly layered ends cleanly around a round boar-bristle brush, bouncing feathery bangs outward in buoyant slow motion'],
      ['2–4s: Female model (barber) executes slow precise straight-razor cheek shave glide', 'our female protagonist (acting as skilled artisan barber) stretches the seated male client’s lower cheek gently while drawing a gleaming folded straight razor smoothly downward through warm lather foam'],
      ['2–4s: Male barber unclips top butterfly clamps allowing damp crown waterfall to drop', 'barber pops open sleek black butterfly sectioning clips one by one, letting dense freshly layered damp sheets cascade down seamlessly past jawline'],
      ['2–4s: Continuous misting spray arc sweeping left-to-right saturating lengths deeper', 'steady hand squeezes brass-trigger mist bottle sweeping glistening water droplets cleanly across dry tips into sleek saturated clumping'],
      ['2–4s: Razor-feather point-cutting vertically upward into dry wispy curtain ends', 'steel shear tips flutter in rapid precision vertical point-cuts creating feathery texture as microscopic cut tips float down past black cape folds']
    ]),
    ...expandCat('editorial', [
      ['2–4s: Slow 45-degree chin pivot causing sleek front hair wave to swing & veil one eye', 'she rotates her head deliberately 45 degrees toward camera key light, letting a lush Veronica-Lake glossy hair sweep glide weightlessly across her cheekbone and lock cleanly over one eye'],
      ['2–4s: Running spread fingers smoothly upward from nape to lift voluminous bounce', 'she threads splayed fingers smoothly under the back hair bulk and tosses her crown upward in one fluid motion so cascading layers unfurl across her shoulders in slow motion'],
      ['2–4s: Tucking loose cheekbone wisp slowly behind ear revealing jawline & earring drop', 'with delicate unhurried finger timing, she hooks one silky front strand gently behind her ear, bringing cheekbone shadow and metallic jewelry glint into sharp relief'],
      ['2–4s: Stepping cleanly forward mid-stride as trench coat lapels & hem billow wide', 'she takes two measured editorial steps straight down the line of sight as breeze catches the loose open trench/dress hem and whips trailing hair ends naturally past shoulder'],
      ['2–4s: Lifting gloved/bare hand to temple shielding facial profile gracefully sideways', 'turned cleanly sideways in golden sidelight, she slowly raises one open hand gently to her forehead/temple concealing her frontal expression while highlighting silhouette and hair sheen'],
      ['2–4s: Slow 180-degree shoulder pivot wrapping all hair dramatically forward over shoulder', 'she rotates gracefully on ball of foot while gathering thick lengths forward over her bare left collarbone in one liquid sweep'],
      ['2–4s: Sliding dark tortoiseshell sunglasses subtly down nose bridge to reveal steady gaze', 'minimalist frame lowers effortlessly half-inch down bridge catching sudden reflection off key light cleanly'],
      ['2–4s: Pulling sleek silk coat/blazer collar slowly closed across bare sternum mid-turn', 'confident casual turn clutching wide tailored wool lapel loosely against golden twilight breeze']
    ]),
    ...expandCat('spa', [
      ['2–4s: Male MUA steadies pinky softly on cheek while sweeping razor-thin black wing liner', 'attending male makeup artist braces his pinky gingerly along the apple of her cheek and pulls one continuous unbroken stroke of jet-black liquid liner outward smoothly'],
      ['2–4s: Glass pipette squeezes glistening hyaluronic serum bead rolling slowly down cheek', 'glass dropper hovers millimeters above her cheekbone, releasing one crystal-clear serum drop that trails down organically across visible skin micro-pores'],
      ['2–4s: Rose-quartz gua sha stone gliding steadily upward along sleek jawline oil gleam', 'smooth contoured rose-quartz stone traces steadily upward from chin to earlobe over glistening botanical oil, subtly lifting cheek contours'],
      ['2–4s: Ultra-fine hydrosol spray atomizer casts backlit cloud settling across lashes', 'an iridescent halo mist from a glass spritzer billows past the key light, depositing microscopic glistening water beads onto temples, shoulders, and collarbones'],
      ['2–4s: Unclipping dark matte duckbill hair clip at temple releasing soft curtain layers', 'she reaches up effortlessly with thumb and forefinger to pop open a dark duckbill sectioning clip, letting pinned front layers fall naturally around her cheek'],
      ['2–4s: Translucent setting powder cloud drifting weightlessly off fluffy squirrel brush', 'fine luminescent powder bursts softly off wide fan bristles under backlighting while MUA pats under-eye contour cleanly'],
      ['2–4s: Peeling semi-sheer cooling hydrogel mask corner gently back off luminous cheekbone', 'delicate manicured fingers peel saturated translucent mask edge slowly upward revealing glassy pore-fresh glow below']
    ]),
    ...expandCat('aquatic', [
      ['2–4s: Stepping cleanly into warm evening rain as saturated hair slicks smooth & heavy', 'stepping gracefully out into glistening illuminated rainfall, raindrops scatter sharply off drenched hair ribbons clinging cleanly down temples and neck'],
      ['2–4s: Sweeping drenched wet hair straight backward with both palms out of pool water', 'sliding both wet hands cleanly back from forehead through crown, shedding cascading silver droplets into golden sunset ripples behind her'],
      ['2–4s: Standing in sudden coastal wind tunnel as wet-damp ends lift dramatically', 'strong sea breeze whips damp separated hair ribbons softly across jawline while linen robe straps billow effortlessly behind bare shoulders'],
      ['2–4s: Submerging neck slowly back into turquoise infinity pool leaving ribbons floating', 'tilts gently backward across glassy water surface so saturated hair fans outward softly in weightless floating ribbons'],
      ['2–4s: Flicking saturated hair ends subtly over wet shoulder casting silver spray arc', 'quick crisp shoulder turn flings bright backlit water droplets horizontally into shallow night neon bokeh'],
      ['2–4s: Pressing cool damp palm slowly down wet collarbones catching steam & condensation', 'smooth wet fingertips glide down collarbone contour shimmering with rain sheen and mist droplets']
    ]),
    ...expandCat('tattoo', [
      ['2–4s: Gliding gloved fingertips gently beside fresh healed collarbone tattoo ink', 'close tracking focus follows bare/gloved fingertips grazing gently inches from intricate single-needle botanical lines across breathing collarbone contours'],
      ['2–4s: Tilting bare shoulder backward slowly so hair drapes clear of intricate spine ink', 'she lowers her shoulder blade gently forward while brushing heavy hair forward over the opposite arm, revealing the crisp symmetrical spine mandala smoothly'],
      ['2–4s: Wiping green-soap foam calmly clean across fresh ribbed ink with dark folded gauze', 'slow firm wipe clears pale foam cleanly from crisp wet-black botanical stems glistening under soothing balm sheen'],
      ['2–4s: Raising bare forearm slowly across golden morning window ray highlighting delicate flower ink', 'turning bare wrist effortlessly toward diagonal sunbeam so razor-thin ink stems read against warm skin pores and golden hairs'],
      ['2–4s: Turning bare back toward 85mm camera pulling messy bun slightly tighter at nape', 'both slender arms lift loosely tying dark messy topknot up high to frame fresh spine center-line art clearly']
    ]),
    O('2–4s: Slow-motion hair toss shaking out fresh salon blowout', 'shaking out a freshly blown-out haircut in crisp slow motion as glossy layers fan through warm backlight', '', 'salon'),
    O('2–4s: Partner tucking stray strand behind ear in close-up', 'partner hand entering frame slowly to tuck a windblown strand behind her ear as she smiles up', '', 'spa'),
    O('2–4s: Foil shaver gliding upward across bare nape hairline', 'peak motion: barber pulling neck skin taut and gliding a chrome dual-foil shaver smoothly across the bare nape', '', 'salon')
  ];

  const vidBeatEnds = expandOpts([
    ['4–6s: Settling quietly into knowing closed-lip half-smile holding poise', 'head settles softly at rest with an unforced private closed-lip smirk and calm rhythmic breath while camera completes final inch of glide'],
    ['4–6s: Holding steady serene veiled stillness as heavy glossy front veil stays locked', 'subject holds calm motionless composure as the sleek combed hair curtain remains firmly anchored over the veiled eye(s) with subtle end-strand settle'],
    ['4–6s: Turning gracefully away 60 degrees into background soft golden bokeh', 'model pivots smoothly away toward the distant terrace/room background, letting final highlight roll across neckline silhouette before fade'],
    ['4–6s: Final close pause as mist droplets catch golden light along lips & collarbone', 'motion slows gently to near-stillness in shallow bokeh while micro-droplets sparkle quietly across plump hydrated skin and glistening hair ends'],
    ['4–6s: Confident unbothered direct glance directly down camera barrel as music beat hits', 'completes turn squarely toward the lens with unwavering poised gaze and slight lift of chin in editorial authority'],
    ['4–6s: Lowering eyelashes serenely toward resting neutral breath in candlelit warmth', 'exhales peacefully as gaze drops softly downward in tranquil candid beauty'],
    ['4–6s: Brief spontaneous candid laugh softening cheeks right before cutting away', 'breaks effortlessly out of composed pose into a warm unguarded half-laugh turning softly off camera'],
    ['4–6s: Sculpted motionless pause in crisp profile silhouetting new haircut line', 'stops cleanly on final angle letting back layers swing gently to rest in razor-sharp silhouette against window glow'],
    ['4–6s: Slow pull-away leaving subject framed smaller amidst atmospheric room haze', 'subject relaxes posture peacefully as drifting steam or rain haze slowly softens outer frame edges'],
    ['4–6s: Quiet closing eye-contact over shoulder before stepping cleanly past frame left', 'offers one parting calm look backward over bare shoulder before drifting gracefully toward soft focus exit'],
    ['4–6s: Delicate chin dip letting parted bottleneck curtain bangs settle into symmetry', 'chin lowers half-inch cleanly as twin arched curtain panels frame outer cheekbones in effortless balance'],
    ['4–6s: Over-the-shoulder reveal showing freshly tapered bare nape', 'turns three-quarters away then glances back over bare shoulder, spotlighting the crisp tapered nape hairline'],
    ['4–6s: Still chest breath rise & single unhurried blink in 100mm hyper-detail lock', 'closes in razor-sharp tranquil stillness holding eye catchlights and damp micro-strands cleanly frozen on final chord']
  ]);

  const vidFacialMicroMotions = expandOpts([
    ['Natural quiet breathing, soft single natural blink & micro lip part', 'subtle rhythmic collarbone breath rise, one organic blink, and barely perceptible relaxation of parted lips'],
    ['Serene zero-eye stillness (ideal for 80–100% hair veil or closed-eyes spa)', 'calm tranquil facial stillness with serene slow breathing cadence and zero distracting wide-eye darting'],
    ['Warm playful half-smirk forming gradually across outer cheeks', 'an authentic tiny corner-lip smirk warming gently across relaxed cheek contours without exaggerated teeth'],
    ['Focused steady beauty pose (still jaw & soft composed gaze)', 'unflinching editorial composure with gentle natural eyelid poise during fine liner or scissor detail'],
    ['Spontaneous real laugh crinkle mid-sentence transitioning back to calm', 'flicker of genuine off-camera amused laugh followed immediately by soft composed settling'],
    ['Soft involuntary squint against golden sunlight followed by serene exhale', 'natural gentle brow relax and soft pupil adjustment into warm late afternoon key light'],
    ['Slow downward gaze drop across cheekbones then lifted toward horizon', 'graceful slow eyelid dip tracing jawline line before lifting eyes calmly past lens edge'],
    ['Biting lower lip briefly in amused concentration before relaxing', 'micro-candid lip bite during hair adjustment releasing cleanly into relaxed serene contour'],
    ['Tranquil parted-mouth inhale under warm hydrosol spray cooling skin', 'delicate slow chest inhalation with barely parted hydrated lips catching fine aromatic spray'],
    ['One subtle arched eyebrow in cool editorial confidence', 'effortless understated brow lift pairing amused detachment with razor-sharp poise']
  ]);

  const vidEnvironments = expandOpts([
    ['Luxury sunlit loft studio with sheer blowing ivory linen curtains', 'spacious minimalist loft studio bathed in late afternoon sunbeams with floor-to-ceiling sheer ivory curtains billowing gently'],
    ['Authentic busy Indian barbershop with glowing mirrors, steel tools & male clientele', 'lived-in atmospheric Indian barbershop with dark Belmont hydraulic chairs, warm tungsten bulbs, misting bottles, and out-of-focus male activity behind'],
    ['Neon rain-slicked Tokyo/Mumbai night alley awash in magenta & amber puddles', 'cinematic wet night street lined with glowing shop signs reflecting liquid gold and magenta puddles across glistening dark asphalt'],
    ['Travertine infinity pool edge overlooking ocean twilight horizon', 'warm stone infinity pool deck overlooking deep twilight sea horizon with rhythmic turquoise light caustics rippling upward'],
    ['Candlelit Seoul thermal spa cabin with ceramic mist diffuser & dark slate', 'intimate architectural thermal spa sanctuary bathed in warm candle glow and pale slate reflections'],
    ['Parisian balcony overlooking evening rooftops in soft coastal twilight', 'romantic Haussmann wrought-iron balcony high above soft evening city bokeh and gentle dusk wind'],
    ['Backstage fashion-week vanity row glowing under warm Edison mirror bulbs', 'electric backstage dressing corridor framed by rows of warm frosted vanity bulbs, metallic racks, and blurred movement behind'],
    ['Moody dark slate luxury hotel bathroom filled with warm mirror steam', 'five-star dark marble suite bathroom veiled softly in aromatic rising shower mist and warm recessed brass sconces'],
    ['Rajasthani sandstone heritage haveli courtyard in golden sunset dust motes', 'exquisite hand-carved sandstone courtyard alive with warm slanted afternoon sunbeams and gently swaying marigold petals'],
    ['Humid conservatory greenhouse overflowing with giant wet tropical monsteras', 'glass-domed Victorian botanical greenhouse teeming with misted emerald palm leaves and soft overhead sunlight'],
    ['Rain-streaked luxury sedan backseat gliding past blurred wet city bokeh', 'intimate leather car interior rolling smoothly past liquid neon city rain streaks along fogged side glass'],
    ['Milan Fashion Week glossy black runway catwalk under crisp strobe beams', 'high-contrast editorial runway gleaming black under pulsing flashes and blurred rows of silhouettes'],
    ['Sun-drenched Amalfi coastal cliff terrace with lemon branches & sea sparkles', 'bright whitewashed Mediterranean cliff stone framing swaying citrus foliage and sparkling turquoise sea behind'],
    ['Subterranean smoky Tokyo jazz cellar with amber tungsten wall sconces', 'moody stone vault lounge bathed in warm golden spotlights and soft background acoustic blur'],
    ['Outdoor tropical teakwood rain shower with steam rising off dark basalt', 'lush open-air wooden rain sanctuary framed by steaming black stone walls and misty foliage'],
    ['Minimalist curved architectural concrete studio cyclorama with light beams', 'stark gallery-white & raw concrete studio set illuminated by passing sharp diagonal sun shafts']
  ]);

  const vidEnvPhysics = expandOpts([
    ['Gentle golden-hour crosswind lifting loose temple flyaways & hem edges', 'subtle warm natural air current drifting right-to-left, floating fine loose hairs delicately across glowing key light'],
    ['Rising warm aromatic spa steam plumes curling past foreground backlight', 'translucent organic ribbons of gentle facial mist and warm steam drifting languidly upward past the subject without fogging clarity'],
    ['Backlit fine raindrops & water-spray halo suspended crisply in air', 'thousands of luminous sunlit mist and rain droplets dancing sharply in air around shoulders and glistening hair tips'],
    ['Shimmering water caustics dancing fluidly upward across bare neck & wall', 'living refractive ripples of pool water light sweeping rhythmically across skin contours, damp strands, and marble stone'],
    ['Airborne fine trimmed hair clippings & translucent setting powder falling slowly', 'microscopic cut hair wisps and feathery powder motes drifting weightlessly downward through warm focused key light'],
    ['Completely still quiet luxury interior air (pure micro-motion focus)', 'dead-calm indoor atmosphere with zero external wind disruption, centering every visual ripple on deliberate subject choreography'],
    ['Gentle electric fan breeze fluttering satin robe belt & cheekbone curtains', 'soft backstage fan airflow keeping wispy curtain bangs and lightweight satin edges continuously alive'],
    ['Drifting warm sunlit dust motes swimming peacefully across shadow beams', 'delicate suspended golden dust motes floating lazily through crisp architectural window shafts'],
    ['Soft steam wisps condensing gradually across cool mirror & glass perimeter', 'subtle organic warm bath mist rising silently near dark wood trim and brass fixtures'],
    ['Slow falling rain curtains pouring cleanly past distant blurred neon awnings', 'rich silver rain streaks slicing rhythmically outside sheltered entrance overhang']
  ]);

  const vidLightingShifts = expandOpts([
    ['Constant sculpted beauty-dish & warm tungsten consistency', 'rock-steady physical lighting balance preserving exact skin tone and consistent shadow directions across every frame', 'steady'],
    ['Gradual golden sunbeam sweep panning subtly across cheek & hair sheen', 'slow natural passing sunlight band warming across her jawline and glossy crown texture mid-shot', 'natural'],
    ['Subtle flickering candle & neon sign spill dancing across wet skin speculars', 'organic live practical light shimmer rolling across hydrated pores, serum dewdrops, and dark hair gleam', 'moody'],
    ['Behind-the-scenes direct strobe pop followed by warm continuous fill', 'crisp editorial flash shimmer balanced smoothly with ambient tungsten fill lighting', 'editorial'],
    ['Cloud breaking gently over sunlit window brightening cheekbones smoothly', 'natural exterior overcast daylight opening gradually into warm radiant sunbeam mid-turn', 'natural'],
    ['Silhouette shadow transition rotating cleanly out into bright key exposure', 'subject turns seamlessly from moody rim-lit darkness straight into luminous beauty key light', 'moody'],
    ['Warm sodium/amber streetlamp wash mixing smoothly with cool rain sky fill', 'contrast of warm tungsten highlights kissing wet cheekbones against cool twilight steel blues', 'moody'],
    ['Water-pool caustic ripples gliding gently over damp skin', 'shimmering turquoise aquatic light patterns rolling organically across collarbones and shoulders', 'natural'],
    ['Soft sunset horizon flare blooming cleanly behind moving hair edges', 'delicate warm golden anamorphic lens flare catching fine drifting strands mid-pivot', 'natural']
  ]);

  const vidDurations = expandOpts([
    ['⚡ 3s · 3 Seconds — Crisp Social Hook / Reaction Snip', 'punchy 3-second micro-take centered on one decisive turn or expression shift', 'dur_quick'],
    ['⚡ 5s · 5 Seconds — Standard Cinematic Take & Hair Physics Settle', 'standard 5-second cinematic shot capturing movement initiation, peak motion, and gentle rest settle', 'dur_quick'],
    ['⏳ 7s · 7 Seconds — Narrative Beat with Multi-Stage Camera Motion', '7-second extended cut allowing complex camera travel, focus racks, and multi-beat interaction', 'dur_long'],
    ['⏳ 10s · 10 Seconds — Unhurried Extended Beauty & Action Study', '10-second deliberate slow-tempo take with unhurried pause between beats', 'dur_long'],
    ['⏳ 15s · 15 Seconds — Hypnotic Slow-Motion Atmosphere Study', '15-second dreamy hyper-slow cinema sequence', 'dur_long']
  ]);

  const vidAmplitudes = expandOpts([
    ['Ultra-Subtle (Micro-Motion · 99% Zero Morphing Guarantee)', 'restraint-prioritized micro-motion amplitude: preserve identical facial geometry, hairline, fingers, and garment seams cleanly with gentle realistic inertia', 'subtle'],
    ['Balanced Editorial (Natural Turn, Breeze & Crisp Tool Mechanics)', 'balanced medium cinema motion amplitude allowing fluid 45–90° head pivots, natural stride, and lifelike hair weight without temporal tearing', 'balanced'],
    ['Dynamic Kinetic (Expressive Hair Whip, Monsoon Wind & Runway Stride)', 'high-energy kinetic motion physics driving bold hair swings, billowing fabric hems, and crisp splash droplets cleanly', 'dynamic'],
    ['Hyper-Poised Breathing Portrait (Stillness + Micro Blink)', 'ultra-controlled living-photograph cadence featuring subtle breathing rise, delicate eyelash flutter, and ambient dust motes', 'subtle'],
    ['Breeze-Driven Ambient Drift (Still Subject + Moving Hair/Fabric)', 'quiet anchored body posture while wind, mist, and loose strands move fluidly around calm stillness', 'subtle'],
    ['Steady Artisan Cadence (Precise Hand Tool Work + Soft Head Motion)', 'measured controlled hand dexterity for combs, shears, brushes, or rollers keeping finger anatomy tack-sharp', 'balanced'],
    ['Fluid Walk-Through Glide (Continuous Stride & Orbit Tracking)', 'graceful sustained walking momentum matched by silky gimbal/dolly parallax across the room', 'dynamic']
  ]);

  const vidStyles = expandOpts([
    ['🎞️ 35mm Film · Kodak Vision3 500T Anamorphic Cinema Film (rich Indian skin & halation)', 'authentic Kodak Vision3 500T 35mm motion-picture color science preserving rich warm Indian skin tones, velvety shadows, and gentle practical halation', 'film'],
    ['🎞️ Warm Portra · Kodak Portra Motion Warm Daylight Nostalgia', 'sun-drenched warm golden analog film texture celebrating glowing warm undertones and gentle airy contrast', 'film'],
    ['💎 Digital Cinema · Arri Alexa Mini LF Natural Commercial Beauty Grade', 'ultra-clean Arri Alexa large-format digital cinema look with buttery skin highlight roll-off and crisp tactile pore fidelity', 'digital'],
    ['📹 16mm Doc · Raw Behind-the-Scenes Documentary 16mm Grain', 'tactile 16mm behind-the-scenes celluloid grain with authentic practical lighting truth and unforced live camera texture', 'doc'],
    ['🌙 Nocturnal · Crisp High-Contrast Nocturnal Neon & Rain Grade', 'moody high-contrast night cinema grading balancing saturated practical colors against clean accurate natural skin', 'neon'],
    ['🏁 Noir Silver · 35mm Double-X High-Contrast Monochrome', 'timeless silver-gelatin cinema black-and-white sculpting hair sheen, water arcs, and cheekbones dramatically', 'film'],
    ['🎞️ 250D Daylight · Kodak Vision3 250D Crisp Exterior Cinema', 'vivid natural sunlit motion-picture stock with balanced shadows and luminous golden skin highlights', 'film'],
    ['💎 Editorial Clean · Sony Venice 2 Neutral Luxury Fashion Grade', 'refined modern campaign color science offering true fabric colors, crisp skin pores, and zero artificial warmth', 'digital'],
    ['📹 Super 8 Home · Nostalgic Soft-Focus Analog Memory Feel', 'dreamy organic Super 8 gate grain, warm light leaks, and gentle halation suited for intimate candids', 'doc']
  ]);

  const vidAspects = expandOpts([
    ['9:16 Vertical Cinema / Reels', 'vertical 9:16 cinema composition (1080×1920)'],
    ['16:9 Widescreen Cinema', 'classic 16:9 widescreen film composition (1920×1080)'],
    ['4:5 Portrait Editorial Video', 'portrait 4:5 editorial frame'],
    ['3:4 Classic Portrait Video', 'classic 3:4 portrait video aspect'],
    ['1:1 Square Loops', 'balanced 1:1 square frame'],
    ['2.39:1 Anamorphic Scope', 'wide 2.39:1 anamorphic cinema scope framing', 'wide'],
    ['21:9 Ultra-Wide Editorial Sequence', 'expansive 21:9 widescreen cinema ratio tailored for dramatic environmental storytelling', 'wide']
  ]);

  const vidSpeedCurves = expandOpts([
    ['⏱️ 24fps · Continuous Realtime 24fps (Natural Momentum)', 'continuous real-time 24fps cadence with organic physical momentum and steady frame timing', 'speed_realtime'],
    ['🎢 Ramp · Dynamic Speed Ramp (24fps → 120fps Slow-Mo → 24fps)', 'cinematic speed ramp curve: begins at natural 24fps, decelerates smoothly into 120fps hyper-slow motion at the peak movement beat, then ramps gracefully back to 24fps for the resolve', 'speed_ramp'],
    ['⏳ Slow-Mo · Dreamy Overcranked 120fps Slow-Motion', 'continuous 120fps high-speed overcranked slow motion capturing every airborne micro-strand, falling droplet, and fabric flutter with suspension of time', 'speed_slowmo'],
    ['⚡ 60fps · Hyper-Smooth 60fps High-Fluidity Cadence', 'high-frame-rate 60fps presentation with crystal-clear temporal definition and zero motion stutter', 'hfr'],
    ['🎢 Ease-In · Realtime Lead-In → Gentle 60fps Settle', 'starts briskly at 24fps and eases smoothly into velvet 60fps deceleration as the hair veil or glance locks into place', 'speed_ramp'],
    ['⏳ Ultra-Slow · 240fps Frozen Droplet & Hair Suspension', 'extreme high-speed 240fps tempo suspending airborne mist, water spray, and scissor snips mid-air', 'speed_slowmo'],
    ['⏱️ 48fps · Soft Tactile Editorial Half-Speed Feel', 'subtle elegant 48fps motion glide adding graceful cinematic weight without feeling unnaturally slow', 'speed_slowmo']
  ]);

  let compactMotionMode = false;

  const CHECK_DOM_IDS = {
    noMorph: 'chkNoMorph',
    hairLock: 'chkHairLock',
    fingerLock: 'chkFingerLock',
    solitaryRule: 'chkSolitary',
    bgLock: 'chkBgLock',
    seamlessLoop: 'chkLoop',
    noText: 'chkNoText'
  };

  const optBy = (arr, re, fb = 0) => arr.find(o => re.test(o.label)) || arr[fb] || arr[0];

  const starterPresets = [
    { id: 'veil-slow-turn', title: 'Slow Hair-Veil 45° Turn', sub: '48fps whisper dolly-in · Cheek veil locks over one eye', icon: '🌊', wardrobeMode: 'ensemble', hairMoisture: 'dry', values: { vidCameraMove: optBy(vidCameraMoves, /whisper dolly/i, 0), vidFramerate: optBy(vidFramerates, /48fps/i, 1), vidBeatStart: optBy(vidBeatStarts, /45-degree|standing poised in 3\/4/i, 3), vidBeatMid: optBy(vidBeatMids, /45-degree chin pivot/i, 5), vidBeatEnd: optBy(vidBeatEnds, /veiled stillness/i, 1), vidHairFaceCoverage: hairFaceCoverageOpts.find(o => o.label.includes('40–45%')) || hairFaceCoverageOpts[3], vidEnvPhysics: optBy(vidEnvPhysics, /crosswind/i, 0) } },
    { id: 'salon-snip-slowmo', title: '120fps Salon Scissor Snip', sub: 'Rack-focus onto shears · Clippings drifting down wet cape', icon: '✂️', wardrobeMode: 'ensemble', hairMoisture: 'damp', values: { vidCameraMove: optBy(vidCameraMoves, /rack-focus pull from foreground scissor/i, 0), vidFramerate: optBy(vidFramerates, /120fps/i, 2), vidBeatStart: optBy(vidBeatStarts, /black salon cape/i, 0), vidBeatMid: optBy(vidBeatMids, /snips crisp clean line/i, 0), vidBeatEnd: optBy(vidBeatEnds, /veiled stillness/i, 1), vidEnvironment: optBy(vidEnvironments, /barbershop/i, 1), vidEnvPhysics: optBy(vidEnvPhysics, /trimmed hair clippings/i, 4) } },
    { id: 'monsoon-wet-stride', title: 'Monsoon Neon Wet Stride', sub: 'Soaked ribbons · Backward tracking · Backlit raindrops', icon: '🌧️', wardrobeMode: 'separates', hairMoisture: 'wet', values: { vidCameraMove: optBy(vidCameraMoves, /reverse dolly/i, 1), vidFramerate: optBy(vidFramerates, /120fps/i, 2), vidBeatStart: optBy(vidBeatStarts, /heavy monsoon streaks|warm evening rain/i, 20), vidBeatMid: optBy(vidBeatMids, /warm evening rain/i, 23), vidBeatEnd: optBy(vidBeatEnds, /direct glance/i, 4), vidEnvironment: optBy(vidEnvironments, /neon rain-slicked/i, 2), vidEnvPhysics: optBy(vidEnvPhysics, /backlit fine raindrops/i, 2) } },
    { id: 'spa-guasha-steam', title: '100mm Spa Gua Sha & Mist', sub: 'Macro serum trail · Eucalyptus steam plumes · Serene bliss', icon: '💎', wardrobeMode: 'ensemble', hairMoisture: 'damp', values: { vidCameraMove: optBy(vidCameraMoves, /serum dropper bead|macro arc/i, 10), vidFramerate: optBy(vidFramerates, /48fps/i, 1), vidBeatStart: optBy(vidBeatStarts, /heated spa linen/i, 13), vidBeatMid: optBy(vidBeatMids, /gua sha stone/i, 18), vidBeatEnd: optBy(vidBeatEnds, /lowering eyelashes/i, 5), vidEnvironment: optBy(vidEnvironments, /thermal spa cabin/i, 4), vidEnvPhysics: optBy(vidEnvPhysics, /spa steam plumes/i, 1), vidFacialMicroMotion: optBy(vidFacialMicroMotions, /zero-eye stillness/i, 1) } },
    { id: 'pool-emergence-whip', title: 'Poolside Wet Comb-Back Whip', sub: '240fps frozen water spray · Turquoise caustics rippling', icon: '🏊‍♀️', wardrobeMode: 'ensemble', hairMoisture: 'wet', values: { vidCameraMove: optBy(vidCameraMoves, /180-degree semi-orbit|180-degree Steadicam/i, 8), vidFramerate: optBy(vidFramerates, /240fps/i, 3), vidBeatStart: optBy(vidBeatStarts, /emerging calmly chest-deep/i, 19), vidBeatMid: optBy(vidBeatMids, /sweeping drenched wet hair/i, 24), vidBeatEnd: optBy(vidBeatEnds, /mist droplets catch/i, 3), vidEnvironment: optBy(vidEnvironments, /infinity pool edge/i, 3), vidEnvPhysics: optBy(vidEnvPhysics, /water caustics/i, 3) } },
    { id: 'tattoo-nape-reveal', title: '180° Tattoo & Updo Orbit', sub: '100mm macro orbital glide · Hair sweeps clear of ink', icon: '🖋️', wardrobeMode: 'separates', hairMoisture: 'dry', values: { vidCameraMove: optBy(vidCameraMoves, /180-degree semi-orbit/i, 8), vidFramerate: optBy(vidFramerates, /48fps/i, 1), vidBeatStart: optBy(vidBeatStarts, /bare tattooed nape/i, 25), vidBeatMid: optBy(vidBeatMids, /spine ink|collarbone tattoo ink/i, 29), vidBeatEnd: optBy(vidBeatEnds, /turning gracefully away/i, 2), vidEnvironment: optBy(vidEnvironments, /sunlit loft studio/i, 0), vidEnvPhysics: optBy(vidEnvPhysics, /still quiet luxury/i, 5) } }
  ];

  const filterBy = (key, allTag) => (opts, ctx) => {
    const f = ctx.values[key]?.text;
    if (!f || f === (allTag || 'all')) return opts;
    const sub = opts.filter(o => o.cat === f || o.cat === 'all');
    return sub.length ? sub : opts;
  };

  function syncModeButtons() {
    document.getElementById('btnStructuredMode')?.classList.toggle('active', !compactMotionMode);
    document.getElementById('btnCompactMotion')?.classList.toggle('active', compactMotionMode);
  }

  const studioConfig = {
    id: 'video',
    studioLabel: 'Video Director',
    exportSlug: 'video',
    globalName: 'AfterglowVideo',
    storageKey: 'afterglow_video_director_v1',
    historyKey: 'afterglow_video_hist_v1',
    downloadFilename: 'afterglow-video-prompt.txt',
    presetStripTitle: 'Cinematography presets & motion recipes',
    presetStripDesc: 'Jumpstart 3-beat choreography with camera path, slow-motion cadence, and physics.',
    outputEyebrow: 'Cinema Motion Specification',
    outputTitle: 'Your video prompt, choreographed',
    outputDesc: 'Chronological 3-beat timeline with temporal anti-morphing locks.',
    defaultRatio: '9:16',
    ratios: ['9:16', '16:9', '4:5', '3:4', '1:1', '2.39:1'],
    modeToggle: { idA: 'btnStructuredMode', labelA: '🎬 3-Beat Detailed', idB: 'btnCompactMotion', labelB: '⚡ Compact Prose' },
    refSectionId: 'vidInputSec',
    moistureSectionId: 'vidInputSec',
    moistureAfterFieldId: 'vidHairFaceCoverage',
    wardrobeSeparates: {
      sectionId: 'vidInputSec',
      ensembleId: 'btnVidEnsemble',
      separatesId: 'btnVidSeparates',
      ensembleLabel: '👗 Full Wardrobe Ensemble',
      separatesLabel: '👚 Modular Tops & Bottoms',
      ensembleFields: ['vidOutfitCategory', 'vidOutfit'],
      separatesFields: ['topCategory', 'topPiece', 'bottomCategory', 'bottomPiece', 'midriffStyling']
    },
    finishConfig: {
      sectionId: 'finish',
      customDirLabel: '✦ Additional Choreography / Timing Notes',
      customDirPlaceholder: 'e.g. wind picks up at 3.2s, soft lens flare enters corner at 4.5s...',
      negLabel: '🚫 Additional Temporal Exclusions (Negative Prompt)',
      negPlaceholder: 'e.g. abrupt cut, camera shake, extra scissors...',
      hideOutputFormat: true,
      hideDetailLevel: true
    },
    finishChecks: [
      { id: 'noMorph', label: 'Lock Facial Identity Mid-Turn (Zero Morph)', checked: true },
      { id: 'hairLock', label: 'Keep Exact Hair Length & Cut Stable', checked: true },
      { id: 'fingerLock', label: 'Consistent Hands, Fingers & Tool Grip', checked: true },
      { id: 'solitaryRule', label: 'Solitary Female Protagonist Rule', checked: true },
      { id: 'bgLock', label: 'Stable Background Architecture (Zero Melt)', checked: true },
      { id: 'seamlessLoop', label: 'Seamless Infinite Video Loop (Beat 3 resolves to Beat 1 pose)', checked: false },
      { id: 'noText', label: 'Zero Captions, Logos or Watermarks', checked: true }
    ],
    rerenderFieldIds: new Set(['vidHairCategory', 'vidOutfitCategory', 'topCategory', 'bottomCategory', 'vidCameraFamily', 'vidActionDomain']),
    formatCat: (c) => CAT_DISPLAY_NAMES[c] || (c ? c.charAt(0).toUpperCase() + c.slice(1) : 'General'),

    sections: [
      { id: 'vidInputSec', name: 'Subject & Styling', short: 'SUBJECT', icon: '👩', desc: 'Select I2V start mode, haircut library, veil % lock, moisture physics, and wardrobe.', fields: ['vidPipelineMode', 'vidHair', 'vidHairFaceCoverage', 'vidOutfit', 'topPiece', 'bottomPiece'], fineTuneFields: ['vidHairCategory', 'vidFaceObfuscMode', 'vidOutfitCategory', 'topCategory', 'bottomCategory', 'midriffStyling'] },
      { id: 'vidCameraSec', name: 'Camera Choreography', short: 'CAMERA', icon: '🎥', desc: 'Direct camera path, orbital speed, frame rate slow-motion, and cinema optics.', fields: ['vidCameraMove', 'vidFramerate', 'vidFocalLens'], fineTuneFields: ['vidCameraFamily'] },
      { id: 'vidActionSec', name: '3-Beat Action Timeline', short: 'BEATS', icon: '⏱️', desc: 'Sequence Start (0–2s), Peak Action (2–4s), Closing Resolve (4–6s+), and micro-expression.', fields: ['vidBeatStart', 'vidBeatMid', 'vidBeatEnd'], fineTuneFields: ['vidActionDomain', 'vidFacialMicroMotion'] },
      { id: 'vidEnvSec', name: 'Scene & Ambient Physics', short: 'SCENE', icon: '🌬️', desc: 'Choose location, breeze/steam/water movement, and dynamic light shifts.', fields: ['vidEnvironment', 'vidEnvPhysics', 'vidLightingShift'] },
      { id: 'vidTechSec', name: 'Duration, Ratio & Film', short: 'SPECS', icon: '🎞️', desc: 'Configure clip duration, motion amplitude, aspect ratio, and color cinema stock.', fields: ['vidDuration', 'vidSpeedCurve', 'vidAmplitude', 'vidStyleLook'], fineTuneFields: ['aspect'] },
      { id: 'finish', name: 'Temporal Locks & Finish', short: 'FINISH', icon: '✦', desc: 'Anti-morphing temporal locks, solitary subject safeguards, custom cues, and exclusions.', fields: [] }
    ],

    fields: {
      vidPipelineMode: { label: 'Video Generation Workflow', opts: vidPipelineModes, def: 0, section: 'vidInputSec' },
      vidHairCategory: { label: 'Haircut Family Filter (355 styles)', opts: HAIR_FAMILIES, def: 0, section: 'vidInputSec', fineTune: true },
      vidHair: { label: 'Chosen Haircut Silhouette', opts: hair, def: 0, section: 'vidInputSec', filterCatField: 'vidHairCategory', filterOpts: filterBy('vidHairCategory') },
      vidHairFaceCoverage: { label: '% of face behind hair (veil coverage)', opts: hairFaceCoverageOpts, def: 0, section: 'vidInputSec' },
      vidFaceObfuscMode: { label: 'Face concealment method', opts: faceObfuscModeOpts, def: 0, section: 'vidInputSec', fineTune: true },
      vidOutfitCategory: { label: 'Ensemble Wardrobe Family', opts: OUTFIT_FAMILIES, def: 0, section: 'vidInputSec', fineTune: true },
      vidOutfit: { label: 'Full Wardrobe Ensemble', opts: outfit, def: 0, section: 'vidInputSec', filterCatField: 'vidOutfitCategory', filterOpts: filterBy('vidOutfitCategory') },
      topCategory: { label: 'Top Piece Category', opts: TOP_FAMILIES, def: 0, section: 'vidInputSec', fineTune: true },
      topPiece: { label: 'Top Garment (Tees, Shirts, Sweaters, Tops)', opts: topPieces, def: 0, section: 'vidInputSec', filterCatField: 'topCategory', filterOpts: filterBy('topCategory') },
      bottomCategory: { label: 'Bottom Piece Category', opts: BOTTOM_FAMILIES, def: 0, section: 'vidInputSec', fineTune: true },
      bottomPiece: { label: 'Bottom Garment (Jeans, Trousers, Skirts, Shorts)', opts: bottomPieces, def: 0, section: 'vidInputSec', filterCatField: 'bottomCategory', filterOpts: filterBy('bottomCategory') },
      midriffStyling: { label: 'Waistline & Midriff Styling', opts: midriffStylings, def: 0, section: 'vidInputSec', fineTune: true },

      vidCameraFamily: { label: 'Camera Motion Family', opts: vidCameraFamilies, def: 0, section: 'vidCameraSec', fineTune: true },
      vidCameraMove: { label: 'Camera Path & Movement', opts: vidCameraMoves, def: 0, section: 'vidCameraSec', filterCatField: 'vidCameraFamily', filterOpts: filterBy('vidCameraFamily') },
      vidFramerate: { label: 'Frame Rate & Slow-Motion Speed', opts: vidFramerates, def: 0, section: 'vidCameraSec' },
      vidFocalLens: { label: 'Cinema Lens & Optical Character', opts: vidFocalLenses, def: 0, section: 'vidCameraSec' },

      vidActionDomain: { label: 'Action Beat Domain Filter', opts: vidActionDomains, def: 0, section: 'vidActionSec', fineTune: true },
      vidBeatStart: { label: 'Opening Beat (0s–2s Start)', opts: vidBeatStarts, def: 6, section: 'vidActionSec', filterCatField: 'vidActionDomain', filterOpts: filterBy('vidActionDomain') },
      vidBeatMid: { label: 'Peak Action Beat (2s–4s Climax)', opts: vidBeatMids, def: 8, section: 'vidActionSec', filterCatField: 'vidActionDomain', filterOpts: filterBy('vidActionDomain') },
      vidBeatEnd: { label: 'Closing Resolve Beat (4s–6s+ End)', opts: vidBeatEnds, def: 0, section: 'vidActionSec' },
      vidFacialMicroMotion: { label: 'Facial Breathing & Micro-Expression', opts: vidFacialMicroMotions, def: 0, section: 'vidActionSec', fineTune: true },

      vidEnvironment: { label: 'Moving Scene & Backdrop', opts: vidEnvironments, def: 0, section: 'vidEnvSec' },
      vidEnvPhysics: { label: 'Wind, Steam, Rain & Ambient Motion', opts: vidEnvPhysics, def: 0, section: 'vidEnvSec' },
      vidLightingShift: { label: 'Lighting Continuity & Practical Flicker', opts: vidLightingShifts, def: 0, section: 'vidEnvSec' },

      vidDuration: { label: 'Clip Length & Pacing', opts: vidDurations, def: 1, section: 'vidTechSec' },
      vidSpeedCurve: { label: 'Motion Speed Ramp & Frame Curve', opts: vidSpeedCurves, def: 0, section: 'vidTechSec' },
      vidAmplitude: { label: 'Motion Amplitude (Stability vs Drama)', opts: vidAmplitudes, def: 1, section: 'vidTechSec' },
      vidStyleLook: { label: 'Cinema Film Stock & Grade', opts: vidStyles, def: 0, section: 'vidTechSec' },
      aspect: { label: 'Video Aspect Ratio', opts: vidAspects, def: 0, section: 'vidTechSec', fineTune: true }
    },

    starterPresets,

    renderSpecialSection(secId, specArea, ctx) {
      if (secId === 'finish') {
        const isAiFace = root.AfterglowRefPicker?.getFaceMode?.() === 'ai_generated';
        document.querySelectorAll('#finishChecks input[data-check]').forEach(chk => {
          const domId = CHECK_DOM_IDS[chk.dataset.check];
          if (domId) chk.id = domId;
          if (chk.dataset.check === 'noMorph' && isAiFace && chk.closest('.check')) {
            chk.closest('.check').style.display = 'none';
          }
        });
      }
    },

    onRatioChange(r, ctx) {
      const m = ctx.fields.aspect.opts.find(o => o.label.includes(r));
      if (m) ctx.values.aspect = m;
    },

    onReset() {
      compactMotionMode = false;
      syncModeButtons();
    },

    serializeState: () => ({ compact: compactMotionMode }),
    deserializeState: (raw) => {
      compactMotionMode = !!raw.compact;
      syncModeButtons();
    },
    serializePresetExtra: () => ({ compact: compactMotionMode }),
    getExportDefaultTitle: (ctx) => [ctx.values.vidCameraMove?.label, ctx.values.vidBeatMid?.label].filter(Boolean).join(' · ') || 'Motion Sequence',

    buildPrompt(ctx) {
      const { values, checkState, val } = ctx;
      const vidHairMoisture = ctx.getMoisture();
      const wardrobeMode = ctx.getWardrobeMode();
      const hairText = val('vidHair');
      const covLabel = values.vidHairFaceCoverage?.label || '';
      const covVal = val('vidHairFaceCoverage');
      const veilTier = parseVeilTier(covLabel);
      const hairArch = detectHairArchitecture(values.vidHair, hairText);
      const veilRuleObj = getVeilRule(veilTier, hairArch);

      const camMove = val('vidCameraMove');
      const beatStart = val('vidBeatStart');
      const beatMid = val('vidBeatMid');
      const beatEnd = val('vidBeatEnd');
      const vidObfuscMode = values.vidFaceObfuscMode?.text || 'none';
      const hasVidObfusc = (vidObfuscMode !== 'none' && vidObfuscMode !== 'hair_veil');
      const hasVidPartner = /partner|barber|artist|stylist|coach|client|hands?\s+entering/i.test(`${beatStart} ${beatMid} ${beatEnd}`);
      const vidObfuscClause = buildObfuscClause(vidObfuscMode, hairArch, { hasPartner: hasVidPartner });

      const isVidDeepVeil = ['65_70', '80_85', '95_100'].includes(veilTier);
      const isVidHideEyes = isVidDeepVeil || hasVidObfusc || /shield|conceal/i.test(`${beatStart} ${beatMid} ${beatEnd}`);

      const refDirectives = root.AfterglowRefPicker?.getPromptDirectives({ studio: 'video', veilTier, hideEyes: isVidHideEyes, obfuscMode: vidObfuscMode });
      const isAiFace = refDirectives?.isAiFace;

      const cleanVidText = (t) => {
        let s = t || '';
        if (isAiFace && typeof sanitizeForAiFace === 'function') s = sanitizeForAiFace(s);
        if (isVidHideEyes && typeof sanitizeHiddenFaceText === 'function') s = sanitizeHiddenFaceText(s, true, veilTier, vidObfuscMode);
        return s;
      };

      const safeVidPipeline = isAiFace
        ? neutralizeHeritageForAiFace(val('vidPipelineMode')).replace(/preserving the exact facial identity/gi, 'synthesizing a completely distinct autonomous facial identity')
        : val('vidPipelineMode');
      const safeVidLens = isAiFace ? neutralizeHeritageForAiFace(val('vidFocalLens')) : val('vidFocalLens');
      const safeVidStyle = isAiFace ? neutralizeHeritageForAiFace(val('vidStyleLook')) : val('vidStyleLook');

      const camMoveSafe = cleanVidText(camMove);
      const beatStartSafe = cleanVidText(beatStart);
      const beatMidSafe = cleanVidText(beatMid);
      const beatEndSafe = cleanVidText(beatEnd);

      const rawMicro = root.AfterglowRefPicker?.isFeatureInherited('pose')
        ? root.AfterglowRefPicker.getInheritedFieldText('pose')
        : val('vidFacialMicroMotion');
      const microSafe = cleanVidText(rawMicro);
      const envPhysicsSafe = cleanVidText(val('vidEnvPhysics'));
      const lightingShiftSafe = cleanVidText(val('vidLightingShift'));

      const wardrobeText = (wardrobeMode === 'separates')
        ? `a modern separates outfit featuring ${val('topPiece')} paired with ${val('bottomPiece')} (${val('midriffStyling')})`
        : val('vidOutfit');

      const moistMotionClause = vidHairMoisture === 'wet'
        ? 'Soaked Wet Hair Motion Physics: Heavy saturated wet hair ribbons swing with dense wet weight, shedding silver spray droplets slowly while wet temple/neck strands cling sleekly against skin without airy flyaway frizz.'
        : (vidHairMoisture === 'damp'
          ? 'Damp Misted Hair Physics: Lightly spray-misted strands move with cohesive slightly clumped inertia and fine catching droplet sheen.'
          : 'Dry Blown-Out Motion Physics: Lightweight airy dry hair layers catch soft air currents with bouncy volume and delicate shimmering flyaways.');

      const isVidRefWardrobe = root.AfterglowRefPicker?.isFeatureInherited('wardrobe');
      const isVidRefHaircut = root.AfterglowRefPicker?.isFeatureInherited('haircut');
      const isVidRefBg = root.AfterglowRefPicker?.isFeatureInherited('background');

      const effVidWardrobe = isVidRefWardrobe ? root.AfterglowRefPicker.getInheritedFieldText('wardrobe') : wardrobeText;
      const effVidHair = isVidRefHaircut ? root.AfterglowRefPicker.getInheritedFieldText('haircut') : hairText;
      const effVidEnv = isVidRefBg ? root.AfterglowRefPicker.getInheritedFieldText('background') : (isAiFace ? neutralizeHeritageForAiFace(val('vidEnvironment')) : val('vidEnvironment'));

      const customDirection = ctx.getCustomDirection();
      const extraNegative = ctx.getExtraNegative();
      const lines = [];

      if (compactMotionMode) {
        if (isAiFace && refDirectives?.frontLoadedSubject) lines.push(refDirectives.frontLoadedSubject);
        lines.push(`${safeVidPipeline}. Duration: ${val('vidDuration')}, ${val('vidFramerate')}, ${safeVidLens}, aspect ${val('aspect')}.`);
        if (isAiFace) {
          lines.push(`Subject: Synthesize a fresh, autonomous AI-generated face; selectively transfer from reference photo: ${refDirectives.summaryText || 'selected features'}. Wearing ${effVidWardrobe}; haircut: ${effVidHair}${covVal ? ' with veil coverage: ' + covVal : ''}. ${moistMotionClause}`);
        } else {
          lines.push(`Subject: Preserve reference adult woman's recognizable identity and natural skin tone seamlessly wearing ${effVidWardrobe}; haircut: ${effVidHair}${covVal ? ' with veil coverage: ' + covVal : ''}. ${moistMotionClause}`);
        }
        lines.push(`Camera Choreography: ${camMoveSafe}. Speed: ${val('vidSpeedCurve')}.`);
        lines.push(`Action Sequence: (0–2s) ${beatStartSafe}. (2–4s) ${beatMidSafe}. (4–6s+) ${beatEndSafe}.${checkState.seamlessLoop ? ' Seamless loop closure: Beat 3 decelerates smoothly back into the exact opening pose and head orientation of Beat 1 for an infinite seamless loop with zero jump cut.' : ''} Facial rhythm: ${microSafe}.`);
        lines.push(`Environment & Physics: ${effVidEnv}. Ambient movement: ${envPhysicsSafe}. Lighting: ${lightingShiftSafe}. Film look: ${safeVidStyle}. Amplitude: ${val('vidAmplitude')}.`);
        if (veilRuleObj?.strict) lines.push(`HAIR VEIL LOCK: ${veilRuleObj.strict}`);
        if (vidObfuscClause) lines.push(`FACE PRIVACY: ${vidObfuscClause}`);
        lines.push(`Body & Realism Lock: ${root.AfterglowRealism.getBodyProportionBullet({ isAiFace })} ${root.AfterglowRealism.getSkinRealismBullet()} ${root.AfterglowRealism.getDocumentaryPhotoBullet({ isVideo: true })}`);
        if (customDirection.trim()) lines.push(`Direction: ${customDirection.trim()}`);
      } else {
        if (isAiFace) {
          if (refDirectives?.frontLoadedSubject) lines.push(refDirectives.frontLoadedSubject);
          lines.push(`${refDirectives?.headerPrefix || 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER'} · CINEMA MOTION DIRECTOR`);
        } else {
          lines.push('REFERENCE-GUIDED LIVE-ACTION VIDEO PROMPT · CINEMA MOTION DIRECTOR');
        }
        lines.push('');
        lines.push('WORKFLOW & SUBJECT CONTINUITY:');
        lines.push(`• Input Mode: ${safeVidPipeline}.`);
        if (isAiFace) {
          refDirectives.primaryBullets.forEach(b => lines.push(b));
        } else {
          lines.push(`• Subject & Solitary Rule: Maintain the exact adult Indian woman from reference throughout all frames wearing ${effVidWardrobe}.`);
          if (isVidRefHaircut) lines.push('• Hairstyle & Silhouette (From Reference Photo): Strictly replicate and sculpt the exact hairstyle, haircut, length, and silhouette from the reference image.');
          if (refDirectives?.hasAnyFeature && root.AfterglowRefPicker?.getSelectiveRefBullets) {
            root.AfterglowRefPicker.getSelectiveRefBullets(refDirectives, ['hairTexture', 'hairColor', 'wardrobe', 'makeup', 'accessories', 'pose', 'background']).forEach(b => lines.push(b));
          }
        }
        lines.push(`• Hair Architecture & Motion Weight: ${effVidHair}${covVal ? '. Active face-veil tier: ' + covVal : ''}.`);
        if (vidObfuscClause) lines.push(`• ${vidObfuscClause}`);
        if (veilRuleObj?.primary) lines.push(veilRuleObj.primary);
        lines.push(`• ${moistMotionClause}`);
        lines.push('');
        lines.push('CAMERA CHOREOGRAPHY & OPTICS:');
        lines.push(hasVidObfusc
          ? '• Camera framing: deferred to active Face Privacy & Concealment directive above.'
          : `• MANDATORY CAMERA OVERRIDE (ignore reference photo's camera angle & crop; re-shoot from this exact position): Camera Path: ${camMoveSafe}.`);
        lines.push(`• Speed & Capture: ${val('vidFramerate')}. Optics: ${safeVidLens}. Speed curve: ${val('vidSpeedCurve')}.`);
        lines.push(`• Motion Amplitude: ${val('vidAmplitude')}. Clip Target: ${val('vidDuration')}. Aspect Ratio: ${val('aspect')}.`);
        lines.push('');
        lines.push('CHRONOLOGICAL 3-BEAT ACTION TIMELINE:');
        lines.push(`• BEAT 1 (0s–2s · OPENING FRAME): ${beatStartSafe}.`);
        lines.push(`• BEAT 2 (2s–4s · PEAK ACTION & MOTION): ${beatMidSafe}.`);
        if (checkState.seamlessLoop) {
          lines.push(`• BEAT 3 (4s–6s+ · RESOLVE & SEAMLESS LOOP CLOSURE): ${beatEndSafe}. Seamless loop requirement: body motion decelerates smoothly into the exact opening starting frame pose and head orientation of Beat 1, forming an infinite seamless cycle with zero jump cut.`);
        } else {
          lines.push(`• BEAT 3 (4s–6s+ · RESOLVE & POISE): ${beatEndSafe}.`);
        }
        lines.push(`• Micro-Expression & Breathing: ${microSafe}.`);
        lines.push('');
        lines.push('ENVIRONMENT, AMBIENT WIND & DYNAMIC LIGHTING:');
        lines.push(`• Setting: ${effVidEnv}.`);
        lines.push(`• Secondary Ambient Motion: ${envPhysicsSafe}.`);
        lines.push(`• Light & Color Grade: ${lightingShiftSafe}. Film stock: ${safeVidStyle}.`);
        if (veilRuleObj?.strict) {
          lines.push('');
          lines.push('HAIR VEIL CONTINUITY LOCK (ALL FRAMES):');
          lines.push(`• ${veilRuleObj.strict}`);
        }
        if (customDirection.trim()) {
          lines.push('');
          lines.push('ADDITIONAL CHOREOGRAPHY DIRECTION:');
          lines.push(customDirection.trim());
        }
        lines.push('');
        lines.push('TEMPORAL STABILITY & ARTIFACT SAFEGUARDS:');
        if (hasVidObfusc) {
          const cleanObfLbl = (values.vidFaceObfuscMode?.label || vidObfuscMode).replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim();
          lines.push(`• Face Privacy Safeguard: Conceal facial features strictly per chosen obfuscation method (${cleanObfLbl}) across all motion frames without revealing clear identity portraits.`);
        }
        if (isAiFace) {
          lines.push('• AI-Generated Face & Dermal Coherence: Synthesize a fresh, photorealistic, unique face autonomously with natural skin texture, visible pores, and coherent temporal geometry across all frames, completely decoupled from reference facial identity.');
        } else if (checkState.noMorph) {
          lines.push('• Zero Facial Morphing: Facial bone structure, skin tone, and micro-pores remain 100% locked cleanly across head rotation.');
        }
        if (checkState.hairLock) {
          const cleanHairLbl = (values.vidHair?.label || 'style').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim() || 'style';
          lines.push(`• Exact Hair Geometry Lock: Keep selected haircut (${isVidRefHaircut ? 'the reference haircut' : cleanHairLbl}) length and crown constant without morphing length mid-clip.`);
        }
        if (checkState.fingerLock) lines.push('• Smooth Hand & Limb Continuity: Five anatomically coherent fingers per hand with realistic joint inertia and zero extra floating hands.');
        lines.push(`• Body Size & Proportion Lock: ${root.AfterglowRealism.getBodyProportionBullet({ isAiFace })}`);
        lines.push(`• Skin & Pore Realism: ${root.AfterglowRealism.getSkinRealismBullet()}`);
        lines.push(`• Hair Fiber & Scalp Realism: ${root.AfterglowRealism.getHairRealismBullet({ moisture: vidHairMoisture })}`);
        lines.push(`• Documentary Cinema Realism: ${root.AfterglowRealism.getDocumentaryPhotoBullet({ isVideo: true })}`);
        if (checkState.solitaryRule) lines.push('• Solitary Female Subject: Strictly zero secondary women appearing dynamically anywhere in background crowds or passing extras.');
        if (checkState.bgLock) lines.push('• Fixed Environmental Geometry: Walls, mirrors, furniture, and chair legs stay solid and non-warping during camera motion.');
        if (checkState.seamlessLoop) lines.push(`• Seamless Loop Continuity: The concluding frame matches the opening frame in ${isVidHideEyes ? 'head tilt and hair drape' : 'head tilt, gaze vector, and hair drape'} for seamless endless looping.`);
      }

      const negs = [
        isAiFace
          ? 'temporal face jitter, rubber melting features, fluctuating skin tone'
          : 'facial identity morphing during head turn, melting jaw features, fluctuating skin tone',
        'hair suddenly growing longer or changing cut mid-clip, flickering stray bangs',
        'rubber warping arms, floating disembodied barber/MUA tools',
        'secondary women walking into frame, warping walls, flickering strobe noise',
        ...root.AfterglowRealism.getAntiAiNegatives({ isAiFace, moisture: vidHairMoisture })
      ];
      if (isAiFace && refDirectives?.negativeAdditions?.length) negs.push(...refDirectives.negativeAdditions);
      const vidObfuscNegs = getObfuscNegatives(vidObfuscMode);
      if (vidObfuscNegs.length) negs.push(...vidObfuscNegs);
      if (veilRuleObj?.neg) negs.push(veilRuleObj.neg);
      if (vidHairMoisture === 'wet') negs.push('hair magically drying out mid-shot');
      else if (vidHairMoisture === 'dry') negs.push('sudden unexplained wet slicked clumps');
      if (checkState.seamlessLoop) negs.push('jump cut at loop point, jarring pose mismatch between final and first frame');
      if (checkState.noText) negs.push('subtitles, corner watermarks, UI overlays, weird text glyphs');
      if (extraNegative.trim()) negs.push(extraNegative.trim());

      const dedupedNegs = dedupeNegatives(negs);
      if (isAiFace && refDirectives?.closingMandate) {
        lines.push('');
        lines.push(refDirectives.closingMandate);
      }
      lines.push('');
      lines.push('AVOID / NEGATIVE GUIDANCE:');
      dedupedNegs.forEach(n => lines.push('• ' + n));

      const moistMap = { dry: 'Dry Blown-out', damp: 'Damp Misted', wet: 'Soaked Wet' };
      const sumIds = ['vidCameraMove', 'vidFramerate', 'vidBeatMid', 'vidHair', 'vidHairFaceCoverage', ...(hasVidObfusc ? ['vidFaceObfuscMode'] : [])];
      const summaryTags = sumIds.filter(id => ctx.fields[id] && values[id]).map(id => ({ label: ctx.fields[id].label, value: values[id].label }));
      summaryTags.splice(3, 0, { label: 'Moisture', value: moistMap[vidHairMoisture] || 'Dry' });

      syncModeButtons();
      const fieldStatus = {};
      const mark = (id, status, reason, source) => { if (ctx.fields?.[id]) fieldStatus[id] = { status, reason, source }; };
      if (wardrobeMode === 'separates') {
        mark('vidOutfit', 'ignored', 'Separates mode active', 'wardrobe');
        mark('vidOutfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
      } else {
        ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
      }
      if (vidHairMoisture === 'wet') mark('vidHair', 'rewritten', 'Soaked wet motion physics applied', 'moisture');
      else if (vidHairMoisture === 'damp') mark('vidHair', 'rewritten', 'Damp misted motion texture applied', 'moisture');
      if (veilTier === '80_85' || veilTier === '95_100') {
        mark('vidFacialMicroMotion', 'ignored', `Occluded by ${veilTier.replace('_', '–')}% Hair Veil`, 'veil');
      }
      if (root.AfterglowRefPicker?.isFieldLocked) {
        Object.keys(ctx.fields || {}).forEach(id => {
          if (root.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
        });
      }

      return {
        text: lines.join('\n').replace(/\n{3,}/g, '\n\n'),
        wordCountSuffix: compactMotionMode ? 'Compact Video' : '3-Beat Cinema',
        summaryTags,
        fieldStatus
      };
    },

    onInit(api, ctx) {
      document.getElementById('btnStructuredMode')?.addEventListener('click', () => {
        compactMotionMode = false;
        syncModeButtons();
        api.buildPrompt();
        api.toast('🎬 Switched to 3-Beat Chronological Detailed Script');
      });
      document.getElementById('btnCompactMotion')?.addEventListener('click', () => {
        compactMotionMode = true;
        syncModeButtons();
        api.buildPrompt();
        api.toast('⚡ Switched to Compact Cinema Motion Prose');
      });
      let prevNoMorph = ctx.checkState.noMorph;
      let wasAiFace = root.AfterglowRefPicker?.getFaceMode?.() === 'ai_generated';
      if (wasAiFace) {
        ctx.checkState.noMorph = false;
      }
      root.AfterglowRefPicker?.addListener?.((st) => {
        const isNowAi = !!(st && st.faceMode === 'ai_generated');
        if (isNowAi && !wasAiFace) {
          prevNoMorph = ctx.checkState.noMorph;
          ctx.checkState.noMorph = false;
        } else if (!isNowAi && wasAiFace) {
          ctx.checkState.noMorph = prevNoMorph;
        }
        wasAiFace = isNowAi;
        const chkNoMorphEl = document.getElementById('chkNoMorph');
        const chkNoMorphWrap = chkNoMorphEl?.closest('.check');
        if (chkNoMorphWrap) chkNoMorphWrap.style.display = isNowAi ? 'none' : 'flex';
        if (chkNoMorphEl) chkNoMorphEl.checked = !!ctx.checkState.noMorph;
      });
      api.saveCustomVidPreset = (name) => api.saveCustomPreset(name);
      api.exportVidPresets = (optName) => api.exportPresets(optName);
      api.importVidPresetsFromData = (data) => api.importPresetsFromData(data);
    },

    extraApi: (ctx) => ({
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts,
      setCompactMode: (b) => { compactMotionMode = !!b; syncModeButtons(); ctx.buildPrompt(); }
    })
  };

  root.AfterglowEngine.createStudio(studioConfig);
})(window);
