/* ==========================================================================
   AFTERGLOW SINGLE-IMAGE PACK LIBRARIES (js/data-single-packs.js)
   Dedicated Single-Image Categories & Curated Hero Packs for BOTH:
     - Photoshoot Studio (8 categories, 160 curated hero packs)
     - Salon & Barbershop Studio (8 categories, 160 curated hero packs)
   Completely distinct from multi-image collage packs AND from each other.
   ========================================================================== */
(function (root) {
  'use strict';

  function buildLibrary(specs) {
    const packs = {};
    const groups = [];
    specs.forEach(({ id, label, items }) => {
      const keys = [];
      items.forEach(([key, title, desc, meta]) => {
        packs[key] = { label: title, desc, ...(meta || {}) };
        keys.push(key);
      });
      groups.push({ id, label, keys });
    });
    return { packs, groups };
  }

  // ========================================================================
  // PHOTOSHOOT SINGLE-IMAGE LIBRARY (8 categories × 20 = 160 hero packs)
  // ========================================================================
  const photoshoot = buildLibrary([
    {
      id: 'ps_s_editorial',
      label: '🖤 Editorial & High-Fashion',
      items: [
        ['pss_ed_plaster_beam', '🖤 Lime-Plaster Window Beam', 'Single editorial portrait 3/4 against raw lime-plaster wall as a crisp diagonal sunbeam slices across cheekbones and collarbone. Calm direct gaze, natural pores, 85mm f/2.0.', { slice: 'editorial' }],
        ['pss_ed_silver_mono', '🖤 Silver-Gelatin Monochrome Close', 'Timeless high-contrast black-and-white head-and-shoulders study on neutral seamless backdrop. Soft key wrapping jawline, luminous eye catchlights, subtle film grain.', { slice: 'editorial' }],
        ['pss_ed_direct_flash', '⚡ Raw On-Camera Flash Loft', 'Unapologetic direct-flash candid portrait inside a minimal whitewashed loft. Crisp wall shadow behind, playful raised-brow smirk, authentic 35mm grain.', { slice: 'editorial' }],
        ['pss_ed_velvet_cube', '✨ Velvet Cube Studio Seat', 'High-fashion seated portrait perched on a low espresso velvet cube against warm taupe seamless paper. Softbox side-light, composed chin-down glance.', { slice: 'editorial' }],
        ['pss_ed_backlit_rim', '🌤️ Backlit Translucent Halo Rim', 'Airy studio portrait framed by a glowing frosted diffuser behind her, turning loose hair wisps luminous while soft front fill preserves real skin detail.', { slice: 'editorial' }],
        ['pss_ed_travertine_step', '🏛️ Travertine Stair Mid-Stride', 'Full-length architectural fashion shot descending wide travertine steps, glancing back smoothly over one shoulder under sharp afternoon light.', { slice: 'editorial' }],
        ['pss_ed_paper_colorblock', '🎨 Terracotta & Cobalt Paper Cyc', 'Graphic studio portrait posed cleanly against split terracotta and cobalt seamless backdrops, crisp modern softbox shaping.', { slice: 'editorial' }],
        ['pss_ed_shadow_slats', '📐 Graphic Diagonal Shadow Grid', 'Architectural portrait standing in sharp diagonal blind shadows against pale concrete, chin tilted softly toward light.', { slice: 'editorial' }],
        ['pss_ed_porcelain_highkey', '🤍 High-Key Porcelain Beauty', 'Luminous shadowless beauty portrait inside an ivory diffused tent focusing sharply on lashes, lip texture, and clean hairline.', { slice: 'editorial' }],
        ['pss_ed_foil_sparkle', '🪩 Crinkled Silver Foil Bounce', 'High-fashion portrait lit with textured crinkled-foil reflector casting energetic metallic micro-highlights across cheekbones and hair.', { slice: 'editorial' }],
        ['pss_ed_red_velvet_spot', '❤️ Single Spot Velvet Curtain', 'Theatrical single spotlight portrait backed by heavy deep burgundy stage drapery, rich velvety shadow falloff.', { slice: 'editorial' }],
        ['pss_ed_prism_refract', '🌈 Optical Prism Cheek Refraction', 'Creative beauty portrait splitting a delicate rainbow glass prism arc cleanly across cheekbone and shoulder against matte charcoal.', { slice: 'editorial' }],
        ['pss_ed_wind_tunnel', '💨 Couture Wind-Freeze Motion', 'High-speed strobe portrait capturing hair and fabric sweeping dynamically sideways across expansive neutral gray cyclorama.', { slice: 'editorial' }],
        ['pss_ed_frosted_pane', '🪟 Fluted Glass Silhouette', 'Editorial frame peering softly beside a translucent fluted-glass panel catching diffused silver edge light.', { slice: 'editorial' }],
        ['pss_ed_rear_curtain', '⚡ Rear-Curtain Flash Trail', 'Moody low-key portrait combining a razor-sharp on-camera flash freeze with silky subtle ambient motion trails.', { slice: 'editorial' }],
        ['pss_ed_gobo_floral', '🌿 Botanical Shadow Gobo', 'Minimal white plaster portrait patterned organically with crisp projected fern-leaf sunlight shadows.', { slice: 'editorial' }],
        ['pss_ed_chrome_mirror', '🪞 Liquid Chrome Studio Edge', 'Futuristic portrait seated beside curved brushed steel panels reflecting soft cool rim strips.', { slice: 'editorial' }],
        ['pss_ed_gold_beauty', '✨ Warm Gold Beauty Dish', 'Sculpted bronze-toned close portrait lit by a tight beauty dish highlighting glowing cheekbones and glossy natural hair.', { slice: 'editorial' }],
        ['pss_ed_rain_curtain', '🌧️ Backlit Indoor Rain Box', 'High-speed dramatic portrait framed behind delicate backlit studio rain drops glistening against matte slate.', { slice: 'editorial' }],
        ['pss_ed_chalk_bw', '🌫️ Matte Chalk Monochrome', 'Soft low-contrast fine-art black-and-white portrait against pale limestone with serene parted-lip stillness.', { slice: 'editorial' }]
      ]
    },
    {
      id: 'ps_s_seductive',
      label: '🔥 Seductive, Flirty & After-Dark',
      items: [
        ['pss_sed_velvet_booth', '🕯️ Candlelit Velvet Booth Allure', 'Intimate low-key portrait tucked inside a deep burgundy velvet booth lit by one flickering candle, fingertips grazing collarbone, steady heavy-lidded gaze.', { slice: 'solo' }],
        ['pss_sed_lamp_slip', '🥂 Floor-Lamp Low-Key Lean', 'Warm amber floor lamp portrait leaning lightly back on one supporting palm against dark sofa, soft lower-lip bite gazing into lens.', { slice: 'solo' }],
        ['pss_sed_lip_bite_mirror', '💋 Mirror Edge Soft Lip-Bite', 'Tight editorial portrait framed straight through mirror glass, fingertips tucking loose strand behind ear with a teasing lower-lip bite.', { slice: 'solo' }],
        ['pss_sed_shoulder_peek', '🔥 Over-Shoulder Coy Glance', 'Back angled 3/4 sideways looking cleanly back over one bare shoulder with an amused knowing half-smile and softly parted lips.', { slice: 'solo' }],
        ['pss_sed_wink_close', '😉 Cheeky Close-Up Wink', 'Candid chest-up portrait lit with soft tungsten fill capturing a spontaneous playful single-eye wink and crooked smirk.', { slice: 'solo' }],
        ['pss_sed_collarbone_touch', '✨ Delicate Collarbone Touch', 'Close atmospheric portrait resting graceful fingertips lightly along bare collarbone as warm side light sculpts skin micro-pores.', { slice: 'solo' }],
        ['pss_sed_glasses_peek', '👓 Peeking Over Optical Frames', 'Sultry close portrait wearing slim optical frames lowered slightly on nose bridge, looking playfully up over the upper rim.', { slice: 'solo' }],
        ['pss_sed_neon_rain_night', '🌃 Midnight Neon Wet Awning', 'Nocturnal portrait beneath a glowing shop awning after drizzle; wet cobblestones mirror warm amber and cyan neon behind her calm gaze.', { slice: 'solo' }],
        ['pss_sed_elevator_flash', '🛗 Brass Elevator Night Flash', 'Direct-flash mirrored elevator portrait leaning one hip lightly on the brass rail with an effortless magnetic smirk.', { slice: 'solo' }],
        ['pss_sed_hotel_corridor', '🚪 Afterparty Hallway Turn', 'Candid boutique-hotel corridor flash shot caught turning mid-stride back toward camera under warm recessed sconces.', { slice: 'solo' }],
        ['pss_sed_rooftop_wine', '🍷 Blue-Hour Rooftop Silhouette', 'Deep twilight portrait beside a glass skyline railing, soft indigo bokeh behind warm skin tones and composed parted-lip gaze.', { slice: 'solo' }],
        ['pss_sed_jazz_amber', '🎷 Jazz Bar Amber Table Lamp', 'Dim timber listening bar portrait bathed in a tiny warm table lamp, resting chin lightly on bent knuckles with sleepy alluring eyes.', { slice: 'solo' }],
        ['pss_sed_car_backseat', '🚕 City Cab Neon Window', 'Intimate night backseat portrait leaning lightly near rain-streaked glass as colorful blurred city bokeh glides behind.', { slice: 'solo' }],
        ['pss_sed_strap_adjust', '🖤 Off-Shoulder Strap Adjust', 'Unposed candid close-up casually slipping an off-shoulder strap slightly lower while eyeing the camera with subtle confidence.', { slice: 'solo' }],
        ['pss_sed_chin_dip_lash', '👁️ Chin-Dipped Lash Peek', 'Tight portrait dipping chin subtly down and glancing smoothly upward through natural eyelashes in velvety shadow falloff.', { slice: 'solo' }],
        ['pss_sed_crimson_gel', '🔴 Crimson-Amber Rim Shadow', 'Sculptural dark-room portrait edged softly by warm crimson-amber side rim light tracing jawline and hair silhouette.', { slice: 'solo' }],
        ['pss_sed_leather_alley', '🧥 Moto Leather Wet Alley', 'Moody rain-slicked brick alley portrait catching sodium-vapor streetlight sheen across glossy leather and damp hair ends.', { slice: 'solo' }],
        ['pss_sed_disco_spark', '🪩 Disco Fragment Night Glow', 'Velvet-dark portrait kissed with tiny scattered silver-gold mirrorball sparkles across cheekbones and collarbone.', { slice: 'solo' }],
        ['pss_sed_bistro_night', '🍸 Midnight Bistro Candle', 'Late-evening sidewalk brass table portrait under glowing warm awning with sparkling glass bokeh in the background.', { slice: 'solo' }],
        ['pss_sed_silk_drape', '🌙 Low-Key Silk Drape Pause', 'Quiet shadowed lounge portrait wrapped in soft bias-cut sheen illuminated solely by a warm diagonal hallway slit.', { slice: 'solo' }]
      ]
    },
    {
      id: 'ps_s_home',
      label: '🏠 Cozy Home, Bedroom & Vanity',
      items: [
        ['pss_hm_linen_morning', '🛏️ Sun-Warm Morning Linen', 'Intimate bedroom portrait propped lightly on one palm across rumpled ivory linen sheets in honey morning window rays.', { slice: 'lifestyle' }],
        ['pss_hm_indian_bedroom', '🏠 Warm Indian Bedroom Lamp', 'Candid seated portrait in an authentic warm-toned Indian bedroom with block-print bedding and soft amber bedside lamp glow.', { slice: 'lifestyle' }],
        ['pss_hm_vanity_bulbs', '🪞 Edison Vanity Mirror Glow', 'Close portrait reflected cleanly in a bulb-lit vintage vanity mirror, soft skin sheen keeping authentic natural pores.', { slice: 'lifestyle' }],
        ['pss_hm_rain_window', '🌧️ Rain-Speckled Glass Stillness', 'Contemplative portrait resting one shoulder against a tall window dotted with silver raindrops under cool overcast light.', { slice: 'lifestyle' }],
        ['pss_hm_kitchen_coffee', '☕ Sunday Kitchen Coffee Beam', 'Natural lifestyle shot leaning casually on honed marble counter cradling an espresso mug in crisp morning sunbeams.', { slice: 'lifestyle' }],
        ['pss_hm_sofa_knit', '🛋️ Chunky Knit Sofa Curl-Up', 'Cozy afternoon portrait tucked comfortably into a deep oatmeal sofa wearing soft ribbed knitwear, warm relaxed smile.', { slice: 'lifestyle' }],
        ['pss_hm_vinyl_rug', '🎵 Living Room Vinyl Floor', 'Candid cross-legged portrait seated near warm wooden record shelves and turntable under golden slanted afternoon sun.', { slice: 'lifestyle' }],
        ['pss_hm_bay_nook', '📖 Cushioned Bay Window Read', 'Intimate calm portrait curled inside a deep cushioned window nook wearing cozy knit and subtle optical frames.', { slice: 'lifestyle' }],
        ['pss_hm_sheer_drapes', '🌬️ Billowing Sheer Curtain Haze', 'Airy bright portrait framed partially by translucent fluttering white curtains in glowing diffused morning light.', { slice: 'lifestyle' }],
        ['pss_hm_pouring_tea', '🍵 Steaming Afternoon Tea', 'Warm tabletop portrait lifting a stoneware teacup gently while fine backlit steam drifts upward beside window glass.', { slice: 'lifestyle' }],
        ['pss_hm_robe_morning', '🧖‍♀️ Silk Robe Dressing Pause', 'Calm fresh-faced portrait seated quietly at a sunlit dressing bench in soft neutral satin robe, natural bare skin.', { slice: 'lifestyle' }],
        ['pss_hm_floor_books', '📚 Sunbeam Floor Reading', 'Unposed overhead-angled lifestyle shot perched on warm oak parquet among sunlit stacked hardcover art books.', { slice: 'lifestyle' }],
        ['pss_hm_hearth_glow', '🔥 Fireside Warm Cardigan', 'Intimate evening portrait resting softly beside warm flickering hearth light sculpting knit weave and soft smile.', { slice: 'lifestyle' }],
        ['pss_hm_balcony_plants', '🌿 Urban Jungle Balcony Mug', 'Bright candid morning portrait surrounded by terracotta pots and dappled trailing leaves holding warm coffee.', { slice: 'lifestyle' }],
        ['pss_hm_kitchen_bake', '🥐 Sunlit Flour Baking Smile', 'Cheerful candid kitchen shot leaning over wooden pastry board dusted faintly with flour in airy morning daylight.', { slice: 'lifestyle' }],
        ['pss_hm_entry_mirror', '🚪 Entryway Ready-to-Go Check', 'Natural candid portrait glancing smoothly toward vintage hall mirror right before heading out in late afternoon light.', { slice: 'lifestyle' }],
        ['pss_hm_candle_calm', '🕯️ Quiet Night Pillar Candle', 'Peaceful minimalist portrait resting cheeks lightly against knees lit gently by one warm bedside pillar candle.', { slice: 'lifestyle' }],
        ['pss_hm_laundry_breeze', '☀️ Fresh Balcony Linen Breeze', 'Joyful sun-drenched terrace portrait turning lightly between crisp hanging white sheets catching fresh breeze.', { slice: 'lifestyle' }],
        ['pss_hm_bed_stretch', '🌅 Sunrise Duvet Stretch', 'Tender unposed waking portrait stretching softly beside tall bedroom curtains glowing with pastel dawn rays.', { slice: 'lifestyle' }],
        ['pss_hm_desk_journal', '✍️ Morning Desk Notebook', 'Thoughtful portrait seated at sunlit oak desk resting pen lightly near chin gazing gently toward window.', { slice: 'lifestyle' }]
      ]
    },
    {
      id: 'ps_s_street_golden',
      label: '☕ Café, Street & Golden Hour',
      items: [
        ['pss_st_balcony_dusk', '🌇 Balcony Golden Breeze', 'Sun-drenched rooftop railing portrait as evening wind sweeps loose hair sideways across one shoulder in honey rim light.', { slice: 'lifestyle' }],
        ['pss_st_car_golden', '🚗 Passenger Window Sunset', 'Intimate dashboard-angle candid seated by car window as warm amber sunbeams dance across cheekbones and hair strands.', { slice: 'lifestyle' }],
        ['pss_st_cafe_marble', '☕ Sidewalk Café Marble Table', 'Effortless Parisian bistro portrait leaning slightly forward over iced espresso under dappled afternoon tree shadows.', { slice: 'lifestyle' }],
        ['pss_st_ave_stride', '🌅 Golden Avenue Over-Shoulder', 'Dynamic street shot caught mid-stride turning smoothly back over one shoulder along a sunlit tree-lined boulevard.', { slice: 'lifestyle' }],
        ['pss_st_flower_market', '💐 Morning Flower Market Stroll', 'Bright fresh candid portrait wandering past open sunlit floral stalls carrying loose seasonal stems with a genuine grin.', { slice: 'lifestyle' }],
        ['pss_st_bakery_awning', '🥐 Artisan Bakery Espresso', 'Warm timber pastry-shop window portrait cradling paper coffee cup in crisp golden dawn rays.', { slice: 'lifestyle' }],
        ['pss_st_trench_rain', '🌧️ Rainy Crosswalk Trench', 'Atmospheric urban walk portrait under cool overcast reflections wearing crisp belted trench coat, poised calm glance.', { slice: 'lifestyle' }],
        ['pss_st_rooftop_tar', '🏙️ Old-City Roof Sunset', 'Nostalgic rooftop parapet portrait bathed in deep rose-gold dusk haze overlooking warm city rooftops.', { slice: 'lifestyle' }],
        ['pss_st_park_autumn', '🍂 Golden Autumn Park Lane', 'Warm low-afternoon portrait surrounded by amber falling leaves glancing brightly back over one shoulder.', { slice: 'lifestyle' }],
        ['pss_st_coastal_drive', '🌊 Open Coastal Highway Wind', 'Breezy candid portrait framed beside a parked cliffside convertible catching golden ocean light and windswept hair.', { slice: 'lifestyle' }],
        ['pss_st_subway_blur', '🚇 Subway Platform Motion', 'Sleek editorial city portrait standing crisp and composed while gentle commuter blur streams past in cool station light.', { slice: 'lifestyle' }],
        ['pss_st_bistro_lunch', '🥗 Sunny Bistro Awning', 'Relaxed mid-afternoon corner table portrait bathed in striped awning bounce light with effortless warm half-smile.', { slice: 'lifestyle' }],
        ['pss_st_white_steps', '🏛️ Sun-Bleached Coastal Steps', 'Fresh Mediterranean portrait perched lightly on warm whitewashed stone stairs against crisp clear sky shadows.', { slice: 'lifestyle' }],
        ['pss_st_record_crate', '🎶 Vintage Record Shop Browse', 'Candid afternoon portrait flipping smoothly through wooden vinyl crates inside a warm sunlit indie music shop.', { slice: 'lifestyle' }],
        ['pss_st_bookshop_ladder', '📚 Bookshop Aisle Reach', 'Cozy natural portrait standing softly along tall cedar bookshelves under diffused warm skylight glow.', { slice: 'lifestyle' }],
        ['pss_st_bridge_sunset', '🌉 Cable Bridge Golden Wind', 'Expansive golden-hour overpass portrait catching bright wind-swept strands against liquid sunset clouds.', { slice: 'lifestyle' }],
        ['pss_st_brick_coffee', '🧱 Brick Courtyard Espresso', 'Effortless street-style seated portrait leaning against sunny raw brick wall holding warm ceramic cup.', { slice: 'lifestyle' }],
        ['pss_st_bike_basket', '🚲 Vintage Bicycle Pause', 'Cheerful candid morning portrait paused beside a classic cream cruiser bike on a dappled quiet side street.', { slice: 'lifestyle' }],
        ['pss_st_fountain_edge', '⛲ Stone Courtyard Fountain', 'Refined editorial portrait resting lightly on pale limestone fountain ledge bathed in shimmering water bounce.', { slice: 'lifestyle' }],
        ['pss_st_glass_arcade', '🛍️ Covered Arcade Twilight', 'Atmospheric city walk beneath glowing vintage glass arcade roof mixing cool blue dusk and warm shop spill.', { slice: 'lifestyle' }]
      ]
    },
    {
      id: 'ps_s_hair_hero',
      label: '💇‍♀️ Haircut & Texture Hero Shots',
      items: [
        ['pss_hr_front_part', '💇‍♀️ Crisp Symmetry Parting Hero', 'Ultra-clean frontal beauty portrait spotlighting exact parting line, natural root lift, and true haircut silhouette in soft daylight.', { slice: 'hair' }],
        ['pss_hr_pure_profile', '📐 Pure 90° Jawline Profile', 'Razor-sharp side-profile portrait isolating exact chin, neck, and perimeter cut contour against calm neutral tone.', { slice: 'hair' }],
        ['pss_hr_swing_freeze', '💨 Mid-Swing Kinetic Hair Freeze', 'High-speed editorial capture freezing graceful airy hair arc mid-turn revealing layered movement and fine natural flyaways.', { slice: 'hair' }],
        ['pss_hr_crown_fingers', '✋ Fingers Lifting Crown Volume', 'Close expressive portrait raking delicate fingertips gently up through the crown to show airy lift and natural strand density.', { slice: 'hair' }],
        ['pss_hr_ear_tuck', '✨ Delicate Ear-Tuck Geometry', 'Intimate portrait gently tucking one front section behind her ear to highlight cheekbone framing and temple tapering.', { slice: 'hair' }],
        ['pss_hr_back_cascade', '🔄 Over-Shoulder Back Perimeter', 'Clean three-quarter rear beauty portrait showcasing full back silhouette, crisp hem line, and glossy natural wave sheen.', { slice: 'hair' }],
        ['pss_hr_strand_macro', '🔍 Extreme Texture & Shine Macro', 'Tight beauty close-up celebrating individual natural fibers, organic wave/curl clump definition, and sunlit halo glow.', { slice: 'hair' }],
        ['pss_hr_wind_cheek', '🌬️ Breeze-Swept Cheek Tendrils', 'Poetic golden-hour portrait catching fine natural face-framing wisps sweeping lightly across cheek and jawline.', { slice: 'hair' }],
        ['pss_hr_glasses_fringe', '👓 Fringe & Optical Frame Balance', 'Clean portrait framing bangs/curtain layers harmoniously against slim optical glasses in crisp window daylight.', { slice: 'hair' }],
        ['pss_hr_wet_hydro', '💧 Sleek Damp Hydro-Texture', 'Editorial close portrait showing freshly misted glossy damp strands clinging smoothly with authentic fine water sheen.', { slice: 'hair' }],
        ['pss_hr_blowout_bounce', '💨 Glossy 90s Blowout Bounce', 'Bright portrait capturing sculpted bouncy rounded ends with radiant specular highlight ribbon across crown.', { slice: 'hair' }],
        ['pss_hr_curly_halo', '🌀 Backlit Natural Curl Halo', 'Warm rim-lit portrait sculpting rich individual springy curl coils and defined organic ringlet separation.', { slice: 'hair' }],
        ['pss_hr_ponytail_arch', '🎀 High-Arch Ponytail Profile', 'Clean side portrait isolating lifted sleek crown contour and graceful cascading ponytail drop against matte neutral.', { slice: 'hair' }],
        ['pss_hr_nape_reveal', '🪞 Clean Nape & Neckline Study', 'Poised rear 3/4 portrait lifting hair cleanly high to spotlight slender nape line and delicate tapered neckline.', { slice: 'hair' }],
        ['pss_hr_veil_mystery', '🖤 Sleek Hair-Veil Silhouette', 'Dramatic atmospheric portrait sweeping cohesive combed strands naturally across one eye/cheek with high-fashion poise.', { slice: 'hair' }],
        ['pss_hr_flash_texture', '⚡ Direct-Flash Strand Clarity', 'Punchy on-camera flash portrait revealing authentic gleaming hair fibers and genuine unretouched skin micro-texture.', { slice: 'hair' }],
        ['pss_hr_bob_swing', '✂️ Sharp Bob Edge Swing', 'Crisp waist-up portrait turning chin gently sideways so razor-clean bob perimeter hugs jawline sharply.', { slice: 'hair' }],
        ['pss_hr_hime_frame', '🗡️ Geometric Cheek Frame Study', 'Editorial frontal portrait isolating symmetrical step-cut face-framing edges cleanly along cheekbones in studio fill.', { slice: 'hair' }],
        ['pss_hr_mono_silh', '🖤 Monochrome Hair Silhouette', 'Stark black-and-white rim-lit portrait reducing the entire haircut to a crisp sculptural silver silhouette.', { slice: 'hair' }],
        ['pss_hr_sun_ribbon', '☀️ Golden Sunbeam Gloss Ribbon', 'Warm narrow sunbeam lighting across mid-lengths emphasizing healthy natural multi-dimensional color and shine.', { slice: 'hair' }]
      ]
    },
    {
      id: 'ps_s_heritage',
      label: '💍 Heritage, Saree & Festive',
      items: [
        ['pss_her_banarasi_haveli', '💍 Banarasi Saree Haveli Dusk', 'Regal sandstone haveli archway portrait draped in shimmering Banarasi silk bathed in liquid golden twilight.', { slice: 'solo' }],
        ['pss_her_organza_pallu', '🌬️ Sheer Organza Breeze', 'Airy veranda portrait catching translucent organza pallu lifting gracefully in backlit afternoon wind.', { slice: 'solo' }],
        ['pss_her_lehenga_twirl', '✨ Palace Courtyard Lehenga Twirl', 'Energetic golden-hour courtyard portrait caught mid-twirl with swirling skirt border and warm lantern bokeh.', { slice: 'solo' }],
        ['pss_her_jhumka_candle', '💎 Heirloom Jhumka & Kohl', 'Tight candlelit mirror portrait highlighting intricate gold jhumka earrings, subtle kohl eyes, and warm tungsten skin glow.', { slice: 'solo' }],
        ['pss_her_diya_night', '🪔 Festive Diya Courtyard Glow', 'Nocturnal stone-courtyard portrait illuminated warmly by rows of flickering clay diyas reflecting in gentle eyes.', { slice: 'solo' }],
        ['pss_her_kanjeevaram_hall', '🏛️ Kanjeevaram Teak Colonnade', 'Timeless heritage portrait standing poised beside carved teak pillars lit by soft golden side window light.', { slice: 'solo' }],
        ['pss_her_gajra_bench', '🌸 Jasmine Gajra Twilight', 'Graceful 3/4 rear portrait showcasing fresh fragrant white jasmine gajra wrapped cleanly around sleek low updo.', { slice: 'solo' }],
        ['pss_her_monsoon_saree', '🌧️ Monsoon Cotton Window', 'Quiet poetic portrait in crisp handloom cotton saree leaning softly by a rain-misted balcony rail in cool overcast light.', { slice: 'solo' }],
        ['pss_her_anarkali_arch', '🌅 Scalloped Arch Anarkali', 'Dreamy golden backlight portrait framed cleanly inside a scalloped Mughal archway with flowing translucent fabric.', { slice: 'solo' }],
        ['pss_her_mehndi_hands', '🌿 Marigold Terrace Mehndi', 'Warm close lifestyle portrait lifting delicate henna-painted hands gracefully near chin beneath soft honey sunlight.', { slice: 'solo' }],
        ['pss_her_veil_lift', '🤍 Bridal Suite Veil Lift', 'Luminous morning dressing-suite portrait softly lifting an embroidered sheer veil with serene calm warmth.', { slice: 'solo' }],
        ['pss_her_haldi_joy', '🌼 Sunlit Marigold Terrace', 'Bright joyous outdoor portrait framed by golden marigold strands capturing a crinkled-eye unfiltered laugh.', { slice: 'solo' }],
        ['pss_her_sangeet_flash', '⚡ Sangeet Direct-Flash Candid', 'Energetic chandelier-floor direct-flash portrait caught mid-turn laughing effortlessly in glittering evening attire.', { slice: 'solo' }],
        ['pss_her_pink_jharokha', '🏰 Pink-City Jharokha Frame', 'Classic editorial frame seated lightly on a terracotta carved jharokha ledge under warm afternoon sunlight.', { slice: 'solo' }],
        ['pss_her_laal_par', '❤️ Ivory & Crimson Border Study', 'Graceful heritage marble balcony portrait emphasizing crisp ivory weave and bold crimson border in soft golden sun.', { slice: 'solo' }],
        ['pss_her_kurta_calm', '🤍 Handloom Kurta Quiet Grace', 'Minimalist sunlit lime-plaster courtyard portrait in relaxed handloom kurta with effortless poised serenity.', { slice: 'solo' }],
        ['pss_her_reception_velvet', '🥂 Velvet Reception Entry', 'Opulent chandelier-lit ballroom entry portrait glancing calmly back over bare shoulder in rich jewel velvet.', { slice: 'solo' }],
        ['pss_her_vintage_cine', '🎞️ 90s Classic Cinema Glow', 'Soft dreamy retro film portrait styled with gentle warm diffusion and timeless expressive poised gaze.', { slice: 'solo' }],
        ['pss_her_temple_gold', '✨ Sandstone Temple Gold', 'Sculptural late-day portrait framed against carved warm stone highlighting traditional temple jewelry and silk luster.', { slice: 'solo' }],
        ['pss_her_dupatta_wind', '🌇 Terrace Dupatta Sunset', 'Sweeping rooftop portrait catching luminous translucent dupatta rising diagonally across glowing orange sky.', { slice: 'solo' }]
      ]
    },
    {
      id: 'ps_s_travel_cinema',
      label: '✈️ Travel, Cinema & Architecture',
      items: [
        ['pss_tc_airport_dawn', '✈️ Terminal Glass Sunrise', 'Minimalist travel portrait seated beside soaring glass airport terminal overlooking pale pastel dawn tarmac.', { slice: 'lifestyle' }],
        ['pss_tc_train_window', '🚂 Timber Train Window Gaze', 'Nostalgic cabin portrait leaning temple lightly on classic wood window frame in dappled passing sunlight.', { slice: 'lifestyle' }],
        ['pss_tc_museum_atrium', '🏛️ Limestone Museum Solitude', 'Architectural wide portrait framed cleanly inside a grand pale limestone atrium under pure diffused daylight.', { slice: 'editorial' }],
        ['pss_tc_concrete_slot', '📐 Brutalist Sun-Slot Portrait', 'Crisp minimalist portrait framed by a towering raw concrete wall sliced by one dramatic diagonal beam.', { slice: 'editorial' }],
        ['pss_tc_spiral_marble', '🌀 Spiral Stair Overhead', 'High-angle editorial portrait centered along sweeping pale marble spiral stairs in airy skylight glow.', { slice: 'editorial' }],
        ['pss_tc_mountain_deck', '🌲 Misty Pine Ridge Tea', 'Tranquil cedar cabin terrace portrait cradling warm enamel mug against cool misty pine peaks.', { slice: 'lifestyle' }],
        ['pss_tc_desert_dune', '🏜️ Sculpted Sand Dune Dusk', 'Elemental windswept portrait cresting warm desert dunes as low sunset carves crisp golden curves.', { slice: 'lifestyle' }],
        ['pss_tc_cliff_ocean', '🌊 Ocean Bluff Twilight', 'Wild romantic twilight portrait standing lightly on grassy cliffside overlooking deep indigo sea haze.', { slice: 'lifestyle' }],
        ['pss_tc_conservatory', '🌿 Glasshouse Fern Aisle', 'Luminous botanical portrait framed beneath arched iron conservatory glass filled with emerald dappled light.', { slice: 'lifestyle' }],
        ['pss_tc_wong_hall', '🏮 Wong Kar-wai Corridor', 'Cinematic moody hallway portrait drenched in rich emerald and warm amber glow with soft romantic haze.', { slice: 'editorial' }],
        ['pss_tc_neo_tokyo', '☔ Neo-Tokyo Skybridge Rain', 'Sleek nocturnal portrait standing along elevated wet glass walkway lit by crisp cyan-magenta reflections.', { slice: 'editorial' }],
        ['pss_tc_riviera_wall', '🍋 Italian Riviera Terrace', 'Sun-bleached coastal terrace portrait bathed in warm nostalgic Kodachrome sun overlooking bright blue sea.', { slice: 'lifestyle' }],
        ['pss_tc_lake_pier', '🌅 Mirror-Still Dawn Pier', 'Serene calm portrait standing softly at the tip of a quiet wooden lake dock under peach sunrise mist.', { slice: 'lifestyle' }],
        ['pss_tc_library_lamp', '📚 Green-Lamp Library Study', 'Warm scholarly portrait seated in quiet oak reading room bathed in intimate emerald-amber desk lamp glow.', { slice: 'lifestyle' }],
        ['pss_tc_ceramic_loft', '🏺 Pottery Atelier Daylight', 'Authentic creative portrait resting lightly beside handmade stoneware table bathed in dusty north skylight.', { slice: 'lifestyle' }],
        ['pss_tc_snow_birch', '❄️ Winter Birch Forest', 'Crisp minimalist portrait framed cleanly against pale white birch trunks and fresh bright snow bounce.', { slice: 'lifestyle' }],
        ['pss_tc_bamboo_path', '🎋 Bamboo Forest Silence', 'Peaceful tall emerald bamboo trail portrait illuminated softly by silky diffused overhead green rays.', { slice: 'lifestyle' }],
        ['pss_tc_neon_diner', '🍟 Late-Night Neon Diner', 'Retro chrome-trimmed booth portrait bathed in crisp cyan-amber diner neon reflections with playful half-smirk.', { slice: 'editorial' }],
        ['pss_tc_lavender_dusk', '💜 Lavender Field Horizon', 'Dreamy delicate portrait standing softly among blooming violet rows under gentle pastel sunset light.', { slice: 'lifestyle' }],
        ['pss_tc_gallery_bench', '🖼️ Minimal Gallery Bench', 'Composed quiet portrait seated gracefully on a pale wood museum bench illuminated by clean track wash.', { slice: 'editorial' }]
      ]
    },
    {
      id: 'ps_s_couple',
      label: '👥 2-Person Couple Hero Portraits',
      items: [
        ['pss_cp_couch_whisper', '💕 Sofa Cuddle & Whisper', 'Intimate lamp-lit single portrait leaning comfortably against his chest as he whispers softly near her ear, her calm coy half-smile facing lens.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_balcony_hold', '🌇 Sunset Balcony Waist Hold', 'Romantic golden-hour railing portrait with his hands gently resting at her waist while she pivots back smiling warmly toward camera.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_mirror_glam', '🪞 Studio Mirror Reflection', 'Editorial dressing-studio mirror shot: she stands front-center while he stands close behind wrapping one arm lightly around her waist.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_bistro_hand', '🕯️ Candlelit Bistro Hand-Hold', 'Warm date-night portrait across small marble table with his hand resting softly over hers beside flickering candlelight.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_rain_umbrella', '☔ Shared Rain Umbrella Night', 'Atmospheric night street portrait huddled closely under one clear umbrella mirroring warm amber-cyan wet pavement neon.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_kitchen_morning', '☕ Sunday Kitchen Espresso', 'Candid sunlit marble counter shot sharing warm easy laughs over morning coffee under bright diagonal window sun.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_hotel_flash', '⚡ Hotel Corridor Night Flash', 'Energetic direct-flash boutique hallway portrait caught mid-laugh turning warmly together toward the lens.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_forehead_calm', '🤍 Forehead-to-Forehead Still', 'Tender hushed close portrait resting foreheads lightly together with eyes softly shut in warm diffused daylight.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_back_to_back', '🖤 Back-to-Back Editorial Duo', 'Sharp fashion studio portrait standing tall back-to-back in crisp sculpted side-light on clean matte backdrop.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_cheek_kiss', '💋 Candid Cheek-Kiss Laugh', 'Sweet spontaneous portrait capturing him planting a quick soft kiss on her cheek as her eyes squeeze shut laughing.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_car_roadtrip', '🚗 Coastal Roadtrip Car Seat', 'Golden-hour front-seat candid sharing warm sunset light and easy unposed laughter overlooking coastal horizon.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_stair_close', '🏛️ Staircase Editorial Two-Shot', 'Timeless architectural portrait poised halfway up wide travertine steps looking calmly toward camera under crisp sun.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_mono_profile', '🖤 Monochrome Dual Profiles', 'Fine-art silver-gelatin close-up balancing both crisp side profiles inches apart under sculpted soft key light.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_jazz_booth', '🎷 Jazz Lounge Booth Allure', 'Moody low-key listening bar portrait tucked tightly into velvet booth bathed in tiny amber table lamp glow.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_garden_bench', '🌿 Courtyard Ivy Bench', 'Soft dappled afternoon portrait seated relaxed knee-to-knee smiling gently beside warm stone garden wall.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_winter_walk', '❄️ Winter Street Linked Walk', 'Crisp evening city walk portrait linked arm-in-arm in tailored wool coats surrounded by warm street fairy bokeh.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_hands_macro', '✨ Interlaced Hands Close-Up', 'Intimate warm close-up spotlighting delicate interlaced hands against natural linen texture and soft afternoon bokeh.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_collar_fix', '👔 Collar-Adjust Playful Moment', 'Candid poised portrait capturing her gently straightening his collar/lapel while both share a knowing half-smile.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_vinyl_evening', '🎵 Living Room Vinyl Slow-Sway', 'Warm tube-amp twilight portrait swaying softly close in a cozy wooden living room beside spinning records.', { slice: 'duo', twoPerson: true }],
        ['pss_cp_shore_dusk', '🌊 Shoreline Twilight Walk', 'Sweeping minimalist dusk beach portrait walking slowly hand-in-hand beneath pale violet-amber sky reflections.', { slice: 'duo', twoPerson: true }]
      ]
    }
  ]);

  // ========================================================================
  // SALON SINGLE-IMAGE LIBRARY (8 categories × 20 = 160 hero packs)
  // ========================================================================
  const salon = buildLibrary([
    {
      id: 'sal_s_cut_craft',
      label: '✂️ Precision Cut & Shear Craft',
      items: [
        ['sls_cut_french_bob', '✂️ French Bob Chin-Line Pass', 'Single crisp documentary salon shot capturing a focused male barber using separate comb (left hand) and Japanese shears (right hand) defining a razor-clean chin-length French bob under soft north window light.', { slice: 'chair_craft' }],
        ['sls_cut_butterfly', '🦋 Butterfly Layers Elevation', 'Sunlit boutique chair shot as an attentive male stylist elevates airy crown layers with a carbon tail-comb while sleek silver shears notch feathery cheekbone contours.', { slice: 'chair_craft' }],
        ['sls_cut_wolf_razor', '🪒 Wolf-Cut Feather Razor Carve', 'Moody editorial barbershop frame showing a guarded Japanese feather razor gliding smoothly through damp mid-lengths to shatter choppy wolf-cut texture.', { slice: 'chair_craft' }],
        ['sls_cut_curtain_bangs', '✨ Curtain Bangs Symmetry Check', 'Direct mirror-POV shot with barber standing directly behind her carefully framing both damp curtain-bang wings across cheekbones to check balance.', { slice: 'chair_craft' }],
        ['sls_cut_point_tips', '✂️ Fine Point-Cutting Ends', 'Tight waist-up craft frame as shears point straight upward into lifted damp ribbons softening heavy perimeter ends cleanly.', { slice: 'chair_craft' }],
        ['sls_cut_blunt_perimeter', '📐 Blunt Horizontal Baseline Cut', 'Classic straight-on rear salon documentary shot locking head gently down while shears glide smoothly along a crisp razor-straight horizontal line.', { slice: 'chair_craft' }],
        ['sls_cut_hime_step', '🗡️ Sharp Hime Cheek Step', 'Crisp side-angle chair portrait as precision shears establish symmetrical cheekbone-level Hime framing steps against dark silk cape.', { slice: 'chair_craft' }],
        ['sls_cut_pixie_detail', '✂️ Scissor-Over-Comb Pixie Taper', 'Intimate side profile capturing white flat-top comb lifting short temple strands cleanly while brushed shears trim delicate pixie contour.', { slice: 'chair_craft' }],
        ['sls_cut_duckbill_quad', '📌 Duckbill Quadrant Sectioning', 'Authentic prep shot of sleek damp hair parted razor-straight into four clean quadrants secured by matte salon duckbill clips.', { slice: 'chair_craft' }],
        ['sls_cut_tailcomb_part', '🔍 Steel Tail-Comb Parting Macro', 'Tight editorial macro isolating a slender metal-tip tail-comb drawing a laser-clean center part through glossy damp strands.', { slice: 'chair_craft' }],
        ['sls_cut_dry_detail', '✨ Dry-Cut Finishing Soften', 'Soft natural window shot as barber visually slide-cuts finished dry ends refining bounce and organic framing around face.', { slice: 'chair_craft' }],
        ['sls_cut_bang_measure', '📏 Nose-Bridge Bang Measure', 'Focused front-mirror angle saturating front fringe straight down gently between fingers to calibrate exact brow/lip length.', { slice: 'chair_craft' }],
        ['sls_cut_bixie_side', '✂️ Tapered Bixie Temple Sculpt', 'Warm wood-paneled salon shot carefully sculpting feathered wispy sideburn contour right beside her ear.', { slice: 'chair_craft' }],
        ['sls_cut_ucut_back', '🔄 U-Cut Rear Cascade Line', 'Clean rear-chair framing capturing rounded horseshoe perimeter line falling neatly down her draped back cape.', { slice: 'chair_craft' }],
        ['sls_cut_vcut_point', '🔻 V-Cut Center Point Finish', 'Crisp wide-back shot verifying razor-clean diagonal V-cut symmetry curving smoothly toward center back.', { slice: 'chair_craft' }],
        ['sls_cut_water_mist_cut', '💦 Backlit Fine Water-Mist Prep', 'High-speed editorial frame suspending thousands of backlit micro-droplets in mid-air from a brass mist bottle onto fresh damp sections.', { slice: 'chair_craft' }],
        ['sls_cut_curl_dry', '🌀 Individual Curl Dry-Sculpt', 'Gentle natural-light shot snipping single dry springy curl coils one-by-one preserving balanced organic halo volume.', { slice: 'chair_craft' }],
        ['sls_cut_shag_crown', '⚡ Shag Crown Layer Lift', 'Dynamic editorial barbershop angle holding upper crown section vertically high while sculpting lived-in airy shag bounce.', { slice: 'chair_craft' }],
        ['sls_cut_apprentice_obs', '👥 Lead Barber & Apprentice Study', 'Wide authentic neighborhood barbershop shot with lead barber executing clean scissor work while junior male apprentice observes calmly nearby.', { slice: 'chair_craft' }],
        ['sls_cut_wide_heritage', '🏛️ Wide Heritage Shop Master Shot', 'Sweeping 35mm documentary wide frame placing the draped client in a cream-and-chrome hydraulic chair inside a teak-paneled vintage barbershop.', { slice: 'chair_craft' }]
      ]
    },
    {
      id: 'sal_s_clipper_nape',
      label: '⚡ Clippers, Fades & Nape Detail',
      items: [
        ['sls_clp_nape_outline', '⚡ Crisp Nape Trimmer Lineup', 'Tight three-quarter rear documentary shot bending close to line up the delicate lower nape edge with matte-black cordless trimmer.', { slice: 'chair_craft' }],
        ['sls_clp_foil_clean', '⚡ Foil Shaver Smooth Nape', 'Close rear macro gliding a metallic dual-foil shaver softly along shaved lower nape skin for silky zero-stubble finish.', { slice: 'chair_craft' }],
        ['sls_clp_triangle_undercut', '🔺 Geometric Triangle Undercut', 'Clean high-clipped upper hair revealing crisp symmetric inverted-triangle nape undercut freshly carved below.', { slice: 'chair_craft' }],
        ['sls_clp_temple_taper', '⚡ Temple Taper Micro-Fade', 'Hair pinned smoothly back exposing delicate temple contour as barber delicately blends a soft micro-taper beside ear.', { slice: 'chair_craft' }],
        ['sls_clp_clipper_comb', '⚡ Clipper-Over-Comb Blend', 'Classic barbershop action shot lifting hair cleanly with wide flat comb while matte clipper smoothly levels silhouette edge.', { slice: 'chair_craft' }],
        ['sls_clp_ear_fold', '👂 Behind-Ear Contour Trim', 'Intimate tight side shot as barber gently folds ear forward with free fingertips to trace ultra-clean curved hairline.', { slice: 'chair_craft' }],
        ['sls_clp_high_clip_reveal', '🪞 Solo High-Clipped Nape Reveal', 'Poised rear beauty shot with top length clipped smoothly high exposing slender neck and crisp fresh nape fade.', { slice: 'reveal_mood' }],
        ['sls_clp_guard_blend', '⚡ Mid-Guard Seamless Blend', 'Side-angle focused craft shot flicking adjustable lever cordless clipper seamlessly upward removing faint weight line.', { slice: 'chair_craft' }],
        ['sls_clp_nape_brush', '🧹 Bristle Fade-Brush Check', 'Crisp close frame sweeping stray fine hair dust downward off bare freshly faded nape with narrow wooden fade brush.', { slice: 'chair_craft' }],
        ['sls_clp_lotus_nape', '✨ Minimal Nape Line Design', 'Editorial close-up highlighting crisp subtle minimalist line pattern etched neatly into hidden lower nape undercut.', { slice: 'chair_craft' }],
        ['sls_clp_undercut_drop', '🔄 Undercut Release Reveal', 'Dynamic candid rear moment releasing top dark curtain down smoothly over freshly shaved hidden nape undercut.', { slice: 'reveal_mood' }],
        ['sls_clp_coolant_mist', '💨 Blade Coolant Rack Prep', 'Authentic station foreground showing gleaming cordless clippers, numbered guard tray, and subtle mist prep before cutting.', { slice: 'chair_craft' }],
        ['sls_clp_chin_chest_nape', '📐 Chin-Down Nape Architecture', 'Poised forward-tilted head exposing graceful elongated neck arch while trimmer traces crisp rounded perimeter.', { slice: 'chair_craft' }],
        ['sls_clp_skin_fade_arc', '⚡ Ultra-Clean Skin-Fade Arc', 'Dramatic low tungsten side-light emphasizing smooth skin-to-length gradient along sideburn and behind ear.', { slice: 'chair_craft' }],
        ['sls_clp_neck_strip', '🤍 Fresh Paper Neck-Strip Fold', 'Clean prep frame wrapping crisp white pleated sanitary neck strip snugly before snapping dark barber cape.', { slice: 'chair_craft' }],
        ['sls_clp_mirror_nape_dual', '🪞 Dual-Mirror Nape Inspection', 'Classic finishing shot holding angled brass hand mirror behind head reflecting razor-clean nape in front wall glass.', { slice: 'reveal_mood' }],
        ['sls_clp_sideburn_point', '⚡ Delicate Sideburn Point Trim', 'Tight cheekbone-level close-up refining sharp slender sideburn point neatly beside jawline contour.', { slice: 'chair_craft' }],
        ['sls_clp_buzz_bold', '⚡ Bold First-Pass Buzz Transform', 'Dramatic high-contrast candid documentary shot capturing steady confident first clipper pass under bright overhead light.', { slice: 'chair_craft' }],
        ['sls_clp_powder_duster', '☁️ Soft Talc Neck-Duster Finish', 'Warm finishing shot gliding fluffy horsehair neck duster across bare nape and collarbone sweeping clipped hairs away.', { slice: 'reveal_mood' }],
        ['sls_clp_double_check', '🔍 Barber Squinting Symmetry Check', 'Authentic unposed mid-cut pause as barber steps half a pace back squinting calmly at fade balance in warm light.', { slice: 'chair_craft' }]
      ]
    },
    {
      id: 'sal_s_basin_spa',
      label: '💧 Washbasin, Steam & Scalp Spa',
      items: [
        ['sls_bsn_massage_bliss', '💧 Ceramic Basin Scalp Massage', 'Serene reclined close-up at matte black shampoo basin; eyes softly closed as barber gently massages soothing lather beneath warm sconces.', { slice: 'basin_spa' }],
        ['sls_bsn_rinse_arch', '🚿 Backlit Chrome Rinse Nozzle', 'Cinematic backlit washbasin shot capturing crystal water arching smoothly across sleek soaked strands held in steady hands.', { slice: 'basin_spa' }],
        ['sls_bsn_upward_gaze', '🔥 Reclined Upward Eye Contact', 'High-angle intimate portrait looking down over ceramic basin; damp hair swept cleanly back as she gazes up with a soft alluring smile.', { slice: 'basin_spa' }],
        ['sls_bsn_steam_mist', '♨️ Micro-Mist Hair Steamer Halo', 'Luminous spa shot framed by delicate backlit micro-steam billowing peacefully around damp deep-conditioned hair.', { slice: 'basin_spa' }],
        ['sls_bsn_foam_crown', '🫧 Rich Botanical Shampoo Lather', 'Tactile close-up showing billowy creamy white shampoo foam worked gently through saturated crown strands.', { slice: 'basin_spa' }],
        ['sls_bsn_gold_halo', '✨ Golden Waterfall Head-Spa Arc', 'Luxurious serene head-spa frame showing shimmering warm water arch cascading smoothly across temple and forehead.', { slice: 'basin_spa' }],
        ['sls_bsn_rosemary_oil', '🌿 Amber Dropper Scalp Tonic', 'Intimate crown close-up dispensing cooling rosemary oil from amber glass dropper straight along clean hair part.', { slice: 'basin_spa' }],
        ['sls_bsn_towel_turban', '🤍 Plush White Towel Turban Wrap', 'Calm fresh-washed portrait seated quietly with neatly twisted warm white cotton turban and luminous bare skin.', { slice: 'basin_spa' }],
        ['sls_bsn_comb_detangle', '💧 Wide-Tooth Wet Detangle', 'Gentle unhurried basin shot gliding wide-tooth matte comb carefully through glistening conditioned lengths.', { slice: 'basin_spa' }],
        ['sls_bsn_eye_towel', '😌 Warm Aromatherapy Eye Towel', 'Deeply relaxing reclined shot with softly folded warm scented white cloth draped gently across eyes and temples.', { slice: 'basin_spa' }],
        ['sls_bsn_gloss_emulsion', '✨ Gloved Gloss Mask Massage', 'Rich moody shot showing sleek black-gloved hands smoothing luminous demi-permanent gloss emulsion evenly down soaked hair.', { slice: 'basin_spa' }],
        ['sls_bsn_neck_massage', '🤲 Acupressure Temple Release', 'Intimate calm moment pressing warm fingertips rhythmically along temples and base of skull easing away tension.', { slice: 'basin_spa' }],
        ['sls_bsn_wooden_comb', '🪵 Herbal Wood-Brush Detox', 'Warm natural-light spa frame gently sweeping smooth sandalwood bristles across dry scalp prep before washing.', { slice: 'basin_spa' }],
        ['sls_bsn_champi_oil', '🇮🇳 Traditional Warm Champi Oiling', 'Authentic old-world soothing scalp massage pouring warm coconut-hibiscus oil rhythmically along parted crown.', { slice: 'basin_spa' }],
        ['sls_bsn_ice_towel', '❄️ Cooling Post-Steam Press', 'Refreshing spa finish gently cradling cool damp mint-scented towel snugly against forehead and cheekbones.', { slice: 'basin_spa' }],
        ['sls_bsn_squeeze_dry', '💧 Gentle Microfiber Squeeze', 'Unposed basin rise gently blotting excess water from shimmering glossy lengths using plush dark microfiber towel.', { slice: 'basin_spa' }],
        ['sls_bsn_side_recline', '🖤 Monochrome Reclined Profile', 'Sculptural high-contrast black-and-white side profile resting peacefully on folded towel along curved porcelain rim.', { slice: 'basin_spa' }],
        ['sls_bsn_bubble_bath', '🫧 Backlit Foam Halo Close', 'Bright playful candid close shot peering upward softly smiling through airy white shampoo lather highlights.', { slice: 'basin_spa' }],
        ['sls_bsn_waterfall_calm', '💧 Serene Waterfall Rinse Profile', 'Minimalist tranquil Japanese head-spa angle bathed in soft warm teak and diffused glowing water droplets.', { slice: 'basin_spa' }],
        ['sls_bsn_post_wash_glow', '✨ Post-Wash Fresh Towel Glow', 'Luminous candid chair return draped in fresh shoulder towel gleaming with pure damp hydrated skin and hair.', { slice: 'basin_spa' }]
      ]
    },
    {
      id: 'sal_s_razor_shave',
      label: '🪒 Straight Razor, Lather & Hot Towel',
      items: [
        ['sls_rz_hot_towel', '♨️ Steaming Eucalyptus Hot Towel', 'Intimate warm barbershop shot pressing steaming folded white cotton towel softly along jawline as delicate mist curls into sunbeams.', { slice: 'razor' }],
        ['sls_rz_lather_swirl', '🫧 Badger-Brush Warm Lather', 'Classic close documentary frame swirling plush badger-hair shaving brush creating rich glossy foam across skin.', { slice: 'razor' }],
        ['sls_rz_straight_edge', '🪒 Straight-Razor Precision Pass', 'Dramatic shallow-depth craft shot gripping open folding straight razor by shank while free fingertips pull gentle skin tension.', { slice: 'razor' }],
        ['sls_rz_nape_shave', '🪒 Straight-Razor Nape Finish', 'Crisp rear close-up delicately gliding single steel edge down slender exposed nape hairline wiping smooth clean strokes.', { slice: 'razor' }],
        ['sls_rz_strop_prep', '🛠️ Leather Strop Blade Honing', 'Authentic foreground craft frame drawing gleaming vintage steel razor smoothly back and forth down worn leather strop.', { slice: 'razor' }],
        ['sls_rz_scuttle_steam', '♨️ Ceramic Scuttle Foam Prep', 'Warm sunlit counter close-up whipping aromatic sandalwood soap inside a ribbed porcelain scuttle steaming softly.', { slice: 'razor' }],
        ['sls_rz_alum_soothe', '🧊 Translucent Alum Block Pass', 'Refined close-up gliding cool crystal alum block calmly across freshly shaved jawline under warm directional light.', { slice: 'razor' }],
        ['sls_rz_cool_towel', '❄️ Cold-Towel Pore Close Press', 'Soothing finishing press wrapping crisp chilled white cotton cloth around chin and lower cheeks after razor pass.', { slice: 'razor' }],
        ['sls_rz_towel_unfold', '♨️ Steaming Towel Unfold Reveal', 'Cinematic backlit pause peeling steaming hot towel smoothly upward uncovering relaxed fresh luminous skin underneath.', { slice: 'razor' }],
        ['sls_rz_balm_press', '✨ Amber Aftershave Balm Press', 'Calm finishing frame gently patting soothing cooling matte botanical balm cleanly along freshly smoothed skin.', { slice: 'razor' }],
        ['sls_rz_armpit_shave', '🫧 Warm Lather Underarm Shave', 'Clean respectful editorial close-up showing warm creamy lather carefully smoothed by safe gloved single-blade prep razor, clear exposed zone.', { slice: 'razor' }],
        ['sls_rz_temple_shave', '🪒 Temple Hairline Feather Shave', 'Delicate close side-profile with hair pulled smoothly back exposing bare temple as razor tidies wispy micro-fuzz.', { slice: 'razor' }],
        ['sls_rz_peach_fuzz', '✨ Cheek Dermaplane Glide', 'Soft bright studio close-up gently guiding clean single-blade finishing razor downward smoothing luminous bare cheekbone.', { slice: 'razor' }],
        ['sls_rz_brow_arch', '🪒 Precision Brow Razor Sculpt', 'Ultra-tight beauty macro delicately shaping clean crisp upper brow tail arc with slim guarded salon blade.', { slice: 'razor' }],
        ['sls_rz_towel_steam_bw', '🖤 Monochrome Hot-Towel Steam', 'Dramatic black-and-white documentary portrait backlit solely by glowing white steam rising off folded hot barber towel.', { slice: 'razor' }],
        ['sls_rz_razor_wipe', '🧻 Crisp Towel Blade-Wipe Macro', 'Focused craft close-up gently wiping warm lather ribbon cleanly from gleaming razor spine onto crisp folded cloth.', { slice: 'razor' }],
        ['sls_rz_sideburn_razor', '🪒 Crisp Sideburn Razor Lineup', 'Sharp side-angle barbershop frame tracing razor-clean straight border along delicate front ear sideburn.', { slice: 'razor' }],
        ['sls_rz_cologne_mist', '💨 Vintage Atomizer Mist Finish', 'Playful atmospheric finishing moment squeezing antique glass bulb atomizer releasing delicate backlit citrus mist.', { slice: 'razor' }],
        ['sls_rz_lather_smile', '😊 Lathered Chin Candid Laugh', 'Lighthearted candid barbershop portrait wearing playful neat white shaving foam laughing warmly straight toward mirror.', { slice: 'razor' }],
        ['sls_rz_clean_smooth', '✨ Post-Shave Luminous Glow', 'Pure satisfied mirror portrait admiring ultra-smooth hydrated skin glowing naturally in warm vintage sconce light.', { slice: 'razor' }]
      ]
    },
    {
      id: 'sal_s_color_gloss',
      label: '🎨 Color, Gloss, Balayage & Toning',
      items: [
        ['sls_cl_balayage_paint', '🎨 Freehand Balayage Board Sweep', 'Sunlit boutique salon frame sweeping creamy clay lightener gracefully with tapered tint brush across sleek lifted paddle board.', { slice: 'basin_spa' }],
        ['sls_cl_foil_fold', '✨ Crisp Silver Foil Packet Fold', 'Focused editorial craft angle folding shiny symmetrical silver highlight foils cleanly close to root line.', { slice: 'basin_spa' }],
        ['sls_cl_root_brush', '🖌️ Root Retouch Clean Parting', 'Tight top-angle shot parting glossy hair razor-straight while fine bristle brush applies exact seamless root tint.', { slice: 'basin_spa' }],
        ['sls_cl_bowl_mix', '🥣 Ceramic Color Bowl Whip', 'Artisanal counter foreground whisking pearlescent rose-gold gloss tone smoothly inside matte dark tint bowl.', { slice: 'basin_spa' }],
        ['sls_cl_gloss_lamp', '💡 Pendant Lamp Gloss Inspection', 'Luminous chair portrait tilting head smoothly beneath warm overhead pendant admiring glassy multi-dimensional sheen.', { slice: 'reveal_mood' }],
        ['sls_cl_copper_sun', '🧡 Sunlit Copper Tone Reveal', 'Radiant natural-window close portrait catching glowing fiery copper ribbons shining brightly across fresh waves.', { slice: 'reveal_mood' }],
        ['sls_cl_money_piece', '✨ Face-Frame Money-Piece Lift', 'Tight front mirror shot showcasing freshly brightened cheekbone-framing front ribbons harmonizing skin tone.', { slice: 'reveal_mood' }],
        ['sls_cl_swatch_consult', '📖 Color Swatch Book Consult', 'Warm candid opening shot comparing sleek glossy silk hair-color swatch rings thoughtfully beside her natural cheek.', { slice: 'chair_craft' }],
        ['sls_cl_processing_tea', '☕ Foil Processing Tea Pause', 'Relaxed candid salon moment draped cleanly in neat foil rows casually cradling warm glass cup smiling into mirror.', { slice: 'basin_spa' }],
        ['sls_cl_foil_peel', '✨ Dramatic Foil Peel Unveil', 'Crisp satisfying mid-unveil frame gently pulling away silver highlight foil revealing fresh lifted golden ribbon beneath.', { slice: 'basin_spa' }],
        ['sls_cl_espresso_glaze', '🤎 Rich Espresso Glaze Shine', 'Luxurious mirror shot catching deep mirror-gloss espresso lacquer finish under warm tungsten salon bulbs.', { slice: 'reveal_mood' }],
        ['sls_cl_toner_bottle', '🧴 Basin Applicator Toner Squeeze', 'Tactile ceramic-basin angle gently applying cool pearl toning emulsion evenly across freshly lifted damp lengths.', { slice: 'basin_spa' }],
        ['sls_cl_violet_neutral', '💜 Cool Violet Neutralizing Wash', 'Rich colorful spa shot working luminous violet toning foam cleanly through bright blonde strands keeping zero brassiness.', { slice: 'basin_spa' }],
        ['sls_cl_keratin_steam', '✨ Keratin Smooth Flat-Iron Seal', 'Sleek editorial pass drawing gleaming titanium iron slowly through glossy treated section emitting whisper of steam.', { slice: 'chair_craft' }],
        ['sls_cl_auburn_mirror', '❤️ Deep Auburn Mirror Admire', 'Poised candid reveal smiling softly toward framed glass as rich velvet auburn catchlights gleam across cheekbones.', { slice: 'reveal_mood' }],
        ['sls_cl_ombre_back', '🔄 Seamless Ombre Back Cascade', 'Sweeping rear portrait admiring effortless dark-to-honey painted gradient flowing smoothly down sculpted waves.', { slice: 'reveal_mood' }],
        ['sls_cl_gloved_whisk', '🧤 Black-Gloved Tone Blend', 'Focused detail shot of black nitrile-gloved hands blending luminous multi-tone sheen evenly mid-length.', { slice: 'basin_spa' }],
        ['sls_cl_cap_peek', '✨ Clear Processing Cap Glow', 'Authentic unposed salon portrait sitting calmly beneath warm infrared processing lamp smiling slightly at reflection.', { slice: 'basin_spa' }],
        ['sls_cl_silver_ash', '🩶 Cool Ash Silver Polish', 'High-contrast daylight beauty shot highlighting icy pearl-ash multi-dimensional gloss texture.', { slice: 'reveal_mood' }],
        ['sls_cl_ringlight_shine', '🌟 Halo-Light Shine Ribbon', 'Crisp straight-on studio portrait displaying mirror-bright halo reflection band curving across smooth finished cut.', { slice: 'reveal_mood' }]
      ]
    },
    {
      id: 'sal_s_blowout_finish',
      label: '💨 Blowout, Waves & Finishing',
      items: [
        ['sls_bl_roundbrush', '💨 Ceramic Round-Brush Blowout', 'Dynamic salon motion frame lifting smooth ribbon high around large ceramic round brush under focused warm dryer airflow.', { slice: 'chair_craft' }],
        ['sls_bl_diffuser_cup', '🌀 Wide Diffuser Curl Cradle', 'Gentle textured drying shot cupping defined natural waves softly inside wide round diffuser bowl preserving airy bounce.', { slice: 'chair_craft' }],
        ['sls_bl_roller_set', '🎀 Velcro Volume Roller Crown', 'Classic chic candid pause wearing oversized plush crown volume rollers grinning softly toward warm vanity bulbs.', { slice: 'reveal_mood' }],
        ['sls_bl_roller_pull', '✨ Silky Roller Unwind Bounce', 'Satisfying motion frame carefully unwinding large roller uncovering buoyant sculpted glamorous S-wave curl.', { slice: 'reveal_mood' }],
        ['sls_bl_flat_iron', '✨ Mirror-Glass Flat-Iron Pass', 'Sleek minimalist pass guiding smooth matte flat-iron steadily down curtain-straight hair reflecting bright glossy line.', { slice: 'chair_craft' }],
        ['sls_bl_pin_wave', '📌 Duckbill S-Wave Cheek Set', 'Vintage Hollywood glam frame combing glossy cheekbone waves into crisp S-curves locked neatly with silver clips.', { slice: 'chair_craft' }],
        ['sls_bl_hair_toss', '✨ Post-Blowout Joyful Hair Toss', 'Energetic candid reveal swinging airy freshly blown-out layers sideways catching sunlit sparkle and bright crinkled laugh.', { slice: 'reveal_mood' }],
        ['sls_bl_serum_palms', '💧 Gloss Finishing Serum Smooth', 'Calm tender finishing shot gently pressing translucent botanical silk serum down ends catching subtle halo sheen.', { slice: 'reveal_mood' }],
        ['sls_bl_hair_spray', '☁️ Backlit Hairspray Fine Halo', 'Dramatic high-speed backlit portrait suspending delicate fine finishing-spray mist curving gracefully around crown.', { slice: 'reveal_mood' }],
        ['sls_bl_curl_wand', '🔥 Curling Wand Soft Wrap', 'Focused editorial close shot wrapping damp-free glossy ribbon smoothly around ceramic barrel for loose lived-in wave.', { slice: 'chair_craft' }],
        ['sls_bl_finger_shake', '✋ Effortless Fingers Shake-Out', 'Unposed spontaneous finish raking hands gently through cooled waves breaking uniform curls into breezy volume.', { slice: 'reveal_mood' }],
        ['sls_bl_paddle_smooth', '💨 Paddle-Brush Sleek Tension', 'Clean side-profile drying frame brushing straight lengths smoothly downward with wide cushion paddle brush.', { slice: 'chair_craft' }],
        ['sls_bl_cape_unsnap', '🤍 Cape Unfasten Shoulder Reveal', 'Unscripted finishing-moment shot unfastening crisp clasp behind neck letting dark cape drop revealing fresh cut and outfit.', { slice: 'reveal_mood' }],
        ['sls_bl_collar_dust', '✨ Soft Neck-Duster Sweep', 'Tight warm editorial close-up gliding wooden bristle neck-duster gently across bare neck and collarbone.', { slice: 'reveal_mood' }],
        ['sls_bl_mirror_smile', '🪞 Front Mirror Proud Reveal', 'Direct wall-mirror reveal smiling genuinely while lifting one playful hand softly checking fresh silky volume.', { slice: 'reveal_mood' }],
        ['sls_bl_side_check', '📐 45° Fresh Cut Admiration', 'Refined angled mirror pose tilting head lightly sideways appreciating crisp neckline and feathered framing.', { slice: 'reveal_mood' }],
        ['sls_bl_back_flip', '🔄 Dynamic Rear Flip Showcase', 'Crisp three-quarter rear beauty portrait catching lush buoyant haircut swinging gracefully over draped chair back.', { slice: 'reveal_mood' }],
        ['sls_bl_shine_oil', '✨ Warm Argan Oil Micro-Drop', 'Close editorial beauty shot smoothing gleaming amber oil mist across dry sculpted ends catching sunlit rim.', { slice: 'reveal_mood' }],
        ['sls_bl_stand_mirror', '🧍 Standing Full-Mirror Reveal', 'Confident upright post-cut reveal admiring complete haircut and outfit proportions inside tall framed shop mirror.', { slice: 'reveal_mood' }],
        ['sls_bl_chair_spin', '🪑 Happy Chair-Spin Reveal', 'Lively slightly-blurred candid moment spinning smoothly around in hydraulic chair catching bright genuine delight.', { slice: 'reveal_mood' }]
      ]
    },
    {
      id: 'sal_s_stool_mood',
      label: '🪑 Low Stool, Mirror & After-Hours Mood',
      items: [
        ['sls_md_stool_whisper', '🪑 Low Stool Chin-Tilt Consult', 'Intimate low-angle private-studio frame seated close on leather stools, barber fingers poised gently beneath chin checking symmetry.', { slice: 'reveal_mood' }],
        ['sls_md_stool_ear_tuck', '💫 Low Stool Damp Ear-Tuck', 'Close documentary frame mid-pause delicately tucking glossy damp front strand behind ear with quiet magnetic eye contact.', { slice: 'reveal_mood' }],
        ['sls_md_afterhours_neon', '🌙 After-Hours Quiet Shop Spin', 'Late-evening barbershop half-drawn shutters, rain-streaked glass neon outside; rich Cinestill 800T glow and coy knowing smirk.', { slice: 'reveal_mood' }],
        ['sls_md_monsoon_chai', '🌧️ Post-Cut Chai by Rain Glass', 'Warm candid documentary finish holding small steaming chai glass beside rain-misted salon glass under tungsten bulbs.', { slice: 'reveal_mood' }],
        ['sls_md_dawn_quiet', '🌅 Early Dawn First-Client Calm', 'Peaceful blue-hour sunrise light streaming through clean quiet shop windows illuminating freshly prepped station counter.', { slice: 'reveal_mood' }],
        ['sls_md_solo_cape_calm', '🧘 Solo Seated Cape Calm', 'Serene quiet solitary portrait seated neatly in classic hydraulic chair beneath sleek charcoal cape before first snip.', { slice: 'reveal_mood' }],
        ['sls_md_brass_mirror', '🪞 Solo Brass Mirror Check', 'Poised rear 3/4 portrait holding vintage brass handheld mirror verifying crisp back contour in main station glass.', { slice: 'reveal_mood' }],
        ['sls_md_phone_window', '📱 Clear-Window Cape Phone Peek', 'Candid everyday slice glancing softly down at phone beneath translucent viewing window built into classic barber cape.', { slice: 'reveal_mood' }],
        ['sls_md_mono_chair', '🖤 Monochrome Vintage Barber', 'Timeless silver-gelatin documentary portrait capturing bold hair silhouette and velvety dark shop atmosphere.', { slice: 'reveal_mood' }],
        ['sls_md_street_window', '🚶 Street-Glass Outside-In POV', 'Voyeuristic candid frame shot softly through warm glowing front barbershop glass framing peaceful seated trim inside.', { slice: 'reveal_mood' }],
        ['sls_md_mirror_smirk', '😏 Coy Mirror Reflection Smirk', 'Playful unposed mirror-POV angle catching subtle amused half-smirk locked straight onto barber in the reflection.', { slice: 'reveal_mood' }],
        ['sls_md_closed_eyes', '😌 Eyes-Closed Serene Trim', 'Deeply peaceful quiet salon frame resting eyes gently shut leaning calmly as crisp soft light traces cheekbones.', { slice: 'reveal_mood' }],
        ['sls_md_stool_knee', '🪑 Close Knee-Level Low Stool', 'Intimate low-angle private studio framing barber rolling effortlessly near backless leather stool focused calmly on fringe.', { slice: 'reveal_mood' }],
        ['sls_md_halo_mirror', '⭕ Halo-Lit Minimalist Suite', 'Modern private styling suite portrait framed cleanly by glowing circular LED mirror halo and warm acoustic slats.', { slice: 'reveal_mood' }],
        ['sls_md_waiting_bustle', '🏙️ Bustling Neighborhood Shop', 'Rich authentic documentary frame anchoring calm hero client in foreground while warm blurred male patrons wait behind.', { slice: 'reveal_mood' }],
        ['sls_md_courtyard_cut', '🌿 Open-Air Courtyard Haircut', 'Breezy sunlit heritage-veranda trim framed by warm plaster walls, trailing greenery, and crisp golden afternoon light.', { slice: 'reveal_mood' }],
        ['sls_md_rooftop_trim', '🌇 Golden Rooftop Haircut', 'Editorial terrace haircut bathed in low liquid orange sunset haze sweeping breeze across draped cutting cape.', { slice: 'reveal_mood' }],
        ['sls_md_vintage_70s', '🎞️ 1970s Retro Salon Grain', 'Warm nostalgic analog salon portrait with classic wood paneling, brass pendants, and authentic Kodak Portra film tone.', { slice: 'reveal_mood' }],
        ['sls_md_night_sign', '🔴 Glowing Barber-Pole Window', 'Atmospheric twilight portrait illuminated softly by warm red-white-blue rotating barber-pole reflection through glass.', { slice: 'reveal_mood' }],
        ['sls_md_wink_goodbye', '😉 Mirror Goodbye Wink', 'Warm cheeky closing portrait glancing smoothly toward lens in mirror with playful confident wink before stepping out.', { slice: 'reveal_mood' }]
      ]
    },
    {
      id: 'sal_s_female_barber',
      label: '👩🏻‍🔧 Model as Barber (Male Client)',
      items: [
        ['sls_fb_fade_mirror', '💈 Precision Fade & Mirror Smile', 'Authentic candid 35mm documentary shot: adult female model is the skilled barber executing clean cordless taper on seated male client, glancing softly at mirror.', { slice: 'barber' }],
        ['sls_fb_straight_razor', '🪒 Straight-Razor Lather Edge-Up', 'Close craft portrait of female model (barber) leaning calmly beside reclined male client gripping folding straight razor cleanly along lathered jawline.', { slice: 'barber' }],
        ['sls_fb_scissor_comb', '✂️ Classic Scissor-Over-Comb', 'Editorial side shot of female model lifting clean hair shelf with white flat-top comb while separate shears snip protruding tips smoothly.', { slice: 'barber' }],
        ['sls_fb_mist_prep', '💦 Backlit Water-Mist Prep', 'Sunlit dynamic shot capturing female barber misting fine backlit water droplets from aluminum spray bottle over male client crown.', { slice: 'barber' }],
        ['sls_fb_duster_laugh', '✨ Neck Duster & Shared Laugh', 'Warm finishing moment sweeping soft wooden horsehair neck duster cleanly along male client collar while both laugh warmly in mirror.', { slice: 'barber' }],
        ['sls_fb_afterhours_admire', '🌙 After-Hours Admiring Finish', 'Moody Edison-lit late-evening frame resting one hand lightly on hydraulic headrest admiring finished fade on male client.', { slice: 'barber' }],
        ['sls_fb_hot_towel', '♨️ Hot Towel Wrap Service', 'Intimate warm-light barbershop frame as female barber presses steaming eucalyptus cotton towel neatly across male client face.', { slice: 'barber' }],
        ['sls_fb_nape_lineup', '⚡ Crisp Nape Trimmer Line', 'Focused rear-three-quarter angle as female barber bends closely detailing crisp neckline on seated male client with cordless trimmer.', { slice: 'barber' }],
        ['sls_fb_beard_sculpt', '🧔 Precision Beard Taper Trim', 'Close side craft shot carefully balancing jawline beard gradient using separate comb and matte shears with serene focus.', { slice: 'barber' }],
        ['sls_fb_alum_calm', '🧊 Alum Block & Cool Finish', 'Soothing close barbershop frame gently gliding crystal alum block along freshly shaved cheek under warm tungsten light.', { slice: 'barber' }],
        ['sls_fb_cape_snap', '🛡️ Crisp Cape Snap Greeting', 'Friendly candid opening moment snapping clean black striped barber cape snugly over seated male client shoulders.', { slice: 'barber' }],
        ['sls_fb_stool_close', '🪑 Low Stool Beard Detail', 'Intimate knee-level documentary frame with female barber seated smoothly on low rolling stool lining up mustache symmetrically.', { slice: 'barber' }],
        ['sls_fb_foil_shaver', '⚡ Dual-Foil Smooth Finish', 'Clean tight craft angle guiding matte metallic foil shaver effortlessly along lower side fade blend.', { slice: 'barber' }],
        ['sls_fb_lather_swirl', '🫧 Badger Brush Foam Prep', 'Classic heritage shot swirling plush shaving brush creating rich glossy white foam across male client jawline.', { slice: 'barber' }],
        ['sls_fb_wipe_shears', '✂️ Proud Shears Wipe Step-Back', 'Confident poised step-back gently wiping stainless shears on crisp dark towel admiring finished work.', { slice: 'barber' }],
        ['sls_fb_scalp_wash', '💧 Basin Wash & Relaxing Massage', 'Calm washbasin shot as female barber gently massages botanical shampoo lather into reclined male client hair.', { slice: 'barber' }],
        ['sls_fb_blowdry_brush', '💨 Quiff Round-Brush Blowout', 'Dynamic styling frame lifting classic male front quiff smoothly with vent brush under crisp warm dryer stream.', { slice: 'barber' }],
        ['sls_fb_eyebrow_tidy', '✨ Quick Brow & Temple Tidy', 'Playful sharp close-up tidying subtle stray brow hairs cleanly with slim guarded shears and gentle poised steadiness.', { slice: 'barber' }],
        ['sls_fb_hand_mirror', '🪞 Back-Fade Hand Mirror Reveal', 'Warm smiling reveal holding brass hand mirror behind seated male client checking crisp back blend together in glass.', { slice: 'barber' }],
        ['sls_fb_mono_master', '🖤 Monochrome Barber Craft', 'Timeless high-contrast black-and-white documentary portrait framing female barber intensely focused over chair.', { slice: 'barber' }]
      ]
    }
  ]);

  root.AfterglowSinglePacks = { photoshoot, salon };
})(window);
