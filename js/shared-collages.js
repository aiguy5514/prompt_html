/* ==========================================================================
   AFTERGLOW SHARED COLLAGE REGISTRY (js/shared-collages.js)
   Provides page-specific tailor-made collage packs, unified Grid Layouts,
   and the Collage Bust / Upper-Torso Modesty control across all studios.
   ========================================================================== */
(function () {
  'use strict';

  const GRID_LAYOUTS = [
    { id: '2x2', label: '2×2 Grid (4 Panels)', count: 4 },
    { id: '2x3', label: '2×3 Sheet (6 Panels)', count: 6 },
    { id: 'triptych', label: '1×3 Triptych (3 Panels)', count: 3 },
    { id: 'set', label: '4 Separate Shots', count: 4 }
  ];

  const STUDIO_COLLAGE_PACKS = {
    tattoo: {
      tattoo_macro_context: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🖋️ 100mm Macro Ink + Context (2×2)',
        panels: [
          'Panel 1 (Top-Left): Extreme macro 100mm f/2.8 focus on single-needle linework, micro-stippling, and natural skin pores.',
          'Panel 2 (Top-Right): Low raking sidelight angle highlighting natural skin curvature and tactile dermal integration.',
          'Panel 3 (Bottom-Left): Medium chest-up / torso crop revealing the draped garment edge, posture, and anatomical placement context.',
          'Panel 4 (Bottom-Right): Candid portrait crop showing the model admiring the finished tattoo in calm editorial poise.'
        ]
      },
      tattoo_spine_backless: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🗡️ Open Spine & Backless Reveal (2×2)',
        panels: [
          'Panel 1 (Top-Left): Over-the-shoulder three-quarter back view revealing the full spine/scapula placement cleanly.',
          'Panel 2 (Top-Right): Tight macro on delicate ink shading along the collarbone or shoulder blade.',
          'Panel 3 (Bottom-Left): Side profile turn showing hair swept aside and the garment neckline framing the ink.',
          'Panel 4 (Bottom-Right): Relaxed poised glance back toward the lens in warm architectural light.'
        ]
      },
      tattoo_micro_jewelry: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '✨ Subtle Micro-Tattoo & Jewelry Quartet (2×2)',
        panels: [
          'Panel 1 (Top-Left): Delicate wrist/forearm fine-line motif paired with minimal metallic jewelry.',
          'Panel 2 (Top-Right): Collarbone / upper-rib placement framed cleanly above the garment neckline.',
          'Panel 3 (Bottom-Left): Close editorial detail shot balancing skin texture, hair wisps, and ink precision.',
          'Panel 4 (Bottom-Right): Medium portrait crop tying together outfit, jewelry, and subtle ink.'
        ]
      },
      tattoo_session_arc: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '⚡ Stencil → Needle → Fresh Ink → Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Clean purple thermal stencil aligned along natural anatomical contours before ink begins.',
          'Panel 2 (Top-Right): Focused tattoo artist gloved hand steady against skin executing crisp single-needle lines.',
          'Panel 3 (Bottom-Left): Freshly wiped finished ink with subtle natural dermal redness and soothing balm sheen.',
          'Panel 4 (Bottom-Right): Calm post-session studio portrait showcasing placement and styling harmony.'
        ]
      },
      tattoo_artist_flirt_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Artist & Model Flirty Ink Session (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tattoo artist leaning in close to align the stencil along her collarbone/shoulder while she holds lingering, flirty eye contact.',
          'Panel 2 (Top-Right): Artist\'s hand gently steadying her waist/shoulder during fine-line work as she glances back over her shoulder with a coy parted-lip smile.',
          'Panel 3 (Bottom-Left): Artist\'s ungloved thumb gently stretching skin beside her collarbone/rib while his other hand steadies her shoulder.',
          'Panel 4 (Bottom-Right): Standing close together in front of the studio mirror admiring the fresh ink with a playful seductive half-smile.'
        ]
      },
      tattoo_artist_whisper_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💋 Artist Leaning Close & Ink Whisper (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tattoo artist leaning over her shoulder to inspect placement while she tilts her head back with a sultry half-smile.',
          'Panel 2 (Top-Right): Gloved fingertips tracing the stencil line along her upper rib as she bites her lower lip softly.',
          'Panel 3 (Bottom-Left): Close two-shot pause between passes, sharing a quiet smirk inches apart.',
          'Panel 4 (Bottom-Right): Artist wiping finished ink clean while she looks up through lashes with a playful wink.'
        ]
      },
      tattoo_couple_matching_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💕 Couple Matching Ink & Touch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated side-by-side holding hands while getting matching fine-line wrist/forearm ink.',
          'Panel 2 (Top-Right): Partner leaning in close to kiss/whisper near her temple as she glances at the camera with a coy smile.',
          'Panel 3 (Bottom-Left): Intertwined inked forearms resting against his chest in warm studio light.',
          'Panel 4 (Bottom-Right): Candid laugh inches apart showing off matching fresh tattoos.'
        ]
      },
      tattoo_aftercare_balm_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '✨ Soothing Balm Trace & Mirror Check (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist/partner gently smoothing gleaming aftercare balm across her fresh collarbone tattoo.',
          'Panel 2 (Top-Right): Her fingers resting lightly on his wrist as their eyes lock in warm studio light.',
          'Panel 3 (Bottom-Left): Standing close in front of the studio mirror pulling her hair aside to show the finished ink.',
          'Panel 4 (Bottom-Right): Flirty over-the-shoulder glance toward the lens with a parted-lip smile.'
        ]
      },
      tattoo_collarbone_tease_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '💋 Off-Shoulder Collarbone Ink Tease (2×2)',
        panels: [
          'Panel 1 (Top-Left): Slipping one strap off her shoulder to reveal fine-line collarbone ink with a sultry half-smile.',
          'Panel 2 (Top-Right): Fingertips grazing lightly below the fresh tattoo with chin tilted down and dreamy eyes.',
          'Panel 3 (Bottom-Left): Turned 3/4 sideways with hair swept forward over one side and a soft lip-bite.',
          'Panel 4 (Bottom-Right): Leaning slightly toward the lens with a playful wink and parted-lip smile.'
        ]
      },
      tattoo_ribcage_glimpse_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🔥 Arm-Lift Ribcage Ink Glimpse (2×2)',
        panels: [
          'Panel 1 (Top-Left): Raising one arm behind her head to stretch and reveal delicate ribcage linework.',
          'Panel 2 (Top-Right): Glancing sideways through lashes with a flirty raised-brow smirk.',
          'Panel 3 (Bottom-Left): Resting one hand on her hip/waist framing the side-torso ink cleanly.',
          'Panel 4 (Bottom-Right): Leaning forward slightly in warm sidelight with a soft seductive pout.'
        ]
      },
      tattoo_backless_seduction_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🗡️ Backless Spine Look-Back Seduction (2×2)',
        panels: [
          'Panel 1 (Top-Left): Over-the-shoulder backless view revealing spine ink with a coy half-smile.',
          'Panel 2 (Top-Right): Sweeping all hair over one shoulder to expose bare nape and shoulder-blade shading.',
          'Panel 3 (Bottom-Left): Chin dipped toward bare shoulder gazing steadily back at the camera.',
          'Panel 4 (Bottom-Right): Playful wink over the shoulder in warm architectural studio light.'
        ]
      },
      tattoo_shoulder_bite_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '😉 Slipped Strap & Soft Lip-Bite (2×2)',
        panels: [
          'Panel 1 (Top-Left): Slipped jacket/top strap revealing upper-arm and shoulder ink with a soft lip-bite.',
          'Panel 2 (Top-Right): Seated forward leaning on one elbow with an alluring heavy-lidded gaze.',
          'Panel 3 (Bottom-Left): Tucking a loose strand behind her ear to highlight neck-to-shoulder ink.',
          'Panel 4 (Bottom-Right): Direct lens contact with a confident, teasing half-smile.'
        ]
      },
      tattoo_thigh_slit_tease_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🖤 High-Stool Hip & Thigh Slit Ink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on a tall studio stool with chin on knuckles and a flirty raised-brow smirk.',
          'Panel 2 (Top-Right): Subtle garment slit / drape revealing hip or upper-thigh ink in raking sidelight.',
          'Panel 3 (Bottom-Left): Leaning back on one palm with a relaxed torso arch and parted-lip gaze.',
          'Panel 4 (Bottom-Right): Over-the-shoulder playful wink catching warm studio rim light.'
        ]
      },
      tattoo_six_flirty_studio: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel Artist & Model Flirty Session (2×3)',
        panels: [
          'Panel 1 (Top-Left): Studio arrival with a coy smile as the artist greets her close by.',
          'Panel 2 (Top-Center): Artist leaning in to place collarbone stencil while she holds lingering eye contact.',
          'Panel 3 (Top-Right): Artist\'s hand steadying her waist/shoulder as she glances back with a smirk.',
          'Panel 4 (Bottom-Left): Quiet close-up whisper inches apart under warm lamp light.',
          'Panel 5 (Bottom-Center): Artist smoothing balm over fresh ink while her fingers graze his wrist.',
          'Panel 6 (Bottom-Right): Standing together in the mirror with a playful seductive wink.'
        ]
      },
      tattoo_six_seductive_ink: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💋 6-Panel Seductive Ink Reveal (2×3)',
        panels: [
          'Panel 1 (Top-Left): Off-shoulder drop revealing collarbone ink with a sultry half-smile.',
          'Panel 2 (Top-Center): Arm raised behind head exposing ribcage linework.',
          'Panel 3 (Top-Right): Soft lip-bite glancing up through lashes.',
          'Panel 4 (Bottom-Left): Backless 3/4 turn with hair swept over one shoulder.',
          'Panel 5 (Bottom-Center): Fingertips tracing fresh ink in warm raking sidelight.',
          'Panel 6 (Bottom-Right): Leaning close toward the lens with a playful wink.'
        ]
      },
      tattoo_nape_hairlift_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🎀 Hair-Lift Nape Ink & Coy Glance (2×2)',
        panels: [
          'Panel 1 (Top-Left): Gathering all hair high off her neck with both hands to reveal fine-line nape ink.',
          'Panel 2 (Top-Right): Glancing back over her bare shoulder with a soft parted-lip smile.',
          'Panel 3 (Bottom-Left): Chin dipped low toward her shoulder in warm rim light.',
          'Panel 4 (Bottom-Right): Playful wink letting a few wisps fall across her cheek.'
        ]
      },
      tattoo_hip_crop_tease_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🔥 Cropped Hem & Hip Ink Reveal (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tugging cropped top hem slightly upward to reveal delicate hip/rib ink.',
          'Panel 2 (Top-Right): Leaning against the studio wall with a confident raised-brow smirk.',
          'Panel 3 (Bottom-Left): Turned 3/4 sideways catching raking light across her waistline.',
          'Panel 4 (Bottom-Right): Leaning toward the lens with a warm parted-lip smile.'
        ]
      },
      tattoo_artist_stool_close_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🪑 Artist on Low Stool & Close Ink Check (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist seated close on a rolling stool leaning in to inspect upper-arm ink while she smiles coyly.',
          'Panel 2 (Top-Right): Her hand resting lightly on the artist\'s shoulder as she glances down through lashes.',
          'Panel 3 (Bottom-Left): Artist gently sweeping hair strands off her shoulder while checking ink linework inches away.',
          'Panel 4 (Bottom-Right): Shared smirk in the studio mirror admiring the fresh placement.'
        ]
      },
      tattoo_wrist_forearm_flirt_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🤝 Held Wrist & Forearm Ink Flirt (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist holding her wrist gently palm-up to trace fine-line forearm ink while she holds lingering eye contact.',
          'Panel 2 (Top-Right): Leaning forward across the armrest with a soft lip-bite and warm gaze.',
          'Panel 3 (Bottom-Left): Artist\'s thumb brushing soothing balm across her wrist.',
          'Panel 4 (Bottom-Right): Playful wink holding up her freshly inked wrist.'
        ]
      },
      tattoo_rib_chair_lean_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💫 Reclined Chair & Ribcage Ink Flirt (2×2)',
        panels: [
          'Panel 1 (Top-Left): Reclined sideways on the tattoo bed as artist leans close to map ribcage stencil.',
          'Panel 2 (Top-Right): Her fingers gripping the edge of his sleeve with heavy-lidded eye contact.',
          'Panel 3 (Bottom-Left): Artist\'s hand resting firmly on her waist/ribcage stretching skin cleanly under warm studio spot.',
          'Panel 4 (Bottom-Right): Coy parted-lip smile glancing up at him after wiping clean.'
        ]
      },
      tattoo_nape_hair_sweep_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🎀 Artist Sweeping Hair Off Nape (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tattoo artist gently sweeping hair off her bare neck before placing nape stencil.',
          'Panel 2 (Top-Right): She tilts her chin slightly back glancing at him through lashes.',
          'Panel 3 (Bottom-Left): Artist\'s fingers resting lightly on her shoulder during fine-line pass.',
          'Panel 4 (Bottom-Right): Both admiring the finished nape ink in a handheld mirror.'
        ]
      },
      tattoo_shoulder_strap_drop_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🖤 Shoulder Strap Slip & Artist Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist gently sliding her top strap off one shoulder for upper-arm placement.',
          'Panel 2 (Top-Right): She bites her lower lip softly holding intense, warm eye contact.',
          'Panel 3 (Bottom-Left): Close shoulder-to-cheek proximity while checking stencil alignment.',
          'Panel 4 (Bottom-Right): Playful smirk glancing over her shoulder in studio mirror.'
        ]
      },
      tattoo_hip_stencil_press_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Hip Stencil Press & Waist Steady (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist kneeling beside her chair pressing hip stencil smoothly against skin.',
          'Panel 2 (Top-Right): Her hand resting lightly on his shoulder looking down with a sultry half-smile.',
          'Panel 3 (Bottom-Left): Quiet laugh inches apart during stencil reveal.',
          'Panel 4 (Bottom-Right): Confident over-shoulder wink leaning toward the lens.'
        ]
      },
      tattoo_afterhours_shop_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌙 After-Hours Studio Lamp & Close Ink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Late-evening private session under one warm neon/tungsten lamp.',
          'Panel 2 (Top-Right): Artist leaning over her forearm, faces inches apart in quiet focus.',
          'Panel 3 (Bottom-Left): Her thumb tracing his wrist between passes with a coy smile.',
          'Panel 4 (Bottom-Right): Close two-shot portrait beside the glowing studio window.'
        ]
      },
      tattoo_thigh_rest_tease_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🛋️ Studio Sofa Thigh Ink & Eye Contact (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on leather studio sofa as artist leans in to detail upper-thigh/hip placement.',
          'Panel 2 (Top-Right): Leaning back on one palm gazing steadily down at him through lashes.',
          'Panel 3 (Bottom-Left): Playful raised-brow smirk as he checks symmetry.',
          'Panel 4 (Bottom-Right): Shared laugh leaning close together after wrapping.'
        ]
      },
      tattoo_collarbone_breath_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💋 Collarbone Linework & Parted-Lip Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist hovering inches above her collarbone executing delicate script.',
          'Panel 2 (Top-Right): She turns her face slightly toward him with parted lips and warm eyes.',
          'Panel 3 (Bottom-Left): Gentle blot-wipe with soothing balm while fingers brush her shoulder.',
          'Panel 4 (Bottom-Right): Seductive half-smile standing close at the mirror.'
        ]
      },
      tattoo_sketchbook_lean_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '📖 Sketchbook Consultation & Shoulder Lean (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning shoulder-to-shoulder over flash sketchbook choosing placement.',
          'Panel 2 (Top-Right): She glances sideways at him with a teasing smile and chin on hand.',
          'Panel 3 (Bottom-Left): Artist holding tracing paper against her collarbone inches away.',
          'Panel 4 (Bottom-Right): Playful wink over the sketchbook.'
        ]
      },
      tattoo_mirror_back_trace_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🪞 Mirror Spine Trace & Over-Shoulder Look (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing in front of full-length mirror as artist traces spine placement from behind.',
          'Panel 2 (Top-Right): Their eyes lock in the mirror with a magnetic, coy half-smile.',
          'Panel 3 (Bottom-Left): Artist\'s hand resting lightly at her waist adjusting posture.',
          'Panel 4 (Bottom-Right): Leaning back slightly against his arm with a playful glance.'
        ]
      },
      tattoo_hand_in_hand_squeeze_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💕 Partner Hand-Squeeze & Temple Kiss (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner sitting close holding her free hand tightly during needle work.',
          'Panel 2 (Top-Right): Leaning in to kiss her temple/cheek as she smiles coyly.',
          'Panel 3 (Bottom-Left): Whispering playfully to distract her with warm eye contact.',
          'Panel 4 (Bottom-Right): Proudly admiring the finished tattoo wrapped in his arm.'
        ]
      },
      tattoo_ink_wipe_smile_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '✨ Fresh Ink Wipe & Lingering Touch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist gently wiping excess ink clean from her shoulder/arm.',
          'Panel 2 (Top-Right): Her fingers resting lightly on his forearm with heavy-lidded eyes.',
          'Panel 3 (Bottom-Left): Close inspection inches apart catching warm lamp glow.',
          'Panel 4 (Bottom-Right): Cheeky wink and parted-lip smile together.'
        ]
      },
      tattoo_couple_chest_collar_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Couple Collarbone & Forearm Ink Date (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated face-to-face comparing fresh ink placements inches apart.',
          'Panel 2 (Top-Right): Partner tracing her new collarbone tattoo lightly with one finger.',
          'Panel 3 (Bottom-Left): Pulling him closer by his jacket collar with a bold smirk.',
          'Panel 4 (Bottom-Right): Tangled close embrace under warm tattoo parlor neon.'
        ]
      },
      tattoo_back_arm_wrap_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💞 Partner Back-Hug & Fresh Shoulder Ink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner wrapping arms around her waist from behind while inspecting fresh shoulder ink.',
          'Panel 2 (Top-Right): She tilts her head back onto his shoulder with a sultry smile.',
          'Panel 3 (Bottom-Left): Close neck-side glance as his fingers graze her collarbone.',
          'Panel 4 (Bottom-Right): Warm late-evening portrait leaving the studio together.'
        ]
      },
      tattoo_stencil_peel_work_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '📄 Thermal Stencil Align & Skin Stretch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tattoo artist pressing purple thermal stencil smoothly onto her bare collarbone/shoulder while she holds lingering eye contact.',
          'Panel 2 (Top-Right): Artist slowly peeling back the transfer paper inches from her neck as she bites her lower lip softly.',
          'Panel 3 (Bottom-Left): Gloved hand stretching skin taut beside her shoulder while lining up the first fine-line needle pass.',
          'Panel 4 (Bottom-Right): Both leaning into the studio mirror checking placement symmetry with a coy smile.'
        ]
      },
      tattoo_needle_depth_rib_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '⚡ Ribcage Needle Pass & Waist Grip (2×2)',
        panels: [
          'Panel 1 (Top-Left): Model reclined sideways on the tattoo bed while artist rests his steady hand firmly on her waist/ribcage.',
          'Panel 2 (Top-Right): Active single-needle linework along her upper rib as she grips his forearm with heavy-lidded eyes.',
          'Panel 3 (Bottom-Left): Artist wiping fresh ink cleanly with green soap foam while his thumb brushes her hip.',
          'Panel 4 (Bottom-Right): She looks up through lashes with a parted-lip half-smile as he wraps up the pass.'
        ]
      },
      tattoo_spine_chair_straddle_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🗡️ Backwards Chair Spine Ink Session (2×2)',
        panels: [
          'Panel 1 (Top-Left): Model straddling the tattoo chair backwards as artist gently sweeps all hair forward over one shoulder.',
          'Panel 2 (Top-Right): Artist tracing delicate spine alignment down her bare vertebrae with steady fingertips.',
          'Panel 3 (Bottom-Left): Focused needle shading along her upper back while she turns her cheek toward him coyly.',
          'Panel 4 (Bottom-Right): Smoothing gleaming balm along her spine as she glances back over her shoulder.'
        ]
      },
      tattoo_collarbone_script_work_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '✍️ Collarbone Script & Chin-Tilt Steady (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist gently tilting her chin aside to clear her collarbone for fine-line script work.',
          'Panel 2 (Top-Right): Hovering inches above her chest executing crisp single-needle lettering while she watches him through lashes.',
          'Panel 3 (Bottom-Left): Blotting excess ink cleanly with soft gauze while his fingers steady her shoulder.',
          'Panel 4 (Bottom-Right): Admiring the finished collarbone script together in the vanity mirror.'
        ]
      },
      tattoo_forearm_table_lean_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '💪 Armrest Fine-Line & Forearm Grip (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning forward across the padded armrest inches apart as artist grips her forearm firmly to stretch skin.',
          'Panel 2 (Top-Right): Delicate stipple shading pass along her inner wrist while she rests her chin on her free hand smiling coyly.',
          'Panel 3 (Bottom-Left): Artist gently wiping and inspecting fine-line detail close-up.',
          'Panel 4 (Bottom-Right): Playful wink holding up her inked forearm beside him.'
        ]
      },
      tattoo_hip_drape_ink_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🔥 Hip & Waistline Ink Alignment (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist kneeling beside the table gently adjusting garment drape at her hip for stencil placement.',
          'Panel 2 (Top-Right): Pressing the stencil flush along her waistline while she rests a hand lightly on his shoulder.',
          'Panel 3 (Bottom-Left): Stretching hip skin cleanly during fine-line shading as she looks down with a sultry half-smile.',
          'Panel 4 (Bottom-Right): Smoothing soothing balm over the fresh hip ink with warm eye contact.'
        ]
      },
      tattoo_nape_clip_work_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🎀 High-Clipped Hair & Nape Linework (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist gathering her hair high off her neck and securing it with a matte clip before stencil prep.',
          'Panel 2 (Top-Right): Leaning close behind her bare neck executing delicate nape linework.',
          'Panel 3 (Bottom-Left): Wiping fresh nape ink clean and brushing loose temple wisps behind her ear.',
          'Panel 4 (Bottom-Right): Holding a handheld mirror behind her as their eyes meet with a coy smile.'
        ]
      },
      tattoo_shoulder_blade_shade_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '✨ Scapula Shading & Shoulder Steady (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist resting his palm steadily on her bare upper back while mapping shoulder-blade shading.',
          'Panel 2 (Top-Right): Smooth whip-shading needle pass across her scapula as she turns 3/4 back toward him.',
          'Panel 3 (Bottom-Left): Soft green-soap wipe revealing crisp floral/fine-line shading.',
          'Panel 4 (Bottom-Right): Over-the-shoulder playful wink catching warm studio lamp light.'
        ]
      },
      tattoo_ankle_calf_bench_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🪑 Studio Bench Ankle & Calf Ink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on studio bench with her ankle resting across padded stand as artist steadies her calf.',
          'Panel 2 (Top-Right): Leaning forward with chin on hand watching him ink delicate ankle linework.',
          'Panel 3 (Bottom-Left): Artist smoothing balm along her ankle while glancing up with a smirk.',
          'Panel 4 (Bottom-Right): Shared laugh leaning back on one palm after wrapping.'
        ]
      },
      tattoo_six_active_ink_session: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🖋️ 6-Panel Active Ink Session (2×3)',
        panels: [
          'Panel 1 (Top-Left): Artist pressing thermal stencil onto collarbone/shoulder.',
          'Panel 2 (Top-Center): Sweeping hair aside and clipping strands off her neck.',
          'Panel 3 (Top-Right): Stretching skin taut beside her waist/rib during first needle pass.',
          'Panel 4 (Bottom-Left): Focused fine-line shading inches apart under studio lamp.',
          'Panel 5 (Bottom-Center): Wiping fresh ink clean and smoothing soothing balm.',
          'Panel 6 (Bottom-Right): Admiring finished tattoo together in the mirror with a coy wink.'
        ]
      },
      tattoo_six_study: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🎞️ 6-Panel Ink Study (2×3)',
        panels: [
          'Panel 1 (Top-Left): Wide studio posture establishing garment and placement.',
          'Panel 2 (Top-Center): 100mm macro on primary motif linework.',
          'Panel 3 (Top-Right): Raking sidelight skin curvature detail.',
          'Panel 4 (Bottom-Left): Hair swept aside exposing neck/shoulder/rib contour.',
          'Panel 5 (Bottom-Center): Three-quarter turn showing secondary angle.',
          'Panel 6 (Bottom-Right): Calm editorial closing portrait.'
        ]
      },
      tattoo_active_wrist_detail_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🖋️ Wrist Micro-Script & Steadying Grip (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist holding her wrist gently over padded rest aligning micro-script stencil.',
          'Panel 2 (Top-Right): Fine-line single-needle pass along inner wrist while she watches closely.',
          'Panel 3 (Bottom-Left): Blotting excess ink cleanly with soft gauze.',
          'Panel 4 (Bottom-Right): Smoothing balm over finished wrist script.'
        ]
      },
      tattoo_active_clavicle_shade_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '✨ Clavicle Botanical Shading & Lamp Focus (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist adjusting overhead ring lamp onto her bare collarbone.',
          'Panel 2 (Top-Right): Stretching skin gently below clavicle during delicate dotwork shading.',
          'Panel 3 (Bottom-Left): Wiping green soap foam off fresh botanical linework.',
          'Panel 4 (Bottom-Right): Inspecting fine detail together inches apart.'
        ]
      },
      tattoo_active_armband_wrap_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '⭕ Upper-Arm Band Wrap & Alignment (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist wrapping geometric armband stencil cleanly around her upper arm.',
          'Panel 2 (Top-Right): Checking band alignment from front and side while turning her arm.',
          'Panel 3 (Bottom-Left): Focused needle pass tracing crisp wrap-around linework.',
          'Panel 4 (Bottom-Right): Freshly wiped finished armband under studio light.'
        ]
      },
      tattoo_active_sternum_align_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '💎 Upper-Sternum Linework & Breath Cue (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist centering minimalist motif stencil cleanly above garment neckline.',
          'Panel 2 (Top-Right): Gloved hand steadying shoulder while executing crisp single-needle lines.',
          'Panel 3 (Bottom-Left): Gentle gauze blot reveal with subtle natural dermal redness.',
          'Panel 4 (Bottom-Right): Checking centered symmetry in handheld mirror.'
        ]
      },
      tattoo_active_behind_ear_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '👂 Behind-the-Ear Micro Ink & Hair Pin (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist tucking and clipping hair forward off her ear.',
          'Panel 2 (Top-Right): Pressing tiny botanical stencil cleanly behind her ear.',
          'Panel 3 (Bottom-Left): Delicate single-needle execution inches from her jawline.',
          'Panel 4 (Bottom-Right): Unclipping hair to frame finished micro-tattoo.'
        ]
      },
      tattoo_active_saniderm_wrap_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🩹 Green Soap Wash & Protective Wrap (2×2)',
        panels: [
          'Panel 1 (Top-Left): Artist rinsing finished tattoo gently with warm green soap mist.',
          'Panel 2 (Top-Right): Patting skin dry with sterile towel and smoothing soothing ointment.',
          'Panel 3 (Bottom-Left): Pressing transparent protective second-skin film smoothly over ink.',
          'Panel 4 (Bottom-Right): Calm post-session studio portrait together.'
        ]
      },
      tattoo_solo_wrist_coffee_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '☕ Studio Morning Wrist Ink & Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Holding ceramic cup casually to showcase fresh wrist linework.',
          'Panel 2 (Top-Right): Resting chin lightly on inked forearm with a soft half-smile.',
          'Panel 3 (Bottom-Left): Turned 3/4 sideways catching warm window light across collarbone.',
          'Panel 4 (Bottom-Right): Playful wink leaning toward the lens.'
        ]
      },
      tattoo_solo_hair_tuck_ear_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🌸 Ear-Tuck Neck Ink & Side Profile (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tucking front hair behind ear to expose subtle behind-ear/neck motif.',
          'Panel 2 (Top-Right): Tight 100mm macro on delicate ink beside jawline.',
          'Panel 3 (Bottom-Left): Chin dipped softly looking up through lashes.',
          'Panel 4 (Bottom-Right): Relaxed over-shoulder glance.'
        ]
      },
      tattoo_solo_mirror_crop_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🪞 Vanity Mirror Rib & Shoulder Check (2×2)',
        panels: [
          'Panel 1 (Top-Left): Raising one arm near mirror to admire fresh ribcage/shoulder ink.',
          'Panel 2 (Top-Right): Fingertips grazing lightly below finished linework.',
          'Panel 3 (Bottom-Left): Soft lip-bite checking side silhouette.',
          'Panel 4 (Bottom-Right): Confident parted-lip smile in mirror.'
        ]
      },
      tattoo_solo_window_sheer_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '☀️ Sunlit Window Silhouette & Ink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing by sunlit studio window with raking light over shoulder ink.',
          'Panel 2 (Top-Right): Sweeping hair across one side to bare collarbone motif.',
          'Panel 3 (Bottom-Left): Leaning lightly against window frame with dreamy eyes.',
          'Panel 4 (Bottom-Right): Warm candid closing portrait.'
        ]
      },
      tattoo_solo_lounging_arm_2x2: {
        cat: '💋 Solo Editorial, Detail & Seductive',
        label: '🛋️ Leather Sofa Inked Arm & Pout (2×2)',
        panels: [
          'Panel 1 (Top-Left): Reclined back on studio sofa resting inked forearm along cushion.',
          'Panel 2 (Top-Right): Close macro on single-needle shading and natural skin pores.',
          'Panel 3 (Bottom-Left): Resting chin on knuckles with coy downward glance.',
          'Panel 4 (Bottom-Right): Cheeky wink leaning toward camera.'
        ]
      },
      tattoo_six_pack_1: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🖋️ 6-Panel Stencil to Balm Progression (2×3)',
        panels: [
          'Panel 1: Consultation.',
          'Panel 2: Thermal stencil press.',
          'Panel 3: Skin stretch & needle start.',
          'Panel 4: Macro linework.',
          'Panel 5: Green soap wipe.',
          'Panel 6: Finished ink reveal.'
        ]
      },
      tattoo_six_pack_2: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🗡️ 6-Panel Back & Spine Study (2×3)',
        panels: [
          'Panel 1: Hair swept forward.',
          'Panel 2: Spine stencil align.',
          'Panel 3: Upper-back needle pass.',
          'Panel 4: Raking light detail.',
          'Panel 5: Soothing balm sheen.',
          'Panel 6: Over-shoulder portrait.'
        ]
      },
      tattoo_six_pack_3: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💋 6-Panel Collarbone & Shoulder Story (2×3)',
        panels: [
          'Panel 1: Off-shoulder prep.',
          'Panel 2: Collarbone stencil.',
          'Panel 3: Fine-line script pass.',
          'Panel 4: Gauze blot.',
          'Panel 5: Mirror check.',
          'Panel 6: Coy closing wink.'
        ]
      },
      tattoo_six_pack_4: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '⚡ 6-Panel Artist & Model Studio Day (2×3)',
        panels: [
          'Panel 1: Sketchbook review.',
          'Panel 2: Stencil peel.',
          'Panel 3: Waist-steady ink pass.',
          'Panel 4: Close lamp focus.',
          'Panel 5: Balm gloss trace.',
          'Panel 6: Shared mirror smile.'
        ]
      },
      tattoo_six_pack_5: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '✨ 6-Panel Micro-Ink & Jewelry Mix (2×3)',
        panels: [
          'Panel 1: Wrist macro.',
          'Panel 2: Forearm context.',
          'Panel 3: Ear-tuck neck detail.',
          'Panel 4: Collarbone jewelry.',
          'Panel 5: 3/4 cheek drape.',
          'Panel 6: Editorial portrait.'
        ]
      },
      tattoo_six_pack_6: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌙 6-Panel After-Hours Neon Ink (2×3)',
        panels: [
          'Panel 1: Neon doorway arrival.',
          'Panel 2: Reclined chair prep.',
          'Panel 3: Tungsten lamp needle pass.',
          'Panel 4: Fresh ink sheen.',
          'Panel 5: Mirror look-back.',
          'Panel 6: Late-night smile.'
        ]
      },
      tattoo_six_pack_7: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel Ribcage & Hip Study (2×3)',
        panels: [
          'Panel 1: Garment drape adjust.',
          'Panel 2: Rib stencil align.',
          'Panel 3: Arm-lift stretch.',
          'Panel 4: Stipple shading.',
          'Panel 5: Clean soap wipe.',
          'Panel 6: Sultry half-smile.'
        ]
      },
      tattoo_six_pack_8: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🖤 6-Panel Minimalist Fine-Line Set (2×3)',
        panels: [
          'Panel 1: Clean skin prep.',
          'Panel 2: Crisp stencil.',
          'Panel 3: Needle precision.',
          'Panel 4: Pore-level macro.',
          'Panel 5: Balm highlight.',
          'Panel 6: Poised portrait.'
        ]
      },
      tattoo_six_pack_9: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💕 6-Panel Couple Ink Date (2×3)',
        panels: [
          'Panel 1: Arriving together.',
          'Panel 2: Holding hands.',
          'Panel 3: Matching wrist stencils.',
          'Panel 4: Focused inking.',
          'Panel 5: Comparing fresh ink.',
          'Panel 6: Close embrace.'
        ]
      },
      tattoo_six_pack_10: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '📸 6-Panel Black & White Ink Sheet (2×3)',
        panels: [
          'Panel 1: Wide studio frame.',
          'Panel 2: Gloved hand macro.',
          'Panel 3: Intense eye focus.',
          'Panel 4: Soap foam wipe.',
          'Panel 5: Side profile hair.',
          'Panel 6: Classic closing frame.'
        ]
      },
      tattoo_six_pack_11: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌸 6-Panel Floral Botanical Ink Arc (2×3)',
        panels: [
          'Panel 1: Stem stencil align.',
          'Panel 2: Petal linework.',
          'Panel 3: Whip-shading detail.',
          'Panel 4: Balm gloss.',
          'Panel 5: Shoulder turn.',
          'Panel 6: Soft smile.'
        ]
      },
      tattoo_sternum_rib_2x2: {
        cat: '💋 Solo Ink & Studio',
        label: '🖋️ Ribcage & Sternum Fine-Line Ink Session (2×2)',
        panels: [
          'Panel 1 (Top-Left): Purple thermal stencil alignment along the ribs and collarbone in soft studio light.',
          'Panel 2 (Top-Right): Artist gloved hand steadying skin while tracing fine-line botanical detail.',
          'Panel 3 (Bottom-Left): Close-up wiping fresh ink sheen with damp cotton pad and calm eye contact.',
          'Panel 4 (Bottom-Right): Finished crisp ink reveal with relaxed arm-lift pose and soft studio smile.'
        ]
      },
      tattoo_nape_spine_2x2: {
        cat: '💋 Solo Ink & Studio',
        label: '🦋 Nape & Spine Micro-Tattoo Reveal (2×2)',
        panels: [
          'Panel 1 (Top-Left): Hair swept up in a messy claw clip exposing bare nape and upper spine for placement.',
          'Panel 2 (Top-Right): Over-the-shoulder close-up of delicate needle linework along the cervical spine.',
          'Panel 3 (Bottom-Left): Hand-held vanity mirror check turning head toward shoulder with pleased expression.',
          'Panel 4 (Bottom-Right): Editorial back-turned portrait with loose tendrils framing the finished spine tattoo.'
        ]
      }
    },
    makeup_spa: {
      prep_vanity_arc: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '💄 Vanity Prep: Clips → Serum → Liner → Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Hair restraint prep — model seated calmly with sectioning clips framing cheekbones.',
          'Panel 2 (Top-Right): 100mm close-up of luminous serum glaze and natural skin micro-pores.',
          'Panel 3 (Bottom-Left): Precision makeup application — clean winged liner / lip tint detail.',
          'Panel 4 (Bottom-Right): Quiet candid vanity reveal beneath warm studio light.'
        ]
      },
      prep_soft_glam: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '✨ Soft Glam Quartet (2×2)',
        panels: [
          'Panel 1 (Top-Left): Pre-glam clean skin and brushed brows in crisp vanity light.',
          'Panel 2 (Top-Right): Sweeping fine luminous powder across cheekbones with a soft fan brush.',
          'Panel 3 (Bottom-Left): Close-up on satin lip tint and subtle inner-corner highlight.',
          'Panel 4 (Bottom-Right): Poised medium chest-up portrait showcasing finished soft glam.'
        ]
      },
      prep_steam_guasha: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '🧖‍♀️ Steam Towel & Gua Sha Wellness (2×2)',
        panels: [
          'Panel 1 (Top-Left): Reclined tranquilly beneath warm backlit eucalyptus spa steam mist.',
          'Panel 2 (Top-Right): Chilled rose-quartz gua sha stone gliding calmly upward along oiled jawline.',
          'Panel 3 (Bottom-Left): Soft warm linen compress cradled gently around cheeks and temples.',
          'Panel 4 (Bottom-Right): Serene post-facial dewy glow in soft spa daylight.'
        ]
      },
      prep_post_shower: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '💧 Post-Shower Dewy Skin & Hair Mask (2×2)',
        panels: [
          'Panel 1 (Top-Left): Fresh out-of-shower damp hair wisps and hydrated bare-skin collarbone glow.',
          'Panel 2 (Top-Right): Applying nourishing botanical hair oil / mask smoothly through mid-lengths.',
          'Panel 3 (Bottom-Left): Peeling back a cooling hydrogel eye/cheek patch in candid bathroom light.',
          'Panel 4 (Bottom-Right): Relaxed towel/robe portrait with luminous hydrated skin.'
        ]
      },
      prep_mua_flirt_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 MUA & Model Flirty Vanity Session (2×2)',
        panels: [
          'Panel 1 (Top-Left): Makeup artist gently tilting her chin upward to apply satin lip tint while she holds intense, flirty eye contact.',
          'Panel 2 (Top-Right): Playful smirk in the vanity mirror as the MUA stands close behind her chair pinning front hair strands back.',
          'Panel 3 (Bottom-Left): Leaning in close during cheekbone highlight sweep, her fingers lightly grazing his wrist.',
          'Panel 4 (Bottom-Right): Coy over-the-shoulder wink toward the lens as the MUA smooths hair over her collarbone.'
        ]
      },
      prep_mua_lip_touch_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💄 MUA Lip Touch & Chin-Lift Tease (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA\'s thumb resting lightly beneath her lower lip while she gazes steadily up through lashes.',
          'Panel 2 (Top-Right): Leaning close at the vanity counter whispering shade choices with a parted-lip half-smile.',
          'Panel 3 (Bottom-Left): MUA leaning over her shoulder to check mirror symmetry as their eyes meet in the glass.',
          'Panel 4 (Bottom-Right): Playful wink and glossy lip pout as the MUA steps back smiling.'
        ]
      },
      prep_spa_massage_flirt_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🧖‍♀️ Warm Oil Shoulder Trace & Spa Flirt (2×2)',
        panels: [
          'Panel 1 (Top-Left): Therapist/partner smoothing warm aromatic oil across her bare shoulders as she glances back coyly.',
          'Panel 2 (Top-Right): Relaxed back-arch on the spa table with dreamy half-lidded eyes and dewy collarbone glow.',
          'Panel 3 (Bottom-Left): Gentle gua sha / temple massage while she holds lingering, warm eye contact.',
          'Panel 4 (Bottom-Right): Draped in plush spa robe glancing over her shoulder with a soft seductive smile.'
        ]
      },
      prep_backstage_mirror_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🪞 Backstage Vanity Mirror Chemistry (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA standing behind her vanity chair adjusting her collar/robe while they lock eyes in the mirror.',
          'Panel 2 (Top-Right): She playfully tugs his sleeve/wrist closer while checking her winged liner.',
          'Panel 3 (Bottom-Left): Close forehead-near-cheek moment applying final shimmer along her collarbone.',
          'Panel 4 (Bottom-Right): Shared laugh and cheeky wink reflected in warm vanity bulbs.'
        ]
      },
      prep_lipgloss_tease_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '💋 Glossy Lip-Wand & Mirror Wink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Parted lips gliding a glossy lip wand across her lower lip while gazing into the lens.',
          'Panel 2 (Top-Right): Pressing fingertips lightly near her jawline with a soft lip-bite and dreamy eyes.',
          'Panel 3 (Bottom-Left): Leaning close to the vanity mirror with a flirty raised-brow smirk.',
          'Panel 4 (Bottom-Right): Cheeky wink holding the gloss wand with warm parted-lip smile.'
        ]
      },
      prep_silk_robe_morning_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '🥂 Off-Shoulder Silk Robe Morning Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Silk robe slipping softly off one shoulder exposing dewy collarbones and a sultry half-smile.',
          'Panel 2 (Top-Right): Raising one arm behind her head lifting damp morning hair with a relaxed torso arch.',
          'Panel 3 (Bottom-Left): Chin resting lightly on knuckles at the vanity with heavy-lidded bedroom eyes.',
          'Panel 4 (Bottom-Right): Coy over-the-shoulder glance toward the lens in warm morning light.'
        ]
      },
      prep_post_shower_robe_flirt_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '💧 Post-Shower Towel & Dewy Tease (2×2)',
        panels: [
          'Panel 1 (Top-Left): Fresh out of the shower with damp hair wisps clinging to her neck and a parted-lip smile.',
          'Panel 2 (Top-Right): Smoothing botanical oil along her bare collarbone with chin tilted down.',
          'Panel 3 (Bottom-Left): Leaning slightly forward toward the steamy mirror with an alluring gaze.',
          'Panel 4 (Bottom-Right): Playful wink clutching the plush robe lapel in warm ambient light.'
        ]
      },
      prep_eyelash_wink_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '😉 Compact Mirror Peek & Lash Wink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Peeking playfully over a handheld compact mirror with a raised-brow smirk.',
          'Panel 2 (Top-Right): Applying subtle inner-corner shimmer with parted lips and intense gaze.',
          'Panel 3 (Bottom-Left): Tucking hair behind her ear exposing glowing cheek and collarbone.',
          'Panel 4 (Bottom-Right): Leaning closer for a cheeky wink and warm glossy smile.'
        ]
      },
      prep_bubble_steam_tease_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '🌫️ Steamy Mirror Wipe & Collarbone Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Wiping a clear circle on a steamy bathroom mirror revealing a sultry half-smile.',
          'Panel 2 (Top-Right): Resting fingertips lightly on her lips with dewy moisture across her shoulders.',
          'Panel 3 (Bottom-Left): Turned 3/4 sideways glancing back through lashes in warm backlit mist.',
          'Panel 4 (Bottom-Right): Soft parted-lip pout leaning toward the lens.'
        ]
      },
      prep_six_mua_chemistry: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel MUA & Model Vanity Flirt (2×3)',
        panels: [
          'Panel 1 (Top-Left): Seated at vanity as MUA leans in close to pin front hair back.',
          'Panel 2 (Top-Center): MUA gently lifting her chin with lingering eye contact.',
          'Panel 3 (Top-Right): Soft lip-bite as MUA sweeps luminous highlight across collarbone.',
          'Panel 4 (Bottom-Left): Whispering playfully inches apart reflected in vanity mirror.',
          'Panel 5 (Bottom-Center): Her fingers grazing his wrist during final gloss touch.',
          'Panel 6 (Bottom-Right): Coy over-the-shoulder wink as they smile in the mirror.'
        ]
      },
      prep_six_seductive_vanity: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💋 6-Panel Silk Robe & Vanity Seduction (2×3)',
        panels: [
          'Panel 1 (Top-Left): Off-shoulder silk robe reveal with sultry morning half-smile.',
          'Panel 2 (Top-Center): Dewy serum glaze catching warm vanity bulb glow.',
          'Panel 3 (Top-Right): Glossy lip-wand trace with parted lips.',
          'Panel 4 (Bottom-Left): Arm raised behind head lifting tousled hair.',
          'Panel 5 (Bottom-Center): Fingertips resting on collarbone with dreamy gaze.',
          'Panel 6 (Bottom-Right): Playful wink leaning toward the camera.'
        ]
      },
      prep_perfume_neck_tease_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '🌸 Perfume Mist & Neckline Pulse Point (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tilting head aside misting perfume onto bare neck and collarbone with heavy-lidded eyes.',
          'Panel 2 (Top-Right): Fingertips dabbing fragrance behind her ear with a coy parted-lip smile.',
          'Panel 3 (Bottom-Left): Glancing into the vanity mirror with a soft lip-bite.',
          'Panel 4 (Bottom-Right): Leaning close toward the lens with a playful wink.'
        ]
      },
      prep_bath_candle_glow_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '🕯️ Candlelit Bath-Edge & Dewy Shoulders (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated at candlelit bath edge wrapped in a plush towel with dewy shoulders.',
          'Panel 2 (Top-Right): Gathering damp hair into a loose clip while gazing through lashes.',
          'Panel 3 (Bottom-Left): Resting chin on knuckles with warm amber reflection on skin.',
          'Panel 4 (Bottom-Right): Soft seductive half-smile in warm candlelight.'
        ]
      },
      prep_mua_brush_sweep_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🖌️ MUA Collarbone Shimmer & Eye Contact (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA sweeping soft fan brush shimmer across her bare collarbone while she holds lingering eye contact.',
          'Panel 2 (Top-Right): Leaning close to blend cheek highlight as she smirks coyly.',
          'Panel 3 (Bottom-Left): Her hand resting lightly on his forearm at the vanity.',
          'Panel 4 (Bottom-Right): Shared mirror smile and playful wink.'
        ]
      },
      prep_hair_clip_release_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🎀 MUA Hair-Clip Release & Shoulder Cascade (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA standing behind her chair popping open sectioning clips so glossy waves cascade over her shoulders.',
          'Panel 2 (Top-Right): She tilts her head back looking up at him with a sultry half-smile.',
          'Panel 3 (Bottom-Left): MUA smoothing front strands behind her ear while their eyes meet in the mirror.',
          'Panel 4 (Bottom-Right): Coy parted-lip pout leaning toward the vanity mirror.'
        ]
      },
      prep_mua_eyeliner_inch_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '👁️ Inches-Apart Winged Liner & Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA leaning in inches from her face steadying her cheekbone for winged liner.',
          'Panel 2 (Top-Right): Her fingers resting lightly on his chest/wrist while gazing steadily into his eyes.',
          'Panel 3 (Bottom-Left): Subtle parted-lip smirk as he checks liner symmetry.',
          'Panel 4 (Bottom-Right): Playful wink with crisp finished wing.'
        ]
      },
      prep_spa_steam_embrace_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌫️ Couple Spa Steam & Shoulder Kiss (2×2)',
        panels: [
          'Panel 1 (Top-Left): Wrapped in plush spa robes inside warm backlit eucalyptus steam.',
          'Panel 2 (Top-Right): Partner leaning behind her smoothing warm oil across her neck and shoulders.',
          'Panel 3 (Bottom-Left): She turns her face back toward his cheek with heavy-lidded eyes.',
          'Panel 4 (Bottom-Right): Close forehead-to-temple pause in soft spa mist.'
        ]
      },
      prep_vanity_collar_adjust_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🥂 Vanity Robe Adjust & Mirror Eye Lock (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner/MUA adjusting the silk robe collar over her shoulders from behind.',
          'Panel 2 (Top-Right): Locking eyes in the glowing vanity mirror with a teasing half-smile.',
          'Panel 3 (Bottom-Left): Leaning back slightly against his chest while checking lip gloss.',
          'Panel 4 (Bottom-Right): Coy over-shoulder wink toward the lens.'
        ]
      },
      prep_couple_sheetmask_laugh_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💆‍♀️ MUA Dewy Serum & Lip Gloss Polish (2×2)',
        panels: [
          'Panel 1 (Top-Left): Male MUA smoothing luminous hydrating serum along her cheekbones and jawline with gentle fingertips.',
          'Panel 2 (Top-Right): MUA tilting her chin lightly upward while gliding glossy lip balm across her parted lower lip.',
          'Panel 3 (Bottom-Left): Brushing loose hair strands off her bare collarbone before sweeping fine highlight powder.',
          'Panel 4 (Bottom-Right): Her fingers resting lightly on his wrist as their eyes meet in the glowing vanity mirror.'
        ]
      },
      prep_guasha_jawline_flirt_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💎 Chilled Gua Sha Jawline Trace & Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Therapist/partner gliding rose-quartz gua sha slowly along her oiled jawline.',
          'Panel 2 (Top-Right): Reclined head tilted back looking up through lashes with parted lips.',
          'Panel 3 (Bottom-Left): Fingers brushing damp hair back off her forehead.',
          'Panel 4 (Bottom-Right): Serene, alluring post-facial smile.'
        ]
      },
      prep_mua_gloss_wand_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💋 Shared Gloss Wand & Mirror Tease (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA leaning close to dab clear gloss onto the center of her lower lip.',
          'Panel 2 (Top-Right): She holds intense eye contact with a soft lip-bite.',
          'Panel 3 (Bottom-Left): Leaning into the vanity mirror together checking the finish.',
          'Panel 4 (Bottom-Right): Playful raised-brow smirk and wink.'
        ]
      },
      prep_shower_steam_doorway_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🚿 Steamy Bathroom Doorway & Towel Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Stepping into the steamy bathroom doorway wrapped in a robe as he waits by the mirror.',
          'Panel 2 (Top-Right): Partner wiping condensation off the mirror to catch her reflection.',
          'Panel 3 (Bottom-Left): His hand sliding around her waist in warm amber light.',
          'Panel 4 (Bottom-Right): Close parted-lip smile inches apart.'
        ]
      },
      prep_perfume_wrist_pulse_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌹 Perfume Pulse-Point & Neck Whisper (2×2)',
        panels: [
          'Panel 1 (Top-Left): Holding her wrist up to test warm fragrance before dressing.',
          'Panel 2 (Top-Right): Partner leaning close to her neck/collarbone to catch the scent.',
          'Panel 3 (Bottom-Left): She tilts her head aside with a dreamy half-lidded smile.',
          'Panel 4 (Bottom-Right): Fingers tangled in his collar in soft vanity light.'
        ]
      },
      prep_backstage_zip_dress_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '👗 Backstage Zip-Up & Shoulder Kiss (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner/stylist standing behind her slowly zipping up her evening dress.',
          'Panel 2 (Top-Right): Turning her head back over her bare shoulder with a coy smile.',
          'Panel 3 (Bottom-Left): Gentle finger trace along her collarbone while fastening a necklace.',
          'Panel 4 (Bottom-Right): Lingering mirror embrace before stepping out.'
        ]
      },
      prep_bubble_bath_glass_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🛁 Candlelit Bath-Edge & Wine Clink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated at the candlelit bath edge as partner kneels beside with two glasses.',
          'Panel 2 (Top-Right): Soft chin-lift and heavy-lidded eye contact in warm candlelight.',
          'Panel 3 (Bottom-Left): Playful splash-laugh brushing damp hair off her cheek.',
          'Panel 4 (Bottom-Right): Quiet intimate silhouette in golden candle glow.'
        ]
      },
      prep_mua_neck_blend_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '✨ Collarbone Blend & Lingering Touch (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA leaning close blending luminous balm across her collarbone and shoulders.',
          'Panel 2 (Top-Right): Her hand resting lightly on his forearm with a sultry half-smile.',
          'Panel 3 (Bottom-Left): Close mirror reflection inches apart.',
          'Panel 4 (Bottom-Right): Confident wink and parted-lip smile.'
        ]
      },
      prep_hotel_getready_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🏨 Hotel Suite Get-Ready & Mirror Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Getting ready together in a dimly lit hotel vanity, him leaning against the doorframe watching.',
          'Panel 2 (Top-Right): Tugging him closer by his shirtfront while applying final lip tint.',
          'Panel 3 (Bottom-Left): His hands resting on her hips as she glances back coyly in the mirror.',
          'Panel 4 (Bottom-Right): Playful wink before heading out for date night.'
        ]
      },
      prep_scalp_oil_massage_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💆‍♀️ Warm Scalp Oil Massage & Back-Lean (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner massaging warm botanical oil into her scalp while she leans back against him.',
          'Panel 2 (Top-Right): Eyes half-closed in blissful relaxation with a soft parted-lip smile.',
          'Panel 3 (Bottom-Left): Looking up upside-down into his eyes with a playful smirk.',
          'Panel 4 (Bottom-Right): Cozy robe embrace in soft warm lamp light.'
        ]
      },
      prep_mua_lipstick_brush_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '💄 Precision Lip Brush & Chin Steady (2×2)',
        panels: [
          'Panel 1 (Top-Left): Male MUA resting his pinky gently along her chin while tracing her cupid\'s bow with a fine lip brush.',
          'Panel 2 (Top-Right): Leaning inches away gliding satin lipstick across her parted lower lip with intense eye contact.',
          'Panel 3 (Bottom-Left): Dabbing clear high-shine lip gloss onto the center of her lips as she gazes up through lashes.',
          'Panel 4 (Bottom-Right): Checking finished glossy lips together in the vanity mirror with a coy smirk.'
        ]
      },
      prep_mua_eyeshadow_blend_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '👁️ Smoky Lid Blend & Lash Curl Work (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA steadying her temple lightly while blending warm shimmer across her eyelid with a soft brush.',
          'Panel 2 (Top-Right): Leaning close to curl her lashes as her fingertips rest lightly on his wrist.',
          'Panel 3 (Bottom-Left): Sweeping loose powder cleanly beneath her cheekbone with a fan brush.',
          'Panel 4 (Bottom-Right): Playful wink with crisp winged liner and parted-lip smile.'
        ]
      },
      prep_mua_contour_sculpt_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '✨ Jawline Contour & Collarbone Polish (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA sculpting warm contour along her cheekbone while tilting her face toward the vanity light.',
          'Panel 2 (Top-Right): Blending luminous bronzer along her jawline and neck with slow, steady strokes.',
          'Panel 3 (Bottom-Left): Sweeping golden shimmer polish across her bare collarbone and shoulders with a soft kabuki brush.',
          'Panel 4 (Bottom-Right): Standing close behind her checking the luminous glow in the mirror.'
        ]
      },
      prep_mua_brow_lash_work_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🖌️ Brow Feathering & Hair Wisps Tuck (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA brushing her brows upward with a spoolie inches from her face.',
          'Panel 2 (Top-Right): Placing delicate inner-corner eye highlight while she holds a sultry half-smile.',
          'Panel 3 (Bottom-Left): Tucking front hair wisps behind her ear to frame finished eye makeup.',
          'Panel 4 (Bottom-Right): Coy over-the-shoulder glance toward the vanity bulbs.'
        ]
      },
      prep_mua_foundation_sponge_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '💧 Dewy Serum Prep & Sponge Blend (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA misting hydrating rosewater essence across her face in backlit vanity glow.',
          'Panel 2 (Top-Right): Pressing a damp blending sponge gently along her cheek and jawline.',
          'Panel 3 (Bottom-Left): Buffing luminous serum down her neck and collarbones with fingertips.',
          'Panel 4 (Bottom-Right): Soft parted-lip pout while he checks skin finish.'
        ]
      },
      prep_spa_neck_shoulder_oil_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🧖‍♀️ Warm Oil Neck & Shoulder Release (2×2)',
        panels: [
          'Panel 1 (Top-Left): Therapist/partner warming aromatic oil between his palms before smoothing it over her bare shoulders.',
          'Panel 2 (Top-Right): Slow upward neck and jawline massage while she tilts her head back with heavy-lidded eyes.',
          'Panel 3 (Bottom-Left): Pressing a warm eucalyptus steam towel gently around her collarbone and shoulders.',
          'Panel 4 (Bottom-Right): Serene dewy post-treatment glance over her shoulder.'
        ]
      },
      prep_spa_facial_steam_work_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🌫️ Backlit Spa Steam & Gua Sha Sculpt (2×2)',
        panels: [
          'Panel 1 (Top-Left): Practitioner adjusting warm spa steam mist over her reclined face and neck.',
          'Panel 2 (Top-Right): Gliding a chilled rose-quartz gua sha stone smoothly upward along her oiled jawline.',
          'Panel 3 (Bottom-Left): Gently wiping excess botanical serum with soft warm linen.',
          'Panel 4 (Bottom-Right): Luminous hydrated smile looking up at him through lashes.'
        ]
      },
      prep_mua_hair_pin_glam_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🎀 MUA Pin-Curl Set & Lip Gloss Finish (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA pinning glossy front waves around her cheekbones with aluminum clips.',
          'Panel 2 (Top-Right): Gliding satin lip gloss onto her parted lips while clips stay set.',
          'Panel 3 (Bottom-Left): Unclipping waves so soft curls cascade across her bare shoulders.',
          'Panel 4 (Bottom-Right): Shared mirror smile and cheeky wink.'
        ]
      },
      prep_mua_body_shimmer_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🥂 Evening Décolletage Shimmer & Necklace (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA smoothing golden body oil across her bare shoulders and collarbones.',
          'Panel 2 (Top-Right): Buffing luminous highlight powder across her décolletage with a soft brush.',
          'Panel 3 (Bottom-Left): Standing behind her fastening a delicate necklace at her nape.',
          'Panel 4 (Bottom-Right): Turning 3/4 back with a sultry parted-lip half-smile.'
        ]
      },
      prep_six_active_mua_craft: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💄 6-Panel Active MUA & Polish (2×3)',
        panels: [
          'Panel 1 (Top-Left): MUA clipping hair back from her cheekbones at vanity.',
          'Panel 2 (Top-Center): Pressing dewy serum & sponge blend along jawline.',
          'Panel 3 (Top-Right): Leaning inches away drawing crisp winged eyeliner.',
          'Panel 4 (Bottom-Left): Precision lip brush & satin gloss across parted lips.',
          'Panel 5 (Bottom-Center): Sweeping collarbone shimmer polish across shoulders.',
          'Panel 6 (Bottom-Right): Unclipping hair & sharing a coy mirror wink.'
        ]
      },
      prep_six_story: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🎞️ 6-Panel Skincare & Glam Story (2×3)',
        panels: [
          'Panel 1 (Top-Left): Pinning upper hair cleanly back at the vanity.',
          'Panel 2 (Top-Center): Fine hydrating mist halo catching warm light.',
          'Panel 3 (Top-Right): Macro dropper serum application on dewy cheek.',
          'Panel 4 (Bottom-Left): Delicate winged liner & lash curl detail.',
          'Panel 5 (Bottom-Center): Checking lip finish in soft ambient glow.',
          'Panel 6 (Bottom-Right): Finished luminous portrait.'
        ]
      },
      prep_active_concealer_under_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🖌️ Under-Eye Brightening & Brush Blend (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA dabbing creamy concealer beneath her eyes while she looks upward.',
          'Panel 2 (Top-Right): Blending smoothly with tapered brush inches from her lashes.',
          'Panel 3 (Bottom-Left): Setting softly with translucent powder puff.',
          'Panel 4 (Bottom-Right): Fresh bright-eyed vanity check.'
        ]
      },
      prep_active_blush_drape_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🌸 Cream Blush Tap & Cheekbone Sculpt (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA tapping warm rose cream blush across her cheekbones with fingertips.',
          'Panel 2 (Top-Right): Blending upward toward her temples with a stippling brush.',
          'Panel 3 (Bottom-Left): Checking symmetry in warm vanity light.',
          'Panel 4 (Bottom-Right): Radiant flushed cheek smile.'
        ]
      },
      prep_active_liner_wing_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🖋️ Liquid Liner Wing & Steady Hand (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA gently steadying her outer brow to draw a razor-sharp liquid wing.',
          'Panel 2 (Top-Right): Tracing inner lash line cleanly inches apart.',
          'Panel 3 (Bottom-Left): Checking both wings level at eye height.',
          'Panel 4 (Bottom-Right): Confident lash-peek smirk.'
        ]
      },
      prep_active_lip_liner_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '💋 Lip Pencil Contour & Satin Fill (2×2)',
        panels: [
          "Panel 1 (Top-Left): MUA sharpening and lining her cupid's bow with warm berry lip pencil.",
          'Panel 2 (Top-Right): Filling in satin matte color smoothly across parted lips.',
          'Panel 3 (Bottom-Left): Blotting with tissue and adding center-lip gloss.',
          'Panel 4 (Bottom-Right): Glossy parted-lip pout in mirror.'
        ]
      },
      prep_active_setting_mist_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '💦 Fine Setting Mist & Fan Dry (2×2)',
        panels: [
          'Panel 1 (Top-Left): MUA spritzing ultra-fine hydrating setting mist in backlit halo.',
          'Panel 2 (Top-Right): Gently fanning her face cool while she keeps eyes closed.',
          'Panel 3 (Bottom-Left): Pressing stray wisps off her dewy cheek.',
          'Panel 4 (Bottom-Right): Luminous glass-skin closing reveal.'
        ]
      },
      prep_active_spa_mask_brush_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🧖\u200d♀️ Botanical Clay Mask Brush Application (2×2)',
        panels: [
          'Panel 1 (Top-Left): Aesthetician sweeping cool botanical mask across cheeks with flat fan brush.',
          'Panel 2 (Top-Right): Smoothing even layer across forehead and jawline.',
          'Panel 3 (Bottom-Left): Placing soothing eye compresses calmly.',
          'Panel 4 (Bottom-Right): Warm steam towel wipe revealing dewy glow.'
        ]
      },
      prep_solo_brow_spoolie_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '✨ Brow Brushing & Clean Skin Prep (2×2)',
        panels: [
          'Panel 1 (Top-Left): Brushing brows upward with clean spoolie at sunlit vanity.',
          'Panel 2 (Top-Right): Applying hydrating lip balm with soft smile.',
          'Panel 3 (Bottom-Left): Hair clipped neatly back showing glowing cheekbones.',
          'Panel 4 (Bottom-Right): Relaxed natural portrait.'
        ]
      },
      prep_solo_jade_roller_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '💚 Chilled Jade Roller & Serum Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Rolling chilled jade roller smoothly up jawline.',
          'Panel 2 (Top-Right): Dropping botanical serum onto dewy cheek.',
          'Panel 3 (Bottom-Left): Resting chin on hand in plush robe.',
          'Panel 4 (Bottom-Right): Serene hydrated glow.'
        ]
      },
      prep_solo_hair_oil_tips_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '💧 Botanical Hair Oil & Collarbone Tuck (2×2)',
        panels: [
          'Panel 1 (Top-Left): Smoothing nourishing oil through damp mid-lengths.',
          'Panel 2 (Top-Right): Tucking glossy strand behind ear.',
          'Panel 3 (Bottom-Left): Turned 3/4 sideways in silk robe.',
          'Panel 4 (Bottom-Right): Warm playful wink.'
        ]
      },
      prep_solo_powder_puff_2x2: {
        cat: '💋 Solo Vanity, Spa & Seductive',
        label: '🪞 Velvet Powder Puff & Lash Curl (2×2)',
        panels: [
          'Panel 1 (Top-Left): Pressing velvet puff gently along nose and cheek.',
          'Panel 2 (Top-Right): Curling lashes in vanity mirror.',
          'Panel 3 (Bottom-Left): Soft lip-bite checking final glam.',
          'Panel 4 (Bottom-Right): Poised medium portrait.'
        ]
      },
      prep_six_pack_1: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💄 6-Panel Bridal & Red-Carpet Prep (2×3)',
        panels: [
          'Panel 1: Hair clips set.',
          'Panel 2: Serum glaze.',
          'Panel 3: Winged liner.',
          'Panel 4: Contour sculpt.',
          'Panel 5: Lip brush finish.',
          'Panel 6: Final mirror reveal.'
        ]
      },
      prep_six_pack_2: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🧖\u200d♀️ 6-Panel Holistic Facial Ritual (2×3)',
        panels: [
          'Panel 1: Steam mist.',
          'Panel 2: Oil massage.',
          'Panel 3: Gua sha sculpt.',
          'Panel 4: Mask brush.',
          'Panel 5: Warm towel compress.',
          'Panel 6: Dewy post-spa glow.'
        ]
      },
      prep_six_pack_3: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💋 6-Panel Glossy Lip & Liner Story (2×3)',
        panels: [
          'Panel 1: Balm prep.',
          'Panel 2: Lip pencil.',
          'Panel 3: Satin fill.',
          'Panel 4: Gloss wand.',
          'Panel 5: Collarbone shimmer.',
          'Panel 6: Coy wink.'
        ]
      },
      prep_six_pack_4: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🥂 6-Panel Silk Robe Morning Prep (2×3)',
        panels: [
          'Panel 1: Robe off-shoulder.',
          'Panel 2: Rosewater mist.',
          'Panel 3: Cheekbone tap.',
          'Panel 4: Brow brush.',
          'Panel 5: Hair unclip.',
          'Panel 6: Soft smile.'
        ]
      },
      prep_six_pack_5: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '✨ 6-Panel Glass Skin & Highlighter (2×3)',
        panels: [
          'Panel 1: Clean skin.',
          'Panel 2: Dropper serum.',
          'Panel 3: Sponge blend.',
          'Panel 4: Liquid highlight.',
          'Panel 5: Setting mist.',
          'Panel 6: Luminous portrait.'
        ]
      },
      prep_six_pack_6: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '👁️ 6-Panel Smoky Eye Mastery (2×3)',
        panels: [
          'Panel 1: Lid primer.',
          'Panel 2: Warm crease blend.',
          'Panel 3: Shimmer tap.',
          'Panel 4: Liquid wing.',
          'Panel 5: Lash curl.',
          'Panel 6: Sultry gaze.'
        ]
      },
      prep_six_pack_7: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌸 6-Panel Soft Everyday Glam (2×3)',
        panels: [
          'Panel 1: Hair tie back.',
          'Panel 2: Moisturizer.',
          'Panel 3: Cream blush.',
          'Panel 4: Clear brow gel.',
          'Panel 5: Tinted lip.',
          'Panel 6: Candid smile.'
        ]
      },
      prep_six_pack_8: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel Backstage MUA Chemistry (2×3)',
        panels: [
          'Panel 1: Vanity arrival.',
          'Panel 2: Chin-tilt gloss.',
          'Panel 3: Liner inches away.',
          'Panel 4: Shoulder shimmer.',
          'Panel 5: Mirror eye-lock.',
          'Panel 6: Shared wink.'
        ]
      },
      prep_six_pack_9: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💧 6-Panel Post-Shower Spa Night (2×3)',
        panels: [
          'Panel 1: Towel turban.',
          'Panel 2: Eye patches.',
          'Panel 3: Hair oil.',
          'Panel 4: Lip mask.',
          'Panel 5: Robe wrap.',
          'Panel 6: Relaxed glow.'
        ]
      },
      prep_six_pack_10: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌹 6-Panel Date-Night Ready (2×3)',
        panels: [
          'Panel 1: Perfume mist.',
          'Panel 2: Necklace clasp.',
          'Panel 3: Lip tint.',
          'Panel 4: Hair wave.',
          'Panel 5: Mirror check.',
          'Panel 6: Ready-to-go smile.'
        ]
      },
      prep_six_pack_11: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '📸 6-Panel Editorial Vanity Contact (2×3)',
        panels: [
          'Panel 1: Wide vanity.',
          'Panel 2: Macro serum.',
          'Panel 3: Brush sweep.',
          'Panel 4: Lash close-up.',
          'Panel 5: 3/4 profile.',
          'Panel 6: Closing portrait.'
        ]
      },
      prep_steam_facial_2x2: {
        cat: '💆‍♀️ Facial & Spa Ritual',
        label: '🌫️ Warm Steam Facial & Gua Sha Ritual (2×2)',
        panels: [
          'Panel 1 (Top-Left): Reclined in plush spa wrap as fine warm facial mist drifts across dewy skin.',
          'Panel 2 (Top-Right): Practitioner fingertips applying botanical oil with gentle jawline massage.',
          'Panel 3 (Bottom-Left): Jade gua sha glide along cheekbones and neck with serene closed eyes.',
          'Panel 4 (Bottom-Right): Fresh post-facial glass-skin glow wrapped in a warm towel turban.'
        ]
      },
      prep_red_lip_editorial_2x2: {
        cat: '💄 Vanity & Glam',
        label: '💋 Satin Robe & Classic Red Lip Prep (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated at Hollywood bulb vanity mirror blending luminous foundation with soft brush.',
          'Panel 2 (Top-Right): Artist steadying chin lightly while sweeping crisp winged eyeliner.',
          'Panel 3 (Bottom-Left): Close-up classic crimson lipstick application with parted lips and mirror reflection.',
          'Panel 4 (Bottom-Right): Finished glam look tilting chin toward camera with effortless confidence.'
        ]
      }
    },
    romance: {
      romance_pillion_sunset: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🏍️ Pillion Sunset Ride & Helmet-Off (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated behind her partner on the motorcycle, hands resting naturally on his leather jacket shoulders at golden hour.',
          'Panel 2 (Top-Right): Helmet-off roadside pause as sunset breeze lifts her hair and she glances back with a warm smile.',
          'Panel 3 (Bottom-Left): Close candid over-the-shoulder frame sharing a quiet laugh beside the parked bike.',
          'Panel 4 (Bottom-Right): Leaning gently against his shoulder watching dusk settle over the highway.'
        ]
      },
      romance_rainy_umbrella: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '☔ Rainy Shared Umbrella & Neon (2×2)',
        panels: [
          'Panel 1 (Top-Left): Walking close together beneath one clear umbrella as rain streaks neon city bokeh.',
          'Panel 2 (Top-Right): Close two-shot under the umbrella rim with damp hair wisps and warm streetlights.',
          'Panel 3 (Bottom-Left): Looking up through rain-lit lashes with his coat draped over her shoulders.',
          'Panel 4 (Bottom-Right): Pausing beneath a glowing awning in quiet rain-washed intimacy.'
        ]
      },
      romance_bistro_flirt: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🕯️ Candlelit Bistro Flirt & Table Touch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Across the candlelit table, chin resting lightly on her hand with warm eye contact.',
          'Panel 2 (Top-Right): Close-up of fingers brushing across the linen tablecloth beside warm glassware.',
          'Panel 3 (Bottom-Left): Candid mid-laugh moment as warm amber pendant light glows over her hair.',
          'Panel 4 (Bottom-Right): Leaning in slightly across the table with a soft coy half-smile.'
        ]
      },
      romance_rooftop_embrace: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🌆 Rooftop Embrace & Over-Shoulder Glance (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing at a dusk rooftop railing with his arm resting gently around her waist.',
          'Panel 2 (Top-Right): Turning 3/4 back toward the lens while he leans close near her shoulder.',
          'Panel 3 (Bottom-Left): Soft forehead-to-temple candid pause against city twilight lights.',
          'Panel 4 (Bottom-Right): Warm relaxed portrait catching evening breeze.'
        ]
      },
      romance_seductive_closeness: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Seductive Closeness & Whisper (2×2)',
        panels: [
          'Panel 1 (Top-Left): His hand resting firmly at the small of her back pulling her close in warm dim amber light.',
          'Panel 2 (Top-Right): Soft chin-lift inches apart with parted lips and magnetic, heavy-lidded eye contact.',
          'Panel 3 (Bottom-Left): Leaning in to whisper near her neck and collarbone while her fingers grip his collar.',
          'Panel 4 (Bottom-Right): Intimate slow-embrace silhouette catching warm rim light across shoulders.'
        ]
      },
      romance_flirty_tease: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '😉 Playful Tease & Mirror Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Playfully tugging his collar/lapel toward her with a teasing, confident half-smile.',
          'Panel 2 (Top-Right): Biting her lower lip softly while glancing up through lashes as he leans in.',
          'Panel 3 (Bottom-Left): His hands resting on her waist in front of a warm mirror as she glances back coyly.',
          'Panel 4 (Bottom-Right): Candid breathless laugh leaning warmly into his chest.'
        ]
      },
      romance_kitchen_morning_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '☕ Kitchen Counter Morning-After (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on the kitchen counter in an oversized shirt as he steps close between her knees.',
          'Panel 2 (Top-Right): Holding a warm coffee mug with a cheeky smirk while his hand rests on her hip.',
          'Panel 3 (Bottom-Left): Leaning in inches apart over the counter with parted-lip anticipation.',
          'Panel 4 (Bottom-Right): Candid morning laugh as he kisses her temple in soft sunlight.'
        ]
      },
      romance_midnight_balcony_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌙 Midnight Balcony & Jacket Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): His jacket draped over her bare shoulders as he wraps both arms around her waist from behind.',
          'Panel 2 (Top-Right): Turning her head back toward his cheek with heavy-lidded, magnetic eye contact.',
          'Panel 3 (Bottom-Left): Whispering softly against her neck while city lights blur into warm bokeh.',
          'Panel 4 (Bottom-Right): Leaning close at the railing with a sultry parted-lip half-smile.'
        ]
      },
      romance_slow_dance_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💃 Dim Living Room Slow Dance (2×2)',
        panels: [
          'Panel 1 (Top-Left): Swaying close in a dimly lit room, her arms looped loosely around his neck.',
          'Panel 2 (Top-Right): Foreheads resting together with eyes half-closed and warm parted lips.',
          'Panel 3 (Bottom-Left): His hand sliding up her spine as she tilts her head back smiling coyly.',
          'Panel 4 (Bottom-Right): Lingering over-the-shoulder gaze in warm amber floor-lamp glow.'
        ]
      },
      romance_rainy_car_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🚘 Rainy Car Interior & Fogged Glass (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning across the center console inches apart while rain beads across the windshield.',
          'Panel 2 (Top-Right): Tracing a finger lightly across his jawline in soft dashboard neon glow.',
          'Panel 3 (Bottom-Left): Head tilted back against the headrest with a teasing, breathless smirk.',
          'Panel 4 (Bottom-Right): Close two-shot silhouette framed by rain-streaked city lights.'
        ]
      },
      romance_bedroom_doorway_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🚪 Bedroom Doorway Pull & Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning against the bedroom doorframe tugging him inside by his sleeve with a coy smile.',
          'Panel 2 (Top-Right): Pressed lightly against the doorframe as his hand rests on her waist.',
          'Panel 3 (Bottom-Left): Chin tilted upward looking through lashes with parted lips.',
          'Panel 4 (Bottom-Right): Warm shadowed embrace catching soft hallway rim light.'
        ]
      },
      romance_tie_pull_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '👔 Collar / Tie Pull & Raised-Brow Smirk (2×2)',
        panels: [
          'Panel 1 (Top-Left): Wrapping her fingers around his tie/collar pulling him down to eye level with a bold smirk.',
          'Panel 2 (Top-Right): Leaning in close to adjust his collar while biting her lower lip softly.',
          'Panel 3 (Bottom-Left): His hands gripping her waist gently in front of a warm hallway mirror.',
          'Panel 4 (Bottom-Right): Playful wink toward the lens while leaning against his shoulder.'
        ]
      },
      romance_poolside_twilight_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌊 Twilight Poolside & Wet Shoulders (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning against the twilight pool edge as he swims close, water glistening on bare shoulders.',
          'Panel 2 (Top-Right): His hand brushing wet hair behind her ear with intense, lingering eye contact.',
          'Panel 3 (Bottom-Left): Playful splash-laugh inches apart under warm underwater pool glow.',
          'Panel 4 (Bottom-Right): Close chin-lift gaze with damp lashes and parted lips.'
        ]
      },
      romance_couch_tangle_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🛋️ Dim Sofa Lounge & Tangled Close (2×2)',
        panels: [
          'Panel 1 (Top-Left): Curled close beside him on a dim sofa, her hand resting lightly on his chest.',
          'Panel 2 (Top-Right): Fingers tangled gently in his hair as she leans in with a dreamy half-lidded gaze.',
          'Panel 3 (Bottom-Left): His thumb tracing her cheekbone while she smiles coyly.',
          'Panel 4 (Bottom-Right): Quiet late-night silhouette resting her chin on his shoulder.'
        ]
      },
      romance_six_morning_after: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '☀️ 6-Panel Morning-After Intimacy (2×3)',
        panels: [
          'Panel 1 (Top-Left): Waking up in soft sunlit sheets with a sleepy, affectionate smile.',
          'Panel 2 (Top-Center): Slipping into an oversized shirt glancing back over her shoulder.',
          'Panel 3 (Top-Right): Leaning against the kitchen counter as he wraps arms around her waist.',
          'Panel 4 (Bottom-Left): Sharing a warm coffee mug with playful eye contact.',
          'Panel 5 (Bottom-Center): Forehead-to-forehead laugh in golden morning window light.',
          'Panel 6 (Bottom-Right): Lingering close-up parted-lip smile.'
        ]
      },
      romance_six_candlelight_tease: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🕯️ 6-Panel Candlelight to Doorway Tease (2×3)',
        panels: [
          'Panel 1 (Top-Left): Across the candlelit table resting chin on hand with a coy glance.',
          'Panel 2 (Top-Center): Fingers brushing slowly across his wrist beside warm glassware.',
          'Panel 3 (Top-Right): Tugging his tie/lapel as they step into the dim hallway.',
          'Panel 4 (Bottom-Left): Pressed lightly against the wall with his hand at her waist.',
          'Panel 5 (Bottom-Center): Close neck whisper with heavy-lidded anticipation.',
          'Panel 6 (Bottom-Right): Breathless closing portrait in warm amber bokeh.'
        ]
      },
      romance_elevator_close_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🛗 Late-Night Elevator & Mirror Lean (2×2)',
        panels: [
          'Panel 1 (Top-Left): Stepping close inside a warm brass-lit elevator as he leans beside her shoulder.',
          'Panel 2 (Top-Right): Her fingers resting lightly on his chest looking up through lashes.',
          'Panel 3 (Bottom-Left): Reflected together in the elevator mirror with a teasing half-smile.',
          'Panel 4 (Bottom-Right): Whispering inches apart before the doors open.'
        ]
      },
      romance_bookshop_corner_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '📚 Dim Lounge Corner & Chin-Lift Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tucked into a quiet lamp-lit corner booth with his arm draped behind her shoulders.',
          'Panel 2 (Top-Right): Soft chin-lift turning her face toward his with parted lips.',
          'Panel 3 (Bottom-Left): Her hand resting on his jawline with a coy raised-brow smirk.',
          'Panel 4 (Bottom-Right): Leaning forehead-to-temple in warm golden bokeh.'
        ]
      },
      romance_hotel_window_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌃 City-View Hotel Window Embrace (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing at floor-to-ceiling night window as he wraps both arms around her waist.',
          'Panel 2 (Top-Right): Turning her cheek back toward his lips with heavy-lidded eyes.',
          'Panel 3 (Bottom-Left): Silhouetted inches apart against glittering skyline bokeh.',
          'Panel 4 (Bottom-Right): Soft parted-lip smile resting her head on his chest.'
        ]
      },
      romance_fireplace_rug_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Fireside Lounge & Whispered Laugh (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated close together by warm fireplace glow, her legs draped lightly across his.',
          'Panel 2 (Top-Right): Leaning in to whisper near her ear while firelight dances across cheekbones.',
          'Panel 3 (Bottom-Left): Her fingers tracing his collarbone with a teasing half-smile.',
          'Panel 4 (Bottom-Right): Intimate close portrait in warm amber shadows.'
        ]
      },
      romance_vinyl_dance_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🎶 Midnight Vinyl Spin & Waist Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Spinning her softly into his arms beside a warm-lit record player.',
          'Panel 2 (Top-Right): Catching her waist close with breathless laughter and parted lips.',
          'Panel 3 (Bottom-Left): Cheek-to-cheek sway with her fingers tangled in his hair.',
          'Panel 4 (Bottom-Right): Coy upward glance through lashes in dim lamp light.'
        ]
      },
      romance_beach_dusk_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌅 Twilight Beach & Wind-Swept Embrace (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing barefoot at twilight shoreline with his hands cupping her waist.',
          'Panel 2 (Top-Right): Breeze lifting her hair as he tucks a strand behind her ear.',
          'Panel 3 (Bottom-Left): Foreheads pressed together with warm parted-lip smiles.',
          'Panel 4 (Bottom-Right): Over-the-shoulder sunset silhouette.'
        ]
      },
      romance_gallery_whisper_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🖼️ Evening Cocktail & Hallway Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Clinking glasses closely in a dim cocktail lounge with intense eye contact.',
          'Panel 2 (Top-Right): Leaning in to whisper behind her cocktail glass with a playful smirk.',
          'Panel 3 (Bottom-Left): His hand guiding the small of her back into a quiet alcove.',
          'Panel 4 (Bottom-Right): Tugging his lapel closer with a seductive half-smile.'
        ]
      },
      romance_dress_zip_button_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '👗 Dressing Together: Zip, Collar & Hair (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing behind her slowly zipping up her evening dress as his fingers brush her bare spine.',
          'Panel 2 (Top-Right): Gently sweeping her hair aside off her nape while fastening a delicate necklace.',
          'Panel 3 (Bottom-Left): She turns back into his chest straightening his collar/tie with a coy smirk.',
          'Panel 4 (Bottom-Right): Lingering mirror embrace inches apart before heading out.'
        ]
      },
      romance_cooking_counter_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🍳 Late-Night Kitchen & Waist Hold (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing close behind her at the kitchen stove wrapping both arms firmly around her waist.',
          'Panel 2 (Top-Right): Brushing loose hair off her cheek while they taste-test together inches apart.',
          'Panel 3 (Bottom-Left): Lifting her lightly onto the kitchen counter with his hands on her hips.',
          'Panel 4 (Bottom-Right): Leaning forehead-to-temple with breathless parted-lip smiles.'
        ]
      },
      romance_rain_coat_dry_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🧥 Towel-Drying Hair & Warm Coat Wrap (2×2)',
        panels: [
          'Panel 1 (Top-Left): Stepping inside out of the rain as he gently towel-dries her damp hair.',
          'Panel 2 (Top-Right): Draping his warm coat over her bare shoulders with lingering finger touch.',
          'Panel 3 (Bottom-Left): Warming her cold hands between his palms inches apart.',
          'Panel 4 (Bottom-Right): Leaning into his chest with heavy-lidded, grateful eyes.'
        ]
      },
      romance_art_studio_paint_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🎨 Canvas Painting & Waist Embrace (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing chest-to-back behind her at the easel, his hand guiding her brush hand across canvas.',
          'Panel 2 (Top-Right): Tucking a stray hair lock behind her ear while whispering near her cheek.',
          'Panel 3 (Bottom-Left): Playfully smudging a dab of paint on her collarbone with a teasing smirk.',
          'Panel 4 (Bottom-Right): Turning in his arms beside the easel for a close parted-lip gaze.'
        ]
      },
      romance_guitar_couch_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🎸 Acoustic Couch Lean & Finger Guide (2×2)',
        panels: [
          'Panel 1 (Top-Left): Curled back against his chest on a warm-lit sofa as his hands guide hers over guitar strings.',
          'Panel 2 (Top-Right): Chin resting lightly on her shoulder watching her fingers strum.',
          'Panel 3 (Bottom-Left): Turning her head back toward him with a soft dreamy half-smile.',
          'Panel 4 (Bottom-Right): Setting the instrument aside for a close forehead-to-temple pause.'
        ]
      },
      romance_packing_suitcase_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🧳 Weekend Trip & Hallway Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Stealing his button-down shirt while packing a suitcase together on the bed.',
          'Panel 2 (Top-Right): Pulling him down onto the bed edge by his collar with a bold smirk.',
          'Panel 3 (Bottom-Left): His hands resting on her waist as she leans in with parted lips.',
          'Panel 4 (Bottom-Right): Over-the-shoulder doorway glance as they head out.'
        ]
      },
      romance_bicycle_park_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🚲 Golden-Hour Walk & Hair Tuck (2×2)',
        panels: [
          'Panel 1 (Top-Left): Walking close along a tree-lined path wheeling a vintage bicycle.',
          'Panel 2 (Top-Right): He gently brushes wind-blown hair behind her ear with warm eye contact.',
          'Panel 3 (Bottom-Left): Leaning against the handlebars inches apart sharing a soft lip-bite.',
          'Panel 4 (Bottom-Right): Sunset waist embrace under golden leaves.'
        ]
      },
      romance_bookstore_ladder_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '📖 Quiet Bookstore Aisle & Waist Steady (2×2)',
        panels: [
          'Panel 1 (Top-Left): Reaching for a high shelf as he steps close behind placing steady hands on her waist.',
          'Panel 2 (Top-Right): Stepping down inches from his chest between tall wooden bookshelves.',
          'Panel 3 (Bottom-Left): Brushing fingers over a book spine while holding magnetic eye contact.',
          'Panel 4 (Bottom-Right): Coy downward smile leaning lightly against the shelf.'
        ]
      },
      romance_terrace_fairy_lights_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '✨ Terrace Fairy Lights & Blanket Sway (2×2)',
        panels: [
          'Panel 1 (Top-Left): Hanging warm string lights together as he steadies her waist from behind.',
          'Panel 2 (Top-Right): Wrapping one soft blanket around both shoulders in evening breeze.',
          'Panel 3 (Bottom-Left): Slow cheek-to-cheek sway beneath glowing fairy lights.',
          'Panel 4 (Bottom-Right): Close parted-lip smile catching warm amber bokeh.'
        ]
      },
      romance_six_evening_ritual: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🥂 6-Panel Evening Together (2×3)',
        panels: [
          'Panel 1 (Top-Left): Helping her slip off her coat at the doorway.',
          'Panel 2 (Top-Center): Arms wrapped around her waist at the kitchen counter.',
          'Panel 3 (Top-Right): Gently brushing hair behind her ear inches apart.',
          'Panel 4 (Bottom-Left): Slow sway beneath warm floor-lamp glow.',
          'Panel 5 (Bottom-Center): Zipping/adjusting her outfit in front of the mirror.',
          'Panel 6 (Bottom-Right): Breathless candlelit close-up portrait.'
        ]
      },
      romance_six_seductive: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🎞️ 6-Panel Seductive After-Hours (2×3)',
        panels: [
          'Panel 1 (Top-Left): Doorway arrival glance over her shoulder as he follows close behind.',
          'Panel 2 (Top-Center): Hand sliding around her waist pulling her out of the hallway shadow.',
          'Panel 3 (Top-Right): Close whisper near her cheek with parted-lip anticipation.',
          'Panel 4 (Bottom-Left): Fingers tangling lightly in his collar in warm golden lamp light.',
          'Panel 5 (Bottom-Center): Mirror reflection embrace with her head tilted back against his shoulder.',
          'Panel 6 (Bottom-Right): Lingering late-night close-up under soft warm bokeh.'
        ]
      },
      romance_six_date: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🎞️ 6-Panel Date Night Story (2×3)',
        panels: [
          'Panel 1 (Top-Left): Arriving together in warm streetlamp glow.',
          'Panel 2 (Top-Center): Candid walk hand-in-hand along evening sidewalk.',
          'Panel 3 (Top-Right): Cozy corner table glance over candlelight.',
          'Panel 4 (Bottom-Left): Shared laugh as she tucks hair behind her ear.',
          'Panel 5 (Bottom-Center): Close over-shoulder embrace on balcony.',
          'Panel 6 (Bottom-Right): Serene late-night portrait under soft bokeh.'
        ]
      },
      romance_active_umbrella_walk_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '☂️ Shared Umbrella & Cafe Pastry Stop (2×2)',
        panels: [
          'Panel 1 (Top-Left): Walking arm-in-arm under one umbrella past rain-washed shopfronts.',
          'Panel 2 (Top-Right): Shaking raindrops off his coat at a cozy cafe doorway.',
          'Panel 3 (Bottom-Left): Sharing warm pastry and espresso across a tiny marble table.',
          'Panel 4 (Bottom-Right): Candid laugh stepping back out together.'
        ]
      },
      romance_active_grocery_market_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '🌻 Weekend Flower Market & Tote Carry (2×2)',
        panels: [
          'Panel 1 (Top-Left): Picking fresh sunflowers together at a sunlit weekend market stall.',
          'Panel 2 (Top-Right): Partner carrying canvas tote while wrapping one arm around her waist.',
          'Panel 3 (Bottom-Left): Tucking a loose hair strand behind her ear in golden morning light.',
          'Panel 4 (Bottom-Right): Walking down cobblestone street smiling back.'
        ]
      },
      romance_active_polaroid_walk_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '📷 Vintage Camera Walk & City Bridge (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning shoulder-to-shoulder reviewing photos on a camera screen at dusk.',
          'Panel 2 (Top-Right): Partner snapping a candid close-up of her laughing on the bridge.',
          'Panel 3 (Bottom-Left): Adjusting her scarf/collar against evening river breeze.',
          'Panel 4 (Bottom-Right): Warm two-shot embrace against city lights.'
        ]
      },
      romance_six_pack_1: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🏍️ 6-Panel Highway Sunset Ride (2×3)',
        panels: [
          'Panel 1: Helmet prep.',
          'Panel 2: Pillion hold.',
          'Panel 3: Coastal cruise.',
          'Panel 4: Roadside pause.',
          'Panel 5: Helmet-off breeze.',
          'Panel 6: Dusk embrace.'
        ]
      },
      romance_six_pack_2: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '☔ 6-Panel Monsoon Night Walk (2×3)',
        panels: [
          'Panel 1: Umbrella open.',
          'Panel 2: Neon crosswalk.',
          'Panel 3: Coat over shoulders.',
          'Panel 4: Awning shelter.',
          'Panel 5: Close cheek rest.',
          'Panel 6: Rain-lit smile.'
        ]
      },
      romance_six_pack_3: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '☕ 6-Panel Sunday Morning Home (2×3)',
        panels: [
          'Panel 1: Sunlit sheets.',
          'Panel 2: Oversized shirt.',
          'Panel 3: Kitchen stove hug.',
          'Panel 4: Coffee clink.',
          'Panel 5: Counter sit.',
          'Panel 6: Warm kiss-close.'
        ]
      },
      romance_six_pack_4: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🕯️ 6-Panel Bistro to Rooftop (2×3)',
        panels: [
          'Panel 1: Candlelit toast.',
          'Panel 2: Table hand-brush.',
          'Panel 3: Hallway tie pull.',
          'Panel 4: Elevator mirror.',
          'Panel 5: Rooftop waist hug.',
          'Panel 6: Skyline gaze.'
        ]
      },
      romance_six_pack_5: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '👗 6-Panel Getting Ready Together (2×3)',
        panels: [
          'Panel 1: Dress zip-up.',
          'Panel 2: Nape necklace.',
          'Panel 3: Collar adjust.',
          'Panel 4: Mirror embrace.',
          'Panel 5: Doorway pull.',
          'Panel 6: Stepping out.'
        ]
      },
      romance_six_pack_6: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🎨 6-Panel Art & Vinyl Evening (2×3)',
        panels: [
          'Panel 1: Record spin.',
          'Panel 2: Easel waist hold.',
          'Panel 3: Paint smudge.',
          'Panel 4: Couch guitar.',
          'Panel 5: Slow sway.',
          'Panel 6: Lamp-lit close.'
        ]
      },
      romance_six_pack_7: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌅 6-Panel Beach Twilight Date (2×3)',
        panels: [
          'Panel 1: Barefoot walk.',
          'Panel 2: Wind hair tuck.',
          'Panel 3: Shoreline hug.',
          'Panel 4: Forehead press.',
          'Panel 5: Jacket wrap.',
          'Panel 6: Sunset silhouette.'
        ]
      },
      romance_six_pack_8: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🚘 6-Panel Late-Night Drive (2×3)',
        panels: [
          'Panel 1: Passenger lean.',
          'Panel 2: Rainy windshield.',
          'Panel 3: Console hand-hold.',
          'Panel 4: Jawline trace.',
          'Panel 5: Parked glow.',
          'Panel 6: Parted-lip smile.'
        ]
      },
      romance_six_pack_9: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '📚 6-Panel Rainy Bookstore & Tea (2×3)',
        panels: [
          'Panel 1: Aisle browse.',
          'Panel 2: High-shelf waist steady.',
          'Panel 3: Quiet whisper.',
          'Panel 4: Corner booth.',
          'Panel 5: Shared book.',
          'Panel 6: Coy smile.'
        ]
      },
      romance_six_pack_10: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '✨ 6-Panel Terrace Fairy Lights (2×3)',
        panels: [
          'Panel 1: Hanging lights.',
          'Panel 2: Blanket share.',
          'Panel 3: Wine clink.',
          'Panel 4: Slow dance.',
          'Panel 5: Neck whisper.',
          'Panel 6: Warm bokeh portrait.'
        ]
      },
      romance_rainy_umbrella_2x2: {
        cat: '🛠️ 2-Person: Active Moments & Dates',
        label: '☔ Rainy Cobblestone Umbrella Stroll (2×2)',
        panels: [
          'Panel 1 (Top-Left): Huddled close beneath a shared black umbrella on glistening wet cobblestones.',
          'Panel 2 (Top-Right): He drapes his wool coat over her shoulders while pulling her closer from the drizzle.',
          'Panel 3 (Bottom-Left): Warm shopfront bokeh behind her laughing profile as he tucks a damp strand behind her ear.',
          'Panel 4 (Bottom-Right): Foreheads resting together under the umbrella rim in soft golden streetlight.'
        ]
      },
      romance_midnight_kitchen_2x2: {
        cat: '🔥 2-Person: Intimate & Candid',
        label: '🍷 Midnight Kitchen Slow Dance & Wine (2×2)',
        panels: [
          'Panel 1 (Top-Left): Barefoot on warm kitchen tiles pouring red wine under soft under-cabinet glow.',
          'Panel 2 (Top-Right): Leaning back against the counter as he steps close, hands resting lightly at her waist.',
          'Panel 3 (Bottom-Left): Impromptu slow dance in low amber light with her cheek resting near his collarbone.',
          'Panel 4 (Bottom-Right): Candid close-up laughter eye-to-eye over the counter.'
        ]
      }
    },
    gym: {
      gym_reformer_pilates: {
        cat: '💋 Solo Training & Seductive',
        label: '🧘‍♀️ Reformer Pilates Flow & Core Check (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated upright on the reformer carriage adjusting straps in crisp sunlit studio.',
          'Panel 2 (Top-Right): Controlled plank / carriage extension showing sleek athletic posture and focused breath.',
          'Panel 3 (Bottom-Left): Mid-set stretch pause catching natural dewy sheen across shoulders and collarbones.',
          'Panel 4 (Bottom-Right): Calm post-session seated recovery with relaxed shoulders.'
        ]
      },
      gym_mirror_lift: {
        cat: '💋 Solo Training & Seductive',
        label: '🏋️‍♀️ Gym Mirror Check & Lifting Focus (2×2)',
        panels: [
          'Panel 1 (Top-Left): Pre-lift setup beside the rack checking grip and posture.',
          'Panel 2 (Top-Right): Focused compound lift execution with authentic muscular engagement.',
          'Panel 3 (Bottom-Left): Quick hydration / towel pause between sets under crisp overhead gym light.',
          'Panel 4 (Bottom-Right): Accomplished post-set portrait in fitted activewear.'
        ]
      },
      gym_boxing_bag: {
        cat: '💋 Solo Training & Seductive',
        label: '🥊 Boxing Wrap, Bag Work & Post-Round (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tightening hand wraps on the bench before stepping up to the heavy bag.',
          'Panel 2 (Top-Right): Dynamic mid-punch strike against the leather bag with hair in motion.',
          'Panel 3 (Bottom-Left): Between-round catch-breath leaning lightly against ring ropes.',
          'Panel 4 (Bottom-Right): Post-round recovery portrait with authentic exertion glow.'
        ]
      },
      gym_rooftop_cardio: {
        cat: '💋 Solo Training & Seductive',
        label: '☀️ Rooftop Conditioning & Sprint Recovery (2×2)',
        panels: [
          'Panel 1 (Top-Left): Golden-hour warmup stretch on an open rooftop turf.',
          'Panel 2 (Top-Right): Dynamic conditioning lunge / sprint stride against city skyline.',
          'Panel 3 (Bottom-Left): Resting hands on knees / waist catching breath in warm sunset rim light.',
          'Panel 4 (Bottom-Right): Cool-down recovery portrait with natural post-cardio glow.'
        ]
      },
      gym_partner_flirt_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Training Partner Spot & Flirt (2×2)',
        panels: [
          'Panel 1 (Top-Left): Training partner standing close behind her waist spotting her posture at the rack as she glances back with a flirty smirk.',
          'Panel 2 (Top-Right): Playful between-set water-bottle / towel tease inches apart under crisp gym lighting.',
          'Panel 3 (Bottom-Left): Leaning shoulder-to-shoulder at the studio mirror checking form with a coy parted-lip smile.',
          'Panel 4 (Bottom-Right): Post-workout stretch with partner\'s hand steadying her shoulder and warm eye contact.'
        ]
      },
      gym_coach_stretch_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🧘‍♀️ Partner-Assisted Stretch & Eye Contact (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner kneeling behind her mat gently guiding her shoulder stretch while she tilts her head back smiling coyly.',
          'Panel 2 (Top-Right): Close two-shot during seated hamstring stretch with lingering, playful eye contact.',
          'Panel 3 (Bottom-Left): Partner\'s hands resting lightly on her waist during balance check with a raised-brow smirk.',
          'Panel 4 (Bottom-Right): Post-stretch recovery lean sharing a quiet laugh on the mat.'
        ]
      },
      gym_partner_rack_banter_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🏋️‍♀️ Barbell Hip-Hinge & Waist Handling (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer/partner standing close behind her at the barbell rack, hands firmly gripping her waist and hips to guide her hinge posture.',
          'Panel 2 (Top-Right): His fingers gently sweeping damp hair off her neck and shoulder before she lifts.',
          'Panel 3 (Bottom-Left): Guiding her wrists and elbows along the bar from behind, chest close to her back as their eyes meet in the mirror.',
          'Panel 4 (Bottom-Right): Resting a steady hand at the small of her back between sets while she looks back with a sultry parted-lip smile.'
        ]
      },
      gym_boxing_wrap_flirt_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🥊 Partner Hand-Wrap & Ring Tease (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner kneeling/leaning close wrapping her knuckles while she looks down with a soft seductive smirk.',
          'Panel 2 (Top-Right): Partner stepping close to guide her guard and waist rotation with hands on her hips.',
          'Panel 3 (Bottom-Left): Leaning together against the ring ropes catching breath with dewy post-round glow.',
          'Panel 4 (Bottom-Right): Playful chin-tap tease with a cheeky parted-lip smile.'
        ]
      },
      gym_mirror_flex_flirt_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '🪞 Gym Mirror Check & Strap Adjust (2×2)',
        panels: [
          'Panel 1 (Top-Left): Facing the gym mirror adjusting her activewear strap with a confident sultry half-smile.',
          'Panel 2 (Top-Right): Turned 3/4 sideways glancing back over her shoulder with a coy smirk.',
          'Panel 3 (Bottom-Left): Raising one arm behind her head fixing her high ponytail with a relaxed torso arch.',
          'Panel 4 (Bottom-Right): Leaning slightly toward the mirror with a playful wink.'
        ]
      },
      gym_locker_room_tease_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '💧 Locker Bench Towel & Dewy Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on the locker-room bench with a towel draped over one shoulder and parted-lip smile.',
          'Panel 2 (Top-Right): Wiping dewy sheen along her collarbone while gazing up through lashes.',
          'Panel 3 (Bottom-Left): Leaning forward with elbows on knees and a flirty raised-brow smirk.',
          'Panel 4 (Bottom-Right): Pulling hair tie loose with a dreamy post-workout gaze.'
        ]
      },
      gym_pilates_arch_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '✨ Reformer Back-Arch & Lash Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Graceful reformer/mat back-arch stretch catching warm sunlit studio rim light.',
          'Panel 2 (Top-Right): Seated upright adjusting hair wisps with a soft lip-bite and dreamy eyes.',
          'Panel 3 (Bottom-Left): Resting fingertips lightly on her collarbone with a dewy post-pilates sheen.',
          'Panel 4 (Bottom-Right): Coy over-the-shoulder glance toward the lens.'
        ]
      },
      gym_yoga_mat_closeup_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '🌸 Yoga Mat Forward Lean & Wink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated cross-legged on the mat leaning forward toward the lens with a sultry half-smile.',
          'Panel 2 (Top-Right): Raising both hands to re-tie her messy bun while glancing sideways coyly.',
          'Panel 3 (Bottom-Left): Chin resting lightly on knuckles during cool-down breath with warm eyes.',
          'Panel 4 (Bottom-Right): Playful wink with glowing skin in soft studio daylight.'
        ]
      },
      gym_rooftop_sunset_tease_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '🌅 Rooftop Golden-Hour Zip & Glance (2×2)',
        panels: [
          'Panel 1 (Top-Left): Unzipping her cropped track jacket slightly in golden sunset light with a confident smirk.',
          'Panel 2 (Top-Right): Turned 3/4 sideways glancing back over her shoulder against the city skyline.',
          'Panel 3 (Bottom-Left): Hands resting on waist catching breath with parted lips.',
          'Panel 4 (Bottom-Right): Leaning closer toward the camera with a warm playful wink.'
        ]
      },
      gym_six_partner_chemistry: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel Partner Spot & Flirt (2×3)',
        panels: [
          'Panel 1 (Top-Left): Gym arrival greeting with a playful smile.',
          'Panel 2 (Top-Center): Partner wrapping her hands / spotting at the rack.',
          'Panel 3 (Top-Right): Close upward eye contact during heavy lift setup.',
          'Panel 4 (Bottom-Left): Between-set water & towel tease inches apart.',
          'Panel 5 (Bottom-Center): Partner-assisted mat stretch with coy glance.',
          'Panel 6 (Bottom-Right): Mirror check together with a cheeky wink.'
        ]
      },
      gym_six_seductive_sweat: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💋 6-Panel Post-Workout Seduction (2×3)',
        panels: [
          'Panel 1 (Top-Left): Mirror strap adjust with sultry half-smile.',
          'Panel 2 (Top-Center): Arm-lift ponytail fix with dewy collarbone sheen.',
          'Panel 3 (Top-Right): Mat back-arch stretch looking through lashes.',
          'Panel 4 (Bottom-Left): Towel trace along neck with soft lip-bite.',
          'Panel 5 (Bottom-Center): 3/4 over-shoulder glance in warm rim light.',
          'Panel 6 (Bottom-Right): Leaning close with a playful wink.'
        ]
      },
      gym_treadmill_cooldown_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '🏃‍♀️ Cooldown Walk & Ponytail Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Slow cooldown walk gripping treadmill rails with dewy post-cardio glow and parted-lip smile.',
          'Panel 2 (Top-Right): Pulling hair tie loose so damp waves fall over her shoulders.',
          'Panel 3 (Bottom-Left): Sipping water while glancing sideways through lashes.',
          'Panel 4 (Bottom-Right): Leaning forward on the console with a playful wink.'
        ]
      },
      gym_kettlebell_pause_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '🔔 Kettlebell Rest & Collarbone Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on plyo box between sets with hands resting on knees and sultry half-smile.',
          'Panel 2 (Top-Right): Raising one arm behind her head stretching shoulders with dreamy eyes.',
          'Panel 3 (Bottom-Left): Turned 3/4 sideways glancing back over her shoulder.',
          'Panel 4 (Bottom-Right): Leaning toward the lens with a cheeky raised-brow smirk.'
        ]
      },
      gym_partner_plank_tease_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Core Plank Waist-Guide & Hair Sweep (2×2)',
        panels: [
          'Panel 1 (Top-Left): Male trainer/partner kneeling beside her mat with both hands resting firmly on her waist guiding her core alignment.',
          'Panel 2 (Top-Right): Leaning close to gently sweep damp hair strands off her neck and shoulder as she glances up through lashes.',
          'Panel 3 (Bottom-Left): His hands steadying her hips and lower back during a slow mat stretch while she tilts her head back with a coy half-smile.',
          'Panel 4 (Bottom-Right): Seated close on the mat as his thumb brushes her collarbone adjusting her posture.'
        ]
      },
      gym_partner_dumbbell_spot_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💪 Seated Bench Spot & Mirror Glance (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on incline bench while partner stands close behind guiding her elbows with lingering mirror eye contact.',
          'Panel 2 (Top-Right): Looking up over her shoulder at him with a soft lip-bite between reps.',
          'Panel 3 (Bottom-Left): Partner resting a hand lightly on her shoulder during post-set breath.',
          'Panel 4 (Bottom-Right): Playful wink together in the gym mirror.'
        ]
      },
      gym_partner_squat_spot_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🍑 Close Squat Spot & Smirk Back (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner standing close behind her waist during rack setup with playful eye contact in mirror.',
          'Panel 2 (Top-Right): Leaning back slightly between sets catching breath with a coy half-smile.',
          'Panel 3 (Bottom-Left): Partner adjusting her weight belt / waist with lingering touch.',
          'Panel 4 (Bottom-Right): Shared laugh leaning against the barbell rack.'
        ]
      },
      gym_partner_towel_wipe_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💧 Post-Set Towel Wipe & Cheeky Wink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner gently dabbing sweat off her cheek/neck with a gym towel inches apart.',
          'Panel 2 (Top-Right): She holds his wrist with a teasing, heavy-lidded gaze.',
          'Panel 3 (Bottom-Left): Partner sweeping damp hair off her neck and wiping sweat gently along her collarbone.',
          'Panel 4 (Bottom-Right): Playful wink in warm post-cardio glow.'
        ]
      },
      gym_partner_acro_balance_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🤸‍♀️ Partner Yoga Balance & Forehead Close (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner steadying her waist and hands during a studio balance pose inches apart.',
          'Panel 2 (Top-Right): Losing balance slightly into a breathless laugh against his chest.',
          'Panel 3 (Bottom-Left): Seated cross-legged facing each other holding wrists with coy eye contact.',
          'Panel 4 (Bottom-Right): Forehead-to-temple cool-down pause on the mat.'
        ]
      },
      gym_partner_reformer_assist_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🧘‍♀️ Reformer Pilates Assist & Collarbone Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Coach/partner leaning over the reformer adjusting her shoulder alignment.',
          'Panel 2 (Top-Right): She glances up through lashes with a parted-lip half-smile.',
          'Panel 3 (Bottom-Left): Partner holding her ankle/strap steady during a graceful extension.',
          'Panel 4 (Bottom-Right): Coach/partner kneeling beside the reformer resting hands on her waist and shoulders to guide her cool-down arch.'
        ]
      },
      gym_partner_cable_crossover_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '⚡ Cable Alignment, Waist Grip & Mirror Gaze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer/partner standing chest-to-back behind her, hands guiding her waist and ribcage alignment inside the cable frame.',
          'Panel 2 (Top-Right): His hands sliding smoothly up to guide her elbows and shoulders while their eyes lock in the gym mirror.',
          'Panel 3 (Bottom-Left): Gently gathering and adjusting her ponytail clear of her neck between reps as she leans slightly back.',
          'Panel 4 (Bottom-Right): Standing inches apart beside the cable stack, his hand resting lightly at her hip with a parted-lip half-smile.'
        ]
      },
      gym_partner_rooftop_sprint_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌇 Rooftop Turf Cooldown & Waist Hug (2×2)',
        panels: [
          'Panel 1 (Top-Left): Catching breath side-by-side on sunset rooftop turf with dewy skin.',
          'Panel 2 (Top-Right): Partner draping an arm around her shoulders pulling her close.',
          'Panel 3 (Bottom-Left): Turning her face up toward his with a soft lip-bite.',
          'Panel 4 (Bottom-Right): Golden-hour silhouette walking off the turf together.'
        ]
      },
      gym_partner_locker_doorway_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🚪 Studio Hallway Lean & Gym Bag Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning against the studio doorway after class tugging his hoodie sleeve.',
          'Panel 2 (Top-Right): Partner leaning one hand on the doorframe beside her head smiling.',
          'Panel 3 (Bottom-Left): Coy upward gaze with parted lips and messy high ponytail.',
          'Panel 4 (Bottom-Right): Playful wink stepping out together.'
        ]
      },
      gym_partner_jump_rope_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Waist Posture Check & Hair-Tie Assist (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer/partner standing behind her adjusting her waist and hip angle before conditioning intervals.',
          'Panel 2 (Top-Right): Gently tucking loose damp strands behind her ear and smoothing her ponytail while she looks up through lashes.',
          'Panel 3 (Bottom-Left): His hands resting on her shoulders steadying her breathing between intervals, faces inches apart.',
          'Panel 4 (Bottom-Right): Leaning close beside the rack as he guides her chin/posture with a lingering half-smile.'
        ]
      },
      gym_partner_foam_roller_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '✨ Mat Recovery & Shoulder Press (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on mat as partner kneels behind gently pressing her shoulders down into stretch.',
          'Panel 2 (Top-Right): Tilting her head back onto his knee/arm looking up coyly.',
          'Panel 3 (Bottom-Left): Passing her a cold drink with lingering finger brush.',
          'Panel 4 (Bottom-Right): Soft relaxed post-workout smile.'
        ]
      },
      gym_partner_pullup_assist_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🏋️‍♂️ Pull-Up Bar Waist Assist & Eye Lock (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner standing close beneath the pull-up bar hands at her waist assisting reps.',
          'Panel 2 (Top-Right): Dropping down inches in front of him with a breathless parted-lip smile.',
          'Panel 3 (Bottom-Left): Chalking hands together with playful eye contact.',
          'Panel 4 (Bottom-Right): Mirror check together smiling.'
        ]
      },
      gym_partner_sauna_glow_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Post-Workout Sauna Glow & Close Sit (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated close on warm cedar sauna bench wrapped in towels with dewy skin.',
          'Panel 2 (Top-Right): Partner leaning in to brush damp hair off her neck.',
          'Panel 3 (Bottom-Left): Heavy-lidded gaze through warm steam.',
          'Panel 4 (Bottom-Right): Coy parted-lip smile leaning against his shoulder.'
        ]
      },
      gym_partner_selfie_mirror_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '📸 Couple Gym Mirror Pose & Waist Grip (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing together in front of full-length gym mirror, his hand resting on her waist.',
          'Panel 2 (Top-Right): She leans back against his chest with a cheeky smirk.',
          'Panel 3 (Bottom-Left): Turning 3/4 sideways looking back at him through lashes.',
          'Panel 4 (Bottom-Right): Playful wink into the mirror.'
        ]
      },
      gym_deadlift_form_hands_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🏋️‍♀️ Deadlift Hinge & Hip-Guide (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer standing close behind her gripping her waist and hips to set her deadlift hinge.',
          'Panel 2 (Top-Right): Guiding her wrists along the knurled bar while checking mirror alignment.',
          'Panel 3 (Bottom-Left): Hands resting firmly at her waist/shoulders at top lockout as she catches breath.',
          'Panel 4 (Bottom-Right): Sweeping damp hair off her neck between sets with a coy half-smile.'
        ]
      },
      gym_lat_pulldown_back_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '💪 Lat Pulldown Back & Hair Adjust (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated at lat pulldown as trainer stands behind adjusting her ponytail clear of the bar.',
          'Panel 2 (Top-Right): His fingers tracing along her shoulder blades and upper back to cue lat engagement.',
          'Panel 3 (Bottom-Left): Leaning over her shoulders guiding her elbows downward during slow reps.',
          'Panel 4 (Bottom-Right): She tilts her head back looking up at him with a parted-lip smile.'
        ]
      },
      gym_hip_thrust_bench_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🔥 Bench Hip-Thrust & Waist Spot (2×2)',
        panels: [
          'Panel 1 (Top-Left): Kneeling beside the bench steadying the barbell pad across her hips.',
          'Panel 2 (Top-Right): His hands guiding her waist and hip alignment at the top of the rep.',
          'Panel 3 (Bottom-Left): Gently brushing sweat-dampened strands off her cheek while she rests against the bench.',
          'Panel 4 (Bottom-Right): Close eye-level smirk between sets.'
        ]
      },
      gym_overhead_press_spot_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '⚡ Overhead Press & Rib Brace (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing chest-to-back behind her gripping her waist/ribs to stabilize her core before pressing.',
          'Panel 2 (Top-Right): Guiding her elbows upward during dumbbell press while their eyes meet in the mirror.',
          'Panel 3 (Bottom-Left): Catching the dumbbells lightly with her as she lowers to shoulder height.',
          'Panel 4 (Bottom-Right): Resting a steady hand on her hip with a warm post-set smile.'
        ]
      },
      gym_lunge_balance_waist_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🦵 Walking Lunge & Waist Balance (2×2)',
        panels: [
          'Panel 1 (Top-Left): Stepping beside her with both hands steadying her waist during deep lunges.',
          'Panel 2 (Top-Right): Kneeling slightly to align her front knee while glancing up with a smirk.',
          'Panel 3 (Bottom-Left): Tucking loose hair behind her ear as she pauses mid-floor.',
          'Panel 4 (Bottom-Right): Standing close catching breath with his hand at the small of her back.'
        ]
      },
      gym_pilates_cadillac_work_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🧘‍♀️ Pilates Strap & Spine Alignment (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer leaning over the apparatus fastening ankle/hand straps cleanly.',
          'Panel 2 (Top-Right): Guiding her spinal roll-down with warm hands on her waist and shoulders.',
          'Panel 3 (Bottom-Left): Supporting her lower back during a graceful chest-open arch.',
          'Panel 4 (Bottom-Right): Seated close at the edge with heavy-lidded eye contact.'
        ]
      },
      gym_stretch_hamstring_work_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '✨ Assisted Leg & Back Stretch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Kneeling on the mat gently guiding her ankle upward into a deep hamstring stretch.',
          'Panel 2 (Top-Right): Seated behind her pressing gently on her shoulders to deepen her forward fold.',
          'Panel 3 (Bottom-Left): Sweeping damp hair off her bare neck as she tilts her head back.',
          'Panel 4 (Bottom-Right): Quiet close cool-down pause inches apart.'
        ]
      },
      gym_kettlebell_swing_cue_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🔔 Kettlebell Swing & Hip-Snap Cue (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing behind her gripping her waist to cue a sharp hip-hinge before swings.',
          'Panel 2 (Top-Right): Checking her shoulder pack from behind as she grips the kettlebell handle.',
          'Panel 3 (Bottom-Left): Dabbing sweat along her collarbone with a towel between rounds.',
          'Panel 4 (Bottom-Right): Leaning against the rack together with a coy wink.'
        ]
      },
      gym_battle_ropes_core_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🌊 Battle Ropes & Core Steady (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing close behind gripping her waist to anchor her stance during battle-rope waves.',
          'Panel 2 (Top-Right): Sweeping flyaway hair off her face as she drops the ropes catching breath.',
          'Panel 3 (Bottom-Left): Hands resting on her shoulders steadying her breathing inches apart.',
          'Panel 4 (Bottom-Right): Breathless parted-lip half-smile looking up at him.'
        ]
      },
      gym_six_active_coaching: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🏋️‍♀️ 6-Panel Active Form & Waist Coaching (2×3)',
        panels: [
          'Panel 1 (Top-Left): Partner adjusting her ponytail clear of her neck.',
          'Panel 2 (Top-Center): Hands firmly gripping her waist to set deadlift hinge.',
          'Panel 3 (Top-Right): Guiding her elbows & ribs during overhead press in mirror.',
          'Panel 4 (Bottom-Left): Stepping inside cable stack to steady her hip alignment.',
          'Panel 5 (Bottom-Center): Kneeling on mat assisting her shoulder/hamstring stretch.',
          'Panel 6 (Bottom-Right): Sweeping hair off collarbone with a coy post-set wink.'
        ]
      },
      gym_six_circuit: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🎞️ 6-Panel Training Circuit (2×3)',
        panels: [
          'Panel 1 (Top-Left): Pre-workout arrival and hair tie adjustment.',
          'Panel 2 (Top-Center): Warmup mobility stretch on mat.',
          'Panel 3 (Top-Right): Peak heavy lift / resistance tension.',
          'Panel 4 (Bottom-Left): High-energy cardio / bag interval.',
          'Panel 5 (Bottom-Center): Mid-set hydration & towel pause.',
          'Panel 6 (Bottom-Right): Post-workout recovery glow.'
        ]
      },
      gym_active_barbell_row_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🏋️\u200d♀️ Bent-Over Row & Lower-Back Cue (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer standing beside her resting hand on her lower back/waist to cue flat spine.',
          'Panel 2 (Top-Right): Guiding her elbows back toward hips during barbell row.',
          'Panel 3 (Bottom-Left): Sweeping damp hair clear of her face between reps.',
          'Panel 4 (Bottom-Right): Standing upright catching breath with his hand on her shoulder.'
        ]
      },
      gym_active_tricep_dip_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '💪 Bench Dip & Shoulder Pack Assist (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer standing behind bench guiding her shoulders down away from ears.',
          'Panel 2 (Top-Right): Hands steadying her waist during slow eccentric descent.',
          'Panel 3 (Bottom-Left): Adjusting her ponytail over one shoulder between sets.',
          'Panel 4 (Bottom-Right): Seated on bench looking up at him with a warm smile.'
        ]
      },
      gym_active_romanian_dl_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🔥 Dumbbell RDL & Hip-Hinge Touch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer standing close behind placing hands on her hips to guide slow RDL hinge.',
          'Panel 2 (Top-Right): Checking hamstring tension and knee softness in the wall mirror.',
          'Panel 3 (Bottom-Left): Guiding her torso upright at lockout with steady hands on waist.',
          'Panel 4 (Bottom-Right): Shared mirror glance catching breath.'
        ]
      },
      gym_active_pullup_grip_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '⚡ Pull-Up Bar Grip & Waist Lift (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer lifting/guiding her hands onto the high pull-up bar.',
          'Panel 2 (Top-Right): Standing directly beneath with hands firmly around her waist assisting reps.',
          'Panel 3 (Bottom-Left): Steadying her hips as she lowers cleanly to the floor.',
          'Panel 4 (Bottom-Right): Brushing chalk off hands with a coy smile.'
        ]
      },
      gym_active_core_twist_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '🌀 Seated Russian Twist & Posture Cue (2×2)',
        panels: [
          'Panel 1 (Top-Left): Kneeling in front holding her feet/ankles steady on the mat.',
          'Panel 2 (Top-Right): Leaning close to align her shoulders and core twist.',
          'Panel 3 (Bottom-Left): Passing weight/medicine ball smoothly mid-set.',
          'Panel 4 (Bottom-Right): Sitting close on mat catching breath.'
        ]
      },
      gym_active_foam_roll_2x2: {
        cat: '🛠️ 2-Person: Active Work & Craft',
        label: '✨ Assisted Foam-Roll & Upper-Back Press (2×2)',
        panels: [
          'Panel 1 (Top-Left): Trainer kneeling beside mat guiding foam roller beneath her upper back.',
          'Panel 2 (Top-Right): Gently pressing her shoulders open into chest stretch.',
          'Panel 3 (Bottom-Left): Sweeping hair clear of her neck during thoracic extension.',
          'Panel 4 (Bottom-Right): Relaxed post-recovery smile.'
        ]
      },
      gym_solo_jump_box_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '📦 Plyo Box Step-Up & Recovery (2×2)',
        panels: [
          'Panel 1 (Top-Left): Dynamic step-up onto plyo box with focused athletic poise.',
          'Panel 2 (Top-Right): Seated on box edge wiping brow with towel.',
          'Panel 3 (Bottom-Left): Adjusting ponytail in sunlit studio.',
          'Panel 4 (Bottom-Right): Confident post-set portrait.'
        ]
      },
      gym_solo_resistance_band_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '🎗️ Glute Band Warmup & Mirror Check (2×2)',
        panels: [
          'Panel 1 (Top-Left): Adjusting fabric resistance band just above knees.',
          'Panel 2 (Top-Right): Controlled lateral walk in front of floor mirror.',
          'Panel 3 (Bottom-Left): Turned 3/4 sideways checking posture.',
          'Panel 4 (Bottom-Right): Playful wink catching breath.'
        ]
      },
      gym_solo_barbell_load_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '🏋️\u200d♀️ Plate Loading & Chalk Grip (2×2)',
        panels: [
          'Panel 1 (Top-Left): Sliding matte-black weight plate onto barbell sleeve.',
          'Panel 2 (Top-Right): Dusting chalk lightly onto palms before lift.',
          'Panel 3 (Bottom-Left): Intense focus gripping knurled bar.',
          'Panel 4 (Bottom-Right): Accomplished post-lift half-smile.'
        ]
      },
      gym_solo_balcony_stretch_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '☀️ Post-Run Terrace Stretch & Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing quad stretch resting hand on sunlit railing.',
          'Panel 2 (Top-Right): Overhead shoulder stretch with dewy collarbone sheen.',
          'Panel 3 (Bottom-Left): Leaning lightly on railing looking sideways.',
          'Panel 4 (Bottom-Right): Golden-hour recovery smile.'
        ]
      },
      gym_six_pack_1: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🏋️\u200d♀️ 6-Panel Heavy Leg Day (2×3)',
        panels: [
          'Panel 1: Belt & wrist wrap.',
          'Panel 2: Squat rack setup.',
          'Panel 3: Peak lift depth.',
          'Panel 4: RDL hinge.',
          'Panel 5: Towel & breath.',
          'Panel 6: Mirror check.'
        ]
      },
      gym_six_pack_2: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🧘\u200d♀️ 6-Panel Reformer Pilates Flow (2×3)',
        panels: [
          'Panel 1: Carriage seat.',
          'Panel 2: Strap adjust.',
          'Panel 3: Plank extension.',
          'Panel 4: Back-arch stretch.',
          'Panel 5: Dewy pause.',
          'Panel 6: Calm portrait.'
        ]
      },
      gym_six_pack_3: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🥊 6-Panel Boxing Ring Conditioning (2×3)',
        panels: [
          'Panel 1: Hand wraps.',
          'Panel 2: Bag jab-cross.',
          'Panel 3: Hook motion.',
          'Panel 4: Ring rope rest.',
          'Panel 5: Sweat sheen.',
          'Panel 6: Post-round smile.'
        ]
      },
      gym_six_pack_4: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel Trainer Waist & Form Set (2×3)',
        panels: [
          'Panel 1: Ponytail fix.',
          'Panel 2: Waist hinge cue.',
          'Panel 3: Mirror elbow guide.',
          'Panel 4: Cable spot.',
          'Panel 5: Mat stretch.',
          'Panel 6: Coy post-set smirk.'
        ]
      },
      gym_six_pack_5: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '☀️ 6-Panel Rooftop Turf HIIT (2×3)',
        panels: [
          'Panel 1: Turf warmup.',
          'Panel 2: Sprint stride.',
          'Panel 3: Kettlebell swing.',
          'Panel 4: Hands-on-knees breath.',
          'Panel 5: Jacket zip.',
          'Panel 6: Sunset glow.'
        ]
      },
      gym_six_pack_6: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💪 6-Panel Upper-Body & Back Day (2×3)',
        panels: [
          'Panel 1: Lat pulldown.',
          'Panel 2: Dumbbell curl.',
          'Panel 3: Shoulder press.',
          'Panel 4: Cable fly.',
          'Panel 5: Hydration pause.',
          'Panel 6: Mirror flex.'
        ]
      },
      gym_six_pack_7: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💧 6-Panel Locker Room Cooldown (2×3)',
        panels: [
          'Panel 1: Bench sit.',
          'Panel 2: Towel drape.',
          'Panel 3: Hair tie loose.',
          'Panel 4: Water sip.',
          'Panel 5: Strap adjust.',
          'Panel 6: Cheeky wink.'
        ]
      },
      gym_six_pack_8: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌸 6-Panel Morning Yoga Flow (2×3)',
        panels: [
          'Panel 1: Mat roll-out.',
          'Panel 2: Seated breath.',
          'Panel 3: Cobra arch.',
          'Panel 4: Twist stretch.',
          'Panel 5: Hair tuck.',
          'Panel 6: Serene smile.'
        ]
      },
      gym_six_pack_9: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '⚡ 6-Panel Partner Cable & Bench (2×3)',
        panels: [
          'Panel 1: Bench spot.',
          'Panel 2: Waist grip.',
          'Panel 3: Cable align.',
          'Panel 4: Towel wipe.',
          'Panel 5: Stretch assist.',
          'Panel 6: Shared wink.'
        ]
      },
      gym_six_pack_10: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🏃\u200d♀️ 6-Panel Treadmill & Core (2×3)',
        panels: [
          'Panel 1: Stride warmup.',
          'Panel 2: Tempo run.',
          'Panel 3: Cooldown walk.',
          'Panel 4: Mat plank.',
          'Panel 5: Neck wipe.',
          'Panel 6: Glowing portrait.'
        ]
      },
      gym_six_pack_11: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '📸 6-Panel Editorial Activewear Look (2×3)',
        panels: [
          'Panel 1: Wide gym stance.',
          'Panel 2: Mirror profile.',
          'Panel 3: Arm-lift ponytail.',
          'Panel 4: Chalk hands.',
          'Panel 5: Over-shoulder.',
          'Panel 6: Closing portrait.'
        ]
      },
      gym_pilates_stretch_2x2: {
        cat: '💋 Solo Training & Seductive',
        label: '🩰 Sunlit Mat Pilates & Cooldown Stretch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated cross-legged on studio mat tying hair into a high sleek ponytail before flow.',
          'Panel 2 (Top-Right): Controlled swan-dive back extension bathed in morning window light.',
          'Panel 3 (Bottom-Left): Deep seated hamstring stretch catching subtle post-workout dewy skin sheen.',
          'Panel 4 (Bottom-Right): Relaxed cooldown towel-dab portrait against sunlit hardwood studio wall.'
        ]
      },
      gym_boxing_wrap_2x2: {
        cat: '🥊 Strength & Conditioning',
        label: '🥊 Heavy Bag & Hand-Wrap Focus (2×2)',
        panels: [
          'Panel 1 (Top-Left): Wrapping matte-black cotton hand wraps tightly around wrists in moody loft light.',
          'Panel 2 (Top-Right): Sharp mid-jab impact against leather heavy bag with flying sweat mist.',
          'Panel 3 (Bottom-Left): Leaning forearm against bag catching breath with intense focused gaze.',
          'Panel 4 (Bottom-Right): Gloves slung over one shoulder in candid post-round portrait.'
        ]
      }
    },
    beach_resort: {
      beach_solo_infinity_edge_2x2: {
        cat: '💋 Solo Beach & Poolside',
        label: '🏖️ Infinity Pool Edge & Wet Hair Sweep (2×2)',
        panels: [
          'Panel 1 (Top-Left): Resting elbows on sunlit infinity pool ledge with wet hair slicked back and sultry gaze.',
          'Panel 2 (Top-Right): Rising slowly from the water sweeping gleaming wet strands over one shoulder.',
          'Panel 3 (Bottom-Left): Turned 3/4 sideways catching golden water reflections across bare collarbones.',
          'Panel 4 (Bottom-Right): Leaning toward the lens with a parted-lip sun-kissed half-smile.'
        ]
      },
      beach_solo_cabana_linen_2x2: {
        cat: '💋 Solo Beach & Poolside',
        label: '☀️ Private Cabana & Unbuttoned Linen (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated in a breezy linen cabana wearing an unbuttoned resort shirt over bikini top.',
          'Panel 2 (Top-Right): Slipping one shirt shoulder down to expose sun-warmed collarbone and strap.',
          'Panel 3 (Bottom-Left): Chin resting lightly on knuckles gazing out toward turquoise waves.',
          'Panel 4 (Bottom-Right): Playful wink catching dappled palm-leaf shadows.'
        ]
      },
      beach_solo_yacht_bow_2x2: {
        cat: '💋 Solo Beach & Poolside',
        label: '⛵ Yacht Deck Sun-Lounger & Breeze (2×2)',
        panels: [
          'Panel 1 (Top-Left): Reclined back on white yacht deck cushion with ocean breeze lifting her hair.',
          'Panel 2 (Top-Right): Tucking wind-blown strands behind her ear with a coy half-smile.',
          'Panel 3 (Bottom-Left): Adjusting halter swimwear strap while glancing sideways at the horizon.',
          'Panel 4 (Bottom-Right): Direct lens contact with dewy golden-hour skin glow.'
        ]
      },
      beach_solo_crochet_pareo_2x2: {
        cat: '💋 Solo Beach & Poolside',
        label: '🐚 Sheer Crochet Cover-Up & Pareo Tie (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing on warm sand tying a sheer silk pareo skirt loosely at her hip.',
          'Panel 2 (Top-Right): Turned 3/4 sideways showing open-back crochet cover-up silhouette.',
          'Panel 3 (Bottom-Left): Fingertips grazing her salt-misted collarbone with heavy-lidded eyes.',
          'Panel 4 (Bottom-Right): Soft parted-lip smile in golden sunset rim light.'
        ]
      },
      beach_solo_outdoor_shower_2x2: {
        cat: '💋 Solo Beach & Poolside',
        label: '🚿 Resort Outdoor Rain-Shower Rinse (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing beneath tropical stone outdoor shower with water beads glistening on bare shoulders.',
          'Panel 2 (Top-Right): Tilting head back to rinse ocean salt from hair with eyes softly closed.',
          'Panel 3 (Bottom-Left): Pressing wet hair back off her face looking through wet lashes.',
          'Panel 4 (Bottom-Right): Wrapped in plush resort towel smiling coyly.'
        ]
      },
      beach_solo_pack_1: {
        cat: '💋 Solo Beach & Poolside',
        label: '🌅 Sunset Shoreline & Wet Strands (2×2)',
        panels: [
          'Panel 1 (Top-Left): Walking ankle-deep in foaming tide at sunset.',
          'Panel 2 (Top-Right): Sweeping damp hair across one shoulder.',
          'Panel 3 (Bottom-Left): Over-shoulder look back with coy smile.',
          'Panel 4 (Bottom-Right): Close golden-hour portrait.'
        ]
      },
      beach_solo_pack_2: {
        cat: '💋 Solo Beach & Poolside',
        label: '🥥 Poolside Lounger & Coconut Drink (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on teak lounger adjusting bikini strap.',
          'Panel 2 (Top-Right): Sipping chilled coconut with raised-brow smirk.',
          'Panel 3 (Bottom-Left): Back-lean arch soaking up afternoon sun.',
          'Panel 4 (Bottom-Right): Playful wink over sunglasses.'
        ]
      },
      beach_solo_pack_3: {
        cat: '💋 Solo Beach & Poolside',
        label: '🌊 Cliffside Villa Balcony & Silk Robe (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning on stone terrace overlooking cove in silk resort robe.',
          'Panel 2 (Top-Right): Breeze catching loose hair wisps across cheek.',
          'Panel 3 (Bottom-Left): Fingertips on bare collarbone with dreamy gaze.',
          'Panel 4 (Bottom-Right): Sultry parted-lip half-smile.'
        ]
      },
      beach_solo_pack_4: {
        cat: '💋 Solo Beach & Poolside',
        label: '👙 Metallic Swimwear & Sunblock Sheen (2×2)',
        panels: [
          'Panel 1 (Top-Left): Smoothing shimmering sun oil across bare shoulders.',
          'Panel 2 (Top-Right): Arm-lift behind head lifting beach-waved hair.',
          'Panel 3 (Bottom-Left): Turned 3/4 showing sculpted waistline.',
          'Panel 4 (Bottom-Right): Confident direct gaze.'
        ]
      },
      beach_solo_pack_5: {
        cat: '💋 Solo Beach & Poolside',
        label: '🌴 Palm Hammock & Lazy Afternoon (2×2)',
        panels: [
          'Panel 1 (Top-Left): Lounging in woven hammock between palms.',
          'Panel 2 (Top-Right): Chin dipped looking up through lashes.',
          'Panel 3 (Bottom-Left): Hair tumbling softly over hammock edge.',
          'Panel 4 (Bottom-Right): Warm sun-drenched smile.'
        ]
      },
      beach_solo_pack_6: {
        cat: '💋 Solo Beach & Poolside',
        label: '🥂 Overwater Bungalow Ladder (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated on wooden deck dangling feet above clear lagoon.',
          'Panel 2 (Top-Right): Climbing ladder wet from ocean dip.',
          'Panel 3 (Bottom-Left): Wringing water from hair ends over shoulder.',
          'Panel 4 (Bottom-Right): Radiant candid smile.'
        ]
      },
      beach_solo_pack_7: {
        cat: '💋 Solo Beach & Poolside',
        label: '🖤 Black Cut-Out Monokini Editorial (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing poolside in sleek cut-out monokini.',
          'Panel 2 (Top-Right): 3/4 turn highlighting waist and shoulder line.',
          'Panel 3 (Bottom-Left): Soft lip-bite in crisp architectural sun.',
          'Panel 4 (Bottom-Right): Poised medium portrait.'
        ]
      },
      beach_solo_pack_8: {
        cat: '💋 Solo Beach & Poolside',
        label: '👒 Wide-Brim Straw Hat & Shade (2×2)',
        panels: [
          'Panel 1 (Top-Left): Peeking playfully from beneath wide-brim straw hat.',
          'Panel 2 (Top-Right): Lifting hat brim with one hand and coy smirk.',
          'Panel 3 (Bottom-Left): Hat resting on back revealing bare shoulders.',
          'Panel 4 (Bottom-Right): Warm sunlit wink.'
        ]
      },
      beach_solo_pack_9: {
        cat: '💋 Solo Beach & Poolside',
        label: '🌊 Limestone Cove & Sea Spray (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning against warm coastal rock in sea mist.',
          'Panel 2 (Top-Right): Salt-textured waves framing cheekbones.',
          'Panel 3 (Bottom-Left): Looking back over bare shoulder.',
          'Panel 4 (Bottom-Right): Serene parted-lip gaze.'
        ]
      },
      beach_solo_pack_10: {
        cat: '💋 Solo Beach & Poolside',
        label: '✨ Neon Pool Night Swim (2×2)',
        panels: [
          'Panel 1 (Top-Left): Floating at edge of glowing turquoise night pool.',
          'Panel 2 (Top-Right): Wet hair slicked back under underwater light.',
          'Panel 3 (Bottom-Left): Resting chin on pool tile with sultry gaze.',
          'Panel 4 (Bottom-Right): Cheeky late-night wink.'
        ]
      },
      beach_2p_sunscreen_back_2x2: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🧴 Sunscreen Shoulder & Spine Trace (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner standing behind her lounger smoothing shimmering sunscreen across her bare shoulders.',
          'Panel 2 (Top-Right): His palms gliding slowly down her upper back while she glances back coyly.',
          'Panel 3 (Bottom-Left): Gently sweeping hair aside off her nape so he can apply lotion evenly.',
          'Panel 4 (Bottom-Right): Resting chin on her shoulder with warm sun-kissed smiles.'
        ]
      },
      beach_2p_pareo_bikini_tie_2x2: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🎀 Tying Bikini Strap & Pareo Waist (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner standing behind her tying her halter swimwear strap cleanly at her nape.',
          'Panel 2 (Top-Right): Wrapping and knotting a sheer silk pareo around her waist and hips.',
          'Panel 3 (Bottom-Left): Brushing loose sand and hair wisps off her bare shoulder.',
          'Panel 4 (Bottom-Right): Turning in his arms with a playful parted-lip smile.'
        ]
      },
      beach_2p_paddleboard_balance_2x2: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🏄\u200d♀️ Lagoon Paddleboard Waist Balance (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner standing behind her on lagoon deck steadying her waist and hips.',
          'Panel 2 (Top-Right): Guiding her shoulders and paddle grip across calm turquoise water.',
          'Panel 3 (Bottom-Left): Catching her waist playfully as the board rocks into a laugh.',
          'Panel 4 (Bottom-Right): Sitting side-by-side on the board dangling feet in clear water.'
        ]
      },
      beach_2p_pool_lift_float_2x2: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🏊\u200d♀️ Poolside Waist Lift & Water Support (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner standing chest-deep in pool gripping her waist to lift/guide her into the water.',
          'Panel 2 (Top-Right): Supporting her lower back effortlessly as she floats back with wet hair.',
          'Panel 3 (Bottom-Left): Sweeping wet strands off her forehead inches apart.',
          'Panel 4 (Bottom-Right): Leaning together at the pool ledge catching breath.'
        ]
      },
      beach_2p_active_1: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '⛵ Yacht Rope & Deck Waist Steady (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner guiding her step onto yacht deck holding her waist.',
          'Panel 2 (Top-Right): Adjusting her linen shirt collar against sea breeze.',
          'Panel 3 (Bottom-Left): Leaning side-by-side at bow railing.',
          'Panel 4 (Bottom-Right): Sunset embrace on deck.'
        ]
      },
      beach_2p_active_2: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🚿 Outdoor Shower Salt-Rinse Together (2×2)',
        panels: [
          'Panel 1 (Top-Left): Helping rinse sea salt from her hair beneath tropical rain shower.',
          'Panel 2 (Top-Right): Smoothing wet hair back off her shoulders.',
          'Panel 3 (Bottom-Left): Draping plush beach towel around her waist.',
          'Panel 4 (Bottom-Right): Close parted-lip smile inches apart.'
        ]
      },
      beach_2p_active_3: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🥥 Cabana Towel-Dry & Hair Brush (2×2)',
        panels: [
          'Panel 1 (Top-Left): Gently towel-drying her damp hair inside shaded cabana.',
          'Panel 2 (Top-Right): Combing through salt-tousled ends with his fingers.',
          'Panel 3 (Bottom-Left): Passing chilled coconut drink with lingering touch.',
          'Panel 4 (Bottom-Right): Relaxed cabana lean together.'
        ]
      },
      beach_2p_active_4: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🌊 Tide-Line Walk & Hat Adjust (2×2)',
        panels: [
          'Panel 1 (Top-Left): Walking hand-in-hand along wet shoreline.',
          'Panel 2 (Top-Right): Placing wide-brim straw hat gently on her head.',
          'Panel 3 (Bottom-Left): Holding her waist steady as a wave rolls past ankles.',
          'Panel 4 (Bottom-Right): Candid laugh looking back.'
        ]
      },
      beach_2p_active_5: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🤿 Snorkel Mask & Hair-Tie Assist (2×2)',
        panels: [
          'Panel 1 (Top-Left): Gathering her hair into a secure high bun before water dip.',
          'Panel 2 (Top-Right): Adjusting strap cleanly at the back of her head.',
          'Panel 3 (Bottom-Left): Helping her climb wooden lagoon ladder by the waist.',
          'Panel 4 (Bottom-Right): Radiant wet-hair smile on deck.'
        ]
      },
      beach_2p_active_6: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🌴 Hammock Sway & Sun-Oil Shoulder (2×2)',
        panels: [
          'Panel 1 (Top-Left): Helping her settle into woven beach hammock steadying her waist.',
          'Panel 2 (Top-Right): Smoothing sun oil along her collarbone and arms.',
          'Panel 3 (Bottom-Left): Leaning over hammock edge inches apart.',
          'Panel 4 (Bottom-Right): Shared afternoon smile.'
        ]
      },
      beach_2p_active_7: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🥂 Cliffside Terrace Sunset Toast (2×2)',
        panels: [
          'Panel 1 (Top-Left): Adjusting her flowing maxi dress strap at terrace railing.',
          'Panel 2 (Top-Right): Clinking chilled glasses overlooking ocean sunset.',
          'Panel 3 (Bottom-Left): His arm wrapping her waist from behind.',
          'Panel 4 (Bottom-Right): Turning cheek toward his lips.'
        ]
      },
      beach_2p_active_8: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🏐 Beach Volley & Waist Catch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Playful warmup stretch on warm sand together.',
          'Panel 2 (Top-Right): Partner steadying her waist/shoulders between plays.',
          'Panel 3 (Bottom-Left): Brushing sand gently off her cheek and collarbone.',
          'Panel 4 (Bottom-Right): Breathless post-game laugh.'
        ]
      },
      beach_2p_active_9: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🛁 Resort Spa Plunge & Robe Wrap (2×2)',
        panels: [
          'Panel 1 (Top-Left): Helping her step into warm cliffside plunge pool.',
          'Panel 2 (Top-Right): Sweeping wet strands off her bare neck.',
          'Panel 3 (Bottom-Left): Wrapping silk resort robe over her wet shoulders.',
          'Panel 4 (Bottom-Right): Close misty portrait.'
        ]
      },
      beach_2p_active_10: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '📷 Lagoon Dock Polaroid & Pose Guide (2×2)',
        panels: [
          'Panel 1 (Top-Left): Guiding her hip/shoulder angle on wooden pier.',
          'Panel 2 (Top-Right): Reviewing camera shots shoulder-to-shoulder.',
          'Panel 3 (Bottom-Left): Tucking hair behind her ear in golden light.',
          'Panel 4 (Bottom-Right): Playful two-shot wink.'
        ]
      },
      beach_2p_active_11: {
        cat: '🛠️ 2-Person: Active Resort & Water',
        label: '🌅 Kayak Launch & Shore Help (2×2)',
        panels: [
          'Panel 1 (Top-Left): Steadying her waist stepping into crystal kayak.',
          'Panel 2 (Top-Right): Adjusting life-vest/cover-up straps cleanly.',
          'Panel 3 (Bottom-Left): Paddling close across calm cove.',
          'Panel 4 (Bottom-Right): Pulling ashore smiling together.'
        ]
      },
      beach_2p_sexy_pool_edge_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Pool-Edge Waist Grip & Wet Kiss-Close (2×2)',
        panels: [
          'Panel 1 (Top-Left): Partner standing in the pool between her knees as she sits on the edge, his hands gripping her bare waist.',
          'Panel 2 (Top-Right): Wet hair clinging to her neck as she leans down inches from his face with parted lips.',
          'Panel 3 (Bottom-Left): Her fingers tangled in his wet hair pulling him closer under golden sun.',
          'Panel 4 (Bottom-Right): Heavy-lidded magnetic eye contact dripping wet in turquoise water.'
        ]
      },
      beach_2p_sexy_cabana_curtain_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💋 Sheer Cabana Curtains & Linen Slip (2×2)',
        panels: [
          'Panel 1 (Top-Left): Behind billowing white cabana curtains, his hand sliding beneath her unbuttoned linen resort shirt onto her waist.',
          'Panel 2 (Top-Right): She arches slightly back against his chest while he whispers near her collarbone.',
          'Panel 3 (Bottom-Left): Soft chin-lift turning her face up toward his with parted lips.',
          'Panel 4 (Bottom-Right): Silhouetted close embrace wrapped in warm afternoon sun.'
        ]
      },
      beach_2p_sexy_shower_steam_2x2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🚿 Outdoor Rain Shower & Collarbone Trace (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing close beneath cascading tropical outdoor shower, water streaming over both shoulders.',
          'Panel 2 (Top-Right): His thumb tracing droplets along her wet collarbone while she bites her lower lip.',
          'Panel 3 (Bottom-Left): Her hands resting flat on his wet chest looking up through soaked lashes.',
          'Panel 4 (Bottom-Right): Breathless close profile inches apart in warm mist.'
        ]
      },
      beach_2p_sexy_1: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌙 Midnight Infinity Pool Embrace (2×2)',
        panels: [
          'Panel 1 (Top-Left): Chest-deep in glowing night pool, arms wrapped around her waist.',
          'Panel 2 (Top-Right): Head tilted back against his shoulder gazing up coyly.',
          'Panel 3 (Bottom-Left): Fingers tracing his jawline inches apart.',
          'Panel 4 (Bottom-Right): Sultry parted-lip gaze in underwater bokeh.'
        ]
      },
      beach_2p_sexy_2: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '⛵ Sunset Yacht Deck Tie-Pull & Waist (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tugging his unbuttoned resort shirt collar close on yacht bow.',
          'Panel 2 (Top-Right): His hands gripping her hips against the white railing.',
          'Panel 3 (Bottom-Left): Wind-tousled hair across cheeks as she smirks.',
          'Panel 4 (Bottom-Right): Golden-hour kiss-close silhouette.'
        ]
      },
      beach_2p_sexy_3: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🧴 Sun-Oil Collarbone & Thigh Trace (2×2)',
        panels: [
          'Panel 1 (Top-Left): Reclined on sun-lounger as he smooths glistening oil over her collarbone and shoulders.',
          'Panel 2 (Top-Right): She gazes up through lashes biting her lower lip.',
          'Panel 3 (Bottom-Left): His hand resting on her bare waist as she leans on one elbow.',
          'Panel 4 (Bottom-Right): Playful seductive half-smile.'
        ]
      },
      beach_2p_sexy_4: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌊 Breaking Waves & Wet Body Hold (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing in shallow surf as he holds her close by the waist.',
          'Panel 2 (Top-Right): Sea spray glistening on bare skin as she laughs into his neck.',
          'Panel 3 (Bottom-Left): Sweeping wet hair back looking straight into his eyes.',
          'Panel 4 (Bottom-Right): Tangled sunset embrace at shoreline.'
        ]
      },
      beach_2p_sexy_5: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🥂 Overwater Villa Doorway & Silk Robe (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning against villa glass door in slipped silk robe pulling him inside.',
          'Panel 2 (Top-Right): His hands sliding around her bare back beneath loosened robe.',
          'Panel 3 (Bottom-Left): Soft neck kiss/whisper with eyes half-closed.',
          'Panel 4 (Bottom-Right): Over-shoulder seductive look back.'
        ]
      },
      beach_2p_sexy_6: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🔥 Beach Bonfire Blanket & Whisper (2×2)',
        panels: [
          'Panel 1 (Top-Left): Wrapped together in one blanket beside glowing beach fire.',
          'Panel 2 (Top-Right): Leaning across his chest catching warm firelight on cheekbones.',
          'Panel 3 (Bottom-Left): His hand cupping her jawline with heavy-lidded gaze.',
          'Panel 4 (Bottom-Right): Intimate parted-lip close-up.'
        ]
      },
      beach_2p_sexy_7: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🏝️ Hidden Cove Rock Lean & Chin-Lift (2×2)',
        panels: [
          'Panel 1 (Top-Left): Pressed lightly against warm cove rock as he steps inches close.',
          'Panel 2 (Top-Right): Soft chin-lift gazing up with parted lips.',
          'Panel 3 (Bottom-Left): Fingers gripping his wet shoulders.',
          'Panel 4 (Bottom-Right): Coy smile beneath sun-drenched cliff.'
        ]
      },
      beach_2p_sexy_8: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🛏️ Resort Suite Sheer-Curtain Morning (2×2)',
        panels: [
          'Panel 1 (Top-Left): Morning sun pouring through sheer resort curtains as he pulls her waist close.',
          'Panel 2 (Top-Right): Wearing only an oversized resort shirt glancing back over bare shoulder.',
          'Panel 3 (Bottom-Left): Foreheads pressed together in soft bedlight.',
          'Panel 4 (Bottom-Right): Dreamy half-lidded smile.'
        ]
      },
      beach_2p_sexy_9: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🖤 Black Monokini Mirror & Zip Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing in front of resort suite mirror as he slides hands over her waist.',
          'Panel 2 (Top-Right): Looking back at him in the mirror with bold smirk.',
          'Panel 3 (Bottom-Left): Brushing hair off her bare back for his touch.',
          'Panel 4 (Bottom-Right): Playful wink in warm suite light.'
        ]
      },
      beach_2p_sexy_10: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '🌺 Tropical Tub Rose-Petal & Steam (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning against outdoor stone tub edge as he kneels close.',
          'Panel 2 (Top-Right): Wet petals clinging to bare shoulders with sultry gaze.',
          'Panel 3 (Bottom-Left): His fingers tracing her wet jawline.',
          'Panel 4 (Bottom-Right): Soft parted-lip anticipation.'
        ]
      },
      beach_2p_sexy_11: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '💃 Beach Club Terrace Slow Sway (2×2)',
        panels: [
          'Panel 1 (Top-Left): Swaying close under warm terrace lanterns, arms around his neck.',
          'Panel 2 (Top-Right): His hand sliding up her bare spine.',
          'Panel 3 (Bottom-Left): Cheek-to-cheek whisper with parted lips.',
          'Panel 4 (Bottom-Right): Coy look back toward lens.'
        ]
      },
      beach_2p_sexy_12: {
        cat: '🔥 2-Person: Sexy & Seductive',
        label: '✨ Golden-Hour Pool Float & Lean (2×2)',
        panels: [
          'Panel 1 (Top-Left): Leaning over pool float edges inches apart.',
          'Panel 2 (Top-Right): His thumb brushing water drops from her lower lip.',
          'Panel 3 (Bottom-Left): Wet lashes and teasing raised-brow smirk.',
          'Panel 4 (Bottom-Right): Warm sunlit close-up.'
        ]
      },
      beach_six_pack_1: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🏖️ 6-Panel Resort Day to Sunset (2×3)',
        panels: [
          'Panel 1 (Top-Left): Cabana arrival in linen shirt.',
          'Panel 2 (Top-Center): Sunscreen shoulder trace.',
          'Panel 3 (Top-Right): Infinity pool dip.',
          'Panel 4 (Bottom-Left): Wet hair sweep.',
          'Panel 5 (Bottom-Center): Pool-edge waist hold.',
          'Panel 6 (Bottom-Right): Sunset embrace.'
        ]
      },
      beach_six_pack_2: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '⛵ 6-Panel Private Yacht Voyage (2×3)',
        panels: [
          'Panel 1 (Top-Left): Boarding deck.',
          'Panel 2 (Top-Center): Breeze hair tuck.',
          'Panel 3 (Top-Right): Lounger sun-oil.',
          'Panel 4 (Bottom-Left): Bow railing waist hug.',
          'Panel 5 (Bottom-Center): Tie-pull smirk.',
          'Panel 6 (Bottom-Right): Dusk horizon portrait.'
        ]
      },
      beach_six_pack_3: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🚿 6-Panel Tropical Rain Shower & Robe (2×3)',
        panels: [
          'Panel 1 (Top-Left): Stepping under rain shower.',
          'Panel 2 (Top-Center): Water beads on collarbone.',
          'Panel 3 (Top-Right): Partner rinsing hair.',
          'Panel 4 (Bottom-Left): Wet lash gaze.',
          'Panel 5 (Bottom-Center): Silk robe wrap.',
          'Panel 6 (Bottom-Right): Coy mirror smile.'
        ]
      },
      beach_six_pack_4: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌊 6-Panel Overwater Villa Story (2×3)',
        panels: [
          'Panel 1 (Top-Left): Lagoon deck dangle.',
          'Panel 2 (Top-Center): Pareo waist tie.',
          'Panel 3 (Top-Right): Clear water swim.',
          'Panel 4 (Bottom-Left): Ladder climb.',
          'Panel 5 (Bottom-Center): Towel-dry hair.',
          'Panel 6 (Bottom-Right): Villa doorway kiss-close.'
        ]
      },
      beach_six_pack_5: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel Midnight Pool Seduction (2×3)',
        panels: [
          'Panel 1 (Top-Left): Turquoise night water.',
          'Panel 2 (Top-Center): Pool-edge waist grip.',
          'Panel 3 (Top-Right): Wet hair slick-back.',
          'Panel 4 (Bottom-Left): Jawline finger trace.',
          'Panel 5 (Bottom-Center): Neck whisper.',
          'Panel 6 (Bottom-Right): Parted-lip close-up.'
        ]
      },
      beach_six_pack_6: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🐚 6-Panel Solo Beach Editorial (2×3)',
        panels: [
          'Panel 1 (Top-Left): Crochet cover-up.',
          'Panel 2 (Top-Center): Sand walk.',
          'Panel 3 (Top-Right): Hat brim peek.',
          'Panel 4 (Bottom-Left): Wet collarbone.',
          'Panel 5 (Bottom-Center): Over-shoulder.',
          'Panel 6 (Bottom-Right): Golden wink.'
        ]
      },
      beach_six_pack_7: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🥥 6-Panel Cabana & Lounger Flirt (2×3)',
        panels: [
          'Panel 1 (Top-Left): Lounger recline.',
          'Panel 2 (Top-Center): Bikini strap tie.',
          'Panel 3 (Top-Right): Sun-oil shine.',
          'Panel 4 (Bottom-Left): Curtain silhouette.',
          'Panel 5 (Bottom-Center): Chin-lift gaze.',
          'Panel 6 (Bottom-Right): Playful wink.'
        ]
      },
      beach_six_pack_8: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🏄\u200d♀️ 6-Panel Active Lagoon Adventure (2×3)',
        panels: [
          'Panel 1 (Top-Left): Hair tie up.',
          'Panel 2 (Top-Center): Paddleboard balance.',
          'Panel 3 (Top-Right): Waist steady.',
          'Panel 4 (Bottom-Left): Splash laugh.',
          'Panel 5 (Bottom-Center): Towel wipe.',
          'Panel 6 (Bottom-Right): Sunset smile.'
        ]
      },
      beach_six_pack_9: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌴 6-Panel Cliffside Cove Escape (2×3)',
        panels: [
          'Panel 1 (Top-Left): Stone steps down.',
          'Panel 2 (Top-Center): Cove rock lean.',
          'Panel 3 (Top-Right): Sea spray hair.',
          'Panel 4 (Bottom-Left): Waist pull.',
          'Panel 5 (Bottom-Center): Lip-bite gaze.',
          'Panel 6 (Bottom-Right): Twilight silhouette.'
        ]
      },
      beach_six_pack_10: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🥂 6-Panel Resort Cocktail Evening (2×3)',
        panels: [
          'Panel 1 (Top-Left): Silk dress zip.',
          'Panel 2 (Top-Center): Terrace toast.',
          'Panel 3 (Top-Right): Ocean breeze.',
          'Panel 4 (Bottom-Left): Slow sway.',
          'Panel 5 (Bottom-Center): Collarbone touch.',
          'Panel 6 (Bottom-Right): Candlelit close.'
        ]
      },
      beach_six_pack_11: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '👒 6-Panel Riviera Golden Hour (2×3)',
        panels: [
          'Panel 1 (Top-Left): Linen shirt slip.',
          'Panel 2 (Top-Center): Straw hat shade.',
          'Panel 3 (Top-Right): 3/4 profile.',
          'Panel 4 (Bottom-Left): Pareo swirl.',
          'Panel 5 (Bottom-Center): Chin on hand.',
          'Panel 6 (Bottom-Right): Warm smile.'
        ]
      },
      beach_six_pack_12: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🛁 6-Panel Outdoor Spa Plunge (2×3)',
        panels: [
          'Panel 1 (Top-Left): Petal bath prep.',
          'Panel 2 (Top-Center): Steam mist.',
          'Panel 3 (Top-Right): Shoulder oil.',
          'Panel 4 (Bottom-Left): Wet neck kiss.',
          'Panel 5 (Bottom-Center): Robe drape.',
          'Panel 6 (Bottom-Right): Serene glow.'
        ]
      },
      beach_six_pack_13: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel Beach Bonfire Night (2×3)',
        panels: [
          'Panel 1 (Top-Left): Dusk arrival.',
          'Panel 2 (Top-Center): Blanket wrap.',
          'Panel 3 (Top-Right): Firelight cheekbones.',
          'Panel 4 (Bottom-Left): Waist lean.',
          'Panel 5 (Bottom-Center): Jawline trace.',
          'Panel 6 (Bottom-Right): Intimate close.'
        ]
      },
      beach_six_pack_14: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '👙 6-Panel Swimwear Lookbook Strip (2×3)',
        panels: [
          'Panel 1 (Top-Left): Front poise.',
          'Panel 2 (Top-Center): Strap adjust.',
          'Panel 3 (Top-Right): Arm-lift.',
          'Panel 4 (Bottom-Left): 3/4 turn.',
          'Panel 5 (Bottom-Center): Over-shoulder.',
          'Panel 6 (Bottom-Right): Wink.'
        ]
      },
      beach_six_pack_15: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '☀️ 6-Panel Morning-After Resort Suite (2×3)',
        panels: [
          'Panel 1 (Top-Left): Sheer curtains.',
          'Panel 2 (Top-Center): Oversized shirt.',
          'Panel 3 (Top-Right): Balcony coffee.',
          'Panel 4 (Bottom-Left): Waist hug.',
          'Panel 5 (Bottom-Center): Forehead rest.',
          'Panel 6 (Bottom-Right): Soft smile.'
        ]
      },
      beach_golden_surf_2x2: {
        cat: '💋 Solo Beach & Poolside',
        label: '🌅 Golden Hour Surf & Wet-Hair Toss (2×2)',
        panels: [
          'Panel 1 (Top-Left): Ankle-deep in foaming golden-hour surf looking back over bare shoulder.',
          'Panel 2 (Top-Right): Dramatic wet-hair toss sending sunlit sea droplets arcing through warm backlight.',
          'Panel 3 (Bottom-Left): Walking along wet sand shoreline with linen cover-up slipping off one shoulder.',
          'Panel 4 (Bottom-Right): Sun-kissed close-up portrait with salt-textured strands and warm ocean horizon.'
        ]
      },
      beach_cabana_lounge_2x2: {
        cat: '💋 Solo Beach & Poolside',
        label: '🥥 Private Cabana Linen & Espresso (2×2)',
        panels: [
          'Panel 1 (Top-Left): Lounging on crisp white cabana cushions beneath billowing sheer linen drapes.',
          'Panel 2 (Top-Right): Adjusting tortoiseshell sunglasses with one hand while holding iced espresso.',
          'Panel 3 (Bottom-Left): Barefoot legs stretched across daybed with sun-dappled palm shadows.',
          'Panel 4 (Bottom-Right): Warm relaxed candid smile framing sunlit coastal resort backdrop.'
        ]
      }
    },
    transformation: {
      trans_solo_long_to_bob_2x2: {
        cat: '💋 Solo Before → After Makeover',
        label: '✂️ Long Hair to Sleek French Bob (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Uncut long hair framing shoulders in natural casual light.',
          'Panel 2 (Top-Right · PREP): Hair misted damp and sectioned cleanly with matte clips.',
          'Panel 3 (Bottom-Left · FRESH CUT): Crisp chin-length French bob freshly blown out with bouncy ends.',
          'Panel 4 (Bottom-Right · AFTER): Confident over-the-shoulder reveal admiring the dramatic new bob.'
        ]
      },
      trans_solo_bare_to_glam_2x2: {
        cat: '💋 Solo Before → After Makeover',
        label: '💄 Bare Skin to Soft Red-Carpet Glam (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Fresh-faced bare skin and pinned-back hair at the vanity.',
          'Panel 2 (Top-Right · PREP): Luminous hydrating serum glaze and brushed brows.',
          'Panel 3 (Bottom-Left · GLAM): Crisp winged liner and satin berry lip finish.',
          'Panel 4 (Bottom-Right · AFTER): Radiant finished portrait with glossy waves released.'
        ]
      },
      trans_solo_casual_to_evening_2x2: {
        cat: '💋 Solo Before → After Makeover',
        label: '👗 Casual Day Tee to Evening Slip Dress (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Relaxed daytime tee and casual messy bun.',
          'Panel 2 (Top-Right · STYLING): Hair unpinned and tousled into airy waves with subtle jewelry.',
          'Panel 3 (Bottom-Left · DRESSING): Sleek evening slip dress catching warm golden lamp light.',
          'Panel 4 (Bottom-Right · AFTER): Poised seductive half-smile ready for date night.'
        ]
      },
      trans_solo_pack_1: {
        cat: '💋 Solo Before → After Makeover',
        label: '💧 Dry Frizz to Glossy Glass-Hair (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Natural dry unstyled hair.',
          'Panel 2 (Top-Right · WET): Soaked wet comb-down prep.',
          'Panel 3 (Bottom-Left · THERMAL): Smooth flat-iron beveling pass.',
          'Panel 4 (Bottom-Right · AFTER): Mirror-shine glass hair reveal.'
        ]
      },
      trans_solo_pack_2: {
        cat: '💋 Solo Before → After Makeover',
        label: '🦋 Flat Lengths to Butterfly Wolf Cut (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): One-length heavy uncut hair.',
          'Panel 2 (Top-Right · SECTION): Curtain bangs parted and misted.',
          'Panel 3 (Bottom-Left · LAYERS): Feathered crown bounce and flipped ends.',
          'Panel 4 (Bottom-Right · AFTER): Playful arm-lift crown reveal.'
        ]
      },
      trans_solo_pack_3: {
        cat: '💋 Solo Before → After Makeover',
        label: '🧖\u200d♀️ Tired Morning to Spa-Dewy Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Sleepy morning skin in soft light.',
          'Panel 2 (Top-Right · STEAM): Warm eucalyptus spa steam mist.',
          'Panel 3 (Bottom-Left · GUA SHA): Sculpted cheekbone glow.',
          'Panel 4 (Bottom-Right · AFTER): Luminous hydrated robe portrait.'
        ]
      },
      trans_solo_pack_4: {
        cat: '💋 Solo Before → After Makeover',
        label: '🏖️ City Casual to Resort Swimwear (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Casual linen travel shirt.',
          'Panel 2 (Top-Right · UNBUTTON): Slipping shirt off shoulder at cabana.',
          'Panel 3 (Bottom-Left · POOL): Sleek swimwear catching sunlight.',
          'Panel 4 (Bottom-Right · AFTER): Sun-kissed wet-hair reveal.'
        ]
      },
      trans_solo_pack_5: {
        cat: '💋 Solo Before → After Makeover',
        label: '🏋️\u200d♀️ Pre-Workout to Post-Pump Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Fresh dry arrival tying hair up.',
          'Panel 2 (Top-Right · ACTIVE): Mid-set athletic focus.',
          'Panel 3 (Bottom-Left · SHEEN): Authentic dewy workout glow.',
          'Panel 4 (Bottom-Right · AFTER): Confident mirror recovery wink.'
        ]
      },
      trans_solo_pack_6: {
        cat: '💋 Solo Before → After Makeover',
        label: '👓 Glasses-On to Frame-Free Glam (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Peeking over optical frames casually.',
          'Panel 2 (Top-Right · PREP): Removing glasses and curling lashes.',
          'Panel 3 (Bottom-Left · EYE): Winged liner and shimmer lid.',
          'Panel 4 (Bottom-Right · AFTER): Unobstructed sultry gaze.'
        ]
      },
      trans_solo_pack_7: {
        cat: '💋 Solo Before → After Makeover',
        label: '🌙 Natural Lip to Glossy Berry Pout (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Bare natural lips in soft light.',
          'Panel 2 (Top-Right · LINER): Precision lip pencil contour.',
          'Panel 3 (Bottom-Left · GLOSS): High-shine gloss wand swipe.',
          'Panel 4 (Bottom-Right · AFTER): Soft parted-lip wink.'
        ]
      },
      trans_solo_pack_8: {
        cat: '💋 Solo Before → After Makeover',
        label: '🖤 Plain Shoulder to Fine-Line Ink (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Bare un-inked collarbone/shoulder.',
          'Panel 2 (Top-Right · STENCIL): Purple thermal stencil aligned.',
          'Panel 3 (Bottom-Left · FRESH): Crisp single-needle tattoo.',
          'Panel 4 (Bottom-Right · AFTER): Off-shoulder proud reveal.'
        ]
      },
      trans_solo_pack_9: {
        cat: '💋 Solo Before → After Makeover',
        label: '🌸 Straight Sleek to Voluminous Curls (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Pin-straight flat hair.',
          'Panel 2 (Top-Right · CLIPS): Pin-curl wave set.',
          'Panel 3 (Bottom-Left · DIFFUSE): Wide diffuser bounce.',
          'Panel 4 (Bottom-Right · AFTER): Big voluminous curl toss.'
        ]
      },
      trans_solo_pack_10: {
        cat: '💋 Solo Before → After Makeover',
        label: '☀️ Daylight Minimal to Candlelit Allure (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Crisp daytime minimal look.',
          'Panel 2 (Top-Right · TRANSITION): Golden hour warm rim light.',
          'Panel 3 (Bottom-Left · EVENING): Dim candlelit amber glow.',
          'Panel 4 (Bottom-Right · AFTER): Seductive evening close-up.'
        ]
      },
      trans_solo_pack_11: {
        cat: '💋 Solo Before → After Makeover',
        label: '🎀 Messy Bun to Blown-Out Curtain Bangs (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Hair pulled back in loose bun.',
          'Panel 2 (Top-Right · RELEASE): Shaking hair down over shoulders.',
          'Panel 3 (Bottom-Left · BANGS): Bouncy cheekbone curtain bangs.',
          'Panel 4 (Bottom-Right · AFTER): Coy 3/4 over-shoulder glance.'
        ]
      },
      trans_solo_pack_12: {
        cat: '💋 Solo Before → After Makeover',
        label: '✨ Subtle Day to Metallic Night Shimmer (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Soft matte daytime skin.',
          'Panel 2 (Top-Right · OIL): Shimmer body oil on collarbone.',
          'Panel 3 (Bottom-Left · HIGHLIGHT): Cheekbone metallic glow.',
          'Panel 4 (Bottom-Right · AFTER): Glamorous night wink.'
        ]
      },
      trans_2p_barber_chop_2x2: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '✂️ Barber Big Chop: Long to Short Bob (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Client draped in cape with long uncut hair while male barber combs hair downward with a single carbon comb in his right hand (zero scissors).',
          'Panel 2 (Top-Right · CUT): Barber left hand clamping wet baseline flat between extended index and middle fingers while right hand grips Japanese shears (rings grip, zero comb in scissor hand) snipping crisp bob length.',
          'Panel 3 (Bottom-Left · BLOWOUT): Barber left hand rotating ceramic round brush handle while right hand aims dryer nozzle downward 6 cm along curved ends (zero cutting tools).',
          'Panel 4 (Bottom-Right · AFTER): Barber stepping back with empty relaxed hands smiling as client admires her transformed bob in mirror.'
        ]
      },
      trans_2p_mua_glam_over_2x2: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '💄 MUA Bare-to-Bridal Glam Transformation (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Bare-faced model seated at vanity as male MUA cleanly places matte duckbill clips.',
          'Panel 2 (Top-Right · EYES): MUA right hand holding ONE fine liner brush like a pen with pinky anchored on outer cheekbone drawing winged liner (left hand relaxed, zero second brush).',
          'Panel 3 (Bottom-Left · LIPS): MUA left fingertips gently resting under chin while right hand holds ONE fine lip brush applying satin lip color.',
          'Panel 4 (Bottom-Right · AFTER): Unclipping glossy waves together in mirror with radiant finished glam.'
        ]
      },
      trans_2p_work_1: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '🖋️ Bare Skin to Finished Fine-Line Ink (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Clean bare collarbone before stencil.',
          'Panel 2 (Top-Right · STENCIL): Gloved hands pressing violet thermal stencil paper smoothly against clean skin.',
          'Panel 3 (Bottom-Left · INK): Gloved left thumb/index stretching skin flat 3 cm apart while gloved right hand grips rotary tattoo pen at 45° angle with palm heel braced.',
          'Panel 4 (Bottom-Right · AFTER): Smoothing balm over finished ink together with relaxed un-tooled hands.'
        ]
      },
      trans_2p_work_2: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '🧴 Dry Frizzy to Champi & Blowout (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Dry unstyled hair in chair.',
          'Panel 2 (Top-Right · OIL): Barber massaging warm champi oil.',
          'Panel 3 (Bottom-Left · RINSE): Basin wash & towel unwrap.',
          'Panel 4 (Bottom-Right · AFTER): Silky blown-out reveal together.'
        ]
      },
      trans_2p_work_3: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '👗 Casual to Evening Zip & Necklace (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Relaxed robe/tee at vanity.',
          'Panel 2 (Top-Right · ZIP): Partner zipping evening dress from behind.',
          'Panel 3 (Bottom-Left · CLASP): Sweeping hair aside to clasp necklace.',
          'Panel 4 (Bottom-Right · AFTER): Mirror embrace ready for night out.'
        ]
      },
      trans_2p_work_4: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '🏋️\u200d♀️ Pre-Set Setup to Post-Workout Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Partner adjusting her ponytail at rack.',
          'Panel 2 (Top-Right · FORM): Hands on waist guiding deadlift hinge.',
          'Panel 3 (Bottom-Left · WIPE): Sweeping hair & dabbing sweat off collarbone.',
          'Panel 4 (Bottom-Right · AFTER): Glowing mirror check together.'
        ]
      },
      trans_2p_work_5: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '🪒 Long Nape to Razor-Sharp Taper (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Uncut nape hair on low stool (hands free, zero tools).',
          'Panel 2 (Top-Right · SECTION): Barber pinning upper hair high with alligator clamps.',
          'Panel 3 (Bottom-Left · RAZOR): Barber left fingertips lightly stretching clean neck skin 2 cm above hairline while right hand grips open folded straight razor at shank/tang (150° solid blade tilted 25°–30° flat against warm lather—zero wire loops, zero hair clippings on cape).',
          'Panel 4 (Bottom-Right · AFTER): Right hand sweeping soft horsehair neck duster clean (zero razor) with mirror reveal.'
        ]
      },
      trans_2p_work_6: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '🧖\u200d♀️ Dull Skin to Gua Sha & Steam Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Clean dry skin before spa.',
          'Panel 2 (Top-Right · STEAM): Backlit eucalyptus steam mist.',
          'Panel 3 (Bottom-Left · SCULPT): Therapist gliding gua sha up jawline.',
          'Panel 4 (Bottom-Right · AFTER): Dewy glass-skin smile together.'
        ]
      },
      trans_2p_work_7: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '🎀 Straight Fringe to Butterfly Curtain Bangs (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Heavy uncut front hair combed downward with a carbon comb.',
          'Panel 2 (Top-Right · TWIST): Barber left hand pinching twisted damp bangs flat over nose bridge while right hand grips open Japanese shears cleanly.',
          'Panel 3 (Bottom-Left · POINT-CUT): Left hand holding cheek layers flat between index and middle fingers while right hand vertically point-cuts soft tips.',
          'Panel 4 (Bottom-Right · AFTER): Bouncy parted curtain reveal with zero cutting tools.'
        ]
      },
      trans_2p_work_8: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '🏖️ City Arrival to Poolside Wet-Look (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Resort arrival in linen shirt.',
          'Panel 2 (Top-Right · TIE): Partner tying swimwear strap & pareo.',
          'Panel 3 (Bottom-Left · RINSE): Outdoor shower wet-hair transformation.',
          'Panel 4 (Bottom-Right · AFTER): Sun-kissed poolside embrace.'
        ]
      },
      trans_2p_work_9: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '👁️ Minimal Lash to Smoky Evening Eye (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Clean bare eyelids at vanity.',
          'Panel 2 (Top-Right · BLEND): MUA blending warm smoky shadow.',
          'Panel 3 (Bottom-Left · CURL): Curling lashes inches apart.',
          'Panel 4 (Bottom-Right · AFTER): Sultry smoky-eye mirror wink.'
        ]
      },
      trans_2p_work_10: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '💋 Bare Lips to High-Shine Gloss Finish (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Natural unlined lips.',
          "Panel 2 (Top-Right · PENCIL): MUA tracing cupid's bow.",
          'Panel 3 (Bottom-Left · GLOSS): Gliding shine wand over lower lip.',
          'Panel 4 (Bottom-Right · AFTER): Parted-lip mirror smirk.'
        ]
      },
      trans_2p_work_11: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '✨ Matte Skin to Shimmer Collarbone Polish (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Clean dry shoulders in robe.',
          'Panel 2 (Top-Right · OIL): Smoothing body oil across collarbone.',
          'Panel 3 (Bottom-Left · BUFF): Kabuki brush shimmer polish.',
          'Panel 4 (Bottom-Right · AFTER): Luminous evening portrait.'
        ]
      },
      trans_2p_work_12: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '💆\u200d♀️ Tangled Morning to Silk Blowout (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Tousled morning hair.',
          'Panel 2 (Top-Right · COMB): Barber detangling gently with comb.',
          'Panel 3 (Bottom-Left · BRUSH): Round-brush tension blowout.',
          'Panel 4 (Bottom-Right · AFTER): Glossy mirror check together.'
        ]
      },
      trans_2p_work_13: {
        cat: '🛠️ 2-Person: Stylist & Partner Makeover',
        label: '🎨 Plain Arm to Fine-Line Sleeve Start (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Bare forearm on padded rest.',
          'Panel 2 (Top-Right · STENCIL): Wrapping botanical stencil.',
          'Panel 3 (Bottom-Left · SHADE): Single-needle stipple pass.',
          'Panel 4 (Bottom-Right · AFTER): Balm gloss reveal together.'
        ]
      },
      trans_2p_sexy_1: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🔥 Cape Unfasten & Dramatic Reveal (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Draped in closed cape with coy glance.',
          'Panel 2 (Top-Right · CUT): Barber leaning close whispering during trim.',
          'Panel 3 (Bottom-Left · UNFASTEN): Slowly unfastening cape brushing bare shoulder.',
          'Panel 4 (Bottom-Right · AFTER): Locking eyes in mirror with seductive smile.'
        ]
      },
      trans_2p_sexy_2: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '💋 Vanity Robe Drop to Evening Dress (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Off-shoulder silk robe at vanity.',
          'Panel 2 (Top-Right · LIP): MUA/partner gliding gloss onto parted lips.',
          'Panel 3 (Bottom-Left · ZIP): Zipping evening dress slowly up bare spine.',
          'Panel 4 (Bottom-Right · AFTER): Close mirror embrace inches apart.'
        ]
      },
      trans_2p_sexy_3: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🚿 Dry Arrival to Wet Shower Embrace (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Dry resort linen arrival.',
          'Panel 2 (Top-Right · SHOWER): Stepping under rain shower together.',
          'Panel 3 (Bottom-Left · TRACE): Thumb tracing water drops along collarbone.',
          'Panel 4 (Bottom-Right · AFTER): Wet-hair kiss-close gaze.'
        ]
      },
      trans_2p_sexy_4: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🕯️ Day Look to Midnight Candlelight (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Bright afternoon cafe date.',
          'Panel 2 (Top-Right · PULL): Tugging his tie entering dim hallway.',
          'Panel 3 (Bottom-Left · WHISPER): Neck whisper in warm amber light.',
          'Panel 4 (Bottom-Right · AFTER): Heavy-lidded candlelit close-up.'
        ]
      },
      trans_2p_sexy_5: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🏋️\u200d♀️ Gym Warmup to Sweaty Mirror Grip (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Clean warmup ponytail adjust.',
          'Panel 2 (Top-Right · SPOT): Hands firmly on waist during squat.',
          'Panel 3 (Bottom-Left · SWEEP): Sweeping damp hair off bare neck.',
          'Panel 4 (Bottom-Right · AFTER): Mirror waist-grip smirk.'
        ]
      },
      trans_2p_sexy_6: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🖋️ Bare Collarbone to Inked Seduction (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Slipped strap revealing bare collarbone.',
          "Panel 2 (Top-Right · STRETCH): Artist's thumb stretching skin taut.",
          'Panel 3 (Bottom-Left · BALM): Smoothing balm over fresh script.',
          'Panel 4 (Bottom-Right · AFTER): Lip-bite mirror reveal together.'
        ]
      },
      trans_2p_sexy_7: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🌙 Office Crisp to Unbuttoned After-Hours (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Tailored buttoned-up evening look.',
          'Panel 2 (Top-Right · LOOSEN): Tugging collar loose in dim room.',
          'Panel 3 (Bottom-Left · WAIST): Hands sliding around waist.',
          'Panel 4 (Bottom-Right · AFTER): Sultry parted-lip gaze.'
        ]
      },
      trans_2p_sexy_8: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🛁 Towel Turban to Flowing Waves (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Seated in plush white towel turban.',
          'Panel 2 (Top-Right · UNWRAP): Partner unwrapping turban slowly.',
          'Panel 3 (Bottom-Left · COMB): Fingers combing through damp waves.',
          'Panel 4 (Bottom-Right · AFTER): Tilting head back onto his shoulder.'
        ]
      },
      trans_2p_sexy_9: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '💄 Bare Face to Glossy Date-Night Kiss (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Clean bare skin inches apart.',
          'Panel 2 (Top-Right · CHIN): Gentle chin-lift for lip gloss.',
          'Panel 3 (Bottom-Left · SHIMMER): Brushing collarbone highlight.',
          'Panel 4 (Bottom-Right · AFTER): Magnetic parted-lip stare.'
        ]
      },
      trans_2p_sexy_10: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '⛵ Sun-Dry Deck to Pool-Drenched Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Dry linen cover-up on deck.',
          'Panel 2 (Top-Right · LIFT): Partner lifting her by waist into pool.',
          'Panel 3 (Bottom-Left · WET): Soaked hair slicked back inches apart.',
          'Panel 4 (Bottom-Right · AFTER): Pool-edge kiss-close smile.'
        ]
      },
      trans_2p_sexy_11: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🪑 Chair Spin: Shy Prep to Bold Reveal (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Shy downward glance in chair.',
          'Panel 2 (Top-Right · SPIN): Barber spinning chair toward him.',
          'Panel 3 (Bottom-Left · TILT): Tilting chin up for final trim.',
          'Panel 4 (Bottom-Right · AFTER): Confident raised-brow wink.'
        ]
      },
      trans_2p_sexy_12: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🌸 Loose Tee to Silk Camisole Night (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Oversized off-shoulder lounge tee.',
          'Panel 2 (Top-Right · HAIR): Partner pinning waves softly.',
          'Panel 3 (Bottom-Left · SLIP): Champagne satin camisole in lamp light.',
          'Panel 4 (Bottom-Right · AFTER): Forehead-to-temple close.'
        ]
      },
      trans_2p_sexy_13: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🌧️ Rain-Soaked Coat to Warm Towel Hug (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Caught in neon rain under umbrella.',
          'Panel 2 (Top-Right · DOOR): Stepping inside soaked.',
          'Panel 3 (Bottom-Left · DRY): Towel-drying damp hair gently.',
          'Panel 4 (Bottom-Right · AFTER): Warm blanket embrace.'
        ]
      },
      trans_2p_sexy_14: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '💍 Unadorned to Diamond Clasp & Gown (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Simple minimalist prep.',
          'Panel 2 (Top-Right · CLASP): Fastening necklace at bare nape.',
          'Panel 3 (Bottom-Left · ZIP): Pulling dress zipper smoothly.',
          'Panel 4 (Bottom-Right · AFTER): Over-shoulder glamorous wink.'
        ]
      },
      trans_2p_sexy_15: {
        cat: '🔥 2-Person: Sexy Reveal & After-Glow',
        label: '🔥 Stencil Prep to Backless Ink Reveal (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Backless drape over spine.',
          'Panel 2 (Top-Right · TRACE): Artist fingertips tracing vertebrae.',
          'Panel 3 (Bottom-Left · WIPE): Clean balm sheen along back.',
          'Panel 4 (Bottom-Right · AFTER): Coy look back together.'
        ]
      },
      trans_six_pack_1: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '✂️ 6-Panel Full Haircut Makeover (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Uncut dry length.',
          'Panel 2 (Top-Center): Basin wash & mist.',
          'Panel 3 (Top-Right): Section clips.',
          'Panel 4 (Bottom-Left): Precision shear cut.',
          'Panel 5 (Bottom-Center): Round-brush blowout.',
          'Panel 6 (Bottom-Right · AFTER): Mirror reveal.'
        ]
      },
      trans_six_pack_2: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💄 6-Panel Bare-to-Glam Contact (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Bare clean skin.',
          'Panel 2 (Top-Center): Hair clip prep.',
          'Panel 3 (Top-Right): Serum & sponge.',
          'Panel 4 (Bottom-Left): Winged eyeliner.',
          'Panel 5 (Bottom-Center): Lip brush & gloss.',
          'Panel 6 (Bottom-Right · AFTER): Glam portrait.'
        ]
      },
      trans_six_pack_3: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '👗 6-Panel Day-to-Night Transformation (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Casual day look.',
          'Panel 2 (Top-Center): Hair unpinned.',
          'Panel 3 (Top-Right): Lip tint touch.',
          'Panel 4 (Bottom-Left): Dress zip-up.',
          'Panel 5 (Bottom-Center): Necklace clasp.',
          'Panel 6 (Bottom-Right · AFTER): Night-out glow.'
        ]
      },
      trans_six_pack_4: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🏖️ 6-Panel City to Beach Resort (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Travel linen.',
          'Panel 2 (Top-Center): Cabana unpack.',
          'Panel 3 (Top-Right): Pareo tie.',
          'Panel 4 (Bottom-Left): Pool plunge.',
          'Panel 5 (Bottom-Center): Wet hair sweep.',
          'Panel 6 (Bottom-Right · AFTER): Sunset glow.'
        ]
      },
      trans_six_pack_5: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🖋️ 6-Panel Bare Skin to Inked Art (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Bare shoulder.',
          'Panel 2 (Top-Center): Thermal stencil.',
          'Panel 3 (Top-Right): Skin stretch.',
          'Panel 4 (Bottom-Left): Needle linework.',
          'Panel 5 (Bottom-Center): Balm gloss.',
          'Panel 6 (Bottom-Right · AFTER): Mirror reveal.'
        ]
      },
      trans_six_pack_6: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🏋️\u200d♀️ 6-Panel Pre-Set to Post-Pump (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Dry arrival.',
          'Panel 2 (Top-Center): Ponytail tie.',
          'Panel 3 (Top-Right): Deadlift hinge.',
          'Panel 4 (Bottom-Left): Mid-set sweat.',
          'Panel 5 (Bottom-Center): Hair sweep.',
          'Panel 6 (Bottom-Right · AFTER): Mirror flex.'
        ]
      },
      trans_six_pack_7: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🔥 6-Panel 2-Person Barber Seduction (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Closed cape.',
          'Panel 2 (Top-Center): Chair whisper.',
          'Panel 3 (Top-Right): Chin-tilt trim.',
          'Panel 4 (Bottom-Left): Blowout toss.',
          'Panel 5 (Bottom-Center): Cape unfasten.',
          'Panel 6 (Bottom-Right · AFTER): Mirror wink.'
        ]
      },
      trans_six_pack_8: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🧖\u200d♀️ 6-Panel Spa Reset Transformation (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Tired morning.',
          'Panel 2 (Top-Center): Towel turban.',
          'Panel 3 (Top-Right): Eucalyptus steam.',
          'Panel 4 (Bottom-Left): Gua sha sculpt.',
          'Panel 5 (Bottom-Center): Serum glaze.',
          'Panel 6 (Bottom-Right · AFTER): Dewy glow.'
        ]
      },
      trans_six_pack_9: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💧 6-Panel Dry-Wet-Dry Hair Arc (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Natural dry.',
          'Panel 2 (Top-Center): Water mist.',
          'Panel 3 (Top-Right): Soaked comb-down.',
          'Panel 4 (Bottom-Left): Towel squeeze.',
          'Panel 5 (Bottom-Center): Diffuser curl.',
          'Panel 6 (Bottom-Right · AFTER): Bouncy finish.'
        ]
      },
      trans_six_pack_10: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '💋 6-Panel Couple Date Prep to Midnight (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Silk robe prep.',
          'Panel 2 (Top-Center): Dress zip.',
          'Panel 3 (Top-Right): Bistro toast.',
          'Panel 4 (Bottom-Left): Tie pull.',
          'Panel 5 (Bottom-Center): Neck whisper.',
          'Panel 6 (Bottom-Right · AFTER): Doorway close.'
        ]
      },
      trans_six_pack_11: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🖤 6-Panel Monochrome Makeover (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Uncut casual.',
          'Panel 2 (Top-Center): Misting.',
          'Panel 3 (Top-Right): Scissors.',
          'Panel 4 (Bottom-Left): Towel.',
          'Panel 5 (Bottom-Center): 3/4 profile.',
          'Panel 6 (Bottom-Right · AFTER): Editorial wink.'
        ]
      },
      trans_six_pack_12: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🌸 6-Panel Soft Natural to Bold Wing (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Clean lids.',
          'Panel 2 (Top-Center): Brow brush.',
          'Panel 3 (Top-Right): Shimmer tap.',
          'Panel 4 (Bottom-Left): Liquid wing.',
          'Panel 5 (Bottom-Center): Lash curl.',
          'Panel 6 (Bottom-Right · AFTER): Sultry gaze.'
        ]
      },
      trans_six_pack_13: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '✨ 6-Panel Flat Hair to 90s Blowout (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Flat straight.',
          'Panel 2 (Top-Center): Layer cut.',
          'Panel 3 (Top-Right): Pin-curl clips.',
          'Panel 4 (Bottom-Left): Round brush.',
          'Panel 5 (Bottom-Center): Clip drop.',
          'Panel 6 (Bottom-Right · AFTER): Voluminous bounce.'
        ]
      },
      trans_six_pack_14: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '🚿 6-Panel Rain-Soaked to Cozy Dry (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Wet rain walk.',
          'Panel 2 (Top-Center): Doorway shake.',
          'Panel 3 (Top-Right): Towel dry.',
          'Panel 4 (Bottom-Left): Oversized sweater.',
          'Panel 5 (Bottom-Center): Warm tea.',
          'Panel 6 (Bottom-Right · AFTER): Cozy smile.'
        ]
      },
      trans_six_pack_15: {
        cat: '🎞️ 6-Panel Contact (2×3)',
        label: '📸 6-Panel Before/After Split Comparison (2×3)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Front uncut.',
          'Panel 2 (Top-Center · BEFORE): Side profile.',
          'Panel 3 (Top-Right · MID): Active styling.',
          'Panel 4 (Bottom-Left · MID): Detail check.',
          'Panel 5 (Bottom-Center · AFTER): Front reveal.',
          'Panel 6 (Bottom-Right · AFTER): Side reveal.'
        ]
      },
      trans_solo_long_to_pixie_2x2: {
        cat: '💋 Solo Before → After Makeover',
        label: '✂️ Waist-Length Hair to Gamine Pixie Cut (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Long waist-length hair parted naturally before the transformation begins.',
          'Panel 2 (Top-Right · MID): Wet sectioned hair draped in a crisp salon cape as scissors take off the bulk length.',
          'Panel 3 (Bottom-Left · MID): Delicate razor feathering around the ears and nape with bare neck exposed.',
          'Panel 4 (Bottom-Right · AFTER): Confident final reveal sporting a feathery gamine pixie and glowing smile.'
        ]
      },
      trans_solo_long_to_kitty_2x2: {
        cat: '💋 Solo Before → After Makeover',
        label: '🐱 Flat Long Hair to Feathered Kitty Cut & Bangs (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Heavy unlayered one-length long hair framing the face without bangs.',
          'Panel 2 (Top-Right · MID): Barber/stylist combing front section forward and snipping lash-grazing Birkin bangs.',
          'Panel 3 (Bottom-Left · MID): Round-brush blowout lifting airy U-shaped collarbone layers.',
          'Panel 4 (Bottom-Right · AFTER): Radiant finished kitty cut bouncing effortlessly around the collarbones.'
        ]
      },
      trans_nape_taper_bob_2x2: {
        cat: '💋 Solo Before → After Makeover',
        label: '⚡ Overgrown Back Hair to Crisp Tapered Nape Bob (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Overgrown unshaped back hair covering the entire neck and upper shoulders.',
          'Panel 2 (Top-Right · MID): Upper hair pinned high with alligator clamps while right hand wraps cordless clipper barrel (rear end toward wrist, guard flat against hairline) buzzing a tapered nape.',
          'Panel 3 (Bottom-Left · MID): Right hand gripping opened folding straight razor at shank (solid blade 25°–30° flat against warm lather) while left fingertips brace clean neck skin above hairline.',
          'Panel 4 (Bottom-Right · AFTER): Crisp stacked nape-hugging bob revealed with bare neck, clean cape, and soft over-shoulder smile (zero tools).'
        ]
      },
      trans_hidden_triangle_nape_2x2: {
        cat: '💋 Solo Before → After Makeover',
        label: '🔺 Long Hair to Hidden Triangle Nape Undercut (2×2)',
        panels: [
          'Panel 1 (Top-Left · BEFORE): Smooth unclipped long back hair resting naturally past the shoulder blades.',
          'Panel 2 (Top-Right · MID): Hair gathered high into a topknot clip exposing the bare lower nape for sectioning.',
          'Panel 3 (Bottom-Left · MID): Detail trimmers carving a sharp geometric triangle undercut into the lower nape.',
          'Panel 4 (Bottom-Right · AFTER): Clean handheld mirror check admiring the crisp triangle nape undercut.'
        ]
      }
    }
  };

  const TRIPTYCH_PACKS_BY_STUDIO = {
    tattoo: {
      tat_trip_stencil_ink_reveal: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🖋️ Stencil → Fine-Line Needle → Fresh Ink Reveal (1×3)',
        panels: [
          'Panel 1 (Left): Thermal stencil transfer aligned cleanly onto prepped skin with calm anticipation.',
          'Panel 2 (Center): Macro close-up of single-needle fine-line tattooing in progress with taut skin stretch.',
          'Panel 3 (Right): Freshly wiped finished fine-line tattoo gleaming softly with soothing balm.'
        ]
      },
      tat_trip_duo_session: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🔥 2-Person: Artist Prep → Close Needle → Eye Contact (1×3)',
        panels: [
          'Panel 1 (Left): Male tattoo artist leaning in to align the stencil while holding her wrist gently.',
          'Panel 2 (Center): Intimate close-up of gloved hands tattooing fine-line ink as she bites her lip softly.',
          'Panel 3 (Right): Finished ink wipe-down with warm eye contact between artist and model.'
        ]
      }
    },
    gym: {
      gym_trip_lift_progression: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🏋️‍♀️ Setup Grip → Peak Lift → Post-Set Breath (1×3)',
        panels: [
          'Panel 1 (Left): Chalking hands and setting a focused athletic grip before the lift.',
          'Panel 2 (Center): Peak isometric exertion mid-rep with authentic posture and gym lighting.',
          'Panel 3 (Right): Post-set recovery pause catching breath with natural perspiration sheen.'
        ]
      },
      gym_trip_trainer_duo: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🔥 2-Person: Coach Cue → Assisted Rep → Fist Bump (1×3)',
        panels: [
          'Panel 1 (Left): Male coach standing beside her adjusting posture before the working set.',
          'Panel 2 (Center): Active spotted rep with coach guiding form closely.',
          'Panel 3 (Right): Post-set smile and celebratory fist bump between athlete and coach.'
        ]
      }
    },
    makeup_spa: {
      prep_trip_vanity_glow: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '💄 Hair Clip Prep → Serum Stroke → Finished Glam (1×3)',
        panels: [
          'Panel 1 (Left): Pinning front hair back with matte alligator clips at the vanity.',
          'Panel 2 (Center): Applying hydrating serum and soft brush blend under warm vanity light.',
          'Panel 3 (Right): Finished natural glam portrait with luminous skin micro-pores.'
        ]
      },
      prep_trip_mua_duo: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🔥 2-Person: Chin Tilt → Lip Brush → Mirror Check (1×3)',
        panels: [
          'Panel 1 (Left): Male MUA gently tilting her chin toward the vanity light.',
          'Panel 2 (Center): Precision lip/cheek brush stroke with close, focused proximity.',
          'Panel 3 (Right): Finished vanity reveal with a confident half-smile.'
        ]
      }
    },
    romance: {
      rom_trip_golden_date: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '💕 Forehead Rest → Whispered Laugh → Slow Embrace (1×3)',
        panels: [
          'Panel 1 (Left): Quiet forehead-to-forehead pause in warm golden-hour light.',
          'Panel 2 (Center): Mid-laugh candid moment as he brushes hair from her cheek.',
          'Panel 3 (Right): Close warm embrace with natural eye contact.'
        ]
      },
      rom_trip_bike_ride: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🏍️ Helmet Off → Wind-Swept Ride → Sunset Stop (1×3)',
        panels: [
          'Panel 1 (Left): Leaning against the parked motorcycle as sunset light hits both riders.',
          'Panel 2 (Center): Tracking shot of her holding his waist with wind-swept hair.',
          'Panel 3 (Right): Intimate roadside stop overlooking the horizon.'
        ]
      }
    },
    beach_resort: {
      beach_trip_pool_to_lounger: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🏖️ Pool Edge Dip → Wet Hair Sweep → Lounger Sun (1×3)',
        panels: [
          'Panel 1 (Left): Stepping down into clear turquoise infinity pool water.',
          'Panel 2 (Center): Sweeping wet hair back over one shoulder with glistening water droplets.',
          'Panel 3 (Right): Relaxing on a teak sun lounger in warm coastal light.'
        ]
      },
      beach_trip_couple_sunset: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🔥 2-Person: Shoreline Walk → Waist Hold → Sunset Kiss (1×3)',
        panels: [
          'Panel 1 (Left): Walking hand-in-hand along wet sunset shoreline.',
          'Panel 2 (Center): Him holding her waist in shallow surf as waves lap their ankles.',
          'Panel 3 (Right): Close golden-hour forehead-to-forehead embrace.'
        ]
      }
    },
    transformation: {
      tf_trip_before_cut_after: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '✨ Before Unstyled → Active Styling → After Reveal (1×3)',
        panels: [
          'Panel 1 (Left · BEFORE): Unstyled natural baseline look in the same room and lighting.',
          'Panel 2 (Center · PROCESS): Active scissor/brush transformation mid-session.',
          'Panel 3 (Right · AFTER): Finished transformed haircut, glam, and wardrobe reveal.'
        ]
      },
      tf_trip_duo_makeover: {
        layout: 'triptych',
        cat: '🎞️ 1×3 Triptych (3 Panels)',
        label: '🔥 2-Person: Consult → Stylist Detailing → Final Reveal (1×3)',
        panels: [
          'Panel 1 (Left · BEFORE): Stylist consulting with her on the unstyled baseline.',
          'Panel 2 (Center · PROCESS): Stylist left hand holding a flat ivory barber comb lifting clean hair section while right hand holds separate Japanese shears aligned parallel detailing fresh layers (zero fused tools).',
          'Panel 3 (Right · AFTER): Finished transformation reveal with confident pose (hands free of cutting tools).'
        ]
      }
    }
  };
  Object.keys(TRIPTYCH_PACKS_BY_STUDIO).forEach(st => {
    if (STUDIO_COLLAGE_PACKS[st]) Object.assign(STUDIO_COLLAGE_PACKS[st], TRIPTYCH_PACKS_BY_STUDIO[st]);
  });

  function getPackLayout(pack) {
    if (!pack) return '2x2';
    if (pack.layout) return pack.layout;
    if (Array.isArray(pack.panels) && pack.panels.length === 6) return '2x3';
    if (Array.isArray(pack.panels) && pack.panels.length === 3) return 'triptych';
    return '2x2';
  }

  function getPackOverrides(studio, packKey) {
    const pack = STUDIO_COLLAGE_PACKS[studio]?.[packKey];
    if (!pack) return { hasPlacement: false };
    const txt = (pack.label + ' ' + (pack.panels || []).join(' ')).toLowerCase();
    const hasPlacement = studio === 'tattoo' && /\b(behind-the-ear|behind the ear|jawline|nape|collarbone|clavicle|wrist|forearm|ribcage|ribs|ankle|spine|shoulder blade|hip)\b/.test(txt);
    return { hasPlacement };
  }

  function getBustFramingClause(hideBust) {
    if (hideBust) {
      return 'MODEST / ABOVE-COLLARBONE CROP: Frame every panel conservatively above the collarbones or keep the upper chest modestly covered with high-coverage neckline styling, avoiding cleavage or lower-bust exposure.';
    }
    return 'UPPER-TORSO & BUST FRAMING: Frame every panel with natural medium chest-up / waist-up proportions (never tight chin-only crops) so the subject\'s upper torso, bust silhouette, and garment neckline remain clearly visible and naturally rendered inside every panel.';
  }

  function getBustNegatives(hideBust) {
    return hideBust
      ? ['cleavage', 'low-cut neckline', 'plunging chest view', 'exposed bust']
      : [];
  }

  function getContinuityLockClause(lockHair = true, lockOutfit = true) {
    const lockParts = ['exact same subject identity, body size, weight, build, height, and proportions'];
    if (lockHair) lockParts.push('exact same selected haircut across all panels');
    if (lockOutfit) lockParts.push('exact same outfit/garment across all panels');
    lockParts.push('consistent room/lighting');
    const varyParts = ['pose', 'framing', 'expression'];
    if (!lockHair) varyParts.push('subtle hair styling');
    if (!lockOutfit) varyParts.push('outfit/wardrobe variations');
    return `CONTINUITY LOCK: Maintain ${lockParts.join(', ')}—only ${varyParts.join(', ')} change per panel (zero slimming or physique drift between frames). Render every panel as an authentic unretouched 35mm documentary photograph with shallow depth-of-field bokeh, non-cloned varied background details across panels, thin clean dark divider borders, natural micro-pore skin texture, and strict per-panel single-tool hand clarity (never glossy HDR quadrant sheen or copy-pasted backgrounds).`;
  }

  const COLLAGE_UPLOADED_HAIRS = {
    keep: { label: 'Keep Selected Haircut (From Hair tab)', hairLabel: '', hairDesc: '' },
    butterfly: {
      label: '🦋 Feathered Butterfly Wolf Cut with Wispy Curtain Bangs',
      hairLabel: 'Feathered butterfly wolf cut with wispy curtain bangs',
      hairDesc: 'layered feathered butterfly wolf cut falling just past the collarbones with airy face-framing curtain bangs, lifted crown volume, and soft outward-flipped ends'
    },
    collarbone_shag: {
      label: '🐺 Soft Layered Collarbone Shag with Parted Curtain',
      hairLabel: 'Soft layered collarbone shag with parted face-framing curtain',
      hairDesc: 'softly layered collarbone-length shag with natural parted face-framing bangs, effortless bedroom texture, and feathered ends'
    },
    feathered_90s: {
      label: '🌸 Voluminous 90s Feathered Shoulder Cut',
      hairLabel: 'Voluminous 90s feathered shoulder cut with brow-skimming curtain bangs',
      hairDesc: 'voluminous 90s feathered shoulder-length cut with brow-skimming side-swept curtain bangs, glossy blowout bounce, and curved ends'
    },
    cheekbone_wolf: {
      label: '✨ Wispy Cheekbone-Framing Wolf Cut',
      hairLabel: 'Wispy cheekbone-framing wolf cut with flipped collarbone ends',
      hairDesc: 'wispy cheekbone-framing wolf cut with soft parted bangs and subtly flipped collarbone-length layered ends'
    },
    korean_butterfly: {
      label: '🌿 Airy Korean Butterfly Layers with Split Fringe',
      hairLabel: 'Airy Korean butterfly layers with soft split curtain fringe',
      hairDesc: 'airy Korean butterfly cut with lightweight crown volume, soft split curtain fringe, and bouncy face-framing cheek layers'
    },
    bedroom_tousled: {
      label: '🛏️ Undone Bedroom-Tousled Collarbone Layers',
      hairLabel: 'Undone bedroom-tousled collarbone layers with temple wisps',
      hairDesc: 'undone bedroom-tousled collarbone-length layers with delicate temple wisps and natural effortless movement'
    },
    sideswept_collarbone: {
      label: '💫 Deep Side-Swept Feathered Collarbone Cut',
      hairLabel: 'Deep side-swept feathered collarbone cut with lifted root',
      hairDesc: 'deep side-swept feathered collarbone cut with lifted root volume and soft cascading cheek layers'
    },
    v_layered: {
      label: '🌙 Medium V-Layered Cut with Cheek Curtain',
      hairLabel: 'Medium-length V-layered cut with soft parted cheek curtain',
      hairDesc: 'medium-length V-layered cut with soft parted cheek-grazing curtain layers and silky feathered tips'
    },
    italian_bob: {
      label: '🇮🇹 Plush Italian Bob with Deep Side Part',
      hairLabel: 'Italian bob with airy flipped-under ends and deep side part',
      hairDesc: 'plush jaw-to-neck Italian bob with a deep off-center part, airy root volume, and softly beveled flipped-under ends'
    },
    bixie_cut: {
      label: '✂️ Feathery Bixie (Bob-Pixie Hybrid)',
      hairLabel: 'Bixie cut (bob-pixie hybrid) with feathery ear-tuck tendrils',
      hairDesc: 'textured bixie bob-pixie hybrid with choppy crown layers, soft nape tapering, and feathery ear-tuck tendrils'
    },
    kitty_cut: {
      label: '🐱 Collarbone Kitty Cut with Birkin Bangs',
      hairLabel: 'Kitty cut — collarbone-grazing cat-eye layers with Birkin bangs',
      hairDesc: 'sleek collarbone-length kitty cut with soft U-shaped face-framing layers and wispy lash-grazing Birkin bangs'
    },
    glass_bob: {
      label: '💎 Wet-Look Slicked-Back Glass Bob',
      hairLabel: 'Wet-look slicked-back glass bob with tucked ears',
      hairDesc: 'high-fashion wet-look slicked-back chin-length bob tucked cleanly behind both ears with sharp architectural lines'
    },
    snatched_pony: {
      label: '🎀 High Snatched Sleek Wrap Ponytail',
      hairLabel: 'High snatched Ariana-style sleek wrap ponytail',
      hairDesc: 'ultra-high snatched sleek ponytail positioned at the crown with a hair-wrapped base and fluid swing'
    },
    dutch_braids: {
      label: '🖤 Twin Dutch Boxer Braids',
      hairLabel: 'Twin Dutch boxer braids cleanly parted down the center',
      hairDesc: 'crisp twin Dutch boxer braids woven tightly along the scalp from hairline to nape with clean center parting'
    },
    stacked_nape_bob: {
      label: '✂️ Inverted Stacked Bob with Tapered Nape',
      hairLabel: 'Inverted stacked A-line bob with tapered nape undercut',
      hairDesc: 'sharp inverted stacked A-line bob with graduated crown layers curving down into a close-tapered buzzed nape undercut'
    },
    triangle_nape_undercut: {
      label: '🔺 Geometric Triangle Nape Undercut',
      hairLabel: 'Geometric triangle nape undercut beneath sleek long hair',
      hairDesc: 'sleek hair concealing a crisp shaved triangle geometric undercut carved cleanly at the lower nape'
    }
  };

  const COLLAGE_UPLOADED_OUTFITS = {
    keep: { label: 'Keep Selected Outfit (From Wardrobe tab)', outfitDesc: '' },
    charcoal_zip: {
      label: '🖤 Charcoal Pinstripe Zip-Front Top',
      outfitDesc: 'sleeveless charcoal-grey pinstripe zip-front top with fitted waist and subtle collar'
    },
    brown_romper: {
      label: '🤎 Dark-Brown Ribbed Button-Front Romper',
      outfitDesc: 'fitted dark-brown ribbed sleeveless scoop-neck button-front romper'
    },
    navy_polkadot: {
      label: '💙 Navy Polka-Dot Puff-Sleeve Dress',
      outfitDesc: 'navy-blue white polka-dot puff-sleeve button-front casual dress'
    },
    black_zip: {
      label: '🖤 Fitted Black Sleeveless Zip-Front Top',
      outfitDesc: 'fitted black sleeveless zip-front top with deep V-neckline'
    },
    pastel_cardigan: {
      label: '🌸 Cropped Ribbed Button-Up Cardigan',
      outfitDesc: 'soft pastel cropped ribbed button-up cardigan slightly unbuttoned at the collarbone'
    },
    offshoulder_tee: {
      label: '🩶 Oversized Off-Shoulder Lounge Tee',
      outfitDesc: 'relaxed oversized heather-grey off-the-shoulder cotton lounge tee'
    },
    white_tank_denim: {
      label: '🤍 White Ribbed Tank & Vintage Blue Denim',
      outfitDesc: 'fitted white ribbed scoop-neck tank top paired with high-waisted vintage blue denim'
    },
    satin_slip: {
      label: '🌙 Champagne Satin Slip Camisole',
      outfitDesc: 'delicate champagne-toned satin spaghetti-strap slip camisole'
    },
    white_shirt: {
      label: '☀️ Unbuttoned Crisp White Poplin Shirt',
      outfitDesc: 'relaxed crisp white cotton button-down shirt worn half-unbuttoned with rolled sleeves'
    },
    espresso_bodysuit: {
      label: '🔥 Espresso Scoop-Neck Bodysuit',
      outfitDesc: 'sleek espresso-brown scoop-neck sleeveless bodysuit'
    },
    charcoal_blazer: {
      label: '🖤 Oversized Charcoal Blazer Dress',
      outfitDesc: 'sharp tailored oversized charcoal wool blazer worn as a structured mini dress with satin lapels'
    },
    moto_babytee: {
      label: '🏍️ Vintage Moto Jacket & White Baby Tee',
      outfitDesc: 'worn-in distressed black leather moto jacket draped over a fitted white cotton baby tee'
    },
    champagne_slip: {
      label: '✨ Liquid Gold Bias-Cut Satin Slip',
      outfitDesc: 'fluid champagne-gold bias-cut satin slip dress with delicate spaghetti straps and soft cowl neckline'
    },
    pinstripe_vest: {
      label: '👔 Tailored Charcoal Pinstripe Suiting Vest',
      outfitDesc: 'fitted sleeveless charcoal pinstripe suiting vest buttoned cleanly over bare shoulders'
    },
    sand_linen: {
      label: '🏖️ Sand-Beige Washed Linen Button-Down',
      outfitDesc: 'effortless sand-beige washed-linen button-down shirt worn half-tucked with rolled cuffs'
    },
    velvet_corset: {
      label: '🍷 Deep Burgundy Velvet Corset Bodice',
      outfitDesc: 'deep burgundy velvet corset-bodice top with structured boning and delicate shoulder straps'
    }
  };

  const COLLAGE_UPLOADED_GLASSES = {
    keep: { label: 'Keep Selected Accessories (From Styling tab)', glassesDesc: '' },
    clear_frames: { label: '👓 Thin Clear-Frame Glasses', glassesDesc: 'thin clear-frame optical glasses' },
    tortoise_frames: { label: '🕶️ Tortoiseshell Optical Frames', glassesDesc: 'lightweight tortoiseshell optical glasses' },
    wire_gold: { label: '✨ Thin Gold-Wire Round Glasses', glassesDesc: 'delicate thin gold-wire round optical glasses' },
    none: { label: '🚫 No Glasses (Clear Face)', glassesDesc: 'strictly zero eyeglasses or sunglasses' }
  };

  function resolveOverlapFlags(overlapSpec) {
    if (overlapSpec && typeof overlapSpec === 'object') {
      return {
        hair: !!overlapSpec.hair,
        outfit: !!overlapSpec.outfit,
        glasses: !!overlapSpec.glasses
      };
    }
    const b = !!overlapSpec;
    return { hair: b, outfit: b, glasses: b };
  }

  function getOverlapLookClause(overlapSpec, hairKey = 'butterfly', outfitKey = 'charcoal_zip', glassesKey = 'clear_frames') {
    const flags = resolveOverlapFlags(overlapSpec);
    if (!flags.hair && !flags.outfit && !flags.glasses) return '';
    const hObj = (flags.hair && hairKey && hairKey !== 'keep') ? COLLAGE_UPLOADED_HAIRS[hairKey] : null;
    const oObj = (flags.outfit && outfitKey && outfitKey !== 'keep') ? COLLAGE_UPLOADED_OUTFITS[outfitKey] : null;
    const gObj = (flags.glasses && glassesKey && glassesKey !== 'keep') ? COLLAGE_UPLOADED_GLASSES[glassesKey] : null;
    const parts = [];
    if (hObj) parts.push(`haircut: ${hObj.hairLabel} (${hObj.hairDesc})`);
    if (oObj) parts.push(`outfit: ${oObj.outfitDesc}`);
    if (gObj) parts.push(`eyewear: ${gObj.glassesDesc}`);
    return parts.length ? `PREDEFINED COLLAGE LOOK OVERLAP: Apply ${parts.join('; ')}.` : '';
  }

  function getOverlapOverrides(overlapSpec, hairKey = 'butterfly', outfitKey = 'charcoal_zip', glassesKey = 'clear_frames') {
    const flags = resolveOverlapFlags(overlapSpec);
    if (!flags.hair && !flags.outfit && !flags.glasses) return { hairLabel: '', hairDesc: '', outfitDesc: '', glassesDesc: '' };
    const hObj = (flags.hair && hairKey && hairKey !== 'keep') ? COLLAGE_UPLOADED_HAIRS[hairKey] : null;
    const oObj = (flags.outfit && outfitKey && outfitKey !== 'keep') ? COLLAGE_UPLOADED_OUTFITS[outfitKey] : null;
    const gObj = (flags.glasses && glassesKey && glassesKey !== 'keep') ? COLLAGE_UPLOADED_GLASSES[glassesKey] : null;
    return {
      hairLabel: hObj?.hairLabel || '',
      hairDesc: hObj?.hairDesc || '',
      outfitDesc: oObj?.outfitDesc || '',
      glassesDesc: gObj?.glassesDesc || ''
    };
  }

  function isTwoPersonPack(studio, packKey) {
    if (studio === 'romance') return true;
    const pack = STUDIO_COLLAGE_PACKS[studio]?.[packKey];
    if (!pack) return false;
    if ((pack.cat || '').includes('2-Person')) return true;
    const txt = (pack.label + ' ' + (pack.panels || []).join(' ')).toLowerCase();
    return /\b(partner|trainer|tattoo artist|artist|makeup artist|mua|barber|coach|therapist|couple)\b/.test(txt);
  }

  function getResolvedPanels(studio, packKey, gridLayout = '2x2') {
    const pack = STUDIO_COLLAGE_PACKS[studio]?.[packKey];
    if (!pack || !Array.isArray(pack.panels)) return [];
    const count = GRID_LAYOUTS.find(g => g.id === gridLayout)?.count || 4;
    if (gridLayout !== '2x3' || pack.panels.length >= 6) {
      return pack.panels.slice(0, count);
    }
    const twoP = isTwoPersonPack(studio, packKey);
    const extrasByStudio = {
      tattoo: twoP
        ? [
            'Panel 5 (Bottom-Center): Tattoo artist smoothing soothing balm gently across the fresh ink while holding warm eye contact.',
            'Panel 6 (Bottom-Right): Standing close together in front of the studio mirror admiring the finished tattoo with a coy half-smile.'
          ]
        : [
            'Panel 5 (Bottom-Center): Tight 100mm macro angle highlighting single-needle linework, micro-stippling, and natural skin pores.',
            'Panel 6 (Bottom-Right): Candid closing portrait admiring the finished tattoo placement in calm editorial poise.'
          ],
      makeup_spa: twoP
        ? [
            'Panel 5 (Bottom-Center): Male MUA sweeping luminous shimmer polish across her bare collarbone while brushing loose hair strands aside.',
            'Panel 6 (Bottom-Right): Checking the finished glossy look together in the glowing vanity mirror with a coy wink.'
          ]
        : [
            'Panel 5 (Bottom-Center): Resting fingertips lightly along her collarbone in soft backlit vanity glow.',
            'Panel 6 (Bottom-Right): Poised medium chest-up closing portrait showcasing the luminous finished glam.'
          ],
      romance: [
        'Panel 5 (Bottom-Center): Leaning in close forehead-to-temple with his hand resting steadily at her waist.',
        'Panel 6 (Bottom-Right): Intimate late-evening close-up sharing a soft parted-lip smile under warm bokeh.'
      ],
      beach_resort: twoP
        ? [
            'Panel 5 (Bottom-Center): Partner sweeping wet hair off her bare neck and resting a steady hand on her waist.',
            'Panel 6 (Bottom-Right): Sun-kissed close two-shot sharing a parted-lip smile against ocean twilight.'
          ]
        : [
            'Panel 5 (Bottom-Center): Sweeping salt-misted hair over one bare shoulder in golden sunlight.',
            'Panel 6 (Bottom-Right): Radiant poolside closing portrait with dewy sun-warmed skin.'
          ],
      transformation: twoP
        ? [
            'Panel 5 (Bottom-Center): Stylist/partner making final hairline and collar adjustments in the mirror.',
            'Panel 6 (Bottom-Right): Dramatic finished AFTER reveal standing close together with a confident wink.'
          ]
        : [
            'Panel 5 (Bottom-Center): 3/4 side-angle AFTER comparison highlighting the transformed silhouette.',
            'Panel 6 (Bottom-Right): Dramatic finished AFTER portrait with a poised half-smile.'
          ],
      gym: twoP
        ? [
            'Panel 5 (Bottom-Center): Trainer/partner gently sweeping damp hair off her neck and steadying her shoulders between sets.',
            'Panel 6 (Bottom-Right): Standing close together in front of the gym mirror with a confident post-set half-smile.'
          ]
        : [
            'Panel 5 (Bottom-Center): Mid-recovery hydration and towel pause catching natural dewy sheen across collarbones.',
            'Panel 6 (Bottom-Right): Accomplished post-workout closing portrait in fitted activewear.'
          ]
    };
    const extras = extrasByStudio[studio] || [
      'Panel 5 (Bottom-Center): Close candid transitional moment maintaining identical styling and setting.',
      'Panel 6 (Bottom-Right): Poised closing portrait completing the 6-frame visual story.'
    ];
    return [...pack.panels.slice(0, 4), ...extras].slice(0, 6);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const studioCatState = {};
  const studioSearchState = {};

  function renderStudioCollageCard(opts) {
    const {
      studio,
      gridLayout = '2x2',
      packKey,
      hideBust = false,
      lockHair = true,
      lockOutfit = true,
      overlapLook = false,
      overlapHair,
      overlapOutfit,
      overlapGlasses,
      hairKey = 'butterfly',
      outfitKey = 'charcoal_zip',
      glassesKey = 'clear_frames',
      onChange
    } = opts || {};
    const useOverlapHair = overlapHair !== undefined ? !!overlapHair : !!overlapLook;
    const useOverlapOutfit = overlapOutfit !== undefined ? !!overlapOutfit : !!overlapLook;
    const useOverlapGlasses = overlapGlasses !== undefined ? !!overlapGlasses : !!overlapLook;
    const anyOverlap = useOverlapHair || useOverlapOutfit || useOverlapGlasses;
    const allPacks = STUDIO_COLLAGE_PACKS[studio] || {};
    const packs = {};
    Object.keys(allPacks).forEach(k => {
      const pLayout = getPackLayout(allPacks[k]);
      const matches = (gridLayout === '2x3')
        ? pLayout === '2x3'
        : (gridLayout === 'triptych')
          ? pLayout === 'triptych'
          : (pLayout === '2x2' || pLayout === 'set');
      if (matches) packs[k] = allPacks[k];
    });
    const packKeys = Object.keys(packs);
    const activePackKey = (packKey && packs[packKey]) ? packKey : (packKeys[0] || '');
    const activePack = packs[activePackKey];

    const cats = [];
    const byCat = {};
    packKeys.forEach(k => {
      const c = packs[k].cat || 'Collage Packs';
      if (!byCat[c]) { byCat[c] = []; cats.push(c); }
      byCat[c].push(k);
    });
    const activePackCat = activePack ? (activePack.cat || 'Collage Packs') : (cats[0] || '__all__');
    if (!studioCatState[studio]) {
      studioCatState[studio] = activePackCat;
    } else if (studioCatState[studio] !== '__all__' && !byCat[studioCatState[studio]]) {
      studioCatState[studio] = activePackCat;
    } else if (studioCatState[studio] !== '__all__' && activePackKey && packs[activePackKey]?.cat !== studioCatState[studio]) {
      studioCatState[studio] = activePackCat;
    }
    const curCat = studioCatState[studio];
    const curSearch = studioSearchState[studio] || '';
    const filteredKeys = (curCat === '__all__' || !byCat[curCat]) ? packKeys : byCat[curCat];
    const buildPackSelectHtml = (qRaw) => {
      const q = (qRaw || '').trim().toLowerCase();
      if (!q) {
        return curCat === '__all__'
          ? cats.map(c => `<optgroup label="${escapeHtml(c)}">${byCat[c].map(k => `<option value="${k}" ${k === activePackKey ? 'selected' : ''}>${escapeHtml(packs[k].label)}</option>`).join('')}</optgroup>`).join('')
          : filteredKeys.map(k => `<option value="${k}" ${k === activePackKey ? 'selected' : ''}>${escapeHtml(packs[k].label)}</option>`).join('');
      }
      const matched = cats.map(c => ({
        c,
        keys: byCat[c].filter(k => packs[k].label.toLowerCase().includes(q) || k.toLowerCase().includes(q) || (packs[k].panels || []).some(p => p.toLowerCase().includes(q)))
      })).filter(g => g.keys.length > 0);
      if (!matched.length) {
        return `<option value="" disabled selected>No packs matching "${escapeHtml(q)}"</option>`;
      }
      const hasActive = matched.some(g => g.keys.includes(activePackKey));
      const total = matched.reduce((acc, g) => acc + g.keys.length, 0);
      const placeholder = hasActive ? '' : `<option value="" disabled selected>🔍 ${total} matching pack${total === 1 ? '' : 's'} — select one…</option>`;
      return placeholder + matched.map(g => `<optgroup label="${escapeHtml(g.c)} (${g.keys.length})">${g.keys.map(k => `<option value="${k}" ${k === activePackKey ? 'selected' : ''}>${escapeHtml(packs[k].label)}</option>`).join('')}</optgroup>`).join('');
    };

    const card = document.createElement('div');
    card.className = 'collage-director-card';
    card.innerHTML = `
      <div class="collage-director-header">
        <div class="collage-director-title-group">
          <span class="collage-director-badge">🧩 Collage &amp; Grid Director</span>
          <h4 class="collage-director-title">Tailor-Made ${escapeHtml(studio.replace('_', ' & ').toUpperCase())} Collage</h4>
          <p class="collage-director-subtitle">Choose your grid layout, filter by category, and pick a collage pack.</p>
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${GRID_LAYOUTS.map(g => `<button type="button" class="btn btn-small ${gridLayout === g.id ? 'btn-primary' : 'btn-secondary'} atelier-grid-btn" data-grid="${g.id}">${escapeHtml(g.label)}</button>`).join('')}
      </div>
      ${packKeys.length ? `
        <div class="collage-preset-bar" style="margin-bottom:8px;">
          <label for="studioCollageCatSel">Category Filter:</label>
          <div class="select-wrap">
            <select id="studioCollageCatSel" class="director-preset-select" aria-label="Collage Category Filter">
              ${cats.map(c => `<option value="${escapeHtml(c)}" ${c === curCat ? 'selected' : ''}>${escapeHtml(c)} (${byCat[c].length})</option>`).join('')}
              <option value="__all__" ${curCat === '__all__' ? 'selected' : ''}>📋 Show All (${packKeys.length})</option>
            </select>
          </div>
        </div>
        <div class="collage-preset-bar">
          <label>Collage Pack:</label>
          <div class="custom-select" id="studioCollageCustomSel" style="flex:1 1 260px;min-width:0;">
            <button type="button" class="select-trigger" aria-expanded="false">
              <span class="current">${escapeHtml(activePack?.label || 'Choose collage pack…')}</span>
              <span class="chevron">⌄</span>
            </button>
            <div class="select-menu">
              <input class="select-search" type="search" placeholder="Search ${packKeys.length} collage packs…" aria-label="Search Collage Packs">
              <div class="option-list">
                ${(curCat === '__all__' ? cats : [curCat]).filter(c => byCat[c]?.length).map(c => `
                  <div class="option-group">${escapeHtml(c)}</div>
                  ${byCat[c].map(k => `<button type="button" class="option ${k === activePackKey ? 'selected' : ''}" data-pack="${k}"><span class="choice-title">${escapeHtml(packs[k].label)}</span></button>`).join('')}
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      ` : ''}
      <div class="collage-lock-toggles" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding:8px 10px;border-radius:var(--radius-sm);font-size:12px;">
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="studioCollageLockHairChk" ${lockHair ? 'checked' : ''}>
          <span>💇‍♀️ Same Haircut Across All Panels</span>
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="studioCollageLockOutfitChk" ${lockOutfit ? 'checked' : ''}>
          <span>👗 Same Outfit Across All Panels</span>
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="studioCollageOverlapHairChk" ${useOverlapHair ? 'checked' : ''}>
          <span>✂️ Override Haircut</span>
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="studioCollageOverlapOutfitChk" ${useOverlapOutfit ? 'checked' : ''}>
          <span>👗 Override Outfit</span>
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="studioCollageOverlapGlassesChk" ${useOverlapGlasses ? 'checked' : ''}>
          <span>👓 Override Glasses</span>
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="studioCollageHideBustChk" ${hideBust ? 'checked' : ''}>
          <span>🚫 Hide Bust / Modest Above-Collarbone Crop</span>
        </label>
      </div>
      ${anyOverlap ? `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;">
          ${useOverlapHair ? `
          <div>
            <label for="studioCollageUploadedHairSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Uploaded Haircut:</label>
            <div class="select-wrap">
              <select id="studioCollageUploadedHairSel" class="director-preset-select" aria-label="Uploaded Collage Haircut">
                ${Object.entries(COLLAGE_UPLOADED_HAIRS).map(([k, v]) => `<option value="${k}" ${hairKey === k ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
              </select>
            </div>
          </div>` : ''}
          ${useOverlapOutfit ? `
          <div>
            <label for="studioCollageUploadedOutfitSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Uploaded Outfit:</label>
            <div class="select-wrap">
              <select id="studioCollageUploadedOutfitSel" class="director-preset-select" aria-label="Uploaded Collage Outfit">
                ${Object.entries(COLLAGE_UPLOADED_OUTFITS).map(([k, v]) => `<option value="${k}" ${outfitKey === k ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
              </select>
            </div>
          </div>` : ''}
          ${useOverlapGlasses ? `
          <div>
            <label for="studioCollageUploadedGlassesSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Glasses / Eyewear:</label>
            <div class="select-wrap">
              <select id="studioCollageUploadedGlassesSel" class="director-preset-select" aria-label="Uploaded Collage Glasses">
                ${Object.entries(COLLAGE_UPLOADED_GLASSES).map(([k, v]) => `<option value="${k}" ${glassesKey === k ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
              </select>
            </div>
          </div>` : ''}
        </div>
      ` : ''}
      ${activePack ? `
        <div class="quadrant-desc" style="margin-top:8px;line-height:1.45;">
          ${getResolvedPanels(studio, activePackKey, gridLayout).map(p => `<div>• ${escapeHtml(p)}</div>`).join('')}
        </div>
      ` : ''}
    `;

    const emitChange = (patch) => {
      if (typeof onChange === 'function') {
        const merged = Object.assign({
          gridLayout,
          packKey: activePackKey,
          hideBust,
          lockHair,
          lockOutfit,
          overlapHair: useOverlapHair,
          overlapOutfit: useOverlapOutfit,
          overlapGlasses: useOverlapGlasses,
          overlapLook: anyOverlap,
          hairKey,
          outfitKey,
          glassesKey
        }, patch || {});
        merged.overlapLook = !!(merged.overlapHair || merged.overlapOutfit || merged.overlapGlasses);
        onChange(merged);
      }
    };

    card.querySelectorAll('.atelier-grid-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextGrid = btn.dataset.grid;
        const nextKeys = Object.keys(allPacks).filter(k => {
          const pLayout = getPackLayout(allPacks[k]);
          return (nextGrid === '2x3') ? pLayout === '2x3' : (nextGrid === 'triptych') ? pLayout === 'triptych' : (pLayout === '2x2' || pLayout === 'set');
        });
        const nextPack = nextKeys.includes(activePackKey) ? activePackKey : (nextKeys[0] || activePackKey);
        emitChange({ gridLayout: nextGrid, packKey: nextPack });
      });
    });
    const catSel = card.querySelector('#studioCollageCatSel');
    if (catSel) {
      catSel.addEventListener('change', e => {
        const nextCat = e.target.value;
        studioCatState[studio] = nextCat;
        const nextList = (nextCat === '__all__' || !byCat[nextCat]) ? packKeys : byCat[nextCat];
        const nextPack = nextList.includes(activePackKey) ? activePackKey : (nextList[0] || activePackKey);
        emitChange({ packKey: nextPack });
      });
    }
    const customSel = card.querySelector('#studioCollageCustomSel');
    if (customSel) {
      const trig = customSel.querySelector('.select-trigger');
      const sInp = customSel.querySelector('.select-search');
      const optBtns = Array.from(customSel.querySelectorAll('.option[data-pack]'));
      const grpEls = Array.from(customSel.querySelectorAll('.option-group'));
      trig?.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !customSel.classList.contains('open');
        document.querySelectorAll('.custom-select.open').forEach(c => { c.classList.remove('open'); c.querySelector('.select-trigger')?.setAttribute('aria-expanded', 'false'); });
        if (willOpen) {
          customSel.classList.add('open');
          trig.setAttribute('aria-expanded', 'true');
          if (sInp) { sInp.value = ''; optBtns.forEach(b => b.style.display = ''); grpEls.forEach(g => g.style.display = ''); setTimeout(() => sInp.focus(), 20); }
        }
      });
      sInp?.addEventListener('click', e => e.stopPropagation());
      sInp?.addEventListener('input', () => {
        const q = (sInp.value || '').trim().toLowerCase();
        optBtns.forEach(b => {
          const k = b.dataset.pack;
          const p = packs[k];
          const hit = !q || (p?.label || '').toLowerCase().includes(q) || k.toLowerCase().includes(q) || (p?.panels || []).some(x => x.toLowerCase().includes(q));
          b.style.display = hit ? '' : 'none';
        });
        grpEls.forEach(g => {
          let el = g.nextElementSibling;
          let anyVis = false;
          while (el && !el.classList.contains('option-group')) {
            if (el.style.display !== 'none') anyVis = true;
            el = el.nextElementSibling;
          }
          g.style.display = anyVis ? '' : 'none';
        });
      });
      optBtns.forEach(b => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          customSel.classList.remove('open');
          trig?.setAttribute('aria-expanded', 'false');
          emitChange({ packKey: b.dataset.pack });
        });
      });
    }
    card.querySelector('#studioCollageLockHairChk')?.addEventListener('change', e => emitChange({ lockHair: !!e.target.checked }));
    card.querySelector('#studioCollageLockOutfitChk')?.addEventListener('change', e => emitChange({ lockOutfit: !!e.target.checked }));
    card.querySelector('#studioCollageOverlapHairChk')?.addEventListener('change', e => emitChange({ overlapHair: !!e.target.checked }));
    card.querySelector('#studioCollageOverlapOutfitChk')?.addEventListener('change', e => emitChange({ overlapOutfit: !!e.target.checked }));
    card.querySelector('#studioCollageOverlapGlassesChk')?.addEventListener('change', e => emitChange({ overlapGlasses: !!e.target.checked }));
    card.querySelector('#studioCollageUploadedHairSel')?.addEventListener('change', e => emitChange({ hairKey: e.target.value }));
    card.querySelector('#studioCollageUploadedOutfitSel')?.addEventListener('change', e => emitChange({ outfitKey: e.target.value }));
    card.querySelector('#studioCollageUploadedGlassesSel')?.addEventListener('change', e => emitChange({ glassesKey: e.target.value }));
    card.querySelector('#studioCollageHideBustChk')?.addEventListener('change', e => emitChange({ hideBust: !!e.target.checked }));
    return card;
  }

  window.AfterglowCollages = {
    GRID_LAYOUTS,
    STUDIO_COLLAGE_PACKS,
    COLLAGE_UPLOADED_HAIRS,
    COLLAGE_UPLOADED_OUTFITS,
    COLLAGE_UPLOADED_GLASSES,
    getBustFramingClause,
    getBustNegatives,
    getContinuityLockClause,
    getOverlapLookClause,
    getOverlapOverrides,
    isTwoPersonPack,
    getPackLayout,
    getPackOverrides,
    getResolvedPanels,
    renderStudioCollageCard
  };
})();
