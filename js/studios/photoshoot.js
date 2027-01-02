(function (root) {
  'use strict';

  const D = root.AfterglowDatasets;
  const {
    O, expandOpts, getItemCategory,
    HAIR_FAMILIES, hair, hairFaceCoverageOpts,
    OUTFIT_FAMILIES, outfit,
    TOP_FAMILIES, topPieces,
    BOTTOM_FAMILIES, bottomPieces, midriffStylings,
    faceObfuscModeOpts, bikeScenes, dateVenues, coupleInteractions,
    hairColor, hairFinish, outfitFit, accessories, makeup,
    pose, expression, gesture, framing, angle, lens, composition,
    background, lighting, style, mood, grade, aspect, quality,
    placeDetail, malePresenceOpts, maleInteractionOpts,
    fringeDetail, parting, hairVolume, hairAccessories,
    neckline, sleeves, fabric, palette, footwear, layering,
    nailStyle, lipLook, eyeLook, stance, gaze, motion, interaction,
    setProps, timeOfDay, weather, depth, focusDetail, filmFeel, shotEnergy,
    ponyTailFallOpts, ponyTailEndOpts, ponyBaseHeightOpts, ponyBaseWrapOpts, ponyTailStyleOpts,
    sideSweepSideOpts, sideSweepFlipOpts, sideSweepEndOpts, sideSweepFinishOpts,
    POSE_FAMILIES, SHOT_FAMILIES, SCENE_FAMILIES, LIGHTING_FAMILIES,
    browStyle, complexion, garmentDetail, accentColors, sceneActivity,
    cameraDistance, blurControl, cropRules, photoTexture,
    hairTexture, hairColorTechnique, ponyStyle, hairLength,
    styleEra, eyewear, bag, locale, season
  } = D;

  const {
    parseVeilTier, detectHairArchitecture, getVeilRule,
    sanitizeHairForVeil, sanitizeMakeupForVeil, sanitizeHiddenFaceText,
    sanitizeForAiFace, neutralizeHeritageForAiFace, dedupeNegatives,
    buildObfuscClause, getObfuscNegatives
  } = root.AfterglowVeil;

  const {
    COLLAGE_UPLOADED_HAIRS, COLLAGE_UPLOADED_OUTFITS, COLLAGE_UPLOADED_GLASSES
  } = root.AfterglowCollages || {};

  const withAuto = (arr) => [O('Auto · follow my other choices', ''), ...arr];

  const makeoverOpts = expandOpts([
    ['Solo reveal after salon styling', 'the sleek post-makeover haircut has just been completed, showcasing her finished salon styling with a confident, candid reaction as a solo subject'],
    ['Reveal right after salon', 'the makeover has just been completed, and she is excited to reveal her new look'],
    ['Just stepped out of salon', 'she has just stepped out of the salon, showing off her new hairstyle'],
    ['Fresh salon finish', 'the finished styling has settled beautifully with natural bounce and clean movement just after the makeover'],
    ['Candid reveal reaction', 'she is enjoying a spontaneous makeover reveal moment'],
    ['First look in studio', 'she has just entered the studio for the first shots after her makeover'],
    ['Between-shot reset', 'the photographer catches a natural moment between formal poses'],
    ['Showcasing finished haircut', 'she is casually showcasing the finished haircut to the photographer'],
    ['Fresh styling, still settling', 'her freshly styled hair is settling naturally as she moves'],
    ['Mid-makeover pause with butterfly section clips still pinned in crown', 'mid-makeover hair-work moment: colorful salon butterfly sectioning clips remain neatly pinned across her upper crown while freshly cut lower layers frame her cheekbones'],
    ['Mid-cut damp hair restyle pause with fresh wispy ends', 'in-progress styling moment: freshly trimmed hair hangs gleaming and lightly damp with sharp piecey separation along her jawline between cutting stages'],
    ['Self-adjusting damp curtain bangs & tucking strays between takes', 'live hair-work reset: captured mid-motion as she lightly rakes and adjusts glistening damp curtain bangs and tucks stray locks between studio takes'],
    ['Holding brushed aluminum mist bottle during live hair reset', 'between-frame misting moment: holding a brushed aluminum salon water spritzer casually in one hand after misting moisture into restless hair strands'],
    ['Freshly razor-feathered ends with clipped wisps resting on shoulders', 'raw mid-makeover moment: newly razor-feathered ends settle organically around her neck with a few delicate freshly cut hair wisps resting visibly along her bare shoulders'],
    ['Half-clipped aluminum duckbill wave-set framing cheekbones', 'sculptural in-progress pin-wave moment: flat matte metal aluminum duckbill clips hold glossy combed wave ridges along one temple while the opposite side drapes naturally'],
    ['Pausing mid-parting change with steel pintail comb at hairline', 'live restyle pause: holding a slender carbon pintail comb gently at her parting line mid-way through switching from a center part into a sweeping deep side part'],
    ['Running spread fingers upward through damp crown blowout pause', 'active between-pass pause: fingers slid softly upward through warm damp-to-dry blowout layers to let fresh crown volume settle before key lighting'],
    ['Freshly blunted jawline perimeter straight out of cutting chair', 'immediate post-cut pause: crisp freshly blunted ends hold raw geometric salon precision just moments after standing up from the cut'],
    ['Between-shot bang micro-trim pause on low studio stool', 'in-progress detail pause: seated upright on a studio stool immediately between micro-trim passes as fine front wisps settle across her brow'],
    ['Mid-blowout thermal round-brush bend cooling along cheekbones', 'in-progress blowout transition: freshly heated, curved C-bend lengths cool down into bouncy glass-smooth shape right around her chin and collarbones'],
    ['Stepping onto mark straight out of active mist-and-comb restyle', 'live editorial changeover: stepping effortlessly onto the studio floor moments after fresh spray-bottle misting and fine comb shaping'],
    ['Mid-shoot flat-iron C-curve bevel touch-up under key lights', 'live thermal touch-up pause: glassy freshly beveled front ends catch crisp studio specular light immediately after a titanium straightener pass'],
    ['Backstage cordless clipper fade touch-up before runway walk', 'backstage fashion prep: cordless clippers buzz lightly along her temple fade and neckline for crisp last-minute edge definition before she steps onto the runway'],
    ['Cooling scalp tonic & temple lotion massage between takes', 'between-shot studio treatment: soothing cooling botanical tonic and lotion patted into her freshly cut temples and scalp, refreshing her look under hot lights'],
    ['Zero-gap trimmer hairline edge-up at makeup vanity', 'vanity touch-up moment: leaning toward the lighted vanity mirror as a detail trimmer buzzes cleanly along her temple points and front hairline for a crisp architectural silhouette'],
    ['Straight-razor clean-up pause with warm lather on nape', 'in-studio barber detailing: pausing between editorial poses as warm lather is applied and a folding straight razor sweeps the neckline and temple perimeter clean'],
    ['Dramatic big-chop reveal moment', 'post-chop editorial reveal: holding her freshly severed long hair lightly beside her collarbone to show the fresh transformation'],
    ['Post-salon collar bounce with tiny stray hair wisps', 'authentic post-cut moment: tiny freshly cut hair wisps rest lightly near her collarbone just after finishing'],
    ['Post-wash towel-turban unwrap moment', 'fresh-from-basin moment: unwrapping a white cotton towel turban from her crown as freshly styled hair settles'],
    ['Half-pinned salon alligator clips holding upper crown layers', 'mid-styling studio moment: matte black salon alligator clips hold upper crown tiers high while underlayers settle smoothly'],
    ['Post-champi glossy oil-ritual finish', 'traditional oil-ritual finish: hair gleams with rich nourishing herbal oil luster straight after an authentic champi session'],
    ['Freshly buzzed nape undercut reveal', 'bold undercut reveal: showcasing a crisp newly buzzed nape undercut beneath upper layers'],
    ['Mirror-check candid reaction admiring fresh styling', 'spontaneous studio mirror moment: glancing into a mirror with genuine delight at her freshly styled hair'],
    ['Mid-diffuser curl scrunch pause with damp bouncy ringlets', 'live curl-setting moment: freshly cut damp waves hold soft defined spring right after diffuser cupping'],
    ['Velcro crown rollers still pinned during glam prep', 'editorial backstage moment: large self-grip crown rollers remain set at her top roots for lift while lower layers fall sleek around her neck'],
    ['Talc-dusted neck brush final sweep before stepping on set', 'final barbershop polish: soft white talcum powder faintly dusts her neck moments after a horsehair duster sweeps away the last clippings'],
    ['Post-makeover solo celebration shaking out fresh hair', 'joyful makeover reaction: tossing her head gently sideways to feel the effortless airy bounce of her freshly cut hair for the first time']
  ]);

  const modeOpts = [
    O('Edit the supplied reference', 'Edit the supplied reference image, preserving the same adult woman and making only the requested styling and photoshoot changes'),
    O('New image using reference identity', 'Create a new photograph using the supplied reference image as identity guidance for the same adult woman')
  ];

  // --- Collage Pose Packs ---
  const COLLAGE_POSE_PACKS = {
    auto: { label: 'Auto / Default Pose (Use selected Pose & Expression across grid)', panels: [] },
    casual_seductive: { label: '🔥 Casual Seductive 2×2 (Forward Lean → Arm-Lift → 3/4 Glance → Playful Wink)', panels: ['PANEL 1 (Top-Left): Leaning slightly forward toward the lens with angled shoulders, chin tilted slightly down, relaxed sultry half-smile, direct eye contact.', 'PANEL 2 (Top-Right): Raising one arm behind the head lightly touching the back of the hair, torso turned subtly, looking steadily toward the camera with a confident parted-lip expression.', 'PANEL 3 (Bottom-Left): Turned 3/4 sideways with one shoulder nudged forward, glancing back over the shoulder toward the lens with a soft coy smile.', 'PANEL 4 (Bottom-Right): Head tilted slightly forward in a playful wink with a warm parted-lip smile, one shoulder angled inward toward the lens.'] },
    bedroom_candid: { label: '🛏️ Bedroom Candid 2×2 (Chin on Hand → Knees-Up Lean → Downward Shy Smile → Hair Tuck)', panels: ['PANEL 1 (Top-Left): Seated relaxed leaning slightly forward, chin resting lightly on knuckles, warm candid smile looking straight at the lens.', 'PANEL 2 (Top-Right): Raising one arm behind the head while leaning slightly back onto the other palm, relaxed torso arch and soft alluring gaze.', 'PANEL 3 (Bottom-Left): Head tilted downward with eyes lowered in a shy amused smile as front hair drapes naturally.', 'PANEL 4 (Bottom-Right): Lightly tucking a side strand near the ear with delicate fingers, glancing softly up toward the camera through lashes.'] },
    playful_wink: { label: '😉 Playful Wink & Smirk 2×2 (Warm Smile → Collarbone Touch → Coy Chin-Down → Cheeky Wink)', panels: ['PANEL 1 (Top-Left): Seated leaning slightly forward with relaxed shoulders and a bright warm candid smile toward the camera.', 'PANEL 2 (Top-Right): Resting one hand lightly along the neck and collarbone, head tilted slightly, sultry parted-lip half-smile.', 'PANEL 3 (Bottom-Left): Chin tilted down looking up through lashes with a flirty raised-brow smirk and soft parted lips.', 'PANEL 4 (Bottom-Right): Playful wink with one eye closed and a warm parted-lip smile, leaning slightly closer into the frame.'] },
    glasses_flirty: { label: '👓 Glasses & Flirty Candid 2×2 (Peek Over Frames → Arm Behind Head → Side Profile → Wink)', panels: ['PANEL 1 (Top-Left): Leaning gently forward peeking over eyewear frames with a soft parted-lip pout and natural front hair framing.', 'PANEL 2 (Top-Right): One arm raised behind the head resting lightly near the crown, gazing steadily through the glasses toward the camera.', 'PANEL 3 (Bottom-Left): Turned 3/4 sideways showing cheekbone contour and eyewear side temple, glancing back with a coy half-smile.', 'PANEL 4 (Bottom-Right): Subtle head tilt and playful wink behind the frames with relaxed shoulders and natural indoor light.'] },
    over_shoulder_tease: { label: '💃 Over-Shoulder Tease 2×2 (Front Lean → 3/4 Turn → Back-Glance → Soft Lip-Bite)', panels: ['PANEL 1 (Top-Left): Leaning forward with elbows relaxed, shoulders angled, and an alluring gaze through lashes.', 'PANEL 2 (Top-Right): Turned 3/4 sideways with one shoulder raised softly, glancing toward the camera with a calm parted-lip half-smile.', 'PANEL 3 (Bottom-Left): Turned further away looking back over the shoulder, clearly showing the back and side silhouette of the selected haircut.', 'PANEL 4 (Bottom-Right): Facing back toward the lens with a soft lip-bite and warm relaxed eyes.'] },
    coy_shy_smile: { label: '🌸 Coy Shy Smile 2×2 (Chin on Knuckles → Sideways Laugh → Downlook → Direct Smile)', panels: ['PANEL 1 (Top-Left): Chin resting lightly on knuckles with a tilted head and warm candid smile.', 'PANEL 2 (Top-Right): Glancing sideways off-camera with a shy amused smile and relaxed posture.', 'PANEL 3 (Bottom-Left): Chin tilted downward in a coy downward smile with eyes lowered softly.', 'PANEL 4 (Bottom-Right): Facing the camera squarely with a gentle direct smile and calm relaxed shoulders.'] },
    morning_golden_selfie: { label: '☀️ Morning Golden Selfie 2×2 (Hair Touch → Relaxed Back-Lean → Collarbone Frame → Warm Gaze)', panels: ['PANEL 1 (Top-Left): Both hands raised softly near the sides of the head framing the hair with a dreamy half-lidded gaze.', 'PANEL 2 (Top-Right): Leaning back casually on one palm with a relaxed torso arch and soft parted-lip smile.', 'PANEL 3 (Bottom-Left): Resting fingertips lightly on the collarbone while looking sideways toward window light with a gentle smile.', 'PANEL 4 (Bottom-Right): Leaning closer toward the lens with warm eyes and effortless natural skin glow.'] },
    six_panel_candid: { label: '🎞️ 6-Panel Candid Series 2×3 (Side Glance → Shoulder Nudge → Arm-Lift → Crown Touch → Chin-Down → Soft Smile)', panels: ['PANEL 1 (Top-Left): Turned slightly sideways looking down-left with a serene coy smile.', 'PANEL 2 (Top-Center): One shoulder nudged forward, head angled down with a soft relaxed smile.', 'PANEL 3 (Top-Right): One arm raised behind the head resting lightly near the crown, looking sideways in relaxed 3/4 profile.', 'PANEL 4 (Bottom-Left): Arm raised gently touching the crown, chin tilted slightly down with a calm half-smile.', 'PANEL 5 (Bottom-Center): Head tilted downward toward the shoulder with eyes lowered and a quiet dreamy expression.', 'PANEL 6 (Bottom-Right): Angled 3/4 toward the light with a gentle unposed smile and natural posture.'] },
    six_panel_flirty_mix: { label: '✨ 6-Panel Flirty Mix 2×3 (Forward Lean → Arm Behind Head → Ear Tuck → 3/4 Glance → Lip-Bite → Playful Wink)', panels: ['PANEL 1 (Top-Left): Leaning slightly forward toward the lens with angled shoulders and a sultry parted-lip half-smile.', 'PANEL 2 (Top-Center): One arm raised behind the head resting lightly near the hair, looking steadily through lashes.', 'PANEL 3 (Top-Right): Touching lightly near the ear with a coy head tilt and warm eyes.', 'PANEL 4 (Bottom-Left): Turned 3/4 sideways glancing back toward the camera with a flirty raised-brow smirk.', 'PANEL 5 (Bottom-Center): Resting one hand lightly on the collarbone with a soft lip-bite and relaxed gaze.', 'PANEL 6 (Bottom-Right): Head tilted playfully in a warm wink with a parted-lip smile.'] },
    mirror_selfie_tease: { label: '✨ Mirror & Vanity 2×2', panels: ['PANEL 1 (Top-Left): Both hands raised softly near the temples framing the hair with a warm candid gaze.', 'PANEL 2 (Top-Right): Resting one hand lightly along the collarbone with a soft lip-bite and relaxed eyes.', 'PANEL 3 (Bottom-Left): Turned 3/4 sideways looking back over the shoulder with a coy half-smile.', 'PANEL 4 (Bottom-Right): Leaning slightly closer with a playful wink and warm parted-lip smile.'] },
    couch_lounging_sultry: { label: '🛋️ Couch Lounging 2×2 (Back-Lean Arch → Chin on Knuckles → Collarbone Touch → Direct Gaze)', panels: ['PANEL 1 (Top-Left): Leaning casually back on one supporting palm with a relaxed torso arch and dreamy half-lidded gaze.', 'PANEL 2 (Top-Right): Seated forward with chin resting lightly on bent knuckles and a warm candid smile.', 'PANEL 3 (Bottom-Left): Resting fingertips lightly on the neck and collarbone with a sultry parted-lip half-smile.', 'PANEL 4 (Bottom-Right): Leaning slightly forward toward the lens with angled shoulders and an alluring gaze through lashes.'] },
    window_light_soft: { label: '☀️ Window Light Soft 2×2', panels: ['PANEL 1 (Top-Left): Seated near soft window light glancing sideways with a shy amused smile.', 'PANEL 2 (Top-Right): Lightly tucking a side strand behind the ear with a gentle head tilt and warm eyes.', 'PANEL 3 (Bottom-Left): Chin tilted softly downward in a coy smile as soft light traces her cheekbone.', 'PANEL 4 (Bottom-Right): Facing the camera squarely with a relaxed warm smile and natural posture.'] },
    fresh_tousled_vibe: { label: '💧 Fresh & Tousled 2×2 (Crown Lift → Both Hands Framing → Shoulder Nudge → Soft Pout)', panels: ['PANEL 1 (Top-Left): One arm raised behind the head lifting the back crown naturally with a calm half-smile.', 'PANEL 2 (Top-Right): Both hands raised softly near the sides of the head framing the hair with relaxed eyes.', 'PANEL 3 (Bottom-Left): One shoulder nudged forward looking up through lashes with a flirty raised-brow smirk.', 'PANEL 4 (Bottom-Right): Leaning slightly forward with a soft parted-lip pout and effortless tousled texture.'] },
    editorial_close_portraits: { label: '📸 Editorial Close Portraits 2×2 (Chin-Tilted Gaze → 3/4 Profile → Lip-Bite → Flirty Smirk)', panels: ['PANEL 1 (Top-Left): Close framing with chin tilted slightly down, looking up through lashes with an alluring gaze.', 'PANEL 2 (Top-Right): Turned 3/4 sideways showing sharp jawline contour and relaxed parted lips.', 'PANEL 3 (Bottom-Left): Fingertips grazing the neck with a subtle lip-bite and warm focused eyes.', 'PANEL 4 (Bottom-Right): Direct lens contact with a flirty raised-brow smirk and poised shoulders.'] },
    date_night_ready: { label: '🌙 Date-Night Ready 2×2 (Neckline Touch → Over-Shoulder → Raised-Brow Smirk → Playful Wink)', panels: ['PANEL 1 (Top-Left): Resting one hand lightly near the neckline and collarbone with a sultry parted-lip half-smile.', 'PANEL 2 (Top-Right): Turned 3/4 sideways glancing back over the shoulder with a coy smile.', 'PANEL 3 (Bottom-Left): Leaning subtly forward with angled shoulders and a flirty raised-brow smirk.', 'PANEL 4 (Bottom-Right): Head tilted playfully in a warm wink with relaxed evening poise.'] },
    six_panel_bedroom_story: { label: '🎞️ 6-Panel Bedroom Story 2×3 (Forward Lean → Back-Lean Arch → Chin on Hand → Ear Tuck → Coy Downlook → Wink)', panels: ['PANEL 1 (Top-Left): Leaning slightly forward toward the lens with angled shoulders and a sultry parted-lip half-smile.', 'PANEL 2 (Top-Center): Leaning back casually on one palm with a relaxed torso arch and dreamy half-lidded gaze.', 'PANEL 3 (Top-Right): Propping chin lightly on bent knuckles with a warm candid smile.', 'PANEL 4 (Bottom-Left): Tucking front hair lightly behind one ear with a shy amused smile.', 'PANEL 5 (Bottom-Center): Head tilted downward with eyes lowered in a soft coy smile.', 'PANEL 6 (Bottom-Right): Leaning closer with a playful wink and warm parted-lip smile.'] },
    six_panel_hair_showcase: { label: '💇‍♀️ 6-Panel Hair Showcase 2×3 (Front Frame → Crown Lift → Left 3/4 → Right 3/4 → Hair Tousle → Over-Shoulder)', panels: ['PANEL 1 (Top-Left): Facing forward with both hands softly framing the sides of the hair and a warm smile.', 'PANEL 2 (Top-Center): One arm raised behind the head lifting crown volume with a confident half-smile.', 'PANEL 3 (Top-Right): Turned 3/4 left showcasing the side profile, jawline layering, and silhouette.', 'PANEL 4 (Bottom-Left): Turned 3/4 right glancing softly toward the camera with relaxed shoulders.', 'PANEL 5 (Bottom-Center): Running spread fingers lightly through the hair with a dreamy half-lidded gaze.', 'PANEL 6 (Bottom-Right): Looking back over the shoulder to clearly display the back length and ends of the cut.'] },
    car_golden_hour: { label: '🚗 Car Passenger Golden-Hour 2×2 (Window Lean → Seatbelt Glance → Visor Smile → Wink)', panels: ['PANEL 1 (Top-Left): Leaning gently against the passenger car window bathed in warm golden-hour sunlight with a dreamy half-lidded gaze.', 'PANEL 2 (Top-Right): Glancing sideways toward the driver-side camera with one hand resting lightly on the collarbone and a soft half-smile.', 'PANEL 3 (Bottom-Left): Chin tilted slightly down with sun-kissed highlights across her cheekbones and a shy amused smile.', 'PANEL 4 (Bottom-Right): Leaning closer toward the lens with a playful wink and warm parted-lip smile.'] },
    elevator_mirror_selfie: { label: '📸 Elevator / Full-Length Mirror 2×2', panels: ['PANEL 1 (Top-Left): Standing relaxed with one hip tilted and a confident sultry half-smile.', 'PANEL 2 (Top-Right): Raising one arm lightly to adjust the back crown of her hair while gazing steadily at the lens.', 'PANEL 3 (Bottom-Left): Turned 3/4 sideways glancing back over the shoulder with a coy smile.', 'PANEL 4 (Bottom-Right): Leaning slightly forward with one shoulder nudged ahead and a warm candid smile.'] },
    cafe_table_candid: { label: '☕ Café Table Candid 2×2 (Chin on Hand → Relaxed Lean → Laugh Away → Direct Gaze)', panels: ['PANEL 1 (Top-Left): Seated at a cozy café table with chin resting lightly on bent knuckles and a warm candid smile.', 'PANEL 2 (Top-Right): Leaning slightly forward over the table with angled shoulders and an alluring gaze through lashes.', 'PANEL 3 (Bottom-Left): Glancing sideways toward the window with a shy amused smile and soft natural light.', 'PANEL 4 (Bottom-Right): Facing the camera with fingertips resting lightly near the neck and a soft lip-bite.'] },
    balcony_breeze_six: { label: '🌇 Balcony Breeze 2×3 (Railing Lean → Hair Tuck → Wind Tousle → Over-Shoulder → Soft Smile → Wink)', panels: ['PANEL 1 (Top-Left): Leaning lightly forward against a sunlit balcony railing with a sultry parted-lip half-smile.', 'PANEL 2 (Top-Center): Tucking a loose strand behind her ear with a coy head tilt.', 'PANEL 3 (Top-Right): Raising one arm behind her head as gentle evening breeze lifts her hair naturally.', 'PANEL 4 (Bottom-Left): Turned 3/4 sideways looking back over her shoulder at golden dusk.', 'PANEL 5 (Bottom-Center): Resting fingertips lightly on her collarbone with a dreamy half-lidded gaze.', 'PANEL 6 (Bottom-Right): Head tilted playfully in a warm wink with relaxed shoulders.'] },
    silk_slip_seduction: { label: '🥂 Silk Slip & Collarbone Seduction 2×2 (Strap Slip → Lip-Bite → Back-Arch → Lash Wink)', panels: ['PANEL 1 (Top-Left): Off-shoulder strap slipped slightly with a sultry parted-lip half-smile and warm eye contact.', 'PANEL 2 (Top-Right): Fingertips grazing lightly along her neck and collarbone with a soft lip-bite.', 'PANEL 3 (Bottom-Left): Leaning back casually on one palm with a graceful torso arch and dreamy half-lidded gaze.', 'PANEL 4 (Bottom-Right): Leaning closer toward the lens with a playful wink.'] },
    lip_bite_mirror_tease: { label: '💋 Mirror Lip-Bite & Lash Peek 2×2 (Lash Peek → Lip-Bite → Hair Sweep → Coy Wink)', panels: ['PANEL 1 (Top-Left): Chin dipped low gazing up through lashes with an alluring, magnetic expression.', 'PANEL 2 (Top-Right): Softly biting her lower lip while tilting her head in warm ambient light.', 'PANEL 3 (Bottom-Left): Sweeping hair across one shoulder to expose her jawline and collarbone.', 'PANEL 4 (Bottom-Right): Playful raised-brow smirk and cheeky wink toward the mirror.'] },
    velvet_couch_allure: { label: '🛋️ Velvet Lounge Allure 2×2 (Forward Lean → Arm Behind Head → Side Glance → Direct Smirk)', panels: ['PANEL 1 (Top-Left): Seated leaning forward on a plush lounge sofa with angled shoulders and sultry eyes.', 'PANEL 2 (Top-Right): One arm raised behind her head lifting crown volume with a confident parted-lip smile.', 'PANEL 3 (Bottom-Left): Turned 3/4 sideways glancing back over her shoulder in warm lamp glow.', 'PANEL 4 (Bottom-Right): Direct lens contact with a teasing, confident half-smile.'] },
    off_shoulder_glamour: { label: '✨ Off-Shoulder Evening Glamour 2×2 (Collarbone Touch → 3/4 Profile → Chin on Hand → Wink)', panels: ['PANEL 1 (Top-Left): Resting fingertips lightly on her bare collarbone with a dreamy half-lidded gaze.', 'PANEL 2 (Top-Right): Turned 3/4 sideways showing sleek jawline contour and soft parted lips.', 'PANEL 3 (Bottom-Left): Chin resting lightly on bent knuckles with a coy, inviting smile.', 'PANEL 4 (Bottom-Right): Head tilted playfully in a warm wink with evening bokeh.'] },
    six_panel_sultry_glaze: { label: '🔥 6-Panel Sultry Candlelight 2×3 (Forward Lean → Lip-Bite → Arm-Lift → Collarbone → Over-Shoulder → Wink)', panels: ['PANEL 1 (Top-Left): Leaning slightly forward in warm candlelight with a sultry half-smile.', 'PANEL 2 (Top-Center): Soft lower-lip bite glancing up through lashes.', 'PANEL 3 (Top-Right): One arm raised behind her head lifting tousled hair.', 'PANEL 4 (Bottom-Left): Fingertips tracing her collarbone in soft golden rim light.', 'PANEL 5 (Bottom-Center): Turned 3/4 sideways looking back over her shoulder.', 'PANEL 6 (Bottom-Right): Leaning close with a playful parted-lip wink.'] },
    six_panel_wink_and_tease: { label: '😉 6-Panel Playful Wink & Hair-Play 2×3 (Lash Peek → Ear Tuck → Smirk → Back-Lean → Chin-Down → Wink)', panels: ['PANEL 1 (Top-Left): Peeking up through lashes with a teasing parted-lip pout.', 'PANEL 2 (Top-Center): Tucking front hair behind her ear with a coy head tilt.', 'PANEL 3 (Top-Right): Flirty raised-brow smirk leaning slightly toward the lens.', 'PANEL 4 (Bottom-Left): Leaning back on one palm with a relaxed, alluring gaze.', 'PANEL 5 (Bottom-Center): Chin tilted down with a soft shy smile.', 'PANEL 6 (Bottom-Right): Cheeky playful wink with warm parted-lip smile.'] },
    ps_seductive_strap_tease: { label: '🔥 Strap Slip & Collarbone Gaze 2×2', panels: ['PANEL 1 (Top-Left): One shoulder strap slipped lightly with a sultry parted-lip half-smile.', 'PANEL 2 (Top-Right): Fingertips grazing her collarbone with heavy-lidded eyes.', 'PANEL 3 (Bottom-Left): Turned 3/4 sideways looking back over her shoulder.', 'PANEL 4 (Bottom-Right): Leaning close toward the lens with a playful wink.'] },
    ps_seductive_chin_hand: { label: '💋 Chin-on-Hand & Lash Allure 2×2', panels: ['PANEL 1 (Top-Left): Chin resting lightly on knuckles looking up through lashes.', 'PANEL 2 (Top-Right): Soft lower-lip bite with angled shoulders.', 'PANEL 3 (Bottom-Left): Raising one arm behind her head lifting crown layers.', 'PANEL 4 (Bottom-Right): Confident raised-brow smirk toward the camera.'] },
    ps_seductive_afterdark: { label: '🌙 After-Dark Lamp Glow 2×2', panels: ['PANEL 1 (Top-Left): Dim golden lamp light across cheekbones with parted lips.', 'PANEL 2 (Top-Right): Leaning back on one palm with relaxed torso arch.', 'PANEL 3 (Bottom-Left): Sweeping hair across one shoulder with a coy smile.', 'PANEL 4 (Bottom-Right): Direct magnetic eye contact leaning slightly forward.'] },
    ps_seductive_hair_play: { label: '💫 Finger-Through-Hair & Wink 2×2', panels: ['PANEL 1 (Top-Left): Running spread fingers lightly through her hair with dreamy gaze.', 'PANEL 2 (Top-Right): Tucking front strands behind her ear exposing jawline.', 'PANEL 3 (Bottom-Left): 3/4 sideways turn with soft parted-lip pout.', 'PANEL 4 (Bottom-Right): Playful wink with warm candid smile.'] },
    ps_seductive_close_lash: { label: '✨ Close-Up Lash Peek & Lip-Bite 2×2', panels: ['PANEL 1 (Top-Left): Tight medium close-up with chin dipped and alluring lash peek.', 'PANEL 2 (Top-Right): Subtle lower-lip bite in soft warm sidelight.', 'PANEL 3 (Bottom-Left): Fingertips resting lightly near her neck.', 'PANEL 4 (Bottom-Right): Coy downward half-smile.'] },
    ps_lifestyle_balcony_coffee: { label: '☕ Morning Balcony Coffee 2×2', panels: ['PANEL 1 (Top-Left): Holding warm mug by sunlit balcony railing.', 'PANEL 2 (Top-Right): Breeze lifting front hair wisps as she smiles softly.', 'PANEL 3 (Bottom-Left): Leaning sideways resting chin on hand.', 'PANEL 4 (Bottom-Right): Relaxed candid portrait.'] },
    ps_lifestyle_book_nook: { label: '📖 Cozy Window Reading Nook 2×2', panels: ['PANEL 1 (Top-Left): Curled by window cushion with relaxed shoulders.', 'PANEL 2 (Top-Right): Tucking hair behind ear looking out window.', 'PANEL 3 (Bottom-Left): Shy amused smile glancing toward camera.', 'PANEL 4 (Bottom-Right): Calm warm daylight portrait.'] },
    ps_lifestyle_golden_walk: { label: '🌅 Golden-Hour Stroll & Glance 2×2', panels: ['PANEL 1 (Top-Left): Mid-stride candid look back in warm sunset rim light.', 'PANEL 2 (Top-Right): Adjusting sunglasses/hair in soft breeze.', 'PANEL 3 (Bottom-Left): Turned 3/4 sideways with serene smile.', 'PANEL 4 (Bottom-Right): Close golden-hour portrait.'] },
    ps_lifestyle_rainy_window: { label: '🌧️ Rainy Window & Soft Light 2×2', panels: ['PANEL 1 (Top-Left): Leaning shoulder against rain-speckled windowpane.', 'PANEL 2 (Top-Right): Dreamy half-lidded gaze in cool diffused light.', 'PANEL 3 (Bottom-Left): Chin tilted down with gentle parted lips.', 'PANEL 4 (Bottom-Right): Soft candid smile.'] },
    ps_lifestyle_staircase_editorial: { label: '🏛️ Architectural Staircase Candid 2×2', panels: ['PANEL 1 (Top-Left): Seated casually on wide stone/wood steps.', 'PANEL 2 (Top-Right): Leaning forward resting forearms on knees.', 'PANEL 3 (Bottom-Left): Over-the-shoulder glance up the stairs.', 'PANEL 4 (Bottom-Right): Confident standing portrait.'] },
    indian_bedroom_selfie_quartet: {
      label: '🏠 Indian Bedroom Pose Quartet 2×2 (Neck-Hair Touch → Arm-Hold Tilt → Crown-Hair Lift → Cheek-Rest Lean)',
      panels: [
        'PANEL 1 (Top-Left): Seated in the bedroom with one hand resting lightly behind her neck under her hair, chin tilted slightly upward, soft parted-lip gaze at the camera.',
        'PANEL 2 (Top-Right): One hand gently holding her opposite upper arm/shoulder, head tilted softly with a calm, intimate expression toward the lens.',
        'PANEL 3 (Bottom-Left): One arm raised running fingers lightly through the crown of her hair, looking steadily at the camera with natural shoulder-length layers.',
        'PANEL 4 (Bottom-Right): Leaning slightly forward toward the lens with bent fingers resting lightly against her cheek and jawline, close-up candid gaze.'
      ]
    },
    ps_six_golden_window: { label: '☀️ 6-Panel Golden Window Story (2×3)', panels: ['PANEL 1 (Top-Left): Leaning gently beside a sunlit windowpane with relaxed shoulders and warm golden sidelight.', 'PANEL 2 (Top-Center): Tucking loose front hair strands behind her ear as daylight catches her collarbone.', 'PANEL 3 (Top-Right): Quiet 3/4 side profile gazing softly toward the bright window with calm poise.', 'PANEL 4 (Bottom-Left): Resting her chin lightly on bent knuckles at the sill with a reflective gaze.', 'PANEL 5 (Bottom-Center): Turning back slightly toward the lens with a soft, unposed warm smile.', 'PANEL 6 (Bottom-Right): Close closing portrait bathed in glowing amber afternoon warmth and steady gaze.'] },
    ps_six_mirror_glam: { label: '✨ 6-Panel Vanity Mirror Glam (2×3)', panels: ['PANEL 1 (Top-Left): Checking her reflection calmly in the illuminated vanity mirror with poised posture.', 'PANEL 2 (Top-Center): Fingertips resting delicately along her collarbone in soft warm bulb glow.', 'PANEL 3 (Top-Right): Subtle alluring lower-lip bite framed cleanly through the mirror glass.', 'PANEL 4 (Bottom-Left): Raising one arm gracefully behind her head to showcase hair volume and silhouette.', 'PANEL 5 (Bottom-Center): Pivoting into a flattering 3/4 turn with an over-the-shoulder glance at her reflection.', 'PANEL 6 (Bottom-Right): Close candid reflection portrait with a playful wink and warm luminous smile.'] },
    ps_six_cafe_afternoon: { label: '☕ 6-Panel Cozy Café Afternoon (2×3)', panels: ['PANEL 1 (Top-Left): Seated casually at a small marble café table with relaxed posture in soft daylight.', 'PANEL 2 (Top-Center): Cradling a warm ceramic cup lightly with both hands near her chin.', 'PANEL 3 (Top-Right): Glancing dreamily out the sunlit street window in quiet candid stillness.', 'PANEL 4 (Bottom-Left): Sweeping loose layered strands effortlessly back from her temple mid-moment.', 'PANEL 5 (Bottom-Center): Turning back across the table with a coy, amused half-smile.', 'PANEL 6 (Bottom-Right): Direct warm eye contact over the rim of her cup in cozy afternoon bounce light.'] },
    ps_six_evening_velvet: { label: '🌙 6-Panel Evening Velvet Lounge (2×3)', panels: ['PANEL 1 (Top-Left): Reclining back casually into a plush velvet sofa under moody amber lamp glow.', 'PANEL 2 (Top-Center): Chin dipped slightly downward offering an alluring soft lash peek toward the lens.', 'PANEL 3 (Top-Right): One arm draped loosely behind her head opening her silhouette in warm rim light.', 'PANEL 4 (Bottom-Left): Subtle parted-lip lower-lip bite with calm evening poise in deep shadows.', 'PANEL 5 (Bottom-Center): Pivoting sideways for a poised over-the-shoulder glance down the lounge.', 'PANEL 6 (Bottom-Right): Intimate close portrait with a slow, confident sultry smile in warm tungsten light.'] },
    ps_six_car_roadtrip: { label: '🚗 6-Panel Sunset Roadtrip (2×3)', panels: ['PANEL 1 (Top-Left): Leaning her elbow lightly on the open passenger window bathed in golden sunset.', 'PANEL 2 (Top-Center): Breeze sweeping loose hair strands playfully across her shoulder mid-drive.', 'PANEL 3 (Top-Right): Casual sideways smirk glancing toward the camera in warm dashboard glow.', 'PANEL 4 (Bottom-Left): Fingers resting lightly near her collarbone as amber sky reflects in the glass.', 'PANEL 5 (Bottom-Center): Spontaneous shy laugh with chin tucked slightly against the sunset breeze.', 'PANEL 6 (Bottom-Right): Playful wink closing frame with glowing horizon bokeh outside the car.'] },
    ps_six_monochrome_mood: { label: '🖤 6-Panel Monochrome Editorial (2×3)', panels: ['PANEL 1 (Top-Left): Clean frontal editorial poise lit by crisp high-contrast silver-gelatin sidelight.', 'PANEL 2 (Top-Center): Sculpted 3/4 profile highlighting jawline geometry and subtle hair texture.', 'PANEL 3 (Top-Right): Slight chin dip with quiet contemplative eyes and clean shadow falloff.', 'PANEL 4 (Bottom-Left): One hand raised lightly touching her crown to introduce effortless asymmetry.', 'PANEL 5 (Bottom-Center): Soft relaxed parted-lip pout in balanced monochrome mid-tones.', 'PANEL 6 (Bottom-Right): Composed closing portrait with unflinching gaze and fine analog film grain.'] },
    ps_six_morning_sheets: { label: '🛏️ 6-Panel Soft Morning Light (2×3)', panels: ['PANEL 1 (Top-Left): Leaning gently back against rumpled linen pillows in diffused morning window rays.', 'PANEL 2 (Top-Center): Effortless tousled bed-head hair catching soft honey backlight across the sheets.', 'PANEL 3 (Top-Right): Propped forward resting her chin lightly on loosely curled knuckles.', 'PANEL 4 (Bottom-Left): Tucking a soft wispy strand behind her ear with unhurried morning calm.', 'PANEL 5 (Bottom-Center): Dreamy half-lidded gaze looking softly toward the bright sheer curtain.', 'PANEL 6 (Bottom-Right): Authentic warm bare-skin smile closing frame in soft golden daylight.'] },
    ps_six_glasses_editorial: { label: '👓 6-Panel Optical Frames Series (2×3)', panels: ['PANEL 1 (Top-Left): Chin tilted down peeking playfully over the top rim of her optical frames.', 'PANEL 2 (Top-Center): One arm lifted lightly behind her hair showing clean editorial silhouette.', 'PANEL 3 (Top-Right): Side-temple angle highlighting delicate frame geometry and crisp specular sheen.', 'PANEL 4 (Bottom-Left): Thoughtful chin-down portrait looking steadily through clear lenses.', 'PANEL 5 (Bottom-Center): Soft approachable half-smile framed cleanly by her glasses and loose bangs.', 'PANEL 6 (Bottom-Right): Playful wink closing portrait with candid editorial warmth and sharp focus.'] },
    // --- 2-Person: Couple & Duo (2×2) ---
    ps_duo_couple_couch_2x2: { label: '👥 2-Person: Cozy Couch Cuddle & Whisper (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Seated close on a plush sofa, her shoulder leaning into his chest while he drapes one arm casually along the backrest behind her.', 'PANEL 2 (Top-Right): Turning her chin up toward him with a warm candid smile as he leans down close, softly whispering near her ear.', 'PANEL 3 (Bottom-Left): Her fingers resting lightly against his forearm while both share an easy unscripted laugh, angled 3/4 toward the window light.', 'PANEL 4 (Bottom-Right): Relaxed back-lean into his side, direct alluring eye contact with the camera while his hand rests lightly on her waist.'] },
    ps_duo_balcony_sunset_2x2: { label: '👥 2-Person: Golden Balcony Embrace & Glance (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Standing side-by-side at a sunlit balcony railing, warm golden-hour rim light tracing both silhouettes as he stands half a step behind her.', 'PANEL 2 (Top-Right): His hands resting gently at her waist as she turns back over her shoulder with a soft coy half-smile toward the lens.', 'PANEL 3 (Bottom-Left): Leaning her head back lightly against his shoulder, eyes calm and dreamy in the evening breeze with loose strands catching sunset glow.', 'PANEL 4 (Bottom-Right): Turning inward toward each other with foreheads nearly touching, candid unposed warmth and city bokeh behind them.'] },
    ps_duo_cafe_date_2x2: { label: '👥 2-Person: Café Table Date & Hand-Hold (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Seated across a small marble café table, leaning slightly forward over espresso cups while sharing a warm amused smile.', 'PANEL 2 (Top-Right): Close two-shot as his hand rests lightly over hers on the tabletop, her eyes glancing playfully toward the camera.', 'PANEL 3 (Bottom-Left): Seated side-by-side on a window banquette, his shoulder angled inward while she tucks a strand behind her ear mid-conversation.', 'PANEL 4 (Bottom-Right): Candid burst of genuine laughter together in soft afternoon window light, natural editorial grain.'] },
    ps_duo_mirror_glam_2x2: { label: '👥 2-Person: Mirror Check & Waist Hold (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Standing in front of a tall studio mirror, her hip tilted confidently while he stands right behind adjusting her jacket collar or shoulder.', 'PANEL 2 (Top-Right): His arm wrapped lightly across her waist in the reflection, her chin angled down with a sultry parted-lip gaze into the mirror.', 'PANEL 3 (Bottom-Left): She turns sideways in the glass resting one hand lightly on his chest while glancing back at the camera.', 'PANEL 4 (Bottom-Right): Close reflection portrait with warm tungsten glow, her head leaning near his cheek with a teasing half-smirk.'] },
    ps_duo_kitchen_morning_2x2: { label: '👥 2-Person: Sunday Kitchen Coffee & Tease (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Leaning against a sunlit kitchen island holding a warm mug while he stands close beside her reaching for the coffee pour.', 'PANEL 2 (Top-Right): Playful shoulder bump and candid grin between them in morning window rays, effortless relaxed posture.', 'PANEL 3 (Bottom-Left): He wraps one arm loosely around her waist from behind while she leans back with a soft amused smile.', 'PANEL 4 (Bottom-Right): Quiet close-up of the two sharing a calm morning glance over coffee cups in soft golden backlight.'] },
    ps_duo_car_roadtrip_2x2: { label: '👥 2-Person: Passenger Seat & Driver Glance (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Candid view from the dashboard/side window: she sits in the passenger seat bathed in golden sun leaning toward the driver.', 'PANEL 2 (Top-Right): His hand resting lightly on the gearshift or near her knee as she glances sideways toward him with a coy smile.', 'PANEL 3 (Bottom-Left): Parked at a scenic overlook leaning side-by-side against the open car door, wind catching her hair.', 'PANEL 4 (Bottom-Right): Close two-shot inside the cabin at dusk with soft warm road reflections and easy unscripted chemistry.'] },
    ps_duo_rain_umbrella_2x2: { label: '👥 2-Person: Rainy Street Shared Umbrella (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Walking shoulder-to-shoulder under one clear umbrella along wet city pavement glowing with warm reflections.', 'PANEL 2 (Top-Right): Pausing under an awning as he leans close to tuck a damp strand behind her ear, eyes meeting warmly.', 'PANEL 3 (Bottom-Left): Over-shoulder look back down the glistening street with her hand tucked firmly inside his arm.', 'PANEL 4 (Bottom-Right): Intimate close portrait beneath the rain-speckled umbrella edge, amber streetlight bokeh behind both faces.'] },
    ps_duo_afterdark_lounge_2x2: { label: '👥 2-Person: After-Dark Velvet Lounge Allure (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Seated close in a dimly lit velvet booth, warm amber lamp light carving both profiles as he leans in attentively.', 'PANEL 2 (Top-Right): Her fingertips resting lightly against his lapel with a sultry parted-lip half-smile toward the lens.', 'PANEL 3 (Bottom-Left): He whispers near her jawline while her head tilts back slightly with heavy-lidded composed eyes.', 'PANEL 4 (Bottom-Right): Confident close two-shot clinking low cocktail glasses in moody golden-hour shadows.'] },
    ps_duo_staircase_editorial_2x2: { label: '👥 2-Person: Architectural Staircase Fashion Duo (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Seated one step above him on wide travertine stairs, leaning her elbow near his shoulder in poised editorial framing.', 'PANEL 2 (Top-Right): Walking down together mid-stride holding hands loosely, glancing back over her shoulder at the lens.', 'PANEL 3 (Bottom-Left): Standing against the concrete balustrade, his gaze angled toward her profile as she looks steadily into the camera.', 'PANEL 4 (Bottom-Right): Close architectural fashion portrait framed cleanly against clean stone geometry and sharp sunlight.'] },
    ps_duo_studio_flash_2x2: { label: '👥 2-Person: Editorial Direct-Flash Duo (2×2)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Crisp direct-flash studio portrait standing shoulder-to-shoulder against neutral plaster with unapologetic cool confidence.', 'PANEL 2 (Top-Right): Leaning tightly into his chest with both hands playfully framing his collar and a cheeky smirk.', 'PANEL 3 (Bottom-Left): Back-to-back 3/4 turn glancing toward the camera with sharp jawline contours and clean editorial shadows.', 'PANEL 4 (Bottom-Right): Candid mid-laugh flash capture as he leans in close against her temple, energetic 35mm film grain.'] },
    // --- 2-Person: 6-Panel Contact & Story (2×3) ---
    ps_duo_six_date_night: { label: '💕 6-Panel 2-Person Date-Night Story (2×3)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Ready by the mirror — he adjusts his cuff while standing behind her smiling softly.', 'PANEL 2 (Top-Center): Walking out arm-in-arm down a softly lit hallway or evening sidewalk.', 'PANEL 3 (Top-Right): Seated across a candlelit table sharing a warm glance over glasses.', 'PANEL 4 (Bottom-Left): Leaning in shoulder-to-shoulder in a cozy corner booth whispering.', 'PANEL 5 (Bottom-Center): Stepping onto a twilight balcony with his arm around her waist.', 'PANEL 6 (Bottom-Right): Close parting shot smiling warmly together under soft city bokeh.'] },
    ps_duo_six_weekend_home: { label: '🏠 6-Panel 2-Person Cozy Weekend Home (2×3)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Morning sunlight across the sofa, coffee mugs resting close on the side table.', 'PANEL 2 (Top-Center): Playful pillow/shoulder lean with candid unposed laughter.', 'PANEL 3 (Top-Right): Him brushing a loose hair strand away from her temple gently.', 'PANEL 4 (Bottom-Left): Her feet tucked beside him on the couch reading or chatting softly.', 'PANEL 5 (Bottom-Center): Quiet side-by-side embrace near tall sheer curtains.', 'PANEL 6 (Bottom-Right): Golden afternoon close two-shot looking calmly toward the camera.'] },
    ps_duo_six_editorial_chemistry: { label: '🔥 6-Panel 2-Person Editorial Chemistry (2×3)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Standing close in sculpted side-light, calm magnetic tension.', 'PANEL 2 (Top-Center): His hand guiding gently at her lower back as she pivots 3/4.', 'PANEL 3 (Top-Right): Tight close-up of her angled chin and his profile just inches away.', 'PANEL 4 (Bottom-Left): Her fingers grazing his collarbone/lapel with a soft lip-bite.', 'PANEL 5 (Bottom-Center): Leaning back effortlessly into his chest facing the lens.', 'PANEL 6 (Bottom-Right): Confident closing portrait, synchronized calm poise.'] },
    ps_duo_six_golden_rooftop: { label: '🌇 6-Panel 2-Person Rooftop Golden Hour (2×3)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Arriving at the sunlit terrace railing taking in the view together.', 'PANEL 2 (Top-Center): Candid breeze lifting her hair as he laughs beside her.', 'PANEL 3 (Top-Right): Side-by-side waist hold gazing out toward the amber skyline.', 'PANEL 4 (Bottom-Left): Her over-shoulder glance back toward him in warm backlight.', 'PANEL 5 (Bottom-Center): Quiet forehead-to-temple pause as dusk turns blue-gold.', 'PANEL 6 (Bottom-Right): Warm twilight two-shot silhouetted by soft city lights.'] },
    ps_duo_six_studio_portrait: { label: '📸 6-Panel 2-Person Studio Lookbook (2×3)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Clean standing duo framing against neutral seamless backdrop.', 'PANEL 2 (Top-Center): Seated together on wooden studio bench, relaxed symmetry.', 'PANEL 3 (Top-Right): Tight shoulder-level portrait looking slightly different directions.', 'PANEL 4 (Bottom-Left): Candid mid-conversation break laughing effortlessly.', 'PANEL 5 (Bottom-Center): 3/4 turn with her hand resting lightly on his shoulder.', 'PANEL 6 (Bottom-Right): Composed editorial closing frame with crisp directional light.'] },
    ps_duo_six_monsoon_walk: { label: '🌧️ 6-Panel 2-Person Rainy City Story (2×3)', twoPerson: true, panels: ['PANEL 1 (Top-Left): Stepping beneath a shared umbrella outside a warm café door.', 'PANEL 2 (Top-Center): Walking close along wet reflective pavement in evening glow.', 'PANEL 3 (Top-Right): Pausing by a shopfront window laughing at rain droplets.', 'PANEL 4 (Bottom-Left): His arm tucked around her shoulder pulling her warmly closer.', 'PANEL 5 (Bottom-Center): Her hand brushing rain-kissed hair near her ear while glancing at him.', 'PANEL 6 (Bottom-Right): Intimate close portrait lit softly by golden street reflections.'] },
    // --- 1×3 Triptych Series (3 Panels) ---
    ps_trip_solo_glance: { label: '🎬 1×3 Triptych: Profile → Look Back → Direct Gaze', panels: ['PANEL 1 (Left Panel): Quiet side-profile framing gazing toward natural window light with calm poise.', 'PANEL 2 (Center Panel): Mid-turn glancing over the shoulder as hair shifts naturally with motion.', 'PANEL 3 (Right Panel): Full direct lens contact with a confident soft parted-lip half-smile.'] },
    ps_trip_solo_hair_play: { label: '🎬 1×3 Triptych: Ear Tuck → Crown Lift → Soft Smile', panels: ['PANEL 1 (Left Panel): Delicate fingertips tucking a front strand neatly behind her ear.', 'PANEL 2 (Center Panel): Raising one arm lightly behind her head lifting crown volume in warm light.', 'PANEL 3 (Right Panel): Settling calmly forward with effortless tousled hair and a warm candid smile.'] },
    ps_trip_solo_evening: { label: '🎬 1×3 Triptych: Silhouette → Collarbone → Wink', panels: ['PANEL 1 (Left Panel): Moody twilight silhouette framed by warm golden rim light.', 'PANEL 2 (Center Panel): Medium close-up with fingertips resting gently along her collarbone.', 'PANEL 3 (Right Panel): Leaning closer with a playful cheeky wink and warm lamp glow.'] },
    ps_trip_solo_cafelight: { label: '🎬 1×3 Triptych: Table Seat → Window Drift → Smile', panels: ['PANEL 1 (Left Panel): Seated calmly at a café table resting chin lightly on bent knuckles.', 'PANEL 2 (Center Panel): Glancing dreamily out the sunlit window with relaxed shoulders.', 'PANEL 3 (Right Panel): Turning back toward the camera with an authentic warm amused smile.'] },
    ps_trip_duo_embrace: { label: '👥 1×3 2-Person: Approach → Waist Hold → Whisper', twoPerson: true, panels: ['PANEL 1 (Left Panel): Standing slightly apart in warm side-light, eyes meeting across the frame.', 'PANEL 2 (Center Panel): Stepping close as his arm rests gently at her waist while she pivots inward.', 'PANEL 3 (Right Panel): Close intimate two-shot whispering near her cheek in soft golden bokeh.'] },
    ps_trip_duo_date: { label: '👥 1×3 2-Person: Toast → Hand Hold → Laughter', twoPerson: true, panels: ['PANEL 1 (Left Panel): Candlelit toast across the bistro table with warm attentive smiles.', 'PANEL 2 (Center Panel): Close detail frame of his hand resting lightly over hers on the linen.', 'PANEL 3 (Right Panel): Shared unscripted laugh side-by-side in moody amber evening glow.'] },
    ps_trip_duo_golden: { label: '👥 1×3 2-Person: Walk → Over-Shoulder → Sunset Pause', twoPerson: true, panels: ['PANEL 1 (Left Panel): Walking hand-in-hand along a sunlit terrace or coastal overlook.', 'PANEL 2 (Center Panel): Pausing at the railing as she glances back warmly over her shoulder.', 'PANEL 3 (Right Panel): Quiet silhouette embrace bathed in deep rose-amber sunset backlight.'] },
    ps_trip_duo_studio: { label: '👥 1×3 2-Person: Poised Duo → Lean In → Flash Laugh', twoPerson: true, panels: ['PANEL 1 (Left Panel): Clean architectural two-shot standing calmly against neutral plaster.', 'PANEL 2 (Center Panel): Leaning gently into his shoulder with direct magnetic eye contact.', 'PANEL 3 (Right Panel): Spontaneous candid laugh captured with crisp editorial direct flash.'] },
    // --- High-Fashion & Studio Editorials (2×2) ---
    ps_ed_parisian_staircase: { label: '🏛️ Parisian Travertine Staircase Lookbook (2×2)', panels: ['PANEL 1 (Top-Left): Mid-stride descending wide travertine stone steps, coat draped casually over shoulders.', 'PANEL 2 (Top-Right): Pausing on the landing glancing back over one shoulder with calm editorial poise.', 'PANEL 3 (Bottom-Left): Seated one step up resting elbow loosely on knee, crisp diagonal daylight.', 'PANEL 4 (Bottom-Right): Tight 3/4 portrait framed against stone balustrade geometry and soft fill.'] },
    ps_ed_monochrome_silver: { label: '🖤 Monochrome Silver-Gelatin Shadow Study (2×2)', panels: ['PANEL 1 (Top-Left): Crisp black-and-white diagonal window beam slicing across cheekbones and collarbone.', 'PANEL 2 (Top-Right): Sculpted 3/4 profile silhouetted softly against raw lime-plaster wall.', 'PANEL 3 (Bottom-Left): Direct unflinching lens gaze leaning shoulder lightly into deep shadow.', 'PANEL 4 (Bottom-Right): Overhead close study emphasizing hair fiber texture and Leica monochrome grain.'] },
    ps_ed_direct_flash_backstage: { label: '⚡ Direct-Flash Backstage 35mm Candid (2×2)', panels: ['PANEL 1 (Top-Left): Unapologetic on-camera flash portrait against whitewashed loft wall with crisp hard shadow.', 'PANEL 2 (Top-Right): Leaning forward on a vintage wooden stool with a playful raised-brow smirk.', 'PANEL 3 (Bottom-Left): Caught mid-laugh tucking loose hair strand behind ear between takes.', 'PANEL 4 (Bottom-Right): Close flash macro framing sharp catchlights, natural pores, and analog grain.'] },
    ps_ed_sculpted_shadow: { label: '🌓 Sculpted Chiaroscuro Window Geometry (2×2)', panels: ['PANEL 1 (Top-Left): Venetian-blind shadow bands casting clean striped contrast across shoulders and hair.', 'PANEL 2 (Top-Right): Chin tilted into a narrow beam of warm afternoon sunlight, eyes calmly parted.', 'PANEL 3 (Bottom-Left): Turned sideways hugging one arm softly across torso in deep amber falloff.', 'PANEL 4 (Bottom-Right): Minimal low-key close-up resting temple gently against sunlit plaster wall.'] },
    ps_ed_color_gel_studio: { label: '🎨 Color-Gel Neon Editorial Quartet (2×2)', panels: ['PANEL 1 (Top-Left): Cobalt blue key rim meeting warm coral fill across sculpted cheekbones.', 'PANEL 2 (Top-Right): Turning 3/4 through soft magenta haze with glossy catchlights and poised stance.', 'PANEL 3 (Bottom-Left): Seated low on studio cube framed by saturated emerald-amber cross lighting.', 'PANEL 4 (Bottom-Right): Tight editorial close-up showing natural hair flyaways glowing in gelled rim light.'] },
    ps_ed_tailored_suit_power: { label: '⬡ Tailored Blazer Power Editorial (2×2)', panels: ['PANEL 1 (Top-Left): Strong wide stance adjusting blazer lapel with sharp unflinching eye contact.', 'PANEL 2 (Top-Right): Seated leaning elbows onto knees on espresso studio stool, commanding composure.', 'PANEL 3 (Bottom-Left): Side-profile stride letting oversized blazer sweep cleanly backward in motion.', 'PANEL 4 (Bottom-Right): Close chest-up portrait with structured collar framing jawline and sleek hair.'] },
    ps_ed_silk_scarf_wind: { label: '💨 Studio Fan & Silk Scarf Motion (2×2)', panels: ['PANEL 1 (Top-Left): Soft fan breeze lifting wispy layered ends across cheek with serene parted lips.', 'PANEL 2 (Top-Right): One hand raising gently to steady airborne hair as fabric billows behind shoulder.', 'PANEL 3 (Bottom-Left): Dynamic mid-turn capturing radiant backlight gleaming through moving strands.', 'PANEL 4 (Bottom-Right): Calm composed reset gazing directly into lens as breeze softly settles.'] },
    ps_ed_bw_profile_series: { label: '📷 Classic Black-and-White Profile Study (2×2)', panels: ['PANEL 1 (Top-Left): Pure 90-degree left profile tracing nose, jawline, and crisp haircut edge.', 'PANEL 2 (Top-Right): Soft 3/4 rear angle highlighting nape curve and layered hair contour.', 'PANEL 3 (Bottom-Left): Looking calmly downward with relaxed lashes in velvety silver-gelatin contrast.', 'PANEL 4 (Bottom-Right): Direct frontal beauty headshot balancing authentic pores and timeless tone.'] },
    // --- Heritage, Festive & Cultural (2×2) ---
    ps_her_saree_pallu: { label: '🥻 Saree Draping & Pallu Motion (2×2)', panels: ['PANEL 1 (Top-Left): Adjusting pleated silk pallu gracefully over one shoulder in warm courtyard light.', 'PANEL 2 (Top-Right): Mid-turn catching flowing zari border swirling gently beside sandstone pillars.', 'PANEL 3 (Bottom-Left): Seated serenely on carved wooden bench with soft poised half-smile.', 'PANEL 4 (Bottom-Right): Close editorial portrait highlighting jewelry, collarbone, and effortless drape.'] },
    ps_her_jhumka_glow: { label: '✨ Jhumka & Festive Jewelry Glow (2×2)', panels: ['PANEL 1 (Top-Left): Delicate fingertips lightly lifting a gleaming gold jhumka beside sculpted jawline.', 'PANEL 2 (Top-Right): Side-angle close-up sweeping hair behind ear to showcase ornate chandbali earring.', 'PANEL 3 (Bottom-Left): Warm golden lamp glow illuminating bangles resting softly near collarbone.', 'PANEL 4 (Bottom-Right): Radiating warm amused smile glancing back over shoulder in festive ambience.'] },
    ps_her_haveli_golden: { label: '🏰 Courtyard Haveli Golden Hour (2×2)', panels: ['PANEL 1 (Top-Left): Standing framed beneath carved sandstone archway drenched in low honey sun.', 'PANEL 2 (Top-Right): Leaning lightly against painted wooden jharokha railing gazing toward light.', 'PANEL 3 (Bottom-Left): Walking calmly across dappled courtyard tiles casting long afternoon shadows.', 'PANEL 4 (Bottom-Right): Close portrait with glowing backlit hair halo and authentic warm skin tones.'] },
    ps_her_monsoon_chai: { label: '🌧️ Monsoon Veranda Chai Candid (2×2)', panels: ['PANEL 1 (Top-Left): Cradling a steaming glass of cutting chai beside rain-misted veranda lattice.', 'PANEL 2 (Top-Right): Cool overcast daylight illuminating natural hair wisps and calm contemplative gaze.', 'PANEL 3 (Bottom-Left): Seated cross-legged on weathered stone ledge watching drizzle outside.', 'PANEL 4 (Bottom-Right): Genuine warm mid-smile looking back into frame holding warm teacup.'] },
    ps_her_festive_diya: { label: '🪔 Festive Candlelight & Diya Glow (2×2)', panels: ['PANEL 1 (Top-Left): Warm flickering diya light illuminating lower cheekbones and serene eyes at dusk.', 'PANEL 2 (Top-Right): Gently cupping palms around a small clay lamp in rich deep evening shadow.', 'PANEL 3 (Bottom-Left): Soft 3/4 portrait framed against bokeh string lights and brass accents.', 'PANEL 4 (Bottom-Right): Relaxed celebratory smile glancing warmly toward the lens in amber tones.'] },
    ps_her_indowestern_fusion: { label: '❋ Contemporary Indo-Western Fusion (2×2)', panels: ['PANEL 1 (Top-Left): Structured blazer layered over draped ethnic silhouette on modern terrace.', 'PANEL 2 (Top-Right): Strong hip stance showing crisp tailoring paired with oxidized silver jewelry.', 'PANEL 3 (Bottom-Left): Walking mid-stride along sunlit colonnade glancing back effortlessly.', 'PANEL 4 (Bottom-Right): Tight close-up highlighting hair texture, bold kohl, and modern heritage vibe.'] },
    // --- Active, Travel & Candid Streets (2×2) ---
    ps_trv_airport_jetset: { label: '✈️ Airport Lounge Jetset Editorial (2×2)', panels: ['PANEL 1 (Top-Left): Walking briskly beside floor-to-ceiling terminal glass pulling sleek carry-on.', 'PANEL 2 (Top-Right): Seated relaxed in leather lounge chair holding iced coffee and sunglasses.', 'PANEL 3 (Bottom-Left): Looking out across tarmac sunrise light casting soft rim glow on hair.', 'PANEL 4 (Bottom-Right): Candid over-shoulder smile pausing beneath clean architectural lines.'] },
    ps_trv_night_market: { label: '🏮 Night Market Neon Rain Candid (2×2)', panels: ['PANEL 1 (Top-Left): Standing beneath glowing awning reflecting warm amber and cyan neon on wet pavement.', 'PANEL 2 (Top-Right): Mid-stride turning back playfully amidst lively blurred evening lantern bokeh.', 'PANEL 3 (Bottom-Left): Pausing at a warm street stall illuminated softly by tungsten hanging bulbs.', 'PANEL 4 (Bottom-Right): Close Cinestill-inspired portrait with damp breeze lifting delicate front strands.'] },
    ps_trv_train_window: { label: '🚆 Scenic Train Window Journey (2×2)', panels: ['PANEL 1 (Top-Left): Resting temple gently against cool train window glass watching golden landscape blur.', 'PANEL 2 (Top-Right): Warm diagonal sunlight streaming across open collar and natural loose hair.', 'PANEL 3 (Bottom-Left): Seated leaning forward with chin on hand smiling softly toward camera.', 'PANEL 4 (Bottom-Right): Looking quietly down toward open journal beside vintage window curtain.'] },
    ps_trv_bookshop_aisle: { label: '📚 Vintage Bookshop Quiet Aisle (2×2)', panels: ['PANEL 1 (Top-Left): Reaching lightly toward a top-shelf paperback framed by warm timber bookstacks.', 'PANEL 2 (Top-Right): Peeking playfully around aisle corner with coy amused eyes and optical frames.', 'PANEL 3 (Bottom-Left): Seated on wooden library stool turning pages in soft skylight falloff.', 'PANEL 4 (Bottom-Right): Close reading-nook portrait cradling book against chest with gentle smile.'] },
    ps_trv_rooftop_city: { label: '🌆 Roof Terrace Sunset Skyline (2×2)', panels: ['PANEL 1 (Top-Left): Leaning elbows on rooftop parapet overlooking soft twilight city glow.', 'PANEL 2 (Top-Right): Evening breeze sweeping layered strands across cheekbone in warm rim light.', 'PANEL 3 (Bottom-Left): Full-length silhouette pacing casually along strung terrace bulbs.', 'PANEL 4 (Bottom-Right): Turning back 3/4 with relaxed parted-lip gaze against pastel dusk sky.'] },
    ps_trv_art_gallery: { label: '🖼️ Minimalist Art Gallery Study (2×2)', panels: ['PANEL 1 (Top-Left): Standing thoughtfully beside expansive minimalist canvas in serene gallery skylight.', 'PANEL 2 (Top-Right): Seated calmly on pale oak gallery bench crossing ankles effortlessly.', 'PANEL 3 (Bottom-Left): Over-shoulder turn caught against crisp white architectural doorway.', 'PANEL 4 (Bottom-Right): Tight quiet beauty portrait bathed in pure diffused museum daylight.'] },
    // --- Fitness, Spa & Morning Reset (2×2) ---
    ps_fit_pilates_loft: { label: '🧘 Pilates Sunlit Loft Reset (2×2)', panels: ['PANEL 1 (Top-Left): Seated gracefully on sunlit reformer mat tying hair softly upward.', 'PANEL 2 (Top-Right): Graceful overhead side stretch bathed in crisp morning window shafts.', 'PANEL 3 (Bottom-Left): Relaxed water-bottle break leaning forward with authentic dewy glow.', 'PANEL 4 (Bottom-Right): Calm poised seated portrait in sleek activewear with natural post-session sheen.'] },
    ps_fit_robe_steam: { label: '🧖 Post-Shower Robe & Steam Glow (2×2)', panels: ['PANEL 1 (Top-Left): Wrapping plush ivory cotton robe softly around shoulders in warm bathroom mist.', 'PANEL 2 (Top-Right): Damp silky strands tucked casually behind ear with hydrated fresh bare skin.', 'PANEL 3 (Bottom-Left): Holding warm stoneware tea mug beside frosted morning window glass.', 'PANEL 4 (Bottom-Right): Serene soft half-smile catching clean diffused daylight pores.'] },
    ps_fit_balcony_yoga: { label: '🌅 Balcony Yoga Dawn Calm (2×2)', panels: ['PANEL 1 (Top-Left): Cross-legged seated morning breath with soft sunrise glow touching shoulders.', 'PANEL 2 (Top-Right): Gentle shoulder roll and neck stretch framing sleek hair silhouette.', 'PANEL 3 (Bottom-Left): Standing barefoot near potted greenery facing open pale morning horizon.', 'PANEL 4 (Bottom-Right): Authentic peaceful closed-lip smile glancing softly toward camera.'] },
    ps_fit_skincare_ritual: { label: '💧 Vanity Skincare Morning Ritual (2×2)', panels: ['PANEL 1 (Top-Left): Gently sweeping serum drops along cheekbone in crisp diffused vanity light.', 'PANEL 2 (Top-Right): Hair held neatly back with slim claw clip highlighting glowing bare skin.', 'PANEL 3 (Bottom-Left): Lightly tapping moisturizer beneath eyes with relaxed calm expression.', 'PANEL 4 (Bottom-Right): Finished glass-skin glow portrait turning softly toward natural window.'] },
    // --- 6-Panel Contact Sheets (2×3) ---
    ps_six_fashion_week_backstage: { label: '🎞️ 6-Panel Fashion Week Backstage Proof (2×3)', panels: ['PANEL 1 (Top-Left): Direct-flash arrival holding iced espresso against raw studio curtain.', 'PANEL 2 (Top-Center): Close-up checking fresh haircut symmetry under warm vanity bulbs.', 'PANEL 3 (Top-Right): Buttoning tailored coat lapel mid-step with intense composed stare.', 'PANEL 4 (Bottom-Left): Full-length stride through backstage corridor bathed in overhead strips.', 'PANEL 5 (Bottom-Center): Pausing in profile letting hair fall dramatically across one cheek.', 'PANEL 6 (Bottom-Right): Unscripted candid laugh leaning back against flight case between calls.'] },
    ps_six_heritage_palace: { label: '🏰 6-Panel Heritage Palace Lookbook (2×3)', panels: ['PANEL 1 (Top-Left): Wide establishing frame standing beneath ornate carved sandstone colonnade.', 'PANEL 2 (Top-Center): Close beauty crop highlighting oxidized jewelry and backlit hair.', 'PANEL 3 (Top-Right): Flowing mid-turn along sunlit marble veranda catching breeze.', 'PANEL 4 (Bottom-Left): Seated gracefully on antique stone ledge in warm dappled shade.', 'PANEL 5 (Bottom-Center): Detail frame of fingertips resting delicately on embroidered fabric.', 'PANEL 6 (Bottom-Right): Golden-hour closing glance over shoulder with serene warmth.'] },
    ps_six_monsoon_street: { label: '🌧️ 6-Panel Monsoon Street Story (2×3)', panels: ['PANEL 1 (Top-Left): Stepping beneath clear umbrella onto glistening rain-soaked lane.', 'PANEL 2 (Top-Center): Leaning under café awning brushing damp wisps softly from temple.', 'PANEL 3 (Top-Right): Holding steaming chai glass by misted streetfront window.', 'PANEL 4 (Bottom-Left): Mid-stride walking past warm glowing shopfront reflections.', 'PANEL 5 (Bottom-Center): Cool overcast 3/4 portrait with natural unretouched hydrated skin.', 'PANEL 6 (Bottom-Right): Candid closing smile as evening drizzle settles into soft bokeh.'] },
    ps_six_direct_flash_night: { label: '⚡ 6-Panel Direct-Flash Night Out (2×3)', panels: ['PANEL 1 (Top-Left): Crisp hallway flash portrait leaning calmly against textured wall.', 'PANEL 2 (Top-Center): Elevated elevator selfie angle with playful coy smirk.', 'PANEL 3 (Top-Right): Seated in corner lounge booth adjusting tiny gold hoop.', 'PANEL 4 (Bottom-Left): Mid-laugh flash frame turning abruptly toward camera.', 'PANEL 5 (Bottom-Center): Standing outside neon doorway catching cool-warm rim edge.', 'PANEL 6 (Bottom-Right): Tight grainy closing portrait with relaxed parted-lip gaze.'] },
    ps_six_color_gel_proof: { label: '🎨 6-Panel Color-Gel Studio Proof (2×3)', panels: ['PANEL 1 (Top-Left): Crisp cobalt side key carving sharp jawline against dark backdrop.', 'PANEL 2 (Top-Center): Warm amber backlight illuminating fine wispy hair halo.', 'PANEL 3 (Top-Right): Magenta-cyan cross-light 3/4 pose on minimalist cube stool.', 'PANEL 4 (Bottom-Left): Overhead close-up bathed in soft coral studio wash.', 'PANEL 5 (Bottom-Center): Dynamic shoulder turn sweeping layered ends across frame.', 'PANEL 6 (Bottom-Right): Direct composed closing frame merging dual-tone gel shadows.'] },
    ps_six_minimal_cyc: { label: '◻ 6-Panel Minimalist White Cyc Proof (2×3)', panels: ['PANEL 1 (Top-Left): Clean head-to-toe frontal stance on seamless white cyclorama.', 'PANEL 2 (Top-Center): Pure side-profile macro tracing haircut graduation and posture.', 'PANEL 3 (Top-Right): 3/4 medium crop with hands tucked loosely into tailored pockets.', 'PANEL 4 (Bottom-Left): Seated forward on matte wooden apple box with steady calm eyes.', 'PANEL 5 (Bottom-Center): Kinetic gentle turn capturing airy movement in loose ends.', 'PANEL 6 (Bottom-Right): Relaxed candid half-smile outtake closing the studio roll.'] },
    // --- 1×3 Triptych Series (3 Panels) ---
    ps_trip_monochrome_shadow: { label: '🎬 1×3 Triptych: Monochrome Shadow → Profile → Gaze', panels: ['PANEL 1 (Left Panel): Diagonal silver-gelatin window shadow cutting gently across cheekbone.', 'PANEL 2 (Center Panel): Crisp 90-degree silhouette study against raw plaster wall.', 'PANEL 3 (Right Panel): Calm direct frontal monochrome headshot with authentic pores.'] },
    ps_trip_saree_motion: { label: '🎬 1×3 Triptych: Pallu Adjust → Spin → Courtyard Smile', panels: ['PANEL 1 (Left Panel): Adjusting pleated silk pallu delicately over bare shoulder in sun.', 'PANEL 2 (Center Panel): Gentle flowing turn catching zari border swirling in motion.', 'PANEL 3 (Right Panel): Serene over-shoulder smile bathed in golden archway light.'] },
    ps_trip_flash_candid: { label: '🎬 1×3 Triptych: Cool Stance → Hair Tuck → Flash Laugh', panels: ['PANEL 1 (Left Panel): Unapologetic direct-flash standing pose against loft plaster.', 'PANEL 2 (Center Panel): Tucking a loose front strand behind ear with raised-brow smirk.', 'PANEL 3 (Right Panel): Unscripted candid laugh with sharp flash catchlights and grain.'] },
    ps_trip_rain_window: { label: '🎬 1×3 Triptych: Mist Pane → Chai Pause → Soft Glance', panels: ['PANEL 1 (Left Panel): Resting shoulder softly beside rain-speckled glass window.', 'PANEL 2 (Center Panel): Cradling warm ceramic cup looking gently outward in cool light.', 'PANEL 3 (Right Panel): Turning back toward camera with quiet serene half-smile.'] },
    ps_trip_studio_wind: { label: '🎬 1×3 Triptych: Still → Fan Lift → Hair Settle', panels: ['PANEL 1 (Left Panel): Calm composed studio portrait before wind machine starts.', 'PANEL 2 (Center Panel): Studio fan lifting layered lengths dynamically across shoulder.', 'PANEL 3 (Right Panel): Hair settling softly around jawline with poised parted-lip gaze.'] },
    ps_trip_heritage_arch: { label: '🎬 1×3 Triptych: Archway Wide → Jhumka Detail → Dusk Gaze', panels: ['PANEL 1 (Left Panel): Wide frame beneath carved sandstone arch drenched in honey light.', 'PANEL 2 (Center Panel): Close crop touching ornate jhumka beside gleaming cheekbone.', 'PANEL 3 (Right Panel): Intimate dusk glance back over shoulder in warm twilight haze.'] },
    custom: { label: '✦ Custom Per-Panel Mix & Match (Choose Each Panel Below)', panels: [] }
  };

  // --- Limitless Matrix Packs (200+ curated editorial packs across seasons, eras, wardrobe, hair, locations, duo & triptychs) ---
  const PS_MATRIX_GROUPS = [
    { id: 'seasons_weather', label: '🌤️ Seasons, Weather & Light (2×2 & 2×3)', specs: [
      ['coastal_summer', 'Coastal Summer Salt-Breeze', 'sun-bleached coastal terrace', 'bright sea-bounce daylight'],
      ['monsoon_mist', 'Monsoon Mist & Rain Glass', 'rain-speckled wooden veranda', 'cool silver overcast light'],
      ['autumn_amber', 'Autumn Knit & Amber Leaves', 'leaf-strewn stone courtyard', 'warm honey late-afternoon sun'],
      ['winter_fog_trench', 'Winter Fog & Tailored Trench', 'misty urban avenue', 'soft diffused pale daylight'],
      ['spring_blossom', 'Spring Blossom Soft Breeze', 'Sunlit garden pergola', 'pastel dappled morning sun'],
      ['blue_hour_twilight', 'Blue-Hour City Twilight', 'high rooftop balustrade', 'deep indigo twilight with warm tungsten'],
      ['high_noon_hard', 'High-Noon Architectural Sun', 'minimalist concrete courtyard', 'crisp graphic overhead sunlight'],
      ['overcast_softbox', 'Overcast Sky Natural Softbox', 'quiet whitewashed balcony', 'even creamy overcast fill'],
      ['desert_dusk', 'Desert Sandstone Dusk Glow', 'warm terracotta dunes/terrace', 'dusty apricot sunset rim light'],
      ['post_storm_glow', 'Post-Storm Reflective Pavement', 'wet cobblestone lane', 'luminous cleared-sky amber glow'],
      ['mountain_dawn', 'Misty Mountain Morning', 'timber chalet balcony', 'cool crisp alpine sunrise haze'],
      ['tropical_greenhouse', 'Tropical Glasshouse Humidity', 'lush botanical conservatory', 'glowing humid green-filtered light'],
      ['golden_balcony', 'Golden Balcony Breeze', 'wrought-iron city balcony', 'low liquid gold backlight'],
      ['rain_awning_neon', 'Rain Awning & Neon Puddles', 'city café awning in drizzle', 'amber-cyan neon wet reflections'],
      ['frosty_window_dawn', 'Quiet Frosty Window Dawn', 'minimal bedroom window bench', 'pale icy blue morning rim light'],
      ['summer_pool_caustics', 'Summer Water-Caustic Shimmer', 'sunlit poolside stone deck', 'rippling cyan water reflections'],
      ['midday_shade_cafe', 'Midday Open-Shade Bistro', 'shaded Parisian café table', 'soft luminous bounce light'],
      ['sunset_silhouette', 'Crimson Sunset Rim Silhouette', 'open rooftop horizon edge', 'deep burnt-orange sunset backlight'],
      ['midnight_streetlight', 'Midnight Sodium Streetlight', 'quiet urban sidewalk', 'warm grainy tungsten street lamp'],
      ['breezy_courtyard', 'Afternoon Breezy Courtyard', 'tiled heritage courtyard', 'warm moving leaf shadows']
    ] },
    { id: 'eras_film', label: '🎞️ Eras, Film Stocks & Aesthetics (2×2)', specs: [
      ['portra_400', 'Kodak Portra 400 Warmth', 'sunlit apartment loft', 'creamy golden analog warmth'],
      ['cinestill_800t', 'Cinestill 800T Night Halation', 'late-night neon diner/lounge', 'cool cyan shadows with red halation'],
      ['leica_mono', 'Leica M Monochrome Silver', 'raw lime-plaster studio', 'high-contrast silver-gelatin light'],
      ['supermodel_90s', '90s Supermodel Editorial', 'neutral taupe seamless studio', 'sculpted beauty-dish studio light'],
      ['analog_70s', '70s Warm Vintage Grain', 'wood-paneled retro lounge', 'amber tungsten film softness'],
      ['y2k_flash', 'Y2K Disposable Direct Flash', 'whitewashed hallway party set', 'unapologetic on-camera flash'],
      ['quiet_luxury', 'Old-Money Quiet Luxury', 'marble estate gallery', 'refined soft window daylight'],
      ['new_wave_bw', 'Parisian New Wave B&W', 'cobblestone café corner', 'crisp natural overcast monochrome'],
      ['polaroid_diary', 'Instant Polaroid Candid Diary', 'cozy bedroom & balcony', 'soft flash-bounce nostalgic tones'],
      ['indie_raw_flash', 'Indie Magazine Raw Flash', 'industrial concrete loft', 'sharp editorial flash & hard shadows'],
      ['highkey_white', 'High-Key Editorial White Cyc', 'seamless pure white cyclorama', 'bright wrap-around softbox glow'],
      ['neo_noir', 'Neo-Noir Venetians & Smoke', 'dim vintage office/lounge', 'slatted blind chiaroscuro shadows'],
      ['pastel_dream', 'Soft Pastel Editorial Haze', 'minimalist blush-plaster room', 'airy backlit diffusion'],
      ['editorial_raw_35mm', 'Raw Unretouched 35mm Street', 'bustling afternoon avenue', 'authentic handheld sun-and-shadow'],
      ['velvet_editorial', 'Deep Velvet Magazine Cover', 'dark espresso draped studio', 'painterly side key light'],
      ['minimal_scandi', 'Minimalist Nordic Daylight', 'pale oak & linen interior', 'cool pure north-facing window'],
      ['retro_bollywood', 'Classic 70s Retro Glamour', 'heritage teak veranda', 'warm dreamy golden halation'],
      ['cyber_amber', 'Warm-Cool Neon Cross-Light', 'rooftop terrace at night', 'magenta-teal gelled rim contrast'],
      ['fine_art_grain', 'Fine-Art Soft Grain Study', 'textured stone alcove', 'quiet directional museum light'],
      ['backstage_polaroid', 'Backstage Fitting Room Proof', 'mirrored dressing corner', 'mixed warm vanity bulb glow']
    ] },
    { id: 'wardrobe_focus', label: '👗 Wardrobe & Styling Focus (2×2)', specs: [
      ['liquid_satin', 'Liquid Satin Slip Showcase', 'warm taupe studio', 'soft directional sheen light'],
      ['oversized_blazer', 'Oversized Tailored Blazer', 'architectural travertine stairs', 'crisp angled afternoon sun'],
      ['crisp_poplin', 'Crisp White Poplin Shirt', 'sun-drenched linen bedroom', 'airy morning window light'],
      ['black_evening', 'Little Black Evening Dress', 'moody velvet lounge booth', 'warm amber candle-soft glow'],
      ['ribbed_knit', 'Ribbed Knit Co-Ord Study', 'neutral plaster loft corner', 'soft overcast sidelight'],
      ['denim_leather', 'Vintage Denim & Moto Leather', 'urban concrete rooftop', 'punchy late-day directional sun'],
      ['sheer_organza', 'Sheer Organza Layering', 'frosted backlit diffuser studio', 'luminous translucent rim light'],
      ['off_shoulder', 'Off-Shoulder Drape Allure', 'warm Edison-lit dressing room', 'soft sculpted key light'],
      ['athleisure_min', 'Minimalist Athleisure Set', 'sunlit concrete gym loft', 'bright natural daylight'],
      ['silk_saree', 'Classic Draped Silk Saree', 'heritage sandstone veranda', 'golden low-angle sun'],
      ['festive_lehenga', 'Festive Twirl & Embroidery', 'lantern-lit courtyard', 'warm celebratory amber glow'],
      ['linen_resort', 'Airy Linen Resort Separates', 'coastal stone balcony', 'clean breezy ocean daylight'],
      ['trench_stride', 'Classic Trench Coat Stride', 'tree-lined avenue pavement', 'crisp overcast autumn light'],
      ['all_black_mono', 'Monochrome All-Black Tailoring', 'charcoal studio cyclorama', 'rim-separated low-key light'],
      ['ivory_tonal', 'Ivory & Cream Tonal Study', 'pale travertine interior', 'high-key diffused window light'],
      ['jewel_velvet', 'Jewel-Tone Velvet Drama', 'dark paneled lounge', 'warm directional key light'],
      ['crochet_boho', 'Boho Crochet Golden Hour', 'bohemian rooftop terrace', 'honey sunset backlight'],
      ['corset_tailored', 'Structured Corset & Trousers', 'editorial marble hallway', 'sculpted softbox side-light'],
      ['oversized_knit', 'Cozy Oversized Sweater Mood', 'cushioned window reading nook', 'soft rainy-day light'],
      ['sequin_afterdark', 'After-Dark Sequin Shimmer', 'rooftop city bokeh edge', 'sparkling direct flash + night glow']
    ] },
    { id: 'hair_showcase', label: '💇‍♀️ Haircut & Texture Showcase (2×2)', specs: [
      ['french_bob', 'French Bob Jawline Frame', 'bright neutral studio', 'crisp edge-defining sidelight'],
      ['butterfly_bounce', 'Butterfly Layers Bounce', 'sunlit boutique terrace', 'warm airy rim light'],
      ['wolf_cut_motion', 'Wolf Cut Textured Movement', 'raw plaster loft', 'punchy editorial flash'],
      ['glass_hair_flip', 'Sleek Glass Hair Flip', 'high-key white cyclorama', 'linear mirror-gloss highlight'],
      ['high_pony_tension', 'High Ponytail Profile Tension', 'minimalist gray studio', 'sculpted directional key'],
      ['curtain_symmetry', 'Curtain Bangs Symmetry Study', 'warm vanity-lit suite', 'even front-flattering daylight'],
      ['wet_slick_macro', 'Wet-Look Slicked Strands', 'dark slate studio backdrop', 'specular rim highlight'],
      ['bouncy_90s', 'Bouncy 90s Salon Blowout', 'luxury hotel suite', 'warm softbox glamour glow'],
      ['defined_curls', 'Defined Natural Curls Macro', 'sunlit botanical corner', 'golden backlit curl halo'],
      ['shaggy_fringe', 'Shaggy Fringe Peek Study', 'vintage apartment window', 'soft overcast daylight'],
      ['pixie_crown', 'Gamine Pixie Crown Silhouette', 'raw concrete atrium', 'graphic sculptural side-light'],
      ['side_sweep', 'Side-Swept Shoulder Drape', 'candlelit evening room', 'warm directional rim light'],
      ['claw_clip_drop', 'Claw-Clip Release Motion', 'morning sunlit dressing table', 'soft luminous window light'],
      ['low_chignon', 'Low Chignon Bare Nape Focus', 'minimalist limestone wall', 'gentle top-side daylight'],
      ['root_volume', 'Airy Root Volume Lift', 'bright studio backdrop', 'diffused overhead key'],
      ['collarbone_lob', 'Collarbone Blunt Lob Swing', 'parisian apartment doorway', 'clean afternoon sunlight'],
      ['hime_faceframe', 'Hime Face-Framing Geometry', 'sleek minimalist studio', 'sharp clean frontal fill'],
      ['feathered_v', 'Feathered V-Cut Back & Turn', 'outdoor sunlit colonnade', 'warm honey backlight'],
      ['micro_bangs', 'Micro-Bangs Bold Editorial', 'graphic monochrome set', 'crisp directional beam'],
      ['halfup_ribbon', 'Half-Up Ribbon Soft Romance', 'sunlit conservatory bench', 'dreamy golden daylight']
    ] },
    { id: 'locations_sets', label: '📍 Iconic Locations & Sets (2×2)', specs: [
      ['rooftop_infinity', 'Rooftop Infinity Terrace', 'panoramic rooftop infinity deck', 'warm twilight rim light'],
      ['marble_lobby', 'Grand Marble Hotel Lobby', 'opulent veined marble lobby', 'warm chandelier ambient glow'],
      ['loft_conservatory', 'Sunlit Loft Conservatory', 'high-ceiling glass loft', 'crisp morning sunbeams'],
      ['palace_courtyard', 'Heritage Palace Courtyard', 'carved sandstone arches', 'golden late-day rays'],
      ['cobblestone_cafe', 'Cobblestone Café Corner', 'small bistro table outdoors', 'dappled leaf sunlight'],
      ['neon_crosswalk', 'Neon City Crosswalk Night', 'wet metropolitan intersection', 'vibrant amber-cyan neon'],
      ['concrete_atrium', 'Minimalist Concrete Atrium', 'raw brutalist geometry', 'clean architectural skylight'],
      ['vinyl_lounge', 'Vintage Vinyl Listening Lounge', 'warm wood record shelves', 'soft tungsten lamp glow'],
      ['coastal_cliff', 'Coastal Cliff Overlook', 'breezy cliffside railing', 'bright golden sea horizon'],
      ['library_nook', 'Timber Library Reading Nook', 'floor-to-ceiling bookshelves', 'warm quiet skylight'],
      ['glasshouse', 'Botanical Glasshouse Path', 'arched glass plant conservatory', 'filtered emerald sun'],
      ['brass_elevator', 'Art-Deco Brass Elevator', 'vintage paneled elevator', 'warm overhead strip light'],
      ['classic_car', 'Vintage Car Leather Cabin', 'parked classic coupe interior', 'sunset through side glass'],
      ['art_studio', 'Painter\'s Skylight Art Studio', 'easels & linen drop cloths', 'pure north skylight'],
      ['wooden_pier', 'Seaside Wooden Pier Dusk', 'weathered coastal timber pier', 'pastel horizon glow'],
      ['penthouse_balc', 'Luxury Penthouse Balcony', 'glass-railed city penthouse', 'golden skyline bokeh'],
      ['subway_tile', 'Tiled Metro Station Candid', 'glazed vintage station tiles', 'cinematic fluorescent + flash'],
      ['antique_stair', 'Spiral Wrought-Iron Staircase', 'historic spiral stairwell', 'shaft of top window light'],
      ['bakery_window', 'Morning Bakery Window', 'sunlit artisan bakery glass', 'warm inviting dawn glow'],
      ['terracotta_wall', 'Mediterranean Terracotta Wall', 'warm textured plaster lane', 'crisp crisp afternoon sun']
    ] }
  ];

  const PS_ARC_TEMPLATES = {
    '2x2': (setting, light) => [
      `PANEL 1 (Top-Left): Wide establishing 3/4 stance in ${setting}, calm confident eye contact bathed in ${light}.`,
      `PANEL 2 (Top-Right): Medium waist-up turn sweeping hair subtly across shoulder, revealing outfit texture and silhouette.`,
      `PANEL 3 (Bottom-Left): Seated or leaning candid pause with relaxed hand placement near collarbone or chin, soft half-smile.`,
      `PANEL 4 (Bottom-Right): Tight editorial close-up portrait emphasizing authentic skin micro-pores, hair strands, and ${light}.`
    ],
    '2x3': (setting, light) => [
      `PANEL 1 (Top-Left): Establishing entrance frame in ${setting} with natural posture and ${light}.`,
      `PANEL 2 (Top-Center): Pure side-profile study highlighting haircut edge, jawline, and soft background depth.`,
      `PANEL 3 (Top-Right): Medium 3/4 fashion pose catching natural fabric drape and confident shoulder angle.`,
      `PANEL 4 (Bottom-Left): Kinetic mid-turn frame capturing hair inertia and natural flyaways in motion.`,
      `PANEL 5 (Bottom-Center): Tight beauty/texture macro focusing on jewelry, lashes, and authentic pores.`,
      `PANEL 6 (Bottom-Right): Candid closing outtake with relaxed warmth and genuine half-smile.`
    ],
    'triptych': (setting, light) => [
      `PANEL 1 (Left Panel): Quiet profile establishing frame in ${setting} bathed in ${light}.`,
      `PANEL 2 (Center Panel): Dynamic mid-motion turn lifting hair naturally with confident shoulder angle.`,
      `PANEL 3 (Right Panel): Intimate close frontal portrait with calm direct gaze and tactile skin realism.`
    ]
  };

  const PS_MATRIX_KEY_MAP = {};
  PS_MATRIX_GROUPS.forEach(grp => {
    PS_MATRIX_KEY_MAP[grp.id] = [];
    grp.specs.forEach(([slug, title, setting, light]) => {
      const k2 = `psm_${slug}_2x2`;
      COLLAGE_POSE_PACKS[k2] = { label: `${title} (2×2)`, panels: PS_ARC_TEMPLATES['2x2'](setting, light) };
      PS_MATRIX_KEY_MAP[grp.id].push(k2);
    });
  });

  // 40 extra 1×3 Triptych Series covering moods, cuts, eras, seasons & duos
  const PS_EXTRA_TRIPTYCHS = [
    ['coastal_breeze', 'Coastal Sea-Breeze', 'coastal stone terrace', 'bright sea-bounce light'],
    ['monsoon_glass', 'Monsoon Glass & Chai', 'rain-misted window pane', 'cool overcast daylight'],
    ['autumn_gold', 'Autumn Amber Light', 'leaf-strewn courtyard', 'honey late-day sun'],
    ['winter_fog', 'Winter Fog Trench', 'misty city boulevard', 'soft pale morning light'],
    ['blue_hour', 'Blue-Hour Rooftop', 'city skyline railing', 'deep indigo twilight'],
    ['desert_sunset', 'Desert Sunset Rim', 'warm sandstone terrace', 'burnt-amber backlight'],
    ['portra_loft', 'Portra 400 Loft', 'sunlit minimalist loft', 'creamy golden warmth'],
    ['cinestill_night', 'Cinestill Neon Night', 'wet evening awning', 'cyan-red neon glow'],
    ['leica_bw', 'Leica Monochrome', 'raw plaster studio', 'silver-gelatin contrast'],
    ['supermodel_90s', '90s Beauty Dish', 'taupe seamless backdrop', 'sculpted studio fill'],
    ['y2k_flash', 'Y2K Direct Flash', 'whitewashed hallway', 'crisp on-camera flash'],
    ['quiet_lux', 'Quiet Luxury Marble', 'veined marble gallery', 'refined window light'],
    ['satin_slip', 'Liquid Satin Slip', 'espresso studio suite', 'soft specular sheen'],
    ['blazer_power', 'Tailored Blazer Power', 'travertine staircase', 'sharp diagonal sunlight'],
    ['white_poplin', 'White Poplin Morning', 'unbleached linen bed', 'airy sunrise window'],
    ['black_dress', 'Little Black Dress', 'velvet lounge booth', 'warm candlelit glow'],
    ['denim_moto', 'Denim & Moto Jacket', 'concrete rooftop edge', 'punchy golden sun'],
    ['organza_rim', 'Sheer Organza Rim', 'backlit diffuser studio', 'translucent halo light'],
    ['french_bob', 'French Bob Swing', 'bright neutral studio', 'edge-defining sidelight'],
    ['butterfly_lift', 'Butterfly Layer Lift', 'boutique window light', 'warm airy rim light'],
    ['wolf_motion', 'Wolf Cut Motion', 'industrial brick loft', 'editorial flash grain'],
    ['glass_flip', 'Glass Hair Flip', 'pure white cyclorama', 'linear gloss reflection'],
    ['wet_slick', 'Wet-Look Slick', 'dark slate backdrop', 'high-gloss rim light'],
    ['curl_halo', 'Natural Curl Halo', 'sunlit plant corner', 'golden backlit glow'],
    ['claw_drop', 'Claw-Clip Release', 'vanity mirror bench', 'soft morning daylight'],
    ['marble_lobby', 'Marble Hotel Lobby', 'grand hotel atrium', 'warm chandelier glow'],
    ['cafe_corner', 'Parisian Café Table', 'small marble bistro', 'dappled afternoon sun'],
    ['neon_cross', 'Neon Crosswalk Rain', 'wet city street', 'amber-cyan reflections'],
    ['library_quiet', 'Timber Library Quiet', 'warm wooden aisles', 'soft overhead skylight'],
    ['glasshouse', 'Glasshouse Botanicals', 'arched conservatory', 'emerald filtered light'],
    ['vintage_car', 'Vintage Car Sunset', 'leather coupe cabin', 'warm dashboard sun'],
    ['art_studio', 'Skylight Art Studio', 'easel & linen room', 'pure north daylight'],
    ['wooden_pier', 'Seaside Pier Dusk', 'weathered timber pier', 'pastel twilight glow'],
    ['bakery_dawn', 'Bakery Morning Sun', 'sunlit pastry window', 'warm golden dawn'],
    ['festive_diya', 'Festive Diya Glow', 'courtyard lamp dusk', 'flickering amber light'],
    ['haveli_sun', 'Haveli Arch Golden', 'carved stone arch', 'liquid honey backlight'],
    ['pilates_calm', 'Pilates Loft Calm', 'sunlit wooden loft', 'bright morning fill'],
    ['robe_steam', 'Post-Shower Steam', 'frosted glass bath', 'soft diffused mist'],
    ['velvet_lounge', 'Velvet Booth Allure', 'burgundy booth night', 'low-key tungsten'],
    ['penthouse_dusk', 'Penthouse City Dusk', 'glass skyline deck', 'golden bokeh dusk']
  ];
  PS_MATRIX_KEY_MAP.triptych_expanded = [];
  PS_EXTRA_TRIPTYCHS.forEach(([slug, title, setting, light]) => {
    const k3 = `pst_${slug}_1x3`;
    COLLAGE_POSE_PACKS[k3] = { label: `🎬 1×3 Triptych: ${title}`, panels: PS_ARC_TEMPLATES.triptych(setting, light) };
    PS_MATRIX_KEY_MAP.triptych_expanded.push(k3);
  });

  // 24 extra 2×3 Six-Panel Contact Sheets
  const PS_EXTRA_SIX = [
    ['coastal_summer', 'Coastal Summer Roll', 'sunlit coastal terrace', 'sea-bounce daylight'],
    ['monsoon_mist', 'Monsoon Window Roll', 'rain-misted veranda', 'silver overcast light'],
    ['autumn_amber', 'Autumn Knit Roll', 'leaf-strewn courtyard', 'honey late-day sun'],
    ['winter_trench', 'Winter Fog Roll', 'misty city boulevard', 'pale diffused light'],
    ['blue_hour', 'Blue-Hour Rooftop Roll', 'skyline terrace', 'indigo twilight'],
    ['portra_loft', 'Portra 400 Loft Roll', 'sunlit apartment loft', 'creamy film warmth'],
    ['cinestill_night', 'Cinestill 800T Roll', 'neon evening street', 'cyan-red halation'],
    ['leica_mono', 'Leica Mono Roll', 'lime-plaster studio', 'silver-gelatin beam'],
    ['supermodel_90s', '90s Studio Proof', 'taupe seamless cyc', 'beauty-dish light'],
    ['y2k_flash', 'Y2K Flash Proof', 'whitewashed hallway', 'on-camera flash'],
    ['satin_evening', 'Liquid Satin Roll', 'dark velvet suite', 'amber rim sheen'],
    ['blazer_power', 'Blazer Lookbook Roll', 'travertine stairs', 'diagonal sunlight'],
    ['saree_editorial', 'Silk Saree Lookbook', 'heritage stone arch', 'golden sunset'],
    ['denim_leather', 'Denim & Leather Roll', 'urban rooftop deck', 'punchy late sun'],
    ['french_bob', 'French Bob Study Roll', 'neutral gray studio', 'crisp sidelight'],
    ['butterfly_layers', 'Butterfly Cut Roll', 'boutique window', 'airy warm rim'],
    ['wolf_shag', 'Wolf & Shag Proof', 'brick industrial loft', 'raw flash grain'],
    ['wet_editorial', 'Wet-Look Hydro Proof', 'dark slate studio', 'specular rim light'],
    ['curls_macro', 'Defined Curls Proof', 'botanical glasshouse', 'backlit gold'],
    ['marble_hotel', 'Marble Hotel Story', 'luxury marble lobby', 'chandelier glow'],
    ['cafe_diary', 'Café Afternoon Diary', 'marble bistro table', 'dappled sun'],
    ['vintage_car', 'Roadtrip Car Proof', 'classic coupe cabin', 'golden side-glass'],
    ['library_mood', 'Bookshop Quiet Proof', 'timber book aisles', 'soft skylight'],
    ['penthouse_dusk', 'Penthouse Dusk Roll', 'glass balcony deck', 'twilight bokeh']
  ];
  PS_MATRIX_KEY_MAP.six_expanded = [];
  PS_EXTRA_SIX.forEach(([slug, title, setting, light]) => {
    const k6 = `pss_${slug}_2x3`;
    COLLAGE_POSE_PACKS[k6] = { label: `🎞️ 6-Panel ${title} (2×3)`, panels: PS_ARC_TEMPLATES['2x3'](setting, light) };
    PS_MATRIX_KEY_MAP.six_expanded.push(k6);
  });

  // 16 extra 2-Person Couple/Duo 2×2 packs
  const PS_EXTRA_DUOS = [
    ['beach_sunset', 'Coastal Sunset Walk', 'breezy sandy shoreline', 'amber sunset backlight'],
    ['library_whisper', 'Library Aisle Whisper', 'timber bookshop corner', 'quiet skylight fill'],
    ['vintage_convertible', 'Convertible Dusk Drive', 'open vintage car cabin', 'warm highway sunset'],
    ['rooftop_slowdance', 'Rooftop Twilight Slow-Dance', 'strung-bulb rooftop', 'deep blue-hour bokeh'],
    ['art_gallery_gaze', 'Gallery Quiet Glance', 'minimalist white gallery', 'soft museum daylight'],
    ['hotel_hallway', 'Hotel Hallway Flash Laugh', 'plush carpeted corridor', 'crisp direct flash'],
    ['monsoon_chai', 'Monsoon Awning Chai', 'rain-slicked café ledge', 'warm lamp vs cool rain'],
    ['winter_scarf', 'Winter Mist Shared Scarf', 'foggy park path', 'pale diffused dawn'],
    ['desert_dunes', 'Desert Horizon Embrace', 'warm sandstone ridge', 'crimson sunset rim'],
    ['festive_lantern', 'Festive Lantern Evening', 'courtyard string lights', 'golden amber glow'],
    ['vinyl_couch', 'Vinyl Lounge Sofa Lean', 'wood record-shelf lounge', 'warm tungsten lamp'],
    ['morning_kitchen', 'Sunday Kitchen Pancakes', 'marble island counter', 'diagonal morning sun'],
    ['boat_deck', 'Wooden Boat Deck Dusk', 'calm lake timber deck', 'pastel dusk sheen'],
    ['bakery_coffee', 'Bakery Corner Coffee Date', 'round bistro glass', 'crisp dawn light'],
    ['studio_mono', 'Monochrome Duo Profile', 'raw plaster studio', 'silver-gelatin contrast'],
    ['elevator_glam', 'Elevator Night Out Duo', 'brass-framed elevator', 'warm overhead strip']
  ];
  PS_MATRIX_KEY_MAP.duo_expanded = [];
  PS_EXTRA_DUOS.forEach(([slug, title, setting, light]) => {
    const kd = `psd_${slug}_2x2`;
    COLLAGE_POSE_PACKS[kd] = {
      label: `👥 2-Person: ${title} (2×2)`,
      twoPerson: true,
      panels: [
        `PANEL 1 (Top-Left): Candid establishing two-shot in ${setting} bathed in ${light}, relaxed natural distance.`,
        `PANEL 2 (Top-Right): Stepping closer as his arm rests gently around her waist or shoulder while she glances softly toward him.`,
        `PANEL 3 (Bottom-Left): Close profile pause as he leans near her cheek or ear, authentic candid warmth.`,
        `PANEL 4 (Bottom-Right): Unscripted closing frame looking effortlessly into the lens together under ${light}.`
      ]
    };
    PS_MATRIX_KEY_MAP.duo_expanded.push(kd);
  });

  // --- PURE POSE / EXPRESSION / ANGLE / HAIR-PLAY / POSTURE / DUO TYPES (+192 packs, zero location spam) ---
  const addPosePack = (g, k, label, panels, extra = {}) => {
    if (!PS_MATRIX_KEY_MAP[g]) PS_MATRIX_KEY_MAP[g] = [];
    COLLAGE_POSE_PACKS[k] = { label, panels, ...extra };
    PS_MATRIX_KEY_MAP[g].push(k);
  };
  const makePose4 = (p1, p2, p3, p4) => [
    `PANEL 1 (Top-Left): ${p1}.`,
    `PANEL 2 (Top-Right): ${p2}.`,
    `PANEL 3 (Bottom-Left): ${p3}.`,
    `PANEL 4 (Bottom-Right): ${p4}.`
  ];
  const makePose3 = (p1, p2, p3) => [
    `PANEL 1 (Left Panel): ${p1}.`,
    `PANEL 2 (Center Panel): ${p2}.`,
    `PANEL 3 (Right Panel): ${p3}.`
  ];
  const makePose6 = (arr) => [
    `PANEL 1 (Top-Left): ${arr[0]}.`, `PANEL 2 (Top-Center): ${arr[1]}.`, `PANEL 3 (Top-Right): ${arr[2]}.`,
    `PANEL 4 (Bottom-Left): ${arr[3]}.`, `PANEL 5 (Bottom-Center): ${arr[4]}.`, `PANEL 6 (Bottom-Right): ${arr[5]}.`
  ];

  // 1) Sultry, Flirty & Teasing Pose Archetypes (24 packs)
  [
    ['lip_bite_lash', 'Lip-Bite & Lash Peek', 'Chin dipped looking up through lashes', 'Subtle lower-lip bite leaning subtly forward', 'Head tilted 3/4 with soft parted lips', 'Playful knowing half-smile directly into lens'],
    ['over_shoulder_gl', 'Over-Shoulder Glance', 'Turned away revealing sleek back silhouette', 'Slow pivot glancing over one bare shoulder', 'Chin tucked near shoulder with coy eyes', 'Confident look-back smirk as hair falls forward'],
    ['collarbone_strap', 'Collarbone & Strap Tease', 'Fingertips grazing lightly along bare collarbone', 'One strap eased softly off the shoulder', 'Tilted neck exposing jawline and clavicle line', 'Alluring parted-lip gaze holding subtle tension'],
    ['chin_tilt_lips', 'Chin-Tilt & Parted Lips', 'Head tipped gently back relaxing jawline', 'Slightly parted lips with calm steady eyes', 'Hand resting lightly beneath chin curve', 'Soft confident downward glance through lashes'],
    ['hair_tuck_smirk', 'Hair-Tuck & Shy Smirk', 'Loose strand gently hooked behind one ear', 'Coy raised-brow smirk tilting head sideways', 'Fingers lingering softly near temple', 'Warm amused grin leaning marginally closer'],
    ['wink_pout_play', 'Playful Wink & Soft Pout', 'Cheeky single-eye wink with shoulders angled', 'Subtle playful pout leaning forward lightly', 'Brows lifted in teasing amusement', 'Bright unguarded half-laugh closing beat'],
    ['back_arch_hip', 'Back-Arch & Hip Shift', 'Weight shifted onto one hip creating soft S-curve', 'Subtle back arch angled 3/4 from camera', 'One hand grazing outer waist curve', 'Over-shoulder poised glare toward the lens'],
    ['lean_in_close', 'Lean-In Intimate Close', 'Leaning slightly forward into lens space', 'Resting forearms together with open shoulders', 'Tight close-up holding unwavering gaze', 'Soft breathless half-smile at minimal distance'],
    ['finger_on_lips', 'Finger-on-Lips Hush', 'One fingertip resting delicately on lower lip', 'Coy sideways eye glance over knuckle', 'Quiet playful smirk angled off-axis', 'Relaxed knowing gaze dropping hand softly'],
    ['raised_arm_stretch', 'Raised-Arm Stretch Allure', 'One arm lifted lazily behind head', 'Both arms stretched gracefully framing crown', 'Ribcage line lengthened in relaxed 3/4 angle', 'Dreamy half-lidded gaze looking forward'],
    ['cheek_knuckles', 'Cheek on Bent Knuckles', 'Chin resting casually on curved knuckles', 'Elbows propped with attentive teasing eyes', 'Subtle head tilt with soft amused smirk', 'Warm direct look leaning slightly in'],
    ['shoulder_nudged', 'Forward-Nudged Shoulder', 'One shoulder nudged coyly forward', 'Chin dipped behind raised shoulder curve', 'Soft sidelong look through dark lashes', 'Flirty half-smile returning toward camera'],
    ['collar_adjust', 'Slow Collar / Lapel Ease', 'Fingers lightly opening or adjusting neckline', 'Pausing mid-motion with lowered eyelids', 'Head angled showing smooth neck contour', 'Steady magnetic gaze straight at lens'],
    ['neck_expose', 'Exposed Neck & Head-Tilt', 'Head tipped gently sideways baring neck', 'All hair swept casually to opposite shoulder', 'Relaxed parted lips catching soft rim light', 'Calm alluring side-glance into lens'],
    ['bare_shoulder_prof', 'Bare-Shoulder Profile', 'Pure side profile tracing bare shoulder slope', 'Subtle chin turn halfway toward lens', 'Hair wisps floating softly across collarbone', 'Quiet direct eye contact over shoulder'],
    ['knees_up_coy', 'Knees-Up Seated Coy', 'Seated with knees tucked close under chin', 'Arms draped softly around bent knees', 'Peeking shyly over knee with warm smile', 'Relaxed amused tilt leaning cheek to arm'],
    ['eyes_closed_tilt', 'Eyes-Closed Head-Back', 'Eyes gently shut basking with chin lifted', 'Relaxed neck and collarbone completely open', 'Lips slightly parted in peaceful exhale', 'Slow opening into calm magnetic gaze'],
    ['brow_raise_smirk', 'Raised-Brow Smirk', 'Subtle single-brow raise challenging camera', 'Crooked playful smirk turning head 3/4', 'Shoulders relaxed with cool unbothered lean', 'Direct confident lock with faint grin'],
    ['soft_pout_tilt', 'Soft Pout & Head Tilt', 'Gentle relaxed pout tilting head slightly', 'Hands tucked casually near waist or collar', 'Teasing side-glance away then back', 'Warm coy half-smile easing tension'],
    ['low_chin_down', 'Chin-Down Intense Eyes', 'Head dropped low looking straight upward', 'Intense focused eyes beneath soft brows', 'Minimalist still posture maximizing eye contact', 'Tiny knowing curve at corner of lips'],
    ['side_cross_leg', 'Side-Seated Cross-Leg', 'Seated sideways with ankles neatly crossed', 'Torso twisted calmly back toward camera', 'One hand draped softly along thigh or edge', 'Poised alluring half-smile'],
    ['unbothered_stare', 'Unbothered Cool Stare', 'Slouched cool posture facing straight on', 'Steady unflinching deadpan magnetic eyes', 'Subtle shoulder drop radiating ease', 'Minimal half-smirk barely parting lips'],
    ['slow_smile_break', 'Stoic-to-Warm Tease', 'Cool neutral expression in straight framing', 'Hint of amusement gathering at eye corners', 'Coy sideways lip-curl turning slightly', 'Full effortless charming grin breaking through'],
    ['temple_peek', 'Hair-Grazing Lash Peek', 'Fingertips lightly holding stray strand near cheek', 'Eyes peeking shyly past loose front layer', 'Softened jaw angle with parted lips', 'Confident teasing stare straight into lens']
  ].forEach(([s, t, a, b, c, d]) => addPosePack('pose_sultry', `psp_sul_${s}`, `🔥 ${t} (2×2)`, makePose4(a, b, c, d)));

  // 2) Hair-Play, Wind & Movement Poses (24 packs)
  [
    ['hair_flip_freeze', 'Mid-Air Hair-Flip Freeze', 'Head dipped forward loading hair motion', 'Dynamic upward hair-flip caught mid-arc', 'Airborne wispy ribbons radiating across frame', 'Hair settling gracefully around cheekbones'],
    ['fingers_crown', 'Fingers Raking Through Crown', 'Both hands sliding softly into hairline roots', 'Lifting crown volume naturally with spread fingers', 'Eyes half-closed enjoying airy lift', 'Relaxed fresh-tousled tumble down shoulders'],
    ['ear_tuck_reveal', 'Slow Ear-Tuck Reveal', 'Front hair covering half cheekbone before tuck', 'Delicate index finger sweeping strand behind ear', 'Jawline and earring revealed cleanly', 'Warm composed smile showing open face-frame'],
    ['both_hands_lift', 'Both-Hands Volume Lift', 'Palms gently cupping sides lifting lengths', 'Head tilted back showing soft root bounce', 'Releasing hair softly down past neck', 'Crisp front portrait displaying full airy shape'],
    ['side_sweep_toss', 'Side-Sweep Shoulder Toss', 'Hair parted evenly down both sides', 'Quick head toss sweeping everything left', 'Rich cascading weight draping one shoulder', 'Poised side-profile highlighting bare opposite neck'],
    ['hair_one_eye', 'One-Eye Peek Curtain', 'Thick silky front sweep over right eye', 'Single uncovered eye gazing straight ahead', 'Chin angled slightly sharpening asymmetric line', 'Gentle head tilt keeping mysterious veil'],
    ['full_hair_veil', 'Front Hair-Veil Study', 'Sleek smooth sheet draped symmetrically forward', 'Chin tucked subtly highlighting length edge', 'Slight 3/4 turn keeping eyes softly veiled', 'Airy curtain separating cleanly at jaw'],
    ['claw_clip_drop', 'Claw-Clip Release Drop', 'Hair gathered high pinned with claw clip', 'Fingers pinching clip open behind crown', 'Hair cascading freely downward mid-drop', 'Fresh loose wavy bounce settling around shoulders'],
    ['pony_pull_profile', 'Ponytail Tension & Profile', 'Gathering lengths tightly upward behind head', 'High anchored ponytail angled 90° profile', 'Tugging tail end playfully over shoulder', 'Sleek smooth hairline framed sharply'],
    ['hair_shake_laugh', 'Hair-Shake Mid-Laugh', 'Gentle head shake loosening styled ends', 'Dynamic flying wisps catching rim light', 'Spontaneous crinkle-eyed genuine laugh', 'Calm settled smile with natural movement'],
    ['nape_lift_high', 'High Nape-Expose Lift', 'Gathering all back hair high above neck', 'Holding mass cleanly aloft with both hands', 'Clean rear-angle view of slender bare nape', 'Glancing over shoulder while hair drapes down'],
    ['blowout_bounce', 'Blowout Bounce Turn', 'Calm frontal view showing rounded ends', 'Quick gentle shoulder turn springing curves outward', 'Mid-stride bounce highlighting glossy sheen', 'Soft settled frame showcasing lush volume'],
    ['wet_slick_back', 'Wet-Strand Slick-Back', 'Damp ribbons pulled straight back off forehead', 'Fingertips smoothing temple edges cleanly', 'Watery glossy strands clinging subtly to neck', 'Intense focused front close-up'],
    ['curtain_part_check', 'Curtain-Bangs Symmetry Check', 'Both hands smoothing arched fringe outward', 'Checking balanced cheekbone framing straight-on', 'Tilting chin slightly left then right', 'Satisfied subtle smirk with airy separation'],
    ['wind_face_sweep', 'Breeze Across Cheek', 'Still hair framing shoulders cleanly', 'Cross-breeze sweeping wispy strands across cheek', 'Raising one hand lightly to catch loose lock', 'Dreamy parted-lip smile into the wind'],
    ['twirl_strand', 'Playful Strand-Twirling', 'Index finger gently curling one front piece', 'Glancing playfully off-axis lost in thought', 'Coiling strand near corner of jawline', 'Coy smirk catching eyes straight at lens'],
    ['over_shldr_fall', 'Over-Shoulder Cascade', 'Standing rear 3/4 showing full back length', 'Sweeping lengths forward across collarbone', 'Looking back through layered front cascade', 'Front frame displaying seamless layered taper'],
    ['hold_ends_check', 'Holding & Checking Ends', 'Cradling bottom ends lightly between fingers', 'Looking downward admiring cut edge texture', 'Gently fanning blunt/feathered perimeter', 'Pleased soft glance upward toward camera'],
    ['crown_tease', 'Crown-Root Volume Tease', 'Fingertips lifting topmost crown section', 'Checking height and airy lightness in profile', 'Letting soft layers drop into natural part', 'Confident composed frontal portrait'],
    ['back_fan_silh', 'Back Silhouette Fan', 'Pure rear view displaying full haircut outline', 'Gentle head sway fanning tapered layers wide', 'Slight shoulder dip catching backlit halo', 'Sharp over-shoulder glance breaking stillness'],
    ['slow_ribbon_turn', 'Slow-Turn Strand Trail', 'Facing left in calm side-profile', 'Pivoting slowly creating subtle strand trail', 'Passing straight-on with weightless framing', 'Finishing 3/4 right highlighting texture'],
    ['brush_both_back', 'Brushing Back Both Sides', 'Sweeping both temples softly away with palms', 'Revealing full clean forehead and cheekbones', 'Elbows wide framing poised jawline', 'Relaxed fresh-faced smile releasing hands'],
    ['fresh_part_angle', 'Deep Side-Part Flip', 'Center-part balanced front view', 'Flipping hair sharply into deep side part', 'Heavy diagonal drape framing one brow', 'Editorial intense gaze maximizing asymmetry'],
    ['tousle_ends', 'Tousled Messy Finish', 'Sleek smooth starting texture', 'Lightly scrunching mid-lengths upward', 'Piecey lived-in texture framing cheeks', 'Unbothered cool smirk with effortless mess']
  ].forEach(([s, t, a, b, c, d]) => addPosePack('pose_hair_play', `psp_hp_${s}`, `💇‍♀️ ${t} (2×2)`, makePose4(a, b, c, d)));

  // 3) Expression & Micro-Emotion Arcs (24 packs)
  [
    ['laugh_to_serious', 'Laugh → Serious Shift', 'Bursting into candid wide laugh', 'Soft chuckle winding down naturally', 'Calm composed half-smile settling', 'Cool serious unflinching editorial stare'],
    ['shy_to_bold', 'Shy → Bold Confidence', 'Looking shyly downward with soft smile', 'Shy sideways peek through lashes', 'Chin rising with steady self-assurance', 'Direct bold fearless eye contact'],
    ['calm_to_wink', 'Calm → Playful Wink', 'Serene neutral front gaze', 'Faint smirk forming at one lip corner', 'Playful cheeky single-eye wink', 'Amused grin relaxing shoulders'],
    ['coy_to_smirk', 'Coy → Knowing Smirk', 'Gentle lowered-lid coy glance', 'Eyes drifting up with subtle curiosity', 'Sharp knowing crooked smirk', 'Confident slight chin-tilt stare'],
    ['smile_to_pout', 'Smile → Teasing Pout', 'Warm relaxed approachable smile', 'Playful eyebrow raise softening grin', 'Cute relaxed teasing pout', 'Soft parted-lip glance straight ahead'],
    ['dreamy_to_focus', 'Dreamy → Laser Focus', 'Soft unfocused gaze drifting off-camera', 'Gentle daydream head tilt', 'Eyes snapping sharply onto lens', 'Crystal-clear intense magnetic stare'],
    ['serious_to_giggle', 'Serious → Unfiltered Giggle', 'Stern composed straight-on portrait', 'Lips pressing barely holding back a smile', 'Breaking into bright genuine giggle', 'Warm relaxed post-laugh glow'],
    ['playful_to_sultry', 'Playful → Sultry Shift', 'Light cheerful smiling tilt', 'Relaxed smirk lowering eyelids slightly', 'Parted-lip alluring heavy-lidded gaze', 'Magnetic close-up tension'],
    ['surprised_amused', 'Surprised → Amused', 'Subtle widening eyes catching camera', 'Brows lifted in playful disbelief', 'Warm amused mid-smile settling', 'Easy laughing side glance'],
    ['cool_to_warm', 'Ice-Cool → Golden Warmth', 'Aloof high-fashion blank stare', 'Subtle softening around jawline', 'Kind quiet half-smile', 'Radiant heartfelt direct smile'],
    ['poised_unfiltered', 'Poised → Unfiltered', 'Textbook clean portrait posture', 'Tiny shoulder shrug breaking formality', 'Mid-sentence candid laugh', 'Effortless unposed real moment'],
    ['closed_to_direct', 'Eyes Closed → Direct Gaze', 'Eyes softly closed inhaling calmly', 'Lashes fluttering halfway open', 'Direct serene unflinching eye contact', 'Gentle grounded half-smile'],
    ['unbothered_ed', '4 Shades of Unbothered', 'Chilled flat editorial gaze', 'Tiny lip-curl of mild amusement', 'Side-eye unimpressed elegance', 'Chin-up cool detached stare'],
    ['crinkle_smiles', '4 Warm Crinkle-Eye Smiles', 'Quiet closed-lip tender smile', 'Gentle open teeth-showing warmth', 'Crinkle-eyed joyful genuine laugh', 'Soft lingering post-smile glow'],
    ['power_stares', '4 Power Editorial Stares', 'Centered commanding straight gaze', 'Over-shoulder piercing glance', 'Chin-down sharp focused eyes', 'Angled profile authority look'],
    ['nostalgic_drift', 'Soft Nostalgic Drift', 'Looking thoughtfully out past frame', 'Slight wistful curve at lips', 'Resting chin quietly on palm', 'Returning softly to camera with calm eyes'],
    ['mischievous_side', 'Mischievous Side-Eye', 'Head angled left eyes cutting right', 'Tiny sly grin sneaking across lips', 'Leaning marginally closer with raised brow', 'Playful wink giving away the joke'],
    ['mid_sentence', 'Mid-Conversation Candids', 'Caught softly starting a thought', 'Animated amused eyes mid-laugh', 'Attentive listening head tilt', 'Easy relaxed closing smile'],
    ['serene_closed', 'Serene Closed-Lip Calm', 'Perfect symmetrical tranquil gaze', 'Gentle sideways profile calm', 'Softly lowered thoughtful eyes', 'Peaceful effortless stillness'],
    ['raised_brow_set', 'Raised-Brow Challenge', 'Single slight questioning brow lift', 'Playful doubting crooked smirk', 'Leaning forward awaiting answer', 'Amused approving nod smile'],
    ['quiet_mood', 'Quiet Contemplative Mood', 'Still reflective downward gaze', 'Muted distant side-profile', 'Soft vulnerable direct look', 'Calm steady composure'],
    ['radiant_joy', 'Pure Radiant Energy', 'Bright sunlit authentic grin', 'Head tipped back in full laugh', 'Hand covering half-smile playfully', 'Glowing joyful direct gaze'],
    ['half_lidded_set', '4 Heavy-Lidded Moods', 'Dreamy relaxed straight gaze', 'Soft parted-lip slight tilt', 'Side-angled sultry half-lid', 'Close intense intimate stare'],
    ['deadpan_cool', 'Deadpan Fashion Editorial', 'Zero-expression sculptural front', 'Minimalist side-glance off-axis', 'Sharp chin-up neutral stance', 'Effortless unforced cool']
  ].forEach(([s, t, a, b, c, d]) => addPosePack('pose_expressions', `psp_ex_${s}`, `🎭 ${t} (2×2)`, makePose4(a, b, c, d)));

  // 4) Camera Angles, Framing & Composition Styles (24 packs)
  [
    ['high_angle_down', 'High-Angle Look-Down', 'Elevated 45° overhead looking straight down', 'High angled 3/4 framing shoulders & hair crown', 'Tight high-angle eyes looking straight up', 'Wide elevated full-body geometry'],
    ['low_angle_hero', 'Low-Angle Hero Look-Up', 'Low knee-height commanding portrait', 'Upward 3/4 silhouette sharpening jawline', 'Ground-level full-length vertical power', 'Close low-angle chin-up confidence'],
    ['dutch_kinetic', 'Dutch-Tilt Kinetic', 'Dynamic subtle 15° diagonal tilt', 'Off-axis energetic leaning pose', 'Tilted tight profile catching movement', 'Reversed diagonal closing frame'],
    ['pure_profile', '90° Pure Profile Study', 'Exact left 90° profile silhouette', 'Exact right 90° profile balance', 'Tight jawline-to-nape profile macro', 'Subtle profile turn revealing eyelashes'],
    ['rear_3q', '3/4 Rear Over-Shoulder', 'Clean rear 3/4 showing full hair back', 'Slight head turn revealing cheekbone curve', 'Full glance back over bare shoulder', 'Tight rear-nape silhouette close-up'],
    ['macro_beauty', 'Extreme Beauty Macro', 'Tight eye & lash detail crop', 'Lips, nose bridge & skin micro-pore crop', 'Temple hair-strand emergence macro', 'Complete tight face framing ears & jaw'],
    ['wide_negspace', 'Minimalist Negative Space', 'Tiny subject offset bottom-left vast wall', 'Subject centered low with expansive headroom', 'Clean asymmetric right-side anchor', 'Medium anchor balancing clean geometry'],
    ['tight_eyes_collar', 'Eyes-to-Collarbone Crop', 'Forehead lightly cropped emphasizing eyes', 'Tight horizontal band across lashes & cheeks', 'Collarbone-to-lips soft framing', 'Intimate tight headshot fill'],
    ['overhead_flatlay', 'Overhead Reclined Lay', 'Straight-down overhead reclining calmly', 'Hair fanned softly around crown overhead', 'Slight angled top-down arms relaxed', 'Overhead close-up eyes meeting lens'],
    ['waist_up_classic', 'Classic Waist-Up Editorial', 'Centered waist-up symmetrical stance', 'Angled waist-up hand on hip', 'Relaxed seated waist-up lean', 'Over-shoulder waist-up turn'],
    ['full_length_set', 'Head-to-Toe Full Length', 'Crisp frontal full-length silhouette', 'Mid-stride walking full-length flow', 'Seated full-length crossed ankles', 'Rear full-length glance back'],
    ['frame_edge_peek', 'Half-Hidden Frame-Edge', 'Peeking cleanly around left frame edge', 'Tight right-third vertical crop', 'Partially veiled off-center framing', 'Stepping boldly fully into center'],
    ['forehead_cropped', 'Forehead-Cropped Intimacy', 'Intimate close-up cropping top hairline', 'Ultra-tight cheekbone & gaze emphasis', 'Slight side-angle cropped close portrait', 'Balanced lips-and-eyes editorial fill'],
    ['hands_framing', 'Framing Face with Hands', 'Palms gently bracketing cheeks', 'Fingers softly framing temples', 'One hand hovering near jawline shadow', 'Chin cradled lightly framing eyes'],
    ['silhouette_edge', 'Rim-Lit Silhouette Edge', 'Pure backlit edge-glow silhouette', '3/4 rim-lit profile cutting dark ground', 'Subtle front fill revealing eye catchlights', 'Full outlined hair halo shot'],
    ['center_symmetry', 'Centered Symmetrical Wes', 'Dead-center frontal strict symmetry', 'Centered seated knees parallel', 'Centered hair-part macro', 'Centered wide architectural anchor'],
    ['rule_of_thirds', 'Rule-of-Thirds Storytelling', 'Left-third subject gazing across right', 'Right-third subject glancing left', 'Lower-third dramatic headroom', 'Upper-third intimate eye-line anchor'],
    ['foreground_depth', 'Soft Foreground Depth', 'Blurred shoulder/fabric frame left edge', 'Layered foreground bokeh framing gaze', 'Peeking crisply past foreground shape', 'Clean unobstructed payoff close-up'],
    ['floor_eye_level', 'Floor-Level Eye-Line', 'Camera resting flat on floor looking across', 'Low seated cross-legged eye-level', 'Close floor-level reclined profile', 'Dramatic low full-height perspective'],
    ['kneeling_eye', 'Kneeling Intimate Eye-Level', 'Photographer low matching relaxed stool height', 'Natural eye-to-eye candid proximity', 'Close side-angle waist-level portrait', 'Direct calm intimate connection'],
    ['telephoto_candid', 'Telephoto Compressed Candid', 'Long-lens creamy blurred background walk', 'Compressed intimate head-and-shoulders', 'Side-angle candid oblivious glance', 'Sharp catchlight glance discovering lens'],
    ['wide_angle_close', 'Wide-Angle Dynamic Close', 'Punchy 24mm close leaning-in attitude', 'Exaggerated confident stance perspective', 'Slightly upward energetic candid', 'Fun intimate arm-reach selfie feel'],
    ['four_crop_zoom', 'Wide → Medium → Close → Macro', 'Full head-to-toe environmental anchor', 'Mid-thigh/waist classic 3/4 crop', 'Tight head-and-shoulders beauty', 'Extreme macro lashes, hair & skin pores'],
    ['reverse_zoom', 'Macro → Close → Medium → Wide', 'Opening extreme texture/eye macro', 'Pulling back to tight beauty headshot', 'Medium torso showing outfit & gesture', 'Final wide full-silhouette reveal']
  ].forEach(([s, t, a, b, c, d]) => addPosePack('pose_angles', `psp_an_${s}`, `📸 ${t} (2×2)`, makePose4(a, b, c, d)));

  // 5) Body Posture, Seated, Floor & Hand-Gesture Styles (24 packs)
  [
    ['seated_lean', 'Seated Forward Lean', 'Perched cleanly forward elbows near knees', 'One hand supporting chin listening closely', 'Relaxed open shoulders angled 3/4', 'Slight sideways lean smiling warmly'],
    ['seated_cross', 'Seated Cross-Legged Poise', 'Neat crossed legs tall upright spine', 'Hands resting gracefully across top knee', 'Slight torso twist turning back', 'Calm composed direct eye contact'],
    ['chair_backward', 'Backwards-Chair Straddle', 'Arms draped casually across chair back', 'Chin propped lightly over forearms', 'Cheeky smirk peaking sideways', 'Cool upright elbow-lean stare'],
    ['low_stool_perch', 'Low-Stool Perch Series', 'Centered backless stool upright posture', 'Slight leaning-in intimacy', 'Sideways perch ankle crossed over ankle', 'Over-shoulder glance back from stool'],
    ['floor_hug_knees', 'Floor Knees-Hugged Calm', 'Seated flat hugging knees loosely', 'Cheek resting softly against bent knee', 'Head lifted peeking warmly forward', 'Relaxed stretch leaning one palm back'],
    ['floor_recline', 'Floor Reclined One-Palm', 'Propped lazily on one extended palm', 'Opposite hand resting near collarbone', 'Soft angled side-recline framing hips', 'Dreamy half-lidded camera gaze'],
    ['wall_lean_knee', 'Wall-Lean One-Knee-Up', 'Shoulder propped coolly against wall', 'One foot braced softly behind on wall', 'Head turned sharply toward lens', 'Subtle smirk arms loosely crossed'],
    ['arms_crossed_pow', 'Arms-Crossed Power', 'Strong stance clean folded arms', 'Slight side-angle confident chin', 'Hands tucked casually beneath elbows', 'Direct commanding unflinching stare'],
    ['hands_in_pockets', 'Hands-in-Pockets Effortless', 'Thumbs hooked lightly inside pockets', 'Relaxed wide stride looking sideways', 'Back-pocket lean curving shoulder line', 'Easy candid smile facing forward'],
    ['hands_behind_back', 'Hands-Behind-Back Innocent', 'Clasp lightly behind waist leaning forward', 'Gentle coy shoulder roll sideways', 'Upward playful look beneath lashes', 'Sweet warm grin shifting weight'],
    ['hand_on_hip', 'Hand-on-Hip Classic Curve', 'Clean single hand anchored at hip', 'Opposite hand relaxed brushing thigh', 'Both hands resting lightly framing waist', 'Confident editorial stance turning 3/4'],
    ['collar_cuff', 'Garment Adjust Micro-Gestures', 'Straightening cuff smoothly at wrist', 'Adjusting lapel or shoulder seam', 'Smooth tug settling hem line', 'Looking up sharply mid-adjustment'],
    ['jewelry_touch', 'Jewelry-Touching Grace', 'Fingers brushing tiny earring hoop', 'Delicate pinch sliding necklace chain', 'Resting ringed fingers lightly on collarbone', 'Checking bracelet wrist angled gracefully'],
    ['chin_palm', 'Chin-in-Palm Thinker', 'Soft single palm cupping chin edge', 'Sideways dreamy gaze resting elbow', 'Both palms cradling face lightly', 'Playful wry smile over fingertips'],
    ['temple_touch', 'Light Temple Finger-Touch', 'Tips resting lightly at outer temple', 'Brushing eyebrow corner softly upward', 'Hand grazing side of cheekbone', 'Relaxed dropping hand with warm look'],
    ['walk_toward', 'Walking-Toward-Lens Stride', 'Brisk confident forward step', 'Hair & fabric trailing smoothly behind', 'Mid-stride glance off-axis smiling', 'Close arrival frame meeting camera'],
    ['walk_away_back', 'Walking-Away Look-Back', 'Full rear stride moving calmly away', 'Mid-step turn looking back over shoulder', 'Paused glance holding cheeky smirk', 'Soft waving or hair-tuck parting beat'],
    ['mid_step_turn', 'Mid-Step Dynamic Turn', 'Pivoting cleanly on ball of foot', 'Coat/dress flaring naturally with turn', 'Hair catching sweeping diagonal arc', 'Grounded smiling freeze landing pose'],
    ['stretch_arch', 'Graceful Stretch & Arch', 'Interlaced fingers reaching overhead', 'Side bend lengthening waist contour', 'Chest lifted shoulders rolled back cleanly', 'Exhaling calmly into poised ease'],
    ['slouched_candid', 'Relaxed Slouched Candid', 'Easy shoulder slump seated naturally', 'One knee angled wide relaxed posture', 'Head resting casually against hand', 'Unfiltered cool real-life half-smile'],
    ['leaning_railing', 'Railing / Edge Lean', 'Elbows resting smoothly along railing', 'Sideways hip lean turning toward camera', 'One hand trailing loosely along edge', 'Breezy over-shoulder look back'],
    ['standing_contrapp', 'Classic Contrapposto', 'Weight settled onto back hip effortlessly', 'Gentle opposite tilt of shoulders & hips', 'Soft relaxed dangling arms', 'Sculptural poised gaze straight on'],
    ['tiptoe_lift', 'Light Tiptoe Poise', 'Subtle upward reach lifting silhouette', 'Graceful elongated calf and posture', 'Soft joyful mid-laugh balance', 'Warm grounded flat-foot finish'],
    ['hands_closeup', 'Expressive Hand-Gesture Study', 'Fingers softly curling near collarbone', 'Open palm gently shielding sun/light', 'Delicate tuck behind ear silhouette', 'Relaxed resting fingers framing lap']
  ].forEach(([s, t, a, b, c, d]) => addPosePack('pose_postures', `psp_po_${s}`, `🪑 ${t} (2×2)`, makePose4(a, b, c, d)));

  // 6) Couple & 2-Person Interaction Types (24 packs, zero cities)
  [
    ['forehead_close', 'Forehead-to-Forehead Close', 'Standing inches apart gazing warmly', 'Foreheads resting lightly eyes softly shut', 'Slight sideways nose-graze smile', 'Calm intimate close portrait together'],
    ['whisper_ear', 'Whisper-in-Ear Smile', 'He leans close tilting toward her ear', 'Her eyes brighten with amused coy smile', 'Soft hand resting lightly on his sleeve', 'Shared quiet chuckle looking slightly away'],
    ['waist_hold_look', 'Waist-Hold Over-Shoulder', 'His arm settles gently around her waist', 'She pivots back smiling over shoulder', 'Close profile chest-to-back stillness', 'Warm two-shot facing straight ahead'],
    ['back_hug', 'Warm Back-Hug Embrace', 'Both arms wrapped calmly from behind', 'Her hands resting warmly over his forearms', 'Cheek pressed lightly beside her temple', 'Easy genuine comfort facing lens'],
    ['hand_pull', 'Hand-in-Hand Pull-Back', 'Her reaching back grabbing his hand', 'Mid-stride playful tug forward', 'Looking back over shoulder laughing', 'Side-by-side close closing walk'],
    ['cheek_kiss', 'Surprise Cheek-Kiss', 'Candid lean planting soft kiss on cheek', 'Her eyes squeezing shut in delighted laugh', 'Hand gently steadying his jaw', 'Warm rosy post-kiss smile together'],
    ['shoulder_rest', 'Shoulder-Rest Drift', 'Her head tucked comfortably onto his shoulder', 'His cheek resting lightly near her crown', 'Calm peaceful breathing stillness', 'Soft mutual glance toward lens'],
    ['chin_lift', 'Gentle Chin-Lift Gaze', 'His fingertips tilting her chin lightly up', 'Direct magnetic locked eye contact', 'Close profile breath-away stillness', 'Soft knowing half-smile parting moment'],
    ['collar_fix', 'Fixing His Collar / Tie', 'Her both hands adjusting his shirt collar', 'He looks down calmly smiling at her', 'Pausing mid-fix holding eye contact', 'Playful final pat on his lapel'],
    ['lapel_grab', 'Playful Lapel-Grab Pull', 'Her tugging lightly on his jacket lapel', 'Drawing him a step closer playfully', 'Raised-brow smirk challenging gaze', 'Close warm candid laugh together'],
    ['nose_graze', 'Almost-Kiss Nose-Graze', 'Profiles inches apart noses nearly touching', 'Quiet heavy-lidded magnetic pause', 'Soft parted lips holding warm tension', 'Shy giggling pull-back break'],
    ['shared_laugh', 'Shared Unfiltered Laugh', 'Mid-joke leaning heads together', 'Full crinkled-eye authentic laughter', 'His hand brushing shoulder warmly', 'Glowing relaxed post-laugh portrait'],
    ['back_to_back', 'Back-to-Back Editorial Duo', 'Standing tall shoulders aligned back-to-back', 'Heads turned cleanly matching profile', 'Contrasting confident expressions', 'Unified sharp fashion two-shot'],
    ['knee_touch', 'Seated Knee-to-Knee Close', 'Seated side-by-side knees lightly touching', 'Angled inward leaning elbows close', 'Quiet intense conversation frame', 'Soft amused mutual smile'],
    ['hair_lift_neck', 'Lifting Hair Off Her Neck', 'His hand gently sweeping hair over one shoulder', 'Her eyes fluttering softly chin tilted', 'Close profile admiring neckline', 'Warm appreciative smile returning'],
    ['slow_dance', 'Slow-Dance Spin & Hold', 'One hand holding hers high turning', 'Gentle dip leaning into his shoulder', 'Mid-spin laugh flowing fabric', 'Warm swaying close chest hold'],
    ['profile_match', 'Mirrored Profile Duo', 'Facing opposite edges symmetrical profiles', 'Turning inward facing one another', 'Tight eye-line matching portrait', 'Calm unified frontal duo'],
    ['arm_linked', 'Arm-Linked Easy Stride', 'Walking side-by-side arms cleanly linked', 'Glancing sideways sharing inside joke', 'Paused relaxed lean toward each other', 'Easy poised standing portrait'],
    ['hands_macro', 'Interlocked Hands & Detail', 'Close macro of fingers loosely lacing', 'Thumb gently tracing back of hand', 'Medium waist crop showing closeness', 'Warm upper portrait completing arc'],
    ['shoulder_bump', 'Playful Shoulder-Bump', 'Casual laughing shoulder nudge side-by-side', 'Playful raised-brow banter look', 'Arm thrown briefly around shoulders', 'Wide joyful unposed friendship/couple'],
    ['table_reach', 'Across-Table Hand Reach', 'Leaning lightly across looking straight ahead', 'His hand resting gently over hers', 'Chin resting on opposite palm smiling', 'Warm intimate two-shot closeness'],
    ['eye_standoff', 'Magnetic Gaze Standoff', 'Facing straight side-angle serious poise', 'Holding unbroken eye contact close', 'Slow soft smirk cracking tension', 'Calm confident close-up duo'],
    ['convo_break', 'Candid Conversation Break', 'She gestures naturally mid-story', 'He laughs warmly listening intently', 'Brief pause glancing toward camera', 'Natural relaxed between-takes poise'],
    ['tall_frame_in', 'Framing Her from Behind', 'He stands half-step behind bracketing shoulders', 'She leans calmly forward facing camera', 'Hands resting gently along arms/waist', 'Sharp high-fashion duo silhouette']
  ].forEach(([s, t, a, b, c, d]) => addPosePack('pose_duo_types', `psp_duo_${s}`, `💕 2-Person: ${t} (2×2)`, makePose4(a, b, c, d), { twoPerson: true }));

  // 7) 24 Crisp 1×3 Pose-Transition Triptychs + 24 Crisp 2×3 Expression/Angle/Hair Sheets
  [
    ['still_turn_wink', 'Still → Turn → Wink', 'Calm poised frontal stillness', 'Mid-turn looking over shoulder', 'Playful cheeky wink straight on'],
    ['down_lift_toss', 'Hair Down → Lift → Toss', 'Hair resting calmly on shoulders', 'Both hands lifting crown volume', 'Sweeping toss settling effortlessly'],
    ['shy_coy_bold', 'Shy → Coy → Bold', 'Shy downward lowered lashes', 'Coy sideways half-smile peek', 'Bold unflinching direct gaze'],
    ['wide_med_macro', 'Wide → 3/4 → Macro', 'Full head-to-toe silhouette', 'Medium waist-up fashion pose', 'Tight eyes & hair texture macro'],
    ['back_prof_front', 'Back → Profile → Front', 'Pure rear haircut silhouette', 'Clean 90° side profile turn', 'Direct frontal beauty close-up'],
    ['neutral_smirk_laugh', 'Neutral → Smirk → Laugh', 'Cool deadpan neutral gaze', 'Subtle amused crooked smirk', 'Unfiltered radiant full laugh'],
    ['stand_lean_seat', 'Stand → Lean → Seat', 'Tall poised standing stance', 'Relaxed wall/edge shoulder lean', 'Comfortable seated chin-in-palm'],
    ['tuck_tilt_smile', 'Ear-Tuck → Tilt → Smile', 'Fingers tucking front strand back', 'Head tilted baring jawline', 'Warm confident finished smile'],
    ['clip_open_flow', 'Clipped → Unclip → Flow', 'Hair gathered high with clip', 'Fingers releasing clip mid-motion', 'Loose bouncy waves falling free'],
    ['high_eye_low', 'High-Angle → Eye → Low', 'Elevated 45° look-down', 'Direct level eye-to-eye frame', 'Commanding low-angle hero up'],
    ['center_left_right', 'Center → Left → Right', 'Balanced center-part symmetry', 'Dynamic left-profile angle', 'Warm right-profile balance'],
    ['veil_peek_open', 'Veiled → Peek → Open', 'Hair swept concealing upper face', 'One-eye asymmetric peek', 'Open clear frontal beauty'],
    ['serious_lip_grin', 'Serious → Lip-Bite → Grin', 'Intense serious stare', 'Soft teasing lower-lip bite', 'Charming bright breaking grin'],
    ['hands_hide_frame_drop', 'Shield → Frame → Open', 'Playful hand partially shielding cheek', 'Hands gracefully framing jawline', 'Open unobstructed portrait'],
    ['walk_pause_turn', 'Walk → Pause → Turn Back', 'Dynamic forward stride', 'Natural pause mid-step', 'Over-shoulder glance back'],
    ['collar_strap_gaze', 'Collar → Strap → Gaze', 'Fingertips brushing collarbone', 'Subtle shoulder strap ease', 'Steady alluring eye contact'],
    ['closed_flutter_lock', 'Closed → Flutter → Lock', 'Eyes softly resting closed', 'Lashes fluttering half-open', 'Direct magnetic gaze lock'],
    ['pout_brow_wink', 'Pout → Brow → Wink', 'Cute relaxed soft pout', 'Teasing raised eyebrow', 'Playful wink closing frame'],
    ['side_swing_settle', 'Side → Swing → Settle', 'Pure side-profile silhouette', 'Dynamic hair swing motion', 'Calm settled front finish'],
    ['duo_step_hold_whisp', 'Duo: Approach → Hold → Whisper', 'Standing slightly apart eyes meet', 'Stepping close waist hold', 'Intimate whisper near cheek'],
    ['duo_laugh_gaze_kiss', 'Duo: Laugh → Gaze → Kiss', 'Shared bright mid-laugh', 'Quiet softening locked gaze', 'Sweet cheek-kiss close'],
    ['duo_back_turn_close', 'Duo: Back → Turn → Close', 'Cool back-to-back stance', 'Turning profiles inward', 'Tight intimate closing two-shot'],
    ['duo_hand_pull_walk', 'Duo: Reach → Pull → Walk', 'Hand reaching out softly', 'Playful tug smiling back', 'Side-by-side linked walk'],
    ['duo_fix_smirk_hug', 'Duo: Collar Fix → Smirk → Hug', 'Adjusting lapel thoughtfully', 'Playful smirk close-up', 'Warm effortless embrace']
  ].forEach(([s, t, a, b, c]) => addPosePack('pose_triptychs', `pspt_${s}`, `🎬 1×3 Arc: ${t}`, makePose3(a, b, c), s.startsWith('duo_') ? { twoPerson: true } : {}));

  [
    ['6_flirty_expr', '6 Flirty Micro-Expressions', ['Soft parted-lip gaze', 'Subtle lower-lip bite', 'Raised-brow playful smirk', 'Coy downward lash peek', 'Cheeky single-eye wink', 'Warm knowing half-smile']],
    ['6_hair_angles', '6 Hair-Play & Texture Views', ['Front symmetry parting', 'Pure left profile silhouette', 'Pure right profile contour', 'Over-shoulder back cascade', 'Fingers lifting crown volume', 'Wind-kissed close texture']],
    ['6_hand_gestures', '6 Expressive Hand Gestures', ['Ear-tuck delicate index', 'Fingertips on collarbone', 'Chin resting on knuckles', 'One fingertip near lips', 'Hands raking gently back', 'Relaxed collar adjust']],
    ['6_camera_angles', '6 Camera-Angle Contact Test', ['Elevated high-angle down', 'Direct straight eye-level', 'Low-angle hero up', 'Subtle Dutch diagonal tilt', 'Pure 90° side profile', 'Extreme close-up macro']],
    ['6_seated_shifts', '6 Seated Posture Variations', ['Upright crossed ankles', 'Forward leaning elbows propped', 'Sideways arm-rest twist', 'Backwards chair straddle', 'Low stool intimate perch', 'Relaxed slouched lean']],
    ['6_standing_shifts', '6 Standing Pose Variations', ['Strong contrapposto hip', 'Hands hooked in pockets', 'Arms folded confident', 'Wall-lean one-knee-up', 'Walking forward stride', 'Walk-away look-back']],
    ['6_floor_lounges', '6 Floor & Lounging Poses', ['Knees hugged softly', 'Reclined propped on palm', 'Side-lying relaxed profile', 'Cross-legged candid sit', 'Elbows propped looking up', 'Soft chin-on-knee peek']],
    ['6_smile_spectrum', '6-Step Smile Spectrum', ['Deadpan neutral editorial', 'Hint of eye warmth', 'Closed-lip gentle smile', 'Coy crooked half-smirk', 'Open bright toothy grin', 'Full crinkled-eye laugh']],
    ['6_eye_directions', '6 Eye-Direction Variations', ['Direct locked lens gaze', 'Drifting left off-camera', 'Drifting right dreamy', 'Shy downward lowered lashes', 'Upward look through brows', 'Playful sideways side-eye']],
    ['6_crop_ladder', '6-Step Crop Ladder', ['Wide environmental full', 'Full head-to-toe frame', 'Mid-thigh 3/4 fashion', 'Waist-up classic portrait', 'Tight head-and-shoulders', 'Extreme eye & hair macro']],
    ['6_sultry_sequence', '6 Sultry Progression Beats', ['Calm sideways allure', 'One shoulder nudged forward', 'Collarbone touch pause', 'Chin-dipped lash peek', 'Soft lower-lip bite', 'Magnetic close wink']],
    ['6_wind_dynamics', '6 Wind & Motion Frames', ['Still pre-breeze calm', 'First gentle wisp across cheek', 'Side-sweep rising cleanly', 'Full mid-air flip arc', 'Caught laughing mid-gust', 'Settled natural bounce']],
    ['6_veil_tiers', '6 Face-Veil Coverage Shifts', ['0% open full face', '15% temple micro-wisps', '30% soft cheekbone curtain', '50% one-eye asymmetric peek', '75% deep diagonal sweep', '95% sleek hair-veil silhouette']],
    ['6_profile_orbit', '6-Point Head Orbit', ['0° dead-center frontal', '30° slight turn left', '60° sharp 3/4 left', '90° pure left profile', '135° rear over-shoulder', 'Back-silhouette turn right']],
    ['6_candid_diary', '6 Unposed Candid Moments', ['Caught fixing hair strap', 'Mid-laugh unexpected turn', 'Quiet adjusting sleeve', 'Relaxed yawn/sigh exhale', 'Blinking soft transition', 'Natural genuine grin']],
    ['6_power_editorial', '6 High-Fashion Power Beats', ['Wide command stance', 'Sharp blazer/lapel grip', 'Severe chin-up stare', 'Back-turn fierce look', 'Seated power elbow lean', 'Crisp straight-on close']],
    ['6_soft_romantic', '6 Soft Gentle Beats', ['Dreamy closed-eyes tilt', 'Tender soft closed smile', 'Gentle ear-tuck pause', 'Palms cradling chin', 'Calm window-style drift', 'Warm gentle parting gaze']],
    ['6_duo_chemistry', '6 Couple Chemistry Beats', ['Standing close eyes meet', 'Arm resting lightly at waist', 'Whisper near cheek smile', 'Foreheads resting closed', 'Shared unfiltered laugh', 'Warm tight closing two-shot']],
    ['6_duo_editorial', '6 Couple Editorial Angles', ['Back-to-back tall duo', 'Side-by-side sharp profiles', 'Her leaning back on chest', 'Hand resting on lapel', 'Seated knee-to-knee close', 'Direct unified flash frame']],
    ['6_duo_playful', '6 Playful Couple Outtakes', ['Cheeky shoulder bump', 'Pulling hand playfully', 'Surprise cheek kiss laugh', 'Teasing hair ruffle', 'Goofy shared grin', 'Cozy arms-around finish']],
    ['6_duo_intimate', '6 Intimate Couple Beats', ['Soft chin-lift gaze', 'Lifting hair off neck', 'Nose-graze almost-kiss', 'Hands interlaced macro', 'Temple-to-cheek calm', 'Soft lingering half-smile']],
    ['6_glasses_play', '6 Eyewear & Glasses Poses', ['Peeking over upper rim', 'Sliding frame down slightly', 'Holding temple tip playfully', 'Adjusting bridge cleanly', 'Side-profile frame geometry', 'Frames tucked away in hair']],
    ['6_ponytail_angles', '6 Ponytail Showcase Angles', ['Clean front crown lift', '45° ponytail arch view', '90° pure tail profile', 'Tugging tail over shoulder', 'Rear centered tail fall', 'Slick hairline macro']],
    ['6_bob_lob_angles', '6 Bob & Lob Showcase Angles', ['Sharp frontal jaw frame', 'Left chin-line profile', 'Right sleek edge profile', 'Subtle head-tilt swing', 'Rear blunt perimeter line', 'Tucking one side behind ear']]
  ].forEach(([s, t, arr]) => addPosePack('pose_sheets', `psps_${s}`, `🎞️ 6-Panel ${t} (2×3)`, makePose6(arr), s.includes('duo') ? { twoPerson: true } : {}));

  // --- Restored Non-Location Packs from 7da2ddf: Haircut×Light (96), Fashion/Decades (90), Fine-Art/Lighting (90) ---
  const PS_AVANT_GARDE = [
    ['glass_prism', 'Glass Prism Rainbow Refraction', 'dark minimalist cyclorama', 'split rainbow prism light beams'],
    ['liquid_chrome', 'Liquid Chrome Silver Reflection', 'futuristic mirror-steel studio', 'cool sculpted specular rim light'],
    ['underwater_silk', 'Floating Silk Underwater Illusion', 'deep teal backlit studio set', 'rippling aquatic caustic glow'],
    ['smoke_silhouette', 'Soft Haze & Backlit Silhouette', 'velvet-black atmospheric stage', 'piercing warm backlight beam'],
    ['projected_gobo', 'Projected Floral Shadow Gobos', 'raw white lime-plaster wall', 'graphic botanical light patterns'],
    ['color_block', 'Color-Block Paper Cyclorama', 'bold terracotta & cobalt backdrop', 'crisp graphic softbox light'],
    ['shadow_grid', 'Architectural Shadow Grid', 'minimalist concrete light box', 'razor-sharp diagonal stripes'],
    ['gold_leaf', 'Gold-Leaf Beauty Macro', 'warm bronze draped studio', 'luminous golden beauty dish'],
    ['rain_box', 'Backlit Studio Rain Curtain', 'dark slate indoor rain set', 'high-speed backlit water drops'],
    ['wind_tunnel', 'Couture Wind-Tunnel Motion', 'expansive neutral gray cyc', 'punchy strobe motion-freeze'],
    ['porcelain_light', 'Porcelain High-Key Beauty', 'translucent ivory diffused tent', 'creamy shadowless beauty glow'],
    ['infrared_garden', 'Dreamy Infrared Botanical', 'soft sunlit foliage tone', 'surreal rosy-silver sunlight'],
    ['neon_halo', 'Neon Ring Halo Portrait', 'matte charcoal studio backdrop', 'soft cyan-coral halo rim'],
    ['velvet_curtain', 'Heavy Velvet Theater Drape', 'deep burgundy stage curtains', 'single theatrical spotlight'],
    ['crystal_bokeh', 'Crystal Chandelier Foreground', 'opulent warm glass bokeh', 'sparkling foreground light orbs'],
    ['mirror_infinity', 'Infinity Panel Reflections', 'clean architectural light panels', 'layered glowing rim strips'],
    ['silver_foil', 'Crinkled Silver Foil Bounce', 'raw editorial studio setup', 'sparkling metallic key wrap'],
    ['strobe_blur', 'Rear-Curtain Flash Motion', 'moody low-key backdrop', 'crisp flash + silky light trails'],
    ['double_exp', 'Dreamy Dual-Tone Exposure', 'minimal dark neutral studio', 'amber & indigo overlapping light'],
    ['chalk_mono', 'Matte Chalk Monochrome', 'pale limestone studio tone', 'velvety low-contrast B&W'],
    ['petal_fall', 'Drifting Rose Petal Studio', 'soft warm cream cyclorama', 'airy backlit romantic haze'],
    ['frosted_glass', 'Frosted Glass Silhouette', 'translucent glass partition set', 'soft luminous diffused edge'],
    ['paper_lantern', 'Floating Paper Lantern Glow', 'warm dusk ambient haze', 'warm clustered amber orbs'],
    ['disco_ball', 'Mirrorball Fragment Sparkle', 'midnight dark velvet studio', 'scattered silver-gold speckles'],
    ['sunset_mirror', 'Amber Horizon Specular Glow', 'warm terracotta reflection tone', 'radiant sunset reflection'],
    ['ice_frost', 'Icy Blue Editorial Frost', 'pale glacial studio backdrop', 'crisp cool blue rim glow'],
    ['amber_smoke', 'Amber Incense & Chiaroscuro', 'deep shadowed warm interior', 'golden sunbeam cutting through haze'],
    ['laser_line', 'Single Crimson Horizon Line', 'pitch-black studio stage', 'minimal geometric laser glow'],
    ['silk_drape', 'Billowing Ivory Silk Canopy', 'airy sunlit white fabric', 'translucent warm diffused fill'],
    ['water_ripple', 'Overhead Shallow Water Ripple', 'minimalist dark water surface', 'clean sunlit ripple caustics']
  ];
  const PS_STYLE_DECADES = [
    ['anarkali', 'Flowing Anarkali Heritage', 'golden afternoon backlight'],
    ['kurta_chic', 'Modern Minimalist Kurta', 'soft natural window light'],
    ['kimono_drape', 'Silk Kimono-Inspired Wrap', 'diffused soft daylight'],
    ['street_oversized', 'Oversized Streetwear Silhouette', 'punchy late-day directional sun'],
    ['balletcore', 'Soft Balletcore Tulle & Ribbon', 'airy pastel morning light'],
    ['cottagecore', 'Cottagecore Linen Drape', 'creamy golden-hour haze'],
    ['dark_academia', 'Dark Academia Wool & Tweed', 'warm brass lamp daylight'],
    ['resort_kaftan', 'Silk Kaftan Ease', 'bright ocean-bounce gold'],
    ['velvet_opera', 'Evening Velvet Opera Gown', 'warm chandelier glow'],
    ['denim_on_denim', 'Vintage Denim-on-Denim', 'crisp afternoon sun'],
    ['bridal_couture', 'Modern Bridal Ivory Couture', 'luminous airy softbox'],
    ['festival_boho', 'Festival Fringe & Layers', 'amber golden backlight'],
    ['mod_60s', '1960s Graphic Mod Mini', 'punchy clean studio flash'],
    ['disco_70s', '1970s Metallic Disco Glam', 'amber sparkle bokeh'],
    ['power_80s', '1980s Power-Shoulder Suit', 'sharp architectural key light'],
    ['grunge_90s', '1990s Raw Grunge Attitude', 'grainy direct 35mm flash'],
    ['cyber_tech', 'Futuristic Techwear Chic', 'cool cyan-amber neon'],
    ['regency_silk', 'Regency Empire-Waist Silk', 'soft painterly window light'],
    ['tennis_prep', 'Classic Sport-Club Preppy', 'bright sunny afternoon'],
    ['noir_trench', 'Classic Noir Belted Trench', 'high-contrast B&W rim'],
    ['cocktail_satin', 'Cocktail Satin Mini', 'warm amber bokeh'],
    ['atelier_work', 'Minimalist Workwear Tailoring', 'clean north window light'],
    ['pastel_suit', 'Pastel Monochrome Suit', 'soft diffused daylight'],
    ['gold_brocade', 'Regal Gold Brocade Cape', 'warm liquid sunset glow'],
    ['leather_trench', 'Glossy Black Leather Trench', 'cool neon wet reflections'],
    ['boho_suede', 'Warm Suede & Fringe Edit', 'golden afternoon sun'],
    ['minimal_slip', 'Minimalist Bias-Cut Slip', 'sculpted softbox sheen'],
    ['pearl_tweed', 'Classic Pearl & Tweed', 'creamy overcast daylight'],
    ['mesh_layer', 'Editorial Sheer Mesh Layer', 'linear rim backlight'],
    ['emerald_silk', 'Emerald Silk Evening Drape', 'warm brass lamp key']
  ];
  const PS_HAIR_LIGHT_MATRIX = [
    ['french_bob', 'French Bob'], ['butterfly', 'Butterfly Layers'], ['wolf_cut', 'Wolf Cut'],
    ['glass_bob', 'Sleek Glass Bob'], ['high_pony', 'High Ponytail'], ['curtain_bangs', 'Curtain Bangs'],
    ['wet_hydro', 'Wet-Look Hydro'], ['blowout_90s', '90s Blowout'], ['natural_curls', 'Defined Curls'],
    ['gamine_pixie', 'Gamine Pixie'], ['hime_cut', 'Hime Geometry'], ['shag_fringe', 'Shaggy Fringe'],
    ['side_sweep', 'Side-Swept Drape'], ['low_chignon', 'Low Chignon'], ['claw_updo', 'Claw-Clip Release'],
    ['blunt_lob', 'Blunt Lob']
  ];
  const PS_LIGHT_MOODS = [
    ['golden', 'Golden Hour', 'warm honey backlight'],
    ['flash', 'Direct Flash', 'crisp 35mm on-camera flash'],
    ['mono', 'Monochrome B&W', 'silver-gelatin contrast'],
    ['window', 'Soft Window', 'diffused north daylight'],
    ['neon', 'Night Neon', 'amber-cyan evening glow'],
    ['lowkey', 'Low-Key Moody', 'sculpted chiaroscuro shadow']
  ];

  PS_AVANT_GARDE.forEach(([slug, name, setting, light]) => {
    addPosePack('avant_garde', `psag_${slug}_2x2`, `🎨 ${name} (2×2)`, PS_ARC_TEMPLATES['2x2'](setting, light));
    addPosePack('pose_triptychs', `psagt_${slug}_1x3`, `🎬 1×3 Fine-Art: ${name}`, PS_ARC_TEMPLATES.triptych(setting, light));
    addPosePack('pose_sheets', `psags_${slug}_2x3`, `🎞️ 6-Panel ${name} Proof (2×3)`, PS_ARC_TEMPLATES['2x3'](setting, light));
  });
  PS_STYLE_DECADES.forEach(([slug, name, light]) => {
    addPosePack('style_decades', `pssd_${slug}_2x2`, `👗 ${name} (2×2)`, makePose4(
      `Full styling showcase highlighting ${name} silhouette under ${light}`,
      `Angled 3/4 movement catching fabric drape, tailoring & ${light}`,
      `Relaxed seated/leaning pause emphasizing texture and accessories`,
      `Tight editorial close-up tying hair, expression & ${name} mood together`
    ));
    addPosePack('pose_triptychs', `pssdt_${slug}_1x3`, `🎬 1×3 Style: ${name}`, makePose3(
      `Clean establishing pose featuring ${name} under ${light}`,
      `Dynamic mid-turn sweeping garment and hair in motion`,
      `Tight beauty portrait anchored by ${name} palette & light`
    ));
    addPosePack('pose_sheets', `pssds_${slug}_2x3`, `🎞️ 6-Panel ${name} Lookbook (2×3)`, makePose6([
      `Frontal silhouette anchoring ${name} proportions`,
      `Pure side-profile highlighting tailoring & hair edge`,
      `3/4 dynamic lean under ${light}`,
      `Kinetic mid-turn movement showing drape`,
      `Close-up macro on fabric texture & styling detail`,
      `Relaxed candid closing half-smile`
    ]));
  });
  PS_HAIR_LIGHT_MATRIX.forEach(([hSlug, hName]) => {
    PS_LIGHT_MOODS.forEach(([lSlug, lName, lDesc]) => {
      addPosePack('hair_light_matrix', `pshl_${hSlug}_${lSlug}_2x2`, `💇‍♀️ ${hName} · ${lName} (2×2)`, makePose4(
        `Frontal portrait showcasing ${hName} shape & parting under ${lDesc}`,
        `Crisp side-profile framing jawline and silhouette edge with ${lDesc}`,
        `Subtle kinetic hair turn catching airborne flyaways and texture`,
        `Tight close-up focusing on individual strands, skin pores, and ${lDesc}`
      ));
    });
  });

  // --- EXTRA EVERYDAY, BRIDAL, NIGHTLIFE, OFFICE, TRAVEL & TRIPTYCH/6-PANEL EXPANSION (+90 packs) ---
  [
    ['banarasi_saree', 'Royal Banarasi Saree Drape', 'carved sandstone haveli', 'warm golden dusk'],
    ['organza_pallu', 'Sheer Organza Pallu Breeze', 'sunlit arched veranda', 'soft backlit afternoon'],
    ['lehenga_spin', 'Bridal Lehenga Twirl', 'ornate palace courtyard', 'amber lantern glow'],
    ['jhumka_macro', 'Heirloom Jhumka & Kohl', 'warm candlelit mirror corner', 'golden tungsten glow'],
    ['mehndi_hands', 'Intricate Mehndi Hands Detail', 'marigold-draped terrace', 'soft honey sunlight'],
    ['diya_courtyard', 'Festive Diya Courtyard Night', 'lamp-lit stone courtyard', 'flickering amber firelight'],
    ['bridal_veil_soft', 'Sheer Embroidered Veil Lift', 'bright heritage suite', 'diffused window daylight'],
    ['kanjeevaram_gold', 'Kanjeevaram Silk Elegance', 'carved teak pillar hall', 'warm golden side light'],
    ['anarkali_twirl', 'Flowing Anarkali Arch Walk', 'scalloped Mughal archway', 'liquid golden backlight'],
    ['kurta_minimal', 'Handloom Kurta Quiet Grace', 'sunlit lime-plaster courtyard', 'calm morning daylight'],
    ['sindoor_glow', 'Classic Bridal Portrait Study', 'ornate gilded room', 'refined soft fill'],
    ['dupatta_wind', 'Translucent Dupatta Wind Catch', 'rooftop terrace breeze', 'late golden rim light'],
    ['gajra_updo', 'Fresh Jasmine Gajra Updo', 'heritage veranda bench', 'warm golden twilight'],
    ['temple_gold', 'Temple Jewelry & Warm Silk', 'sandstone colonnade', 'rich late-day sun'],
    ['navratri_twirl', 'Festive Mirror-Work Motion', 'warm string-lit courtyard', 'vibrant amber night'],
    ['reception_velvet', 'Reception Velvet Gown Allure', 'chandelier ballroom entry', 'moody warm luxury'],
    ['haldi_sunlit', 'Sunlit Marigold Joy', 'yellow-flower terrace', 'bright golden daylight'],
    ['sangeet_flash', 'Sangeet Direct-Flash Candid', 'festive chandelier floor', 'punchy on-camera flash'],
    ['indo_western', 'Indo-Western Corset Saree', 'modern marble atrium', 'crisp editorial sidelight'],
    ['monsoon_saree', 'Monsoon Cotton Saree Window', 'rain-misted balcony rail', 'cool silver overcast'],
    ['vintage_bollywood', '90s Classic Cinema Portrait', 'soft-draped vintage room', 'creamy filmic warmth'],
    ['rajasthani_arch', 'Pink-City Archway Silhouette', 'terracotta jharokha ledge', 'warm afternoon sun'],
    ['bengali_laal', 'Ivory & Crimson Border Study', 'heritage marble balcony', 'soft golden afternoon'],
    ['bridal_prep_calm', 'Quiet Bridal Suite Calm', 'white silk dressing room', 'airy morning skylight']
  ].forEach(([slug, title, setting, light]) => {
    addPosePack('festive_bridal', `psfb_${slug}_2x2`, `💍 ${title} (2×2)`, PS_ARC_TEMPLATES['2x2'](setting, light));
  });

  [
    ['corner_office', 'Glass Corner Office Power', 'floor-to-ceiling skyline office', 'crisp architectural daylight'],
    ['blazer_stride', 'Tailored Blazer Street Stride', 'city limestone pavement', 'punchy morning sun'],
    ['boardroom_lean', 'Minimalist Boardroom Poise', 'walnut-and-glass conference room', 'clean soft fill'],
    ['coffee_commute', 'Morning Espresso Commute', 'urban glass café awning', 'bright golden dawn'],
    ['trench_rain', 'Rainy Trench Coat Walk', 'wet downtown crosswalk', 'cool overcast reflections'],
    ['lobby_marble', 'Hotel Marble Lobby Arrival', 'grand travertine lobby', 'warm chandelier glow'],
    ['elevator_flash', 'Brass Elevator Night Flash', 'vintage mirrored elevator', 'crisp on-camera flash'],
    ['rooftop_cocktail', 'Skyline Rooftop Cocktail', 'glass-railed night terrace', 'deep blue-hour bokeh'],
    ['jazz_velvet', 'Velvet Jazz Bar Booth', 'dim timber listening bar', 'tiny amber table lamp'],
    ['speakeasy_pour', 'Speakeasy Candlelight Glass', 'intimate dark lounge corner', 'moody low-key glow'],
    ['midnight_diner', 'Late-Night Neon Diner', 'chrome-trimmed vintage diner', 'cyan-amber neon spill'],
    ['afterparty_hall', 'Afterparty Corridor Flash', 'dark boutique hotel hallway', 'energetic direct flash'],
    ['taxi_window', 'City Cab Window Night', 'leather backseat interior', 'blurred neon street bokeh'],
    ['art_opening', 'Gallery Opening Champagne', 'white cube exhibition hall', 'clean track spotlight'],
    ['club_rim', 'After-Dark Color Gel Rim', 'minimalist dark studio lounge', 'subtle violet-amber rim'],
    ['leather_street', 'Moto Leather Night Street', 'rain-slicked brick alley', 'sodium streetlight sheen'],
    ['penthouse_sofa', 'Penthouse Leather Lounge', 'high-rise dusk apartment', 'soft skyline glow'],
    ['balcony_neon', 'Neon City Balcony Pause', 'high-floor iron railing', 'evening city glow'],
    ['studio_suit', 'Power Suit Cyclorama', 'matte grey paper backdrop', 'sculpted beauty dish'],
    ['cashmere_desk', 'Creative Desk Quiet Focus', 'sunlit minimalist workspace', 'warm north window light'],
    ['monochrome_boss', 'Monochrome Executive Study', 'clean brutalist stairwell', 'silver-gelatin contrast'],
    ['bistro_night', 'Parisian Bistro Evening', 'tiny sidewalk brass table', 'warm awning spill'],
    ['vinyl_lounge', 'Vinyl Listening Evening', 'wood-shelved hi-fi lounge', 'warm tube-amp glow'],
    ['red_carpet', 'Evening Flash Step-In', 'velvet rope grand entrance', 'bright editorial strobes']
  ].forEach(([slug, title, setting, light]) => {
    addPosePack('office_nightlife', `pson_${slug}_2x2`, `🥂 ${title} (2×2)`, PS_ARC_TEMPLATES['2x2'](setting, light));
  });

  [
    ['airport_window', 'Airport Gate Sunrise Wait', 'glass airport terminal lounge', 'soft golden dawn'],
    ['train_sleeper', 'Scenic Train Window Gaze', 'classic timber train cabin', 'dappled afternoon sun'],
    ['bookshop_aisle', 'Quiet Bookshop Aisle Reach', 'tall cedar bookshop shelves', 'warm skylight glow'],
    ['museum_arch', 'Museum Atrium Solitude', 'pale limestone gallery hall', 'pure diffused daylight'],
    ['cafe_journal', 'Café Notebook Morning', 'marble bistro window table', 'soft morning sun'],
    ['conservatory', 'Glasshouse Botanical Walk', 'arched fern conservatory', 'emerald filtered light'],
    ['flower_market', 'Morning Flower Market Stroll', 'sunlit open floral stall', 'bright fresh morning'],
    ['bakery_corner', 'Artisan Bakery Espresso', 'warm timber pastry window', 'honey dawn glow'],
    ['coastal_drive', 'Convertible Coastal Drive', 'open seaside cliff highway', 'bright golden wind'],
    ['mountain_cabin', 'Timber Mountain Cabin Tea', 'cedar window overlooking pines', 'cool misty morning'],
    ['pilates_morning', 'Pilates Loft Dawn Stretch', 'bright oak wellness studio', 'clean sunrise rays'],
    ['yoga_terrace', 'Open Terrace Yoga Balance', 'stone garden veranda', 'soft pastel morning'],
    ['spa_robe_calm', 'Silk Robe Vanity Reset', 'calm neutral dressing suite', 'warm bulb vanity fill'],
    ['ceramic_studio', 'Pottery Atelier Daylight', 'sunlit clay workshop table', 'soft dusty window light'],
    ['painter_loft', 'Painter Skylight Studio', 'linen drop-cloth art room', 'pure north skylight'],
    ['library_quiet', 'Reading Room Quiet Study', 'green-lamp oak library', 'warm amber task glow'],
    ['record_shop', 'Vintage Record Shop Browse', 'crate-lined indie music store', 'warm afternoon haze'],
    ['balcony_plants', 'Urban Jungle Balcony Coffee', 'potted terracotta terrace', 'soft dappled sun'],
    ['autumn_park', 'Autumn Leaf Park Walk', 'tree-lined golden park lane', 'warm low afternoon'],
    ['winter_knit', 'Winter Morning Knit & Mug', 'frosty sunlit bay window', 'pale crisp daylight']
  ].forEach(([slug, title, setting, light]) => {
    addPosePack('wellness_travel', `pswt_${slug}_2x2`, `✈️ ${title} (2×2)`, PS_ARC_TEMPLATES['2x2'](setting, light));
  });

  [
    ['bridal_veil_1x3', '1×3 Bridal: Robe → Veil → Glow', 'triptych', 'ornate bridal suite', 'soft golden morning'],
    ['saree_motion_1x3', '1×3 Saree: Still → Twirl → Gaze', 'triptych', 'heritage courtyard arch', 'warm amber daylight'],
    ['office_night_1x3', '1×3 Office → Collar → Midnight', 'triptych', 'skyline glass lounge', 'indigo twilight'],
    ['rain_trench_1x3', '1×3 Rain: Walk → Pause → Smile', 'triptych', 'wet city avenue', 'cool overcast reflections'],
    ['travel_dawn_1x3', '1×3 Travel: Gate → Window → Arrive', 'triptych', 'airy glass terminal', 'pastel sunrise glow'],
    ['bookshop_1x3', '1×3 Bookshop: Browse → Read → Look', 'triptych', 'warm cedar shelves', 'soft skylight fill'],
    ['jazz_night_1x3', '1×3 Jazz: Enter → Sip → Sway', 'triptych', 'dim timber listening bar', 'amber table lamp'],
    ['pilates_1x3', '1×3 Wellness: Prep → Stretch → Calm', 'triptych', 'sunlit oak loft', 'clean morning fill'],
    ['gallery_1x3', '1×3 Gallery: Wide → Profile → Close', 'triptych', 'white limestone museum', 'diffused track light'],
    ['bakery_1x3', '1×3 Morning: Coffee → Laugh → Pause', 'triptych', 'sunlit bistro window', 'honey dawn rays'],
    ['flash_party_1x3', '1×3 Night Flash: Turn → Smirk → Wink', 'triptych', 'boutique hotel corridor', 'direct on-camera flash'],
    ['monsoon_balc_1x3', '1×3 Monsoon: Mist → Breeze → Smile', 'triptych', 'rain-wet balcony rail', 'silver overcast sky'],
    ['bridal_full_2x3', '6-Panel Bridal Editorial Roll (2×3)', '2x3', 'heritage dressing suite', 'warm golden light'],
    ['festive_diya_2x3', '6-Panel Festive Diya Contact (2×3)', '2x3', 'lamp-lit courtyard', 'flickering amber firelight'],
    ['executive_day_2x3', '6-Panel Power Office Roll (2×3)', '2x3', 'skyline glass office', 'clean architectural light'],
    ['nightlife_flash_2x3', '6-Panel Midnight Flash Roll (2×3)', '2x3', 'dark boutique lounge', 'punchy direct flash'],
    ['paris_weekend_2x3', '6-Panel Café & Street Roll (2×3)', '2x3', 'limestone city corner', 'dappled afternoon sun'],
    ['wellness_reset_2x3', '6-Panel Spa & Morning Roll (2×3)', '2x3', 'calm sunlit loft', 'soft diffused daylight'],
    ['bookshop_rain_2x3', '6-Panel Rainy Bookshop Roll (2×3)', '2x3', 'timber library aisles', 'warm amber skylight'],
    ['saree_editorial_2x3', '6-Panel Modern Saree Proof (2×3)', '2x3', 'minimalist marble atrium', 'sculpted sidelight'],
    ['velvet_jazz_2x3', '6-Panel Velvet Jazz Contact (2×3)', '2x3', 'dim wood listening bar', 'tiny amber lamp'],
    ['coastal_drive_2x3', '6-Panel Golden Roadtrip Roll (2×3)', '2x3', 'seaside cliff highway', 'low honey sunset']
  ].forEach(([slug, title, layout, setting, light]) => {
    addPosePack('extra_triptychs_six', `psx_${slug}`, `${layout === '2x3' ? '🎞️' : '🎬'} ${title}`, PS_ARC_TEMPLATES[layout](setting, light));
  });

  // --- MEGA EXPANSION: PHOTOSHOOT (+300 packs across 6 curated categories) ---
  const PS_CUT_SUBJECTS = [
    ['french_bob', 'French Bob'], ['italian_bob', 'Italian Bob'], ['bixie', 'Tapered Bixie'],
    ['wolf_cut', 'Wolf Shag Cut'], ['butterfly', 'Butterfly Layers'], ['hime_cut', 'Sharp Hime Cut'],
    ['curtain_bangs', 'Curtain Bangs'], ['birkin_bangs', 'Birkin Fringe'], ['micro_bangs', 'Micro Bangs'],
    ['pixie_crop', 'Textured Pixie'], ['shaggy_mullet', 'Soft Mullet'], ['glass_hair', 'Glass Straight Hair'],
    ['blowout_90s', '90s Blowout Bounce'], ['high_pony', 'Sleek High Pony'], ['low_chignon', 'Low Sleek Chignon'],
    ['messy_topknot', 'Messy Topknot'], ['boxer_braids', 'Dutch Boxer Braids'], ['hollywood_waves', 'Hollywood Waves'],
    ['natural_curls', 'Hydrated Curls'], ['wet_slick', 'Wet-Look Slick'], ['side_flip', 'Deep Side-Swept Flip'],
    ['ucut_layers', 'U-Cut Layers'], ['vcut_cascade', 'V-Cut Cascade'], ['claw_release', 'Claw-Clip Release']
  ];
  PS_CUT_SUBJECTS.forEach(([slug, name]) => {
    addPosePack('haircut_editorial_2x2', `psce_${slug}_day_2x2`, `💇‍♀️ ${name} · Daylight Editorial (2×2)`, makePose4(
      `Clean frontal portrait showcasing ${name} silhouette and natural parting in soft window daylight`,
      `Crisp 90° side-profile framing jawline, neck, and ${name} edge line`,
      `Kinetic mid-turn catching airy movement and delicate flyaways of ${name}`,
      `Tight beauty macro highlighting strand texture, realistic pores, and ${name} finish`
    ));
    addPosePack('haircut_editorial_2x2', `psce_${slug}_mood_2x2`, `💇‍♀️ ${name} · Golden & Flash Mood (2×2)`, makePose4(
      `Warm backlit 3/4 stance wrapping golden rim light around ${name}`,
      `Direct-flash candid pause turning slightly over shoulder showing ${name} bounce`,
      `Seated relaxed cheek-on-hand angle framing ${name} softly beside cheekbones`,
      `Direct confident closing portrait anchoring ${name} shape under crisp fill`
    ));
  });

  const PS_GARMENT_SUBJECTS = [
    ['silk_slip', 'Champagne Silk Slip'], ['black_tux', 'Tailored Black Tuxedo'], ['wool_trench', 'Oversized Wool Trench'],
    ['moto_leather', 'Distressed Moto Leather'], ['white_poplin', 'Crisp White Poplin'], ['cashmere_knit', 'Oatmeal Cashmere Knit'],
    ['satin_column', 'Sculpted Satin Gown'], ['corset_suit', 'Corset + Trousers'], ['denim_duo', 'Raw Denim-on-Denim'],
    ['lbd_classic', 'Little Black Dress'], ['velvet_eve', 'Burgundy Velvet Evening'], ['sheer_organza', 'Sheer Organza Layers'],
    ['chunky_knit', 'Oversized Ribbed Sweater'], ['pinstripe_set', 'Pinstripe Power Suit'], ['linen_coord', 'Mediterranean Linen Co-Ord'],
    ['halter_drape', 'Halter-Neck Drape'], ['backless_silk', 'Open-Back Silk Dress'], ['pleated_midi', 'Pleated Satin Midi'],
    ['knit_bodycon', 'Sculpted Knit Dress'], ['ribbed_tank', 'Ribbed Tank + Vintage Jeans'], ['metallic_foil', 'Liquid Metallic Dress'],
    ['off_shoulder', 'Off-Shoulder Ribbed Knit'], ['modern_saree', 'Modern Minimalist Saree'], ['fusion_kurta', 'Tailored Indo-Western']
  ];
  PS_GARMENT_SUBJECTS.forEach(([slug, name]) => {
    addPosePack('fashion_wardrobe_2x2', `psfw_${slug}_lb_2x2`, `👗 ${name} · Lookbook Study (2×2)`, makePose4(
      `Full-length balanced stance introducing complete ${name} proportions and drape`,
      `Three-quarter waist-up turn emphasizing fabric texture, seams, and neckline of ${name}`,
      `Seated/leaning editorial pose letting ${name} crease naturally under directional light`,
      `Close detail crop uniting collar, jewelry, skin texture, and ${name} palette`
    ));
    addPosePack('fashion_wardrobe_2x2', `psfw_${slug}_mv_2x2`, `👗 ${name} · Motion & Candid (2×2)`, makePose4(
      `Mid-stride walking frame capturing kinetic fabric flow of ${name}`,
      `Playful over-shoulder pivot sweeping silhouette of ${name} cleanly`,
      `Unposed candid pause adjusting collar, cuff, or strap of ${name}`,
      `Warm closing portrait framed chest-up celebrating styling harmony`
    ));
  });

  [
    ['monsoon_glass', 'Monsoon Glass & Mist', 'rain-streaked tall window', 'cool silver overcast'],
    ['monsoon_street', 'Monsoon Slick Pavement', 'wet neon evening lane', 'rain-bounced street reflections'],
    ['summer_noon', 'Hard Summer Sun & Shadow', 'bright white plaster wall', 'crisp graphic midday sunlight'],
    ['summer_breeze', 'Sun-Bleached Sea Breeze', 'airy coastal terrace', 'bright sea-bounce warmth'],
    ['autumn_gold', 'Autumn Amber Leaves', 'leaf-strewn tree boulevard', 'honey low afternoon sun'],
    ['autumn_knit', 'Crisp Autumn Café Window', 'warm brick bistro pane', 'muted golden daylight'],
    ['winter_fog', 'Winter Fog Morning', 'misty city promenade', 'pale diffused skylight'],
    ['winter_hearth', 'Winter Candlelit Cozy', 'textured dark living room', 'warm fireplace amber'],
    ['spring_bloom', 'Spring Blossom Courtyard', 'flowering stone garden', 'fresh soft morning light'],
    ['spring_meadow', 'Pastel Spring Meadow', 'open breezy grass field', 'gentle dappled daylight'],
    ['dawn_mist', 'Blue-Hour Dawn Stillness', 'quiet empty rooftop', 'cool pastel early morning'],
    ['high_golden', 'Liquid Golden Backlight', 'open arched balcony', 'blazing honey sunset rim'],
    ['twilight_indigo', 'Deep Indigo Twilight', 'glass skyline ledge', 'cool blue-hour dusk'],
    ['midnight_amber', 'Midnight Sodium Street', 'quiet late-night corner', 'warm amber lamp pools'],
    ['candle_warmth', 'Flickering Candlelight Glow', 'velvet dining booth', 'soft low candlelight'],
    ['festive_spark', 'Festive Warm Bokeh Night', 'string-lit courtyard', 'twinkling golden garlands'],
    ['newyear_flash', 'Midnight Champagne Flash', 'dark boutique corridor', 'crisp celebration flash'],
    ['cherry_blossom', 'Soft Blossom Breeze', 'petal-drifted lane', 'airy diffused spring sun'],
    ['desert_amber', 'Desert Ochre Sunset', 'warm sandstone terrace', 'burnt-orange rim light'],
    ['snow_light', 'Clean Snow Reflection', 'quiet frosty overlook', 'crisp cool white fill'],
    ['storm_sky', 'Before-the-Storm Drama', 'open windy terrace', 'brooding silver clouds'],
    ['sunrise_linen', 'First-Light Bedroom Linen', 'sheer sunlit curtains', 'soft peach sunrise'],
    ['sunset_shadow', 'Long Venetian Blind Shadows', 'minimalist loft wall', 'slatted golden sunbeams'],
    ['humid_night', 'Humid Tropical Evening', 'palm-lined veranda', 'warm lantern haze'],
    ['dappled_canopy', 'Dappled Leaf Shade', 'quiet shaded courtyard', 'organic patterned sunlight'],
    ['misty_river', 'Misty Waterfront Dawn', 'calm stone embankment', 'soft silver morning glow'],
    ['pastel_dusk', 'Pastel Cotton-Candy Dusk', 'high terrace deck', 'soft pink-violet sky'],
    ['overcast_silk', 'Soft Giant Overcast Diffuser', 'clean outdoor stone plaza', 'shadowless flattering fill'],
    ['late_afternoon', '4PM Slanted Sun Study', 'warm lime-plaster corner', 'long diagonal honey beam'],
    ['night_rain_car', 'Rainy Night Car Window', 'dark leather coupe seat', 'blurred neon droplets'],
    ['pool_caustics', 'Water Caustic Shimmer', 'bright white pool wall', 'rippling turquoise light'],
    ['golden_stair', 'Sunlit Staircase Shaft', 'limestone spiral steps', 'dramatic diagonal beam'],
    ['pink_hour', 'Rose-Gold Sunset Glow', 'pale stone balcony', 'warm blush sunlight'],
    ['foggy_pier', 'Foggy Timber Pier Calm', 'weathered coastal deck', 'muted cool pearl light'],
    ['amber_lounge', 'Warm Tungsten Afternoon', 'vintage oak lounge', 'soft amber bulb fill'],
    ['after_rain', 'Fresh Post-Rain Shine', 'clean glossy cobblestone', 'crisp reflective dusk']
  ].forEach(([slug, title, setting, light]) => {
    addPosePack('seasons_holidays_2x2', `pssh_${slug}_2x2`, `🌤️ ${title} (2×2)`, PS_ARC_TEMPLATES['2x2'](setting, light));
  });

  const PS_CAMERA_STOCKS = [
    ['portra400', 'Kodak Portra 400 Warmth', 'creamy golden highlights & authentic skin grain'],
    ['portra800', 'Kodak Portra 800 Dusk', 'rich warm low-light shadows & soft film halation'],
    ['cinestill800', 'Cinestill 800T Night', 'cool tungsten shadows with delicate red halation'],
    ['hp5', 'Ilford HP5 Monochrome', 'expressive classic silver-gelatin grain & contrast'],
    ['trix400', 'Kodak Tri-X 400 Punch', 'bold gritty high-contrast black-and-white editorial'],
    ['gold200', 'Kodak Gold 200 Nostalgia', 'sunny nostalgic golden-yellow consumer film charm'],
    ['polaroid', 'Instant Polaroid Soft', 'dreamy muted pastel edges & intimate spontaneity'],
    ['disposable', '35mm Disposable Flash', 'punchy unapologetic direct flash & indie shadows'],
    ['medium120', '120mm Medium Format', 'razor-sharp creamy depth & refined editorial poise'],
    ['leica_mono', 'Leica Monochrom Crisp', 'silky tonal range with velvety blacks & pores'],
    ['lens_85', '85mm f/1.4 Compression', 'velvety melted bokeh isolating eyes and strands'],
    ['lens_35', '35mm Documentary Prime', 'intimate environmental depth & natural candid energy'],
    ['lens_24', '24mm Wide Power Angle', 'dynamic elongated framing & architectural drama'],
    ['lens_100m', '100mm Beauty Macro', 'ultra-sharp iris catchlights, lashes & micro-pores'],
    ['lens_50', '50mm Classic Natural', 'honest true-to-eye perspective & effortless ease'],
    ['soft_focus', 'Pro-Mist Soft Diffusion', 'delicate glowing highlight bloom & cinema softness'],
    ['hard_strobe', 'Fashion Hard Strobe', 'crisp sculpted studio shadows & punchy contrast'],
    ['ring_beauty', 'Beauty Dish Clean Key', 'refined even skin glow with crisp circular catchlight'],
    ['slow_shutter', 'Slow-Shutter Kinetic', 'intentional motion trails paired with sharp eye anchor'],
    ['dutch_tilt', 'Editorial Dutch Angle', 'playful tilted energy breaking static symmetry'],
    ['cross_proc', 'Cross-Processed Indie', 'quirky teal-amber shifted film tones & raw edge'],
    ['super8', 'Super-8 Nostalgic Still', 'warm textured home-movie grain & candid charm'],
    ['overhead_flat', 'Top-Down Editorial View', 'creative high-angle geometry framing hair & hands'],
    ['low_hero', 'Low-Angle Hero Lens', 'commanding upward perspective & strong posture']
  ];
  PS_CAMERA_STOCKS.forEach(([slug, name, look]) => {
    addPosePack('camera_film_styles_2x2', `pscf_${slug}_a_2x2`, `📷 ${name} · Studio (2×2)`, makePose4(
      `Balanced establishing portrait styled with ${look}`,
      `Crisp 3/4 side-angle accentuating hair contour and ${look}`,
      `Intimate relaxed pose framed softly with ${look}`,
      `Direct eye-contact close-up showcasing texture under ${look}`
    ));
    addPosePack('camera_film_styles_2x2', `pscf_${slug}_b_2x2`, `📷 ${name} · Candid (2×2)`, makePose4(
      `Spontaneous mid-turn arrival captured with ${look}`,
      `Natural unposed laugh glancing sideways in ${look}`,
      `Hand-near-collarbone quiet beat styled in ${look}`,
      `Effortless closing half-smile retaining ${look}`
    ));
  });

  [
    ['kitchen_coffee', 'Morning Coffee Sway', 'sunlit home kitchen', 'warm dawn beams'],
    ['balcony_dusk', 'Balcony Skyline Dusk', 'high-rise glass balcony', 'golden-blue twilight'],
    ['couch_vinyl', 'Couch & Vinyl Records', 'cozy timber living room', 'warm amber lamp'],
    ['rain_awning', 'Rain-Shelter Awning', 'wooden street café edge', 'silver evening rain'],
    ['stair_glam', 'Grand Staircase Glam', 'sculpted marble stairs', 'warm chandelier glow'],
    ['window_hug', 'Tall Window Embrace', 'linen-draped loft window', 'soft diffused daylight'],
    ['car_hood', 'Car Hood Sunset Lean', 'open coastal highway stop', 'low honey sunlight'],
    ['bike_pillion', 'Motorcycle Dusk Ride', 'winding evening overlook', 'warm amber sky'],
    ['bistro_wine', 'Bistro Wine Toast', 'candlelit corner table', 'intimate flame glow'],
    ['gallery_walk', 'Museum Quiet Walk', 'white limestone gallery', 'even north daylight'],
    ['bookshop_lean', 'Bookshop Aisle Whisper', 'tall cedar shelves', 'warm skylight glow'],
    ['rooftop_neon', 'Rooftop City Neon', 'open skyline bar deck', 'indigo & amber bokeh'],
    ['elev_flash', 'Elevator Night Flash', 'brass mirrored elevator', 'crisp direct flash'],
    ['beach_tide', 'Barefoot Tide Walk', 'wet evening shoreline', 'pastel coastal glow'],
    ['pool_rim', 'Poolside Twilight Hold', 'glowing resort pool lip', 'deep indigo twilight'],
    ['garden_arch', 'Garden Archway Smile', 'ivy-covered stone arch', 'dappled afternoon sun'],
    ['hallway_pull', 'Apartment Hallway Pull', 'warm timber entry', 'soft evening lamp'],
    ['bakery_dawn', 'Bakery Window Morning', 'sunlit pastry storefront', 'crisp golden dawn'],
    ['train_seat', 'Train Cabin Lean', 'vintage wood window seat', 'dappled moving sun'],
    ['pier_lantern', 'Harbor Pier Lanterns', 'weathered timber jetty', 'warm reflected dusk'],
    ['studio_bw', 'Monochrome Studio Duo', 'matte dark seamless', 'silver-gelatin contrast'],
    ['studio_flash', 'Studio Direct-Flash Duo', 'pure white cyclorama', 'punchy strobe pop'],
    ['festive_diya', 'Festive Diya Evening', 'lamp-lit courtyard', 'flickering amber fire'],
    ['airport_hug', 'Airport Gate Reunion', 'airy glass terminal', 'soft morning glare'],
    ['park_autumn', 'Autumn Park Stroll', 'leaf-lined golden lane', 'low honey afternoon'],
    ['terrace_chai', 'Terrace Chai Pause', 'stone veranda rail', 'warm sunrise glow'],
    ['jazz_corner', 'Jazz Lounge Slow Sway', 'dim timber booth', 'tiny brass lamp'],
    ['market_walk', 'Old-Town Night Walk', 'glowing cobbled alley', 'warm awning spill'],
    ['greenhouse_tea', 'Glasshouse Fern Date', 'arched plant conservatory', 'emerald soft light'],
    ['sofa_laugh', 'Sofa Candid Laugh', 'textured cream sofa', 'airy window light'],
    ['dressing_zip', 'Dress Zip Prep Moment', 'warm bulb vanity room', 'golden amber fill'],
    ['mirror_check', 'Mirror Side-by-Side', 'full-length wood mirror', 'warm evening fill'],
    ['porch_rain', 'Monsoon Porch Watch', 'covered stone veranda', 'cool silver mist'],
    ['mountain_mist', 'Misty Hill Overlook', 'fog-draped ridge ledge', 'soft cool dawn'],
    ['desert_gold', 'Desert Sunset Walk', 'warm ochre sand edge', 'liquid amber rim'],
    ['city_crosswalk', 'Midnight Crosswalk Pull', 'wet downtown street', 'neon street sheen'],
    ['dinner_hands', 'Candlelit Table Hands', 'linen bistro corner', 'warm low flame'],
    ['blanket_chill', 'Cozy Blanket Evening', 'soft woven living rug', 'dim warm lamp'],
    ['library_study', 'Library Whisper Pause', 'oak reading table', 'green desk lamp'],
    ['ferry_breeze', 'Ferry Deck Wind Hold', 'open sea railing', 'bright golden sun'],
    ['patio_lights', 'Patio String Lights', 'outdoor terrace cushions', 'warm bulb bokeh'],
    ['after_show', 'Backstage After-Show', 'warm curtain hallway', 'direct flash grain'],
    ['flower_stall', 'Flower Market Smiles', 'bright floral corner', 'fresh morning light'],
    ['winter_scarf', 'Winter Scarf Walk', 'frosty sunlit avenue', 'pale crisp sun'],
    ['summer_gelato', 'Gelato Old-Town Laugh', 'warm pastel street', 'late golden sun'],
    ['cabin_hearth', 'Cabin Fireside Close', 'cedar lodge interior', 'warm ember glow'],
    ['loft_sunset', 'Loft Window Golden', 'exposed brick studio', 'slanted honey sun'],
    ['night_fries', 'Midnight Curb Laugh', 'sodium-lit stone lane', 'filmic night grain']
  ].forEach(([slug, title, setting, light]) => {
    addPosePack('more_duo_stories_2x2', `psmd_${slug}_2x2`, `👥 2-Person: ${title} (2×2)`, [
      `PANEL 1 (Top-Left): Candid establishing two-shot in ${setting} under ${light}.`,
      `PANEL 2 (Top-Right): Stepping close with his arm resting gently at her waist in warm natural ease.`,
      `PANEL 3 (Bottom-Left): Close profile whisper or shared laugh framed softly against ${light}.`,
      `PANEL 4 (Bottom-Right): Tender closing two-shot holding effortless authentic chemistry.`
    ], { twoPerson: true });
  });

  [
    ['french_bob', 'French Bob Chic', 'bright studio'], ['italian_bob', 'Italian Plush Bob', 'warm loft'],
    ['wolf_shag', 'Wolf Shag Edge', 'brick alley'], ['butterfly_b', 'Butterfly Bounce', 'sunlit terrace'],
    ['hime_sleek', 'Hime Straight Edge', 'minimal cyc'], ['pixie_bold', 'Pixie Power Crop', 'stone stair'],
    ['curtain_soft', 'Curtain Bangs Soft', 'café window'], ['glass_mirror', 'Glass Hair Sheen', 'marble hall'],
    ['wet_editorial', 'Wet-Look Slick', 'slate studio'], ['curl_halo', 'Curl Halo Sun', 'garden arch'],
    ['high_pony', 'Snatched High Pony', 'concrete deck'], ['silk_slip', 'Champagne Silk Slip', 'amber suite'],
    ['black_tux', 'Tailored Tuxedo', 'marble lobby'], ['wool_trench', 'Trench Rain Walk', 'wet street'],
    ['moto_night', 'Leather Night Walk', 'neon alley'], ['saree_gold', 'Golden Saree Glow', 'haveli arch'],
    ['bridal_calm', 'Bridal Suite Calm', 'white silk room'], ['diya_amber', 'Festive Diya Light', 'stone courtyard'],
    ['portra_loft', 'Portra 400 Loft', 'sunny window'], ['cinestill_c', 'Cinestill Night', 'neon crosswalk'],
    ['hp5_mono', 'HP5 B&W Classic', 'plaster wall'], ['flash_elev', 'Elevator Flash', 'brass elevator'],
    ['dawn_balcony', 'Dawn Balcony Tea', 'city rail'], ['autumn_lane', 'Autumn Gold Walk', 'leafy park'],
    ['winter_knit', 'Winter Window Knit', 'frosty pane'], ['spring_petals', 'Spring Blossom', 'garden path'],
    ['airport_sun', 'Airport Sunrise', 'glass gate'], ['train_gaze', 'Train Window Gaze', 'wood cabin'],
    ['bookshop_c', 'Quiet Bookshop', 'cedar shelves'], ['gallery_m', 'Museum Solitude', 'pale atrium'],
    ['pilates_d', 'Pilates Calm', 'oak loft'], ['spa_reset', 'Silk Robe Reset', 'warm vanity'],
    ['duo_kitchen', '2-Person Kitchen', 'sunny kitchen'], ['duo_rooftop', '2-Person Rooftop', 'twilight deck'],
    ['duo_rain', '2-Person Rain Walk', 'clear umbrella'], ['duo_jazz', '2-Person Jazz Bar', 'amber booth']
  ].forEach(([slug, title, setting], idx) => {
    const isDuo = slug.startsWith('duo_');
    addPosePack('more_trips_and_six', `psm3_${slug}_1x3`, `🎬 1×3 ${title}`, PS_ARC_TEMPLATES.triptych(setting, idx % 2 ? 'soft natural light' : 'warm editorial glow'), isDuo ? { twoPerson: true } : {});
    addPosePack('more_trips_and_six', `psm6_${slug}_2x3`, `🎞️ 6-Panel ${title} (2×3)`, PS_ARC_TEMPLATES['2x3'](setting, idx % 2 ? 'soft natural light' : 'warm editorial glow'), isDuo ? { twoPerson: true } : {});
  });

  // --- ALL-CATEGORY BOOST: +10 unique packs added to EVERY SINGLE Photoshoot category (38 cats × 10 = +380 packs) ---
  (() => {
    const BOOST_CATS = [
      ['editorial_studio', '🖤', '2x2', 'sculpted studio light', ['white seamless cyclorama', 'charcoal matte backdrop', 'concrete gallery wall', 'arched plaster alcove', 'velvet studio drape', 'travertine plinth set', 'mirror-free matte loft', 'silver-gelatin cyc', 'minimalist skylight bay', 'warm taupe paper roll']],
      ['heritage_festive', '🥻', '2x2', 'warm golden dusk', ['sandstone jharokha ledge', 'carved teak veranda', 'marigold-draped steps', 'marble palace colonnade', 'lamp-lit stone courtyard', 'heritage arched doorway', 'painted blue haveli wall', 'antique brass mirror corner', 'scalloped Mughal pavilion', 'festive lantern terrace']],
      ['travel_street', '✈️', '2x2', 'crisp natural daylight', ['old-town cobbled lane', 'sunny tramway corner', 'airport glass lounge', 'vintage train carriage', 'seaside promenade rail', 'night market awning', 'rooftop city overlook', 'botanical glasshouse walk', 'limestone café terrace', 'museum marble atrium']],
      ['fitness_reset', '🧘', '2x2', 'clean sunrise rays', ['oak reformer pilates loft', 'sunlit balcony yoga mat', 'steam-soft spa bench', 'marble morning vanity', 'terrace stretch deck', 'minimalist wellness room', 'cedar sauna doorway', 'bright garden mat corner', 'airy linen dressing suite', 'quiet morning bath nook']],
      ['seductive', '🔥', '2x2', 'warm intimate sidelight', ['velvet booth corner', 'dim amber loft bed', 'silk-draped suite chair', 'backlit sheer curtain', 'tall window ledge', 'espresso studio stool', 'late-night doorway frame', 'candlelit marble table', 'soft bedroom headboard', 'warm tungsten wall']],
      ['indoor_life', '🏠', '2x2', 'soft window daylight', ['cream linen sofa', 'sunlit kitchen island', 'cozy reading nook', 'bay window seat', 'terracotta balcony rail', 'warm timber desk', 'morning hallway mirror', 'potted plant corner', 'woven rug floor lounge', 'coffee table window']],
      ['two_person', '👥', '2x2', 'warm golden light', ['sunlit sofa embrace', 'balcony skyline hold', 'bistro corner table', 'kitchen morning sway', 'staircase editorial pause', 'rainy café awning', 'coastal car overlook', 'gallery quiet walk', 'elevator night flash', 'sunset terrace lean'], true],
      ['six_panel', '🎞️', '2x3', 'balanced editorial light', ['minimalist plaster studio', 'golden arched window', 'velvet evening booth', 'urban concrete roof', 'sunlit café corner', 'heritage sandstone hall', 'monochrome paper roll', 'warm bedroom linen', 'rain-wet balcony glass', 'high-rise dusk suite']],
      ['two_person_six', '💕', '2x3', 'warm cinematic glow', ['golden highway overlook', 'cozy Sunday kitchen', 'candlelit bistro booth', 'rooftop twilight deck', 'monsoon umbrella street', 'vintage living sofa', 'coastal tide walk', 'autumn park lane', 'gallery quiet hall', 'elevator flash corridor'], true],
      ['triptych', '🎬', 'triptych', 'clean directional light', ['neutral white studio', 'warm sunlit window', 'rain-misted balcony', 'limestone staircase', 'minimalist concrete deck', 'velvet lounge corner', 'heritage courtyard arch', 'soft dawn terrace', 'moody slate backdrop', 'airy botanical corner']],
      ['seasons_weather', '🌤️', '2x2', 'seasonal natural light', ['crisp spring blossom lane', 'bright summer stone wall', 'golden autumn park', 'misty winter promenade', 'silver monsoon balcony', 'humid tropical veranda', 'frosty dawn bay window', 'warm dry desert ridge', 'post-rain glossy alley', 'pastel twilight terrace']],
      ['eras_film', '🎞️', '2x2', 'authentic analog film', ['late-60s Riviera terrace', '70s teak lounge chair', '80s studio flash paper', '90s minimalist loft', 'Y2K corridor flash', 'classic film-noir alley', 'Portra sunlit apartment', 'Cinestill neon street', 'Tri-X monochrome hall', 'Polaroid kitchen corner']],
      ['wardrobe_focus', '👗', '2x2', 'crisp lookbook fill', ['clean ivory seamless', 'pale oak studio floor', 'concrete runway bay', 'marble lobby steps', 'soft linen dressing room', 'warm boutique corner', 'minimalist daylight arch', 'slate editorial backdrop', 'golden courtyard wall', 'high-ceiling atelier']],
      ['hair_showcase', '💇‍♀️', '2x2', 'rim-lit hair daylight', ['north-light portrait wall', 'warm sunset balcony', 'bright cyclorama sweep', 'soft overcast terrace', 'backlit sheer window', 'crisp beauty-dish bay', 'clean stone alcove', 'golden hour rooftop', 'moody slate key light', 'neutral linen backdrop']],
      ['locations_sets', '📍', '2x2', 'atmospheric ambient light', ['Venetian canal bridge', 'Kyoto cedar alley', 'Milan travertine arcade', 'Parisian zinc café', 'Santorini cliff stairs', 'Amalfi lemon terrace', 'SoHo cast-iron loft', 'Bandra art-deco rail', 'Jaipur pink courtyard', 'Lake Como boat dock']],
      ['six_expanded', '🎞️', '2x3', 'rich cinematic tone', ['golden terrace dusk', 'monochrome studio cyc', 'neon crosswalk night', 'vintage bookshop aisle', 'morning bakery glass', 'sunlit beach pier', 'rainy cafe window', 'marble hotel atrium', 'desert amber canyon', 'velvet jazz lounge']],
      ['duo_expanded', '💕', '2x2', 'warm intimate glow', ['harbor pier dusk', 'bakery coffee window', 'vintage coupe hood', 'mountain tea ridge', 'forest sunbeam path', 'fireside wool rug', 'terrace string lights', 'train cabin window', 'vinyl living room', 'summer gelato lane'], true],
      ['pose_sultry', '🔥', '2x2', 'sultry raking sidelight', ['dark silk studio drape', 'warm amber corner wall', 'candlelit velvet chair', 'backlit curtain gap', 'low-key slate set', 'evening balcony shadow', 'soft linen lounge', 'dim marble hallway', 'golden dusk window', 'warm tungsten lamp']],
      ['pose_hair_play', '💇‍♀️', '2x2', 'airy backlit rim', ['breezy rooftop ledge', 'sunlit studio fan bay', 'bright window curtain', 'open terrace arch', 'neutral paper cyc', 'golden avenue curb', 'soft overcast porch', 'marble vanity ledge', 'warm loft doorway', 'pale plaster niche']],
      ['pose_expressions', '🎭', '2x2', 'flattering portrait fill', ['clean grey portrait roll', 'warm window sill', 'soft overcast park', 'amber café pane', 'muted taupe studio', 'evening lamp glow', 'airy morning loft', 'minimalist stone wall', 'golden sunset rail', 'crisp white backdrop']],
      ['pose_angles', '📸', '2x2', 'crisp optical sidelight', ['spiral concrete stair', 'high atrium balcony', 'narrow arched doorway', 'wide rooftop deck', 'tight macro studio', 'diagonal sunbeam loft', 'low marble plinth', 'tall glass colonnade', 'angled window frame', 'clean symmetrical hall']],
      ['pose_postures', '🪑', '2x2', 'natural directional fill', ['wooden studio stool', 'textured linen couch', 'warm stone steps', 'carved window ledge', 'minimalist floor rug', 'vintage leather chair', 'terrace parapet wall', 'open doorway frame', 'marble bistro seat', 'tall bar stool corner']],
      ['pose_duo_types', '💕', '2x2', 'warm natural chemistry', ['sunlit doorway hold', 'cafe table lean', 'rooftop waist embrace', 'window whisper pause', 'staircase stride handhold', 'couch laugh together', 'balcony forehead touch', 'evening street turn', 'kitchen coffee pause', 'studio close two-shot'], true],
      ['pose_triptychs', '🎬', 'triptych', 'clean editorial fill', ['neutral loft studio', 'golden sunset edge', 'rainy tall window', 'minimalist white wall', 'marble gallery hall', 'warm brick alley', 'velvet suite corner', 'airy rooftop deck', 'amber café table', 'slate portrait cyc']],
      ['pose_sheets', '🎞️', '2x3', 'consistent soft fill', ['clean studio paper', 'sunlit bay window', 'warm loft plaster', 'breezy balcony rail', 'velvet evening lounge', 'monochrome dark cyc', 'heritage stone arch', 'minimalist gallery bay', 'golden courtyard wall', 'cool overcast terrace']],
      ['hair_light_matrix', '💇‍♀️', '2x2', 'precision hair lighting', ['rim-lit studio edge', 'golden window shaft', 'crisp direct flash', 'soft north skylight', 'moody low-key spot', 'cool blue-hour dusk', 'warm tungsten bounce', 'high-contrast B&W', 'diffused overcast fill', 'split chiaroscuro key']],
      ['style_decades', '👗', '2x2', 'era-matched film tone', ['1950s sculpted diner', '1960s mod studio', '1970s warm wood loft', '1980s sharp strobe bay', '1990s clean slip wall', '2000s flash corridor', 'vintage cinema hallway', 'retro terrace awning', 'classic monochrome set', 'modern quiet luxury']],
      ['avant_garde', '🎨', '2x2', 'fine-art experimental light', ['prism glass beam wall', 'projected shadow blind', 'cyan-amber gel bay', 'hazy spotlight stage', 'minimalist mirrorless cube', 'stark geometric pillar', 'double-exposure fade feel', 'textured limewash cave', 'soft mist cyclorama', 'high-key alabaster room']],
      ['festive_bridal', '💍', '2x2', 'warm ceremonial glow', ['floral mandap archway', 'royal jharokha ledge', 'chandelier foyer steps', 'silk drape suite', 'marigold terrace wall', 'brass lamp courtyard', 'embroidered screen nook', 'pastel garden pavilion', 'heritage marble balcony', 'festive fairy-light rail']],
      ['office_nightlife', '🥂', '2x2', 'architectural dusk light', ['glass boardroom corner', 'city crosswalk night', 'rooftop neon bar', 'executive stone lobby', 'speakeasy booth glow', 'afterparty brick lane', 'brass elevator frame', 'leather lounge dusk', 'late-night diner neon', 'penthouse window sky']],
      ['wellness_travel', '✈️', '2x2', 'calm daylight glow', ['sunlit ceramic studio', 'quiet tea house bench', 'airport sunrise gate', 'scenic coastal lookout', 'flower market lane', 'wooden library aisle', 'conservatory fern path', 'balcony coffee table', 'mountain lodge window', 'garden stone walkway']],
      ['extra_triptychs_six', '🎞️', 'triptych', 'refined natural tone', ['plaster window light', 'velvet lounge dusk', 'marble gallery step', 'rain-slicked avenue', 'sunlit coastal wall', 'warm café bistro', 'monochrome dark wall', 'golden rooftop ledge', 'botanical glasshouse', 'heritage stone arch']],
      ['haircut_editorial_2x2', '💇‍♀️', '2x2', 'crisp hair-contour light', ['clean white studio', 'warm golden balcony', 'soft north window', 'slate rim-lit bay', 'taupe seamless roll', 'urban terrace breeze', 'minimalist loft wall', 'monochrome film set', 'direct-flash hallway', 'amber café corner']],
      ['fashion_wardrobe_2x2', '👗', '2x2', 'clean lookbook light', ['ivory studio cyc', 'concrete gallery hall', 'grand marble stairs', 'warm plaster doorway', 'urban limestone wall', 'velvet hotel suite', 'minimalist glass deck', 'sunlit terrace step', 'cool overcast plaza', 'classic brick loft']],
      ['seasons_holidays_2x2', '🌤️', '2x2', 'rich seasonal light', ['autumn orchard lane', 'winter frost window', 'spring blossom wall', 'summer noon courtyard', 'monsoon mist terrace', 'golden harvest field', 'blue-hour city rail', 'candlelit winter room', 'warm festive balcony', 'dawn foggy waterfront']],
      ['camera_film_styles_2x2', '📷', '2x2', 'signature film stock', ['Portra daylight room', 'Cinestill neon corner', 'HP5 B&W loft', 'Tri-X shadow stair', 'Gold 200 sunny wall', 'Polaroid home couch', 'Pro-Mist sunset rail', '120mm studio plinth', '35mm street café', '100mm macro seamless']],
      ['more_duo_stories_2x2', '👥', '2x2', 'candid warm glow', ['sunny terrace brunch', 'evening bridge walk', 'cozy window sofa', 'rainy alley umbrella', 'vintage car park', 'rooftop city lights', 'beach sunset tide', 'kitchen morning brew', 'staircase flash turn', 'museum quiet arch'], true],
      ['more_trips_and_six', '🎞️', '2x3', 'balanced story tone', ['sunlit studio loft', 'golden terrace edge', 'moody twilight deck', 'rain-wet café glass', 'minimalist marble hall', 'heritage brick courtyard', 'breezy coastal pier', 'velvet night lounge', 'autumn park path', 'clean monochrome wall']]
    ];
    BOOST_CATS.forEach(([catId, icon, layout, light, places, isDuo]) => {
      places.forEach((place, i) => {
        const pretty = place.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        const key = `psb_${catId}_${i + 1}`;
        const label = `${icon} ${pretty} (${layout === 'triptych' ? '1×3' : (layout === '2x3' ? '2×3' : '2×2')})`;
        const panels = isDuo && layout === '2x2'
          ? makePose4(
              `Candid establishing two-shot at ${place} in ${light}`,
              `Close natural interaction leaning together at ${place}`,
              `Intimate side-profile whisper or shared laugh under ${light}`,
              `Warm closing two-shot holding effortless chemistry`
            )
          : PS_ARC_TEMPLATES[layout](place, light);
        addPosePack(catId, key, label, panels, isDuo ? { twoPerson: true } : {});
      });
    });
  })();

  const PACK_PANEL_PAIR_HINTS = {
    casual_seductive: [['Leaning slightly forward', 'Sultry parted-lip'], ['Arm raised behind head', 'Chin-tilted alluring'], ['Turned 3/4 sideways', 'Coy downward smile'], ['One shoulder nudged forward', 'Playful wink']],
    bedroom_candid: [['Chin resting lightly on knuckles', 'Warm candid smile'], ['Arm raised behind head', 'Chin-tilted alluring'], ['Seated relaxed leaning forward', 'Coy downward smile'], ['Tucking front hair', 'Shy amused smile']],
    playful_wink: [['Leaning slightly forward', 'Warm candid smile'], ['neck/collarbone', 'Sultry parted-lip'], ['One shoulder nudged forward', 'Flirty raised-brow'], ['Tucking front hair', 'Playful wink']],
    glasses_flirty: [['Leaning slightly forward', 'Soft parted-lip pout'], ['Arm raised behind head', 'Chin-tilted alluring'], ['Turned 3/4 sideways', 'Coy downward smile'], ['One shoulder nudged forward', 'Playful wink']],
    over_shoulder_tease: [['Leaning slightly forward', 'Chin-tilted alluring'], ['One shoulder nudged forward', 'Sultry parted-lip'], ['Turned 3/4 sideways', 'Coy downward smile'], ['Leaning back on one palm', 'Soft lip-bite']],
    coy_shy_smile: [['Chin resting lightly on knuckles', 'Warm candid smile'], ['Tucking front hair', 'Shy amused smile'], ['Seated relaxed leaning forward', 'Coy downward smile'], ['Both hands raised softly', 'Warm candid smile']],
    morning_golden_selfie: [['Both hands raised softly', 'Dreamy half-lidded'], ['Leaning back on one palm', 'Sultry parted-lip'], ['neck/collarbone', 'Shy amused smile'], ['Leaning slightly forward', 'Chin-tilted alluring']],
    six_panel_candid: [['Turned 3/4 sideways', 'Coy downward smile'], ['One shoulder nudged forward', 'Warm candid smile'], ['Arm raised behind head', 'Dreamy half-lidded'], ['Both hands raised softly', 'Shy amused smile'], ['Seated relaxed leaning forward', 'Coy downward smile'], ['Leaning slightly forward', 'Warm candid smile']],
    six_panel_flirty_mix: [['Leaning slightly forward', 'Sultry parted-lip'], ['Arm raised behind head', 'Chin-tilted alluring'], ['Tucking front hair', 'Coy downward smile'], ['Turned 3/4 sideways', 'Flirty raised-brow'], ['neck/collarbone', 'Soft lip-bite'], ['One shoulder nudged forward', 'Playful wink']],
    mirror_selfie_tease: [['Both hands raised softly', 'Warm candid smile'], ['neck/collarbone', 'Soft lip-bite'], ['Turned 3/4 sideways', 'Coy downward smile'], ['One shoulder nudged forward', 'Playful wink']],
    couch_lounging_sultry: [['Leaning back on one palm', 'Dreamy half-lidded'], ['Chin resting lightly on knuckles', 'Warm candid smile'], ['neck/collarbone', 'Sultry parted-lip'], ['Leaning slightly forward', 'Chin-tilted alluring']],
    window_light_soft: [['Turned 3/4 sideways', 'Shy amused smile'], ['Tucking front hair', 'Warm candid smile'], ['Seated relaxed leaning forward', 'Coy downward smile'], ['Leaning slightly forward', 'Warm candid smile']],
    fresh_tousled_vibe: [['Arm raised behind head', 'Sultry parted-lip'], ['Both hands raised softly', 'Dreamy half-lidded'], ['One shoulder nudged forward', 'Flirty raised-brow'], ['Leaning slightly forward', 'Soft parted-lip pout']],
    editorial_close_portraits: [['One shoulder nudged forward', 'Chin-tilted alluring'], ['Turned 3/4 sideways', 'Sultry parted-lip'], ['neck/collarbone', 'Soft lip-bite'], ['Leaning slightly forward', 'Flirty raised-brow']],
    date_night_ready: [['neck/collarbone', 'Sultry parted-lip'], ['Turned 3/4 sideways', 'Coy downward smile'], ['Leaning slightly forward', 'Flirty raised-brow'], ['One shoulder nudged forward', 'Playful wink']],
    six_panel_bedroom_story: [['Leaning slightly forward', 'Sultry parted-lip'], ['Leaning back on one palm', 'Dreamy half-lidded'], ['Chin resting lightly on knuckles', 'Warm candid smile'], ['Tucking front hair', 'Shy amused smile'], ['Seated relaxed leaning forward', 'Coy downward smile'], ['One shoulder nudged forward', 'Playful wink']],
    six_panel_hair_showcase: [['Both hands raised softly', 'Warm candid smile'], ['Arm raised behind head', 'Sultry parted-lip'], ['Turned 3/4 sideways', 'Coy downward smile'], ['One shoulder nudged forward', 'Shy amused smile'], ['Running spread fingers', 'Dreamy half-lidded'], ['Looking back over her shoulder', 'Chin-tilted alluring']],
    car_golden_hour: [['Seated near window', 'Dreamy half-lidded'], ['neck/collarbone', 'Sultry parted-lip'], ['Seated relaxed leaning forward', 'Shy amused smile'], ['Leaning slightly forward', 'Playful wink']],
    elevator_mirror_selfie: [['Hand on hip, strong stance', 'Sultry parted-lip'], ['Arm raised behind head', 'Chin-tilted alluring'], ['Turned 3/4 sideways', 'Coy downward smile'], ['One shoulder nudged forward', 'Warm candid smile']],
    cafe_table_candid: [['Chin resting lightly on knuckles', 'Warm candid smile'], ['Leaning slightly forward', 'Chin-tilted alluring'], ['Turned 3/4 sideways', 'Shy amused smile'], ['neck/collarbone', 'Soft lip-bite']],
    balcony_breeze_six: [['Leaning slightly forward', 'Sultry parted-lip'], ['Tucking front hair', 'Coy downward smile'], ['Arm raised behind head', 'Dreamy half-lidded'], ['Turned 3/4 sideways', 'Chin-tilted alluring'], ['neck/collarbone', 'Shy amused smile'], ['One shoulder nudged forward', 'Playful wink']],
    ps_ed_parisian_staircase: [['Walking', 'Poised'], ['Looking back over her shoulder', 'Calm'], ['Seated relaxed', 'Dreamy'], ['Turned 3/4 sideways', 'Confident']],
    ps_ed_monochrome_silver: [['Turned 3/4 sideways', 'Calm'], ['Profile', 'Composed'], ['Leaning shoulder', 'Direct'], ['Chin tilted', 'Serene']],
    ps_ed_direct_flash_backstage: [['Leaning slightly forward', 'Smirk'], ['Seated', 'Raised-brow'], ['Tucking front hair', 'Laugh'], ['One shoulder nudged forward', 'Confident']],
    ps_her_saree_pallu: [['Adjusting', 'Warm candid smile'], ['Turning', 'Graceful'], ['Seated', 'Serene'], ['neck/collarbone', 'Coy downward smile']],
    ps_her_jhumka_glow: [['Earring', 'Warm candid smile'], ['Tucking front hair', 'Coy downward smile'], ['neck/collarbone', 'Serene'], ['Looking back over her shoulder', 'Playful']],
    ps_fit_pilates_loft: [['Tying', 'Calm'], ['Stretch', 'Serene'], ['Leaning slightly forward', 'Warm candid smile'], ['Seated relaxed', 'Confident']],
    ps_fit_skincare_ritual: [['Cheek', 'Calm'], ['Hair', 'Fresh'], ['Face', 'Serene'], ['Turned 3/4 sideways', 'Warm candid smile']],
    ps_six_fashion_week_backstage: [['Leaning', 'Cool'], ['Hair', 'Focused'], ['Adjusting', 'Fierce'], ['Walking', 'Confident'], ['Profile', 'Composed'], ['Laugh', 'Warm candid smile']],
    ps_six_minimal_cyc: [['Standing', 'Neutral'], ['Profile', 'Calm'], ['Pocket', 'Confident'], ['Seated', 'Composed'], ['Turning', 'Soft'], ['Relaxed', 'Warm candid smile']]
  };

  function findOptIdx(arr, substr, fallback = 0) {
    if (!Array.isArray(arr) || !arr.length) return 0;
    const q = String(substr || '').toLowerCase();
    const idx = q ? arr.findIndex(o => (o.label || '').toLowerCase().includes(q) || (o.text || '').toLowerCase().includes(q)) : -1;
    return idx >= 0 ? idx : (fallback % arr.length);
  }

  let psCustomPanels = Array.from({ length: 6 }, (_, i) => {
    const hints = PACK_PANEL_PAIR_HINTS.six_panel_flirty_mix[i] || ['', ''];
    return { poseIdx: findOptIdx(pose, hints[0], i), exprIdx: findOptIdx(expression, hints[1], i) };
  });

  function syncPsCustomPanelsFromPack(packKey) {
    const hints = PACK_PANEL_PAIR_HINTS[packKey];
    if (hints) {
      for (let i = 0; i < 6; i++) {
        const pair = hints[i % hints.length];
        psCustomPanels[i] = { poseIdx: findOptIdx(pose, pair[0], i), exprIdx: findOptIdx(expression, pair[1], i) };
      }
      return;
    }
    const pack = COLLAGE_POSE_PACKS[packKey];
    if (pack && Array.isArray(pack.panels) && pack.panels.length) {
      for (let i = 0; i < 6; i++) {
        const line = (pack.panels[i % pack.panels.length] || '').toLowerCase();
        const words = line.split(/[^a-z0-9]+/).filter(w => w.length >= 4);
        const matchBest = (arr, fallbackIdx) => {
          let bestIdx = fallbackIdx % arr.length;
          let bestScore = 0;
          arr.forEach((o, idx) => {
            const hay = `${o.label || ''} ${o.text || ''}`.toLowerCase();
            const score = words.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0);
            if (score > bestScore) { bestScore = score; bestIdx = idx; }
          });
          return bestIdx;
        };
        psCustomPanels[i] = { poseIdx: matchBest(pose, i), exprIdx: matchBest(expression, i) };
      }
    }
  }

  // --- Studio Runtime State ---
  let preserveHairTexture = true;
  let styleRef = null;
  let transferToggles = { hair: true, outfit: false, palette: false, scene: false };
  // --- Merge External Extra Collage Packs (224 packs across 10 curated categories) ---
  const PS_EXTRA_GROUPS = [];
  if (root.AfterglowPsExtraCollages?.packs && root.AfterglowPsExtraCollages?.groups) {
    Object.entries(root.AfterglowPsExtraCollages.packs).forEach(([k, v]) => {
      COLLAGE_POSE_PACKS[k] = v;
    });
    root.AfterglowPsExtraCollages.groups.forEach(g => {
      PS_MATRIX_KEY_MAP[g.id] = g.keys;
      PS_EXTRA_GROUPS.push(g);
    });
  }

  let freeSeriesCount = 4;
  let psCollagePack = 'auto';
  let psCollageLockHair = true;
  let psCollageLockOutfit = true;
  let psCollageOverlapHair = false;
  let psCollageOverlapOutfit = false;
  let psCollageOverlapGlasses = false;
  let psCollageGridLayout = '2x2';
  let psCollageHideBust = false;
  let psCollageNoCape = false;
  let psCollageStanding = false;  // false = sitting (default), true = standing
  let psCollagePresetHairKey = 'butterfly';
  let psCollagePresetOutfitKey = 'charcoal_zip';
  let psCollagePresetGlassesKey = 'clear_frames';
  let psCollageCat = 'all';
  let psQuickSlice = 'all';
  let psCustomStyleNote = '';
  let psForgedPanels = null;
  let psSingleCat = 'all';
  let psSingleSlice = 'all';
  let psSinglePack = 'pss_ed_plaster_beam';
  let psSingleNote = '';
  let lastShotTabsSig = '';
  let lookbookShots = { all: '', '1': '', '2': '', '3': '', '4': '' };

  function sanitizeMirrorProseLocal(t) {
    if (!t) return t;
    return String(t)
      .replace(/\bno visible mirrors\b/gi, 'clean matte walls')
      .replace(/\bwithout mirrors\b/gi, 'with matte walls')
      .replace(/\bfloor-to-ceiling mirror walls\b/gi, 'floor-to-ceiling architectural wall panels')
      .replace(/\btri-fold mirrors\b/gi, 'architectural folding screens')
      .replace(/\bwall mirrors\b/gi, 'wall paneling')
      .replace(/\b(?:vanity|hollywood(?: bulb)?)\s+mirror(?:\s+frame)?\b/gi, 'warm bulb vanity frame')
      .replace(/\bmirror-(still|lacquer|polished|bright|flat|gloss)\b/gi, 'glass-$1')
      .replace(/\bmirrors\b/gi, 'architectural wall panels')
      .replace(/\bmirror\b/gi, 'wall panel');
  }

  function getFullHairDescription(ctx) {
    const { values, val } = ctx;
    const baseHair = val('hair');
    const hairLabel = (values.hair?.label || '').toLowerCase();
    const hairLower = baseHair.toLowerCase();
    const isPony = hairLabel.includes('pony') || hairLower.includes('pony') || (values.hairCategory?.text === 'pony');
    const isSweep = hairLabel.includes('side-swept') || hairLabel.includes('swept to one side') || hairLower.includes('side-swept') || hairLower.includes('swept to one side');
    const details = [];
    if (isPony) {
      if (val('ponyTailFall')) details.push(`ponytail falls ${val('ponyTailFall')}`);
      if (val('ponyTailEnd')) details.push(`tail ${val('ponyTailEnd')}`);
      if (val('ponyBaseHeight')) details.push(`anchored at ${val('ponyBaseHeight')}`);
      if (val('ponyBaseWrap')) details.push(`base ${val('ponyBaseWrap')}`);
      if (val('ponyTailStyle')) details.push(`tail texture: ${val('ponyTailStyle')}`);
      if (val('ponyStyle')) details.push(val('ponyStyle'));
    }
    if (isSweep) {
      ['sideSweepSide', 'sideSweepFlip', 'sideSweepEnd', 'sideSweepFinish'].forEach(k => { if (val(k)) details.push(val(k)); });
    }
    const fringeLabel = values.fringe?.label || '';
    const partLabel = values.parting?.label || '';
    const fringeVal = val('fringe');
    const partVal = val('parting');
    const isDefaultFringe = !fringeVal || fringeLabel.startsWith('Auto') || fringeLabel === 'No fringe / open forehead';
    const isDefaultPart = !partVal || partLabel.startsWith('Auto') || partLabel === 'Natural part matching reference';

    let cleanedBaseHair = baseHair;
    const lenVal = val('hairLength');
    if (lenVal && !(values.hairLength?.label || '').startsWith('Auto')) {
      cleanedBaseHair = cleanedBaseHair.replace(/\b(?:ear-length|jawline-length|jaw-length|chin-length|neck-length|shoulder-length|collarbone-length|collarbone-grazing|mid-neck|lip-grazing|mid-back-length|waist-length)\b/gi, '').replace(/ {2,}/g, ' ').trim();
      details.push(`length: ${lenVal}`);
    }
    if (val('hairVolume') && !(values.hairVolume?.label || '').startsWith('Auto')) details.push(`volume: ${val('hairVolume')}`);
    if (val('hairAccessories') && !(values.hairAccessories?.label || '').startsWith('Auto')) details.push(`hair accessory: ${val('hairAccessories')}`);
    if (!isDefaultPart) {
      if (cleanedBaseHair.toLowerCase().includes('center part') && !partVal.toLowerCase().includes('center part')) {
        cleanedBaseHair = cleanedBaseHair.replace(/(?:with a |with )?(?:clean |subtle )?(?:deep )?center part/gi, `with ${partVal}`);
      } else if (cleanedBaseHair.toLowerCase().includes('side part') && !partVal.toLowerCase().includes('side part')) {
        cleanedBaseHair = cleanedBaseHair.replace(/(?:with a |with )?(?:clean |subtle )?(?:deep )?side part/gi, `with ${partVal}`);
      } else if (!cleanedBaseHair.toLowerCase().includes(partVal.toLowerCase())) {
        details.push(`parting: ${partVal}`);
      }
    }
    if (!isDefaultFringe) {
      if (cleanedBaseHair.toLowerCase().includes('curtain bangs') && !fringeVal.toLowerCase().includes('curtain')) {
        cleanedBaseHair = cleanedBaseHair.replace(/(?:with |featuring )?(?:soft |airy |wispy )?(?:arched )?bottleneck curtain bangs/gi, `featuring ${fringeVal}`).replace(/(?:with |featuring )?(?:soft |airy |wispy )?curtain bangs/gi, `featuring ${fringeVal}`);
      } else if (!cleanedBaseHair.toLowerCase().includes(fringeVal.toLowerCase())) {
        details.push(`fringe: ${fringeVal}`);
      }
    }
    return details.length > 0 ? `${cleanedBaseHair} (${details.join(', ')})` : cleanedBaseHair;
  }

  function getEffectiveHairstyle(ctx) {
    if (styleRef && transferToggles && transferToggles.hair) {
      return 'authentic salon-styled mid-height ponytail with soft naturally rounded crown and gentle scalp volume, featuring soft arched bottleneck curtain bangs parted at the center hairline with brow-grazing wispy strands that curve naturally outward around the temples to the upper cheekbones with delicate piecey strand separation, side hair combed smoothly back and gently tucked behind the ears, anchored at the mid-occipital back of the head into a relaxed mid ponytail with a smooth natural straight-to-softly-tapered tail falling flush against the nape of the neck just above the shoulders, strictly preserving her original natural silky-fine Indian hair texture, strand density, and organic healthy sheen (solo finished look with zero hairdresser, stylist, or hands touching hair)';
    }
    return getFullHairDescription(ctx);
  }

  // --- Starter Preset Generator ---
  const ENERGIES = {
    fitness: { name: 'gym & athletic', icon: '🏋️', settings: ['gym', 'indoor', 'studio'], pick: { hair: /pony|braid|bun|wet|slicked|crop|pixie|bob/i, outfit: /seamless|sports bra|leggings|biker|activewear|compression|unitard|gym/i, makeup: /fresh|dewy|natural|glow|minimal|bare/i, pose: /stretch|rest|stance|leaning|hands|looking/i, expression: /confident|fierce|determined|calm|focused/i, mood: /powerful|fearless|confident|cool/i } },
    aquatic: { name: 'wet-look editorial', icon: '💧', settings: ['outdoor', 'studio', 'night'], pick: { hair: /wet|slicked|hydro|soaked|damp|mermaid/i, outfit: /monokini|swimsuit|slip|liquid|latex|wet-look|sheer|vinyl|drenched/i, makeup: /dewy|glossy|droplet|waterproof|glistening/i, pose: /pool|water|emerging|rain|leaning|hair|collarbone/i, expression: /fierce|intense|calm|smirk|direct/i, mood: /fearless|mysterious|high-fashion/i } },
    power: { name: 'power', icon: '⬡', settings: ['studio', 'urban', 'night'], pick: { hair: /bob|wolf|shag|asymmetric|blunt|pixie|sleek/i, outfit: /suit|jumpsuit|blazer|structured|power|leather|statement|tailored/i, makeup: /liner|red lip|graphic|bold|berry|sculpted/i, pose: /stance|hip|folded|commanding|over-the-shoulder|straight-on|power/i, expression: /fierce|serious|confident|direct|determined/i, mood: /fearless|high-fashion|powerful/i } },
    soft: { name: 'soft candid', icon: '☼', settings: ['indoor', 'outdoor'], pick: { hair: /wave|curl|layer|butterfly|curtain|natural|beach|half-up/i, outfit: /white|ivory|knit|shirt|satin|slip|wrap|midi|champagne|soft|dress/i, makeup: /soft|dewy|natural|minimal|rose|fresh|clean/i, pose: /laugh|looking|candid|window|walking|tuck|hair/i, expression: /smile|laugh|warm|soft|candid|grin/i, mood: /relaxed|warm|fresh|celebrat/i } },
    glam: { name: 'glam', icon: '◇', settings: ['indoor', 'night', 'studio'], pick: { hair: /hollywood|wave|blowout|sleek|ponytail|flip|voluminous/i, outfit: /gown|satin|velvet|evening|sequin|dress|saree/i, makeup: /glam|red lip|smoky|berry|shimmer|bronze|wing/i, pose: /seated|over|profile|chin|stool|hand/i, expression: /poised|elegant|composed|confident|smirk/i, mood: /glamorous|mysterious|composed/i } },
    edge: { name: 'rock-chic', icon: '⚡', settings: ['urban', 'night', 'studio'], pick: { hair: /shag|wolf|rock|choppy|piecey|wet|slicked/i, outfit: /leather|black|denim|monochrome|jacket|sequin/i, makeup: /smoky|charcoal|graphic|liner|bold/i, pose: /lean|wall|walk|folded|pocket|backwards|floor/i, expression: /smirk|unbothered|cool|fierce|mischievous|raised/i, mood: /edgy|cool|cheeky|playful/i } },
    heritage: { name: 'modern heritage', icon: '❋', settings: ['indoor', 'outdoor'], pick: { hair: /braid|bun|twist|chignon|wave|half-up|low/i, outfit: /saree|nauvari|fusion|dhoti|silk|tunic/i, makeup: /red|berry|classic|bronze|glam|warm/i, accessories: /jhumka|oxidized|traditional|pearl|bangle|mangalsutra/i, pose: /seated|window|adjust|profile|chin|standing/i, expression: /smile|elegant|serene|warm/i, mood: /warm|glamorous|quiet|celebrat/i } },
    minimal: { name: 'clean minimal', icon: '◻', settings: ['studio', 'indoor'], pick: { hair: /sleek|low|bob|straight|bun|blunt/i, outfit: /minimal|column|crisp|tailored|monochrome|white|ivory|black/i, makeup: /minimal|clean|natural|fresh|bare/i, pose: /stance|standing|profile|straight|seated/i, expression: /calm|composed|quiet|neutral|serene/i, mood: /quiet|cool|composed/i } }
  };
  const SETTINGS = {
    gym: { background: /gym|fitness|weight room|pilates|boxing|athletic|sauna|reformer|crossfit|track/i, lighting: /daylight|bright|studio|moody|practical|window/i, style: /editorial|campaign|lookbook|documentary/i },
    studio: { background: /studio|seamless|backdrop|cyclorama|cyc|paper/i, lighting: /studio|softbox|beauty|key|flash|bright/i, style: /editorial|campaign|lookbook|magazine/i },
    indoor: { background: /salon|hotel|apartment|living|cafe|suite|loft|corridor|stairwell|window|dressing|lounge|gallery/i, lighting: /window|soft|practical|tungsten|salon|diffused/i, style: /candid|documentary|reveal|lifestyle|unposed/i },
    outdoor: { background: /terrace|garden|rooftop|stone|veranda|balcony|courtyard|street|wall/i, lighting: /golden|sun|overcast|daylight|open shade|dusk/i, style: /street|documentary|lifestyle|candid/i, timeOfDay: /golden|morning|afternoon|overcast/i },
    urban: { background: /concrete|urban|rooftop|stair|loft|arcade|sidewalk|industrial/i, lighting: /flash|hard|sun|overcast|mixed/i, style: /street|flash|candid|lookbook/i },
    night: { background: /night|city|bokeh|rooftop|dusk|lounge|hotel/i, lighting: /flash|low-key|moody|neon|tungsten|cinematic/i, style: /flash|campaign|luxury|editorial|snapshot/i, timeOfDay: /night|blue-hour|evening/i }
  };
  const COLORS = [['red', /red|crimson|ruby|scarlet|cherry/i], ['black', /black|ink|graphite/i], ['emerald', /emerald|green|jade|forest|moss|olive/i], ['burgundy', /burgundy|oxblood|plum|aubergine|mahogany/i], ['ivory', /ivory|white|pearl|cream/i], ['cobalt', /cobalt|blue|sapphire|midnight|navy|teal/i], ['rose', /rose|pink|fuchsia|blush/i], ['gold', /champagne|gold|copper|sand|bronze/i], ['charcoal', /charcoal|grey|silver|slate|pewter/i]];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  let lookN = 0;
  function genLook(fieldsMap) {
    const E = rnd(Object.values(ENERGIES)), S = SETTINGS[rnd(E.settings)], [cn, cre] = rnd(COLORS), set = {};
    let cw = '';
    const pool = (id, re, extra) => {
      const f = fieldsMap[id];
      return f ? f.opts.filter(o => o.text && re.test(o.label) && (!extra || extra.test(o.label))) : [];
    };
    const put = (id, re) => { const m = pool(id, re); if (m.length) set[id] = rnd(m); };
    Object.entries(E.pick).forEach(([id, re]) => {
      if (id === 'outfit') { const m = pool(id, re, cre); if (m.length) { set.outfit = rnd(m); cw = cn; } else put(id, re); }
      else put(id, re);
    });
    Object.entries(S).forEach(([id, re]) => put(id, re));
    ['hairFinish', 'gesture', 'framing'].forEach(id => { if (fieldsMap[id]) set[id] = rnd(fieldsMap[id].opts); });
    const t = (cw ? cw + ' ' : '') + E.name;
    return { id: 'gen' + (++lookN), icon: E.icon, title: t.charAt(0).toUpperCase() + t.slice(1), sub: [set.hair?.label || '', set.background?.label || ''].filter(Boolean).join(' · '), set };
  }

  function buildLookbookSeries(ctx, checks = [], negatives = [], extraLines = [], opts = {}) {
    const { values, val } = ctx;
    const photoHairMoisture = ctx.getMoisture();
    const wardrobeMode = ctx.getWardrobeMode();
    const lookbookFormat = ctx.getLookbookFormat();
    const customDirection = ctx.getCustomDirection();
    const isFaceHidden = !!opts.isFaceHidden;
    const isFullVeil = !!opts.isFullVeil;
    const veilTier = opts.veilTier || (isFullVeil ? '95_100' : 'auto');
    const isDeepOrFullVeil = isFullVeil || ['65_70', '80_85', '95_100'].includes(veilTier);
    const isFemaleGroomingMen = !!opts.isFemaleGroomingMen;
    const obfuscMode = opts.obfuscMode || 'none';
    const hasObfusc = (obfuscMode !== 'none' && obfuscMode !== 'hair_veil');
    const hideEyes = isFaceHidden || isDeepOrFullVeil || hasObfusc;
    const S = t => (ctx.checkState.noMirror) ? sanitizeMirrorProseLocal(t) : t;

    const isAiFace = !!opts.isAiFace || root.AfterglowRefPicker?.getFaceMode?.() === 'ai_generated';
    const lbRefDirectives = root.AfterglowRefPicker?.getPromptDirectives({ studio: 'photoshoot', veilTier, hideEyes, obfuscMode });
    const lbFaceDirective = isAiFace ? (lbRefDirectives?.frontLoadedSubject || '') : '';
    const lbFaceBullet = isAiFace ? (lbRefDirectives?.primaryBullets?.[0] || '').replace(/^•\s*/, '') : '';
    if (lbFaceBullet) {
      checks = [lbFaceBullet, ...checks];
    } else if (!isAiFace && !hideEyes && root.AfterglowRefPicker?.getRetainFaceBullets) {
      const lbRetainBullets = root.AfterglowRefPicker.getRetainFaceBullets(lbRefDirectives).map(b => b.replace(/^•\s*/, ''));
      if (lbRetainBullets.length) checks = [...lbRetainBullets, ...checks];
    }
    const isLbRefHaircut = root.AfterglowRefPicker?.isFeatureInherited('haircut');
    const isLbRefWardrobe = root.AfterglowRefPicker?.isFeatureInherited('wardrobe');
    const isLbRefBg = root.AfterglowRefPicker?.isFeatureInherited('background');
    const isLbRefPose = root.AfterglowRefPicker?.isFeatureInherited('pose');
    const isLbRefMakeup = root.AfterglowRefPicker?.isFeatureInherited('makeup');
    const isLbRefAcc = root.AfterglowRefPicker?.isFeatureInherited('accessories');

    const hairDesc = isLbRefHaircut ? root.AfterglowRefPicker.getInheritedFieldText('haircut') : sanitizeHairForVeil(S(getEffectiveHairstyle(ctx)), veilTier);
    const faceCovVal = val('hairFaceCoverage') || '';
    const rawHairCol = val('hairColor');
    const hairCol = root.AfterglowRefPicker?.isFeatureInherited('hairColor') ? root.AfterglowRefPicker.getInheritedFieldText('hairColor') : (isAiFace && /reference/i.test(rawHairCol) ? 'natural rich dark hair color with realistic depth and healthy shine' : rawHairCol);
    const hairFin = val('hairFinish');
    const moistClause = (photoHairMoisture === 'wet') ? ' Hair moisture: thoroughly water-soaked drenched wet ribbons with glistening aquatic sheen.' : (photoHairMoisture === 'damp' ? ' Hair moisture: evenly spray-misted damp hair with cool hydrated luster.' : ' Hair moisture: completely dry, airy blowout with natural bounce.');
    const rawMakeupDesc = sanitizeMakeupForVeil(val('makeup'), veilTier);
    const makeupDesc = isLbRefMakeup ? root.AfterglowRefPicker.getInheritedFieldText('makeup') : (isAiFace && /reference/i.test(rawMakeupDesc) ? "fresh, natural editorial makeup tailored to this new model's distinct facial features (clean neutral tones, soft eyeliner, and natural lip finish)" : rawMakeupDesc);
    const outfitDesc = isLbRefWardrobe ? root.AfterglowRefPicker.getInheritedFieldText('wardrobe') : (opts.outfitDesc || ((wardrobeMode === 'separates') ? `a modern two-piece separates ensemble featuring ${val('topPiece')} paired with ${val('bottomPiece')}, with ${val('midriffStyling')}` : val('outfit')));
    const outfitFitDesc = val('outfitFit');
    const rawAccDesc = val('accessories') || 'minimal tasteful jewelry';
    const accDesc = isLbRefAcc ? root.AfterglowRefPicker.getInheritedFieldText('accessories') : (isAiFace && /reference/i.test(rawAccDesc) ? 'tasteful contemporary accessories chosen to complement the outfit (strictly zero reference jewelry or nose ring)' : rawAccDesc);
    const poseRaw = isLbRefPose ? root.AfterglowRefPicker.getInheritedFieldText('pose') : S(val('pose'));
    const poseDesc = sanitizeHiddenFaceText(isAiFace ? sanitizeForAiFace(poseRaw) : poseRaw, hideEyes, veilTier, obfuscMode);
    const exprRaw = root.AfterglowRefPicker?.resolveEffectiveExpression ? root.AfterglowRefPicker.resolveEffectiveExpression(S(val('expression'))) : S(val('expression'));
    const exprDesc = sanitizeHiddenFaceText(isAiFace ? sanitizeForAiFace(exprRaw) : exprRaw, hideEyes, veilTier, obfuscMode);
    const gestDesc = val('gesture');
    const bgDesc = isLbRefBg ? root.AfterglowRefPicker.getInheritedFieldText('background') : S(val('background'));
    const lightDesc = val('lighting');
    const gradeDesc = val('grade');
    const qualDesc = val('quality');
    const aspDesc = val('aspect');
    const hasMalePresence = values.malePresence && values.malePresence.text !== 'solo' && values.maleInteraction && values.maleInteraction.text !== 'none';
    const rawMaleInter = hasMalePresence ? S(val('maleInteraction')) : '';
    const maleInterDesc = rawMaleInter ? sanitizeHiddenFaceText(isAiFace ? sanitizeForAiFace(rawMaleInter) : rawMaleInter, hideEyes, veilTier, obfuscMode) : '';
    const custNote = customDirection.trim() ? `\nAdditional direction: ${customDirection.trim()}` : '';
    const eyeFocusText = hideEyes ? 'Framing the thick opaque hair curtain veiling her upper face and eyes cleanly.' : 'Eye-level camera angle framing her expression.';
    const facePortraitFocusText = hideEyes ? 'head/face orientation and heavy opaque draped hair veil' : 'face and haircut';
    const hairArch = detectHairArchitecture(values.hair, hairDesc);
    const veilRuleObj = getVeilRule(veilTier, hairArch);
    const veilLine = faceCovVal ? ` Face-behind-hair veil: ${faceCovVal}.${veilRuleObj && !['auto', '0', '10_15'].includes(veilTier) ? ' ' + veilRuleObj.strict : ''}` : '';
    const intentContext = isFemaleGroomingMen
      ? (isAiFace ? 'capturing this newly synthesized adult female model as the active grooming practitioner performing relaxing care for her seated male partner' : 'capturing the same adult woman as the active grooming practitioner performing relaxing care for her seated male partner')
      : 'immediately post-makeover';
    const dedupedNegs = dedupeNegatives(negatives);
    const negsText = (Array.isArray(dedupedNegs) && dedupedNegs.length) ? dedupedNegs.map(x => '• ' + x).join('\n') : '';
    const lbPrefix = isAiFace ? (lbRefDirectives?.headerPrefix || 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER') : ((values.mode?.text === 'edit_supplied' || (val('mode') || '').startsWith('Edit')) ? 'REFERENCE-IMAGE EDIT' : 'REFERENCE-GUIDED PORTRAIT');

    const finalizeLbRes = (resObj) => {
      if (isAiFace) {
        const lbClosing = lbRefDirectives?.closingMandate || '';
        Object.keys(resObj).forEach(k => {
          resObj[k] = (lbFaceDirective ? lbFaceDirective + '\n\n' : '') + resObj[k]
            .replace(/the same adult woman/gi, 'this newly synthesized adult model')
            .replace(/from the supplied reference photo/gi, 'with newly synthesized independent facial features')
            .replace(/from the supplied reference/gi, 'with newly synthesized independent facial features')
            .replace(/from the reference photo/gi, 'with newly synthesized independent facial features')
            .replace(/from reference/gi, 'with newly synthesized independent facial features')
            .replace(/Identical identity from reference/gi, 'Consistent newly synthesized model identity across all frames')
            .replace(/Exact same identity/gi, 'Consistent newly synthesized model identity')
            .replace(/Identical identity/gi, 'Consistent newly synthesized model identity')
            .replace(/exact same woman/gi, 'exact same newly synthesized model')
            .replace(/same woman/gi, 'same newly synthesized model')
            .replace(/same adult woman/gi, 'newly synthesized adult model')
            .replace(/Maintain exact facial identity/gi, 'Maintain consistent facial continuity of this newly synthesized model')
            .replace(/Exact facial identity/gi, 'Consistent newly synthesized facial identity')
            .replace(/\bbarber\/groomer\b/gi, 'grooming practitioner')
            .replace(/\bbarber\b/gi, 'grooming stylist')
            + (lbClosing ? '\n\n' + lbClosing : '');
        });
      }
      return resObj;
    };

    const chkBlock = (Array.isArray(checks) && checks.length) ? checks.map(x => '• ' + x).join('\n') : '• Natural photographic texture, consistent identity and believable materials.';

    if (lookbookFormat === 'triptych_3') {
      const panel1 = [`${lbPrefix} — PANEL 1: INTIMATE PROFILE & HAIRCUT ARCHITECTURE`, '', 'CREATIVE INTENT', `Close-up beauty and side-profile study of the same adult woman (${intentContext}). Critical focus on the ${facePortraitFocusText} and cheekbone-grazing haircut graduation.${hasMalePresence ? ' Solitary female model rule: zero secondary women.' : ''}`, '', 'HAIR & BEAUTY SPECIFICATION', `Hairstyle: ${hairDesc}.${veilLine}${moistClause} Color: ${hairCol}. Finish: ${hairFin}. Makeup: ${makeupDesc}. Pristine individual strand separation and natural flyaways.`, '', 'CAMERA & LIGHTING', `Framing: Intimate side-profile close-up. ${eyeFocusText} Lighting: ${lightDesc}. Color grade: ${gradeDesc}.`, '', 'CONTINUITY & SAFEGUARDS', chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const panel2 = [`${lbPrefix} — PANEL 2: THREE-QUARTER KINETIC & TAILORING POSE`, '', 'CREATIVE INTENT', `Three-quarter medium torso fashion portrait capturing spontaneous posture and wardrobe tailoring (${intentContext}).`, '', 'WARDROBE & STYLING', `Outfit: ${outfitDesc}. Garment fit: ${outfitFitDesc}. Accessories: ${accDesc}. Natural fabric drape and realistic seam lines.`, '', 'POSE, EXPRESSION & INTERACTION', hasMalePresence ? `Interaction-driven posture: ${maleInterDesc}. Expression: ${exprDesc}. Hair: ${hairDesc}${veilLine} (${hairCol}).` : `Pose: ${poseDesc}. Expression: ${exprDesc}. Hand detail: ${gestDesc}. Hair: ${hairDesc}${veilLine} (${hairCol}).`, '', 'SETTING & LIGHTING', `Location: ${bgDesc}. Lighting: ${lightDesc}. Color grade: ${gradeDesc}. Camera framing: Medium 3/4 crop.`, '', 'CONTINUITY & SAFEGUARDS', '• Unbroken continuity: exact same woman, haircut, outfit, and palette as Panel 1.\n' + chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const panel3 = [`${lbPrefix} — PANEL 3: FULL ENVIRONMENTAL SILHOUETTE & SCALE`, '', 'CREATIVE INTENT', `Full-length head-to-toe environmental editorial photograph of the same adult woman in ${bgDesc}.${hasMalePresence ? ` Interaction: ${maleInterDesc}.` : ''}`, '', 'FULL SILHOUETTE & WARDROBE', `Complete head-to-toe styling of ${outfitDesc}. Dynamic movement and authentic garment silhouette against architectural depth.`, '', 'HAIR & POSE IN MOTION', hasMalePresence ? `Hairstyle: ${hairDesc}${veilLine} in natural motion. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.` : `Hairstyle: ${hairDesc}${veilLine} in natural motion. Pose: ${poseDesc}. Expression: ${exprDesc}.`, '', 'PERSPECTIVE & CAMERA', `Wide environmental composition showing authentic scale and architectural depth. Lighting: ${lightDesc}. Color grade: ${gradeDesc}. Aspect ratio: ${aspDesc}.`, '', 'CONTINUITY & SAFEGUARDS', '• Strict series continuity with Panels 1 and 2.\n' + chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const allPanels = [`${lbPrefix} — 3-PANEL EDITORIAL TRIPTYCH STORY`, '', 'SERIES CONCEPT & CONTINUITY', `Capture the same adult woman across a 3-panel editorial triptych narrative (${intentContext}). Identical identity, exact same haircut (${hairDesc})${veilLine}, matching hair color (${hairCol}), consistent wardrobe (${outfitDesc}), and unified color grade (${gradeDesc}) across all three panels.`, '', '=== PANEL 1: INTIMATE PROFILE & HAIRCUT ARCHITECTURE ===', `Tight beauty crop. Razor-sharp focus on the hairstyle (${hairDesc})${veilLine}, natural skin texture, and ${hideEyes ? 'veiled profile' : 'expressive facial gaze'}. Finish: ${hairFin}. Makeup: ${makeupDesc}.`, '', '=== PANEL 2: THREE-QUARTER KINETIC & TAILORING POSE ===', hasMalePresence ? `Medium torso crop. Garment: ${outfitDesc} (${outfitFitDesc}). Interaction: ${maleInterDesc}. Expression: ${exprDesc}.` : `Medium torso crop. Garment: ${outfitDesc} (${outfitFitDesc}). Pose: ${poseDesc}. Expression: ${exprDesc}. Hand detail: ${gestDesc}.`, '', '=== PANEL 3: FULL ENVIRONMENTAL SILHOUETTE & SCALE ===', hasMalePresence ? `Head-to-toe wide composition in ${bgDesc}. Full outfit silhouette, architectural depth, and interaction: ${maleInterDesc}.` : `Head-to-toe wide composition in ${bgDesc}. Full outfit silhouette, architectural depth, and dynamic motion.`, '', 'LIGHTING, CAMERA & FINISH', `Lighting: ${lightDesc}. Camera angle & lens: ${val('angle')}, ${val('lens')}. Photography style: ${val('style')}. Color grade: ${gradeDesc}. Quality: ${qualDesc}. Aspect ratio: ${aspDesc}.`, '', (extraLines?.length ? 'ADDITIONAL STYLING DETAILS\n' + extraLines.join('\n') + '\n\n' : '') + 'IDENTITY & REALISM SAFEGUARDS', chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      return finalizeLbRes({ all: allPanels, '1': panel1, '2': panel2, '3': panel3 });
    }

    const veilClean = veilLine ? veilLine.replace(/\.+$/, '') : '';
    if (lookbookFormat === 'feature_5') {
      const f1 = [`${lbPrefix} — SHOT 1: MACRO BEAUTY PORTRAIT & SKIN LUSTER`, '', 'CREATIVE INTENT', `Extreme close-up beauty portrait of the same adult woman ${intentContext}. Razor-sharp photographic focus on the ${facePortraitFocusText}.${hasMalePresence ? ' Solitary female model rule: zero secondary women.' : ''}`, '', 'HAIR & BEAUTY FOCUS', `Hairstyle: ${hairDesc}.${veilClean ? veilClean + '.' : ''}${moistClause} Color: ${hairCol}. Finish: ${hairFin}. Makeup: ${makeupDesc}. Visible skin micro-pores and delicate volume.`, '', 'FRAMING & LIGHTING', `Framing: Intimate macro headshot. ${eyeFocusText} Lighting: ${lightDesc}. Color grade: ${gradeDesc}.`, '', 'IDENTITY & SAFEGUARDS', chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const f2 = [`${lbPrefix} — SHOT 2: HALF-LENGTH PROFILE & ACCESSORY DETAIL`, '', 'CREATIVE INTENT', `Waist-up profile editorial crop capturing neckline, accessories (${accDesc}), and hair silhouette (${intentContext}).${hasMalePresence ? ' Solitary female model rule: zero secondary women.' : ''}`, '', 'WARDROBE & STYLING', `Outfit: ${outfitDesc} (${outfitFitDesc}). Accessories: ${accDesc}.`, '', 'POSE & EXPRESSION', hasMalePresence ? `Interaction: ${maleInterDesc}. Expression: ${exprDesc}. Hair: ${hairDesc}${veilClean}.` : `Pose: ${poseDesc}. Expression: ${exprDesc}. Hand detail: ${gestDesc}. Hair: ${hairDesc}${veilClean}.`, '', 'SETTING & LIGHTING', `Location: ${bgDesc}. Lighting: ${lightDesc}. Color grade: ${gradeDesc}.`, '', 'SERIES CONTINUITY', '• Unbroken continuity with Shot 1.\n' + chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const f3 = [`${lbPrefix} — SHOT 3: FULL-LENGTH ARCHITECTURAL SILHOUETTE`, '', 'CREATIVE INTENT', `Full-length head-to-toe editorial silhouette of the same adult woman against the architectural depth of ${bgDesc}.${hasMalePresence ? ` Interaction: ${maleInterDesc}. Solitary female model rule: zero secondary women.` : ''}`, '', 'WARDROBE & POSTURE', hasMalePresence ? `Complete styling of ${outfitDesc}. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.` : `Complete styling of ${outfitDesc}. Pose: ${poseDesc}. Expression: ${exprDesc}.`, '', 'PERSPECTIVE & SCALE', `Wide environmental composition. Lighting: ${lightDesc}. Color grade: ${gradeDesc}. Aspect ratio: ${aspDesc}.`, '', 'SERIES CONTINUITY', '• Unbroken continuity with Shots 1 and 2.\n' + chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const f4 = [`${lbPrefix} — SHOT 4: DYNAMIC IN-BETWEEN MOVEMENT & TURN`, '', 'CREATIVE INTENT', `Candid editorial in-motion take capturing hair inertia, natural fabric sweep, and authentic spontaneous reaction (${intentContext}).${hasMalePresence ? ' Solitary female model rule: zero secondary women.' : ''}`, '', 'KINETIC DYNAMICS', hasMalePresence ? `Hair: ${hairDesc}${veilClean} moving naturally mid-turn. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.` : `Hair: ${hairDesc}${veilClean} moving naturally mid-turn. Expression: ${exprDesc}.`, '', 'SETTING & LIGHTING', `Location: ${bgDesc}. Lighting: ${lightDesc}. Color grade: ${gradeDesc}.`, '', 'SERIES CONTINUITY', '• Unbroken continuity across the editorial spread.\n' + chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const f5 = [`${lbPrefix} — SHOT 5: TACTILE TEXTURE & ACCESSORY MACRO`, '', 'CREATIVE INTENT', `Artistic close-up macro accent showcasing tactile textile weave, jewelry craftsmanship, and atmospheric light caustics.${hasMalePresence ? ' Solitary female model rule: zero secondary women.' : ''}`, '', 'TEXTURE ACCENT', `Focus on accessories (${accDesc}), tactile texture of ${outfitDesc}, and individual hair strand luster of ${hairDesc}${veilClean}.`, '', 'OPTICAL FINISH', `Creamy background bokeh. Lighting: ${lightDesc}. Color grade: ${gradeDesc}.`, '', 'SERIES CONTINUITY', '• Harmonized material continuity.\n' + chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const allF = [`${lbPrefix} — 5-SHOT HIGH-FASHION EDITORIAL SPREAD`, '', 'SERIES CONCEPT & CONTINUITY', `Capture the same adult woman across an extensive 5-shot high-fashion editorial spread (${intentContext}). Identical identity, exact same haircut (${hairDesc})${veilClean}, matching hair color (${hairCol}), consistent wardrobe (${outfitDesc}), and unified color grade (${gradeDesc}) across all five frames.${hasMalePresence ? ' Solitary female model rule: zero secondary women in any frame.' : ''}`, '', '=== SHOT 1: MACRO BEAUTY PORTRAIT & SKIN LUSTER ===', `Tight macro headshot on ${hairDesc}.${veilClean ? veilClean + '.' : ''} Visible skin pores, and ${hideEyes ? 'veiled profile' : 'direct eye contact'}.`, '', '=== SHOT 2: HALF-LENGTH PROFILE & ACCESSORY DETAIL ===', hasMalePresence ? `Waist-up torso crop. Garment: ${outfitDesc}. Accessories: ${accDesc}. Interaction: ${maleInterDesc}.` : `Waist-up torso crop. Garment: ${outfitDesc}. Accessories: ${accDesc}.`, '', '=== SHOT 3: FULL-LENGTH ARCHITECTURAL SILHOUETTE ===', hasMalePresence ? `Head-to-toe wide composition in ${bgDesc}. Interaction: ${maleInterDesc}.` : `Head-to-toe wide composition in ${bgDesc}.`, '', '=== SHOT 4: DYNAMIC IN-BETWEEN MOVEMENT & TURN ===', hasMalePresence ? `Kinetic mid-motion frame. Hair: ${hairDesc}${veilClean}. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.` : `Kinetic mid-motion frame. Hair: ${hairDesc}${veilClean}. Expression: ${exprDesc}.`, '', '=== SHOT 5: TACTILE TEXTURE & ACCESSORY MACRO ===', `Artistic close-up accent on ${accDesc} and fabric weave.`, '', 'LIGHTING, CAMERA & FINISH', `Lighting: ${lightDesc}. Camera angle & lens: ${val('angle')}, ${val('lens')}. Style: ${val('style')}. Grade: ${gradeDesc}. Quality: ${qualDesc}. Ratio: ${aspDesc}.`, '', (extraLines?.length ? 'ADDITIONAL STYLING DETAILS\n' + extraLines.join('\n') + '\n\n' : '') + 'IDENTITY & REALISM SAFEGUARDS', chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      return finalizeLbRes({ all: allF, '1': f1, '2': f2, '3': f3, '4': f4, '5': f5 });
    }

    if (lookbookFormat === 'contact_6') {
      const soloRule = hasMalePresence ? ' Solitary female model rule: zero secondary women.' : '';
      const c1 = [`${lbPrefix} — FRAME 1: SETTING ARRIVAL & ENVIRONMENTAL CONTEXT`, '', `Medium-wide establishing shot of the same adult woman arriving in ${bgDesc} (${intentContext}). Outfit: ${outfitDesc}.${soloRule}`, '', `Lighting: ${lightDesc}. Grade: ${gradeDesc}.`, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const c2 = [`${lbPrefix} — FRAME 2: MACRO BEAUTY HEADSHOT & GAZE`, '', `Intimate beauty macro headshot. Razor-sharp detail and haircut architecture (${hairDesc}${veilClean}). Finish: ${hairFin}. Makeup: ${makeupDesc}.${soloRule}`, '', `Lighting: ${lightDesc}. Grade: ${gradeDesc}.`, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const c3 = [`${lbPrefix} — FRAME 3: MEDIUM POSED LOOK & GARMENT SILHOUETTE`, '', hasMalePresence ? `Three-quarter fashion crop capturing ${outfitDesc}. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.${soloRule}` : `Three-quarter fashion crop capturing ${outfitDesc}. Pose: ${poseDesc}. Expression: ${exprDesc}.`, '', `Lighting: ${lightDesc}. Grade: ${gradeDesc}.`, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const c4 = [`${lbPrefix} — FRAME 4: KINETIC IN-MOTION TURN & HAIR DYNAMICS`, '', hasMalePresence ? `Action freeze frame capturing ${hairDesc}${veilClean} caught mid-turn with natural airborne flyaways. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.${soloRule}` : `Action freeze frame capturing ${hairDesc}${veilClean} caught mid-turn with natural airborne flyaways. Expression: ${exprDesc}.`, '', `Lighting: ${lightDesc}. Grade: ${gradeDesc}.`, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const c5 = [`${lbPrefix} — FRAME 5: LOW-ANGLE FULL ENVIRONMENTAL SWEEP`, '', hasMalePresence ? `Low-angle full-length composition in ${bgDesc} featuring ${outfitDesc}. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.${soloRule}` : `Low-angle full-length composition in ${bgDesc} featuring ${outfitDesc}. Expression: ${exprDesc}.`, '', `Lighting: ${lightDesc}. Grade: ${gradeDesc}.`, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const c6 = [`${lbPrefix} — FRAME 6: ${(isAiFace || hideEyes) ? 'CANDID POST-SHOT POISE & NATURAL RESET' : 'CANDID POST-SHOT LAUGH & NATURAL RESET'}`, '', (isAiFace || hideEyes) ? 'Calm composed expression with relaxed shoulders and natural post-shot poise.' : 'Spontaneous candid laughter with relaxed facial muscles and relaxed shoulders.', '', `Lighting: ${lightDesc}. Grade: ${gradeDesc}.`, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      const allC = [`${lbPrefix} — 6-FRAME EDITORIAL CONTACT SHEET`, '', 'SERIES CONCEPT & CONTINUITY', `Capture the same adult woman across a 6-frame editorial contact sheet (${intentContext}). Exact same identity, haircut (${hairDesc})${veilClean}, hair color (${hairCol}), wardrobe (${outfitDesc}), and color grade (${gradeDesc}).${soloRule}`, '', '=== FRAME 1: SETTING ARRIVAL ===', `Medium-wide establishing in ${bgDesc}.`, '=== FRAME 2: MACRO BEAUTY ===', hideEyes ? `Tight macro headshot on hair veil texture and skin micro-pores.` : `Tight macro headshot with razor-sharp iris detail and skin pores.`, '=== FRAME 3: MEDIUM POSE ===', hasMalePresence ? `${outfitDesc}. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.` : `${outfitDesc}. Pose: ${poseDesc}. Expression: ${exprDesc}.`, '=== FRAME 4: KINETIC TURN ===', `Hair: ${hairDesc}${veilClean} moving mid-turn.`, '=== FRAME 5: LOW-ANGLE FULL ===', `Full-length sweep in ${bgDesc}.`, `=== FRAME 6: CANDID RESET ===`, (isAiFace || hideEyes) ? 'Natural post-shot composure.' : 'Authentic spontaneous laughter between takes.', '', (extraLines?.length ? 'ADDITIONAL STYLING DETAILS\n' + extraLines.join('\n') + '\n\n' : '') + 'IDENTITY & REALISM SAFEGUARDS', chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
      return finalizeLbRes({ all: allC, '1': c1, '2': c2, '3': c3, '4': c4, '5': c5, '6': c6 });
    }

    // Default: 4-Shot Campaign
    const shot1 = [`${lbPrefix} — SHOT 1: BEAUTY CLOSE-UP PORTRAIT`, '', 'CREATIVE INTENT', `Extreme close-up beauty portrait of the same adult woman ${intentContext}. Razor-sharp photographic focus on the ${facePortraitFocusText}.${hasMalePresence ? ' The female model is strictly the only woman in the frame (solitary female model rule).' : ''}`, '', 'HAIR & BEAUTY FOCUS', `Hairstyle: ${hairDesc}.${veilLine}${moistClause} Hair color: ${hairCol}. Finish: ${hairFin}. Makeup: ${makeupDesc}. Ensure fine individual hair strand separation, natural flyaways, authentic scalp parting, and delicate volume.`, '', 'FRAMING & LIGHTING', `Framing: Intimate macro headshot crop. ${eyeFocusText} Lighting: ${lightDesc}. Color grade: ${gradeDesc}.`, '', 'IDENTITY & REALISM SAFEGUARDS', chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
    const shot2 = [`${lbPrefix} — SHOT 2: 3/4 MEDIUM FASHION POSE`, '', 'CREATIVE INTENT', `Three-quarter torso editorial portrait of the same adult woman (${intentContext}). Captures spontaneous posture and wardrobe tailoring.${hasMalePresence ? ' Dynamic interaction with male colleague / partner.' : ''}`, '', 'WARDROBE & STYLING', `Outfit: ${outfitDesc}. Garment fit: ${outfitFitDesc}. Accessories: ${accDesc}.`, '', 'POSE, EXPRESSION & HAIR', hasMalePresence ? `Interaction-driven posture: ${maleInterDesc}. Expression: ${exprDesc}. Hair: ${hairDesc}${veilLine} (${hairCol}).` : `Pose: ${poseDesc}. Expression: ${exprDesc}. Hand detail: ${gestDesc}. Hair: ${hairDesc}${veilLine} (${hairCol}).`, '', 'SETTING & LIGHTING', `Location: ${bgDesc}. Lighting: ${lightDesc}. Color grade: ${gradeDesc}. Camera framing: Medium 3/4 portrait crop.`, '', 'SERIES CONTINUITY & REALISM', '• Maintain strict identity and wardrobe continuity with Shot 1.\n' + chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
    const shot3 = [`${lbPrefix} — SHOT 3: FULL-LENGTH ENVIRONMENTAL SILHOUETTE`, '', 'CREATIVE INTENT', `Full-length head-to-toe editorial action photograph of the same adult woman in ${bgDesc}.${hasMalePresence ? ` Interaction: ${maleInterDesc}.` : ''}`, '', 'FULL SILHOUETTE & WARDROBE', `Complete head-to-toe styling of ${outfitDesc}.`, '', 'HAIR & POSE IN MOTION', hasMalePresence ? `Hairstyle: ${hairDesc}${veilLine} caught in natural motion. Interaction: ${maleInterDesc}. Expression: ${exprDesc}.` : `Hairstyle: ${hairDesc}${veilLine} caught in natural motion. Pose: ${poseDesc}. Expression: ${exprDesc}.`, '', 'PERSPECTIVE & CAMERA', `Wide environmental composition. Lighting: ${lightDesc}. Color grade: ${gradeDesc}. Aspect ratio: ${aspDesc}.`, '', 'SERIES CONTINUITY & REALISM', '• Unbroken continuity: same woman, exact haircut, outfit and palette as Shots 1 and 2.\n' + chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
    const shot4 = [`${lbPrefix} — SHOT 4: CINEMATIC DETAIL MACRO`, '', 'CREATIVE INTENT', `Artistic editorial detail macro shot highlighting craftsmanship, accessories and rich photographic textures.${hasMalePresence ? ' Solitary female model rule: zero secondary women.' : ''}`, '', 'TEXTURE & ACCENT FOCUS', `Close focal crop on signature accessories (${accDesc}), tactile texture of ${outfitDesc}, silhouette details of ${hairDesc}${veilLine}.`, '', 'LIGHTING & DEPTH OF FIELD', `Atmospheric shallow depth of field, creamy background blur. Lighting: ${lightDesc}. Color grade: ${gradeDesc}.`, '', 'SERIES HARMONY & REALISM', '• Consistent materials, color grade and lighting from the complete 4-shot series.', chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
    const allShots = [`${lbPrefix} — 4-SHOT EDITORIAL LOOKBOOK SERIES`, '', 'SERIES CONCEPT & CONTINUITY', `Capture the same adult woman across a coordinated 4-shot high-fashion editorial story (${intentContext}).`, `STRICT CONTINUITY: Identical identity from reference, exact same haircut (${hairDesc})${veilLine}, matching hair color (${hairCol}), consistent wardrobe (${outfitDesc}), and unified color grade (${gradeDesc}) across all four frames.${hasMalePresence ? ' Solitary female model rule: strictly zero secondary women in any frame.' : ''}`, '', '=== SHOT 1: BEAUTY CLOSE-UP PORTRAIT ===', `Tight macro headshot on hairstyle (${hairDesc})${veilLine}, natural skin texture, and ${hideEyes ? 'cascading front hair drape framing her veiled profile' : 'expressive eye contact with authentic skin pores'}. Finish: ${hairFin}. Makeup: ${makeupDesc}.`, '', '=== SHOT 2: 3/4 MEDIUM FASHION POSE ===', hasMalePresence ? `Medium torso crop. Garment: ${outfitDesc} (${outfitFitDesc}). Interaction: ${maleInterDesc}. Expression: ${exprDesc}.` : `Medium torso crop. Garment: ${outfitDesc} (${outfitFitDesc}). Pose: ${poseDesc}. Expression: ${exprDesc}. Hand detail: ${gestDesc}.`, '', '=== SHOT 3: FULL-LENGTH ENVIRONMENTAL SILHOUETTE ===', hasMalePresence ? `Head-to-toe wide composition in ${bgDesc}. Interaction: ${maleInterDesc}.` : `Head-to-toe wide composition in ${bgDesc}. Full outfit silhouette and dynamic motion.`, '', '=== SHOT 4: CINEMATIC DETAIL MACRO ===', `Artistic close-up accent on ${accDesc} and hair silhouette texture.`, '', 'LIGHTING, CAMERA & FINISH', `Lighting: ${lightDesc}. Camera angle & lens: ${val('angle')}, ${val('lens')}. Photography style: ${val('style')}. Color grade: ${gradeDesc}. Quality: ${qualDesc}. Aspect ratio: ${aspDesc}.`, '', (extraLines?.length ? 'ADDITIONAL STYLING DETAILS\n' + extraLines.join('\n') + '\n\n' : '') + 'IDENTITY & REALISM SAFEGUARDS', chkBlock, custNote, '', 'AVOID / NEGATIVE GUIDANCE', negsText].filter(Boolean).join('\n');
    return finalizeLbRes({ all: allShots, '1': shot1, '2': shot2, '3': shot3, '4': shot4 });
  }

  function renderShotTabs(ctx) {
    const tabsEl = document.getElementById('shotTabs');
    if (!tabsEl) return;
    const fmt = ctx.getLookbookFormat();
    const isLb = ctx.getLookbookMode();
    tabsEl.classList.toggle('hidden', !isLb);
    if (!isLb) return;
    const config = {
      campaign_4: [{ id: 'all', label: 'All 4 Shots' }, { id: '1', label: 'Shot 1 · Close-up' }, { id: '2', label: 'Shot 2 · 3/4 Pose' }, { id: '3', label: 'Shot 3 · Full Body' }, { id: '4', label: 'Shot 4 · Detail Macro' }],
      triptych_3: [{ id: 'all', label: 'All 3 Panels' }, { id: '1', label: 'Panel 1 · Beauty Profile' }, { id: '2', label: 'Panel 2 · 3/4 Kinetic' }, { id: '3', label: 'Panel 3 · Environmental' }],
      feature_5: [{ id: 'all', label: 'All 5 Shots' }, { id: '1', label: 'Shot 1 · Macro Headshot' }, { id: '2', label: 'Shot 2 · 1/2 Profile' }, { id: '3', label: 'Shot 3 · Full Silhouette' }, { id: '4', label: 'Shot 4 · Dynamic Turn' }, { id: '5', label: 'Shot 5 · Tactile Macro' }],
      contact_6: [{ id: 'all', label: 'All 6 Frames' }, { id: '1', label: 'Frame 1 · Setting Arrival' }, { id: '2', label: 'Frame 2 · Beauty Close-up' }, { id: '3', label: 'Frame 3 · 3/4 Pose' }, { id: '4', label: 'Frame 4 · Kinetic Turn' }, { id: '5', label: 'Frame 5 · Low Angle Full' }, { id: '6', label: 'Frame 6 · Candid Outtake' }]
    };
    const list = config[fmt] || config.campaign_4;
    if (!list.some(s => s.id === ctx.getActiveShot())) ctx.setActiveShot('all');
    const curShot = ctx.getActiveShot();
    const sig = `${isLb}|${fmt}|${curShot}`;
    if (sig === lastShotTabsSig && tabsEl.children.length > 0) return;
    lastShotTabsSig = sig;
    tabsEl.innerHTML = list.map(s => `<button type="button" class="shot-tab ${s.id === curShot ? 'active' : ''}" data-shot="${s.id}">${s.label}</button>`).join('')
      + (root.AfterglowHandoff ? `<button type="button" class="shot-tab" id="btnLbSendStoryboard" title="Send look to Storyboard Sequencer">↗ Storyboard</button><button type="button" class="shot-tab" id="btnLbSendVideo" title="Send look to Video Director">↗ Video</button>` : '');
    tabsEl.querySelectorAll('.shot-tab[data-shot]').forEach(tab => {
      tab.addEventListener('click', () => {
        ctx.setActiveShot(tab.dataset.shot);
        ctx.buildPrompt();
      });
    });
    tabsEl.querySelector('#btnLbSendStoryboard')?.addEventListener('click', () => root.AfterglowHandoff?.sendToStudio('storyboard.html'));
    tabsEl.querySelector('#btnLbSendVideo')?.addEventListener('click', () => root.AfterglowHandoff?.sendToStudio('video.html'));
  }

  function syncLookbookUi(ctx) {
    const isLb = ctx.getLookbookMode();
    document.getElementById('btnSingleMode')?.classList.toggle('active', !isLb);
    document.getElementById('btnLookbookMode')?.classList.toggle('active', isLb);
    const fmtBar = document.getElementById('lookbookFormatBar');
    if (fmtBar) {
      fmtBar.style.display = isLb ? 'flex' : 'none';
      const fmt = ctx.getLookbookFormat();
      fmtBar.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.format === fmt));
    }
    renderShotTabs(ctx);
  }

  const filterCat = (id, famField) => (opts, ctx) => {
    const c = ctx.values[famField]?.text;
    if (!c || c === 'all') return opts;
    const filtered = opts.filter(o => (o.cat && o.cat !== 'General' && o.cat !== 'all' ? o.cat === c : getItemCategory(id, o) === c));
    return filtered.length ? filtered : opts;
  };

  const extraFieldDefs = {
    fringe: { label: 'Fringe / bangs detail', section: 'look', opts: withAuto(fringeDetail), def: 0, fineTune: true },
    parting: { label: 'Hair parting', section: 'look', opts: withAuto(parting), def: 0, fineTune: true },
    hairVolume: { label: 'Hair volume / silhouette', section: 'look', opts: withAuto(hairVolume), def: 0, fineTune: true },
    hairAccessories: { label: 'Hair accessories', section: 'look', opts: withAuto(hairAccessories), def: 0, fineTune: true },
    hairTexture: { label: 'Hair texture pattern', section: 'look', opts: withAuto(hairTexture), def: 1, fineTune: true },
    hairColorTechnique: { label: 'Color technique', section: 'look', opts: withAuto(hairColorTechnique), def: 0, fineTune: true },
    ponyStyle: { label: 'Ponytail & updo styling', section: 'look', opts: withAuto(ponyStyle), def: 0, fineTune: true },
    hairLength: { label: 'Hair length', section: 'look', opts: withAuto(hairLength), def: 0, fineTune: true },

    neckline: { label: 'Neckline / collar', section: 'wardrobe', opts: withAuto(neckline), def: 0, fineTune: true },
    sleeves: { label: 'Sleeves / shoulder line', section: 'wardrobe', opts: withAuto(sleeves), def: 0, fineTune: true },
    fabric: { label: 'Fabric texture', section: 'wardrobe', opts: withAuto(fabric), def: 0, fineTune: true },
    palette: { label: 'Wardrobe color palette', section: 'wardrobe', opts: withAuto(palette), def: 0, fineTune: true },
    accentColors: { label: 'Accent color details', section: 'wardrobe', opts: withAuto(accentColors), def: 0, fineTune: true },
    garmentDetail: { label: 'Garment construction details', section: 'wardrobe', opts: withAuto(garmentDetail), def: 0, fineTune: true },
    footwear: { label: 'Footwear styling', section: 'wardrobe', opts: withAuto(footwear), def: 0, fineTune: true },
    layering: { label: 'Outer layers', section: 'wardrobe', opts: withAuto(layering), def: 0, fineTune: true },
    nailStyle: { label: 'Manicure / nails', section: 'wardrobe', opts: withAuto(nailStyle), def: 0, fineTune: true },
    lipLook: { label: 'Lip color / finish', section: 'wardrobe', opts: withAuto(lipLook), def: 0, fineTune: true },
    eyeLook: { label: 'Eye makeup detail', section: 'wardrobe', opts: withAuto(eyeLook), def: 0, fineTune: true },
    browStyle: { label: 'Brow styling', section: 'wardrobe', opts: withAuto(browStyle), def: 0, fineTune: true },
    complexion: { label: 'Complexion finish', section: 'wardrobe', opts: withAuto(complexion), def: 0, fineTune: true },
    styleEra: { label: 'Fashion era influence', section: 'wardrobe', opts: withAuto(styleEra), def: 0, fineTune: true },
    eyewear: { label: 'Eyewear', section: 'wardrobe', opts: withAuto(eyewear), def: 0, fineTune: true },
    bag: { label: 'Bag / carry', section: 'wardrobe', opts: withAuto(bag), def: 0, fineTune: true },

    stance: { label: 'Posture / stance', section: 'pose', opts: withAuto(stance), def: 0, fineTune: true },
    gaze: { label: 'Eye-line / gaze target', section: 'pose', opts: withAuto(gaze), def: 0, fineTune: true },
    motion: { label: 'Movement / timing', section: 'pose', opts: withAuto(motion), def: 0, fineTune: true },
    interaction: { label: 'Candid interaction', section: 'pose', opts: withAuto(interaction), def: 0, fineTune: true },
    shotEnergy: { label: 'Editorial energy', section: 'pose', opts: withAuto(shotEnergy), def: 0, fineTune: true },

    focusDetail: { label: 'Focus priority', section: 'camera', opts: withAuto(focusDetail), def: 0, fineTune: true },
    filmFeel: { label: 'Camera / film character', section: 'camera', opts: withAuto(filmFeel), def: 0, fineTune: true },
    cameraDistance: { label: 'Camera distance', section: 'camera', opts: withAuto(cameraDistance), def: 0, fineTune: true },
    blurControl: { label: 'Motion blur control', section: 'camera', opts: withAuto(blurControl), def: 0, fineTune: true },
    cropRules: { label: 'Cropping safeguards', section: 'camera', opts: withAuto(cropRules), def: 0, fineTune: true },

    setProps: { label: 'Props / set dressing', section: 'scene', opts: withAuto(setProps), def: 0, fineTune: true },
    timeOfDay: { label: 'Time of day', section: 'scene', opts: withAuto(timeOfDay), def: 0, fineTune: true },
    weather: { label: 'Outdoor atmosphere', section: 'scene', opts: withAuto(weather), def: 0, fineTune: true },
    depth: { label: 'Background depth', section: 'scene', opts: withAuto(depth), def: 0, fineTune: true },
    sceneActivity: { label: 'What is happening around her', section: 'scene', opts: withAuto(sceneActivity), def: 0, fineTune: true },
    photoTexture: { label: 'Photo texture finish', section: 'scene', opts: withAuto(photoTexture), def: 0, fineTune: true },
    locale: { label: 'City / region feel', section: 'scene', opts: withAuto(locale), def: 0, fineTune: true },
    season: { label: 'Season / occasion', section: 'scene', opts: withAuto(season), def: 0, fineTune: true }
  };

  const fields = {
    mode: { label: 'Reference workflow', section: 'look', opts: modeOpts, def: 0 },
    makeover: { label: 'Makeover moment', section: 'look', opts: makeoverOpts, def: 0 },
    hairCategory: { label: 'Haircut category', section: 'look', opts: HAIR_FAMILIES, def: 0, fineTune: true },
    hair: { label: 'Specific haircut', section: 'look', opts: hair, def: 0, filterCatField: 'hairCategory', filterOpts: filterCat('hair', 'hairCategory') },
    hairFaceCoverage: { label: '% of face behind hair (veil coverage)', section: 'look', opts: hairFaceCoverageOpts, def: 0 },
    faceObfuscMode: { label: 'Face concealment method', section: 'look', opts: faceObfuscModeOpts, def: 0, fineTune: true },
    hairColor: { label: 'Hair color', section: 'look', opts: hairColor, def: 0, fineTune: true },
    hairFinish: { label: 'Hair finish', section: 'look', opts: hairFinish, def: 0, fineTune: true },

    sideSweepSide: { label: 'Which shoulder hair is swept to', section: 'look', opts: sideSweepSideOpts, def: 0 },
    sideSweepFlip: { label: 'Root hair flip & crown lift', section: 'look', opts: sideSweepFlipOpts, def: 0 },
    sideSweepEnd: { label: 'Where side-swept hair ends', section: 'look', opts: sideSweepEndOpts, def: 0 },
    sideSweepFinish: { label: 'Side-swept finish (wet or dry)', section: 'look', opts: sideSweepFinishOpts, def: 0 },
    ponyTailFall: { label: 'Where ponytail falls (front / back)', section: 'look', opts: ponyTailFallOpts, def: 0 },
    ponyTailEnd: { label: 'Where ponytail ends', section: 'look', opts: ponyTailEndOpts, def: 0 },
    ponyBaseHeight: { label: 'Ponytail base height', section: 'look', opts: ponyBaseHeightOpts, def: 0 },
    ponyBaseWrap: { label: 'Ponytail base wrap & hardware', section: 'look', opts: ponyBaseWrapOpts, def: 0 },
    ponyTailStyle: { label: 'Ponytail tail texture & finish', section: 'look', opts: ponyTailStyleOpts, def: 0 },

    outfitCategory: { label: 'Wardrobe category', section: 'wardrobe', opts: OUTFIT_FAMILIES, def: 0, fineTune: true },
    outfit: { label: 'Specific outfit', section: 'wardrobe', opts: outfit, def: 0, filterCatField: 'outfitCategory', filterOpts: filterCat('outfit', 'outfitCategory') },
    topCategory: { label: 'Top piece category', section: 'wardrobe', opts: TOP_FAMILIES, def: 0, fineTune: true },
    topPiece: { label: 'Top garment & silhouette', section: 'wardrobe', opts: topPieces, def: 0, filterCatField: 'topCategory', filterOpts: filterCat('topPiece', 'topCategory') },
    bottomCategory: { label: 'Bottom piece category', section: 'wardrobe', opts: BOTTOM_FAMILIES, def: 0, fineTune: true },
    bottomPiece: { label: 'Bottom garment & denim style', section: 'wardrobe', opts: bottomPieces, def: 0, filterCatField: 'bottomCategory', filterOpts: filterCat('bottomPiece', 'bottomCategory') },
    midriffStyling: { label: 'Midriff & waistband styling', section: 'wardrobe', opts: midriffStylings, def: 0, fineTune: true },
    outfitFit: { label: 'Fabric and fit', section: 'wardrobe', opts: outfitFit, def: 0, fineTune: true },
    accessories: { label: 'Accessories', section: 'wardrobe', opts: accessories, def: 12 },
    makeup: { label: 'Makeup direction', section: 'wardrobe', opts: makeup, def: 0 },

    poseCategory: { label: 'Pose category', section: 'pose', opts: POSE_FAMILIES, def: 0, fineTune: true, isVisible: (ctx) => !ctx.values.malePresence || ctx.values.malePresence.text === 'solo' },
    pose: { label: 'Specific pose', section: 'pose', opts: pose, def: 0, filterCatField: 'poseCategory', filterOpts: filterCat('pose', 'poseCategory'), isVisible: (ctx) => !ctx.values.malePresence || ctx.values.malePresence.text === 'solo' },
    malePresence: { label: 'Male presence / Co-stars & crew', section: 'pose', opts: malePresenceOpts, def: 0 },
    maleInteraction: {
      label: 'Male colleague & crew interaction', section: 'pose', opts: maleInteractionOpts, def: 0,
      isVisible: (ctx) => ctx.values.malePresence && ctx.values.malePresence.text !== 'solo',
      filterOpts: (opts, ctx) => {
        const p = ctx.values.malePresence?.text || 'solo';
        if (p === 'solo') return opts;
        const m = opts.filter(o => o.cat === p);
        return m.length ? m : opts;
      }
    },
    expression: { label: 'Expression', section: 'pose', opts: expression, def: 0 },
    gesture: { label: 'Hand / gesture detail', section: 'pose', opts: gesture, def: 0, isVisible: (ctx) => !ctx.values.malePresence || ctx.values.malePresence.text === 'solo' },
    mood: { label: 'Overall attitude', section: 'pose', opts: mood, def: 0 },

    shotCategory: { label: 'Shot category', section: 'camera', opts: SHOT_FAMILIES, def: 0, fineTune: true },
    framing: { label: 'Specific framing', section: 'camera', opts: framing, def: 3, filterCatField: 'shotCategory', filterOpts: filterCat('framing', 'shotCategory') },
    angle: { label: 'Camera angle', section: 'camera', opts: angle, def: 0 },
    lens: { label: 'Lens / perspective', section: 'camera', opts: lens, def: 1 },
    composition: { label: 'Composition', section: 'camera', opts: composition, def: 2, fineTune: true },
    aspect: { label: 'Image ratio', section: 'camera', opts: aspect, def: 0 },

    sceneCategory: { label: 'Location category', section: 'scene', opts: SCENE_FAMILIES, def: 0, fineTune: true },
    background: { label: 'Specific location', section: 'scene', opts: background, def: 0, filterCatField: 'sceneCategory', filterOpts: filterCat('background', 'sceneCategory') },
    lightingCategory: { label: 'Lighting category', section: 'scene', opts: LIGHTING_FAMILIES, def: 0, fineTune: true },
    lighting: { label: 'Specific lighting', section: 'scene', opts: lighting, def: 0, filterCatField: 'lightingCategory', filterOpts: filterCat('lighting', 'lightingCategory') },
    placeDetail: { label: 'Granular architectural setting', section: 'scene', opts: placeDetail, def: 0, fineTune: true },
    style: { label: 'Photography style', section: 'scene', opts: style, def: 0 },
    grade: { label: 'Color grade', section: 'scene', opts: grade, def: 0, fineTune: true },
    quality: { label: 'Output quality', section: 'scene', opts: quality, def: 0, fineTune: true },

    ...extraFieldDefs
  };

  function generateStarterPresets() {
    const curatedSpecs = [
      { id: 'cur_flash', icon: '⚡', title: 'Direct-Flash Backstage', hair: /bob|shag|wolf|layer/i, outfit: /leather|black|denim|tank/i, background: /loft|whitewash|concrete|studio/i, lighting: /flash/i, style: /flash|candid|35mm/i },
      { id: 'cur_monsoon', icon: '🌧️', title: 'Monsoon Window Portrait', hair: /wave|curtain|layer|butterfly/i, outfit: /cardigan|knit|linen|cotton/i, background: /window|apartment|cafe|indian/i, lighting: /overcast|window|soft/i, style: /candid|documentary/i },
      { id: 'cur_golden', icon: '🌅', title: 'Golden-Hour Balcony', hair: /blowout|wave|layer|pony/i, outfit: /silk|satin|slip|halter|dress/i, background: /balcony|terrace|rooftop/i, lighting: /golden|sunset|rim/i, style: /editorial|lifestyle/i },
      { id: 'cur_minimal', icon: '◻', title: 'Minimalist White Cyc', hair: /sleek|bob|blunt|bun|low/i, outfit: /minimal|tailored|blazer|ivory|white/i, background: /white studio|seamless|cyclorama/i, lighting: /softbox|beauty|bright/i, style: /lookbook|editorial/i }
    ];
    const pickMatch = (fid, re) => fields[fid]?.opts?.find(o => o.text && re.test(o.label));
    const out = curatedSpecs.map(sp => {
      const set = {};
      ['hair', 'outfit', 'background', 'lighting', 'style'].forEach(k => {
        const m = pickMatch(k, sp[k]);
        if (m) set[k] = m;
      });
      return { id: sp.id, icon: sp.icon, title: sp.title, sub: [set.hair?.label || '', set.background?.label || ''].filter(Boolean).join(' · '), set };
    });
    for (let i = 0; i < 4; i++) out.push(genLook(fields));
    return out;
  }
  let activeStarterPresets = generateStarterPresets();

  let _psPoseOptsHtml = null;
  let _psExprOptsHtml = null;
  const _psPackOptsCache = new Map();
  let _psPackCountCache = new Map();

  function renderPsCollageDirector(wrap, ctx) {
    wrap.innerHTML = '';
    if (ctx.getOutputType() !== 'collage') {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = '';
    const isSingleMode = psCollageGridLayout === 'single';
    const psSingleLib = root.AfterglowSinglePacks?.photoshoot || { groups: [], packs: {} };
    if (isSingleMode) {
      const allKeys = Object.keys(psSingleLib.packs);
      if (!psSingleLib.packs[psSinglePack] && allKeys.length) psSinglePack = allKeys[0];
      const curSingleCat = psSingleLib.groups.some(g => g.id === psSingleCat) ? psSingleCat : 'all';
      if (psSingleCat !== curSingleCat) psSingleCat = curSingleCat;
      const matchesSingleSlice = (k) => {
        if (psSingleSlice === 'all') return true;
        const p = psSingleLib.packs[k];
        if (!p) return false;
        if (psSingleSlice === 'duo') return !!p.twoPerson;
        return p.slice === psSingleSlice;
      };
      const buildSingleOpts = () => {
        if (curSingleCat === 'all') {
          return psSingleLib.groups.map(g => {
            const opts = g.keys.filter(k => psSingleLib.packs[k] && matchesSingleSlice(k)).map(k => `<option value="${k}" ${psSinglePack === k ? 'selected' : ''}>${ctx.escapeHtml(psSingleLib.packs[k].label)}</option>`).join('');
            return opts ? `<optgroup label="${ctx.escapeHtml(g.label)}">${opts}</optgroup>` : '';
          }).join('');
        }
        const grp = psSingleLib.groups.find(g => g.id === curSingleCat) || psSingleLib.groups[0];
        return (grp?.keys || []).filter(k => psSingleLib.packs[k] && matchesSingleSlice(k)).map(k => `<option value="${k}" ${psSinglePack === k ? 'selected' : ''}>${ctx.escapeHtml(psSingleLib.packs[k].label)}</option>`).join('');
      };
      const singleMatchCount = allKeys.filter(k => {
        if (curSingleCat !== 'all') {
          const grp = psSingleLib.groups.find(g => g.id === curSingleCat);
          if (!grp || !grp.keys.includes(k)) return false;
        }
        return matchesSingleSlice(k);
      }).length;
      const activeSingle = psSingleLib.packs[psSinglePack];
      const card = document.createElement('div');
      card.className = 'collage-director-card';
      card.innerHTML = `
        <div class="collage-director-header">
          <div class="collage-director-title-group">
            <span class="collage-director-badge">🖼️ Single-Image Hero Pack (${allKeys.length} Packs)</span>
            <h4 class="collage-director-title">Curated Single-Image Photoshoot Scenes</h4>
            <p class="collage-director-subtitle">Dedicated single-frame hero packs organized by mood, editorial style, hair focus, and duo portraits.</p>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          ${[{ id: 'single', label: '🖼️ Single Image (1)' }, { id: '2x2', label: '2×2 Grid (4)' }, { id: '2x3', label: '2×3 Sheet (6)' }, { id: 'triptych', label: '1×3 Triptych (3)' }, { id: 'set', label: '4 Separate' }]
            .map(g => `<button type="button" class="btn btn-small ${psCollageGridLayout === g.id ? 'btn-primary' : 'btn-secondary'} ps-grid-layout-btn" data-grid="${g.id}">${g.label}</button>`).join('')}
        </div>
        <div class="ag-collage-chips" role="group" aria-label="Single-image pack filters">
          ${[{ id: 'all', lbl: `All (${allKeys.length})` }, { id: 'editorial', lbl: 'Editorial' }, { id: 'solo', lbl: 'Solo Mood' }, { id: 'lifestyle', lbl: 'Lifestyle' }, { id: 'hair', lbl: 'Hair Focus' }, { id: 'duo', lbl: '2-Person' }]
            .map(c => `<button type="button" class="ag-collage-chip ps-single-slice-chip ${psSingleSlice === c.id ? 'active' : ''}" data-slice="${c.id}">${c.lbl}</button>`).join('')}
        </div>
        <div class="ag-collage-controls">
          <div class="ag-collage-field">
            <label for="psSingleCatSelect">Single-Image Category</label>
            <div class="select-wrap">
              <select id="psSingleCatSelect" class="director-preset-select" aria-label="Single-Image Category Filter">
                <option value="all" ${curSingleCat === 'all' ? 'selected' : ''}>Show All (${allKeys.length})</option>
                ${psSingleLib.groups.map(g => `<option value="${g.id}" ${curSingleCat === g.id ? 'selected' : ''}>${ctx.escapeHtml(g.label)} (${g.keys.length})</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="ag-collage-field">
            <label for="psSinglePackSelect"><span>Hero Scene Pack</span><span>${singleMatchCount} matching · searchable</span></label>
            <div class="select-wrap"><select id="psSinglePackSelect" class="director-preset-select" aria-label="Single-Image Hero Pack">${buildSingleOpts()}</select></div>
          </div>
        </div>
        <div class="quadrant-card" style="margin-top:10px;">
          <div class="quadrant-header"><span class="quadrant-pin">Single Hero Frame</span><span class="quadrant-pos">${activeSingle?.twoPerson ? '2-Person Duo' : 'Full-Bleed Portrait'}</span></div>
          <div class="quadrant-desc" style="margin-bottom:8px;">${ctx.escapeHtml(activeSingle?.desc || '')}</div>
          <input type="text" class="ag-collage-forge-input" id="psSingleNoteInput" placeholder="Optional tweak to this single frame (e.g. softer light, tighter crop, warmer smile)…" value="${ctx.escapeHtml(psSingleNote)}" style="width:100%;">
        </div>
        <div class="collage-lock-toggles" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding:8px 10px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);font-size:12px;">
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageOverlapHairChk" ${psCollageOverlapHair ? 'checked' : ''}><span>✂️ Override Haircut</span></label>
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageOverlapOutfitChk" ${psCollageOverlapOutfit ? 'checked' : ''}><span>👗 Override Outfit</span></label>
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageOverlapGlassesChk" ${psCollageOverlapGlasses ? 'checked' : ''}><span>👓 Override Glasses</span></label>
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageHideBustChk" ${psCollageHideBust ? 'checked' : ''}><span>🚫 Hide Bust / Modest Above-Collarbone Crop</span></label>
        </div>
        ${(() => {
          const pills = [];
          if (psCollageOverlapHair && psCollagePresetHairKey !== 'keep') pills.push(`<span class="ag-ov-pill">✂️ Haircut → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_HAIRS?.[psCollagePresetHairKey]?.label || psCollagePresetHairKey)}</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="hair" aria-label="Turn off Haircut override">✕</button></span>`);
          if (psCollageOverlapOutfit && psCollagePresetOutfitKey !== 'keep') pills.push(`<span class="ag-ov-pill">👗 Outfit → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_OUTFITS?.[psCollagePresetOutfitKey]?.label || psCollagePresetOutfitKey)}</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="outfit" aria-label="Turn off Outfit override">✕</button></span>`);
          if (psCollageOverlapGlasses && psCollagePresetGlassesKey !== 'keep') pills.push(`<span class="ag-ov-pill">👓 Glasses → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_GLASSES?.[psCollagePresetGlassesKey]?.label || psCollagePresetGlassesKey)}</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="glasses" aria-label="Turn off Glasses override">✕</button></span>`);
          if (psCollageHideBust) pills.push(`<span class="ag-ov-pill">🚫 Hide Bust → <strong>ON</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="hideBust" aria-label="Turn off Hide Bust">✕</button></span>`);
          pills.push(`<span class="ag-ov-pill is-info">🎭 Pose &amp; Expression → <strong>Hero Pack</strong></span>`);
          return `<div class="ag-collage-overrides-strip" role="status"><span class="ag-ov-strip-label">⚡ Overrides earlier tabs:</span>${pills.join('')}</div>`;
        })()}
      `;
      wrap.appendChild(card);
      card.querySelectorAll('.ps-grid-layout-btn').forEach(btn => btn.addEventListener('click', () => {
        psCollageGridLayout = btn.dataset.grid;
        renderPsCollageDirector(wrap, ctx);
        ctx.buildPrompt();
      }));
      card.querySelectorAll('.ps-single-slice-chip').forEach(btn => btn.addEventListener('click', () => {
        psSingleSlice = btn.dataset.slice || 'all';
        psSingleCat = 'all';
        renderPsCollageDirector(wrap, ctx);
        ctx.save();
      }));
      card.querySelector('#psSingleCatSelect')?.addEventListener('change', e => {
        psSingleCat = e.target.value;
        const grp = psSingleLib.groups.find(g => g.id === psSingleCat);
        if (psSingleCat !== 'all' && grp && !grp.keys.includes(psSinglePack)) psSinglePack = grp.keys[0];
        renderPsCollageDirector(wrap, ctx);
        ctx.buildPrompt();
      });
      card.querySelector('#psSinglePackSelect')?.addEventListener('change', e => {
        psSinglePack = e.target.value;
        renderPsCollageDirector(wrap, ctx);
        ctx.buildPrompt();
      });
      card.querySelector('#psSingleNoteInput')?.addEventListener('input', e => { psSingleNote = e.target.value; ctx.buildPrompt(); });
      card.querySelector('#psCollageOverlapHairChk')?.addEventListener('change', e => { psCollageOverlapHair = !!e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
      card.querySelector('#psCollageOverlapOutfitChk')?.addEventListener('change', e => { psCollageOverlapOutfit = !!e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
      card.querySelector('#psCollageOverlapGlassesChk')?.addEventListener('change', e => { psCollageOverlapGlasses = !!e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
      card.querySelector('#psCollageHideBustChk')?.addEventListener('change', e => { psCollageHideBust = !!e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
      card.querySelectorAll('.ag-ov-pill-x[data-ps-clear-ov]').forEach(btn => btn.addEventListener('click', () => {
        const k = btn.dataset.psClearOv;
        if (k === 'hair') psCollageOverlapHair = false;
        else if (k === 'outfit') psCollageOverlapOutfit = false;
        else if (k === 'glasses') psCollageOverlapGlasses = false;
        else if (k === 'hideBust') psCollageHideBust = false;
        renderPsCollageDirector(wrap, ctx);
        ctx.buildPrompt();
      }));
      return;
    }
    const panelCount = psCollageGridLayout === '2x3' ? 6 : (psCollageGridLayout === 'triptych' ? 3 : 4);
    const panelPositions = psCollageGridLayout === '2x3'
      ? ['Top-Left', 'Top-Center', 'Top-Right', 'Bottom-Left', 'Bottom-Center', 'Bottom-Right']
      : (psCollageGridLayout === 'triptych' ? ['Left Panel', 'Center Panel', 'Right Panel'] : ['Top-Left', 'Top-Right', 'Bottom-Left', 'Bottom-Right']);
    const packGroups = [
      { id: 'auto_custom', label: '⚙️ Auto & Custom', keys: ['auto', 'custom'] },
      { id: 'editorial_studio', label: '🖤 High-Fashion & Studio (2×2)', keys: ['ps_ed_parisian_staircase', 'ps_ed_monochrome_silver', 'ps_ed_direct_flash_backstage', 'ps_ed_sculpted_shadow', 'ps_ed_color_gel_studio', 'ps_ed_tailored_suit_power', 'ps_ed_silk_scarf_wind', 'ps_ed_bw_profile_series', ...(PS_MATRIX_KEY_MAP.editorial_studio || [])] },
      { id: 'heritage_festive', label: '🥻 Heritage, Festive & Cultural (2×2)', keys: ['ps_her_saree_pallu', 'ps_her_jhumka_glow', 'ps_her_haveli_golden', 'ps_her_monsoon_chai', 'ps_her_festive_diya', 'ps_her_indowestern_fusion', ...(PS_MATRIX_KEY_MAP.heritage_festive || [])] },
      { id: 'travel_street', label: '✈️ Travel, Streets & Culture (2×2)', keys: ['ps_trv_airport_jetset', 'ps_trv_night_market', 'ps_trv_train_window', 'ps_trv_bookshop_aisle', 'ps_trv_rooftop_city', 'ps_trv_art_gallery', ...(PS_MATRIX_KEY_MAP.travel_street || [])] },
      { id: 'fitness_reset', label: '🧘 Fitness, Spa & Morning Reset (2×2)', keys: ['ps_fit_pilates_loft', 'ps_fit_robe_steam', 'ps_fit_balcony_yoga', 'ps_fit_skincare_ritual', ...(PS_MATRIX_KEY_MAP.fitness_reset || [])] },
      { id: 'seductive', label: '🔥 Seductive & Flirty (2×2)', keys: ['casual_seductive', 'playful_wink', 'over_shoulder_tease', 'glasses_flirty', 'date_night_ready', 'editorial_close_portraits', 'silk_slip_seduction', 'lip_bite_mirror_tease', 'velvet_couch_allure', 'off_shoulder_glamour', 'ps_seductive_strap_tease', 'ps_seductive_chin_hand', 'ps_seductive_afterdark', 'ps_seductive_hair_play', 'ps_seductive_close_lash', ...(PS_MATRIX_KEY_MAP.seductive || [])] },
      { id: 'indoor_life', label: '🏠 Indoor, Bedroom & Lifestyle (2×2)', keys: ['indian_bedroom_selfie_quartet', 'bedroom_candid', 'couch_lounging_sultry', 'mirror_selfie_tease', 'elevator_mirror_selfie', 'window_light_soft', 'morning_golden_selfie', 'fresh_tousled_vibe', 'coy_shy_smile', 'cafe_table_candid', 'car_golden_hour', 'ps_lifestyle_balcony_coffee', 'ps_lifestyle_book_nook', 'ps_lifestyle_golden_walk', 'ps_lifestyle_rainy_window', 'ps_lifestyle_staircase_editorial', ...(PS_MATRIX_KEY_MAP.indoor_life || [])] },
      { id: 'two_person', label: '👥 2-Person: Couple & Duo (2×2)', keys: ['ps_duo_couple_couch_2x2', 'ps_duo_balcony_sunset_2x2', 'ps_duo_cafe_date_2x2', 'ps_duo_mirror_glam_2x2', 'ps_duo_kitchen_morning_2x2', 'ps_duo_car_roadtrip_2x2', 'ps_duo_rain_umbrella_2x2', 'ps_duo_afterdark_lounge_2x2', 'ps_duo_staircase_editorial_2x2', 'ps_duo_studio_flash_2x2', ...(PS_MATRIX_KEY_MAP.two_person || [])] },
      { id: 'six_panel', label: '🎞️ 6-Panel Contact & Story (2×3)', keys: ['six_panel_candid', 'six_panel_flirty_mix', 'six_panel_bedroom_story', 'six_panel_hair_showcase', 'balcony_breeze_six', 'six_panel_sultry_glaze', 'six_panel_wink_and_tease', 'ps_six_golden_window', 'ps_six_mirror_glam', 'ps_six_cafe_afternoon', 'ps_six_evening_velvet', 'ps_six_car_roadtrip', 'ps_six_monochrome_mood', 'ps_six_morning_sheets', 'ps_six_glasses_editorial', 'ps_six_fashion_week_backstage', 'ps_six_heritage_palace', 'ps_six_monsoon_street', 'ps_six_direct_flash_night', 'ps_six_color_gel_proof', 'ps_six_minimal_cyc', ...(PS_MATRIX_KEY_MAP.six_panel || [])] },
      { id: 'two_person_six', label: '💕 2-Person: 6-Panel Story (2×3)', keys: ['ps_duo_six_date_night', 'ps_duo_six_weekend_home', 'ps_duo_six_editorial_chemistry', 'ps_duo_six_golden_rooftop', 'ps_duo_six_studio_portrait', 'ps_duo_six_monsoon_walk', ...(PS_MATRIX_KEY_MAP.two_person_six || [])] },
      { id: 'triptych', label: '🎬 1×3 Triptych Series (3 Panels)', keys: ['ps_trip_solo_glance', 'ps_trip_solo_hair_play', 'ps_trip_solo_evening', 'ps_trip_solo_cafelight', 'ps_trip_duo_embrace', 'ps_trip_duo_date', 'ps_trip_duo_golden', 'ps_trip_duo_studio', 'ps_trip_monochrome_shadow', 'ps_trip_saree_motion', 'ps_trip_flash_candid', 'ps_trip_rain_window', 'ps_trip_studio_wind', 'ps_trip_heritage_arch', ...(PS_MATRIX_KEY_MAP.triptych_expanded || []), ...(PS_MATRIX_KEY_MAP.triptych || [])] },
      { id: 'seasons_weather', label: '🌤️ Seasons, Weather & Light (2×2)', keys: PS_MATRIX_KEY_MAP.seasons_weather || [] },
      { id: 'eras_film', label: '🎞️ Eras, Film Stocks & Aesthetics (2×2)', keys: PS_MATRIX_KEY_MAP.eras_film || [] },
      { id: 'wardrobe_focus', label: '👗 Wardrobe & Styling Focus (2×2)', keys: PS_MATRIX_KEY_MAP.wardrobe_focus || [] },
      { id: 'hair_showcase', label: '💇‍♀️ Haircut & Texture Showcase (2×2)', keys: PS_MATRIX_KEY_MAP.hair_showcase || [] },
      { id: 'locations_sets', label: '📍 Iconic Locations & Sets (2×2)', keys: PS_MATRIX_KEY_MAP.locations_sets || [] },
      { id: 'six_expanded', label: '🎞️ 6-Panel Theme Contact Rolls (2×3)', keys: PS_MATRIX_KEY_MAP.six_expanded || [] },
      { id: 'duo_expanded', label: '💕 2-Person: Expanded Duo Stories (2×2)', keys: PS_MATRIX_KEY_MAP.duo_expanded || [] },
      { id: 'pose_sultry', label: '🔥 Flirty & Teasing Pose Archetypes (2×2)', keys: PS_MATRIX_KEY_MAP.pose_sultry || [] },
      { id: 'pose_hair_play', label: '💇‍♀️ Hair-Play & Movement Poses (2×2)', keys: PS_MATRIX_KEY_MAP.pose_hair_play || [] },
      { id: 'pose_expressions', label: '🎭 Expression & Emotion Arcs (2×2)', keys: PS_MATRIX_KEY_MAP.pose_expressions || [] },
      { id: 'pose_angles', label: '📸 Camera Angles & Framing Styles (2×2)', keys: PS_MATRIX_KEY_MAP.pose_angles || [] },
      { id: 'pose_postures', label: '🪑 Postures, Seated, Floor & Gestures (2×2)', keys: PS_MATRIX_KEY_MAP.pose_postures || [] },
      { id: 'pose_duo_types', label: '💕 Couple Interaction Archetypes (2×2)', keys: PS_MATRIX_KEY_MAP.pose_duo_types || [] },
      { id: 'pose_triptychs', label: '🎬 1×3 Pose-Transition Triptychs (3 Panels)', keys: PS_MATRIX_KEY_MAP.pose_triptychs || [] },
      { id: 'pose_sheets', label: '🎞️ 2×3 Expression & Angle Sheets (6 Panels)', keys: PS_MATRIX_KEY_MAP.pose_sheets || [] },
      { id: 'hair_light_matrix', label: '💇‍♀️ Haircut × Lighting Matrix (2×2)', keys: PS_MATRIX_KEY_MAP.hair_light_matrix || [] },
      { id: 'style_decades', label: '👗 Fashion & Decade Styling (2×2)', keys: PS_MATRIX_KEY_MAP.style_decades || [] },
      { id: 'avant_garde', label: '🎨 Fine-Art & Lighting Concepts (2×2)', keys: PS_MATRIX_KEY_MAP.avant_garde || [] },
      { id: 'festive_bridal', label: '💍 Bridal, Festive & Cultural Editorial (2×2)', keys: PS_MATRIX_KEY_MAP.festive_bridal || [] },
      { id: 'office_nightlife', label: '🥂 Power Office, Street & Nightlife (2×2)', keys: PS_MATRIX_KEY_MAP.office_nightlife || [] },
      { id: 'wellness_travel', label: '✈️ Wellness, Travel & Creative Life (2×2)', keys: PS_MATRIX_KEY_MAP.wellness_travel || [] },
      { id: 'extra_triptychs_six', label: '🎞️ Extra Triptychs & 6-Panel Contact Rolls', keys: PS_MATRIX_KEY_MAP.extra_triptychs_six || [] },
      { id: 'haircut_editorial_2x2', label: '💇‍♀️ Haircut Editorial Series (2×2)', keys: PS_MATRIX_KEY_MAP.haircut_editorial_2x2 || [] },
      { id: 'fashion_wardrobe_2x2', label: '👗 Fashion & Wardrobe Lookbooks (2×2)', keys: PS_MATRIX_KEY_MAP.fashion_wardrobe_2x2 || [] },
      { id: 'seasons_holidays_2x2', label: '🌤️ Seasons, Weather & Hours (2×2)', keys: PS_MATRIX_KEY_MAP.seasons_holidays_2x2 || [] },
      { id: 'camera_film_styles_2x2', label: '📷 Camera, Lens & Film Stocks (2×2)', keys: PS_MATRIX_KEY_MAP.camera_film_styles_2x2 || [] },
      { id: 'more_duo_stories_2x2', label: '👥 2-Person: More Couple Stories (2×2)', keys: PS_MATRIX_KEY_MAP.more_duo_stories_2x2 || [] },
      { id: 'more_trips_and_six', label: '🎞️ Mega Triptych & 6-Panel Library', keys: PS_MATRIX_KEY_MAP.more_trips_and_six || [] },
      ...PS_EXTRA_GROUPS
    ];
    const curCatId = packGroups.some(g => g.id === psCollageCat) ? psCollageCat : 'all';
    if (psCollageCat !== curCatId) psCollageCat = curCatId;

    const categorizeOpt = (arr, groups, classifyFn) => {
      const buckets = groups.map(g => ({ label: g, items: [] }));
      arr.forEach((o, idx) => { (buckets[classifyFn(o, idx)] || buckets[buckets.length - 1]).items.push({ o, idx }); });
      return buckets.filter(b => b.items.length > 0).map(b =>
        `<optgroup label="${ctx.escapeHtml(b.label)}">${b.items.map(({ o, idx }) => `<option value="${idx}">${ctx.escapeHtml(o.label)}</option>`).join('')}</optgroup>`
      ).join('');
    };
    if (!_psPoseOptsHtml) {
      _psPoseOptsHtml = categorizeOpt(pose, ['🔥 Casual Seductive & Candid', '💇‍♀️ Hair & Face Framing', '🪑 Seated & Leaning', '✨ Editorial, Standing & Motion'], (o) => {
        const s = (o.label || '').toLowerCase();
        if (/collarbone|knuckles|nudged forward|wink|arch|3\/4 sideways|leaning slightly forward|lip|teas|flirt|sultry|coy|smirk|strap|playful/.test(s)) return 0;
        if (/hair|chin|earring|neckline|collar|bracelet|tuck|temple|neck|shoulder glance/.test(s)) return 1;
        if (/seat|sit|stool|chair|lean|wall|table|window|floor|couch|sofa|bed|kneel|crouch/.test(s)) return 2;
        return 3;
      });
    }
    if (!_psExprOptsHtml) {
      _psExprOptsHtml = categorizeOpt(expression, ['🔥 Flirty, Sultry & Playful', '😊 Warm, Candid & Smiling', '✨ Editorial, Poised & Dreamy'], (o) => {
        const s = (o.label || '').toLowerCase();
        if (/wink|coy|sultry|alluring|lip-bite|flirty|pout|smirk|mischievous|eyebrow|playful|enigmatic|half-lidded/.test(s)) return 0;
        if (/smile|laugh|grin|happiness|warm|shy amused/.test(s)) return 1;
        return 2;
      });
    }

    const cleanCatLabel = (lbl) => String(lbl || '').replace(/\s*\(\d+\s*(?:Arcs?|Panels?)\)\s*$/i, '').replace(/\s*\((?:2×2|2×3|1×3|3 Panels|4 Panels|6 Panels)\)\s*$/i, '').trim();
    const matchesSlice = (k) => {
      if (psQuickSlice === 'all') return true;
      const p = COLLAGE_POSE_PACKS[k];
      if (!p) return false;
      const n = p.panels?.length || 0;
      if (psQuickSlice === 'triptych') return n === 3 || /^(?:ps_trip_|pst_|pspt_|psagt_|pssdt_)/.test(k);
      if (psQuickSlice === '2x3') return n === 6 || /^(?:six_panel_|ps_six_|pss_|psps_|psags_|pssds_|ps_duo_six_|balcony_breeze_six)/.test(k);
      if (psQuickSlice === '2x2') return n === 4 && !/^(?:six_panel_|ps_six_|pss_|psps_|psags_|pssds_|ps_duo_six_|balcony_breeze_six)/.test(k);
      if (psQuickSlice === 'duo') return !!p.twoPerson;
      if (psQuickSlice === 'solo') return !p.twoPerson && k !== 'auto' && k !== 'custom';
      return true;
    };
    const packCacheKey = `${curCatId}|${psQuickSlice}`;
    const getPackSelectOpts = () => {
      if (_psPackOptsCache.has(packCacheKey)) return _psPackOptsCache.get(packCacheKey);
      let html = '';
      let count = 0;
      if (curCatId === 'all') {
        const used = new Set();
        html = packGroups.map(g => {
          const keys = g.keys.filter(k => COLLAGE_POSE_PACKS[k] && matchesSlice(k));
          count += keys.length;
          const opts = keys.map(k => {
            used.add(k);
            return `<option value="${k}">${ctx.escapeHtml(COLLAGE_POSE_PACKS[k].label.replace(/\s*\([^)]*→[^)]*\)\s*/g, '').trim())}</option>`;
          }).join('');
          return opts ? `<optgroup label="${ctx.escapeHtml(cleanCatLabel(g.label))}">${opts}</optgroup>` : '';
        }).join('');
        const rest = Object.keys(COLLAGE_POSE_PACKS).filter(k => !used.has(k) && matchesSlice(k));
        count += rest.length;
        html += rest.length ? `<optgroup label="More Packs">${rest.map(k => `<option value="${k}">${ctx.escapeHtml(COLLAGE_POSE_PACKS[k].label)}</option>`).join('')}</optgroup>` : '';
      } else {
        const grp = packGroups.find(g => g.id === curCatId) || packGroups[0];
        const keys = grp.keys.filter(k => COLLAGE_POSE_PACKS[k] && matchesSlice(k));
        count = keys.length;
        html = keys.map(k => `<option value="${k}">${ctx.escapeHtml(COLLAGE_POSE_PACKS[k].label.replace(/\s*\([^)]*→[^)]*\)\s*/g, '').trim())}</option>`).join('');
      }
      _psPackOptsCache.set(packCacheKey, html);
      _psPackCountCache.set(packCacheKey, count);
      return html;
    };
    const packSelectHtml = getPackSelectOpts();
    const sliceCount = _psPackCountCache.get(packCacheKey) || 0;

    const readMixes = () => {
      if (root.AfterglowVault?.getPoseMixes) return root.AfterglowVault.getPoseMixes();
      try { const m = JSON.parse(localStorage.getItem('afterglow-saved-pose-mixes-v1') || '[]'); return Array.isArray(m) ? m : []; } catch (e) { return []; }
    };
    const writeMixes = (mixes) => {
      if (root.AfterglowVault?.savePoseMixes) return root.AfterglowVault.savePoseMixes(mixes);
      try { localStorage.setItem('afterglow-saved-pose-mixes-v1', JSON.stringify(mixes.slice(0, 24))); } catch (e) {}
    };

    let savedMixesHtml = '';
    const mixes = readMixes();
    if (Array.isArray(mixes) && mixes.length) {
      savedMixesHtml = `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;"><span style="font-size:11px;font-weight:700;color:var(--muted);">Saved Mixes (Vault-backed):</span>${mixes.map((m, mi) => `<span style="display:inline-flex;align-items:center;gap:4px;background:var(--surface);border:1px solid var(--border);border-radius:4px;padding:2px 6px;font-size:11px;"><button type="button" class="ps-load-mix" data-mix="${mi}" style="background:none;border:none;padding:0;font-weight:650;color:var(--accent);">${ctx.escapeHtml(m.name)}</button><button type="button" class="ps-del-mix" data-mix="${mi}" style="background:none;border:none;padding:0;color:var(--muted);" title="Delete">✕</button></span>`).join('')}</div>`;
    }

    const card = document.createElement('div');
    card.className = 'collage-director-card';
    const curPsPackObj = COLLAGE_POSE_PACKS[psCollagePack];
    const showPsCapeToggle = !!(root.AfterglowCollages?.isHairCuttingText?.([
      psCollagePack, curPsPackObj?.label || '', ...(curPsPackObj?.panels || []), ...(psForgedPanels || [])
    ].join(' ')) || /barber|salon|groom/i.test(ctx.val('background') || '') || /groom/i.test(ctx.val('maleInteraction') || ''));
    card.innerHTML = `
      <div class="collage-director-header">
        <div class="collage-director-title-group">
          <span class="collage-director-badge">✨ Collage Pose Director (${panelCount} Panels)</span>
          <h4 class="collage-director-title">Mix &amp; Match Per-Panel Poses and Expressions</h4>
          <p class="collage-director-subtitle">Start from a curated pose pack or customize each panel's pose &amp; expression individually.</p>
        </div>
        <div class="collage-director-actions ag-director-toolbar">
          <select id="psSmartArcMood" aria-label="Smart Arc Mood">
            <option value="any">Any Mood</option>
            <option value="seductive">Seductive / Flirty</option>
            <option value="editorial">Editorial / Poised</option>
            <option value="candid">Candid / Warm</option>
            <option value="hair">Hair / Framing</option>
            <option value="seated">Seated / Lounge</option>
          </select>
          <button type="button" class="btn-director-sync" id="btnPsSmartArc">⚡ Smart Arc</button>
          <button type="button" class="btn-director-sync" id="btnShufflePsPanels">🎲 Shuffle</button>
          <button type="button" class="btn-director-sync" id="btnSavePoseMix">💾 Save Mix</button>
        </div>
      </div>
      ${savedMixesHtml}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        ${[{ id: 'single', label: '🖼️ Single Image (1)' }, { id: '2x2', label: '2×2 Grid (4)' }, { id: '2x3', label: '2×3 Sheet (6)' }, { id: 'triptych', label: '1×3 Triptych (3)' }, { id: 'set', label: '4 Separate' }]
          .map(g => `<button type="button" class="btn btn-small ${psCollageGridLayout === g.id ? 'btn-primary' : 'btn-secondary'} ps-grid-layout-btn" data-grid="${g.id}">${g.label}</button>`).join('')}
      </div>
      <div class="ag-collage-forge">
        <div class="ag-collage-forge-label"><span>∞ Custom Pose / Vibe Sequence</span><span>Generates ${panelCount} ordered panels</span></div>
        <div class="ag-collage-forge-row">
          <input type="text" class="ag-collage-forge-input" id="psForgePoseInput" placeholder="Describe ANY pose, vibe, expression, or angle (e.g. shy-to-bold hair flip, low-angle wink)…" value="${ctx.escapeHtml(psCustomStyleNote)}">
          <select class="ag-collage-forge-select" id="psForgePoseArc" aria-label="Custom Pose Arc">
            <option value="progression">Subtle → Bold</option>
            <option value="angles">Angle Ladder</option>
            <option value="expressions">Expression Shifts</option>
            <option value="hair_motion">Hair-Play &amp; Motion</option>
            <option value="intimate">Flirty / Teasing</option>
            <option value="duo">2-Person Duo</option>
          </select>
          <button type="button" class="btn btn-primary btn-small" id="btnPsForgePose">✨ Forge</button>
          ${psForgedPanels ? `<button type="button" class="btn btn-quiet btn-small" id="btnPsClearPoseForge" title="Clear custom sequence">✕</button>` : ''}
        </div>
      </div>
      <div class="ag-collage-chips" role="group" aria-label="Quick pack filters">
        ${[{ id: 'all', lbl: `All (${Object.keys(COLLAGE_POSE_PACKS).length})` }, { id: '2x2', lbl: '2×2 Grids' }, { id: 'triptych', lbl: '1×3 Triptychs' }, { id: '2x3', lbl: '2×3 Sheets' }, { id: 'solo', lbl: 'Solo' }, { id: 'duo', lbl: '2-Person' }]
          .map(c => `<button type="button" class="ag-collage-chip ps-slice-chip ${psQuickSlice === c.id ? 'active' : ''}" data-slice="${c.id}">${c.lbl}</button>`).join('')}
      </div>
      <div class="ag-collage-controls">
        <div class="ag-collage-field">
          <label for="psCollageCatSelect">Category Filter</label>
          <div class="select-wrap">
            <select id="psCollageCatSelect" class="director-preset-select" aria-label="Collage Pack Filter">
              <option value="all" ${curCatId === 'all' ? 'selected' : ''}>Show All (${Object.keys(COLLAGE_POSE_PACKS).length})</option>
              ${packGroups.map(g => `<option value="${g.id}" ${curCatId === g.id ? 'selected' : ''}>${ctx.escapeHtml(cleanCatLabel(g.label))} (${g.keys.filter(k => COLLAGE_POSE_PACKS[k]).length})</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="ag-collage-field">
          <label for="psCollagePackSelect"><span>Pose Pack</span><span>${sliceCount} matching · searchable</span></label>
          <div class="select-wrap"><select id="psCollagePackSelect" class="director-preset-select" aria-label="Collage Pose Pack">${packSelectHtml}</select></div>
        </div>
      </div>
      <div class="collage-lock-toggles" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding:8px 10px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);font-size:12px;">
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageLockHairChk" ${psCollageLockHair ? 'checked' : ''}><span>💇‍♀️ Same Haircut Across All Panels</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageLockOutfitChk" ${psCollageLockOutfit ? 'checked' : ''}><span>👗 Same Outfit Across All Panels</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageOverlapHairChk" ${psCollageOverlapHair ? 'checked' : ''}><span>✂️ Override Haircut</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageOverlapOutfitChk" ${psCollageOverlapOutfit ? 'checked' : ''}><span>👗 Override Outfit</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageOverlapGlassesChk" ${psCollageOverlapGlasses ? 'checked' : ''}><span>👓 Override Glasses</span></label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageHideBustChk" ${psCollageHideBust ? 'checked' : ''}><span>🚫 Hide Bust / Modest Above-Collarbone Crop</span></label>
        ${showPsCapeToggle ? `<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="psCollageCapeChk" ${!psCollageNoCape ? 'checked' : ''}><span>💈 Cutting Cape (${psCollageNoCape ? 'OFF — Hair on Clothes' : 'ON'})</span></label>` : ''}
        ${showPsCapeToggle ? `<span class="ag-collage-posture-seg" style="display:inline-flex;align-items:center;gap:4px;"><button type="button" class="btn btn-small ${!psCollageStanding ? 'btn-primary' : 'btn-secondary'}" id="psCollageSitBtn" aria-pressed="${!psCollageStanding}">🪑 Sitting</button><button type="button" class="btn btn-small ${psCollageStanding ? 'btn-primary' : 'btn-secondary'}" id="psCollageStandBtn" aria-pressed="${psCollageStanding}">🧍 Standing</button></span>` : ''}
      </div>
      ${(() => {
        const pills = [];
        if (psCollageOverlapHair && psCollagePresetHairKey !== 'keep') pills.push(`<span class="ag-ov-pill">✂️ Haircut → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_HAIRS?.[psCollagePresetHairKey]?.label || psCollagePresetHairKey)}</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="hair" aria-label="Turn off Haircut override">✕</button></span>`);
        if (psCollageOverlapOutfit && psCollagePresetOutfitKey !== 'keep') pills.push(`<span class="ag-ov-pill">👗 Outfit → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_OUTFITS?.[psCollagePresetOutfitKey]?.label || psCollagePresetOutfitKey)}</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="outfit" aria-label="Turn off Outfit override">✕</button></span>`);
        if (psCollageOverlapGlasses && psCollagePresetGlassesKey !== 'keep') pills.push(`<span class="ag-ov-pill">👓 Glasses → <strong>${ctx.escapeHtml(COLLAGE_UPLOADED_GLASSES?.[psCollagePresetGlassesKey]?.label || psCollagePresetGlassesKey)}</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="glasses" aria-label="Turn off Glasses override">✕</button></span>`);
        if (psCollageHideBust) pills.push(`<span class="ag-ov-pill">🚫 Hide Bust → <strong>ON</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="hideBust" aria-label="Turn off Hide Bust">✕</button></span>`);
        if (showPsCapeToggle && psCollageNoCape) pills.push(`<span class="ag-ov-pill">💈 Cape → <strong>OFF</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="noCape" aria-label="Re-enable Cutting Cape">✕</button></span>`);
        if (showPsCapeToggle && psCollageStanding) pills.push(`<span class="ag-ov-pill">🧍 Posture → <strong>Standing</strong> <button type="button" class="ag-ov-pill-x" data-ps-clear-ov="standing" aria-label="Switch back to Sitting">✕</button></span>`);
        if (psCollagePack !== 'auto') pills.push(`<span class="ag-ov-pill is-info">🎭 Pose &amp; Expression → <strong>Panel-driven</strong></span>`);
        return pills.length ? `<div class="ag-collage-overrides-strip" role="status"><span class="ag-ov-strip-label">⚡ Overrides earlier tabs:</span>${pills.join('')}</div>` : '';
      })()}
      ${(psCollageOverlapHair || psCollageOverlapOutfit || psCollageOverlapGlasses) && COLLAGE_UPLOADED_HAIRS ? `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;">
          ${psCollageOverlapHair ? `<div><label for="psCollageUploadedHairSelect" class="sb-label">Uploaded Haircut:</label><div class="select-wrap"><select id="psCollageUploadedHairSelect" class="director-preset-select">${Object.entries(COLLAGE_UPLOADED_HAIRS).map(([k, v]) => `<option value="${k}" ${psCollagePresetHairKey === k ? 'selected' : ''}>${ctx.escapeHtml(v.label)}</option>`).join('')}</select></div></div>` : ''}
          ${psCollageOverlapOutfit ? `<div><label for="psCollageUploadedOutfitSelect" class="sb-label">Uploaded Outfit:</label><div class="select-wrap"><select id="psCollageUploadedOutfitSelect" class="director-preset-select">${Object.entries(COLLAGE_UPLOADED_OUTFITS).map(([k, v]) => `<option value="${k}" ${psCollagePresetOutfitKey === k ? 'selected' : ''}>${ctx.escapeHtml(v.label)}</option>`).join('')}</select></div></div>` : ''}
          ${psCollageOverlapGlasses ? `<div><label for="psCollageUploadedGlassesSelect" class="sb-label">Glasses / Eyewear:</label><div class="select-wrap"><select id="psCollageUploadedGlassesSelect" class="director-preset-select">${Object.entries(COLLAGE_UPLOADED_GLASSES).map(([k, v]) => `<option value="${k}" ${psCollagePresetGlassesKey === k ? 'selected' : ''}>${ctx.escapeHtml(v.label)}</option>`).join('')}</select></div></div>` : ''}
        </div>` : ''}
      ${psCollagePack !== 'auto' ? `
        <div class="collage-quadrants-grid" style="margin-top:12px;">
          ${Array.from({ length: panelCount }, (_, i) => {
            return `<div class="quadrant-card"><div class="quadrant-header"><span class="quadrant-pin">Panel ${i + 1}</span><span class="quadrant-pos">${panelPositions[i] || ''}</span></div><div class="select-wrap" style="margin-bottom:6px;"><select id="psPanelPose${i}" class="quadrant-select ps-panel-pose" data-panel="${i}">${_psPoseOptsHtml}</select></div><div class="select-wrap"><select id="psPanelExpr${i}" class="quadrant-select ps-panel-expr" data-panel="${i}">${_psExprOptsHtml}</select></div></div>`;
          }).join('')}
        </div>` : '<div class="quadrant-desc" style="margin-top:8px;">Using the single Pose &amp; Expression selected in <strong>Pose &amp; attitude</strong> across the grid. Choose a Pose Pack or ✦ Custom above to mix &amp; match per panel.</div>'}
    `;
    wrap.appendChild(card);

    const _mountedPackSel = card.querySelector('#psCollagePackSelect');
    if (_mountedPackSel) _mountedPackSel.value = psCollagePack;
    if (psCollagePack !== 'auto') {
      for (let i = 0; i < panelCount; i++) {
        const pState = psCustomPanels[i] || { poseIdx: 0, exprIdx: 0 };
        const psEl = card.querySelector(`#psPanelPose${i}`);
        if (psEl) psEl.value = String(pState.poseIdx);
        const exEl = card.querySelector(`#psPanelExpr${i}`);
        if (exEl) exEl.value = String(pState.exprIdx);
      }
    }

    card.querySelector('#psCollageCatSelect')?.addEventListener('change', e => {
      const nextCat = e.target.value;
      psCollageCat = nextCat;
      const grp = packGroups.find(g => g.id === nextCat);
      if (nextCat !== 'all' && grp && !grp.keys.includes(psCollagePack)) {
        psCollagePack = grp.keys[0];
        if (psCollagePack !== 'auto' && psCollagePack !== 'custom') syncPsCustomPanelsFromPack(psCollagePack);
      }
      renderPsCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    });
    card.querySelector('#psForgePoseInput')?.addEventListener('input', e => { psCustomStyleNote = e.target.value; });
    card.querySelector('#btnPsForgePose')?.addEventListener('click', () => {
      const vibe = (card.querySelector('#psForgePoseInput')?.value || '').trim();
      if (!vibe) { ctx.toast('Type any pose style, vibe, expression, or angle first!'); return; }
      const arc = card.querySelector('#psForgePoseArc')?.value || 'progression';
      psCustomStyleNote = vibe;
      const beats = {
        progression: ['calm opening stance introducing posture and silhouette', 'slight angled 3/4 shift building energy', 'close leaning-in focal moment with expressive eyes', 'confident peak bold pose locking onto lens', 'playful side-glance breaking stillness', 'relaxed effortless closing portrait'],
        angles: ['full-length environmental framing showing full posture', 'waist-up classic 3/4 perspective', 'tight head-and-shoulders beauty crop', 'extreme close-up lashes, hair & skin texture', 'pure 90° side-profile silhouette', 'elevated angled look-up portrait'],
        expressions: ['cool composed neutral stare', 'subtle softening half-smile', 'coy sideways raised-brow smirk', 'warm crinkle-eyed genuine laugh', 'alluring parted-lip close gaze', 'playful cheeky wink'],
        hair_motion: ['still balanced hair shape before movement', 'fingers lifting crown volume gently', 'dynamic mid-turn sweeping strands across cheek', 'airy tossed motion catching light wisps', 'delicate ear-tuck exposing jawline', 'fresh settled effortless bounce'],
        intimate: ['shoulder nudged coyly forward with soft glance', 'fingertips grazing lightly near collarbone', 'chin dipped peeking up through eyelashes', 'subtle lower-lip bite leaning slightly in', 'over-shoulder teasing look back', 'playful knowing half-smile'],
        duo: ['standing close eyes meeting naturally', 'his arm resting gently around her waist', 'intimate whisper near her ear or cheek', 'shared unfiltered candid laugh', 'delicate hand-hold detail frame', 'warm closing two-shot facing lens']
      }[arc] || [];
      psForgedPanels = Array.from({ length: panelCount }, (_, i) =>
        `PANEL ${i + 1} (${panelPositions[i]}): [${vibe}] — ${beats[i % beats.length]}.`
      );
      psCollagePack = 'custom';
      renderPsCollageDirector(wrap, ctx);
      ctx.buildPrompt();
      ctx.toast(`✨ Forged ${panelCount}-panel pose sequence for "${vibe}"!`);
    });
    card.querySelector('#btnPsClearPoseForge')?.addEventListener('click', () => {
      psForgedPanels = null;
      renderPsCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    });
    card.querySelectorAll('.ps-slice-chip').forEach(btn => btn.addEventListener('click', () => {
      psQuickSlice = btn.dataset.slice || 'all';
      psCollageCat = 'all';
      renderPsCollageDirector(wrap, ctx);
      ctx.save();
    }));
    card.querySelector('#psCollagePackSelect')?.addEventListener('change', e => {
      psCollagePack = e.target.value;
      psForgedPanels = null;
      if (psCollagePack !== 'auto' && psCollagePack !== 'custom') syncPsCustomPanelsFromPack(psCollagePack);
      renderPsCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    });
    card.querySelectorAll('.ps-grid-layout-btn').forEach(btn => btn.addEventListener('click', () => {
      psCollageGridLayout = btn.dataset.grid;
      psForgedPanels = null;
      const isSixPack = /^(?:six_panel_|ps_six_|pss_|psps_|psags_|pssds_|ps_duo_six_|balcony_breeze_six)/.test(psCollagePack);
      const isTripPack = /^(?:ps_trip_|pst_|pspt_|psagt_|pssdt_)/.test(psCollagePack);
      if (psCollageGridLayout === '2x3' && psCollagePack !== 'auto' && psCollagePack !== 'custom' && !isSixPack) {
        psCollagePack = 'six_panel_flirty_mix'; psCollageCat = 'all'; psQuickSlice = 'all'; syncPsCustomPanelsFromPack(psCollagePack);
      } else if (psCollageGridLayout === 'triptych' && psCollagePack !== 'auto' && psCollagePack !== 'custom' && !isTripPack) {
        psCollagePack = 'ps_trip_solo_glance'; psCollageCat = 'all'; psQuickSlice = 'all'; syncPsCustomPanelsFromPack(psCollagePack);
      } else if ((psCollageGridLayout === '2x2' || psCollageGridLayout === 'set') && (isSixPack || isTripPack)) {
        psCollagePack = 'casual_seductive'; psCollageCat = 'all'; psQuickSlice = 'all'; syncPsCustomPanelsFromPack(psCollagePack);
      }
      renderPsCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    }));
    card.querySelector('#psCollageLockHairChk')?.addEventListener('change', e => { psCollageLockHair = !!e.target.checked; ctx.buildPrompt(); });
    card.querySelector('#psCollageLockOutfitChk')?.addEventListener('change', e => { psCollageLockOutfit = !!e.target.checked; ctx.buildPrompt(); });
    card.querySelector('#psCollageOverlapHairChk')?.addEventListener('change', e => { psCollageOverlapHair = !!e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageOverlapOutfitChk')?.addEventListener('change', e => { psCollageOverlapOutfit = !!e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageOverlapGlassesChk')?.addEventListener('change', e => { psCollageOverlapGlasses = !!e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageHideBustChk')?.addEventListener('change', e => { psCollageHideBust = !!e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageCapeChk')?.addEventListener('change', e => { psCollageNoCape = !e.target.checked; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageSitBtn')?.addEventListener('click', () => { psCollageStanding = false; ctx.setPostureMode?.('sitting'); renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageStandBtn')?.addEventListener('click', () => { psCollageStanding = true; ctx.setPostureMode?.('standing'); renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageUploadedHairSelect')?.addEventListener('change', e => { psCollagePresetHairKey = e.target.value; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageUploadedOutfitSelect')?.addEventListener('change', e => { psCollagePresetOutfitKey = e.target.value; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelector('#psCollageUploadedGlassesSelect')?.addEventListener('change', e => { psCollagePresetGlassesKey = e.target.value; renderPsCollageDirector(wrap, ctx); ctx.buildPrompt(); });
    card.querySelectorAll('.ag-ov-pill-x[data-ps-clear-ov]').forEach(btn => btn.addEventListener('click', () => {
      const k = btn.dataset.psClearOv;
      if (k === 'hair') psCollageOverlapHair = false;
      else if (k === 'outfit') psCollageOverlapOutfit = false;
      else if (k === 'glasses') psCollageOverlapGlasses = false;
      else if (k === 'hideBust') psCollageHideBust = false;
      else if (k === 'noCape') psCollageNoCape = false;
      else if (k === 'standing') { psCollageStanding = false; ctx.setPostureMode?.('sitting'); }
      renderPsCollageDirector(wrap, ctx);
      ctx.buildPrompt();
    }));
    card.querySelector('#btnPsSmartArc')?.addEventListener('click', () => {
      const moodVal = card.querySelector('#psSmartArcMood')?.value || 'any';
      const moodPoseRe = {
        seductive: /collarbone|wink|arch|lean|strap|shoulder|lip|turn|3\/4/i,
        editorial: /stand|stance|profile|strut|walk|stride|poise|chin|waist|pocket/i,
        candid: /smile|laugh|window|cafe|cup|tuck|look|relax|candid|step/i,
        hair: /hair|tuck|crown|ear|neck|collar|brush|sweep|wind|flip|bangs/i,
        seated: /seat|sit|stool|chair|couch|sofa|bed|floor|table|kneel|lean/i
      }[moodVal];
      const moodExprRe = {
        seductive: /wink|coy|sultry|alluring|lip-bite|flirty|pout|smirk|half-lidded/i,
        editorial: /poise|calm|composed|direct|fierce|serious|neutral|enigmatic/i,
        candid: /smile|laugh|grin|warm|shy amused|happy/i,
        hair: /soft|dreamy|coy|confident|warm|serene/i,
        seated: /dreamy|calm|warm|coy|relaxed|soft/i
      }[moodVal];
      const pickUnique = (arr, re, used) => {
        const cands = [];
        arr.forEach((o, i) => { if (!used.has(i) && (!re || re.test((o.label || '') + ' ' + (o.text || '')))) cands.push(i); });
        const pool = cands.length ? cands : arr.map((_, i) => i).filter(i => !used.has(i));
        const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : Math.floor(Math.random() * arr.length);
        used.add(pick);
        return pick;
      };
      const usedP = new Set();
      const usedE = new Set();
      for (let i = 0; i < panelCount; i++) {
        // Narrative progression: first panel more open/establishing, final panel expressive/reveal
        const pRe = i === 0 ? (moodPoseRe || /stand|seat|walk|window|turn/i) : (i === panelCount - 1 ? (moodPoseRe || /shoulder|hair|chin|lean|close/i) : moodPoseRe);
        psCustomPanels[i] = { poseIdx: pickUnique(pose, pRe, usedP), exprIdx: pickUnique(expression, moodExprRe, usedE) };
      }
      psCollagePack = 'custom';
      renderPsCollageDirector(wrap, ctx);
      ctx.buildPrompt();
      ctx.toast(`⚡ Built fresh ${panelCount}-panel ${moodVal === 'any' ? 'Smart' : moodVal} Arc!`);
    });
    card.querySelector('#btnShufflePsPanels')?.addEventListener('click', () => {
      for (let i = 0; i < panelCount; i++) psCustomPanels[i] = { poseIdx: Math.floor(Math.random() * pose.length), exprIdx: Math.floor(Math.random() * expression.length) };
      psCollagePack = 'custom';
      renderPsCollageDirector(wrap, ctx);
      ctx.buildPrompt();
      ctx.toast('🎲 Shuffled poses & expressions across all panels!');
    });
    card.querySelector('#btnSavePoseMix')?.addEventListener('click', () => {
      const name = root.prompt('Name this reusable pose mix (backed up with Vault):', 'Mix ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      if (!name || !name.trim()) return;
      const curMixes = readMixes().slice();
      curMixes.unshift({ name: name.trim(), grid: psCollageGridLayout, panels: psCustomPanels.map(x => ({ ...x })) });
      writeMixes(curMixes);
      renderPsCollageDirector(wrap, ctx);
      ctx.toast(`Saved pose mix "${name.trim()}"!`);
    });
    card.querySelectorAll('.ps-load-mix').forEach(b => b.addEventListener('click', () => {
      const curMixes = readMixes();
      const m = curMixes[Number(b.dataset.mix)];
      if (m && Array.isArray(m.panels)) {
        psCustomPanels = m.panels.map(x => ({ ...x }));
        if (m.grid && ['2x2', '2x3', 'triptych', 'set'].includes(m.grid)) psCollageGridLayout = m.grid;
        psCollagePack = 'custom';
        renderPsCollageDirector(wrap, ctx);
        ctx.buildPrompt();
        ctx.toast(`Loaded pose mix "${m.name}"!`);
      }
    }));
    card.querySelectorAll('.ps-del-mix').forEach(b => b.addEventListener('click', () => {
      const curMixes = readMixes().slice();
      curMixes.splice(Number(b.dataset.mix), 1);
      writeMixes(curMixes);
      renderPsCollageDirector(wrap, ctx);
    }));
    card.querySelectorAll('.ps-panel-pose').forEach(pSel => pSel.addEventListener('change', e => {
      const idx = Number(e.target.dataset.panel);
      if (!psCustomPanels[idx]) psCustomPanels[idx] = { poseIdx: 0, exprIdx: 0 };
      psCustomPanels[idx].poseIdx = Number(e.target.value);
      psCollagePack = 'custom';
      const packSel = card.querySelector('#psCollagePackSelect');
      if (packSel) packSel.value = 'custom';
      ctx.buildPrompt();
    }));
    card.querySelectorAll('.ps-panel-expr').forEach(eSel => eSel.addEventListener('change', e => {
      const idx = Number(e.target.dataset.panel);
      if (!psCustomPanels[idx]) psCustomPanels[idx] = { poseIdx: 0, exprIdx: 0 };
      psCustomPanels[idx].exprIdx = Number(e.target.value);
      psCollagePack = 'custom';
      const packSel = card.querySelector('#psCollagePackSelect');
      if (packSel) packSel.value = 'custom';
      ctx.buildPrompt();
    }));
  }

  const studioConfig = {
    id: 'photoshoot',
    studioLabel: 'Afterglow · Photoshoot',
    exportSlug: 'photoshoot',
    globalName: 'AfterglowStudio',
    getItemCategory,
    storageKey: 'afterglow-prompt-studio-v2',
    historyKey: 'afterglow-prompt-history-v2',
    downloadFilename: 'photoshoot-prompt.txt',
    presetStripTitle: 'Editorial directions & starter looks',
    presetStripDesc: 'Generated combinations you can tailor field-by-field or export as recipes.',
    outputEyebrow: 'Live output',
    outputTitle: 'Your prompt, assembled',
    outputDesc: 'Change any choice. The prompt is rebuilt instantly.',
    defaultRatio: '9:16',
    ratios: ['9:16', '4:5', '3:4', '1:1', '3:2'],
    modeToggle: { idA: 'btnSingleMode', labelA: 'Single shot', idB: 'btnLookbookMode', labelB: '✦ Lookbook series' },
    lookbookFormats: [
      { id: 'campaign_4', label: '4-Shot Campaign' },
      { id: 'triptych_3', label: '3-Panel Triptych' },
      { id: 'feature_5', label: '5-Shot Feature' },
      { id: 'contact_6', label: '6-Frame Contact' }
    ],
    hasShotTabs: true,
    refSectionId: 'look',
    moistureSectionId: 'look',
    moistureAfterFieldId: 'hair',
    roleToggle: {
      sectionId: 'pose',
      label: 'Shoot setup:',
      getValue: (ctx) => {
        const p = ctx?.values?.malePresence?.text || 'solo';
        return p === 'female_grooming_men' ? 'grooming' : (p !== 'solo' ? 'costar' : 'solo');
      },
      onSelect: (id, ctx) => {
        if (id === 'solo') {
          ctx.values.malePresence = ctx.fields.malePresence.opts.find(o => o.text === 'solo') || ctx.fields.malePresence.opts[0];
          ctx.values.maleInteraction = ctx.fields.maleInteraction.opts.find(o => o.text === 'none') || ctx.fields.maleInteraction.opts[0];
        } else if (id === 'costar') {
          if (!ctx.values.malePresence || ctx.values.malePresence.text === 'solo' || ctx.values.malePresence.text === 'female_grooming_men') {
            ctx.values.malePresence = ctx.fields.malePresence.opts.find(o => o.text === 'romantic') || ctx.fields.malePresence.opts[1];
          }
          const m = ctx.fields.maleInteraction.opts.find(o => o.cat === ctx.values.malePresence.text && o.text !== 'none');
          if (m) ctx.values.maleInteraction = m;
        } else if (id === 'grooming') {
          ctx.values.malePresence = ctx.fields.malePresence.opts.find(o => o.text === 'female_grooming_men') || ctx.fields.malePresence.opts[ctx.fields.malePresence.opts.length - 1];
          const m = ctx.fields.maleInteraction.opts.find(o => o.cat === 'female_grooming_men' && o.text !== 'none');
          if (m) ctx.values.maleInteraction = m;
        }
      },
      options: [
        { id: 'solo', label: '👩 Solo Posing', sub: 'Sole female subject' },
        { id: 'costar', label: '👥 Co-Star & Crew', sub: 'Partner / creative crew' },
        { id: 'grooming', label: '✂️ Grooming Men', sub: 'Model as active practitioner' }
      ]
    },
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
      customDirPlaceholder: 'Add details: hairstyle length, jewelry to retain, room details, exact outfit color, pose adjustments…',
      negLabel: 'Extra exclusions / negative prompt',
      negPlaceholder: 'e.g. no mirror, no blurry face, no extra fingers, no artificial hair…',
      outputFormats: [
        { value: 'single', label: 'One final image' },
        { value: 'free_series', label: 'Multi-Frame Set in 1 Image (2–6 · Model decides)' },
        { value: 'collage', label: 'Collage & Pack Director (Single / 2×2 / 1×3 / 2×3)' }
      ]
    },
    finishChecks: [
      { id: 'soloSubject', label: 'Solo subject only (exclude stylist & extra people)', detail: 'Strictly omit any hairdresser, stylist, man in background, hands touching hair, or secondary person from reference photos.', checked: true },
      { id: 'hairTexturePreserve', label: 'Preserve original reference hair texture', detail: 'Strictly preserve original natural hair strand texture, thickness, density and organic movement across all haircuts.', checked: true },
      { id: 'skin', label: 'Natural skin texture', detail: 'Visible pores, natural texture and facial asymmetry.', checked: true },
      { id: 'body', label: 'Preserve natural body proportions', detail: 'No slimming, reshaping or exaggerated anatomy.', checked: true },
      { id: 'skinTone', label: 'Preserve the reference skin tone', detail: 'Keep skin color believable and consistent.', checked: true },
      { id: 'hairStrands', label: 'Individual hair strands and flyaways', detail: 'Avoid clumped, helmet-like or synthetic hair.', checked: true },
      { id: 'fabric', label: 'Realistic fabric and tailoring', detail: 'Natural folds, seams, texture, weight and garment fit.', checked: true },
      { id: 'hands', label: 'Believable hands and anatomy', detail: 'Natural finger positions and plausible body structure.', checked: true },
      { id: 'lightingReal', label: 'Physically believable lighting', detail: 'Consistent shadows, highlights and reflected light.', checked: true },
      { id: 'waterReal', label: 'Aquatic & wet physics', detail: 'Authentic water droplets, wet hair physics and damp fabric weight; no plastic textures.', checked: true },
      { id: 'retouch', label: 'No excessive beauty retouching', detail: 'Avoid airbrushed, waxy, plastic or filtered skin.', checked: true },
      { id: 'accessoryKeep', label: 'Retain signature reference accessories', detail: 'Keep visible nose ring, glasses or jewelry when requested.', checked: true },
      { id: 'backgroundReal', label: 'Natural environmental details', detail: 'Lived-in details instead of a generic artificial set.', checked: true },
      { id: 'noMirror', label: 'Avoid mirrors and reflections', detail: 'Reduce incorrect reflections and duplicated subjects.', checked: false },
      { id: 'noText', label: 'No text, logo or watermark', detail: 'Keep the photo clean of graphic overlays.', checked: true },
      { id: 'candid', label: 'Candid, not overly staged', detail: 'Natural posture, unforced expression and imperfect timing.', checked: true }
    ],
    rerenderFieldIds: new Set(['hair', 'hairCategory', 'outfitCategory', 'topCategory', 'bottomCategory', 'poseCategory', 'shotCategory', 'sceneCategory', 'lightingCategory', 'malePresence']),

    sections: [
      { id: 'look', name: 'Look & hair', short: 'LOOK', icon: '✂', desc: 'Lock in the makeover reveal and build her new hairstyle from cut to finish.', fields: ['mode', 'makeover', 'hair', 'hairFaceCoverage'], fineTuneFields: ['hairCategory', 'faceObfuscMode', 'hairTexture', 'hairLength', 'hairColor', 'hairFinish', 'fringe', 'parting', 'hairVolume', 'hairColorTechnique', 'hairAccessories'] },
      { id: 'wardrobe', name: 'Wardrobe & glam', short: 'STYLE', icon: '✧', desc: 'Choose a bold fashion direction, outfit fit, makeup and accessories.', fields: ['outfit', 'topPiece', 'bottomPiece', 'makeup', 'accessories'], fineTuneFields: ['outfitCategory', 'topCategory', 'bottomCategory', 'midriffStyling', 'outfitFit', 'palette', 'accentColors', 'fabric', 'neckline', 'sleeves', 'layering', 'garmentDetail', 'footwear', 'bag', 'eyewear', 'nailStyle', 'lipLook', 'eyeLook', 'browStyle', 'complexion', 'styleEra'] },
      { id: 'pose', name: 'Pose & attitude', short: 'POSE', icon: '↗', desc: 'Direct the body language and the energy of the moment.', fields: ['pose', 'malePresence', 'maleInteraction', 'expression', 'gesture', 'mood'], fineTuneFields: ['poseCategory', 'stance', 'gaze', 'motion', 'interaction', 'shotEnergy'] },
      { id: 'camera', name: 'Camera & crop', short: 'CAMERA', icon: '◎', desc: 'Fine-tune framing, perspective, lens feel and image ratio.', fields: ['framing', 'angle', 'lens', 'aspect'], fineTuneFields: ['shotCategory', 'composition', 'focusDetail', 'filmFeel', 'cameraDistance', 'blurControl', 'cropRules'] },
      { id: 'scene', name: 'Scene & lighting', short: 'SCENE', icon: '☼', desc: 'Set the location, lighting approach, color character and photo style.', fields: ['background', 'lighting', 'style'], fineTuneFields: ['sceneCategory', 'placeDetail', 'lightingCategory', 'grade', 'quality', 'setProps', 'timeOfDay', 'weather', 'depth', 'sceneActivity', 'photoTexture', 'locale', 'season'] },
      { id: 'finish', name: 'Finish & controls', short: 'FINISH', icon: '✦', desc: 'Control identity preservation, realism, exclusions, and custom instructions.', fields: [] }
    ],

    fields,
    starterPresets: () => activeStarterPresets,
    onShufflePresets: (ctx) => { activeStarterPresets = generateStarterPresets(); ctx.renderPresets(); ctx.toast('↻ Shuffled starter looks.'); },

    renderBeforeFields(secId, slot, ctx) {
      if (secId === 'look') {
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
          </div>
        `;
        card.querySelector('#preserveTextureToggleBtn')?.addEventListener('click', () => {
          preserveHairTexture = !preserveHairTexture;
          ctx.checkState.hairTexturePreserve = preserveHairTexture;
          if (ctx.fields.hairTexture) {
            if (preserveHairTexture) {
              ctx.values.hairTexture = ctx.fields.hairTexture.opts.find(o => o.label.includes('Preserve original')) || ctx.fields.hairTexture.opts[0];
            } else if (ctx.values.hairTexture?.label?.includes('Preserve original')) {
              ctx.values.hairTexture = ctx.fields.hairTexture.opts.find(o => o.text && !o.label.includes('Preserve original')) || ctx.fields.hairTexture.opts[0];
            }
          }
          ctx.renderFields();
          ctx.buildPrompt();
        });
        slot.appendChild(card);

        const srCard = document.createElement('div');
        srCard.className = 'quick-chips-card';
        srCard.style.cssText = 'flex-direction:column;align-items:stretch;gap:6px;margin-top:8px;';
        srCard.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:12px;">🖼️ Image 2 Style Reference Transfer</strong>
            ${styleRef ? `<button type="button" class="btn btn-quiet btn-small" id="btnClearStyleRef">Clear</button>` : ''}
          </div>
          <input type="text" id="styleRefNoteInput" placeholder="Optional Image 2 style description (e.g. silk slip, warm sepia palette, loft room)…" value="${ctx.escapeHtml(typeof styleRef === 'string' ? styleRef : (styleRef?.note || ''))}" style="width:100%;font-size:12px;padding:6px 8px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface-2);color:var(--ink);">
          <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;">
            <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" class="sr-toggle" data-key="hair" ${transferToggles.hair ? 'checked' : ''}> Hair</label>
            <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" class="sr-toggle" data-key="outfit" ${transferToggles.outfit ? 'checked' : ''}> Outfit</label>
            <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" class="sr-toggle" data-key="palette" ${transferToggles.palette ? 'checked' : ''}> Color Palette</label>
            <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" class="sr-toggle" data-key="scene" ${transferToggles.scene ? 'checked' : ''}> Scene / Set</label>
          </div>`;
        srCard.querySelector('#styleRefNoteInput')?.addEventListener('input', e => {
          const v = e.target.value.trim();
          styleRef = v ? { note: v } : null;
          ctx.buildPrompt();
        });
        srCard.querySelector('#btnClearStyleRef')?.addEventListener('click', () => {
          styleRef = null;
          ctx.renderFields();
          ctx.buildPrompt();
        });
        srCard.querySelectorAll('.sr-toggle').forEach(chk => chk.addEventListener('change', e => {
          transferToggles[e.target.dataset.key] = !!e.target.checked;
          ctx.buildPrompt();
        }));
        slot.appendChild(srCard);

        if (styleRef && transferToggles && transferToggles.hair) {
          const notice = document.createElement('div');
          notice.className = 'image2-hair-notice';
          notice.innerHTML = `<div class="notice-left"><span class="notice-icon">✂️</span><div><strong>Hairstyle Transferred from Image 2 · Solo Subject Mode</strong><small>Haircut below is nullified. Hair copied from Image 2 with stylist/man &amp; hands strictly excluded.</small></div></div><button type="button" class="btn-use-builder-hair" id="btnOverrideImage2Hair">Use builder haircut instead</button>`;
          notice.querySelector('#btnOverrideImage2Hair')?.addEventListener('click', () => {
            transferToggles.hair = false;
            ctx.renderFields();
            ctx.buildPrompt();
          });
          slot.appendChild(notice);
        }
      } else if (secId === 'pose') {
        const pres = ctx.values.malePresence?.text || 'solo';
        const isSolo = !ctx.values.malePresence || pres === 'solo';
        const isGrooming = pres === 'female_grooming_men';
        const isCoStar = !isSolo && !isGrooming;
        const sw = document.createElement('div');
        sw.className = 'pose-mode-switch-card';
        sw.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;width:100%;">
            <div><strong style="font-size:13px;display:block;">Shoot Setup &amp; Presence</strong><span style="font-size:11px;color:var(--muted);">Choose solo posing, co-star/crew interaction, or grooming men.</span></div>
            <div class="seg-control">
              <button type="button" class="seg-btn ${isSolo ? 'active' : ''}" id="btnPoseSolo">👩 Solo Posing</button>
              <button type="button" class="seg-btn ${isCoStar ? 'active' : ''}" id="btnPoseInteract">👥 Co-Star &amp; Crew</button>
              <button type="button" class="seg-btn ${isGrooming ? 'active' : ''}" id="btnPoseGrooming">✂️ Model Grooming Men</button>
            </div>
          </div>`;
        sw.querySelector('#btnPoseSolo')?.addEventListener('click', () => {
          ctx.values.malePresence = ctx.fields.malePresence.opts.find(o => o.text === 'solo') || ctx.fields.malePresence.opts[0];
          ctx.values.maleInteraction = ctx.fields.maleInteraction.opts.find(o => o.text === 'none') || ctx.fields.maleInteraction.opts[0];
          ctx.renderFields(); ctx.buildPrompt();
        });
        sw.querySelector('#btnPoseInteract')?.addEventListener('click', () => {
          if (!ctx.values.malePresence || ctx.values.malePresence.text === 'solo' || ctx.values.malePresence.text === 'female_grooming_men') {
            ctx.values.malePresence = ctx.fields.malePresence.opts.find(o => o.text === 'romantic') || ctx.fields.malePresence.opts[1];
            const m = ctx.fields.maleInteraction.opts.find(o => o.cat === ctx.values.malePresence.text && o.text !== 'none');
            if (m) ctx.values.maleInteraction = m;
          }
          ctx.renderFields(); ctx.buildPrompt();
        });
        sw.querySelector('#btnPoseGrooming')?.addEventListener('click', () => {
          ctx.values.malePresence = ctx.fields.malePresence.opts.find(o => o.text === 'female_grooming_men') || ctx.fields.malePresence.opts[ctx.fields.malePresence.opts.length - 1];
          const m = ctx.fields.maleInteraction.opts.find(o => o.cat === 'female_grooming_men' && o.text !== 'none');
          if (m) ctx.values.maleInteraction = m;
          ctx.renderFields(); ctx.buildPrompt();
        });
        slot.appendChild(sw);

        const wind = document.createElement('div');
        wind.className = 'quick-chips-card';
        wind.innerHTML = `<div style="display:flex;align-items:center;gap:8px;"><span>💨</span><strong style="font-size:12px;">Wind Dynamics:</strong></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-secondary btn-small" data-wind="still">🍃 Still / Studio</button><button type="button" class="btn btn-secondary btn-small" data-wind="breeze">🌬️ Light Breeze</button><button type="button" class="btn btn-secondary btn-small" data-wind="fan">💨 Studio Fan</button><button type="button" class="btn btn-secondary btn-small" data-wind="billow">🌪️ Runway Billow</button></div>`;
        wind.querySelectorAll('button[data-wind]').forEach(btn => btn.addEventListener('click', () => {
          const t = btn.dataset.wind;
          if (t === 'still') ctx.values.weather = ctx.fields.weather.opts.find(o => o.label.includes('neutral') || o.label.includes('No weather')) || ctx.values.weather;
          else if (t === 'breeze') ctx.values.weather = ctx.fields.weather.opts.find(o => o.label.includes('Light breeze')) || ctx.values.weather;
          else if (t === 'fan') {
            ctx.values.motion = ctx.fields.motion.opts.find(o => o.label.includes('Soft wind')) || ctx.values.motion;
            ctx.values.hairVolume = ctx.fields.hairVolume.opts.find(o => o.label.includes('Wind-touched')) || ctx.values.hairVolume;
          } else if (t === 'billow') {
            ctx.values.pose = ctx.fields.pose.opts.find(o => o.label.includes('wind-machine') || o.label.includes('billowing')) || ctx.values.pose;
            ctx.values.hairVolume = ctx.fields.hairVolume.opts.find(o => o.label.includes('Windblown runway')) || ctx.values.hairVolume;
          }
          ctx.renderFields(); ctx.buildPrompt();
        }));
        slot.appendChild(wind);
      } else if (secId === 'scene') {
        const lCard = document.createElement('div');
        lCard.className = 'quick-chips-card';
        lCard.innerHTML = `<div style="display:flex;align-items:center;gap:8px;"><span>💡</span><strong style="font-size:12px;">Lighting Setup:</strong></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-secondary btn-small" data-light="direct flash">⚡ Direct Flash</button><button type="button" class="btn btn-secondary btn-small" data-light="window">🪟 Soft Window</button><button type="button" class="btn btn-secondary btn-small" data-light="golden">🌅 Golden Rim</button><button type="button" class="btn btn-secondary btn-small" data-light="low-key|moody">🌙 Moody Low-Key</button><button type="button" class="btn btn-secondary btn-small" data-light="overcast">☁️ Overcast Flat</button></div>`;
        lCard.querySelectorAll('button[data-light]').forEach(btn => btn.addEventListener('click', () => {
          const re = new RegExp(btn.dataset.light, 'i');
          const match = ctx.fields.lighting?.opts?.find(o => o.text && re.test(o.label));
          if (match) {
            ctx.values.lighting = match;
            if (ctx.fields.lightingCategory) ctx.values.lightingCategory = ctx.fields.lightingCategory.opts[0];
            ctx.renderFields();
            ctx.buildPrompt();
          }
        }));
        slot.appendChild(lCard);
      }
    },

    renderAfterField(id, host, ctx) {
      if (id !== 'hair') return;
      const hairLbl = (ctx.values.hair?.label || '').toLowerCase();
      const hairTxt = (ctx.values.hair?.text || '').toLowerCase();
      const isPony = hairLbl.includes('pony') || hairTxt.includes('pony') || (ctx.values.hairCategory?.text === 'pony');
      const isSweep = hairLbl.includes('side-swept') || hairLbl.includes('swept to one side') || hairTxt.includes('side-swept') || hairTxt.includes('swept to one side');

      const buildSubSelect = (fId) => {
        const f = ctx.fields[fId];
        if (!f) return null;
        const w = document.createElement('div');
        w.className = 'field';
        w.innerHTML = `<div class="label-row"><label>${ctx.escapeHtml(f.label)}</label></div><div class="select-wrap"><select class="director-preset-select">${f.opts.map((o, idx) => `<option value="${idx}" ${ctx.values[fId] === o ? 'selected' : ''}>${ctx.escapeHtml(o.label)}</option>`).join('')}</select></div>`;
        w.querySelector('select')?.addEventListener('change', e => {
          ctx.values[fId] = f.opts[Number(e.target.value)] || f.opts[0];
          ctx.renderFields();
          ctx.buildPrompt();
        });
        return w;
      };

      const makeChip = (lbl, isAct, onClick) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = lbl;
        b.className = (isSweep ? 'sweep-chip' : 'pony-chip') + (isAct ? ' active' : '');
        b.addEventListener('click', onClick);
        return b;
      };

      if (isPony) {
        const card = document.createElement('div');
        card.className = 'ponytail-callout-card';
        card.id = 'ponytailCalloutCard';
        card.innerHTML = `<div class="ponytail-callout-head"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="pony-badge">✨ Ponytail Architecture</span><p class="pony-subtext">Direct whether tail falls on front or back, where it ends &amp; base styling</p></div></div><div class="pony-quick-section"></div><div class="ponytail-subgrid"></div>`;
        const qBox = card.querySelector('.pony-quick-section');
        const sub = card.querySelector('.ponytail-subgrid');
        const addRow = (title, items) => {
          const r = document.createElement('div');
          r.className = 'pony-quick-row';
          r.innerHTML = `<span class="pony-quick-label">${title}</span>`;
          const c = document.createElement('div');
          c.className = 'pony-chips';
          items.forEach(x => c.appendChild(x));
          r.appendChild(c);
          qBox.appendChild(r);
        };
        addRow('✦ Front Framing: Curtain Bangs & Parting', [
          { label: '💇‍♀️ Bottleneck Bangs', f: 'Arched bottleneck curtain bangs grazing brows & cheekbones', p: 'Clean center part with bottleneck curtain opening' },
          { label: '✨ Wispy Curtain Fringe', f: 'Wispy curtain fringe', p: 'Soft center part' },
          { label: '💫 Long Cheekbone Fringe', f: 'Long cheekbone fringe', p: 'Center part with curtain opening' },
          { label: '⚡ Clean Forehead (No Fringe)', f: 'No fringe / open forehead', p: 'Slicked-back no visible part' }
        ].map(it => makeChip(it.label, ctx.values.fringe?.label === it.f, () => {
          const fO = ctx.fields.fringe.opts.find(o => o.label === it.f) || ctx.fields.fringe.opts[0];
          const pO = ctx.fields.parting.opts.find(o => o.label === it.p) || ctx.fields.parting.opts[0];
          ctx.values.fringe = (ctx.values.fringe === fO) ? ctx.fields.fringe.opts[0] : fO;
          ctx.values.parting = (ctx.values.parting === pO) ? ctx.fields.parting.opts[0] : pO;
          ctx.renderFields(); ctx.buildPrompt();
        })));
        addRow('⚡ Quick Placement: Fall on Front vs Back', [
          { label: '⤹ Falling Down Back', m: 'Falling straight down the back' },
          { label: '↷ Front (Left Shoulder)', m: 'Draped forward over left shoulder (front)' },
          { label: '↶ Front (Right Shoulder)', m: 'Draped forward over right shoulder (front)' },
          { label: '⤸ Front (Both Shoulders)', m: 'Split over both shoulders to the front' },
          { label: '💨 Floating in Motion', m: 'Floating in motion behind her' }
        ].map(it => makeChip(it.label, ctx.values.ponyTailFall?.label === it.m, () => {
          const o = ctx.fields.ponyTailFall.opts.find(x => x.label === it.m) || ctx.fields.ponyTailFall.opts[0];
          ctx.values.ponyTailFall = (ctx.values.ponyTailFall === o) ? ctx.fields.ponyTailFall.opts[0] : o;
          ctx.renderFields(); ctx.buildPrompt();
        })));
        addRow('⚡ Quick Length: Where The Ponytail Ends', [
          { label: 'Neck (Short & Sleek)', m: 'Ending around the neck (short & sleek)' },
          { label: 'Nape (Above Shoulders)', m: 'Ending at nape of neck just above shoulders' },
          { label: 'Collarbone', m: 'Ending at collarbone' },
          { label: 'Mid-Back', m: 'Ending at shoulder blades / mid-back' },
          { label: 'Waist (Dramatic Long)', m: 'Ending at waist / lower back (dramatic)' }
        ].map(it => makeChip(it.label, ctx.values.ponyTailEnd?.label === it.m, () => {
          const o = ctx.fields.ponyTailEnd.opts.find(x => x.label === it.m) || ctx.fields.ponyTailEnd.opts[0];
          ctx.values.ponyTailEnd = (ctx.values.ponyTailEnd === o) ? ctx.fields.ponyTailEnd.opts[0] : o;
          ctx.renderFields(); ctx.buildPrompt();
        })));
        ['ponyTailFall', 'ponyTailEnd', 'ponyBaseHeight', 'ponyBaseWrap', 'ponyTailStyle'].forEach(fId => { const el = buildSubSelect(fId); if (el) sub.appendChild(el); });
        host.appendChild(card);
      }

      if (isSweep) {
        const card = document.createElement('div');
        card.className = 'side-swept-callout-card';
        card.id = 'sideSweptCalloutCard';
        card.innerHTML = `<div class="ponytail-callout-head"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="sweep-badge">✦ Side-Swept Architecture</span><p class="pony-subtext">Direct shoulder drape direction (left vs right), root flip, length &amp; wet/dry finish</p></div></div><div class="pony-quick-section"></div><div class="ponytail-subgrid"></div>`;
        const qBox = card.querySelector('.pony-quick-section');
        const sub = card.querySelector('.ponytail-subgrid');
        const toggleField = (fId, matchLbl) => {
          const o = ctx.fields[fId].opts.find(x => x.label === matchLbl) || ctx.fields[fId].opts[0];
          ctx.values[fId] = (ctx.values[fId] === o) ? ctx.fields[fId].opts[0] : o;
          ctx.renderFields(); ctx.buildPrompt();
        };
        const addSweepRow = (title, fId, items) => {
          const r = document.createElement('div');
          r.className = 'pony-quick-row';
          r.innerHTML = `<span class="pony-quick-label">${title}</span>`;
          const c = document.createElement('div');
          c.className = 'pony-chips';
          items.forEach(it => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'sweep-chip' + (ctx.values[fId]?.label === it.m ? ' active' : '');
            b.textContent = it.label;
            b.addEventListener('click', () => toggleField(fId, it.m));
            c.appendChild(b);
          });
          r.appendChild(c);
          qBox.appendChild(r);
        };
        addSweepRow('✦ Shoulder Placement (Left vs Right)', 'sideSweepSide', [
          { label: '👈 Left Shoulder', m: 'Swept completely over left shoulder' },
          { label: '👉 Right Shoulder', m: 'Swept completely over right shoulder' },
          { label: '💨 Tossed in Motion (Left)', m: 'Tossed forward over left shoulder in motion' },
          { label: '💨 Tossed in Motion (Right)', m: 'Tossed forward over right shoulder in motion' }
        ]);
        addSweepRow('✦ Hair Flip & Crown Lift', 'sideSweepFlip', [
          { label: '✨ Dramatic Root Flip', m: 'Dramatic voluminous hair flip at roots' },
          { label: '💨 Soft Natural Flip', m: 'Soft natural hair flip with airy volume' },
          { label: '⚡ Sleek (No Flip)', m: 'Smooth sleek transition (no flip, flat-ironed)' },
          { label: '🌪️ Tousled Texture Flip', m: 'Tousled textured flip with loose flyaways' }
        ]);
        addSweepRow('✦ Finish: Wet vs Dry', 'sideSweepFinish', [
          { label: '🌬️ Dry & Airy Bounce', m: 'Dry, soft & touchable with airy volume' },
          { label: '💧 High-Gloss Wet Clumps', m: 'High-gloss wet-look saturated clumps' },
          { label: '🌊 Damp Beachy Waves', m: 'Damp post-swim salty beach texture' },
          { label: '✨ Mirror Glass Shine', m: 'Glossy glass-shine editorial finish' }
        ]);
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
      const dirWrap = document.getElementById('finishCollageDirectorWrap');
      if (dirWrap) renderPsCollageDirector(dirWrap, ctx);
    },

    onApplyPreset(p, ctx) {
      ctx.setLookbookMode(false, 'all');
      syncLookbookUi(ctx);
      Object.entries(p.set || p.values || {}).forEach(([id, o]) => {
        if (ctx.lockedFields.has(id) || !ctx.fields[id]) return;
        const opt = (typeof o === 'object' && o !== null && ctx.fields[id].opts.includes(o)) ? o : ctx.findOptFuzzy(id, typeof o === 'object' ? o?.label : o);
        if (opt) ctx.values[id] = opt;
      });
      if (!ctx.lockedFields.has('hairCategory') && ctx.values.hair) {
        const curCat = ctx.values.hairCategory?.text;
        const itemCat = getItemCategory('hair', ctx.values.hair);
        if (curCat && curCat !== 'all' && curCat !== itemCat) {
          ctx.values.hairCategory = ctx.fields.hairCategory.opts.find(c => c.text === 'all') || ctx.fields.hairCategory.opts[0];
        }
      }
      if ((ctx.checkState.hairTexturePreserve || preserveHairTexture) && !ctx.lockedFields.has('hairTexture')) {
        ctx.values.hairTexture = ctx.fields.hairTexture.opts.find(o => o.label.includes('Preserve original')) || ctx.fields.hairTexture.opts[0];
      }
    },

    onOutputTypeChange(o, ctx) {
      if (['set', 'triptych', 'contact'].includes(o)) {
        psCollageGridLayout = (o === 'contact' ? '2x3' : o);
        if (ctx.getOutputType() !== 'collage') ctx.setOutputType('collage');
      }
      const fWrap = document.getElementById('freeSeriesCountWrap');
      if (fWrap) fWrap.style.display = (ctx.getOutputType() === 'free_series') ? 'flex' : 'none';
      if (ctx.getOutputType() === 'collage' && psCollagePack === 'auto') {
        psCollagePack = (psCollageGridLayout === '2x3') ? 'six_panel_flirty_mix' : (psCollageGridLayout === 'triptych' ? 'ps_trip_solo_glance' : 'casual_seductive');
        syncPsCustomPanelsFromPack(psCollagePack);
      }
    },

    onPostureChange(m) {
      if (m === 'standing') psCollageStanding = true;
      else if (m === 'sitting') psCollageStanding = false;
    },

    onFieldChange(id, o, ctx) {
      if (id === 'malePresence') {
        const nextP = o?.text || 'solo';
        if (nextP === 'solo') {
          ctx.values.maleInteraction = ctx.fields.maleInteraction.opts.find(x => x.text === 'none') || ctx.fields.maleInteraction.opts[0];
        } else if (!ctx.values.maleInteraction || ctx.values.maleInteraction.text === 'none' || ctx.values.maleInteraction.cat !== nextP) {
          const m = ctx.fields.maleInteraction.opts.find(x => x.cat === nextP && x.text !== 'none');
          if (m) ctx.values.maleInteraction = m;
        }
      } else if (id === 'hairTexture') {
        const isPreserve = !!o?.label?.includes('Preserve original');
        preserveHairTexture = isPreserve;
        ctx.checkState.hairTexturePreserve = isPreserve;
      }
    },

    onCheckChange(id, checked, ctx) {
      if (id === 'hairTexturePreserve') {
        preserveHairTexture = !!checked;
        if (ctx.fields.hairTexture) {
          if (preserveHairTexture) {
            ctx.values.hairTexture = ctx.fields.hairTexture.opts.find(o => o.label.includes('Preserve original')) || ctx.fields.hairTexture.opts[0];
          } else if (ctx.values.hairTexture?.label?.includes('Preserve original')) {
            ctx.values.hairTexture = ctx.fields.hairTexture.opts.find(o => o.text && !o.label.includes('Preserve original')) || ctx.fields.hairTexture.opts[0];
          }
        }
      }
    },

    onRatioChange(r, ctx) {
      const m = ctx.fields.aspect.opts.find(o => o.label.includes(r));
      if (m) ctx.values.aspect = m;
    },

    onReset(ctx) {
      preserveHairTexture = true;
      styleRef = null;
      freeSeriesCount = 4;
      psCollagePack = 'auto';
      psCustomPanels = Array.from({ length: 6 }, (_, i) => {
        const hints = PACK_PANEL_PAIR_HINTS.six_panel_flirty_mix[i] || ['', ''];
        return { poseIdx: findOptIdx(pose, hints[0], i), exprIdx: findOptIdx(expression, hints[1], i) };
      });
      psCollageLockHair = true;
      psCollageLockOutfit = true;
      psCollageOverlapHair = false;
      psCollageOverlapOutfit = false;
      psCollageOverlapGlasses = false;
      psCollageGridLayout = '2x2';
      psCollageHideBust = false;
      psCollageNoCape = false;
      psCollageStanding = false;
      psCollagePresetHairKey = 'butterfly';
      psCollagePresetOutfitKey = 'charcoal_zip';
      psCollagePresetGlassesKey = 'clear_frames';
      psCollageCat = 'all';
      psQuickSlice = 'all';
      psCustomStyleNote = '';
      psForgedPanels = null;
      psSingleCat = 'all';
      psSingleSlice = 'all';
      psSinglePack = 'pss_ed_plaster_beam';
      psSingleNote = '';
      lastShotTabsSig = '';
      Object.assign(transferToggles, { hair: true, outfit: false, palette: false, scene: false });
      ctx.setLookbookMode(false, 'all');
      syncLookbookUi(ctx);
      document.querySelectorAll('#freeSeriesCountWrap .free-series-cnt-btn').forEach(b => {
        const act = Number(b.dataset.count) === freeSeriesCount;
        b.classList.toggle('btn-primary', act);
        b.classList.toggle('btn-secondary', !act);
      });
    },

    serializeState: (ctx) => ({
      pm: ctx.getMoisture(),
      pt: preserveHairTexture,
      tt: transferToggles,
      fsc: freeSeriesCount,
      pcp: psCollagePack,
      pcc: psCollageCat,
      pqs: psQuickSlice,
      pcpanels: psCustomPanels,
      pclh: psCollageLockHair,
      pclo: psCollageLockOutfit,
      pcolH: psCollageOverlapHair,
      pcolO: psCollageOverlapOutfit,
      pcolG: psCollageOverlapGlasses,
      pcgl: psCollageGridLayout,
      pchb: psCollageHideBust,
      pcnc: psCollageNoCape,
      pcst: psCollageStanding,
      pcph: psCollagePresetHairKey,
      pcpo: psCollagePresetOutfitKey,
      pcpg: psCollagePresetGlassesKey,
      pssc: psSingleCat,
      psss: psSingleSlice,
      pssp: psSinglePack,
      pssn: psSingleNote
    }),

    deserializeState(raw, ctx) {
      if (raw.pm || raw.hm) ctx.setMoisture(raw.pm || raw.hm);
      if (raw.pt !== undefined) preserveHairTexture = !!raw.pt;
      if (raw.tt) Object.assign(transferToggles, raw.tt);
      if (raw.fsc >= 2 && raw.fsc <= 6) freeSeriesCount = Number(raw.fsc);
      if (raw.pcp) psCollagePack = raw.pcp;
      if (typeof raw.pcc === 'string') psCollageCat = raw.pcc;
      if (['all', '2x2', 'triptych', '2x3', 'solo', 'duo'].includes(raw.pqs)) psQuickSlice = raw.pqs;
      if (Array.isArray(raw.pcpanels) && raw.pcpanels.length) psCustomPanels = raw.pcpanels;
      if (raw.pclh !== undefined) psCollageLockHair = !!raw.pclh;
      if (raw.pclo !== undefined) psCollageLockOutfit = !!raw.pclo;
      if (raw.pcolH !== undefined) psCollageOverlapHair = !!raw.pcolH;
      if (raw.pcolO !== undefined) psCollageOverlapOutfit = !!raw.pcolO;
      if (raw.pcolG !== undefined) psCollageOverlapGlasses = !!raw.pcolG;
      if (raw.pcgl) psCollageGridLayout = raw.pcgl;
      if (raw.pchb !== undefined) psCollageHideBust = !!raw.pchb;
      if (raw.pcnc !== undefined) psCollageNoCape = !!raw.pcnc;
      if (raw.pcst !== undefined) psCollageStanding = !!raw.pcst;
      if (raw.pcph) psCollagePresetHairKey = raw.pcph;
      if (raw.pcpo) psCollagePresetOutfitKey = raw.pcpo;
      if (raw.pcpg) psCollagePresetGlassesKey = raw.pcpg;
      if (typeof raw.pssc === 'string') psSingleCat = raw.pssc;
      if (['all', 'editorial', 'solo', 'lifestyle', 'hair', 'duo'].includes(raw.psss)) psSingleSlice = raw.psss;
      if (typeof raw.pssp === 'string') psSinglePack = raw.pssp;
      if (typeof raw.pssn === 'string') psSingleNote = raw.pssn;
      syncLookbookUi(ctx);
    },

    buildPrompt(ctx) {
      const { values, checkState, val } = ctx;
      const photoHairMoisture = ctx.getMoisture();
      const wardrobeMode = ctx.getWardrobeMode();
      const outputType = ctx.getOutputType();
      const detailLevel = ctx.getDetailLevel();
      const customDirection = ctx.getCustomDirection();
      const extraNegative = ctx.getExtraNegative();
      const S = t => (checkState.noMirror) ? sanitizeMirrorProseLocal(t) : t;
      const hasMalePresence = values.malePresence && values.malePresence.text !== 'solo' && values.maleInteraction && values.maleInteraction.text !== 'none';
      const activePsPack = (outputType === 'collage' && psCollagePack !== 'auto') ? COLLAGE_POSE_PACKS[psCollagePack] : null;
      const isTwoPersonPackActive = !!(activePsPack && activePsPack.twoPerson);
      const effectiveHasMale = hasMalePresence || isTwoPersonPackActive;
      const isFemaleGroomingMen = hasMalePresence && values.malePresence.text === 'female_grooming_men';

      const angleStr = (values.angle?.label || '') + ' ' + (val('angle') || '');
      const poseStr = (values.pose?.label || '') + ' ' + (val('pose') || '');
      const gestStr = (values.gesture?.label || '') + ' ' + (val('gesture') || '');
      const gazeStr = (values.gaze?.label || '') + ' ' + (val('gaze') || '');
      const hideRe = /shield\w*.*face|conceal\w*.*face|face.*hidden|hid\w*.*face|touching temple|face.*not visible|face.*turned away|facing away from camera|looking straight away/i;
      const isFaceHidden = hideRe.test(angleStr) || hideRe.test(poseStr) || /shield\w*.*face|conceal\w*.*face|face.*hidden|hid\w*.*face|touching temple/i.test(gestStr) || /face.*hidden|hid\w*.*face|face.*not visible/i.test(gazeStr);

      const psObfuscMode = values.faceObfuscMode?.text || 'none';
      const hasPsObfusc = (psObfuscMode !== 'none' && psObfuscMode !== 'hair_veil');
      const psFaceCovVal = val('hairFaceCoverage') || '';
      const psFaceCovLabel = values.hairFaceCoverage?.label || '';
      const psTier = parseVeilTier(psFaceCovLabel);
      const isPs95_100 = (psTier === '95_100');
      const isPs80_85 = (psTier === '80_85');
      const isPs65_70 = (psTier === '65_70');
      const isFullVeil = isPs95_100;
      const isDeepOrHeavyVeil = isPs65_70 || isPs80_85 || isPs95_100;
      const hideEyes = isFaceHidden || isDeepOrHeavyVeil || hasPsObfusc;

      const checks = [];
      const psRefDirectives = root.AfterglowRefPicker?.getPromptDirectives({ studio: 'photoshoot', hasMalePresence, isFemaleGroomingMen, veilTier: psTier, hideEyes, obfuscMode: psObfuscMode });
      const isPsAiFace = psRefDirectives?.isAiFace;

      if (hasPsObfusc) checks.push(`Apply strict face privacy (${(values.faceObfuscMode?.label || psObfuscMode).replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim()}): facial features must remain concealed per chosen obfuscation method with zero clear identity portraits.`);
      if (isPsAiFace) checks.push('Synthesize a fresh, photorealistic, unique face autonomously with natural skin texture, visible pores, and distinct autonomous facial anatomy (completely independent facial bone structure).');
      else {
        if (isFaceHidden) checks.push('Preserve the same adult woman from the supplied reference, retaining her natural skin tone, body proportions, and hair fiber while respecting that her face is turned away and not visible to the lens.');
        else if (isFullVeil) checks.push('Preserve the same adult woman from the supplied reference, retaining her natural skin tone, body proportions, and hair fiber with zero visible eyes, brows, nose, or lips—95–100% of her face veiled behind a sleek fine-tooth-combed hair sheet matched to her haircut length + 3/4 chin-tucked poise.');
        else if (isPs80_85) checks.push('Preserve the same adult woman from the supplied reference, retaining her natural skin tone and lower-chin/lip texture with zero visible eyes or brows—80–85% of her upper face veiled behind a sleek fine-tooth-combed hair sheet matched to her haircut length + slight chin dip.');
        else if (isPs65_70) checks.push('Preserve the same adult woman from the supplied reference, retaining her natural skin tone and lower-cheek texture while keeping forehead, both eyebrows, nose bridge, and one full eye hidden behind a sleek fine-tooth-combed satin sweep + 3/4 chin dip.');
        else if (psTier === '50' || psTier === '40_45') checks.push('Preserve the same adult woman from the supplied reference through her exposed lower face and single uncovered eye, while keeping the opposite eye hidden behind a continuous glossy diagonal hair sheet matched to her haircut length.');
        else checks.push('Preserve the same adult woman from the supplied reference with her recognizable facial identity; no identity drift.');
      }
      if (effectiveHasMale) checks.push('Solitary female model rule: strictly one woman in frame; all co-stars and crew are male.');
      else if (checkState.soloSubject || (styleRef && transferToggles?.hair) || styleRef) checks.push('Solo female subject only: exclude any stylist, hairdresser, hands touching hair, or secondary person.');
      if (checkState.skin && !isFullVeil) checks.push('Natural skin texture with visible micro-pores and subtle asymmetry (no waxy airbrushing).');
      else if (checkState.skin && isFullVeil) checks.push('Natural visible skin texture with micro-pores on the neck, shoulders, and hands (no waxy airbrushing).');
      if (checkState.body) checks.push(isPsAiFace ? 'Authentic natural body proportions tailored to this newly synthesized model.' : 'Preserve her natural body proportions without slimming or reshaping.');
      if (checkState.skinTone && detailLevel === 'full') checks.push(isPsAiFace ? 'Natural warm skin undertones rendered on this newly synthesized model.' : 'Keep skin tone consistent with the reference image.');

      const psFullHairDesc = S(getFullHairDescription(ctx));
      const psIsExplicitWetHair = /\bwet\b|\bdamp\b|hydro|ocean-soaked|drenched|post-swim|wet-look/i.test((values.hair?.label || '') + ' ' + psFullHairDesc + ' ' + (values.makeover?.text || ''));
      if (checkState.hairStrands && detailLevel !== 'compact') {
        if (isDeepOrHeavyVeil) checks.push('Continuous fine-tooth-combed glossy satin sheet over the covered facial zone with zero patchy gaps.');
        else if (photoHairMoisture === 'wet') checks.push('Soaked Hair Strand Physics: Heavy saturated wet strand separation clinging smoothly around temples with organic scalp emergence.');
        else if (photoHairMoisture === 'damp') checks.push('Damp Hair Strand Physics: Cleanly aligned damp hair strands with subtle translucent moisture luster and organic root emergence.');
        else checks.push('Individual hair strands emerging organically from the scalp parting with fine temple baby hairs and subtle flyaways.');
      }
      if (checkState.hairTexturePreserve || preserveHairTexture) {
        const isAiTex = root.AfterglowRefPicker?.isFeatureInherited('hairTexture');
        checks.push(isPsAiFace ? (isAiTex ? 'Transfer authentic natural hair strand texture from the reference photo onto this newly synthesized model.' : 'Render authentic natural hair strand texture freshly synthesized for this new model.') : "Preserve the reference subject's natural organic hair texture, strand density, and fiber thickness without unrequested perm or synthetic distortion.");
      }
      if (checkState.fabric) checks.push('Render realistic fabric weight, stitching, folds, seams, fit and garment behavior.');
      if (checkState.hands) checks.push('Keep hands, fingers and anatomy believable with natural hand placement.');
      if (checkState.lightingReal) checks.push('Maintain consistent, physically believable lighting, reflections, shadows and highlights.');
      if (checkState.waterReal && (photoHairMoisture !== 'dry' || psIsExplicitWetHair)) checks.push('Authentic water droplets, believable wet hair clumping, and damp fabric saturation; realistic physics without artificial plastic gloss.');
      if (checkState.retouch) checks.push('Avoid excessive beauty retouching, plastic skin, synthetic gloss and artificial filters.');
      if (checkState.accessoryKeep) {
        if (isPsAiFace) { if (root.AfterglowRefPicker?.isFeatureInherited('accessories')) checks.push('Style contemporary jewelry harmonized with the wardrobe.'); }
        else checks.push('Retain signature reference accessories when visible and requested, such as glasses, a nose ring or recognizable jewelry.');
      }
      const isSeamlessBg = /seamless|white studio|cyclorama|paper backdrop|solid .*backdrop/i.test(val('background') || '');
      if (checkState.backgroundReal && !isSeamlessBg) checks.push('Use plausible environmental details and a lived-in scene rather than generic or artificial background elements.');
      if (checkState.noMirror) checks.push('Avoid mirrors and reflection-heavy surfaces; do not create duplicate or inaccurate reflections.');
      if (checkState.noText) checks.push('No text overlays, logos, graphic labels or watermarks.');
      if (checkState.candid) checks.push('Keep body language and expression candid, natural and spontaneous rather than stiffly staged.');

      const mode = val('mode');
      const isPsSinglePackMode = (outputType === 'collage' && psCollageGridLayout === 'single');
      const isPsMultiPanel = (outputType === 'collage' && !isPsSinglePackMode) || outputType === 'free_series';
      const effectiveOutputFormat = (outputType === 'collage') ? (isPsSinglePackMode ? 'single' : (psCollageGridLayout === '2x3' ? 'contact' : (psCollageGridLayout === 'triptych' ? 'triptych' : (psCollageGridLayout === 'set' ? 'set' : 'collage')))) : outputType;
      const collageKeepNouns = [isPsAiFace ? 'newly synthesized female model' : 'same single woman'];
      if (psCollageLockHair) collageKeepNouns.push('haircut');
      if (psCollageLockOutfit) collageKeepNouns.push('outfit');
      collageKeepNouns.push('color grade');
      const collageKeepText = `${collageKeepNouns.join(', ')} and overall scene`;
      const outputTextMap = {
        single: (checkState.soloSubject || styleRef)
          ? (hasMalePresence ? 'Create one finished photorealistic image featuring the female model with the specified male co-star / crew interaction (she is strictly the solitary woman in the frame).' : 'Create one finished photorealistic image featuring strictly one solo female subject with zero other people, no hairstylist, and no hands in her hair.')
          : (hasMalePresence ? 'Create one finished photorealistic image featuring the female model with the specified male co-star / crew interaction (solitary female model rule).' : 'Create one finished photorealistic image.'),
        collage: `Create one 2×2 collage with four clearly distinct poses and expressions. Keep the ${collageKeepText} consistent across all four panels${(!effectiveHasMale && (checkState.soloSubject || styleRef)) ? ' (strictly solo female subject in all frames, no secondary person or stylist)' : (effectiveHasMale ? ' (solitary female model rule: zero secondary women)' : '')}.`,
        free_series: `Generate one single composite image containing ${freeSeriesCount} distinct, non-identical candid 35mm documentary frames separated by thin dark divider borders. Keep the same subject, haircut, outfit, grounded architectural depth, and scene continuity across all ${freeSeriesCount} frames while varying camera angle, focal length, pose, and natural expression per frame${effectiveHasMale ? ' (solitary female model rule: zero secondary women)' : ((checkState.soloSubject || styleRef) ? ' (strictly solo female subject only)' : '')}.`,
        set: `Create four separate photorealistic images with different poses and expressions. Keep the ${isPsAiFace ? 'newly synthesized female model' : 'same single woman'}, haircut, outfit and overall visual styling consistent across the set${(checkState.soloSubject || styleRef) ? ' (solo female subject only)' : ''}.`,
        triptych: `Create one three-panel editorial triptych with three distinct candid poses; maintain continuity of identity, hairstyle, outfit and setting across panels${hasMalePresence ? ' (solitary female model rule: zero secondary women)' : ' (solo female subject only)'}.`,
        contact: `Create one six-frame contact sheet with varied candid poses and facial expressions; maintain the same identity, hairstyle, outfit, setting and mood in every frame${hasMalePresence ? ' (solitary female model rule: zero secondary women)' : ' (solo female subject only)'}.`
      };
      let finalOutputText = outputTextMap[effectiveOutputFormat] || outputTextMap.single;

      const outfitSummary = (wardrobeMode === 'separates')
        ? `a modern two-piece separates ensemble featuring ${val('topPiece') || 'a minimalist white ribbed racerback crop tank top'} paired with ${val('bottomPiece') || 'high-waisted vintage wash denim cutoff shorts'}, with ${val('midriffStyling') || 'bare midriff with natural skin texture & subtle tone'}`
        : (val('outfit') || 'editorial wardrobe ensemble');

      const rawHairBlueprint = (styleRef && transferToggles?.hair)
        ? 'authentic salon-styled mid-height ponytail with softly rounded crown and natural scalp volume; delicate arched bottleneck curtain bangs parted at the center hairline with brow-grazing wispy strands curving gracefully outward around the temples to frame the cheekbones with piecey separation; side hair combed smoothly back and tucked behind the ears; ponytail anchored at the mid-occipital back of the head into a relaxed mid ponytail with a straight-to-softly-tapered tail falling flush against the nape of the neck just above the shoulders with soft tousled ends; 100% authentic natural silky-fine Indian hair texture with organic strand separation and healthy sheen'
        : psFullHairDesc;
      const hairBlueprint = sanitizeHairForVeil(rawHairBlueprint, psTier);
      const psMakeupSafe = sanitizeMakeupForVeil(val('makeup'), psTier);

      let moisturePhysicsLine = 'Transitional Hair Physics: Balanced natural strand separation and authentic texture matching the selected wet/dry styling cues.';
      if (photoHairMoisture === 'wet') moisturePhysicsLine = "Mandatory Soaked Wet Hair Physics: The female model's hair is thoroughly water-soaked and dripping wet—heavy dark wet hair ribbons clinging flush against her scalp, temples, cheeks, and neck with glistening aquatic water sheen and zero dry fluffy flyaways.";
      else if (photoHairMoisture === 'damp') moisturePhysicsLine = 'Damp Hair Physics: Evenly misted damp hair texture with fine translucent water droplets catching light and softly clumped strand separation.';
      else if (!psIsExplicitWetHair) moisturePhysicsLine = 'Dry Blown-Out Hair Physics: Completely dry, freshly blown-out airy hair with natural bounce, lightweight separation, and zero water dampness or wet clumping.';

      const lines = [];
      let dynamicHeader = 'REFERENCE-IMAGE EDIT · BOLD POST-MAKEOVER PHOTOSHOOT';
      if (isPsAiFace) dynamicHeader = `${psRefDirectives?.headerPrefix || 'AI-GENERATED FACE WITH SELECTIVE REFERENCE TRANSFER'} · BOLD POST-MAKEOVER PHOTOSHOOT`;
      else if (isFemaleGroomingMen) dynamicHeader = 'REFERENCE-IMAGE EDIT · FEMALE MODEL GROOMING & PAMPERING SHOOT';
      else if (hasMalePresence) dynamicHeader = 'REFERENCE-IMAGE EDIT · EDITORIAL CO-STAR & CREW PHOTOSHOOT';
      else if (!mode.startsWith('Edit')) dynamicHeader = 'REFERENCE-GUIDED PORTRAIT · BOLD POST-MAKEOVER PHOTOSHOOT';
      if (isPsAiFace && psRefDirectives?.frontLoadedSubject) lines.push(psRefDirectives.frontLoadedSubject);
      lines.push(dynamicHeader);

      const isOverlapBase = outputType === 'collage';
      const overlapHairObj = (isOverlapBase && psCollageOverlapHair && psCollagePresetHairKey !== 'keep') ? (COLLAGE_UPLOADED_HAIRS?.[psCollagePresetHairKey] || null) : null;
      const overlapOutfitObj = (isOverlapBase && psCollageOverlapOutfit && psCollagePresetOutfitKey !== 'keep') ? (COLLAGE_UPLOADED_OUTFITS?.[psCollagePresetOutfitKey] || null) : null;
      const overlapGlassesObj = (isOverlapBase && psCollageOverlapGlasses && psCollagePresetGlassesKey !== 'keep') ? (COLLAGE_UPLOADED_GLASSES?.[psCollagePresetGlassesKey] || null) : null;

      const psCamFront = [val('framing'), val('angle')].filter(Boolean).join(', ');
      if (psCamFront && !hasPsObfusc) {
        const psCamHairNote = overlapHairObj?.hairLabel || (root.AfterglowRefPicker?.isFeatureInherited('haircut') ? 'from reference photo' : (values.hair?.label || 'selected hairstyle'));
        if (isPsMultiPanel) {
          lines.push(`[MULTI-PANEL CAMERA BASELINE: Use ${psCamFront} as the overall visual/lens baseline, discarding the reference photo's original crop — each panel below independently sets its own camera angle, side, and framing while applying the selected hairstyle (${psCamHairNote}).]`);
        } else {
          lines.push(`[CAMERA & COMPOSITION OVERRIDE: Re-shoot this scene from a brand-new camera position: ${psCamFront}. Strictly IGNORE and DISCARD the reference photo's original camera angle, crop, and sideways body/shoulder orientation, while strictly applying the selected hairstyle (${psCamHairNote}) and requested styling in this new camera perspective.]`);
        }
      }
      lines.push('');

      const psHairArch = detectHairArchitecture(values.hair, psFullHairDesc);
      const psVeilRuleObj = getVeilRule(psTier, psHairArch);
      lines.push(isPsAiFace ? 'PRIMARY SUBJECT & AI-GENERATED FACE:' : 'PRIMARY SUBJECT & EDITORIAL STYLING:');

      if (isPsAiFace) {
        psRefDirectives.primaryBullets.forEach(b => lines.push(b));
        lines.push(`• Hair Moisture & Fiber: ${moisturePhysicsLine}`);
        if (psFaceCovVal) lines.push(`• Face-behind-hair veil: ${psFaceCovVal}.`);
        const psObfuscClause = buildObfuscClause(psObfuscMode, psHairArch, { hasMalePresence });
        if (psObfuscClause) lines.push('• ' + psObfuscClause);
        if (psVeilRuleObj?.primary) lines.push(psVeilRuleObj.primary);
      } else {
        const psEffectiveMakeup = root.AfterglowRefPicker?.isFeatureInherited('makeup') ? root.AfterglowRefPicker.getInheritedFieldText('makeup') : (psMakeupSafe || val('makeup') || 'natural editorial makeup');
        const psMakeupClean = psEffectiveMakeup.replace(/^makeup:\s*/i, '');
        const outfitLine = (!overlapOutfitObj?.outfitDesc && root.AfterglowRefPicker?.isFeatureInherited('wardrobe'))
          ? `• Model (Reference Subject): Same adult woman from reference photo wearing exact wardrobe & garment construction from reference photo; makeup: ${psMakeupClean}.`
          : `• Model (Reference Subject): Same adult woman from reference photo wearing ${overlapOutfitObj?.outfitDesc || outfitSummary}; makeup: ${psMakeupClean}.`;
        lines.push(outfitLine);
        if (overlapHairObj?.hairDesc) lines.push(`• Signature Post-Makeover Haircut (Collage Overlap Override): Authentic natural hair sculpted into ${overlapHairObj.hairLabel} (${overlapHairObj.hairDesc}).${psFaceCovVal ? ' Face-behind-hair veil: ' + psFaceCovVal + '.' : ''}`);
        else if (root.AfterglowRefPicker?.isFeatureInherited('haircut')) lines.push(`• Signature Post-Makeover Haircut: Replicate the exact hairstyle silhouette, length, haircut, and parting directly from the reference photo.${psFaceCovVal ? ' Face-behind-hair veil: ' + psFaceCovVal + '.' : ''}`);
        else lines.push(`• Signature Post-Makeover Haircut: Authentic natural hair sculpted into ${hairBlueprint}.${psFaceCovVal ? ' Face-behind-hair veil: ' + psFaceCovVal + '.' : ''}`);
        lines.push(`• Hair Moisture & Fiber: ${moisturePhysicsLine}`);
        const psObfuscClause = buildObfuscClause(psObfuscMode, psHairArch, { hasMalePresence });
        if (psObfuscClause) lines.push('• ' + psObfuscClause);
        if (isFaceHidden) lines.push('• Identity Rule: Maintain her authentic facial features, natural skin tone, natural hair texture, and silhouette while respecting that her face is turned sideways looking away and not visible to the lens.');
        else if (isFullVeil) lines.push('• Identity Rule: Maintain her natural skin tone, hair density, and silhouette while keeping 95–100% of her face frontally veiled behind a continuous, sleek, fine-tooth-combed glossy hair veil matched strictly to her haircut length + chin-tucked poise.');
        else if (isPs80_85) lines.push('• Identity Rule: Maintain her natural skin tone, hair density, and lower-chin/lip skin texture while hiding 80–85% of her upper face beneath a continuous glossy front hair sheet matched to her haircut length + slight chin dip.');
        else if (isPs65_70) lines.push('• Identity Rule: Maintain her natural skin tone and hair density while hiding ~65–70% of her face (forehead, both eyebrows, nose bridge, and one full eye 100% unseen) behind a sleek fine-tooth-combed satin sweep + 3/4 chin dip.');
        else if (psTier === '50' || psTier === '40_45') lines.push('• Identity Rule: Retain her recognizable identity on her exposed lower face and single uncovered eye, while keeping the opposite eye 100% hidden behind a continuous sleek glossy diagonal hair wave.');
        else lines.push('• Identity Rule: Retain her recognizable facial identity, authentic facial structure, natural eye shape, and realistic skin texture with visible pores.');
        if (!isFaceHidden && !isFullVeil && root.AfterglowRefPicker?.getRetainFaceBullets) root.AfterglowRefPicker.getRetainFaceBullets(psRefDirectives).forEach(b => lines.push(b));
        if (psVeilRuleObj?.primary) lines.push(psVeilRuleObj.primary);
        if (psRefDirectives?.hasAnyFeature && root.AfterglowRefPicker?.getSelectiveRefBullets) {
          const psEx = [];
          if (outputType === 'collage') {
            if (psCollageOverlapHair && psCollagePresetHairKey !== 'keep') psEx.push('haircut');
            if (psCollageOverlapOutfit && psCollagePresetOutfitKey !== 'keep') psEx.push('wardrobe');
            if (psCollageOverlapGlasses && psCollagePresetGlassesKey !== 'keep') psEx.push('accessories');
          }
          root.AfterglowRefPicker.getSelectiveRefBullets(psRefDirectives, ['hairTexture', 'hairColor', 'makeup', 'accessories', 'pose', 'background'], psEx).forEach(b => lines.push(b));
        }
      }
      if (hasMalePresence) {
        const cleanMalePresenceLabel = String(values.malePresence.label || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/^[^·\n]+?\s*·\s*/, '').trim();
        lines.push(`• Shoot Setup & Presence: ${cleanMalePresenceLabel} — ${val('maleInteraction')}.`);
        lines.push('• Cast Continuity Rule: Exactly one female model in frame; all co-stars and crew are male with zero secondary women.');
      }
      lines.push('', 'CREATIVE INTENT');
      if (isPsAiFace) {
        const aiScopeClause = (psRefDirectives?.activeFeatures?.length === 8)
          ? 'retaining the complete original wardrobe, hairstyle, makeup palette, pose, and environment from the reference photo while synthesizing an entirely independent adult female model'
          : (psRefDirectives?.hasAnyFeature
              ? `Synthesize a brand-new adult female model with an independent face, transferring ONLY the explicitly selected reference attributes [${psRefDirectives.summaryText}] while styling all remaining attributes from the studio direction below`
              : 'Create a completely original photograph featuring this newly generated adult female model with autonomous studio styling');
        if (isFemaleGroomingMen) lines.push(`${aiScopeClause}. Capture this newly synthesized adult female model as the active barber/grooming practitioner attending to a seated male client. Overall attitude: ${val('mood')}.`);
        else lines.push(`${aiScopeClause}. Capture this newly synthesized adult female model during a bold, confident, candid fashion photoshoot. Overall attitude: ${val('mood')}.${hasMalePresence ? ' Features dynamic interactions with her male colleague / creative crew (sole woman in frame).' : ''} Make it feel like a genuine moment between poses.`);
      } else {
        if (isFemaleGroomingMen) lines.push(`${mode}. Capture the same adult woman as the active barber/grooming practitioner attending to a seated male client. Overall attitude: ${val('mood')}.`);
        else lines.push(`${mode}. Capture the same adult woman just after her makeover, during a bold, confident, candid fashion photoshoot. Overall attitude: ${val('mood')}.${hasMalePresence ? ' Features dynamic interactions with her male colleague / creative crew (sole woman in frame).' : ''} Make it feel like a genuine moment between poses.`);
      }
      lines.push('', 'MAKEOVER MOMENT');
      let moVal = S(val('makeover'));
      if (isFemaleGroomingMen) moVal = 'the adult female model is captured in an intimate, artisan grooming and pampering session as the active practitioner shaving, detailing, or performing soothing massage on her seated male partner';
      else if (!hasMalePresence && ((styleRef && transferToggles?.hair) || checkState.soloSubject) && /stylist|styling chair|barber detailing|straight[- ]razor/i.test(moVal)) moVal = 'the sleek post-makeover haircut has just been completed, showcasing her finished salon styling with a confident, candid reaction as a solo subject';
      lines.push(moVal ? (moVal.charAt(0).toUpperCase() + moVal.slice(1) + '.') : '', '', 'HAIR AND BEAUTY');

      const isRefHaircut = root.AfterglowRefPicker?.isFeatureInherited('haircut');
      const isRefHairTexture = root.AfterglowRefPicker?.isFeatureInherited('hairTexture');
      const isRefHairColor = root.AfterglowRefPicker?.isFeatureInherited('hairColor');
      const isRefMakeup = root.AfterglowRefPicker?.isFeatureInherited('makeup');
      const isRefWardrobe = root.AfterglowRefPicker?.isFeatureInherited('wardrobe');
      const isRefAccessories = root.AfterglowRefPicker?.isFeatureInherited('accessories');
      const isRefPose = root.AfterglowRefPicker?.isFeatureInherited('pose');
      const isRefBg = root.AfterglowRefPicker?.isFeatureInherited('background');

      const textureDirective = isRefHairTexture ? root.AfterglowRefPicker.getInheritedFieldText('hairTexture')
        : ((preserveHairTexture || values.hairTexture?.label?.includes('Preserve original'))
          ? (isPsAiFace ? 'freshly synthesized natural hair texture, realistic strand thickness, strand density, and authentic hair fiber behavior' : "preserve the subject's authentic natural hair texture, strand density, and organic fiber behavior from the reference image")
          : (val('hairTexture') || 'natural hair texture with realistic strand separation'));
      const rawPsHairCol = val('hairColor');
      const hairColorDirective = isRefHairColor
        ? root.AfterglowRefPicker.getInheritedFieldText('hairColor')
        : (isPsAiFace && /reference/i.test(rawPsHairCol)
            ? 'natural rich dark hair color with realistic depth and healthy shine'
            : (rawPsHairCol || 'natural rich hair color'));
      const rawPsMakeup = psMakeupSafe || val('makeup') || 'natural editorial makeup';
      const makeupDirective = isRefMakeup
        ? root.AfterglowRefPicker.getInheritedFieldText('makeup')
        : (isPsAiFace && /reference/i.test(rawPsMakeup)
            ? "fresh, natural editorial makeup tailored to this new model's distinct facial features (clean neutral tones, soft eyeliner, and natural lip finish)"
            : rawPsMakeup);
      const hasActiveHeavyVeil = ['25_30', '40_45', '50', '65_70', '80_85', '95_100'].includes(psTier);
      const rawHairFinish = val('hairFinish') || 'touchable salon texture';
      const psHairFinish = (photoHairMoisture === 'wet') ? 'high-gloss wet finish with clumped strand separation and natural liquid sheen' : rawHairFinish;

      if (overlapHairObj?.hairDesc) lines.push(`Hairstyle: ${sanitizeHairForVeil(overlapHairObj.hairDesc, psTier)}.${psFaceCovVal ? ' Face-behind-hair veil: ' + psFaceCovVal + '.' : ''} Hair texture: ${textureDirective}. Hair color: ${hairColorDirective}. Finish: ${psHairFinish}. Makeup: ${makeupDirective}.`);
      else if (isRefHaircut) lines.push(`Hairstyle: ${root.AfterglowRefPicker.getInheritedFieldText('haircut')}.${psFaceCovVal ? ' Face-behind-hair veil: ' + psFaceCovVal + '.' : ''} Hair texture: ${textureDirective}. Hair color: ${hairColorDirective}. Finish: ${psHairFinish}. Makeup: ${makeupDirective}.`);
      else if (styleRef && transferToggles?.hair) lines.push(`Hairstyle: ${hairBlueprint}.${psFaceCovVal ? ' Face-behind-hair veil: ' + psFaceCovVal + '.' : ''} Finished solo hairstyle with zero hairdresser, stylist, or hands touching her hair. Hair texture: ${textureDirective}. Hair color: ${hairColorDirective}. Finish: ${psHairFinish}. Makeup: ${makeupDirective}.`);
      else {
        const psMoistureClause = (photoHairMoisture === 'wet') ? ' Hair moisture: thoroughly water-soaked dripping wet hair with liquid specular sheen and heavy clumped ribbons.' : (photoHairMoisture === 'damp' ? ' Hair moisture: evenly spray-misted damp strands with fine droplets and cool sheen.' : (!psIsExplicitWetHair ? ' Hair moisture: completely dry, airy, blown-out strands with zero wet clumping.' : ''));
        lines.push(`Hairstyle: ${sanitizeHairForVeil(psFullHairDesc, psTier)}.${psFaceCovVal ? ' Face-behind-hair veil: ' + psFaceCovVal + ' (preserve back haircut length and silhouette intact).' : ''}${psMoistureClause} Hair texture: ${textureDirective}. Hair color: ${hairColorDirective}. Finish: ${psHairFinish}. Makeup: ${makeupDirective}. Make the haircut immediately readable, with a convincing silhouette, realistic strand separation, natural volume and movement.`);
      }

      if (psFaceCovVal && psTier !== 'auto' && (!(styleRef && transferToggles?.hair) || hasActiveHeavyVeil)) {
        lines.push('', 'HAIR VEIL DIRECTIVE (MANDATORY — STRICT FACIAL COVERAGE ENFORCEMENT):', `• Selected Tier: ${psFaceCovLabel}`, `• Drape & Coverage: ${psFaceCovVal}`, `• Strict Enforcement: ${psVeilRuleObj?.strict || ''}`, `• Silhouette Integrity: Strictly keep the chosen haircut (${overlapHairObj?.hairLabel || (isRefHaircut ? 'the reference haircut' : (values.hair?.label || 'selected style'))}) authentic in length, crown, and shape.`, '');
      }

      lines.push('', 'WARDROBE AND STYLING');
      const rawPsAcc = val('accessories') || 'minimal tasteful jewelry';
      const accDirective = isRefAccessories
        ? root.AfterglowRefPicker.getInheritedFieldText('accessories')
        : (isPsAiFace && /reference/i.test(rawPsAcc)
            ? 'tasteful contemporary accessories chosen to complement the outfit (strictly zero reference jewelry or nose ring)'
            : rawPsAcc);
      const accWithGlasses = overlapGlassesObj?.glassesDesc ? (psCollagePresetGlassesKey === 'none' ? `${accDirective}, ${overlapGlassesObj.glassesDesc}` : `${overlapGlassesObj.glassesDesc}, ${accDirective}`) : accDirective;
      if (overlapOutfitObj?.outfitDesc) lines.push(`Outfit: ${overlapOutfitObj.outfitDesc}. Accessories: ${accWithGlasses}. Preserve realistic garment construction and fabric behavior.`);
      else if (isRefWardrobe) lines.push(`Outfit: ${root.AfterglowRefPicker.getInheritedFieldText('wardrobe')} Accessories: ${accWithGlasses}. Preserve realistic garment construction and fabric behavior.`);
      else lines.push(`Outfit: ${outfitSummary}. Garment fit: ${val('outfitFit')}. Accessories: ${accWithGlasses}. Let the wardrobe feel bold, fashion-forward, sophisticated and adult without looking costume-like. Preserve realistic garment construction and fabric behavior.`);
      lines.push('');

      const exprRawPs = root.AfterglowRefPicker?.resolveEffectiveExpression ? root.AfterglowRefPicker.resolveEffectiveExpression(S(val('expression'))) : S(val('expression'));
      const exprCleaned = sanitizeHiddenFaceText(isPsAiFace ? sanitizeForAiFace(exprRawPs) : exprRawPs, hideEyes, psTier, psObfuscMode);
      const poseCleaned = sanitizeHiddenFaceText(isPsAiFace ? sanitizeForAiFace(S(val('pose'))) : S(val('pose')), hideEyes, psTier, psObfuscMode);
      const maleInterSafe = sanitizeHiddenFaceText(isPsAiFace ? sanitizeForAiFace(S(val('maleInteraction'))) : S(val('maleInteraction')), hideEyes, psTier, psObfuscMode);

      if (isPsSinglePackMode) {
        lines.push('POSE AND EXPRESSION', 'Pose & Expression: Controlled by Single-Image Hero Scene Pack below.');
      } else if (outputType === 'collage' && psCollagePack !== 'auto') {
        lines.push('POSE AND EXPRESSION', 'Pose & Expression: Controlled individually per panel in COLLAGE PANEL CHOREOGRAPHY below.');
      } else if (isRefPose) {
        lines.push('POSE AND EXPRESSION', `Pose: ${root.AfterglowRefPicker?.getInheritedFieldText('pose') || poseCleaned}. Expression: ${exprCleaned}. Keep body language open and relaxed.`);
      } else if (hasMalePresence) {
        lines.push(isFemaleGroomingMen ? 'FEMALE MODEL PROTAGONIST & ACTIVE GROOMING ACTION' : 'MALE PRESENCE & EDITORIAL CO-STAR / CREW INTERACTION');
        lines.push(`Action & posture: ${maleInterSafe}. Solitary female model rule: zero secondary women.`);
        lines.push('', 'POSE AND EXPRESSION', `Pose: ${maleInterSafe}. Expression: ${exprCleaned}. Overall attitude: ${val('mood')}.`);
      } else {
        lines.push('POSE AND EXPRESSION', `Pose: ${poseCleaned}. Expression: ${exprCleaned}. Hand / gesture detail: ${val('gesture')}. Keep the body language open, believable and relaxed.`);
      }
      lines.push('');
      if (isFaceHidden) lines.push('FACE CONCEALMENT & OCCLUSION', '• Face concealment directive: The model is turned sideways looking away from the camera with her face not visible to the lens.', '');

      lines.push('CAMERA AND FRAMING');
      lines.push(hasPsObfusc
        ? `Camera framing: deferred to active Face Privacy & Concealment directive above. Lens / perspective: ${val('lens')}. Composition: ${val('composition')}. Aspect ratio: ${val('aspect')}.`
        : (isPsMultiPanel
          ? `Baseline framing & camera (each panel below varies camera side, angle & crop naturally): Framing: ${val('framing')}.${val('angle') ? ' Camera angle: ' + val('angle') + '.' : ''} Lens / perspective: ${val('lens')}. Composition: ${val('composition')}. Aspect ratio: ${val('aspect')}.`
          : `MANDATORY CAMERA & FRAMING OVERRIDE (re-shoot from this exact new camera position): Framing: ${val('framing')}.${val('angle') ? ' Camera angle: ' + val('angle') + '.' : ''} Lens / perspective: ${val('lens')}. Composition: ${val('composition')}. Aspect ratio: ${val('aspect')}.`));
      lines.push('', 'SCENE, LIGHT AND FINISH');
      if (isRefBg) lines.push(`Location: ${root.AfterglowRefPicker.getInheritedFieldText('background')} Lighting: ${val('lighting')}. Photography style: ${val('style')}. Color grade: ${val('grade')}. Image quality: ${val('quality')}.`);
      else {
        const psRawBg = S(val('background'));
        const psBgFinal = isPsAiFace ? neutralizeHeritageForAiFace(psRawBg) : psRawBg;
        const psRawPlace = val('placeDetail') ? S(val('placeDetail')) : '';
        const psPlaceFinal = isPsAiFace && psRawPlace ? neutralizeHeritageForAiFace(psRawPlace) : psRawPlace;
        lines.push(`Location: ${psBgFinal}.${psPlaceFinal ? ' Setting detail: ' + psPlaceFinal + '.' : ''} Lighting: ${val('lighting')}. Photography style: ${val('style')}. Color grade: ${val('grade')}. Image quality: ${val('quality')}.`);
      }
      lines.push('');

      const HAIR_MICRO_IDS = new Set(['fringe', 'parting', 'hairVolume', 'hairAccessories', 'hairTexture', 'hairLength', 'ponyStyle', 'ponyBaseHeight', 'ponyBaseWrap', 'ponyTailStyle', 'ponyTailFall', 'ponyTailEnd', 'sideSweepSide', 'sideSweepFlip', 'sideSweepEnd', 'sideSweepFinish']);
      const isTightFraming = /close-up|head-and-shoulders|detail crop|side-profile|headshot/i.test(val('framing') || '');
      const extraLines = detailLevel === 'compact' ? [] : Object.entries(extraFieldDefs).filter(([id]) => {
        if (id === 'cameraDistance' && values.framing?.text) return false;
        if (HAIR_MICRO_IDS.has(id)) return false;
        if (hasMalePresence && (id === 'stance' || id === 'gesture' || id === 'motion')) return false;
        if (isTightFraming && id === 'footwear') return false;
        if (hideEyes && (id === 'eyewear' || id === 'eyeLook' || id === 'gaze' || id === 'browStyle')) return false;
        if ((psTier === '95_100' || psObfuscMode === 'turned_away' || psObfuscMode === 'chiaroscuro_shadow') && id === 'lipLook') return false;
        if ((isRefWardrobe || overlapOutfitObj) && (id === 'outfitFit' || id === 'fabric' || id === 'neckline' || id === 'sleeves' || id === 'layering' || id === 'palette')) return false;
        if ((isRefAccessories || overlapGlassesObj) && (id === 'accessories' || id === 'eyewear' || id === 'bag' || id === 'footwear' || id === 'nailStyle' || id === 'hairAccessories')) return false;
        if (isRefMakeup && (id === 'makeup' || id === 'lipLook' || id === 'eyeLook' || id === 'browStyle' || id === 'complexion')) return false;
        if (isRefPose && (id === 'pose' || id === 'stance' || id === 'gesture' || id === 'motion')) return false;
        if (isRefBg && (id === 'background' || id === 'placeDetail' || id === 'sceneCategory')) return false;
        return val(id);
      }).map(([id, f]) => `${f.label}: ${sanitizeHiddenFaceText(S(val(id)), hideEyes, psTier, psObfuscMode)}.`);
      if (extraLines.length) lines.push('ADDITIONAL CREATIVE DETAILS', extraLines.join('\n'), '');

      lines.push('IDENTITY AND REALISM CHECKLIST');
      if (effectiveOutputFormat !== 'single' && root.AfterglowRealism?.getMultiFrameRealismBullet) {
        const mfCount = (outputType === 'free_series') ? freeSeriesCount : (outputType === 'collage' ? (psCollageGridLayout === '2x3' ? 6 : (psCollageGridLayout === 'triptych' ? 3 : 4)) : 4);
        lines.push([...checks, root.AfterglowRealism.getMultiFrameRealismBullet({ frameCount: mfCount, isSalon: false })].map(x => '• ' + x).join('\n'));
      } else {
        lines.push(checks.map(x => '• ' + x).join('\n'));
      }
      if (styleRef) {
        const srNote = typeof styleRef === 'string' ? styleRef : (styleRef?.note || '');
        const srParts = ['hair', 'outfit', 'palette', 'scene'].filter(k => transferToggles?.[k]);
        if (srParts.length) {
          lines.push('', 'IMAGE 2 STYLE REFERENCE TRANSFER', `Transfer ONLY [${srParts.join(', ')}] from Image 2${srNote ? `: ${srNote}` : ''} while strictly keeping the subject's identity and solo/cast rules intact.`);
        }
      }
      if (customDirection.trim()) lines.push('', 'ADDITIONAL CREATIVE DIRECTION', customDirection.trim());
      if (isPsAiFace && psRefDirectives?.closingMandate) lines.push('', psRefDirectives.closingMandate);

      let negatives = ['identity drift', 'different face', 'unrequested facial feature changes', 'body reshaping', 'over-smoothed waxy skin', 'plastic skin', 'synthetic hair clumps', 'wig-like hairline', 'painted-on scalp part', 'plastic mannequin hair', 'uniform CGI hair sheen', 'helmet-like hair', 'distorted hands', 'malformed fingers', 'wardrobe artifacts', 'impossible fabric folds', 'stiff posing', 'vacant expressions', 'excessive saturation', 'oversharpening', 'fake AI lighting', 'duplicate accessories', 'obvious AI artifacts'];
      if (isPsAiFace) negatives = negatives.filter(n => !n.includes('identity drift') && !n.includes('unrequested facial feature'));
      if (psRefDirectives?.negativeAdditions?.length) negatives.push(...psRefDirectives.negativeAdditions);
      if (effectiveHasMale) negatives.push('any secondary woman, female co-model, female stylist, female makeup artist, female assistant, or other women in background');
      else if (checkState.soloSubject || styleRef) negatives.push('hairdresser, hair stylist, barber, salon staff, man working on hair, secondary person, stylist hands, scissors, salon cape, multiple people');
      if (isOverlapBase && psCollageOverlapGlasses && psCollagePresetGlassesKey === 'none') negatives.push('eyeglasses, sunglasses, glasses, spectacles');
      if (isFaceHidden) negatives.push('visible face, front facial view, frontal eyes, open direct eye contact, revealing hidden face');
      const psObfNegs = getObfuscNegatives(psObfuscMode);
      if (psObfNegs.length) negatives.push(...psObfNegs);
      if (psVeilRuleObj?.neg) negatives.push(psVeilRuleObj.neg);
      if (photoHairMoisture === 'wet') negatives.push('dry hair, blown-out airy volume, static flyaways, dry puffy crown, dry un-clumped strands');
      else if (photoHairMoisture === 'damp') negatives.push('completely dry fluffy hair, static flyaways');
      else if (!psIsExplicitWetHair) negatives.push('soaked wet hair, dripping hair, wet slicked scalp');
      if (checkState.hairTexturePreserve || preserveHairTexture) negatives.push('altered hair texture, artificial curls, synthetic perm, heat-damaged hair texture');
      if (checkState.noMirror) negatives.push('mirrors and incorrect reflections');
      if (checkState.noText) negatives.push('text overlays, logos and watermarks');
      if (outputType === 'collage' && psCollageHideBust && root.AfterglowCollages?.getBustNegatives) negatives.push(...root.AfterglowCollages.getBustNegatives(true));
      const psActivePackObj = COLLAGE_POSE_PACKS[psCollagePack];
      const isPsHairCutCollage = outputType === 'collage' && !isPsSinglePackMode && !!(root.AfterglowCollages?.isHairCuttingText?.([
        psCollagePack, psActivePackObj?.label || '', ...(psActivePackObj?.panels || []), ...(psForgedPanels || [])
      ].join(' ')) || isFemaleGroomingMen);
      const applyPsNoCape = isPsHairCutCollage && psCollageNoCape;

      if (isPsSinglePackMode) {
        const spObj = root.AfterglowSinglePacks?.photoshoot?.packs?.[psSinglePack];
        if (spObj) {
          const psSelHairName = overlapHairObj?.hairLabel || (isRefHaircut ? 'the reference haircut' : (values.hair?.label || 'the selected haircut'));
          lines.push('', 'SINGLE-IMAGE HERO SCENE DIRECTION');
          if (spObj.twoPerson) lines.push('TWO-PERSON PORTRAIT LOCK: Frame the exact same adult female model with her male partner in authentic natural chemistry (solitary female model rule).');
          lines.push(`Selected Single-Image Pack: ${spObj.label}`);
          lines.push(sanitizeHiddenFaceText(isPsAiFace ? sanitizeForAiFace(spObj.desc) : spObj.desc, hideEyes, psTier, psObfuscMode));
          lines.push(`Haircut Lock: Strictly render ${psSelHairName}.`);
          if (psSingleNote.trim()) lines.push(`Custom Single-Frame Refinement: ${psSingleNote.trim()}`);
          if (psCollageHideBust && root.AfterglowCollages?.getBustFramingClause) lines.push(root.AfterglowCollages.getBustFramingClause(true));
        }
      } else if (outputType === 'collage' && psCollagePack !== 'auto') {
        const pack = COLLAGE_POSE_PACKS[psCollagePack];
        const panelCount = psCollageGridLayout === '2x3' ? 6 : (psCollageGridLayout === 'triptych' ? 3 : 4);
        const panelPositions = psCollageGridLayout === '2x3' ? ['Top-Left', 'Top-Center', 'Top-Right', 'Bottom-Left', 'Bottom-Center', 'Bottom-Right'] : (psCollageGridLayout === 'triptych' ? ['Left Panel', 'Center Panel', 'Right Panel'] : ['Top-Left', 'Top-Right', 'Bottom-Left', 'Bottom-Right']);
        const psSelHairName = overlapHairObj?.hairLabel || (isRefHaircut ? 'the reference haircut' : (values.hair?.label || 'the selected haircut'));
        lines.push('', psCollageGridLayout === 'set' ? '4-SHOT EDITORIAL SET CHOREOGRAPHY' : 'COLLAGE PANEL CHOREOGRAPHY');
        if (pack && pack.twoPerson) lines.push('TWO-PERSON COLLAGE LOCK: Every panel features the exact same two subjects (the woman matching the selected hairstyle/outfit plus her male partner) with consistent wardrobe, lighting, and natural candid chemistry across all panels.');
        if (psCollageLockHair) lines.push(`HAIRCUT LOCK ACROSS ALL PANELS: Every single panel must feature the exact selected haircut — ${psSelHairName}.`);
        if (psCollageLockOutfit) lines.push(`OUTFIT LOCK ACROSS ALL PANELS: Every single panel must keep the exact same wardrobe/outfit styling without unrequested swaps.`);
        const stripPsCape = (s) => (applyPsNoCape && root.AfterglowCollages?.stripCapeProse) ? root.AfterglowCollages.stripCapeProse(s) : s;
        const isHairPsPack = isPsHairCutCollage;
        const addPsActing = (line, idx) => {
          if (!isHairPsPack || !root.AfterglowCollages) return line;
          const cutMech = root.AfterglowCollages.getCuttingMechanicsDetail?.(line, { noCape: applyPsNoCape, moisture: photoHairMoisture, isSolo: false, panelIdx: idx, panelTotal: panelCount, haircutLabel: psSelHairName, haircutDesc: overlapHairObj?.hairDesc || val('hair') || '', packLabel: pack?.label || '', standing: psCollageStanding }) || '';
          const needsAct = !hideEyes && !/\b(?:smirk|wink|half-smile|smile|laugh|lip-bite|gaze|eyes\b)/i.test(line);
          const act = needsAct ? (root.AfterglowCollages.getHairPanelDirection?.(idx, panelCount, { isConcealed: hideEyes, veilTier: psTier, noMirror: !!checkState.noMirror, sceneText: line }) || '') : '';
          return [line, cutMech, act].filter(Boolean).join(' ');
        };
        if (psForgedPanels && psForgedPanels.length) {
          psForgedPanels.slice(0, panelCount).forEach((p, idx) => lines.push(addPsActing(stripPsCape(sanitizeHiddenFaceText(isPsAiFace ? sanitizeForAiFace(p) : p, hideEyes, psTier, psObfuscMode)), idx)));
        } else if (psCollagePack !== 'custom' && pack && pack.panels.length) pack.panels.slice(0, panelCount).forEach((p, idx) => lines.push(addPsActing(stripPsCape(sanitizeHiddenFaceText(isPsAiFace ? sanitizeForAiFace(p) : p, hideEyes, psTier, psObfuscMode)), idx)));
        else {
          for (let i = 0; i < panelCount; i++) {
            const pSt = psCustomPanels[i] || { poseIdx: 0, exprIdx: 0 };
            const rawPanelLine = `PANEL ${i + 1} (${panelPositions[i]}): Pose: ${pose[pSt.poseIdx]?.text || ''}. Expression: ${expression[pSt.exprIdx]?.text || ''}.`;
            lines.push(addPsActing(stripPsCape(sanitizeHiddenFaceText(isPsAiFace ? sanitizeForAiFace(rawPanelLine) : rawPanelLine, hideEyes, psTier, psObfuscMode)), i));
          }
        }
        const psActingRule = (isHairPsPack && !hideEyes) ? root.AfterglowCollages?.getCollageActingRule?.(false) : '';
        if (psActingRule) lines.push(psActingRule);
        const psEffClothes = overlapOutfitObj?.outfitDesc || (isRefWardrobe ? (root.AfterglowRefPicker.getInheritedFieldText?.('wardrobe') || 'the exact outfit and clothing from the reference photo') : outfitSummary);
        if (applyPsNoCape && root.AfterglowCollages?.getCapeToggleClause) lines.push(root.AfterglowCollages.getCapeToggleClause(true, psEffClothes, psCollageStanding));
        if (isPsHairCutCollage && root.AfterglowCollages?.getPostureClause) lines.push(root.AfterglowCollages.getPostureClause(psCollageStanding));
        if (psCollageHideBust && root.AfterglowCollages?.getBustFramingClause) lines.push(root.AfterglowCollages.getBustFramingClause(psCollageHideBust));
      } else if (outputType === 'collage' && (psCollageHideBust || applyPsNoCape)) {
        const psEffClothes = overlapOutfitObj?.outfitDesc || (isRefWardrobe ? (root.AfterglowRefPicker.getInheritedFieldText?.('wardrobe') || 'the exact outfit and clothing from the reference photo') : outfitSummary);
        if (applyPsNoCape && root.AfterglowCollages?.getCapeToggleClause) lines.push('', root.AfterglowCollages.getCapeToggleClause(true, psEffClothes, psCollageStanding));
        if (psCollageHideBust && root.AfterglowCollages?.getBustFramingClause) lines.push('', root.AfterglowCollages.getBustFramingClause(psCollageHideBust));
      }

      if (applyPsNoCape && root.AfterglowCollages?.getCapeToggleNegatives) negatives.push(...root.AfterglowCollages.getCapeToggleNegatives(true));
      if (isPsHairCutCollage && root.AfterglowCollages?.getPostureNegatives) negatives.push(...root.AfterglowCollages.getPostureNegatives(psCollageStanding));
      if (effectiveOutputFormat !== 'single' && root.AfterglowRealism?.getMultiFrameNegatives) negatives.push(...root.AfterglowRealism.getMultiFrameNegatives({ isSalon: false }));
      if (extraNegative.trim()) negatives.push(extraNegative.trim());
      const dedupedNegs = dedupeNegatives(negatives);
      lines.push('', 'AVOID / NEGATIVE GUIDANCE', dedupedNegs.map(x => '• ' + x).join('\n'));

      if (detailLevel === 'full') {
        const focusClause = hideEyes ? 'Keep the hairstyle silhouette, draped hair veil, and photographic textures in clear focus' : 'Keep the face and hairstyle in clear focus, with photographic detail and natural imperfections';
        const qStr = val('quality') || '';
        const qCap = qStr ? qStr.charAt(0).toUpperCase() + qStr.slice(1) + '.' : '';
        lines.push('', 'OUTPUT INSTRUCTIONS', [finalOutputText, qCap, focusClause + '.'].filter(Boolean).join(' '));
      } else {
        lines.push('', 'OUTPUT', finalOutputText);
      }

      const lookbookMode = ctx.getLookbookMode();
      if (lookbookMode) {
        lookbookShots = buildLookbookSeries(ctx, checks, negatives, extraLines, { isFaceHidden: hideEyes, isFullVeil, veilTier: psTier, obfuscMode: psObfuscMode, isFemaleGroomingMen, outfitDesc: outfitSummary, isAiFace: isPsAiFace });
      }
      syncLookbookUi(ctx);
      const outText = lookbookMode ? (lookbookShots[ctx.getActiveShot()] || lookbookShots.all) : lines.join('\n').replace(/\n{3,}/g, '\n\n');

      const psMoistLabels = { dry: 'Dry & Blown-out', damp: 'Damp / Misted', wet: 'Soaked Wet' };
      const wIds = (wardrobeMode === 'separates') ? ['topPiece', 'bottomPiece'] : ['outfit'];
      const sumIds = (outputType === 'collage' && isTwoPersonPackActive && !hasMalePresence)
        ? ['hair', 'hairFaceCoverage', ...wIds, 'background']
        : (hasMalePresence ? ['hair', 'hairFaceCoverage', ...wIds, 'malePresence', 'maleInteraction', 'background'] : ['hair', 'hairFaceCoverage', ...wIds, 'pose', 'expression', 'background']);
      const summaryTags = sumIds.filter(id => ctx.fields[id] && values[id]).map(id => ({ label: ctx.fields[id].label, value: values[id].label }));
      if (isPsSinglePackMode) {
        const spObj = root.AfterglowSinglePacks?.photoshoot?.packs?.[psSinglePack];
        if (spObj) summaryTags.push({ label: 'Single Hero Pack', value: spObj.label });
      } else if (outputType === 'collage' && psCollagePack !== 'auto') {
        summaryTags.push({ label: 'Collage Pack', value: COLLAGE_POSE_PACKS[psCollagePack]?.label || psCollagePack });
      }
      summaryTags.splice(2, 0, { label: 'Moisture', value: psMoistLabels[photoHairMoisture] || 'Dry' });

      const fieldStatus = {};
      const mark = (id, status, reason, source, extra) => { if (ctx.fields[id]) fieldStatus[id] = extra ? { status, reason, source, ...extra } : { status, reason, source }; };
      if (wardrobeMode === 'separates') {
        mark('outfit', 'ignored', 'Separates mode active', 'wardrobe');
        mark('outfitCategory', 'ignored', 'Separates mode active', 'wardrobe');
      } else {
        ['topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling'].forEach(id => mark(id, 'ignored', 'Full Ensemble mode active', 'wardrobe'));
      }
      if (isPsSinglePackMode) {
        mark('pose', 'overridden', 'Controlled by Single-Image Hero Scene Pack', 'single_pack', { targetSection: 'finish' });
        mark('expression', 'overridden', 'Controlled by Single-Image Hero Scene Pack', 'single_pack', { targetSection: 'finish' });
      } else if (outputType === 'collage' && psCollagePack !== 'auto') {
        mark('pose', 'overridden', 'Controlled per panel by Collage Pose Pack', 'collage', { targetSection: 'finish' });
        mark('expression', 'overridden', 'Controlled per panel by Collage Pose Pack', 'collage', { targetSection: 'finish' });
      }
      if (outputType === 'collage') {
        if (psCollageOverlapHair && psCollagePresetHairKey !== 'keep') {
          const effHairLbl = overlapHairObj?.hairLabel || root.AfterglowCollages?.COLLAGE_UPLOADED_HAIRS?.[psCollagePresetHairKey]?.label || psCollagePresetHairKey;
          ['hair', 'hairCategory', 'hairLength', 'hairColor', 'hairTexture', 'hairFinish'].forEach(id =>
            mark(id, 'overridden', 'Overridden by Collage Haircut selector', 'collage', { effectiveValue: effHairLbl, targetSection: 'finish' })
          );
        }
        if (psCollageOverlapOutfit && psCollagePresetOutfitKey !== 'keep') {
          const effOutLbl = root.AfterglowCollages?.COLLAGE_UPLOADED_OUTFITS?.[psCollagePresetOutfitKey]?.label || psCollagePresetOutfitKey;
          ['outfit', 'outfitCategory', 'topPiece', 'bottomPiece', 'topCategory', 'bottomCategory', 'midriffStyling', 'outfitFit'].forEach(id =>
            mark(id, 'overridden', 'Overridden by Collage Outfit selector', 'collage', { effectiveValue: effOutLbl, targetSection: 'finish' })
          );
        }
        if (psCollageOverlapGlasses && psCollagePresetGlassesKey !== 'keep') {
          const effGlLbl = root.AfterglowCollages?.COLLAGE_UPLOADED_GLASSES?.[psCollagePresetGlassesKey]?.label || psCollagePresetGlassesKey;
          mark('accessories', 'rewritten', 'Combined with Collage Glasses selector', 'collage', { effectiveValue: effGlLbl, targetSection: 'finish' });
        }
        if (psCollageHideBust) {
          ['framing', 'neckline'].forEach(id =>
            mark(id, 'rewritten', 'Modest above-collarbone crop (Hide Bust)', 'collage', { targetSection: 'finish' })
          );
        }
      }
      if (styleRef && transferToggles?.hair) mark('hair', 'overridden', 'Transferred from Image 2 style ref', 'ref');
      if (isTightFraming) mark('footwear', 'ignored', 'Out of frame in tight crop', 'framing');
      if (values.framing?.text) mark('cameraDistance', 'ignored', 'Superseded by Framing selection', 'framing');
      if (isFaceHidden || hideEyes) {
        const veilWhy = isFaceHidden ? 'Face concealed by pose/angle' : (hasPsObfusc ? 'Masked by privacy obfuscation' : `Occluded by ${psFaceCovLabel || 'heavy hair veil'}`);
        mark('makeup', isFullVeil ? 'ignored' : 'rewritten', veilWhy, 'veil');
        mark('expression', isFaceHidden || isFullVeil ? 'ignored' : 'rewritten', veilWhy, 'veil');
        ['eyewear', 'eyeLook', 'gaze', 'browStyle'].forEach(id => mark(id, 'ignored', veilWhy, 'veil'));
      }
      if (psTier === '95_100' || psObfuscMode === 'turned_away' || psObfuscMode === 'chiaroscuro_shadow') {
        mark('lipLook', 'ignored', 'Hidden by veil/obfuscation', 'veil');
      }
      if (fieldStatus.hair?.status !== 'overridden') {
        if (photoHairMoisture === 'wet') mark('hair', 'rewritten', 'Soaked wet hair physics applied', 'moisture');
        else if (photoHairMoisture === 'damp') mark('hair', 'rewritten', 'Damp misted texture applied', 'moisture');
      }
      if (isPsAiFace && !(isFaceHidden || isFullVeil)) mark('expression', 'rewritten', 'Autonomous AI face synthesis', 'ref');
      if (root.AfterglowRefPicker?.isFieldLocked) {
        Object.keys(ctx.fields).forEach(id => {
          if (root.AfterglowRefPicker.isFieldLocked(id)) mark(id, 'overridden', 'Inherited from Ref Photo', 'ref');
        });
      }
      if (!hasMalePresence) {
        mark('maleInteraction', 'ignored', 'Solo mode active', 'mode');
      }

      return {
        text: outText,
        wordCountSuffix: lookbookMode ? `Lookbook (${ctx.getActiveShot() === 'all' ? 'All Shots' : 'Shot ' + ctx.getActiveShot()})` : 'Photoshoot',
        summaryTags,
        fieldStatus
      };
    },

    onInit(api, ctx) {
      document.getElementById('btnSingleMode')?.addEventListener('click', () => {
        ctx.setLookbookMode(false, 'all');
        syncLookbookUi(ctx);
        api.buildPrompt();
      });
      document.getElementById('btnLookbookMode')?.addEventListener('click', () => {
        ctx.setLookbookMode(true, 'all');
        syncLookbookUi(ctx);
        api.buildPrompt();
      });
      document.getElementById('lookbookFormatBar')?.querySelectorAll('.seg-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          ctx.setLookbookFormat(btn.dataset.format || 'campaign_4');
          ctx.setActiveShot('all');
          syncLookbookUi(ctx);
          api.buildPrompt();
        });
      });
      if (/^#(grooming|men-grooming)$/i.test(window.location.hash)) {
        ctx.values.malePresence = ctx.fields.malePresence.opts.find(o => o.text === 'female_grooming_men') || ctx.fields.malePresence.opts[ctx.fields.malePresence.opts.length - 1];
        const m = ctx.fields.maleInteraction.opts.find(o => o.cat === 'female_grooming_men' && o.text !== 'none');
        if (m) ctx.values.maleInteraction = m;
        api.goSection('pose', false);
        api.buildPrompt();
      }
      api.exportCustomPresets = (n) => api.exportPresets(n);
      api.importCustomPresetsFromData = (d) => api.importPresetsFromData(d);
    },

    extraApi: (ctx) => ({
      getMode: () => 'photoshoot',
      getHair: () => hair,
      getHairFaceCoverageOpts: () => hairFaceCoverageOpts,
      getFaceObfuscModeOpts: () => faceObfuscModeOpts,
      getBikeScenes: () => bikeScenes,
      getDateVenues: () => dateVenues,
      getCoupleInteractions: () => coupleInteractions,
      getLookbookMode: () => ctx.getLookbookMode(),
      setLookbookMode: (b, shot = 'all') => { ctx.setLookbookMode(!!b, shot); syncLookbookUi(ctx); ctx.buildPrompt(); },
      getLookbookFormat: () => ctx.getLookbookFormat(),
      setLookbookFormat: (fmt) => { ctx.setLookbookFormat(fmt); ctx.setActiveShot('all'); syncLookbookUi(ctx); ctx.buildPrompt(); },
      setStyleRef: (r) => { styleRef = r; ctx.renderFields(); ctx.buildPrompt(); },
      getTransferToggles: () => transferToggles,
      COLLAGE_PRESETS: COLLAGE_POSE_PACKS,
      buildLookbookSeries: (checks, negs, extra, opts) => buildLookbookSeries(ctx, checks, negs, extra, opts)
    })
  };

  if (root.AfterglowCollages?.STUDIO_COLLAGE_PACKS && !root.AfterglowCollages.STUDIO_COLLAGE_PACKS.photoshoot) {
    root.AfterglowCollages.STUDIO_COLLAGE_PACKS.photoshoot = Object.fromEntries(
      Object.entries(COLLAGE_POSE_PACKS)
        .filter(([k]) => k !== 'auto' && k !== 'custom')
        .map(([k, v]) => [k, { label: v.label, panels: v.panels || [], layout: (v.panels?.length === 6 ? '2x3' : (v.panels?.length === 3 ? 'triptych' : '2x2')), twoPerson: !!v.twoPerson }])
    );
  }

  root.AfterglowEngine.createStudio(studioConfig);
})(window);
