/* ==========================================================================
   AFTERGLOW SHARED COLLAGE REGISTRY (js/shared-collages.js)
   ========================================================================== */
(function () {
  'use strict';

  const GRID_LAYOUTS = [
    { id: '2x2', label: '2×2 Grid (4 Panels)', short: '2×2 (4)', count: 4 },
    { id: '2x3', label: '2×3 Sheet (6 Panels)', short: '2×3 (6)', count: 6 },
    { id: '3x3', label: '3×3 Sheet (9 Panels)', short: '3×3 (9)', count: 9 },
    { id: 'triptych', label: '1×3 Triptych (3 Panels)', short: '1×3 (3)', count: 3 },
    { id: 'hero_insets', label: '1 Hero + 3 Insets (4)', short: 'Hero+3 (4)', count: 4 },
    { id: 'set', label: '4 Separate Shots', short: '4 Set', count: 4 }
  ];

  const LAYOUT_POSITIONS = {
    '2x2': ['Top-Left', 'Top-Right', 'Bottom-Left', 'Bottom-Right'],
    'set': ['Shot 1', 'Shot 2', 'Shot 3', 'Shot 4'],
    '2x3': ['Top-Left', 'Top-Center', 'Top-Right', 'Bottom-Left', 'Bottom-Center', 'Bottom-Right'],
    '3x3': [
      'Row 1 · Left', 'Row 1 · Center', 'Row 1 · Right',
      'Row 2 · Left', 'Row 2 · Center', 'Row 2 · Right',
      'Row 3 · Left', 'Row 3 · Center', 'Row 3 · Right'
    ],
    'triptych': ['Left', 'Center', 'Right'],
    'hero_insets': ['Hero Main', 'Inset 1', 'Inset 2', 'Inset 3']
  };

  function getPanelPositions(gridLayout = '2x2') {
    return LAYOUT_POSITIONS[gridLayout] || LAYOUT_POSITIONS['2x2'];
  }

  function getPanelCount(gridLayout = '2x2') {
    return GRID_LAYOUTS.find(g => g.id === gridLayout)?.count || 4;
  }

  function getPanelPrefix(index, gridLayout = '2x2') {
    const pos = getPanelPositions(gridLayout);
    return `Panel ${index + 1} (${pos[index] || 'Frame ' + (index + 1)}): `;
  }

  function stripPanelPrefix(str) {
    return String(str || '')
      .replace(/^\s*(?:•\s*)?(?:PANEL|Panel|FRAME|Frame)\s*\d+\s*(?:\([^)]*\))?\s*:\s*/i, '')
      .trim();
  }

  const PFX = {
    4: ['Panel 1 (Top-Left): ', 'Panel 2 (Top-Right): ', 'Panel 3 (Bottom-Left): ', 'Panel 4 (Bottom-Right): '],
    6: ['Panel 1 (Top-Left): ', 'Panel 2 (Top-Center): ', 'Panel 3 (Top-Right): ', 'Panel 4 (Bottom-Left): ', 'Panel 5 (Bottom-Center): ', 'Panel 6 (Bottom-Right): '],
    3: ['Panel 1 (Left): ', 'Panel 2 (Center): ', 'Panel 3 (Right): ']
  };

  function expandCollageRegistry(raw) {
    const out = {};
    for (const [studio, cats] of Object.entries(raw)) {
      const sOut = out[studio] = {};
      for (const [cat, list] of Object.entries(cats)) {
        for (const [key, label, panels, layout, isRaw] of list) {
          const pfx = !isRaw && PFX[panels.length];
          const obj = { cat, label, panels: pfx ? panels.map((p, i) => pfx[i] + p) : panels };
          if (layout) obj.layout = layout;
          sOut[key] = obj;
        }
      }
    }
    return out;
  }

  const STUDIO_COLLAGE_PACKS = expandCollageRegistry({
  tattoo: {
    "💋 Solo Editorial, Detail & Seductive": [
      ["tattoo_macro_context","🖋️ 100mm Macro Ink + Context (2×2)",["Extreme macro 100mm f/2.8 focus on single-needle linework, micro-stippling, and natural skin pores.","Low raking sidelight angle highlighting natural skin curvature and tactile dermal integration.","Medium chest-up / torso crop revealing the draped garment edge, posture, and anatomical placement context.","Candid portrait crop showing the model admiring the finished tattoo in calm editorial poise."]],
      ["tattoo_spine_backless","🗡️ Open Spine & Backless Reveal (2×2)",["Over-the-shoulder three-quarter back view revealing the full spine/scapula placement cleanly.","Tight macro on delicate ink shading along the collarbone or shoulder blade.","Side profile turn showing hair swept aside and the garment neckline framing the ink.","Relaxed poised glance back toward the lens in warm architectural light."]],
      ["tattoo_micro_jewelry","✨ Subtle Micro-Tattoo & Jewelry Quartet (2×2)",["Delicate wrist/forearm fine-line motif paired with minimal metallic jewelry.","Collarbone / upper-rib placement framed cleanly above the garment neckline.","Close editorial detail shot balancing skin texture, hair wisps, and ink precision.","Medium portrait crop tying together outfit, jewelry, and subtle ink."]],
      ["tattoo_collarbone_tease_2x2","💋 Off-Shoulder Collarbone Ink Tease (2×2)",["Slipping one strap off her shoulder to reveal fine-line collarbone ink with a sultry half-smile.","Fingertips grazing lightly below the fresh tattoo with chin tilted down and dreamy eyes.","Turned 3/4 sideways with hair swept forward over one side and a soft lip-bite.","Leaning slightly toward the lens with a playful wink and parted-lip smile."]],
      ["tattoo_ribcage_glimpse_2x2","🔥 Arm-Lift Ribcage Ink Glimpse (2×2)",["Raising one arm behind her head to stretch and reveal delicate ribcage linework.","Glancing sideways through lashes with a flirty raised-brow smirk.","Resting one hand on her hip/waist framing the side-torso ink cleanly.","Leaning forward slightly in warm sidelight with a soft seductive pout."]],
      ["tattoo_backless_seduction_2x2","🗡️ Backless Spine Look-Back Seduction (2×2)",["Over-the-shoulder backless view revealing spine ink with a coy half-smile.","Sweeping all hair over one shoulder to expose bare nape and shoulder-blade shading.","Chin dipped toward bare shoulder gazing steadily back at the camera.","Playful wink over the shoulder in warm architectural studio light."]],
      ["tattoo_shoulder_bite_2x2","😉 Slipped Strap & Soft Lip-Bite (2×2)",["Slipped jacket/top strap revealing upper-arm and shoulder ink with a soft lip-bite.","Seated forward leaning on one elbow with an alluring heavy-lidded gaze.","Tucking a loose strand behind her ear to highlight neck-to-shoulder ink.","Direct lens contact with a confident, teasing half-smile."]],
      ["tattoo_thigh_slit_tease_2x2","🖤 High-Stool Hip & Thigh Slit Ink (2×2)",["Seated on a tall studio stool with chin on knuckles and a flirty raised-brow smirk.","Subtle garment slit / drape revealing hip or upper-thigh ink in raking sidelight.","Leaning back on one palm with a relaxed torso arch and parted-lip gaze.","Over-the-shoulder playful wink catching warm studio rim light."]],
      ["tattoo_nape_hairlift_2x2","🎀 Hair-Lift Nape Ink & Coy Glance (2×2)",["Gathering all hair high off her neck with both hands to reveal fine-line nape ink.","Glancing back over her bare shoulder with a soft parted-lip smile.","Chin dipped low toward her shoulder in warm rim light.","Playful wink letting a few wisps fall across her cheek."]],
      ["tattoo_hip_crop_tease_2x2","🔥 Cropped Hem & Hip Ink Reveal (2×2)",["Tugging cropped top hem slightly upward to reveal delicate hip/rib ink.","Leaning against the studio wall with a confident raised-brow smirk.","Turned 3/4 sideways catching raking light across her waistline.","Leaning toward the lens with a warm parted-lip smile."]],
      ["tattoo_solo_wrist_coffee_2x2","☕ Studio Morning Wrist Ink & Gaze (2×2)",["Holding ceramic cup casually to showcase fresh wrist linework.","Resting chin lightly on inked forearm with a soft half-smile.","Turned 3/4 sideways catching warm window light across collarbone.","Playful wink leaning toward the lens."]],
      ["tattoo_solo_hair_tuck_ear_2x2","🌸 Ear-Tuck Neck Ink & Side Profile (2×2)",["Tucking front hair behind ear to expose subtle behind-ear/neck motif.","Tight 100mm macro on delicate ink beside jawline.","Chin dipped softly looking up through lashes.","Relaxed over-shoulder glance."]],
      ["tattoo_solo_mirror_crop_2x2","🪞 Vanity Mirror Rib & Shoulder Check (2×2)",["Raising one arm near mirror to admire fresh ribcage/shoulder ink.","Fingertips grazing lightly below finished linework.","Soft lip-bite checking side silhouette.","Confident parted-lip smile in mirror."]],
      ["tattoo_solo_window_sheer_2x2","☀️ Sunlit Window Silhouette & Ink (2×2)",["Standing by sunlit studio window with raking light over shoulder ink.","Sweeping hair across one side to bare collarbone motif.","Leaning lightly against window frame with dreamy eyes.","Warm candid closing portrait."]],
      ["tattoo_solo_lounging_arm_2x2","🛋️ Leather Sofa Inked Arm & Pout (2×2)",["Reclined back on studio sofa resting inked forearm along cushion.","Close macro on single-needle shading and natural skin pores.","Resting chin on knuckles with coy downward glance.","Cheeky wink leaning toward camera."]]
    ],
    "🛠️ 2-Person: Active Work & Craft": [
      ["tattoo_session_arc","⚡ Stencil → Needle → Fresh Ink → Glow (2×2)",["Clean purple thermal stencil aligned along natural anatomical contours before ink begins.","Focused tattoo artist gloved hand steady against skin executing crisp single-needle lines.","Freshly wiped finished ink with subtle natural dermal redness and soothing balm sheen.","Calm post-session studio portrait showcasing placement and styling harmony."]],
      ["tattoo_stencil_peel_work_2x2","📄 Thermal Stencil Align & Skin Stretch (2×2)",["Tattoo artist pressing purple thermal stencil smoothly onto her bare collarbone/shoulder while she holds lingering eye contact.","Artist slowly peeling back the transfer paper inches from her neck as she bites her lower lip softly.","Gloved hand stretching skin taut beside her shoulder while lining up the first fine-line needle pass.","Both leaning into the studio mirror checking placement symmetry with a coy smile."]],
      ["tattoo_needle_depth_rib_2x2","⚡ Ribcage Needle Pass & Waist Grip (2×2)",["Model reclined sideways on the tattoo bed while artist rests his steady hand firmly on her waist/ribcage.","Active single-needle linework along her upper rib as she grips his forearm with heavy-lidded eyes.","Artist wiping fresh ink cleanly with green soap foam while his thumb brushes her hip.","She looks up through lashes with a parted-lip half-smile as he wraps up the pass."]],
      ["tattoo_spine_chair_straddle_2x2","🗡️ Backwards Chair Spine Ink Session (2×2)",["Model straddling the tattoo chair backwards as artist gently sweeps all hair forward over one shoulder.","Artist tracing delicate spine alignment down her bare vertebrae with steady fingertips.","Focused needle shading along her upper back while she turns her cheek toward him coyly.","Smoothing gleaming balm along her spine as she glances back over her shoulder."]],
      ["tattoo_collarbone_script_work_2x2","✍️ Collarbone Script & Chin-Tilt Steady (2×2)",["Artist gently tilting her chin aside to clear her collarbone for fine-line script work.","Hovering inches above her chest executing crisp single-needle lettering while she watches him through lashes.","Blotting excess ink cleanly with soft gauze while his fingers steady her shoulder.","Admiring the finished collarbone script together in the vanity mirror."]],
      ["tattoo_forearm_table_lean_2x2","💪 Armrest Fine-Line & Forearm Grip (2×2)",["Leaning forward across the padded armrest inches apart as artist grips her forearm firmly to stretch skin.","Delicate stipple shading pass along her inner wrist while she rests her chin on her free hand smiling coyly.","Artist gently wiping and inspecting fine-line detail close-up.","Playful wink holding up her inked forearm beside him."]],
      ["tattoo_hip_drape_ink_2x2","🔥 Hip & Waistline Ink Alignment (2×2)",["Artist kneeling beside the table gently adjusting garment drape at her hip for stencil placement.","Pressing the stencil flush along her waistline while she rests a hand lightly on his shoulder.","Stretching hip skin cleanly during fine-line shading as she looks down with a sultry half-smile.","Smoothing soothing balm over the fresh hip ink with warm eye contact."]],
      ["tattoo_nape_clip_work_2x2","🎀 High-Clipped Hair & Nape Linework (2×2)",["Artist gathering her hair high off her neck and securing it with a matte clip before stencil prep.","Leaning close behind her bare neck executing delicate nape linework.","Wiping fresh nape ink clean and brushing loose temple wisps behind her ear.","Holding a handheld mirror behind her as their eyes meet with a coy smile."]],
      ["tattoo_shoulder_blade_shade_2x2","✨ Scapula Shading & Shoulder Steady (2×2)",["Artist resting his palm steadily on her bare upper back while mapping shoulder-blade shading.","Smooth whip-shading needle pass across her scapula as she turns 3/4 back toward him.","Soft green-soap wipe revealing crisp floral/fine-line shading.","Over-the-shoulder playful wink catching warm studio lamp light."]],
      ["tattoo_ankle_calf_bench_2x2","🪑 Studio Bench Ankle & Calf Ink (2×2)",["Seated on studio bench with her ankle resting across padded stand as artist steadies her calf.","Leaning forward with chin on hand watching him ink delicate ankle linework.","Artist smoothing balm along her ankle while glancing up with a smirk.","Shared laugh leaning back on one palm after wrapping."]],
      ["tattoo_active_wrist_detail_2x2","🖋️ Wrist Micro-Script & Steadying Grip (2×2)",["Artist holding her wrist gently over padded rest aligning micro-script stencil.","Fine-line single-needle pass along inner wrist while she watches closely.","Blotting excess ink cleanly with soft gauze.","Smoothing balm over finished wrist script."]],
      ["tattoo_active_clavicle_shade_2x2","✨ Clavicle Botanical Shading & Lamp Focus (2×2)",["Artist adjusting overhead ring lamp onto her bare collarbone.","Stretching skin gently below clavicle during delicate dotwork shading.","Wiping green soap foam off fresh botanical linework.","Inspecting fine detail together inches apart."]],
      ["tattoo_active_armband_wrap_2x2","⭕ Upper-Arm Band Wrap & Alignment (2×2)",["Artist wrapping geometric armband stencil cleanly around her upper arm.","Checking band alignment from front and side while turning her arm.","Focused needle pass tracing crisp wrap-around linework.","Freshly wiped finished armband under studio light."]],
      ["tattoo_active_sternum_align_2x2","💎 Upper-Sternum Linework & Breath Cue (2×2)",["Artist centering minimalist motif stencil cleanly above garment neckline.","Gloved hand steadying shoulder while executing crisp single-needle lines.","Gentle gauze blot reveal with subtle natural dermal redness.","Checking centered symmetry in handheld mirror."]],
      ["tattoo_active_behind_ear_2x2","👂 Behind-the-Ear Micro Ink & Hair Pin (2×2)",["Artist tucking and clipping hair forward off her ear.","Pressing tiny botanical stencil cleanly behind her ear.","Delicate single-needle execution inches from her jawline.","Unclipping hair to frame finished micro-tattoo."]],
      ["tattoo_active_saniderm_wrap_2x2","🩹 Green Soap Wash & Protective Wrap (2×2)",["Artist rinsing finished tattoo gently with warm green soap mist.","Patting skin dry with sterile towel and smoothing soothing ointment.","Pressing transparent protective second-skin film smoothly over ink.","Calm post-session studio portrait together."]]
    ],
    "🔥 2-Person: Sexy & Seductive": [
      ["tattoo_artist_flirt_2x2","🔥 Artist & Model Flirty Ink Session (2×2)",["Tattoo artist leaning in close to align the stencil along her collarbone/shoulder while she holds lingering, flirty eye contact.","Artist's hand gently steadying her waist/shoulder during fine-line work as she glances back over her shoulder with a coy parted-lip smile.","Artist's ungloved thumb gently stretching skin beside her collarbone/rib while his other hand steadies her shoulder.","Standing close together in front of the studio mirror admiring the fresh ink with a playful seductive half-smile."]],
      ["tattoo_artist_whisper_2x2","💋 Artist Leaning Close & Ink Whisper (2×2)",["Tattoo artist leaning over her shoulder to inspect placement while she tilts her head back with a sultry half-smile.","Gloved fingertips tracing the stencil line along her upper rib as she bites her lower lip softly.","Close two-shot pause between passes, sharing a quiet smirk inches apart.","Artist wiping finished ink clean while she looks up through lashes with a playful wink."]],
      ["tattoo_couple_matching_2x2","💕 Couple Matching Ink & Touch (2×2)",["Seated side-by-side holding hands while getting matching fine-line wrist/forearm ink.","Partner leaning in close to kiss/whisper near her temple as she glances at the camera with a coy smile.","Intertwined inked forearms resting against his chest in warm studio light.","Candid laugh inches apart showing off matching fresh tattoos."]],
      ["tattoo_aftercare_balm_2x2","✨ Soothing Balm Trace & Mirror Check (2×2)",["Artist/partner gently smoothing gleaming aftercare balm across her fresh collarbone tattoo.","Her fingers resting lightly on his wrist as their eyes lock in warm studio light.","Standing close in front of the studio mirror pulling her hair aside to show the finished ink.","Flirty over-the-shoulder glance toward the lens with a parted-lip smile."]],
      ["tattoo_artist_stool_close_2x2","🪑 Artist on Low Stool & Close Ink Check (2×2)",["Artist seated close on a rolling stool leaning in to inspect upper-arm ink while she smiles coyly.","Her hand resting lightly on the artist's shoulder as she glances down through lashes.","Artist gently sweeping hair strands off her shoulder while checking ink linework inches away.","Shared smirk in the studio mirror admiring the fresh placement."]],
      ["tattoo_wrist_forearm_flirt_2x2","🤝 Held Wrist & Forearm Ink Flirt (2×2)",["Artist holding her wrist gently palm-up to trace fine-line forearm ink while she holds lingering eye contact.","Leaning forward across the armrest with a soft lip-bite and warm gaze.","Artist's thumb brushing soothing balm across her wrist.","Playful wink holding up her freshly inked wrist."]],
      ["tattoo_rib_chair_lean_2x2","💫 Reclined Chair & Ribcage Ink Flirt (2×2)",["Reclined sideways on the tattoo bed as artist leans close to map ribcage stencil.","Her fingers gripping the edge of his sleeve with heavy-lidded eye contact.","Artist's hand resting firmly on her waist/ribcage stretching skin cleanly under warm studio spot.","Coy parted-lip smile glancing up at him after wiping clean."]],
      ["tattoo_nape_hair_sweep_2x2","🎀 Artist Sweeping Hair Off Nape (2×2)",["Tattoo artist gently sweeping hair off her bare neck before placing nape stencil.","She tilts her chin slightly back glancing at him through lashes.","Artist's fingers resting lightly on her shoulder during fine-line pass.","Both admiring the finished nape ink in a handheld mirror."]],
      ["tattoo_shoulder_strap_drop_2x2","🖤 Shoulder Strap Slip & Artist Gaze (2×2)",["Artist gently sliding her top strap off one shoulder for upper-arm placement.","She bites her lower lip softly holding intense, warm eye contact.","Close shoulder-to-cheek proximity while checking stencil alignment.","Playful smirk glancing over her shoulder in studio mirror."]],
      ["tattoo_hip_stencil_press_2x2","🔥 Hip Stencil Press & Waist Steady (2×2)",["Artist kneeling beside her chair pressing hip stencil smoothly against skin.","Her hand resting lightly on his shoulder looking down with a sultry half-smile.","Quiet laugh inches apart during stencil reveal.","Confident over-shoulder wink leaning toward the lens."]],
      ["tattoo_afterhours_shop_2x2","🌙 After-Hours Studio Lamp & Close Ink (2×2)",["Late-evening private session under one warm neon/tungsten lamp.","Artist leaning over her forearm, faces inches apart in quiet focus.","Her thumb tracing his wrist between passes with a coy smile.","Close two-shot portrait beside the glowing studio window."]],
      ["tattoo_thigh_rest_tease_2x2","🛋️ Studio Sofa Thigh Ink & Eye Contact (2×2)",["Seated on leather studio sofa as artist leans in to detail upper-thigh/hip placement.","Leaning back on one palm gazing steadily down at him through lashes.","Playful raised-brow smirk as he checks symmetry.","Shared laugh leaning close together after wrapping."]],
      ["tattoo_collarbone_breath_2x2","💋 Collarbone Linework & Parted-Lip Gaze (2×2)",["Artist hovering inches above her collarbone executing delicate script.","She turns her face slightly toward him with parted lips and warm eyes.","Gentle blot-wipe with soothing balm while fingers brush her shoulder.","Seductive half-smile standing close at the mirror."]],
      ["tattoo_sketchbook_lean_2x2","📖 Sketchbook Consultation & Shoulder Lean (2×2)",["Leaning shoulder-to-shoulder over flash sketchbook choosing placement.","She glances sideways at him with a teasing smile and chin on hand.","Artist holding tracing paper against her collarbone inches away.","Playful wink over the sketchbook."]],
      ["tattoo_mirror_back_trace_2x2","🪞 Mirror Spine Trace & Over-Shoulder Look (2×2)",["Standing in front of full-length mirror as artist traces spine placement from behind.","Their eyes lock in the mirror with a magnetic, coy half-smile.","Artist's hand resting lightly at her waist adjusting posture.","Leaning back slightly against his arm with a playful glance."]],
      ["tattoo_hand_in_hand_squeeze_2x2","💕 Partner Hand-Squeeze & Temple Kiss (2×2)",["Partner sitting close holding her free hand tightly during needle work.","Leaning in to kiss her temple/cheek as she smiles coyly.","Whispering playfully to distract her with warm eye contact.","Proudly admiring the finished tattoo wrapped in his arm."]],
      ["tattoo_ink_wipe_smile_2x2","✨ Fresh Ink Wipe & Lingering Touch (2×2)",["Artist gently wiping excess ink clean from her shoulder/arm.","Her fingers resting lightly on his forearm with heavy-lidded eyes.","Close inspection inches apart catching warm lamp glow.","Cheeky wink and parted-lip smile together."]],
      ["tattoo_couple_chest_collar_2x2","🔥 Couple Collarbone & Forearm Ink Date (2×2)",["Seated face-to-face comparing fresh ink placements inches apart.","Partner tracing her new collarbone tattoo lightly with one finger.","Pulling him closer by his jacket collar with a bold smirk.","Tangled close embrace under warm tattoo parlor neon."]],
      ["tattoo_back_arm_wrap_2x2","💞 Partner Back-Hug & Fresh Shoulder Ink (2×2)",["Partner wrapping arms around her waist from behind while inspecting fresh shoulder ink.","She tilts her head back onto his shoulder with a sultry smile.","Close neck-side glance as his fingers graze her collarbone.","Warm late-evening portrait leaving the studio together."]]
    ],
    "🎞️ 6-Panel Contact (2×3)": [
      ["tattoo_six_flirty_studio","🔥 6-Panel Artist & Model Flirty Session (2×3)",["Studio arrival with a coy smile as the artist greets her close by.","Artist leaning in to place collarbone stencil while she holds lingering eye contact.","Artist's hand steadying her waist/shoulder as she glances back with a smirk.","Quiet close-up whisper inches apart under warm lamp light.","Artist smoothing balm over fresh ink while her fingers graze his wrist.","Standing together in the mirror with a playful seductive wink."]],
      ["tattoo_six_seductive_ink","💋 6-Panel Seductive Ink Reveal (2×3)",["Off-shoulder drop revealing collarbone ink with a sultry half-smile.","Arm raised behind head exposing ribcage linework.","Soft lip-bite glancing up through lashes.","Backless 3/4 turn with hair swept over one shoulder.","Fingertips tracing fresh ink in warm raking sidelight.","Leaning close toward the lens with a playful wink."]],
      ["tattoo_six_active_ink_session","🖋️ 6-Panel Active Ink Session (2×3)",["Artist pressing thermal stencil onto collarbone/shoulder.","Sweeping hair aside and clipping strands off her neck.","Stretching skin taut beside her waist/rib during first needle pass.","Focused fine-line shading inches apart under studio lamp.","Wiping fresh ink clean and smoothing soothing balm.","Admiring finished tattoo together in the mirror with a coy wink."]],
      ["tattoo_six_study","🎞️ 6-Panel Ink Study (2×3)",["Wide studio posture establishing garment and placement.","100mm macro on primary motif linework.","Raking sidelight skin curvature detail.","Hair swept aside exposing neck/shoulder/rib contour.","Three-quarter turn showing secondary angle.","Calm editorial closing portrait."]],
      ["tattoo_six_pack_1","🖋️ 6-Panel Stencil to Balm Progression (2×3)",["Panel 1: Consultation.","Panel 2: Thermal stencil press.","Panel 3: Skin stretch & needle start.","Panel 4: Macro linework.","Panel 5: Green soap wipe.","Panel 6: Finished ink reveal."],null,1],
      ["tattoo_six_pack_2","🗡️ 6-Panel Back & Spine Study (2×3)",["Panel 1: Hair swept forward.","Panel 2: Spine stencil align.","Panel 3: Upper-back needle pass.","Panel 4: Raking light detail.","Panel 5: Soothing balm sheen.","Panel 6: Over-shoulder portrait."],null,1],
      ["tattoo_six_pack_3","💋 6-Panel Collarbone & Shoulder Story (2×3)",["Panel 1: Off-shoulder prep.","Panel 2: Collarbone stencil.","Panel 3: Fine-line script pass.","Panel 4: Gauze blot.","Panel 5: Mirror check.","Panel 6: Coy closing wink."],null,1],
      ["tattoo_six_pack_4","⚡ 6-Panel Artist & Model Studio Day (2×3)",["Panel 1: Sketchbook review.","Panel 2: Stencil peel.","Panel 3: Waist-steady ink pass.","Panel 4: Close lamp focus.","Panel 5: Balm gloss trace.","Panel 6: Shared mirror smile."],null,1],
      ["tattoo_six_pack_5","✨ 6-Panel Micro-Ink & Jewelry Mix (2×3)",["Panel 1: Wrist macro.","Panel 2: Forearm context.","Panel 3: Ear-tuck neck detail.","Panel 4: Collarbone jewelry.","Panel 5: 3/4 cheek drape.","Panel 6: Editorial portrait."],null,1],
      ["tattoo_six_pack_6","🌙 6-Panel After-Hours Neon Ink (2×3)",["Panel 1: Neon doorway arrival.","Panel 2: Reclined chair prep.","Panel 3: Tungsten lamp needle pass.","Panel 4: Fresh ink sheen.","Panel 5: Mirror look-back.","Panel 6: Late-night smile."],null,1],
      ["tattoo_six_pack_7","🔥 6-Panel Ribcage & Hip Study (2×3)",["Panel 1: Garment drape adjust.","Panel 2: Rib stencil align.","Panel 3: Arm-lift stretch.","Panel 4: Stipple shading.","Panel 5: Clean soap wipe.","Panel 6: Sultry half-smile."],null,1],
      ["tattoo_six_pack_8","🖤 6-Panel Minimalist Fine-Line Set (2×3)",["Panel 1: Clean skin prep.","Panel 2: Crisp stencil.","Panel 3: Needle precision.","Panel 4: Pore-level macro.","Panel 5: Balm highlight.","Panel 6: Poised portrait."],null,1],
      ["tattoo_six_pack_9","💕 6-Panel Couple Ink Date (2×3)",["Panel 1: Arriving together.","Panel 2: Holding hands.","Panel 3: Matching wrist stencils.","Panel 4: Focused inking.","Panel 5: Comparing fresh ink.","Panel 6: Close embrace."],null,1],
      ["tattoo_six_pack_10","📸 6-Panel Black & White Ink Sheet (2×3)",["Panel 1: Wide studio frame.","Panel 2: Gloved hand macro.","Panel 3: Intense eye focus.","Panel 4: Soap foam wipe.","Panel 5: Side profile hair.","Panel 6: Classic closing frame."],null,1],
      ["tattoo_six_pack_11","🌸 6-Panel Floral Botanical Ink Arc (2×3)",["Panel 1: Stem stencil align.","Panel 2: Petal linework.","Panel 3: Whip-shading detail.","Panel 4: Balm gloss.","Panel 5: Shoulder turn.","Panel 6: Soft smile."],null,1]
    ],
    "👥 2-Person: Artist & Client Session": [
      ["tattoo_sternum_rib_2x2","🖋️ Ribcage & Sternum Fine-Line Ink Session (2×2)",["Purple thermal stencil alignment along the ribs and collarbone in soft studio light.","Artist gloved hand steadying skin while tracing fine-line botanical detail.","Close-up wiping fresh ink sheen with damp cotton pad and calm eye contact.","Finished crisp ink reveal with relaxed arm-lift pose and soft studio smile."]]
    ],
    "💋 Solo Ink & Studio": [
      ["tattoo_nape_spine_2x2","🦋 Nape & Spine Micro-Tattoo Reveal (2×2)",["Hair swept up in a messy claw clip exposing bare nape and upper spine for placement.","Over-the-shoulder close-up of delicate needle linework along the cervical spine.","Hand-held vanity mirror check turning head toward shoulder with pleased expression.","Editorial back-turned portrait with loose tendrils framing the finished spine tattoo."]]
    ],
    "🎞️ 1×3 Triptych (3 Panels)": [
      ["tat_trip_stencil_ink_reveal","🖋️ Stencil → Fine-Line Needle → Fresh Ink Reveal (1×3)",["Thermal stencil transfer aligned cleanly onto prepped skin with calm anticipation.","Macro close-up of single-needle fine-line tattooing in progress with taut skin stretch.","Freshly wiped finished fine-line tattoo gleaming softly with soothing balm."],"triptych"],
      ["tat_trip_duo_session","🔥 2-Person: Artist Prep → Close Needle → Eye Contact (1×3)",["Male tattoo artist leaning in to align the stencil while holding her wrist gently.","Intimate close-up of gloved hands tattooing fine-line ink as she bites her lip softly.","Finished ink wipe-down with warm eye contact between artist and model."],"triptych"],
      ["tat_trip_shoulder_script","✨ Solo: Mirror Check → Shoulder Angle → Ink Closeup (1×3)",["Turning her shoulder toward the studio mirror checking placement line.","Three-quarter seated portrait showcasing crisp dark ink contrast against bare skin.","Macro detail frame of delicate finished blackwork under directional lamp."],"triptych"],
      ["tat_trip_spine_allure","🔥 Solo: Hair Sweep → Back Arch → Over-Shoulder (1×3)",["Sweeping hair over one shoulder revealing clean upper-back placement.","Graceful seated back arch highlighting fresh spine ink under warm spotlight.","Looking back over her shoulder with calm magnetic poise."],"triptych"],
      ["tat_trip_couple_matching","💕 2-Person: Sketch Pick → Matching Ink → Hands Together (1×3)",["Couple leaning over studio desk choosing matching minimalist line sketches.","Side-by-side in adjacent chairs holding hands while receiving fine-line tattoos.","Finished matching wrist/forearm tattoos resting gently together in warm light."],"triptych"],
      ["tat_trip_artist_balm","🛠️ 2-Person: Placement Mark → Ink Work → Soothing Balm (1×3)",["Artist marking placement dots delicately on her collarbone with surgical pen.","Focused gloved tattooing session with warm overhead ring light.","Artist gently smoothing glossy aftercare balm across the finished artwork."],"triptych"]
    ]
  },
  makeup_spa: {
    "💋 Solo Vanity, Spa & Seductive": [
      ["prep_vanity_arc","💄 Vanity Prep: Clips → Serum → Liner → Glow (2×2)",["Hair restraint prep — model seated calmly with sectioning clips framing cheekbones.","100mm close-up of luminous serum glaze and natural skin micro-pores.","Precision makeup application — clean winged liner / lip tint detail.","Quiet candid vanity reveal beneath warm studio light."]],
      ["prep_soft_glam","✨ Soft Glam Quartet (2×2)",["Pre-glam clean skin and brushed brows in crisp vanity light.","Sweeping fine luminous powder across cheekbones with a soft fan brush.","Close-up on satin lip tint and subtle inner-corner highlight.","Poised medium chest-up portrait showcasing finished soft glam."]],
      ["prep_steam_guasha","🧖‍♀️ Steam Towel & Gua Sha Wellness (2×2)",["Reclined tranquilly beneath warm backlit eucalyptus spa steam mist.","Chilled rose-quartz gua sha stone gliding calmly upward along oiled jawline.","Soft warm linen compress cradled gently around cheeks and temples.","Serene post-facial dewy glow in soft spa daylight."]],
      ["prep_post_shower","💧 Post-Shower Dewy Skin & Hair Mask (2×2)",["Fresh out-of-shower damp hair wisps and hydrated bare-skin collarbone glow.","Applying nourishing botanical hair oil / mask smoothly through mid-lengths.","Peeling back a cooling hydrogel eye/cheek patch in candid bathroom light.","Relaxed towel/robe portrait with luminous hydrated skin."]],
      ["prep_lipgloss_tease_2x2","💋 Glossy Lip-Wand & Mirror Wink (2×2)",["Parted lips gliding a glossy lip wand across her lower lip while gazing into the lens.","Pressing fingertips lightly near her jawline with a soft lip-bite and dreamy eyes.","Leaning close to the vanity mirror with a flirty raised-brow smirk.","Cheeky wink holding the gloss wand with warm parted-lip smile."]],
      ["prep_silk_robe_morning_2x2","🥂 Off-Shoulder Silk Robe Morning Glow (2×2)",["Silk robe slipping softly off one shoulder exposing dewy collarbones and a sultry half-smile.","Raising one arm behind her head lifting damp morning hair with a relaxed torso arch.","Chin resting lightly on knuckles at the vanity with heavy-lidded bedroom eyes.","Coy over-the-shoulder glance toward the lens in warm morning light."]],
      ["prep_post_shower_robe_flirt_2x2","💧 Post-Shower Towel & Dewy Tease (2×2)",["Fresh out of the shower with damp hair wisps clinging to her neck and a parted-lip smile.","Smoothing botanical oil along her bare collarbone with chin tilted down.","Leaning slightly forward toward the steamy mirror with an alluring gaze.","Playful wink clutching the plush robe lapel in warm ambient light."]],
      ["prep_eyelash_wink_2x2","😉 Compact Mirror Peek & Lash Wink (2×2)",["Peeking playfully over a handheld compact mirror with a raised-brow smirk.","Applying subtle inner-corner shimmer with parted lips and intense gaze.","Tucking hair behind her ear exposing glowing cheek and collarbone.","Leaning closer for a cheeky wink and warm glossy smile."]],
      ["prep_bubble_steam_tease_2x2","🌫️ Steamy Mirror Wipe & Collarbone Glow (2×2)",["Wiping a clear circle on a steamy bathroom mirror revealing a sultry half-smile.","Resting fingertips lightly on her lips with dewy moisture across her shoulders.","Turned 3/4 sideways glancing back through lashes in warm backlit mist.","Soft parted-lip pout leaning toward the lens."]],
      ["prep_perfume_neck_tease_2x2","🌸 Perfume Mist & Neckline Pulse Point (2×2)",["Tilting head aside misting perfume onto bare neck and collarbone with heavy-lidded eyes.","Fingertips dabbing fragrance behind her ear with a coy parted-lip smile.","Glancing into the vanity mirror with a soft lip-bite.","Leaning close toward the lens with a playful wink."]],
      ["prep_bath_candle_glow_2x2","🕯️ Candlelit Bath-Edge & Dewy Shoulders (2×2)",["Seated at candlelit bath edge wrapped in a plush towel with dewy shoulders.","Gathering damp hair into a loose clip while gazing through lashes.","Resting chin on knuckles with warm amber reflection on skin.","Soft seductive half-smile in warm candlelight."]],
      ["prep_solo_brow_spoolie_2x2","✨ Brow Brushing & Clean Skin Prep (2×2)",["Brushing brows upward with clean spoolie at sunlit vanity.","Applying hydrating lip balm with soft smile.","Hair clipped neatly back showing glowing cheekbones.","Relaxed natural portrait."]],
      ["prep_solo_jade_roller_2x2","💚 Chilled Jade Roller & Serum Glow (2×2)",["Rolling chilled jade roller smoothly up jawline.","Dropping botanical serum onto dewy cheek.","Resting chin on hand in plush robe.","Serene hydrated glow."]],
      ["prep_solo_hair_oil_tips_2x2","💧 Botanical Hair Oil & Collarbone Tuck (2×2)",["Smoothing nourishing oil through damp mid-lengths.","Tucking glossy strand behind ear.","Turned 3/4 sideways in silk robe.","Warm playful wink."]],
      ["prep_solo_powder_puff_2x2","🪞 Velvet Powder Puff & Lash Curl (2×2)",["Pressing velvet puff gently along nose and cheek.","Curling lashes in vanity mirror.","Soft lip-bite checking final glam.","Poised medium portrait."]]
    ],
    "🔥 2-Person: Sexy & Seductive": [
      ["prep_mua_flirt_2x2","🔥 MUA & Model Flirty Vanity Session (2×2)",["Makeup artist gently tilting her chin upward to apply satin lip tint while she holds intense, flirty eye contact.","Playful smirk in the vanity mirror as the MUA stands close behind her chair pinning front hair strands back.","Leaning in close during cheekbone highlight sweep, her fingers lightly grazing his wrist.","Coy over-the-shoulder wink toward the lens as the MUA smooths hair over her collarbone."]],
      ["prep_mua_lip_touch_2x2","💄 MUA Lip Touch & Chin-Lift Tease (2×2)",["MUA's thumb resting lightly beneath her lower lip while she gazes steadily up through lashes.","Leaning close at the vanity counter whispering shade choices with a parted-lip half-smile.","MUA leaning over her shoulder to check mirror symmetry as their eyes meet in the glass.","Playful wink and glossy lip pout as the MUA steps back smiling."]],
      ["prep_spa_massage_flirt_2x2","🧖‍♀️ Warm Oil Shoulder Trace & Spa Flirt (2×2)",["Therapist/partner smoothing warm aromatic oil across her bare shoulders as she glances back coyly.","Relaxed back-arch on the spa table with dreamy half-lidded eyes and dewy collarbone glow.","Gentle gua sha / temple massage while she holds lingering, warm eye contact.","Draped in plush spa robe glancing over her shoulder with a soft seductive smile."]],
      ["prep_backstage_mirror_2x2","🪞 Backstage Vanity Mirror Chemistry (2×2)",["MUA standing behind her vanity chair adjusting her collar/robe while they lock eyes in the mirror.","She playfully tugs his sleeve/wrist closer while checking her winged liner.","Close forehead-near-cheek moment applying final shimmer along her collarbone.","Shared laugh and cheeky wink reflected in warm vanity bulbs."]],
      ["prep_mua_brush_sweep_2x2","🖌️ MUA Collarbone Shimmer & Eye Contact (2×2)",["MUA sweeping soft fan brush shimmer across her bare collarbone while she holds lingering eye contact.","Leaning close to blend cheek highlight as she smirks coyly.","Her hand resting lightly on his forearm at the vanity.","Shared mirror smile and playful wink."]],
      ["prep_hair_clip_release_2x2","🎀 MUA Hair-Clip Release & Shoulder Cascade (2×2)",["MUA standing behind her chair popping open sectioning clips so glossy waves cascade over her shoulders.","She tilts her head back looking up at him with a sultry half-smile.","MUA smoothing front strands behind her ear while their eyes meet in the mirror.","Coy parted-lip pout leaning toward the vanity mirror."]],
      ["prep_mua_eyeliner_inch_2x2","👁️ Inches-Apart Winged Liner & Gaze (2×2)",["MUA leaning in inches from her face steadying her cheekbone for winged liner.","Her fingers resting lightly on his chest/wrist while gazing steadily into his eyes.","Subtle parted-lip smirk as he checks liner symmetry.","Playful wink with crisp finished wing."]],
      ["prep_spa_steam_embrace_2x2","🌫️ Couple Spa Steam & Shoulder Kiss (2×2)",["Wrapped in plush spa robes inside warm backlit eucalyptus steam.","Partner leaning behind her smoothing warm oil across her neck and shoulders.","She turns her face back toward his cheek with heavy-lidded eyes.","Close forehead-to-temple pause in soft spa mist."]],
      ["prep_vanity_collar_adjust_2x2","🥂 Vanity Robe Adjust & Mirror Eye Lock (2×2)",["Partner/MUA adjusting the silk robe collar over her shoulders from behind.","Locking eyes in the glowing vanity mirror with a teasing half-smile.","Leaning back slightly against his chest while checking lip gloss.","Coy over-shoulder wink toward the lens."]],
      ["prep_couple_sheetmask_laugh_2x2","💆‍♀️ MUA Dewy Serum & Lip Gloss Polish (2×2)",["Male MUA smoothing luminous hydrating serum along her cheekbones and jawline with gentle fingertips.","MUA tilting her chin lightly upward while gliding glossy lip balm across her parted lower lip.","Brushing loose hair strands off her bare collarbone before sweeping fine highlight powder.","Her fingers resting lightly on his wrist as their eyes meet in the glowing vanity mirror."]],
      ["prep_guasha_jawline_flirt_2x2","💎 Chilled Gua Sha Jawline Trace & Gaze (2×2)",["Therapist/partner gliding rose-quartz gua sha slowly along her oiled jawline.","Reclined head tilted back looking up through lashes with parted lips.","Fingers brushing damp hair back off her forehead.","Serene, alluring post-facial smile."]],
      ["prep_mua_gloss_wand_2x2","💋 Shared Gloss Wand & Mirror Tease (2×2)",["MUA leaning close to dab clear gloss onto the center of her lower lip.","She holds intense eye contact with a soft lip-bite.","Leaning into the vanity mirror together checking the finish.","Playful raised-brow smirk and wink."]],
      ["prep_shower_steam_doorway_2x2","🚿 Steamy Bathroom Doorway & Towel Pull (2×2)",["Stepping into the steamy bathroom doorway wrapped in a robe as he waits by the mirror.","Partner wiping condensation off the mirror to catch her reflection.","His hand sliding around her waist in warm amber light.","Close parted-lip smile inches apart."]],
      ["prep_perfume_wrist_pulse_2x2","🌹 Perfume Pulse-Point & Neck Whisper (2×2)",["Holding her wrist up to test warm fragrance before dressing.","Partner leaning close to her neck/collarbone to catch the scent.","She tilts her head aside with a dreamy half-lidded smile.","Fingers tangled in his collar in soft vanity light."]],
      ["prep_backstage_zip_dress_2x2","👗 Backstage Zip-Up & Shoulder Kiss (2×2)",["Partner/stylist standing behind her slowly zipping up her evening dress.","Turning her head back over her bare shoulder with a coy smile.","Gentle finger trace along her collarbone while fastening a necklace.","Lingering mirror embrace before stepping out."]],
      ["prep_bubble_bath_glass_2x2","🛁 Candlelit Bath-Edge & Wine Clink (2×2)",["Seated at the candlelit bath edge as partner kneels beside with two glasses.","Soft chin-lift and heavy-lidded eye contact in warm candlelight.","Playful splash-laugh brushing damp hair off her cheek.","Quiet intimate silhouette in golden candle glow."]],
      ["prep_mua_neck_blend_2x2","✨ Collarbone Blend & Lingering Touch (2×2)",["MUA leaning close blending luminous balm across her collarbone and shoulders.","Her hand resting lightly on his forearm with a sultry half-smile.","Close mirror reflection inches apart.","Confident wink and parted-lip smile."]],
      ["prep_hotel_getready_2x2","🏨 Hotel Suite Get-Ready & Mirror Pull (2×2)",["Getting ready together in a dimly lit hotel vanity, him leaning against the doorframe watching.","Tugging him closer by his shirtfront while applying final lip tint.","His hands resting on her hips as she glances back coyly in the mirror.","Playful wink before heading out for date night."]],
      ["prep_scalp_oil_massage_2x2","💆‍♀️ Warm Scalp Oil Massage & Back-Lean (2×2)",["Partner massaging warm botanical oil into her scalp while she leans back against him.","Eyes half-closed in blissful relaxation with a soft parted-lip smile.","Looking up upside-down into his eyes with a playful smirk.","Cozy robe embrace in soft warm lamp light."]]
    ],
    "🎞️ 6-Panel Contact (2×3)": [
      ["prep_six_mua_chemistry","🔥 6-Panel MUA & Model Vanity Flirt (2×3)",["Seated at vanity as MUA leans in close to pin front hair back.","MUA gently lifting her chin with lingering eye contact.","Soft lip-bite as MUA sweeps luminous highlight across collarbone.","Whispering playfully inches apart reflected in vanity mirror.","Her fingers grazing his wrist during final gloss touch.","Coy over-the-shoulder wink as they smile in the mirror."]],
      ["prep_six_seductive_vanity","💋 6-Panel Silk Robe & Vanity Seduction (2×3)",["Off-shoulder silk robe reveal with sultry morning half-smile.","Dewy serum glaze catching warm vanity bulb glow.","Glossy lip-wand trace with parted lips.","Arm raised behind head lifting tousled hair.","Fingertips resting on collarbone with dreamy gaze.","Playful wink leaning toward the camera."]],
      ["prep_six_active_mua_craft","💄 6-Panel Active MUA & Polish (2×3)",["MUA clipping hair back from her cheekbones at vanity.","Pressing dewy serum & sponge blend along jawline.","Leaning inches away drawing crisp winged eyeliner.","Precision lip brush & satin gloss across parted lips.","Sweeping collarbone shimmer polish across shoulders.","Unclipping hair & sharing a coy mirror wink."]],
      ["prep_six_story","🎞️ 6-Panel Skincare & Glam Story (2×3)",["Pinning upper hair cleanly back at the vanity.","Fine hydrating mist halo catching warm light.","Macro dropper serum application on dewy cheek.","Delicate winged liner & lash curl detail.","Checking lip finish in soft ambient glow.","Finished luminous portrait."]],
      ["prep_six_pack_1","💄 6-Panel Bridal & Red-Carpet Prep (2×3)",["Panel 1: Hair clips set.","Panel 2: Serum glaze.","Panel 3: Winged liner.","Panel 4: Contour sculpt.","Panel 5: Lip brush finish.","Panel 6: Final mirror reveal."],null,1],
      ["prep_six_pack_2","🧖‍♀️ 6-Panel Holistic Facial Ritual (2×3)",["Panel 1: Steam mist.","Panel 2: Oil massage.","Panel 3: Gua sha sculpt.","Panel 4: Mask brush.","Panel 5: Warm towel compress.","Panel 6: Dewy post-spa glow."],null,1],
      ["prep_six_pack_3","💋 6-Panel Glossy Lip & Liner Story (2×3)",["Panel 1: Balm prep.","Panel 2: Lip pencil.","Panel 3: Satin fill.","Panel 4: Gloss wand.","Panel 5: Collarbone shimmer.","Panel 6: Coy wink."],null,1],
      ["prep_six_pack_4","🥂 6-Panel Silk Robe Morning Prep (2×3)",["Panel 1: Robe off-shoulder.","Panel 2: Rosewater mist.","Panel 3: Cheekbone tap.","Panel 4: Brow brush.","Panel 5: Hair unclip.","Panel 6: Soft smile."],null,1],
      ["prep_six_pack_5","✨ 6-Panel Glass Skin & Highlighter (2×3)",["Panel 1: Clean skin.","Panel 2: Dropper serum.","Panel 3: Sponge blend.","Panel 4: Liquid highlight.","Panel 5: Setting mist.","Panel 6: Luminous portrait."],null,1],
      ["prep_six_pack_6","👁️ 6-Panel Smoky Eye Mastery (2×3)",["Panel 1: Lid primer.","Panel 2: Warm crease blend.","Panel 3: Shimmer tap.","Panel 4: Liquid wing.","Panel 5: Lash curl.","Panel 6: Sultry gaze."],null,1],
      ["prep_six_pack_7","🌸 6-Panel Soft Everyday Glam (2×3)",["Panel 1: Hair tie back.","Panel 2: Moisturizer.","Panel 3: Cream blush.","Panel 4: Clear brow gel.","Panel 5: Tinted lip.","Panel 6: Candid smile."],null,1],
      ["prep_six_pack_8","🔥 6-Panel Backstage MUA Chemistry (2×3)",["Panel 1: Vanity arrival.","Panel 2: Chin-tilt gloss.","Panel 3: Liner inches away.","Panel 4: Shoulder shimmer.","Panel 5: Mirror eye-lock.","Panel 6: Shared wink."],null,1],
      ["prep_six_pack_9","💧 6-Panel Post-Shower Spa Night (2×3)",["Panel 1: Towel turban.","Panel 2: Eye patches.","Panel 3: Hair oil.","Panel 4: Lip mask.","Panel 5: Robe wrap.","Panel 6: Relaxed glow."],null,1],
      ["prep_six_pack_10","🌹 6-Panel Date-Night Ready (2×3)",["Panel 1: Perfume mist.","Panel 2: Necklace clasp.","Panel 3: Lip tint.","Panel 4: Hair wave.","Panel 5: Mirror check.","Panel 6: Ready-to-go smile."],null,1],
      ["prep_six_pack_11","📸 6-Panel Editorial Vanity Contact (2×3)",["Panel 1: Wide vanity.","Panel 2: Macro serum.","Panel 3: Brush sweep.","Panel 4: Lash close-up.","Panel 5: 3/4 profile.","Panel 6: Closing portrait."],null,1]
    ],
    "🛠️ 2-Person: Active Work & Craft": [
      ["prep_mua_lipstick_brush_2x2","💄 Precision Lip Brush & Chin Steady (2×2)",["Male MUA resting his pinky gently along her chin while tracing her cupid's bow with a fine lip brush.","Leaning inches away gliding satin lipstick across her parted lower lip with intense eye contact.","Dabbing clear high-shine lip gloss onto the center of her lips as she gazes up through lashes.","Checking finished glossy lips together in the vanity mirror with a coy smirk."]],
      ["prep_mua_eyeshadow_blend_2x2","👁️ Smoky Lid Blend & Lash Curl Work (2×2)",["MUA steadying her temple lightly while blending warm shimmer across her eyelid with a soft brush.","Leaning close to curl her lashes as her fingertips rest lightly on his wrist.","Sweeping loose powder cleanly beneath her cheekbone with a fan brush.","Playful wink with crisp winged liner and parted-lip smile."]],
      ["prep_mua_contour_sculpt_2x2","✨ Jawline Contour & Collarbone Polish (2×2)",["MUA sculpting warm contour along her cheekbone while tilting her face toward the vanity light.","Blending luminous bronzer along her jawline and neck with slow, steady strokes.","Sweeping golden shimmer polish across her bare collarbone and shoulders with a soft kabuki brush.","Standing close behind her checking the luminous glow in the mirror."]],
      ["prep_mua_brow_lash_work_2x2","🖌️ Brow Feathering & Hair Wisps Tuck (2×2)",["MUA brushing her brows upward with a spoolie inches from her face.","Placing delicate inner-corner eye highlight while she holds a sultry half-smile.","Tucking front hair wisps behind her ear to frame finished eye makeup.","Coy over-the-shoulder glance toward the vanity bulbs."]],
      ["prep_mua_foundation_sponge_2x2","💧 Dewy Serum Prep & Sponge Blend (2×2)",["MUA misting hydrating rosewater essence across her face in backlit vanity glow.","Pressing a damp blending sponge gently along her cheek and jawline.","Buffing luminous serum down her neck and collarbones with fingertips.","Soft parted-lip pout while he checks skin finish."]],
      ["prep_spa_neck_shoulder_oil_2x2","🧖‍♀️ Warm Oil Neck & Shoulder Release (2×2)",["Therapist/partner warming aromatic oil between his palms before smoothing it over her bare shoulders.","Slow upward neck and jawline massage while she tilts her head back with heavy-lidded eyes.","Pressing a warm eucalyptus steam towel gently around her collarbone and shoulders.","Serene dewy post-treatment glance over her shoulder."]],
      ["prep_spa_facial_steam_work_2x2","🌫️ Backlit Spa Steam & Gua Sha Sculpt (2×2)",["Practitioner adjusting warm spa steam mist over her reclined face and neck.","Gliding a chilled rose-quartz gua sha stone smoothly upward along her oiled jawline.","Gently wiping excess botanical serum with soft warm linen.","Luminous hydrated smile looking up at him through lashes."]],
      ["prep_mua_hair_pin_glam_2x2","🎀 MUA Pin-Curl Set & Lip Gloss Finish (2×2)",["MUA pinning glossy front waves around her cheekbones with aluminum clips.","Gliding satin lip gloss onto her parted lips while clips stay set.","Unclipping waves so soft curls cascade across her bare shoulders.","Shared mirror smile and cheeky wink."]],
      ["prep_mua_body_shimmer_2x2","🥂 Evening Décolletage Shimmer & Necklace (2×2)",["MUA smoothing golden body oil across her bare shoulders and collarbones.","Buffing luminous highlight powder across her décolletage with a soft brush.","Standing behind her fastening a delicate necklace at her nape.","Turning 3/4 back with a sultry parted-lip half-smile."]],
      ["prep_active_concealer_under_2x2","🖌️ Under-Eye Brightening & Brush Blend (2×2)",["MUA dabbing creamy concealer beneath her eyes while she looks upward.","Blending smoothly with tapered brush inches from her lashes.","Setting softly with translucent powder puff.","Fresh bright-eyed vanity check."]],
      ["prep_active_blush_drape_2x2","🌸 Cream Blush Tap & Cheekbone Sculpt (2×2)",["MUA tapping warm rose cream blush across her cheekbones with fingertips.","Blending upward toward her temples with a stippling brush.","Checking symmetry in warm vanity light.","Radiant flushed cheek smile."]],
      ["prep_active_liner_wing_2x2","🖋️ Liquid Liner Wing & Steady Hand (2×2)",["MUA gently steadying her outer brow to draw a razor-sharp liquid wing.","Tracing inner lash line cleanly inches apart.","Checking both wings level at eye height.","Confident lash-peek smirk."]],
      ["prep_active_lip_liner_2x2","💋 Lip Pencil Contour & Satin Fill (2×2)",["MUA sharpening and lining her cupid's bow with warm berry lip pencil.","Filling in satin matte color smoothly across parted lips.","Blotting with tissue and adding center-lip gloss.","Glossy parted-lip pout in mirror."]],
      ["prep_active_setting_mist_2x2","💦 Fine Setting Mist & Fan Dry (2×2)",["MUA spritzing ultra-fine hydrating setting mist in backlit halo.","Gently fanning her face cool while she keeps eyes closed.","Pressing stray wisps off her dewy cheek.","Luminous glass-skin closing reveal."]],
      ["prep_active_spa_mask_brush_2x2","🧖‍♀️ Botanical Clay Mask Brush Application (2×2)",["Aesthetician sweeping cool botanical mask across cheeks with flat fan brush.","Smoothing even layer across forehead and jawline.","Placing soothing eye compresses calmly.","Warm steam towel wipe revealing dewy glow."]]
    ],
    "💆‍♀️ Facial & Spa Ritual": [
      ["prep_steam_facial_2x2","🌫️ Warm Steam Facial & Gua Sha Ritual (2×2)",["Reclined in plush spa wrap as fine warm facial mist drifts across dewy skin.","Practitioner fingertips applying botanical oil with gentle jawline massage.","Jade gua sha glide along cheekbones and neck with serene closed eyes.","Fresh post-facial glass-skin glow wrapped in a warm towel turban."]]
    ],
    "💄 Vanity & Glam": [
      ["prep_red_lip_editorial_2x2","💋 Satin Robe & Classic Red Lip Prep (2×2)",["Seated at Hollywood bulb vanity mirror blending luminous foundation with soft brush.","Artist steadying chin lightly while sweeping crisp winged eyeliner.","Close-up classic crimson lipstick application with parted lips and mirror reflection.","Finished glam look tilting chin toward camera with effortless confidence."]]
    ],
    "🎞️ 1×3 Triptych (3 Panels)": [
      ["prep_trip_vanity_glow","💄 Hair Clip Prep → Serum Stroke → Finished Glam (1×3)",["Pinning front hair back with matte alligator clips at the vanity.","Applying hydrating serum and soft brush blend under warm vanity light.","Finished natural glam portrait with luminous skin micro-pores."],"triptych"],
      ["prep_trip_mua_duo","🔥 2-Person: Chin Tilt → Lip Brush → Mirror Check (1×3)",["Male MUA gently tilting her chin toward the vanity light.","Precision lip/cheek brush stroke with close, focused proximity.","Finished vanity reveal with a confident half-smile."],"triptych"],
      ["prep_trip_spa_steam","💆‍♀️ Solo: Towel Wrap → Facial Mist → Dewy Glow (1×3)",["Seated relaxed in plush spa robe with hair pinned cleanly back.","Fine hydrating mist catching warm backlit steam around her cheekbones.","Close luminous post-facial portrait showing real hydrated skin micro-pores."],"triptych"],
      ["prep_trip_robe_glam","✨ Solo: Silk Robe Prep → Gloss Touch → Final Glance (1×3)",["Sitting at the marble vanity fastening tiny hoop earrings in silk robe.","Dabbing sheer lip gloss softly while watching herself in warm bulb glow.","Poised final vanity glance with brushed hair and glowing complexion."],"triptych"],
      ["prep_trip_couple_spa","💕 2-Person: Steam Room → Shoulder Press → Warm Laugh (1×3)",["Couple wrapped in matching linen spa robes inside warm misty lounge.","Partner gently massaging her shoulders as she relaxes with eyes closed.","Candid warm smile sharing herbal tea side-by-side after treatment."],"triptych"],
      ["prep_trip_mua_backstage","🛠️ 2-Person: Undereye Dab → Cheek Dust → Ready Reveal (1×3)",["Male makeup artist dabbing luminous concealer delicately under her eyes.","Sweeping soft blush brush across her cheekbone under bright daylight mirrors.","Model turning confidently toward the lens in completed editorial glam."],"triptych"]
    ]
  },
  romance: {
    "🛠️ 2-Person: Active Moments & Dates": [
      ["romance_pillion_sunset","🏍️ Pillion Sunset Ride & Helmet-Off (2×2)",["Seated behind her partner on the motorcycle, hands resting naturally on his leather jacket shoulders at golden hour.","Helmet-off roadside pause as sunset breeze lifts her hair and she glances back with a warm smile.","Close candid over-the-shoulder frame sharing a quiet laugh beside the parked bike.","Leaning gently against his shoulder watching dusk settle over the highway."]],
      ["romance_rainy_umbrella","☔ Rainy Shared Umbrella & Neon (2×2)",["Walking close together beneath one clear umbrella as rain streaks neon city bokeh.","Close two-shot under the umbrella rim with damp hair wisps and warm streetlights.","Looking up through rain-lit lashes with his coat draped over her shoulders.","Pausing beneath a glowing awning in quiet rain-washed intimacy."]],
      ["romance_bistro_flirt","🕯️ Candlelit Bistro Flirt & Table Touch (2×2)",["Across the candlelit table, chin resting lightly on her hand with warm eye contact.","Close-up of fingers brushing across the linen tablecloth beside warm glassware.","Candid mid-laugh moment as warm amber pendant light glows over her hair.","Leaning in slightly across the table with a soft coy half-smile."]],
      ["romance_rooftop_embrace","🌆 Rooftop Embrace & Over-Shoulder Glance (2×2)",["Standing at a dusk rooftop railing with his arm resting gently around her waist.","Turning 3/4 back toward the lens while he leans close near her shoulder.","Soft forehead-to-temple candid pause against city twilight lights.","Warm relaxed portrait catching evening breeze."]],
      ["romance_dress_zip_button_2x2","👗 Dressing Together: Zip, Collar & Hair (2×2)",["Standing behind her slowly zipping up her evening dress as his fingers brush her bare spine.","Gently sweeping her hair aside off her nape while fastening a delicate necklace.","She turns back into his chest straightening his collar/tie with a coy smirk.","Lingering mirror embrace inches apart before heading out."]],
      ["romance_cooking_counter_2x2","🍳 Late-Night Kitchen & Waist Hold (2×2)",["Standing close behind her at the kitchen stove wrapping both arms firmly around her waist.","Brushing loose hair off her cheek while they taste-test together inches apart.","Lifting her lightly onto the kitchen counter with his hands on her hips.","Leaning forehead-to-temple with breathless parted-lip smiles."]],
      ["romance_rain_coat_dry_2x2","🧥 Towel-Drying Hair & Warm Coat Wrap (2×2)",["Stepping inside out of the rain as he gently towel-dries her damp hair.","Draping his warm coat over her bare shoulders with lingering finger touch.","Warming her cold hands between his palms inches apart.","Leaning into his chest with heavy-lidded, grateful eyes."]],
      ["romance_art_studio_paint_2x2","🎨 Canvas Painting & Waist Embrace (2×2)",["Standing chest-to-back behind her at the easel, his hand guiding her brush hand across canvas.","Tucking a stray hair lock behind her ear while whispering near her cheek.","Playfully smudging a dab of paint on her collarbone with a teasing smirk.","Turning in his arms beside the easel for a close parted-lip gaze."]],
      ["romance_guitar_couch_2x2","🎸 Acoustic Couch Lean & Finger Guide (2×2)",["Curled back against his chest on a warm-lit sofa as his hands guide hers over guitar strings.","Chin resting lightly on her shoulder watching her fingers strum.","Turning her head back toward him with a soft dreamy half-smile.","Setting the instrument aside for a close forehead-to-temple pause."]],
      ["romance_packing_suitcase_2x2","🧳 Weekend Trip & Hallway Pull (2×2)",["Stealing his button-down shirt while packing a suitcase together on the bed.","Pulling him down onto the bed edge by his collar with a bold smirk.","His hands resting on her waist as she leans in with parted lips.","Over-the-shoulder doorway glance as they head out."]],
      ["romance_bicycle_park_2x2","🚲 Golden-Hour Walk & Hair Tuck (2×2)",["Walking close along a tree-lined path wheeling a vintage bicycle.","He gently brushes wind-blown hair behind her ear with warm eye contact.","Leaning against the handlebars inches apart sharing a soft lip-bite.","Sunset waist embrace under golden leaves."]],
      ["romance_bookstore_ladder_2x2","📖 Quiet Bookstore Aisle & Waist Steady (2×2)",["Reaching for a high shelf as he steps close behind placing steady hands on her waist.","Stepping down inches from his chest between tall wooden bookshelves.","Brushing fingers over a book spine while holding magnetic eye contact.","Coy downward smile leaning lightly against the shelf."]],
      ["romance_terrace_fairy_lights_2x2","✨ Terrace Fairy Lights & Blanket Sway (2×2)",["Hanging warm string lights together as he steadies her waist from behind.","Wrapping one soft blanket around both shoulders in evening breeze.","Slow cheek-to-cheek sway beneath glowing fairy lights.","Close parted-lip smile catching warm amber bokeh."]],
      ["romance_active_umbrella_walk_2x2","☂️ Shared Umbrella & Cafe Pastry Stop (2×2)",["Walking arm-in-arm under one umbrella past rain-washed shopfronts.","Shaking raindrops off his coat at a cozy cafe doorway.","Sharing warm pastry and espresso across a tiny marble table.","Candid laugh stepping back out together."]],
      ["romance_active_grocery_market_2x2","🌻 Weekend Flower Market & Tote Carry (2×2)",["Picking fresh sunflowers together at a sunlit weekend market stall.","Partner carrying canvas tote while wrapping one arm around her waist.","Tucking a loose hair strand behind her ear in golden morning light.","Walking down cobblestone street smiling back."]],
      ["romance_active_polaroid_walk_2x2","📷 Vintage Camera Walk & City Bridge (2×2)",["Leaning shoulder-to-shoulder reviewing photos on a camera screen at dusk.","Partner snapping a candid close-up of her laughing on the bridge.","Adjusting her scarf/collar against evening river breeze.","Warm two-shot embrace against city lights."]],
      ["romance_rainy_umbrella_2x2","☔ Rainy Cobblestone Umbrella Stroll (2×2)",["Huddled close beneath a shared black umbrella on glistening wet cobblestones.","He drapes his wool coat over her shoulders while pulling her closer from the drizzle.","Warm shopfront bokeh behind her laughing profile as he tucks a damp strand behind her ear.","Foreheads resting together under the umbrella rim in soft golden streetlight."]]
    ],
    "🔥 2-Person: Sexy & Seductive": [
      ["romance_seductive_closeness","🔥 Seductive Closeness & Whisper (2×2)",["His hand resting firmly at the small of her back pulling her close in warm dim amber light.","Soft chin-lift inches apart with parted lips and magnetic, heavy-lidded eye contact.","Leaning in to whisper near her neck and collarbone while her fingers grip his collar.","Intimate slow-embrace silhouette catching warm rim light across shoulders."]],
      ["romance_flirty_tease","😉 Playful Tease & Mirror Pull (2×2)",["Playfully tugging his collar/lapel toward her with a teasing, confident half-smile.","Biting her lower lip softly while glancing up through lashes as he leans in.","His hands resting on her waist in front of a warm mirror as she glances back coyly.","Candid breathless laugh leaning warmly into his chest."]],
      ["romance_kitchen_morning_2x2","☕ Kitchen Counter Morning-After (2×2)",["Seated on the kitchen counter in an oversized shirt as he steps close between her knees.","Holding a warm coffee mug with a cheeky smirk while his hand rests on her hip.","Leaning in inches apart over the counter with parted-lip anticipation.","Candid morning laugh as he kisses her temple in soft sunlight."]],
      ["romance_midnight_balcony_2x2","🌙 Midnight Balcony & Jacket Pull (2×2)",["His jacket draped over her bare shoulders as he wraps both arms around her waist from behind.","Turning her head back toward his cheek with heavy-lidded, magnetic eye contact.","Whispering softly against her neck while city lights blur into warm bokeh.","Leaning close at the railing with a sultry parted-lip half-smile."]],
      ["romance_slow_dance_2x2","💃 Dim Living Room Slow Dance (2×2)",["Swaying close in a dimly lit room, her arms looped loosely around his neck.","Foreheads resting together with eyes half-closed and warm parted lips.","His hand sliding up her spine as she tilts her head back smiling coyly.","Lingering over-the-shoulder gaze in warm amber floor-lamp glow."]],
      ["romance_rainy_car_2x2","🚘 Rainy Car Interior & Fogged Glass (2×2)",["Leaning across the center console inches apart while rain beads across the windshield.","Tracing a finger lightly across his jawline in soft dashboard neon glow.","Head tilted back against the headrest with a teasing, breathless smirk.","Close two-shot silhouette framed by rain-streaked city lights."]],
      ["romance_bedroom_doorway_2x2","🚪 Bedroom Doorway Pull & Gaze (2×2)",["Leaning against the bedroom doorframe tugging him inside by his sleeve with a coy smile.","Pressed lightly against the doorframe as his hand rests on her waist.","Chin tilted upward looking through lashes with parted lips.","Warm shadowed embrace catching soft hallway rim light."]],
      ["romance_tie_pull_2x2","👔 Collar / Tie Pull & Raised-Brow Smirk (2×2)",["Wrapping her fingers around his tie/collar pulling him down to eye level with a bold smirk.","Leaning in close to adjust his collar while biting her lower lip softly.","His hands gripping her waist gently in front of a warm hallway mirror.","Playful wink toward the lens while leaning against his shoulder."]],
      ["romance_poolside_twilight_2x2","🌊 Twilight Poolside & Wet Shoulders (2×2)",["Leaning against the twilight pool edge as he swims close, water glistening on bare shoulders.","His hand brushing wet hair behind her ear with intense, lingering eye contact.","Playful splash-laugh inches apart under warm underwater pool glow.","Close chin-lift gaze with damp lashes and parted lips."]],
      ["romance_couch_tangle_2x2","🛋️ Dim Sofa Lounge & Tangled Close (2×2)",["Curled close beside him on a dim sofa, her hand resting lightly on his chest.","Fingers tangled gently in his hair as she leans in with a dreamy half-lidded gaze.","His thumb tracing her cheekbone while she smiles coyly.","Quiet late-night silhouette resting her chin on his shoulder."]],
      ["romance_elevator_close_2x2","🛗 Late-Night Elevator & Mirror Lean (2×2)",["Stepping close inside a warm brass-lit elevator as he leans beside her shoulder.","Her fingers resting lightly on his chest looking up through lashes.","Reflected together in the elevator mirror with a teasing half-smile.","Whispering inches apart before the doors open."]],
      ["romance_bookshop_corner_2x2","📚 Dim Lounge Corner & Chin-Lift Gaze (2×2)",["Tucked into a quiet lamp-lit corner booth with his arm draped behind her shoulders.","Soft chin-lift turning her face toward his with parted lips.","Her hand resting on his jawline with a coy raised-brow smirk.","Leaning forehead-to-temple in warm golden bokeh."]],
      ["romance_hotel_window_2x2","🌃 City-View Hotel Window Embrace (2×2)",["Standing at floor-to-ceiling night window as he wraps both arms around her waist.","Turning her cheek back toward his lips with heavy-lidded eyes.","Silhouetted inches apart against glittering skyline bokeh.","Soft parted-lip smile resting her head on his chest."]],
      ["romance_fireplace_rug_2x2","🔥 Fireside Lounge & Whispered Laugh (2×2)",["Seated close together by warm fireplace glow, her legs draped lightly across his.","Leaning in to whisper near her ear while firelight dances across cheekbones.","Her fingers tracing his collarbone with a teasing half-smile.","Intimate close portrait in warm amber shadows."]],
      ["romance_vinyl_dance_2x2","🎶 Midnight Vinyl Spin & Waist Pull (2×2)",["Spinning her softly into his arms beside a warm-lit record player.","Catching her waist close with breathless laughter and parted lips.","Cheek-to-cheek sway with her fingers tangled in his hair.","Coy upward glance through lashes in dim lamp light."]],
      ["romance_beach_dusk_2x2","🌅 Twilight Beach & Wind-Swept Embrace (2×2)",["Standing barefoot at twilight shoreline with his hands cupping her waist.","Breeze lifting her hair as he tucks a strand behind her ear.","Foreheads pressed together with warm parted-lip smiles.","Over-the-shoulder sunset silhouette."]],
      ["romance_gallery_whisper_2x2","🖼️ Evening Cocktail & Hallway Pull (2×2)",["Clinking glasses closely in a dim cocktail lounge with intense eye contact.","Leaning in to whisper behind her cocktail glass with a playful smirk.","His hand guiding the small of her back into a quiet alcove.","Tugging his lapel closer with a seductive half-smile."]]
    ],
    "🎞️ 6-Panel Contact (2×3)": [
      ["romance_six_morning_after","☀️ 6-Panel Morning-After Intimacy (2×3)",["Waking up in soft sunlit sheets with a sleepy, affectionate smile.","Slipping into an oversized shirt glancing back over her shoulder.","Leaning against the kitchen counter as he wraps arms around her waist.","Sharing a warm coffee mug with playful eye contact.","Forehead-to-forehead laugh in golden morning window light.","Lingering close-up parted-lip smile."]],
      ["romance_six_candlelight_tease","🕯️ 6-Panel Candlelight to Doorway Tease (2×3)",["Across the candlelit table resting chin on hand with a coy glance.","Fingers brushing slowly across his wrist beside warm glassware.","Tugging his tie/lapel as they step into the dim hallway.","Pressed lightly against the wall with his hand at her waist.","Close neck whisper with heavy-lidded anticipation.","Breathless closing portrait in warm amber bokeh."]],
      ["romance_six_evening_ritual","🥂 6-Panel Evening Together (2×3)",["Helping her slip off her coat at the doorway.","Arms wrapped around her waist at the kitchen counter.","Gently brushing hair behind her ear inches apart.","Slow sway beneath warm floor-lamp glow.","Zipping/adjusting her outfit in front of the mirror.","Breathless candlelit close-up portrait."]],
      ["romance_six_seductive","🎞️ 6-Panel Seductive After-Hours (2×3)",["Doorway arrival glance over her shoulder as he follows close behind.","Hand sliding around her waist pulling her out of the hallway shadow.","Close whisper near her cheek with parted-lip anticipation.","Fingers tangling lightly in his collar in warm golden lamp light.","Mirror reflection embrace with her head tilted back against his shoulder.","Lingering late-night close-up under soft warm bokeh."]],
      ["romance_six_date","🎞️ 6-Panel Date Night Story (2×3)",["Arriving together in warm streetlamp glow.","Candid walk hand-in-hand along evening sidewalk.","Cozy corner table glance over candlelight.","Shared laugh as she tucks hair behind her ear.","Close over-shoulder embrace on balcony.","Serene late-night portrait under soft bokeh."]],
      ["romance_six_pack_1","🏍️ 6-Panel Highway Sunset Ride (2×3)",["Panel 1: Helmet prep.","Panel 2: Pillion hold.","Panel 3: Coastal cruise.","Panel 4: Roadside pause.","Panel 5: Helmet-off breeze.","Panel 6: Dusk embrace."],null,1],
      ["romance_six_pack_2","☔ 6-Panel Monsoon Night Walk (2×3)",["Panel 1: Umbrella open.","Panel 2: Neon crosswalk.","Panel 3: Coat over shoulders.","Panel 4: Awning shelter.","Panel 5: Close cheek rest.","Panel 6: Rain-lit smile."],null,1],
      ["romance_six_pack_3","☕ 6-Panel Sunday Morning Home (2×3)",["Panel 1: Sunlit sheets.","Panel 2: Oversized shirt.","Panel 3: Kitchen stove hug.","Panel 4: Coffee clink.","Panel 5: Counter sit.","Panel 6: Warm kiss-close."],null,1],
      ["romance_six_pack_4","🕯️ 6-Panel Bistro to Rooftop (2×3)",["Panel 1: Candlelit toast.","Panel 2: Table hand-brush.","Panel 3: Hallway tie pull.","Panel 4: Elevator mirror.","Panel 5: Rooftop waist hug.","Panel 6: Skyline gaze."],null,1],
      ["romance_six_pack_5","👗 6-Panel Getting Ready Together (2×3)",["Panel 1: Dress zip-up.","Panel 2: Nape necklace.","Panel 3: Collar adjust.","Panel 4: Mirror embrace.","Panel 5: Doorway pull.","Panel 6: Stepping out."],null,1],
      ["romance_six_pack_6","🎨 6-Panel Art & Vinyl Evening (2×3)",["Panel 1: Record spin.","Panel 2: Easel waist hold.","Panel 3: Paint smudge.","Panel 4: Couch guitar.","Panel 5: Slow sway.","Panel 6: Lamp-lit close."],null,1],
      ["romance_six_pack_7","🌅 6-Panel Beach Twilight Date (2×3)",["Panel 1: Barefoot walk.","Panel 2: Wind hair tuck.","Panel 3: Shoreline hug.","Panel 4: Forehead press.","Panel 5: Jacket wrap.","Panel 6: Sunset silhouette."],null,1],
      ["romance_six_pack_8","🚘 6-Panel Late-Night Drive (2×3)",["Panel 1: Passenger lean.","Panel 2: Rainy windshield.","Panel 3: Console hand-hold.","Panel 4: Jawline trace.","Panel 5: Parked glow.","Panel 6: Parted-lip smile."],null,1],
      ["romance_six_pack_9","📚 6-Panel Rainy Bookstore & Tea (2×3)",["Panel 1: Aisle browse.","Panel 2: High-shelf waist steady.","Panel 3: Quiet whisper.","Panel 4: Corner booth.","Panel 5: Shared book.","Panel 6: Coy smile."],null,1],
      ["romance_six_pack_10","✨ 6-Panel Terrace Fairy Lights (2×3)",["Panel 1: Hanging lights.","Panel 2: Blanket share.","Panel 3: Wine clink.","Panel 4: Slow dance.","Panel 5: Neck whisper.","Panel 6: Warm bokeh portrait."],null,1]
    ],
    "🔥 2-Person: Intimate & Candid": [
      ["romance_midnight_kitchen_2x2","🍷 Midnight Kitchen Slow Dance & Wine (2×2)",["Barefoot on warm kitchen tiles pouring red wine under soft under-cabinet glow.","Leaning back against the counter as he steps close, hands resting lightly at her waist.","Impromptu slow dance in low amber light with her cheek resting near his collarbone.","Candid close-up laughter eye-to-eye over the counter."]]
    ],
    "🎞️ 1×3 Triptych (3 Panels)": [
      ["rom_trip_golden_date","💕 Forehead Rest → Whispered Laugh → Slow Embrace (1×3)",["Quiet forehead-to-forehead pause in warm golden-hour light.","Mid-laugh candid moment as he brushes hair from her cheek.","Close warm embrace with natural eye contact."],"triptych"],
      ["rom_trip_bike_ride","🏍️ Helmet Off → Wind-Swept Ride → Sunset Stop (1×3)",["Leaning against the parked motorcycle as sunset light hits both riders.","Tracking shot of her holding his waist with wind-swept hair.","Intimate roadside stop overlooking the horizon."],"triptych"],
      ["rom_trip_rain_city","🌧️ 2-Person: Shared Umbrella → Awning Pause → Wet Street Glow (1×3)",["Walking shoulder-to-shoulder beneath a clear umbrella on rain-slicked cobblestones.","Pausing under a warm cafe awning as he brushes damp hair off her cheek.","Intimate close portrait framed by amber neon reflections in puddles."],"triptych"],
      ["rom_trip_bistro_night","🕯️ 2-Person: Wine Toast → Across-Table Gaze → Street Walk (1×3)",["Candlelit linen bistro toast with warm effortless smiles.","Quiet lingering look over glassware with fingers lightly touching.","Arm-in-arm late-night walk down a glowing quiet avenue."],"triptych"],
      ["rom_trip_morning_coffee","☕ 2-Person: Kitchen Pour → Shoulder Lean → Shared Smile (1×3)",["Leaning beside a sunlit marble kitchen counter pouring espresso together.","Her head resting lightly against his shoulder near bright sheer curtains.","Candid morning laugh over warm ceramic mugs in soft window light."],"triptych"],
      ["rom_trip_rooftop_dusk","🌇 2-Person: Railing View → Waist Hold → City Bokeh (1×3)",["Side-by-side overlooking dusk skyline lights with breeze moving her hair.","His arm wrapped securely at her waist as she glances back over her shoulder.","Close twilight embrace bathed in soft violet-gold horizon glow."],"triptych"]
    ]
  },
  gym: {
    "💋 Solo Training & Seductive": [
      ["gym_reformer_pilates","🧘‍♀️ Reformer Pilates Flow & Core Check (2×2)",["Seated upright on the reformer carriage adjusting straps in crisp sunlit studio.","Controlled plank / carriage extension showing sleek athletic posture and focused breath.","Mid-set stretch pause catching natural dewy sheen across shoulders and collarbones.","Calm post-session seated recovery with relaxed shoulders."]],
      ["gym_mirror_lift","🏋️‍♀️ Gym Mirror Check & Lifting Focus (2×2)",["Pre-lift setup beside the rack checking grip and posture.","Focused compound lift execution with authentic muscular engagement.","Quick hydration / towel pause between sets under crisp overhead gym light.","Accomplished post-set portrait in fitted activewear."]],
      ["gym_boxing_bag","🥊 Boxing Wrap, Bag Work & Post-Round (2×2)",["Tightening hand wraps on the bench before stepping up to the heavy bag.","Dynamic mid-punch strike against the leather bag with hair in motion.","Between-round catch-breath leaning lightly against ring ropes.","Post-round recovery portrait with authentic exertion glow."]],
      ["gym_rooftop_cardio","☀️ Rooftop Conditioning & Sprint Recovery (2×2)",["Golden-hour warmup stretch on an open rooftop turf.","Dynamic conditioning lunge / sprint stride against city skyline.","Resting hands on knees / waist catching breath in warm sunset rim light.","Cool-down recovery portrait with natural post-cardio glow."]],
      ["gym_mirror_flex_flirt_2x2","🪞 Gym Mirror Check & Strap Adjust (2×2)",["Facing the gym mirror adjusting her activewear strap with a confident sultry half-smile.","Turned 3/4 sideways glancing back over her shoulder with a coy smirk.","Raising one arm behind her head fixing her high ponytail with a relaxed torso arch.","Leaning slightly toward the mirror with a playful wink."]],
      ["gym_locker_room_tease_2x2","💧 Locker Bench Towel & Dewy Glow (2×2)",["Seated on the locker-room bench with a towel draped over one shoulder and parted-lip smile.","Wiping dewy sheen along her collarbone while gazing up through lashes.","Leaning forward with elbows on knees and a flirty raised-brow smirk.","Pulling hair tie loose with a dreamy post-workout gaze."]],
      ["gym_pilates_arch_2x2","✨ Reformer Back-Arch & Lash Gaze (2×2)",["Graceful reformer/mat back-arch stretch catching warm sunlit studio rim light.","Seated upright adjusting hair wisps with a soft lip-bite and dreamy eyes.","Resting fingertips lightly on her collarbone with a dewy post-pilates sheen.","Coy over-the-shoulder glance toward the lens."]],
      ["gym_yoga_mat_closeup_2x2","🌸 Yoga Mat Forward Lean & Wink (2×2)",["Seated cross-legged on the mat leaning forward toward the lens with a sultry half-smile.","Raising both hands to re-tie her messy bun while glancing sideways coyly.","Chin resting lightly on knuckles during cool-down breath with warm eyes.","Playful wink with glowing skin in soft studio daylight."]],
      ["gym_rooftop_sunset_tease_2x2","🌅 Rooftop Golden-Hour Zip & Glance (2×2)",["Unzipping her cropped track jacket slightly in golden sunset light with a confident smirk.","Turned 3/4 sideways glancing back over her shoulder against the city skyline.","Hands resting on waist catching breath with parted lips.","Leaning closer toward the camera with a warm playful wink."]],
      ["gym_treadmill_cooldown_2x2","🏃‍♀️ Cooldown Walk & Ponytail Pull (2×2)",["Slow cooldown walk gripping treadmill rails with dewy post-cardio glow and parted-lip smile.","Pulling hair tie loose so damp waves fall over her shoulders.","Sipping water while glancing sideways through lashes.","Leaning forward on the console with a playful wink."]],
      ["gym_kettlebell_pause_2x2","🔔 Kettlebell Rest & Collarbone Glow (2×2)",["Seated on plyo box between sets with hands resting on knees and sultry half-smile.","Raising one arm behind her head stretching shoulders with dreamy eyes.","Turned 3/4 sideways glancing back over her shoulder.","Leaning toward the lens with a cheeky raised-brow smirk."]],
      ["gym_solo_jump_box_2x2","📦 Plyo Box Step-Up & Recovery (2×2)",["Dynamic step-up onto plyo box with focused athletic poise.","Seated on box edge wiping brow with towel.","Adjusting ponytail in sunlit studio.","Confident post-set portrait."]],
      ["gym_solo_resistance_band_2x2","🎗️ Glute Band Warmup & Mirror Check (2×2)",["Adjusting fabric resistance band just above knees.","Controlled lateral walk in front of floor mirror.","Turned 3/4 sideways checking posture.","Playful wink catching breath."]],
      ["gym_solo_barbell_load_2x2","🏋️‍♀️ Plate Loading & Chalk Grip (2×2)",["Sliding matte-black weight plate onto barbell sleeve.","Dusting chalk lightly onto palms before lift.","Intense focus gripping knurled bar.","Accomplished post-lift half-smile."]],
      ["gym_solo_balcony_stretch_2x2","☀️ Post-Run Terrace Stretch & Glow (2×2)",["Standing quad stretch resting hand on sunlit railing.","Overhead shoulder stretch with dewy collarbone sheen.","Leaning lightly on railing looking sideways.","Golden-hour recovery smile."]],
      ["gym_pilates_stretch_2x2","🩰 Sunlit Mat Pilates & Cooldown Stretch (2×2)",["Seated cross-legged on studio mat tying hair into a high sleek ponytail before flow.","Controlled swan-dive back extension bathed in morning window light.","Deep seated hamstring stretch catching subtle post-workout dewy skin sheen.","Relaxed cooldown towel-dab portrait against sunlit hardwood studio wall."]]
    ],
    "🔥 2-Person: Sexy & Seductive": [
      ["gym_partner_flirt_2x2","🔥 Training Partner Spot & Flirt (2×2)",["Training partner standing close behind her waist spotting her posture at the rack as she glances back with a flirty smirk.","Playful between-set water-bottle / towel tease inches apart under crisp gym lighting.","Leaning shoulder-to-shoulder at the studio mirror checking form with a coy parted-lip smile.","Post-workout stretch with partner's hand steadying her shoulder and warm eye contact."]],
      ["gym_coach_stretch_2x2","🧘‍♀️ Partner-Assisted Stretch & Eye Contact (2×2)",["Partner kneeling behind her mat gently guiding her shoulder stretch while she tilts her head back smiling coyly.","Close two-shot during seated hamstring stretch with lingering, playful eye contact.","Partner's hands resting lightly on her waist during balance check with a raised-brow smirk.","Post-stretch recovery lean sharing a quiet laugh on the mat."]],
      ["gym_partner_rack_banter_2x2","🏋️‍♀️ Barbell Hip-Hinge & Waist Handling (2×2)",["Trainer/partner standing close behind her at the barbell rack, hands firmly gripping her waist and hips to guide her hinge posture.","His fingers gently sweeping damp hair off her neck and shoulder before she lifts.","Guiding her wrists and elbows along the bar from behind, chest close to her back as their eyes meet in the mirror.","Resting a steady hand at the small of her back between sets while she looks back with a sultry parted-lip smile."]],
      ["gym_boxing_wrap_flirt_2x2","🥊 Partner Hand-Wrap & Ring Tease (2×2)",["Partner kneeling/leaning close wrapping her knuckles while she looks down with a soft seductive smirk.","Partner stepping close to guide her guard and waist rotation with hands on her hips.","Leaning together against the ring ropes catching breath with dewy post-round glow.","Playful chin-tap tease with a cheeky parted-lip smile."]],
      ["gym_partner_plank_tease_2x2","🔥 Core Plank Waist-Guide & Hair Sweep (2×2)",["Male trainer/partner kneeling beside her mat with both hands resting firmly on her waist guiding her core alignment.","Leaning close to gently sweep damp hair strands off her neck and shoulder as she glances up through lashes.","His hands steadying her hips and lower back during a slow mat stretch while she tilts her head back with a coy half-smile.","Seated close on the mat as his thumb brushes her collarbone adjusting her posture."]],
      ["gym_partner_dumbbell_spot_2x2","💪 Seated Bench Spot & Mirror Glance (2×2)",["Seated on incline bench while partner stands close behind guiding her elbows with lingering mirror eye contact.","Looking up over her shoulder at him with a soft lip-bite between reps.","Partner resting a hand lightly on her shoulder during post-set breath.","Playful wink together in the gym mirror."]],
      ["gym_partner_squat_spot_2x2","🍑 Close Squat Spot & Smirk Back (2×2)",["Partner standing close behind her waist during rack setup with playful eye contact in mirror.","Leaning back slightly between sets catching breath with a coy half-smile.","Partner adjusting her weight belt / waist with lingering touch.","Shared laugh leaning against the barbell rack."]],
      ["gym_partner_towel_wipe_2x2","💧 Post-Set Towel Wipe & Cheeky Wink (2×2)",["Partner gently dabbing sweat off her cheek/neck with a gym towel inches apart.","She holds his wrist with a teasing, heavy-lidded gaze.","Partner sweeping damp hair off her neck and wiping sweat gently along her collarbone.","Playful wink in warm post-cardio glow."]],
      ["gym_partner_acro_balance_2x2","🤸‍♀️ Partner Yoga Balance & Forehead Close (2×2)",["Partner steadying her waist and hands during a studio balance pose inches apart.","Losing balance slightly into a breathless laugh against his chest.","Seated cross-legged facing each other holding wrists with coy eye contact.","Forehead-to-temple cool-down pause on the mat."]],
      ["gym_partner_reformer_assist_2x2","🧘‍♀️ Reformer Pilates Assist & Collarbone Gaze (2×2)",["Coach/partner leaning over the reformer adjusting her shoulder alignment.","She glances up through lashes with a parted-lip half-smile.","Partner holding her ankle/strap steady during a graceful extension.","Coach/partner kneeling beside the reformer resting hands on her waist and shoulders to guide her cool-down arch."]],
      ["gym_partner_cable_crossover_2x2","⚡ Cable Alignment, Waist Grip & Mirror Gaze (2×2)",["Trainer/partner standing chest-to-back behind her, hands guiding her waist and ribcage alignment inside the cable frame.","His hands sliding smoothly up to guide her elbows and shoulders while their eyes lock in the gym mirror.","Gently gathering and adjusting her ponytail clear of her neck between reps as she leans slightly back.","Standing inches apart beside the cable stack, his hand resting lightly at her hip with a parted-lip half-smile."]],
      ["gym_partner_rooftop_sprint_2x2","🌇 Rooftop Turf Cooldown & Waist Hug (2×2)",["Catching breath side-by-side on sunset rooftop turf with dewy skin.","Partner draping an arm around her shoulders pulling her close.","Turning her face up toward his with a soft lip-bite.","Golden-hour silhouette walking off the turf together."]],
      ["gym_partner_locker_doorway_2x2","🚪 Studio Hallway Lean & Gym Bag Pull (2×2)",["Leaning against the studio doorway after class tugging his hoodie sleeve.","Partner leaning one hand on the doorframe beside her head smiling.","Coy upward gaze with parted lips and messy high ponytail.","Playful wink stepping out together."]],
      ["gym_partner_jump_rope_2x2","🔥 Waist Posture Check & Hair-Tie Assist (2×2)",["Trainer/partner standing behind her adjusting her waist and hip angle before conditioning intervals.","Gently tucking loose damp strands behind her ear and smoothing her ponytail while she looks up through lashes.","His hands resting on her shoulders steadying her breathing between intervals, faces inches apart.","Leaning close beside the rack as he guides her chin/posture with a lingering half-smile."]],
      ["gym_partner_foam_roller_2x2","✨ Mat Recovery & Shoulder Press (2×2)",["Seated on mat as partner kneels behind gently pressing her shoulders down into stretch.","Tilting her head back onto his knee/arm looking up coyly.","Passing her a cold drink with lingering finger brush.","Soft relaxed post-workout smile."]],
      ["gym_partner_pullup_assist_2x2","🏋️‍♂️ Pull-Up Bar Waist Assist & Eye Lock (2×2)",["Partner standing close beneath the pull-up bar hands at her waist assisting reps.","Dropping down inches in front of him with a breathless parted-lip smile.","Chalking hands together with playful eye contact.","Mirror check together smiling."]],
      ["gym_partner_sauna_glow_2x2","🔥 Post-Workout Sauna Glow & Close Sit (2×2)",["Seated close on warm cedar sauna bench wrapped in towels with dewy skin.","Partner leaning in to brush damp hair off her neck.","Heavy-lidded gaze through warm steam.","Coy parted-lip smile leaning against his shoulder."]],
      ["gym_partner_selfie_mirror_2x2","📸 Couple Gym Mirror Pose & Waist Grip (2×2)",["Standing together in front of full-length gym mirror, his hand resting on her waist.","She leans back against his chest with a cheeky smirk.","Turning 3/4 sideways looking back at him through lashes.","Playful wink into the mirror."]]
    ],
    "🎞️ 6-Panel Contact (2×3)": [
      ["gym_six_partner_chemistry","🔥 6-Panel Partner Spot & Flirt (2×3)",["Gym arrival greeting with a playful smile.","Partner wrapping her hands / spotting at the rack.","Close upward eye contact during heavy lift setup.","Between-set water & towel tease inches apart.","Partner-assisted mat stretch with coy glance.","Mirror check together with a cheeky wink."]],
      ["gym_six_seductive_sweat","💋 6-Panel Post-Workout Seduction (2×3)",["Mirror strap adjust with sultry half-smile.","Arm-lift ponytail fix with dewy collarbone sheen.","Mat back-arch stretch looking through lashes.","Towel trace along neck with soft lip-bite.","3/4 over-shoulder glance in warm rim light.","Leaning close with a playful wink."]],
      ["gym_six_active_coaching","🏋️‍♀️ 6-Panel Active Form & Waist Coaching (2×3)",["Partner adjusting her ponytail clear of her neck.","Hands firmly gripping her waist to set deadlift hinge.","Guiding her elbows & ribs during overhead press in mirror.","Stepping inside cable stack to steady her hip alignment.","Kneeling on mat assisting her shoulder/hamstring stretch.","Sweeping hair off collarbone with a coy post-set wink."]],
      ["gym_six_circuit","🎞️ 6-Panel Training Circuit (2×3)",["Pre-workout arrival and hair tie adjustment.","Warmup mobility stretch on mat.","Peak heavy lift / resistance tension.","High-energy cardio / bag interval.","Mid-set hydration & towel pause.","Post-workout recovery glow."]],
      ["gym_six_pack_1","🏋️‍♀️ 6-Panel Heavy Leg Day (2×3)",["Panel 1: Belt & wrist wrap.","Panel 2: Squat rack setup.","Panel 3: Peak lift depth.","Panel 4: RDL hinge.","Panel 5: Towel & breath.","Panel 6: Mirror check."],null,1],
      ["gym_six_pack_2","🧘‍♀️ 6-Panel Reformer Pilates Flow (2×3)",["Panel 1: Carriage seat.","Panel 2: Strap adjust.","Panel 3: Plank extension.","Panel 4: Back-arch stretch.","Panel 5: Dewy pause.","Panel 6: Calm portrait."],null,1],
      ["gym_six_pack_3","🥊 6-Panel Boxing Ring Conditioning (2×3)",["Panel 1: Hand wraps.","Panel 2: Bag jab-cross.","Panel 3: Hook motion.","Panel 4: Ring rope rest.","Panel 5: Sweat sheen.","Panel 6: Post-round smile."],null,1],
      ["gym_six_pack_4","🔥 6-Panel Trainer Waist & Form Set (2×3)",["Panel 1: Ponytail fix.","Panel 2: Waist hinge cue.","Panel 3: Mirror elbow guide.","Panel 4: Cable spot.","Panel 5: Mat stretch.","Panel 6: Coy post-set smirk."],null,1],
      ["gym_six_pack_5","☀️ 6-Panel Rooftop Turf HIIT (2×3)",["Panel 1: Turf warmup.","Panel 2: Sprint stride.","Panel 3: Kettlebell swing.","Panel 4: Hands-on-knees breath.","Panel 5: Jacket zip.","Panel 6: Sunset glow."],null,1],
      ["gym_six_pack_6","💪 6-Panel Upper-Body & Back Day (2×3)",["Panel 1: Lat pulldown.","Panel 2: Dumbbell curl.","Panel 3: Shoulder press.","Panel 4: Cable fly.","Panel 5: Hydration pause.","Panel 6: Mirror flex."],null,1],
      ["gym_six_pack_7","💧 6-Panel Locker Room Cooldown (2×3)",["Panel 1: Bench sit.","Panel 2: Towel drape.","Panel 3: Hair tie loose.","Panel 4: Water sip.","Panel 5: Strap adjust.","Panel 6: Cheeky wink."],null,1],
      ["gym_six_pack_8","🌸 6-Panel Morning Yoga Flow (2×3)",["Panel 1: Mat roll-out.","Panel 2: Seated breath.","Panel 3: Cobra arch.","Panel 4: Twist stretch.","Panel 5: Hair tuck.","Panel 6: Serene smile."],null,1],
      ["gym_six_pack_9","⚡ 6-Panel Partner Cable & Bench (2×3)",["Panel 1: Bench spot.","Panel 2: Waist grip.","Panel 3: Cable align.","Panel 4: Towel wipe.","Panel 5: Stretch assist.","Panel 6: Shared wink."],null,1],
      ["gym_six_pack_10","🏃‍♀️ 6-Panel Treadmill & Core (2×3)",["Panel 1: Stride warmup.","Panel 2: Tempo run.","Panel 3: Cooldown walk.","Panel 4: Mat plank.","Panel 5: Neck wipe.","Panel 6: Glowing portrait."],null,1],
      ["gym_six_pack_11","📸 6-Panel Editorial Activewear Look (2×3)",["Panel 1: Wide gym stance.","Panel 2: Mirror profile.","Panel 3: Arm-lift ponytail.","Panel 4: Chalk hands.","Panel 5: Over-shoulder.","Panel 6: Closing portrait."],null,1]
    ],
    "🛠️ 2-Person: Active Work & Craft": [
      ["gym_deadlift_form_hands_2x2","🏋️‍♀️ Deadlift Hinge & Hip-Guide (2×2)",["Trainer standing close behind her gripping her waist and hips to set her deadlift hinge.","Guiding her wrists along the knurled bar while checking mirror alignment.","Hands resting firmly at her waist/shoulders at top lockout as she catches breath.","Sweeping damp hair off her neck between sets with a coy half-smile."]],
      ["gym_lat_pulldown_back_2x2","💪 Lat Pulldown Back & Hair Adjust (2×2)",["Seated at lat pulldown as trainer stands behind adjusting her ponytail clear of the bar.","His fingers tracing along her shoulder blades and upper back to cue lat engagement.","Leaning over her shoulders guiding her elbows downward during slow reps.","She tilts her head back looking up at him with a parted-lip smile."]],
      ["gym_hip_thrust_bench_2x2","🔥 Bench Hip-Thrust & Waist Spot (2×2)",["Kneeling beside the bench steadying the barbell pad across her hips.","His hands guiding her waist and hip alignment at the top of the rep.","Gently brushing sweat-dampened strands off her cheek while she rests against the bench.","Close eye-level smirk between sets."]],
      ["gym_overhead_press_spot_2x2","⚡ Overhead Press & Rib Brace (2×2)",["Standing chest-to-back behind her gripping her waist/ribs to stabilize her core before pressing.","Guiding her elbows upward during dumbbell press while their eyes meet in the mirror.","Catching the dumbbells lightly with her as she lowers to shoulder height.","Resting a steady hand on her hip with a warm post-set smile."]],
      ["gym_lunge_balance_waist_2x2","🦵 Walking Lunge & Waist Balance (2×2)",["Stepping beside her with both hands steadying her waist during deep lunges.","Kneeling slightly to align her front knee while glancing up with a smirk.","Tucking loose hair behind her ear as she pauses mid-floor.","Standing close catching breath with his hand at the small of her back."]],
      ["gym_pilates_cadillac_work_2x2","🧘‍♀️ Pilates Strap & Spine Alignment (2×2)",["Trainer leaning over the apparatus fastening ankle/hand straps cleanly.","Guiding her spinal roll-down with warm hands on her waist and shoulders.","Supporting her lower back during a graceful chest-open arch.","Seated close at the edge with heavy-lidded eye contact."]],
      ["gym_stretch_hamstring_work_2x2","✨ Assisted Leg & Back Stretch (2×2)",["Kneeling on the mat gently guiding her ankle upward into a deep hamstring stretch.","Seated behind her pressing gently on her shoulders to deepen her forward fold.","Sweeping damp hair off her bare neck as she tilts her head back.","Quiet close cool-down pause inches apart."]],
      ["gym_kettlebell_swing_cue_2x2","🔔 Kettlebell Swing & Hip-Snap Cue (2×2)",["Standing behind her gripping her waist to cue a sharp hip-hinge before swings.","Checking her shoulder pack from behind as she grips the kettlebell handle.","Dabbing sweat along her collarbone with a towel between rounds.","Leaning against the rack together with a coy wink."]],
      ["gym_battle_ropes_core_2x2","🌊 Battle Ropes & Core Steady (2×2)",["Standing close behind gripping her waist to anchor her stance during battle-rope waves.","Sweeping flyaway hair off her face as she drops the ropes catching breath.","Hands resting on her shoulders steadying her breathing inches apart.","Breathless parted-lip half-smile looking up at him."]],
      ["gym_active_barbell_row_2x2","🏋️‍♀️ Bent-Over Row & Lower-Back Cue (2×2)",["Trainer standing beside her resting hand on her lower back/waist to cue flat spine.","Guiding her elbows back toward hips during barbell row.","Sweeping damp hair clear of her face between reps.","Standing upright catching breath with his hand on her shoulder."]],
      ["gym_active_tricep_dip_2x2","💪 Bench Dip & Shoulder Pack Assist (2×2)",["Trainer standing behind bench guiding her shoulders down away from ears.","Hands steadying her waist during slow eccentric descent.","Adjusting her ponytail over one shoulder between sets.","Seated on bench looking up at him with a warm smile."]],
      ["gym_active_romanian_dl_2x2","🔥 Dumbbell RDL & Hip-Hinge Touch (2×2)",["Trainer standing close behind placing hands on her hips to guide slow RDL hinge.","Checking hamstring tension and knee softness in the wall mirror.","Guiding her torso upright at lockout with steady hands on waist.","Shared mirror glance catching breath."]],
      ["gym_active_pullup_grip_2x2","⚡ Pull-Up Bar Grip & Waist Lift (2×2)",["Trainer lifting/guiding her hands onto the high pull-up bar.","Standing directly beneath with hands firmly around her waist assisting reps.","Steadying her hips as she lowers cleanly to the floor.","Brushing chalk off hands with a coy smile."]],
      ["gym_active_core_twist_2x2","🌀 Seated Russian Twist & Posture Cue (2×2)",["Kneeling in front holding her feet/ankles steady on the mat.","Leaning close to align her shoulders and core twist.","Passing weight/medicine ball smoothly mid-set.","Sitting close on mat catching breath."]],
      ["gym_active_foam_roll_2x2","✨ Assisted Foam-Roll & Upper-Back Press (2×2)",["Trainer kneeling beside mat guiding foam roller beneath her upper back.","Gently pressing her shoulders open into chest stretch.","Sweeping hair clear of her neck during thoracic extension.","Relaxed post-recovery smile."]]
    ],
    "🥊 Strength & Conditioning": [
      ["gym_boxing_wrap_2x2","🥊 Heavy Bag & Hand-Wrap Focus (2×2)",["Wrapping matte-black cotton hand wraps tightly around wrists in moody loft light.","Sharp mid-jab impact against leather heavy bag with flying sweat mist.","Leaning forearm against bag catching breath with intense focused gaze.","Gloves slung over one shoulder in candid post-round portrait."]]
    ],
    "🎞️ 1×3 Triptych (3 Panels)": [
      ["gym_trip_lift_progression","🏋️‍♀️ Setup Grip → Peak Lift → Post-Set Breath (1×3)",["Chalking hands and setting a focused athletic grip before the lift.","Peak isometric exertion mid-rep with authentic posture and gym lighting.","Post-set recovery pause catching breath with natural perspiration sheen."],"triptych"],
      ["gym_trip_trainer_duo","🔥 2-Person: Coach Cue → Assisted Rep → Fist Bump (1×3)",["Male coach standing beside her adjusting posture before the working set.","Active spotted rep with coach guiding form closely.","Post-set smile and celebratory fist bump between athlete and coach."],"triptych"],
      ["gym_trip_pilates_flow","🧘 Solo: Mat Reach → Reformer Hold → Calm Breath (1×3)",["Graceful warm-up stretch lengthening across a sunlit cork mat.","Controlled Reformer carriage plank hold showing poised core tension.","Seated post-session breath catching soft north window light."],"triptych"],
      ["gym_trip_boxing_round","🥊 Solo: Hand Wrap → Heavy Bag Jab → Post-Round Sweat (1×3)",["Focused close-up wrapping crisp cotton boxing hand wraps before training.","Dynamic jab pivot against swinging dark leather heavy bag.","Leaning against ring ropes catching breath with glistening skin sheen."],"triptych"],
      ["gym_trip_partner_mirror","📸 2-Person: Warm-Up Banter → Spotter Lift → Mirror Flex (1×3)",["Couple laughing lightly while stretching together near sunlit turf lane.","Focused partner spot during heavy dumbbell press with attentive eye contact.","Post-workout gym mirror check standing close with relaxed confident smiles."],"triptych"],
      ["gym_trip_coach_stretch","🛠️ 2-Person: Mobility Assist → Sled Drive → Water Break (1×3)",["Male trainer guiding gentle shoulder mobility stretch on matte mat.","High-energy turf sled push with coach pacing and cueing alongside.","Side-by-side cooldown sip from matte flasks smiling warmly."],"triptych"]
    ]
  },
  beach_resort: {
    "💋 Solo Beach & Poolside": [
      ["beach_solo_infinity_edge_2x2","🏖️ Infinity Pool Edge & Wet Hair Sweep (2×2)",["Resting elbows on sunlit infinity pool ledge with wet hair slicked back and sultry gaze.","Rising slowly from the water sweeping gleaming wet strands over one shoulder.","Turned 3/4 sideways catching golden water reflections across bare collarbones.","Leaning toward the lens with a parted-lip sun-kissed half-smile."]],
      ["beach_solo_cabana_linen_2x2","☀️ Private Cabana & Unbuttoned Linen (2×2)",["Seated in a breezy linen cabana wearing an unbuttoned resort shirt over bikini top.","Slipping one shirt shoulder down to expose sun-warmed collarbone and strap.","Chin resting lightly on knuckles gazing out toward turquoise waves.","Playful wink catching dappled palm-leaf shadows."]],
      ["beach_solo_yacht_bow_2x2","⛵ Yacht Deck Sun-Lounger & Breeze (2×2)",["Reclined back on white yacht deck cushion with ocean breeze lifting her hair.","Tucking wind-blown strands behind her ear with a coy half-smile.","Adjusting halter swimwear strap while glancing sideways at the horizon.","Direct lens contact with dewy golden-hour skin glow."]],
      ["beach_solo_crochet_pareo_2x2","🐚 Sheer Crochet Cover-Up & Pareo Tie (2×2)",["Standing on warm sand tying a sheer silk pareo skirt loosely at her hip.","Turned 3/4 sideways showing open-back crochet cover-up silhouette.","Fingertips grazing her salt-misted collarbone with heavy-lidded eyes.","Soft parted-lip smile in golden sunset rim light."]],
      ["beach_solo_outdoor_shower_2x2","🚿 Resort Outdoor Rain-Shower Rinse (2×2)",["Standing beneath tropical stone outdoor shower with water beads glistening on bare shoulders.","Tilting head back to rinse ocean salt from hair with eyes softly closed.","Pressing wet hair back off her face looking through wet lashes.","Wrapped in plush resort towel smiling coyly."]],
      ["beach_solo_pack_1","🌅 Sunset Shoreline & Wet Strands (2×2)",["Walking ankle-deep in foaming tide at sunset.","Sweeping damp hair across one shoulder.","Over-shoulder look back with coy smile.","Close golden-hour portrait."]],
      ["beach_solo_pack_2","🥥 Poolside Lounger & Coconut Drink (2×2)",["Seated on teak lounger adjusting bikini strap.","Sipping chilled coconut with raised-brow smirk.","Back-lean arch soaking up afternoon sun.","Playful wink over sunglasses."]],
      ["beach_solo_pack_3","🌊 Cliffside Villa Balcony & Silk Robe (2×2)",["Leaning on stone terrace overlooking cove in silk resort robe.","Breeze catching loose hair wisps across cheek.","Fingertips on bare collarbone with dreamy gaze.","Sultry parted-lip half-smile."]],
      ["beach_solo_pack_4","👙 Metallic Swimwear & Sunblock Sheen (2×2)",["Smoothing shimmering sun oil across bare shoulders.","Arm-lift behind head lifting beach-waved hair.","Turned 3/4 showing sculpted waistline.","Confident direct gaze."]],
      ["beach_solo_pack_5","🌴 Palm Hammock & Lazy Afternoon (2×2)",["Lounging in woven hammock between palms.","Chin dipped looking up through lashes.","Hair tumbling softly over hammock edge.","Warm sun-drenched smile."]],
      ["beach_solo_pack_6","🥂 Overwater Bungalow Ladder (2×2)",["Seated on wooden deck dangling feet above clear lagoon.","Climbing ladder wet from ocean dip.","Wringing water from hair ends over shoulder.","Radiant candid smile."]],
      ["beach_solo_pack_7","🖤 Black Cut-Out Monokini Editorial (2×2)",["Standing poolside in sleek cut-out monokini.","3/4 turn highlighting waist and shoulder line.","Soft lip-bite in crisp architectural sun.","Poised medium portrait."]],
      ["beach_solo_pack_8","👒 Wide-Brim Straw Hat & Shade (2×2)",["Peeking playfully from beneath wide-brim straw hat.","Lifting hat brim with one hand and coy smirk.","Hat resting on back revealing bare shoulders.","Warm sunlit wink."]],
      ["beach_solo_pack_9","🌊 Limestone Cove & Sea Spray (2×2)",["Leaning against warm coastal rock in sea mist.","Salt-textured waves framing cheekbones.","Looking back over bare shoulder.","Serene parted-lip gaze."]],
      ["beach_solo_pack_10","✨ Neon Pool Night Swim (2×2)",["Floating at edge of glowing turquoise night pool.","Wet hair slicked back under underwater light.","Resting chin on pool tile with sultry gaze.","Cheeky late-night wink."]],
      ["beach_golden_surf_2x2","🌅 Golden Hour Surf & Wet-Hair Toss (2×2)",["Ankle-deep in foaming golden-hour surf looking back over bare shoulder.","Dramatic wet-hair toss sending sunlit sea droplets arcing through warm backlight.","Walking along wet sand shoreline with linen cover-up slipping off one shoulder.","Sun-kissed close-up portrait with salt-textured strands and warm ocean horizon."]],
      ["beach_cabana_lounge_2x2","🥥 Private Cabana Linen & Espresso (2×2)",["Lounging on crisp white cabana cushions beneath billowing sheer linen drapes.","Adjusting tortoiseshell sunglasses with one hand while holding iced espresso.","Barefoot legs stretched across daybed with sun-dappled palm shadows.","Warm relaxed candid smile framing sunlit coastal resort backdrop."]]
    ],
    "🛠️ 2-Person: Active Resort & Water": [
      ["beach_2p_sunscreen_back_2x2","🧴 Sunscreen Shoulder & Spine Trace (2×2)",["Partner standing behind her lounger smoothing shimmering sunscreen across her bare shoulders.","His palms gliding slowly down her upper back while she glances back coyly.","Gently sweeping hair aside off her nape so he can apply lotion evenly.","Resting chin on her shoulder with warm sun-kissed smiles."]],
      ["beach_2p_pareo_bikini_tie_2x2","🎀 Tying Bikini Strap & Pareo Waist (2×2)",["Partner standing behind her tying her halter swimwear strap cleanly at her nape.","Wrapping and knotting a sheer silk pareo around her waist and hips.","Brushing loose sand and hair wisps off her bare shoulder.","Turning in his arms with a playful parted-lip smile."]],
      ["beach_2p_paddleboard_balance_2x2","🏄‍♀️ Lagoon Paddleboard Waist Balance (2×2)",["Partner standing behind her on lagoon deck steadying her waist and hips.","Guiding her shoulders and paddle grip across calm turquoise water.","Catching her waist playfully as the board rocks into a laugh.","Sitting side-by-side on the board dangling feet in clear water."]],
      ["beach_2p_pool_lift_float_2x2","🏊‍♀️ Poolside Waist Lift & Water Support (2×2)",["Partner standing chest-deep in pool gripping her waist to lift/guide her into the water.","Supporting her lower back effortlessly as she floats back with wet hair.","Sweeping wet strands off her forehead inches apart.","Leaning together at the pool ledge catching breath."]],
      ["beach_2p_active_1","⛵ Yacht Rope & Deck Waist Steady (2×2)",["Partner guiding her step onto yacht deck holding her waist.","Adjusting her linen shirt collar against sea breeze.","Leaning side-by-side at bow railing.","Sunset embrace on deck."]],
      ["beach_2p_active_2","🚿 Outdoor Shower Salt-Rinse Together (2×2)",["Helping rinse sea salt from her hair beneath tropical rain shower.","Smoothing wet hair back off her shoulders.","Draping plush beach towel around her waist.","Close parted-lip smile inches apart."]],
      ["beach_2p_active_3","🥥 Cabana Towel-Dry & Hair Brush (2×2)",["Gently towel-drying her damp hair inside shaded cabana.","Combing through salt-tousled ends with his fingers.","Passing chilled coconut drink with lingering touch.","Relaxed cabana lean together."]],
      ["beach_2p_active_4","🌊 Tide-Line Walk & Hat Adjust (2×2)",["Walking hand-in-hand along wet shoreline.","Placing wide-brim straw hat gently on her head.","Holding her waist steady as a wave rolls past ankles.","Candid laugh looking back."]],
      ["beach_2p_active_5","🤿 Snorkel Mask & Hair-Tie Assist (2×2)",["Gathering her hair into a secure high bun before water dip.","Adjusting strap cleanly at the back of her head.","Helping her climb wooden lagoon ladder by the waist.","Radiant wet-hair smile on deck."]],
      ["beach_2p_active_6","🌴 Hammock Sway & Sun-Oil Shoulder (2×2)",["Helping her settle into woven beach hammock steadying her waist.","Smoothing sun oil along her collarbone and arms.","Leaning over hammock edge inches apart.","Shared afternoon smile."]],
      ["beach_2p_active_7","🥂 Cliffside Terrace Sunset Toast (2×2)",["Adjusting her flowing maxi dress strap at terrace railing.","Clinking chilled glasses overlooking ocean sunset.","His arm wrapping her waist from behind.","Turning cheek toward his lips."]],
      ["beach_2p_active_8","🏐 Beach Volley & Waist Catch (2×2)",["Playful warmup stretch on warm sand together.","Partner steadying her waist/shoulders between plays.","Brushing sand gently off her cheek and collarbone.","Breathless post-game laugh."]],
      ["beach_2p_active_9","🛁 Resort Spa Plunge & Robe Wrap (2×2)",["Helping her step into warm cliffside plunge pool.","Sweeping wet strands off her bare neck.","Wrapping silk resort robe over her wet shoulders.","Close misty portrait."]],
      ["beach_2p_active_10","📷 Lagoon Dock Polaroid & Pose Guide (2×2)",["Guiding her hip/shoulder angle on wooden pier.","Reviewing camera shots shoulder-to-shoulder.","Tucking hair behind her ear in golden light.","Playful two-shot wink."]],
      ["beach_2p_active_11","🌅 Kayak Launch & Shore Help (2×2)",["Steadying her waist stepping into crystal kayak.","Adjusting life-vest/cover-up straps cleanly.","Paddling close across calm cove.","Pulling ashore smiling together."]]
    ],
    "🔥 2-Person: Sexy & Seductive": [
      ["beach_2p_sexy_pool_edge_2x2","🔥 Pool-Edge Waist Grip & Wet Kiss-Close (2×2)",["Partner standing in the pool between her knees as she sits on the edge, his hands gripping her bare waist.","Wet hair clinging to her neck as she leans down inches from his face with parted lips.","Her fingers tangled in his wet hair pulling him closer under golden sun.","Heavy-lidded magnetic eye contact dripping wet in turquoise water."]],
      ["beach_2p_sexy_cabana_curtain_2x2","💋 Sheer Cabana Curtains & Linen Slip (2×2)",["Behind billowing white cabana curtains, his hand sliding beneath her unbuttoned linen resort shirt onto her waist.","She arches slightly back against his chest while he whispers near her collarbone.","Soft chin-lift turning her face up toward his with parted lips.","Silhouetted close embrace wrapped in warm afternoon sun."]],
      ["beach_2p_sexy_shower_steam_2x2","🚿 Outdoor Rain Shower & Collarbone Trace (2×2)",["Standing close beneath cascading tropical outdoor shower, water streaming over both shoulders.","His thumb tracing droplets along her wet collarbone while she bites her lower lip.","Her hands resting flat on his wet chest looking up through soaked lashes.","Breathless close profile inches apart in warm mist."]],
      ["beach_2p_sexy_1","🌙 Midnight Infinity Pool Embrace (2×2)",["Chest-deep in glowing night pool, arms wrapped around her waist.","Head tilted back against his shoulder gazing up coyly.","Fingers tracing his jawline inches apart.","Sultry parted-lip gaze in underwater bokeh."]],
      ["beach_2p_sexy_2","⛵ Sunset Yacht Deck Tie-Pull & Waist (2×2)",["Tugging his unbuttoned resort shirt collar close on yacht bow.","His hands gripping her hips against the white railing.","Wind-tousled hair across cheeks as she smirks.","Golden-hour kiss-close silhouette."]],
      ["beach_2p_sexy_3","🧴 Sun-Oil Collarbone & Thigh Trace (2×2)",["Reclined on sun-lounger as he smooths glistening oil over her collarbone and shoulders.","She gazes up through lashes biting her lower lip.","His hand resting on her bare waist as she leans on one elbow.","Playful seductive half-smile."]],
      ["beach_2p_sexy_4","🌊 Breaking Waves & Wet Body Hold (2×2)",["Standing in shallow surf as he holds her close by the waist.","Sea spray glistening on bare skin as she laughs into his neck.","Sweeping wet hair back looking straight into his eyes.","Tangled sunset embrace at shoreline."]],
      ["beach_2p_sexy_5","🥂 Overwater Villa Doorway & Silk Robe (2×2)",["Leaning against villa glass door in slipped silk robe pulling him inside.","His hands sliding around her bare back beneath loosened robe.","Soft neck kiss/whisper with eyes half-closed.","Over-shoulder seductive look back."]],
      ["beach_2p_sexy_6","🔥 Beach Bonfire Blanket & Whisper (2×2)",["Wrapped together in one blanket beside glowing beach fire.","Leaning across his chest catching warm firelight on cheekbones.","His hand cupping her jawline with heavy-lidded gaze.","Intimate parted-lip close-up."]],
      ["beach_2p_sexy_7","🏝️ Hidden Cove Rock Lean & Chin-Lift (2×2)",["Pressed lightly against warm cove rock as he steps inches close.","Soft chin-lift gazing up with parted lips.","Fingers gripping his wet shoulders.","Coy smile beneath sun-drenched cliff."]],
      ["beach_2p_sexy_8","🛏️ Resort Suite Sheer-Curtain Morning (2×2)",["Morning sun pouring through sheer resort curtains as he pulls her waist close.","Wearing only an oversized resort shirt glancing back over bare shoulder.","Foreheads pressed together in soft bedlight.","Dreamy half-lidded smile."]],
      ["beach_2p_sexy_9","🖤 Black Monokini Mirror & Zip Pull (2×2)",["Standing in front of resort suite mirror as he slides hands over her waist.","Looking back at him in the mirror with bold smirk.","Brushing hair off her bare back for his touch.","Playful wink in warm suite light."]],
      ["beach_2p_sexy_10","🌺 Tropical Tub Rose-Petal & Steam (2×2)",["Leaning against outdoor stone tub edge as he kneels close.","Wet petals clinging to bare shoulders with sultry gaze.","His fingers tracing her wet jawline.","Soft parted-lip anticipation."]],
      ["beach_2p_sexy_11","💃 Beach Club Terrace Slow Sway (2×2)",["Swaying close under warm terrace lanterns, arms around his neck.","His hand sliding up her bare spine.","Cheek-to-cheek whisper with parted lips.","Coy look back toward lens."]],
      ["beach_2p_sexy_12","✨ Golden-Hour Pool Float & Lean (2×2)",["Leaning over pool float edges inches apart.","His thumb brushing water drops from her lower lip.","Wet lashes and teasing raised-brow smirk.","Warm sunlit close-up."]]
    ],
    "🎞️ 6-Panel Contact (2×3)": [
      ["beach_six_pack_1","🏖️ 6-Panel Resort Day to Sunset (2×3)",["Cabana arrival in linen shirt.","Sunscreen shoulder trace.","Infinity pool dip.","Wet hair sweep.","Pool-edge waist hold.","Sunset embrace."]],
      ["beach_six_pack_2","⛵ 6-Panel Private Yacht Voyage (2×3)",["Boarding deck.","Breeze hair tuck.","Lounger sun-oil.","Bow railing waist hug.","Tie-pull smirk.","Dusk horizon portrait."]],
      ["beach_six_pack_3","🚿 6-Panel Tropical Rain Shower & Robe (2×3)",["Stepping under rain shower.","Water beads on collarbone.","Partner rinsing hair.","Wet lash gaze.","Silk robe wrap.","Coy mirror smile."]],
      ["beach_six_pack_4","🌊 6-Panel Overwater Villa Story (2×3)",["Lagoon deck dangle.","Pareo waist tie.","Clear water swim.","Ladder climb.","Towel-dry hair.","Villa doorway kiss-close."]],
      ["beach_six_pack_5","🔥 6-Panel Midnight Pool Seduction (2×3)",["Turquoise night water.","Pool-edge waist grip.","Wet hair slick-back.","Jawline finger trace.","Neck whisper.","Parted-lip close-up."]],
      ["beach_six_pack_6","🐚 6-Panel Solo Beach Editorial (2×3)",["Crochet cover-up.","Sand walk.","Hat brim peek.","Wet collarbone.","Over-shoulder.","Golden wink."]],
      ["beach_six_pack_7","🥥 6-Panel Cabana & Lounger Flirt (2×3)",["Lounger recline.","Bikini strap tie.","Sun-oil shine.","Curtain silhouette.","Chin-lift gaze.","Playful wink."]],
      ["beach_six_pack_8","🏄‍♀️ 6-Panel Active Lagoon Adventure (2×3)",["Hair tie up.","Paddleboard balance.","Waist steady.","Splash laugh.","Towel wipe.","Sunset smile."]],
      ["beach_six_pack_9","🌴 6-Panel Cliffside Cove Escape (2×3)",["Stone steps down.","Cove rock lean.","Sea spray hair.","Waist pull.","Lip-bite gaze.","Twilight silhouette."]],
      ["beach_six_pack_10","🥂 6-Panel Resort Cocktail Evening (2×3)",["Silk dress zip.","Terrace toast.","Ocean breeze.","Slow sway.","Collarbone touch.","Candlelit close."]],
      ["beach_six_pack_11","👒 6-Panel Riviera Golden Hour (2×3)",["Linen shirt slip.","Straw hat shade.","3/4 profile.","Pareo swirl.","Chin on hand.","Warm smile."]],
      ["beach_six_pack_12","🛁 6-Panel Outdoor Spa Plunge (2×3)",["Petal bath prep.","Steam mist.","Shoulder oil.","Wet neck kiss.","Robe drape.","Serene glow."]],
      ["beach_six_pack_13","🔥 6-Panel Beach Bonfire Night (2×3)",["Dusk arrival.","Blanket wrap.","Firelight cheekbones.","Waist lean.","Jawline trace.","Intimate close."]],
      ["beach_six_pack_14","👙 6-Panel Swimwear Lookbook Strip (2×3)",["Front poise.","Strap adjust.","Arm-lift.","3/4 turn.","Over-shoulder.","Wink."]],
      ["beach_six_pack_15","☀️ 6-Panel Morning-After Resort Suite (2×3)",["Sheer curtains.","Oversized shirt.","Balcony coffee.","Waist hug.","Forehead rest.","Soft smile."]]
    ],
    "🎞️ 1×3 Triptych (3 Panels)": [
      ["beach_trip_pool_to_lounger","🏖️ Pool Edge Dip → Wet Hair Sweep → Lounger Sun (1×3)",["Stepping down into clear turquoise infinity pool water.","Sweeping wet hair back over one shoulder with glistening water droplets.","Relaxing on a teak sun lounger in warm coastal light."],"triptych"],
      ["beach_trip_couple_sunset","🔥 2-Person: Shoreline Walk → Waist Hold → Sunset Kiss (1×3)",["Walking hand-in-hand along wet sunset shoreline.","Him holding her waist in shallow surf as waves lap their ankles.","Close golden-hour forehead-to-forehead embrace."],"triptych"],
      ["beach_trip_yacht_day","⛵ Solo: Deck Lean → Hair Breeze → Ocean Horizon (1×3)",["Leaning relaxed against oiled teak superyacht railings in crisp sea air.","One arm raised holding windblown strands clear of her sunglasses.","Quiet backlit profile overlooking shimmering turquoise horizon."],"triptych"],
      ["beach_trip_morning_tide","🌅 Solo: Towel Step → Ankle Surf → Salt Glow (1×3)",["Descending warm stone steps onto empty golden dawn sand.","Barefoot splash through translucent gentle shoreline ripples.","Fresh glistening post-swim portrait bathed in soft honey morning light."],"triptych"],
      ["beach_trip_couple_pool","🏊 2-Person: Pool Edge → Water Play → Cabana Rest (1×3)",["Couple seated on warm travertine infinity pool rim dangling feet in water.","Playful mid-laugh glance splashing calm turquoise droplets in golden light.","Relaxing side-by-side beneath billowing cream linen cabana curtains."],"triptych"],
      ["beach_trip_couple_yacht","⛵ 2-Person: Bow Seating → Shoulder Lean → Amber Dusk (1×3)",["Seated close on teak yacht bow cushions as emerald coast slides behind.","Her head leaning back lightly on his shoulder watching ocean sparkles.","Warm rose-amber sunset silhouette embrace against glossy evening sea."],"triptych"]
    ]
  },
  transformation: {
    "💋 Solo Before → After Makeover": [
      ["trans_solo_long_to_bob_2x2","✂️ Long Hair to Sleek French Bob (2×2)",["Panel 1 (Top-Left · BEFORE): Uncut long hair framing shoulders in natural casual light.","Panel 2 (Top-Right · PREP): Hair misted damp and sectioned cleanly with matte clips.","Panel 3 (Bottom-Left · FRESH CUT): Crisp chin-length French bob freshly blown out with bouncy ends.","Panel 4 (Bottom-Right · AFTER): Confident over-the-shoulder reveal admiring the dramatic new bob."],null,1],
      ["trans_solo_bare_to_glam_2x2","💄 Bare Skin to Soft Red-Carpet Glam (2×2)",["Panel 1 (Top-Left · BEFORE): Fresh-faced bare skin and pinned-back hair at the vanity.","Panel 2 (Top-Right · PREP): Luminous hydrating serum glaze and brushed brows.","Panel 3 (Bottom-Left · GLAM): Crisp winged liner and satin berry lip finish.","Panel 4 (Bottom-Right · AFTER): Radiant finished portrait with glossy waves released."],null,1],
      ["trans_solo_casual_to_evening_2x2","👗 Casual Day Tee to Evening Slip Dress (2×2)",["Panel 1 (Top-Left · BEFORE): Relaxed daytime tee and casual messy bun.","Panel 2 (Top-Right · STYLING): Hair unpinned and tousled into airy waves with subtle jewelry.","Panel 3 (Bottom-Left · DRESSING): Sleek evening slip dress catching warm golden lamp light.","Panel 4 (Bottom-Right · AFTER): Poised seductive half-smile ready for date night."],null,1],
      ["trans_solo_pack_1","💧 Dry Frizz to Glossy Glass-Hair (2×2)",["Panel 1 (Top-Left · BEFORE): Natural dry unstyled hair.","Panel 2 (Top-Right · WET): Soaked wet comb-down prep.","Panel 3 (Bottom-Left · THERMAL): Smooth flat-iron beveling pass.","Panel 4 (Bottom-Right · AFTER): Mirror-shine glass hair reveal."],null,1],
      ["trans_solo_pack_2","🦋 Flat Lengths to Butterfly Wolf Cut (2×2)",["Panel 1 (Top-Left · BEFORE): One-length heavy uncut hair.","Panel 2 (Top-Right · SECTION): Curtain bangs parted and misted.","Panel 3 (Bottom-Left · LAYERS): Feathered crown bounce and flipped ends.","Panel 4 (Bottom-Right · AFTER): Playful arm-lift crown reveal."],null,1],
      ["trans_solo_pack_3","🧖‍♀️ Tired Morning to Spa-Dewy Glow (2×2)",["Panel 1 (Top-Left · BEFORE): Sleepy morning skin in soft light.","Panel 2 (Top-Right · STEAM): Warm eucalyptus spa steam mist.","Panel 3 (Bottom-Left · GUA SHA): Sculpted cheekbone glow.","Panel 4 (Bottom-Right · AFTER): Luminous hydrated robe portrait."],null,1],
      ["trans_solo_pack_4","🏖️ City Casual to Resort Swimwear (2×2)",["Panel 1 (Top-Left · BEFORE): Casual linen travel shirt.","Panel 2 (Top-Right · UNBUTTON): Slipping shirt off shoulder at cabana.","Panel 3 (Bottom-Left · POOL): Sleek swimwear catching sunlight.","Panel 4 (Bottom-Right · AFTER): Sun-kissed wet-hair reveal."],null,1],
      ["trans_solo_pack_5","🏋️‍♀️ Pre-Workout to Post-Pump Glow (2×2)",["Panel 1 (Top-Left · BEFORE): Fresh dry arrival tying hair up.","Panel 2 (Top-Right · ACTIVE): Mid-set athletic focus.","Panel 3 (Bottom-Left · SHEEN): Authentic dewy workout glow.","Panel 4 (Bottom-Right · AFTER): Confident mirror recovery wink."],null,1],
      ["trans_solo_pack_6","👓 Glasses-On to Frame-Free Glam (2×2)",["Panel 1 (Top-Left · BEFORE): Peeking over optical frames casually.","Panel 2 (Top-Right · PREP): Removing glasses and curling lashes.","Panel 3 (Bottom-Left · EYE): Winged liner and shimmer lid.","Panel 4 (Bottom-Right · AFTER): Unobstructed sultry gaze."],null,1],
      ["trans_solo_pack_7","🌙 Natural Lip to Glossy Berry Pout (2×2)",["Panel 1 (Top-Left · BEFORE): Bare natural lips in soft light.","Panel 2 (Top-Right · LINER): Precision lip pencil contour.","Panel 3 (Bottom-Left · GLOSS): High-shine gloss wand swipe.","Panel 4 (Bottom-Right · AFTER): Soft parted-lip wink."],null,1],
      ["trans_solo_pack_8","🖤 Plain Shoulder to Fine-Line Ink (2×2)",["Panel 1 (Top-Left · BEFORE): Bare un-inked collarbone/shoulder.","Panel 2 (Top-Right · STENCIL): Purple thermal stencil aligned.","Panel 3 (Bottom-Left · FRESH): Crisp single-needle tattoo.","Panel 4 (Bottom-Right · AFTER): Off-shoulder proud reveal."],null,1],
      ["trans_solo_pack_9","🌸 Straight Sleek to Voluminous Curls (2×2)",["Panel 1 (Top-Left · BEFORE): Pin-straight flat hair.","Panel 2 (Top-Right · CLIPS): Pin-curl wave set.","Panel 3 (Bottom-Left · DIFFUSE): Wide diffuser bounce.","Panel 4 (Bottom-Right · AFTER): Big voluminous curl toss."],null,1],
      ["trans_solo_pack_10","☀️ Daylight Minimal to Candlelit Allure (2×2)",["Panel 1 (Top-Left · BEFORE): Crisp daytime minimal look.","Panel 2 (Top-Right · TRANSITION): Golden hour warm rim light.","Panel 3 (Bottom-Left · EVENING): Dim candlelit amber glow.","Panel 4 (Bottom-Right · AFTER): Seductive evening close-up."],null,1],
      ["trans_solo_pack_11","🎀 Messy Bun to Blown-Out Curtain Bangs (2×2)",["Panel 1 (Top-Left · BEFORE): Hair pulled back in loose bun.","Panel 2 (Top-Right · RELEASE): Shaking hair down over shoulders.","Panel 3 (Bottom-Left · BANGS): Bouncy cheekbone curtain bangs.","Panel 4 (Bottom-Right · AFTER): Coy 3/4 over-shoulder glance."],null,1],
      ["trans_solo_pack_12","✨ Subtle Day to Metallic Night Shimmer (2×2)",["Panel 1 (Top-Left · BEFORE): Soft matte daytime skin.","Panel 2 (Top-Right · OIL): Shimmer body oil on collarbone.","Panel 3 (Bottom-Left · HIGHLIGHT): Cheekbone metallic glow.","Panel 4 (Bottom-Right · AFTER): Glamorous night wink."],null,1],
      ["trans_solo_long_to_pixie_2x2","✂️ Waist-Length Hair to Gamine Pixie Cut (2×2)",["Panel 1 (Top-Left · BEFORE): Long waist-length hair parted naturally before the transformation begins.","Panel 2 (Top-Right · MID): Wet sectioned hair draped in a crisp salon cape as scissors take off the bulk length.","Panel 3 (Bottom-Left · MID): Delicate razor feathering around the ears and nape with bare neck exposed.","Panel 4 (Bottom-Right · AFTER): Confident final reveal sporting a feathery gamine pixie and glowing smile."],null,1],
      ["trans_solo_long_to_kitty_2x2","🐱 Flat Long Hair to Feathered Kitty Cut & Bangs (2×2)",["Panel 1 (Top-Left · BEFORE): Heavy unlayered one-length long hair framing the face without bangs.","Panel 2 (Top-Right · MID): Freshly cut front section brushed forward into lash-grazing Birkin bangs.","Panel 3 (Bottom-Left · MID): Round-brush blowout lifting airy U-shaped collarbone layers.","Panel 4 (Bottom-Right · AFTER): Radiant finished kitty cut bouncing effortlessly around the collarbones."],null,1],
      ["trans_nape_taper_bob_2x2","⚡ Overgrown Back Hair to Crisp Tapered Nape Bob (2×2)",["Panel 1 (Top-Left · BEFORE): Overgrown unshaped back hair covering the entire neck and upper shoulders.","Panel 2 (Top-Right · MID): Upper hair pinned high with alligator clamps while right hand wraps cordless clipper barrel (rear end toward wrist, guard flat against hairline) buzzing a tapered nape.","Panel 3 (Bottom-Left · MID): Right hand gripping opened folding straight razor at shank (solid blade 25°–30° flat against warm lather) while left fingertips brace clean neck skin above hairline.","Panel 4 (Bottom-Right · AFTER): Crisp stacked nape-hugging bob revealed with bare neck, clean cape, and soft over-shoulder smile (zero tools)."],null,1],
      ["trans_hidden_triangle_nape_2x2","🔺 Long Hair to Hidden Triangle Nape Undercut (2×2)",["Panel 1 (Top-Left · BEFORE): Smooth unclipped long back hair resting naturally past the shoulder blades.","Panel 2 (Top-Right · MID): Hair gathered high into a topknot clip exposing the bare lower nape for sectioning.","Panel 3 (Bottom-Left · MID): Detail trimmers carving a sharp geometric triangle undercut into the lower nape.","Panel 4 (Bottom-Right · AFTER): Clean handheld mirror check admiring the crisp triangle nape undercut."],null,1]
    ],
    "🛠️ 2-Person: Stylist & Partner Makeover": [
      ["trans_2p_barber_chop_2x2","✂️ Barber Big Chop: Long to Short Bob (2×2)",["Panel 1 (Top-Left · BEFORE): Client draped in cape with long uncut hair while male barber combs hair downward with a single carbon comb in his right hand (zero scissors).","Panel 2 (Top-Right · CUT): Barber left hand clamping wet baseline flat between extended index and middle fingers while right hand grips Japanese shears (rings grip, zero comb in scissor hand) snipping crisp bob length.","Panel 3 (Bottom-Left · BLOWOUT): Barber left hand rotating ceramic round brush handle while right hand aims dryer nozzle downward 6 cm along curved ends (zero cutting tools).","Panel 4 (Bottom-Right · AFTER): Barber stepping back with empty relaxed hands smiling as client admires her transformed bob in mirror."],null,1],
      ["trans_2p_mua_glam_over_2x2","💄 MUA Bare-to-Bridal Glam Transformation (2×2)",["Panel 1 (Top-Left · BEFORE): Bare-faced model seated at vanity as male MUA cleanly places matte duckbill clips.","Panel 2 (Top-Right · EYES): MUA right hand holding ONE fine liner brush like a pen with pinky anchored on outer cheekbone drawing winged liner (left hand relaxed, zero second brush).","Panel 3 (Bottom-Left · LIPS): MUA left fingertips gently resting under chin while right hand holds ONE fine lip brush applying satin lip color.","Panel 4 (Bottom-Right · AFTER): Unclipping glossy waves together in mirror with radiant finished glam."],null,1],
      ["trans_2p_work_1","🖋️ Bare Skin to Finished Fine-Line Ink (2×2)",["Panel 1 (Top-Left · BEFORE): Clean bare collarbone before stencil.","Panel 2 (Top-Right · STENCIL): Gloved hands pressing violet thermal stencil paper smoothly against clean skin.","Panel 3 (Bottom-Left · INK): Gloved left thumb/index stretching skin flat 3 cm apart while gloved right hand grips rotary tattoo pen at 45° angle with palm heel braced.","Panel 4 (Bottom-Right · AFTER): Smoothing balm over finished ink together with relaxed un-tooled hands."],null,1],
      ["trans_2p_work_2","🧴 Dry Frizzy to Champi & Blowout (2×2)",["Panel 1 (Top-Left · BEFORE): Dry unstyled hair in chair.","Panel 2 (Top-Right · OIL): Barber massaging warm champi oil.","Panel 3 (Bottom-Left · RINSE): Basin wash & towel unwrap.","Panel 4 (Bottom-Right · AFTER): Silky blown-out reveal together."],null,1],
      ["trans_2p_work_3","👗 Casual to Evening Zip & Necklace (2×2)",["Panel 1 (Top-Left · BEFORE): Relaxed robe/tee at vanity.","Panel 2 (Top-Right · ZIP): Partner zipping evening dress from behind.","Panel 3 (Bottom-Left · CLASP): Sweeping hair aside to clasp necklace.","Panel 4 (Bottom-Right · AFTER): Mirror embrace ready for night out."],null,1],
      ["trans_2p_work_4","🏋️‍♀️ Pre-Set Setup to Post-Workout Glow (2×2)",["Panel 1 (Top-Left · BEFORE): Partner adjusting her ponytail at rack.","Panel 2 (Top-Right · FORM): Hands on waist guiding deadlift hinge.","Panel 3 (Bottom-Left · WIPE): Sweeping hair & dabbing sweat off collarbone.","Panel 4 (Bottom-Right · AFTER): Glowing mirror check together."],null,1],
      ["trans_2p_work_5","🪒 Long Nape to Razor-Sharp Taper (2×2)",["Panel 1 (Top-Left · BEFORE): Uncut nape hair on low stool (hands free, zero tools).","Panel 2 (Top-Right · SECTION): Barber pinning upper hair high with alligator clamps.","Panel 3 (Bottom-Left · RAZOR): Barber left fingertips lightly stretching clean neck skin 2 cm above hairline while right hand grips open folded straight razor at shank/tang (150° solid blade tilted 25°–30° flat against warm lather—zero wire loops, zero hair clippings on cape).","Panel 4 (Bottom-Right · AFTER): Right hand sweeping soft horsehair neck duster clean (zero razor) with mirror reveal."],null,1],
      ["trans_2p_work_6","🧖‍♀️ Dull Skin to Gua Sha & Steam Glow (2×2)",["Panel 1 (Top-Left · BEFORE): Clean dry skin before spa.","Panel 2 (Top-Right · STEAM): Backlit eucalyptus steam mist.","Panel 3 (Bottom-Left · SCULPT): Therapist gliding gua sha up jawline.","Panel 4 (Bottom-Right · AFTER): Dewy glass-skin smile together."],null,1],
      ["trans_2p_work_7","🎀 Straight Fringe to Butterfly Curtain Bangs (2×2)",["Panel 1 (Top-Left · BEFORE): Heavy uncut front hair combed downward with a carbon comb.","Panel 2 (Top-Right · TWIST): Barber left hand pinching twisted damp bangs flat over nose bridge while right hand grips open Japanese shears cleanly.","Panel 3 (Bottom-Left · POINT-CUT): Left hand holding cheek layers flat between index and middle fingers while right hand vertically point-cuts soft tips.","Panel 4 (Bottom-Right · AFTER): Bouncy parted curtain reveal with zero cutting tools."],null,1],
      ["trans_2p_work_8","🏖️ City Arrival to Poolside Wet-Look (2×2)",["Panel 1 (Top-Left · BEFORE): Resort arrival in linen shirt.","Panel 2 (Top-Right · TIE): Partner tying swimwear strap & pareo.","Panel 3 (Bottom-Left · RINSE): Outdoor shower wet-hair transformation.","Panel 4 (Bottom-Right · AFTER): Sun-kissed poolside embrace."],null,1],
      ["trans_2p_work_9","👁️ Minimal Lash to Smoky Evening Eye (2×2)",["Panel 1 (Top-Left · BEFORE): Clean bare eyelids at vanity.","Panel 2 (Top-Right · BLEND): MUA blending warm smoky shadow.","Panel 3 (Bottom-Left · CURL): Curling lashes inches apart.","Panel 4 (Bottom-Right · AFTER): Sultry smoky-eye mirror wink."],null,1],
      ["trans_2p_work_10","💋 Bare Lips to High-Shine Gloss Finish (2×2)",["Panel 1 (Top-Left · BEFORE): Natural unlined lips.","Panel 2 (Top-Right · PENCIL): MUA tracing cupid's bow.","Panel 3 (Bottom-Left · GLOSS): Gliding shine wand over lower lip.","Panel 4 (Bottom-Right · AFTER): Parted-lip mirror smirk."],null,1],
      ["trans_2p_work_11","✨ Matte Skin to Shimmer Collarbone Polish (2×2)",["Panel 1 (Top-Left · BEFORE): Clean dry shoulders in robe.","Panel 2 (Top-Right · OIL): Smoothing body oil across collarbone.","Panel 3 (Bottom-Left · BUFF): Kabuki brush shimmer polish.","Panel 4 (Bottom-Right · AFTER): Luminous evening portrait."],null,1],
      ["trans_2p_work_12","💆‍♀️ Tangled Morning to Silk Blowout (2×2)",["Panel 1 (Top-Left · BEFORE): Tousled morning hair.","Panel 2 (Top-Right · COMB): Barber detangling gently with comb.","Panel 3 (Bottom-Left · BRUSH): Round-brush tension blowout.","Panel 4 (Bottom-Right · AFTER): Glossy mirror check together."],null,1],
      ["trans_2p_work_13","🎨 Plain Arm to Fine-Line Sleeve Start (2×2)",["Panel 1 (Top-Left · BEFORE): Bare forearm on padded rest.","Panel 2 (Top-Right · STENCIL): Wrapping botanical stencil.","Panel 3 (Bottom-Left · SHADE): Single-needle stipple pass.","Panel 4 (Bottom-Right · AFTER): Balm gloss reveal together."],null,1]
    ],
    "🔥 2-Person: Sexy Reveal & After-Glow": [
      ["trans_2p_sexy_1","🔥 Cape Unfasten & Dramatic Reveal (2×2)",["Panel 1 (Top-Left · BEFORE): Draped in closed cape with coy glance.","Panel 2 (Top-Right · CUT): Barber leaning close whispering during trim.","Panel 3 (Bottom-Left · UNFASTEN): Slowly unfastening cape brushing bare shoulder.","Panel 4 (Bottom-Right · AFTER): Locking eyes in mirror with seductive smile."],null,1],
      ["trans_2p_sexy_2","💋 Vanity Robe Drop to Evening Dress (2×2)",["Panel 1 (Top-Left · BEFORE): Off-shoulder silk robe at vanity.","Panel 2 (Top-Right · LIP): MUA/partner gliding gloss onto parted lips.","Panel 3 (Bottom-Left · ZIP): Zipping evening dress slowly up bare spine.","Panel 4 (Bottom-Right · AFTER): Close mirror embrace inches apart."],null,1],
      ["trans_2p_sexy_3","🚿 Dry Arrival to Wet Shower Embrace (2×2)",["Panel 1 (Top-Left · BEFORE): Dry resort linen arrival.","Panel 2 (Top-Right · SHOWER): Stepping under rain shower together.","Panel 3 (Bottom-Left · TRACE): Thumb tracing water drops along collarbone.","Panel 4 (Bottom-Right · AFTER): Wet-hair kiss-close gaze."],null,1],
      ["trans_2p_sexy_4","🕯️ Day Look to Midnight Candlelight (2×2)",["Panel 1 (Top-Left · BEFORE): Bright afternoon cafe date.","Panel 2 (Top-Right · PULL): Tugging his tie entering dim hallway.","Panel 3 (Bottom-Left · WHISPER): Neck whisper in warm amber light.","Panel 4 (Bottom-Right · AFTER): Heavy-lidded candlelit close-up."],null,1],
      ["trans_2p_sexy_5","🏋️‍♀️ Gym Warmup to Sweaty Mirror Grip (2×2)",["Panel 1 (Top-Left · BEFORE): Clean warmup ponytail adjust.","Panel 2 (Top-Right · SPOT): Hands firmly on waist during squat.","Panel 3 (Bottom-Left · SWEEP): Sweeping damp hair off bare neck.","Panel 4 (Bottom-Right · AFTER): Mirror waist-grip smirk."],null,1],
      ["trans_2p_sexy_6","🖋️ Bare Collarbone to Inked Seduction (2×2)",["Panel 1 (Top-Left · BEFORE): Slipped strap revealing bare collarbone.","Panel 2 (Top-Right · STRETCH): Artist's thumb stretching skin taut.","Panel 3 (Bottom-Left · BALM): Smoothing balm over fresh script.","Panel 4 (Bottom-Right · AFTER): Lip-bite mirror reveal together."],null,1],
      ["trans_2p_sexy_7","🌙 Office Crisp to Unbuttoned After-Hours (2×2)",["Panel 1 (Top-Left · BEFORE): Tailored buttoned-up evening look.","Panel 2 (Top-Right · LOOSEN): Tugging collar loose in dim room.","Panel 3 (Bottom-Left · WAIST): Hands sliding around waist.","Panel 4 (Bottom-Right · AFTER): Sultry parted-lip gaze."],null,1],
      ["trans_2p_sexy_8","🛁 Towel Turban to Flowing Waves (2×2)",["Panel 1 (Top-Left · BEFORE): Seated in plush white towel turban.","Panel 2 (Top-Right · UNWRAP): Partner unwrapping turban slowly.","Panel 3 (Bottom-Left · COMB): Fingers combing through damp waves.","Panel 4 (Bottom-Right · AFTER): Tilting head back onto his shoulder."],null,1],
      ["trans_2p_sexy_9","💄 Bare Face to Glossy Date-Night Kiss (2×2)",["Panel 1 (Top-Left · BEFORE): Clean bare skin inches apart.","Panel 2 (Top-Right · CHIN): Gentle chin-lift for lip gloss.","Panel 3 (Bottom-Left · SHIMMER): Brushing collarbone highlight.","Panel 4 (Bottom-Right · AFTER): Magnetic parted-lip stare."],null,1],
      ["trans_2p_sexy_10","⛵ Sun-Dry Deck to Pool-Drenched Glow (2×2)",["Panel 1 (Top-Left · BEFORE): Dry linen cover-up on deck.","Panel 2 (Top-Right · LIFT): Partner lifting her by waist into pool.","Panel 3 (Bottom-Left · WET): Soaked hair slicked back inches apart.","Panel 4 (Bottom-Right · AFTER): Pool-edge kiss-close smile."],null,1],
      ["trans_2p_sexy_11","🪑 Chair Spin: Shy Prep to Bold Reveal (2×2)",["Panel 1 (Top-Left · BEFORE): Shy downward glance in chair.","Panel 2 (Top-Right · SPIN): Barber spinning chair toward him.","Panel 3 (Bottom-Left · TILT): Tilting chin up for final trim.","Panel 4 (Bottom-Right · AFTER): Confident raised-brow wink."],null,1],
      ["trans_2p_sexy_12","🌸 Loose Tee to Silk Camisole Night (2×2)",["Panel 1 (Top-Left · BEFORE): Oversized off-shoulder lounge tee.","Panel 2 (Top-Right · HAIR): Partner pinning waves softly.","Panel 3 (Bottom-Left · SLIP): Champagne satin camisole in lamp light.","Panel 4 (Bottom-Right · AFTER): Forehead-to-temple close."],null,1],
      ["trans_2p_sexy_13","🌧️ Rain-Soaked Coat to Warm Towel Hug (2×2)",["Panel 1 (Top-Left · BEFORE): Caught in neon rain under umbrella.","Panel 2 (Top-Right · DOOR): Stepping inside soaked.","Panel 3 (Bottom-Left · DRY): Towel-drying damp hair gently.","Panel 4 (Bottom-Right · AFTER): Warm blanket embrace."],null,1],
      ["trans_2p_sexy_14","💍 Unadorned to Diamond Clasp & Gown (2×2)",["Panel 1 (Top-Left · BEFORE): Simple minimalist prep.","Panel 2 (Top-Right · CLASP): Fastening necklace at bare nape.","Panel 3 (Bottom-Left · ZIP): Pulling dress zipper smoothly.","Panel 4 (Bottom-Right · AFTER): Over-shoulder glamorous wink."],null,1],
      ["trans_2p_sexy_15","🔥 Stencil Prep to Backless Ink Reveal (2×2)",["Panel 1 (Top-Left · BEFORE): Backless drape over spine.","Panel 2 (Top-Right · TRACE): Artist fingertips tracing vertebrae.","Panel 3 (Bottom-Left · WIPE): Clean balm sheen along back.","Panel 4 (Bottom-Right · AFTER): Coy look back together."],null,1]
    ],
    "🎞️ 6-Panel Contact (2×3)": [
      ["trans_six_pack_1","✂️ 6-Panel Full Haircut Makeover (2×3)",["Panel 1 (Top-Left · BEFORE): Uncut dry length.","Panel 2 (Top-Center): Basin wash & mist.","Panel 3 (Top-Right): Section clips.","Panel 4 (Bottom-Left): Precision shear cut.","Panel 5 (Bottom-Center): Round-brush blowout.","Panel 6 (Bottom-Right · AFTER): Mirror reveal."],null,1],
      ["trans_six_pack_2","💄 6-Panel Bare-to-Glam Contact (2×3)",["Panel 1 (Top-Left · BEFORE): Bare clean skin.","Panel 2 (Top-Center): Hair clip prep.","Panel 3 (Top-Right): Serum & sponge.","Panel 4 (Bottom-Left): Winged eyeliner.","Panel 5 (Bottom-Center): Lip brush & gloss.","Panel 6 (Bottom-Right · AFTER): Glam portrait."],null,1],
      ["trans_six_pack_3","👗 6-Panel Day-to-Night Transformation (2×3)",["Panel 1 (Top-Left · BEFORE): Casual day look.","Panel 2 (Top-Center): Hair unpinned.","Panel 3 (Top-Right): Lip tint touch.","Panel 4 (Bottom-Left): Dress zip-up.","Panel 5 (Bottom-Center): Necklace clasp.","Panel 6 (Bottom-Right · AFTER): Night-out glow."],null,1],
      ["trans_six_pack_4","🏖️ 6-Panel City to Beach Resort (2×3)",["Panel 1 (Top-Left · BEFORE): Travel linen.","Panel 2 (Top-Center): Cabana unpack.","Panel 3 (Top-Right): Pareo tie.","Panel 4 (Bottom-Left): Pool plunge.","Panel 5 (Bottom-Center): Wet hair sweep.","Panel 6 (Bottom-Right · AFTER): Sunset glow."],null,1],
      ["trans_six_pack_5","🖋️ 6-Panel Bare Skin to Inked Art (2×3)",["Panel 1 (Top-Left · BEFORE): Bare shoulder.","Panel 2 (Top-Center): Thermal stencil.","Panel 3 (Top-Right): Skin stretch.","Panel 4 (Bottom-Left): Needle linework.","Panel 5 (Bottom-Center): Balm gloss.","Panel 6 (Bottom-Right · AFTER): Mirror reveal."],null,1],
      ["trans_six_pack_6","🏋️‍♀️ 6-Panel Pre-Set to Post-Pump (2×3)",["Panel 1 (Top-Left · BEFORE): Dry arrival.","Panel 2 (Top-Center): Ponytail tie.","Panel 3 (Top-Right): Deadlift hinge.","Panel 4 (Bottom-Left): Mid-set sweat.","Panel 5 (Bottom-Center): Hair sweep.","Panel 6 (Bottom-Right · AFTER): Mirror flex."],null,1],
      ["trans_six_pack_7","🔥 6-Panel 2-Person Barber Seduction (2×3)",["Panel 1 (Top-Left · BEFORE): Closed cape.","Panel 2 (Top-Center): Chair whisper.","Panel 3 (Top-Right): Chin-tilt trim.","Panel 4 (Bottom-Left): Blowout toss.","Panel 5 (Bottom-Center): Cape unfasten.","Panel 6 (Bottom-Right · AFTER): Mirror wink."],null,1],
      ["trans_six_pack_8","🧖‍♀️ 6-Panel Spa Reset Transformation (2×3)",["Panel 1 (Top-Left · BEFORE): Tired morning.","Panel 2 (Top-Center): Towel turban.","Panel 3 (Top-Right): Eucalyptus steam.","Panel 4 (Bottom-Left): Gua sha sculpt.","Panel 5 (Bottom-Center): Serum glaze.","Panel 6 (Bottom-Right · AFTER): Dewy glow."],null,1],
      ["trans_six_pack_9","💧 6-Panel Dry-Wet-Dry Hair Arc (2×3)",["Panel 1 (Top-Left · BEFORE): Natural dry.","Panel 2 (Top-Center): Water mist.","Panel 3 (Top-Right): Soaked comb-down.","Panel 4 (Bottom-Left): Towel squeeze.","Panel 5 (Bottom-Center): Diffuser curl.","Panel 6 (Bottom-Right · AFTER): Bouncy finish."],null,1],
      ["trans_six_pack_10","💋 6-Panel Couple Date Prep to Midnight (2×3)",["Panel 1 (Top-Left · BEFORE): Silk robe prep.","Panel 2 (Top-Center): Dress zip.","Panel 3 (Top-Right): Bistro toast.","Panel 4 (Bottom-Left): Tie pull.","Panel 5 (Bottom-Center): Neck whisper.","Panel 6 (Bottom-Right · AFTER): Doorway close."],null,1],
      ["trans_six_pack_11","🖤 6-Panel Monochrome Makeover (2×3)",["Panel 1 (Top-Left · BEFORE): Uncut casual.","Panel 2 (Top-Center): Misting.","Panel 3 (Top-Right): Scissors.","Panel 4 (Bottom-Left): Towel.","Panel 5 (Bottom-Center): 3/4 profile.","Panel 6 (Bottom-Right · AFTER): Editorial wink."],null,1],
      ["trans_six_pack_12","🌸 6-Panel Soft Natural to Bold Wing (2×3)",["Panel 1 (Top-Left · BEFORE): Clean lids.","Panel 2 (Top-Center): Brow brush.","Panel 3 (Top-Right): Shimmer tap.","Panel 4 (Bottom-Left): Liquid wing.","Panel 5 (Bottom-Center): Lash curl.","Panel 6 (Bottom-Right · AFTER): Sultry gaze."],null,1],
      ["trans_six_pack_13","✨ 6-Panel Flat Hair to 90s Blowout (2×3)",["Panel 1 (Top-Left · BEFORE): Flat straight.","Panel 2 (Top-Center): Layer cut.","Panel 3 (Top-Right): Pin-curl clips.","Panel 4 (Bottom-Left): Round brush.","Panel 5 (Bottom-Center): Clip drop.","Panel 6 (Bottom-Right · AFTER): Voluminous bounce."],null,1],
      ["trans_six_pack_14","🚿 6-Panel Rain-Soaked to Cozy Dry (2×3)",["Panel 1 (Top-Left · BEFORE): Wet rain walk.","Panel 2 (Top-Center): Doorway shake.","Panel 3 (Top-Right): Towel dry.","Panel 4 (Bottom-Left): Oversized sweater.","Panel 5 (Bottom-Center): Warm tea.","Panel 6 (Bottom-Right · AFTER): Cozy smile."],null,1],
      ["trans_six_pack_15","📸 6-Panel Before/After Split Comparison (2×3)",["Panel 1 (Top-Left · BEFORE): Front uncut.","Panel 2 (Top-Center · BEFORE): Side profile.","Panel 3 (Top-Right · MID): Active styling.","Panel 4 (Bottom-Left · MID): Detail check.","Panel 5 (Bottom-Center · AFTER): Front reveal.","Panel 6 (Bottom-Right · AFTER): Side reveal."],null,1]
    ],
    "🎞️ 1×3 Triptych (3 Panels)": [
      ["tf_trip_before_cut_after","✨ Before Unstyled → Active Styling → After Reveal (1×3)",["Panel 1 (Left · BEFORE): Unstyled natural baseline look in the same room and lighting.","Panel 2 (Center · PROCESS): Active scissor/brush transformation mid-session.","Panel 3 (Right · AFTER): Finished transformed haircut, glam, and wardrobe reveal."],"triptych",1],
      ["tf_trip_duo_makeover","🔥 2-Person: Consult → Stylist Detailing → Final Reveal (1×3)",["Panel 1 (Left · BEFORE): Stylist consulting with her on the unstyled baseline.","Panel 2 (Center · PROCESS): Stylist left hand holding a flat ivory barber comb lifting clean hair section while right hand holds separate Japanese shears aligned parallel detailing fresh layers (zero fused tools).","Panel 3 (Right · AFTER): Finished transformation reveal with confident pose (hands free of cutting tools)."],"triptych",1],
      ["tf_trip_bare_to_evening","💄 Solo: Bare Prep → Brush Finish → Evening Glam (1×3)",["Panel 1 (Left · BEFORE): Fresh cleansed bare skin in simple cream silk robe.","Panel 2 (Center · PROCESS): Midway glam application with luminous skin and glossy lips.","Panel 3 (Right · AFTER): Finished tailored evening silhouette with sculpted glow."],"triptych",1],
      ["tf_trip_damp_to_gloss","💧 Solo: Towel Clip → Round Brush → Silky Blowout (1×3)",["Panel 1 (Left · BEFORE): Damp towel-dried hair pinned up cleanly after wash.","Panel 2 (Center · PROCESS): Active blow-dry smoothing glossy volume with round brush.","Panel 3 (Right · AFTER): Buoyant mirror-gloss finished layers catching warm light."],"triptych",1],
      ["tf_trip_couple_date_prep","💕 2-Person: Robe Prep → Zip Assist → Ready Reveal (1×3)",["Panel 1 (Left · BEFORE): Relaxed pre-date robe moment laughing together at vanity.","Panel 2 (Center · PROCESS): Partner standing behind helping fasten neckline/jacket.","Panel 3 (Right · AFTER): Dressed to impress arm-in-arm in warm evening glow."],"triptych",1],
      ["tf_trip_barber_fade","✂️ 2-Person: Cape Sit → Precision Trim → Mirror Spin (1×3)",["Panel 1 (Left · BEFORE): Seated calmly beneath crisp charcoal salon cape.","Panel 2 (Center · PROCESS): Stylist carefully framing front layers with comb and shears separated cleanly.","Panel 3 (Right · AFTER): Finished sculpted cut spun toward mirror with delighted smile."],"triptych",1]
    ]
  }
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
    return `CONTINUITY LOCK: Maintain ${lockParts.join(', ')}—only ${varyParts.join(', ')} change per panel (zero slimming or physique drift between frames). Render every panel as an unretouched candid 35mm photograph in a real lived-in space with thin dark dividers.`;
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

  function getResolvedPanels(studio, packKey, gridLayout = '2x2', ctx) {
    const pack = STUDIO_COLLAGE_PACKS[studio]?.[packKey];
    if (!pack || !Array.isArray(pack.panels)) return [];
    const count = getPanelCount(gridLayout);
    const pos = getPanelPositions(gridLayout);
    let raw = pack.panels.slice();
    const needsExtra = raw.length < count;
    if (needsExtra) {
      const twoP = isTwoPersonPack(studio, packKey);
      const extrasByStudio = {
        tattoo: twoP
          ? [
              'Tattoo artist smoothing soothing balm gently across the fresh ink while holding warm eye contact.',
              'Standing close together in front of the studio mirror admiring the finished tattoo with a coy half-smile.',
              'Tight 100mm macro on delicate single-needle shading and gloved fingertips steadying skin.',
              'Quiet candid pause checking stencil symmetry in warm raking studio light.',
              'Playful over-the-shoulder closing frame highlighting placement and authentic skin texture.'
            ]
          : [
              'Tight 100mm macro angle highlighting single-needle linework, micro-stippling, and natural skin pores.',
              'Candid closing portrait admiring the finished tattoo placement in calm editorial poise.',
              'Over-the-shoulder 3/4 view framing the tattoo silhouette beneath raking sidelight.',
              'Relaxed hand-near-collarbone gesture leading eye naturally toward the fresh ink.',
              'Minimalist architectural studio framing anchoring outfit and placement harmony.'
            ],
        makeup_spa: twoP
          ? [
              'Male MUA sweeping luminous shimmer polish across her bare collarbone while brushing loose hair strands aside.',
              'Checking the finished glossy look together in the glowing vanity mirror with a coy wink.',
              'Tight macro of fine-bristle brush blending softly beside cheekbone and natural skin pores.',
              'Warm steamed-linen pause catching fresh dewy hydration and serene composure.',
              'Candid closing two-shot in soft Hollywood vanity glow.'
            ]
          : [
              'Resting fingertips lightly along her collarbone in soft backlit vanity glow.',
              'Poised medium chest-up closing portrait showcasing the luminous finished glam.',
              'Extreme close-up on curled lashes, hydrated lips, and real micro-pore texture.',
              'Side-profile glance catching soft sheen along cheekbone and jawline.',
              'Effortless hair-tuck moment revealing finished eye and lip styling.'
            ],
        romance: [
          'Leaning in close forehead-to-temple with his hand resting steadily at her waist.',
          'Intimate late-evening close-up sharing a soft parted-lip smile under warm bokeh.',
          'Candid mid-laugh frame catching natural chemistry and relaxed posture.',
          'Detail crop of intertwined hands or fingertips resting gently on his sleeve.',
          'Quiet over-the-shoulder closing frame glowing in ambient twilight.'
        ],
        beach_resort: twoP
          ? [
              'Partner sweeping wet hair off her bare neck and resting a steady hand on her waist.',
              'Sun-kissed close two-shot sharing a parted-lip smile against ocean twilight.',
              'Walk-away shoreline glance over shoulder catching sparkling surf foam.',
              'Macro water-droplet sheen across collarbone and coastal jewelry in golden sun.',
              'Relaxed poolside lounge pause bathed in warm sea-bounce light.'
            ]
          : [
              'Sweeping salt-misted hair over one bare shoulder in golden sunlight.',
              'Radiant poolside closing portrait with dewy sun-warmed skin.',
              'Wide architectural horizon frame anchoring silhouette beside water reflections.',
              'Close-up highlighting wet strands, sunlit freckles, and fine water droplets.',
              'Unposed seated pause on warm stone rim overlooking shimmering sea.'
            ],
        transformation: twoP
          ? [
              'Stylist/partner making final hairline and collar adjustments in the mirror.',
              'Dramatic finished AFTER reveal standing close together with a confident wink.',
              '3/4 side-angle AFTER comparison highlighting the transformed silhouette.',
              'Macro texture shot showcasing refined finish, sheen, and natural movement.',
              'Candid closing reaction celebrating the complete makeover.'
            ]
          : [
              '3/4 side-angle AFTER comparison highlighting the transformed silhouette.',
              'Dramatic finished AFTER portrait with a poised half-smile.',
              'Tight macro detail capturing fresh haircut edges and luminous finish.',
              'Dynamic mid-turn motion study demonstrating bounce and drape.',
              'Clean frontal portrait confirming identical bone structure and authentic skin.'
            ],
        gym: twoP
          ? [
              'Trainer/partner gently sweeping damp hair off her neck and steadying her shoulders between sets.',
              'Standing close together in front of the gym mirror with a confident post-set half-smile.',
              'Focused form-check angle capturing athletic alignment and chalked grip.',
              'Mid-recovery towel pause catching natural sweat sheen in directional gym light.',
              'Accomplished closing two-shot beside racks in fitted activewear.'
            ]
          : [
              'Mid-recovery hydration and towel pause catching natural dewy sheen across collarbones.',
              'Accomplished post-workout closing portrait in fitted activewear.',
              'Low-angle strength silhouette framed sharply against gym lighting.',
              'Detail crop of hands, wrist wraps, and natural skin micro-texture.',
              'Calm cool-down stretch highlighting athletic posture and focus.'
            ]
      };
      const extras = extrasByStudio[studio] || [
        'Close candid transitional moment maintaining identical styling and setting.',
        'Poised closing portrait completing the visual story.',
        'Side-profile study emphasizing silhouette edge and directional light.',
        'Macro detail shot capturing authentic skin, hair strands, and fabric texture.',
        'Dynamic mid-turn beat introducing effortless movement and natural flyaways.'
      ];
      let exIdx = 0;
      while (raw.length < count) {
        const body = extras[exIdx % extras.length];
        raw.push(`Panel ${raw.length + 1} (${pos[raw.length] || 'Frame ' + (raw.length + 1)}): ${body}`);
        exIdx++;
      }
    }
    raw = raw.slice(0, count);
    if (gridLayout === 'hero_insets' || gridLayout === '3x3' || gridLayout === 'set') {
      raw = raw.map((p, i) => `Panel ${i + 1} (${pos[i] || 'Frame ' + (i + 1)}): ${stripPanelPrefix(p)}`);
    }
    if (ctx) {
      raw = raw.map((p) => resolvePanelText(p, ctx, { keepPrefix: true }));
    }
    return raw;
  }

  /* ==========================================================================
     UNIFIED DYNAMIC COLLAGE ENGINE (Live Context + Arcs + Per-Panel Controls)
     ========================================================================== */
  const ARC_STYLES = [
    { id: 'progression', label: 'Establishing → Action → Detail → Reveal' },
    { id: 'editorial', label: 'Wide → Angle Ladder → Macro → Portrait' },
    { id: 'intimate', label: 'Close → Gesture → Reaction → Gaze' },
    { id: 'craft', label: 'Prep → Technique → Macro → Finish' },
    { id: 'motion', label: 'Arrival → Mid-Turn → Hair Motion → Pause' },
    { id: 'duo', label: 'Two-Shot → Interaction → Close → Smile' }
  ];

  const STUDIO_DYNAMIC_BEATS = {
    photoshoot: {
      establishing: [
        'Wide establishing 3/4 stance in {{venue}}, showcasing {{outfit}} silhouette bathed in {{lighting}}.',
        'Full-length editorial arrival frame in {{venue}} highlighting natural posture and {{moisture}} {{hair}}.',
        'Balanced doorway/architectural framing inside {{venue}} introducing {{outfit}} drape and {{lighting}}.'
      ],
      action: [
        'Dynamic mid-turn pivot sweeping {{moisture}} {{hair}} across one shoulder with confident eye contact.',
        'Relaxed hip-shift contrapposto pose catching fabric movement in {{outfit}} under {{lighting}}.',
        'Casual seated/leaning pause against {{venue}} geometry with effortless editorial poise.'
      ],
      angle: [
        'Crisp 90° side-profile study emphasizing jawline, {{hair}} contour, and soft background depth in {{venue}}.',
        'Low-angle three-quarter perspective elongating {{outfit}} silhouette against {{lighting}}.',
        'Elevated angled look-up portrait catching delicate rim glow across {{moisture}} {{hair}}.'
      ],
      detail: [
        'Tight 100mm beauty crop highlighting natural micro-pores, eyelashes, and fine {{moisture}} {{hair}} strands.',
        'Tactile macro detail focusing on {{outfit}} fabric weave, collarbone jewelry, and directional {{lighting}}.',
        'Hands-near-collarbone/ear-tuck framing drawing crisp attention to hair texture and jawline.'
      ],
      reaction: [
        'Unscripted candid laugh pausing mid-breath with soft natural eye crinkles in {{venue}}.',
        'Coy over-the-shoulder glance back toward the lens with a relaxed knowing half-smile.',
        'Soft chin-dip look up through lashes with warm understated composure.'
      ],
      reveal: [
        'Poised direct-to-lens closing portrait anchoring {{hair}}, {{outfit}}, and {{lighting}} in calm harmony.',
        'Effortless final hero portrait in {{venue}} with authentic skin texture and balanced negative space.',
        'Relaxed closing half-smile framed waist-up capturing complete look continuity.'
      ]
    },
    salon: {
      establishing: [
        'Opening consultation frame in {{venue}}: {{role_open}} under {{lighting}}, draping crisp cutting cape.',
        'Establishing station view inside {{venue}} showing {{haircut}} starting length and prepared tools.',
        'Calm arrival framing highlighting {{moisture}} {{haircut}} texture and shop atmosphere in {{venue}}.'
      ],
      action: [
        'Active precision work: {{role_action}} shaping {{moisture}} {{haircut}} with clean single-tool grip.',
        'Fine-tooth comb tension pass isolating clean sections of {{haircut}} beneath {{lighting}}.',
        'Focused side-zone detailing refining silhouette edges on {{moisture}} {{haircut}} in {{venue}}.'
      ],
      angle: [
        'Pure 90° side-profile symmetry check showing nape/perimeter taper of {{haircut}} in {{venue}}.',
        'Over-shoulder POV highlighting crisp parting lines and balanced layer graduation.',
        'Rear double-mirror silhouette inspection confirming even finished edge lines.'
      ],
      detail: [
        'Extreme macro of fingers, comb, and tool craft detailing fine strands of {{moisture}} {{haircut}}.',
        'Close-up on freshly misted water droplets, clipped wisps, and crisp hairline precision.',
        'Tactile texture study catching {{lighting}} sheen across finished {{haircut}} ends.'
      ],
      reaction: [
        'Candid sideways mirror check reacting with a soft amused smirk as shape transforms.',
        'Relaxed eyes-closed calm during soothing prep/steam pause in {{venue}}.',
        'Spontaneous bright laugh sharing the reveal moment beneath warm {{lighting}}.'
      ],
      reveal: [
        'Confident finished mirror reveal showcasing crisp {{moisture}} {{haircut}} bounce and natural skin pores.',
        'Clean neck-duster sweep and poised closing portrait framing the completed {{haircut}}.',
        'Final editorial portrait inside {{venue}} highlighting movement, shine, and styling continuity.'
      ]
    },
    tattoo: {
      establishing: [
        'Clean arrival frame in {{venue}} showing {{outfit}} draped cleanly to reveal {{placement}} canvas.',
        'Thermal stencil alignment along {{placement}} natural contour beneath raking {{lighting}}.',
        'Wide studio composition anchoring {{role_open}} beside lamp and sterile tray in {{venue}}.'
      ],
      action: [
        'Focused execution pass along {{placement}} etching delicate {{motif}} linework under {{lighting}}.',
        'Gloved skin-stretch precision refining fine shading across {{placement}} with steady control.',
        'Gentle green-soap wipe clearing excess ink to reveal crisp {{motif}} saturation on {{placement}}.'
      ],
      angle: [
        'Three-quarter over-shoulder view framing {{placement}} placement harmony beside {{hair}}.',
        'Raking sidelight profile highlighting dermal contour and fine {{motif}} integration.',
        'Seated architectural angle balancing {{outfit}} neckline edge and inked {{placement}}.'
      ],
      detail: [
        'Extreme 100mm f/2.8 macro on {{motif}} single-needle stippling and authentic skin micro-pores.',
        'Tight dermal sheen crop showing soothing balm gloss over fresh {{motif}} ink.',
        'Minimalist detail study pairing fine {{motif}} edges with subtle jewelry and hair wisps.'
      ],
      reaction: [
        'Calm focused expression turning slightly sideways toward the lens in quiet editorial poise.',
        'Subtle coy half-smile checking placement symmetry in studio light.',
        'Relaxed post-session breath pausing naturally against {{venue}} backdrop.'
      ],
      reveal: [
        'Finished editorial portrait displaying {{motif}} on {{placement}} with crisp styling continuity.',
        'Confident closing hero frame inside {{venue}} showcasing {{hair}}, {{outfit}}, and fresh ink.',
        'Poised warm look-back highlighting balanced placement under soft {{lighting}}.'
      ]
    },
    makeup_spa: {
      establishing: [
        'Calm vanity opening in {{venue}} with {{moisture}} {{hair}} tucked cleanly and {{outfit}} draped.',
        'Atmospheric prep frame in {{venue}} bathed in warm {{lighting}} and soft dewy hydration.',
        'Opening mirror/station framing highlighting bare authentic skin texture before active application.'
      ],
      action: [
        'Active ritual pass: {{ritual}} applied with delicate precision under flattering {{lighting}}.',
        'Gentle upward sculpting strokes enhancing natural glow across cheekbones and jawline.',
        'Fine-bristle detail blending keeping real micro-pores and authentic skin texture intact.'
      ],
      angle: [
        'Three-quarter profile check showing luminous specular highlight along cheek and brow bone.',
        'Elevated soft-lit angle framing tranquil closed-eye repose during spa ritual.',
        'Over-shoulder vanity perspective tying {{outfit}} collar, {{hair}}, and glow together.'
      ],
      detail: [
        'Extreme macro on hydrated skin finish, gloss texture, and feathered lashes under {{lighting}}.',
        'Tight crop on serum/mist droplets catching soft backlight across collarbone and jaw.',
        'Detail frame of brushes, tools, and delicate fingertips completing finishing touches.'
      ],
      reaction: [
        'Serene relaxed half-smile checking radiant complexion under warm {{lighting}}.',
        'Playful soft pout or ear-tuck evaluating finished symmetry in {{venue}}.',
        'Fresh unscripted laugh glowing with luminous post-ritual calm.'
      ],
      reveal: [
        'Poised closing portrait showcasing finished radiant look, {{moisture}} {{hair}}, and {{outfit}}.',
        'Luminous editorial hero frame inside {{venue}} celebrating natural pore-level skin beauty.',
        'Balanced chest-up reveal with calm direct eye contact and soft warm highlights.'
      ]
    },
    romance: {
      establishing: [
        'Wide two-shot establishing scene in {{venue}} as both stand naturally close beneath {{lighting}}.',
        'Environmental arrival frame anchoring {{herHair}} and {{herOutfit}} beside him in {{venue}}.',
        'Easy walking/leaning rhythm framing shared closeness against atmospheric {{venue}} depth.'
      ],
      action: [
        'Candid interactive moment: {{dynamic}} captured mid-motion in warm {{lighting}}.',
        'His hand resting steadily at her waist as she leans in with relaxed unhurried affection.',
        'Gentle hair-tuck or whisper inches apart preserving authentic natural chemistry.'
      ],
      angle: [
        'Side-profile two-shot silhouette framing cheekbones, {{herHair}} motion, and intimate distance.',
        'Over-his-shoulder frame focusing cleanly on her warm expression under {{lighting}}.',
        'Slightly elevated candid vantage capturing genuine closeness in {{venue}}.'
      ],
      detail: [
        'Intimate detail crop of intertwined hands or fingers resting gently along sleeve/collar.',
        'Close texture frame catching {{moisture}} {{herHair}} strands brushing shoulder against soft bokeh.',
        'Warm directional light study across collarbone, jewelry, and authentic skin texture.'
      ],
      reaction: [
        'Spontaneous shared laugh with crinkled eyes leaning foreheads close together.',
        'Soft coy upward glance through lashes while holding easy lingering eye contact.',
        'Quiet affectionate smile suspended naturally between two unscripted beats.'
      ],
      reveal: [
        'Intimate closing portrait of both together inside {{venue}} glowing in warm {{lighting}}.',
        'Timeless cinematic two-shot capturing quiet chemistry and full wardrobe continuity.',
        'Tender final frame with relaxed closeness and authentic analog grain.'
      ]
    },
    gym: {
      establishing: [
        'Wide athletic establishing shot in {{venue}} highlighting {{outfit}} silhouette and true gear geometry.',
        'Focused pre-set setup frame with poised posture under directional {{lighting}}.',
        'Clean environmental frame showing {{moisture}} {{hair}} pulled ready for training in {{venue}}.'
      ],
      action: [
        'Peak-effort controlled rep executing {{movement}} with crisp aligned form.',
        'Dynamic kinetic pause mid-exercise showcasing natural muscle definition and authentic sweat.',
        'Focused working set framed sharply against honest industrial depth in {{venue}}.'
      ],
      angle: [
        'Low-angle three-quarter power framing emphasizing athletic stance and straight equipment lines.',
        'Side-profile form-check capturing spine alignment and steady shoulder tension.',
        'Rear diagonal silhouette highlighting back/shoulder tone and {{outfit}} fit.'
      ],
      detail: [
        'Tight macro of chalked/gripping hands, wrist straps, and real skin micro-pores with dewy sheen.',
        'Close-up on glistening droplets across collarbone and damp {{hair}} wisps catching {{lighting}}.',
        'Texture crop balancing fitted activewear seams and tactile gym equipment.'
      ],
      reaction: [
        'Candid between-set breath pause with towel draped casually across shoulders.',
        'Determined subtle smirk shaking out tension during recovery moment.',
        'Relaxed hydration pause glancing calmly off-camera in warm {{lighting}}.'
      ],
      reveal: [
        'Accomplished post-session closing portrait in {{venue}} preserving full {{outfit}} and {{hair}} continuity.',
        'Confident grounded stance catching glowing natural sweat sheen and calm focus.',
        'Clean final hero portrait celebrating raw authentic athletic energy.'
      ]
    },
    beach_resort: {
      establishing: [
        'Wide coastal establishing frame at {{venue}} during {{time}}, anchoring {{outfit}} against horizon.',
        'Sun-drenched poolside/shoreline arrival showcasing {{moisture}} {{hair}} and rippling reflections.',
        'Architectural resort framing bathing {{outfit}} and relaxed posture in {{lighting}}.'
      ],
      action: [
        'Natural coastal movement: {{action}} with airy fabric and water sparkle under {{time}}.',
        'Sweeping {{moisture}} {{hair}} back off bare shoulders as sea breeze moves stray strands.',
        'Unposed shoreline stride or pool-rim emergence catching crisp specular droplets.'
      ],
      angle: [
        'Three-quarter sunlit profile against calm ocean/pool horizon bathed in {{lighting}}.',
        'Low water-level perspective elevating silhouette above shimmering caustics.',
        'Over-shoulder coastal glance framing natural tan glow and water backdrop in {{venue}}.'
      ],
      detail: [
        'Close macro of crystal water droplets, salt-kissed skin pores, and delicate jewelry in {{time}}.',
        'Tight hair-texture frame catching wet/damp ribbon separation under warm rim light.',
        'Tactile linen/swim fabric detail contrasting warm sunlit skin and stone rim.'
      ],
      reaction: [
        'Bright effortless laugh squinting slightly toward warm golden sunlight at {{venue}}.',
        'Serene sun-warmed pause with relaxed half-smile and eyes softened by breeze.',
        'Playful over-shoulder wink holding unscripted holiday ease.'
      ],
      reveal: [
        'Radiant closing resort portrait at {{venue}} unifying {{hair}}, {{outfit}}, and {{lighting}}.',
        'Timeless golden-hour hero frame glowing with authentic coastal film warmth.',
        'Calm final composition framed waist-up with dewy natural skin.'
      ]
    },
    transformation: {
      establishing: [
        'Clean BEFORE baseline portrait in {{venue}} under even {{lighting}}, establishing true facial identity.',
        'Calm straight-on starting frame locking bone structure, posture, and starting hair length.',
        'Neutral reference angle prepared for seamless side-by-side transformation comparison.'
      ],
      action: [
        'Mid-transformation transition revealing emerging {{afterHair}} silhouette and crisp shaping.',
        'Dynamic motion turn demonstrating newfound bounce, texture, and volume in {{afterHair}}.',
        'Refined styling pass integrating {{afterOutfit}} alongside fresh {{moisture}} {{afterHair}}.'
      ],
      angle: [
        'Pure 90° side-profile AFTER study emphasizing transformed perimeter, jawline, and neckline.',
        'Three-quarter editorial comparison highlighting dramatic contrast in silhouette and polish.',
        'Over-shoulder perspective confirming balanced finished length from rear-side angle.'
      ],
      detail: [
        'Tight macro celebrating crisp finished {{afterHair}} ends, shine, and real skin micro-pores.',
        'Detail frame pairing {{afterOutfit}} neckline texture with refined jawline framing.',
        'Close-up on natural flyaways, airy separation, and authentic unretouched complexion.'
      ],
      reaction: [
        'Genuine delighted half-smile absorbing the fresh transformation beneath {{lighting}}.',
        'Playful confident glance admiring newfound bounce and movement in {{venue}}.',
        'Relaxed proud laugh radiating authentic post-makeover ease.'
      ],
      reveal: [
        'Dramatic finished AFTER hero portrait showcasing complete {{afterHair}} + {{afterOutfit}} reveal.',
        'Clean closing comparison anchor maintaining 100% identical face bone structure and {{lighting}}.',
        'Editorial final portrait exuding effortless confidence and transformation payoff.'
      ]
    }
  };

  const ARC_BEAT_SEQUENCES = {
    progression: {
      3: ['establishing', 'action', 'reveal'],
      4: ['establishing', 'action', 'detail', 'reveal'],
      6: ['establishing', 'action', 'angle', 'detail', 'reaction', 'reveal'],
      9: ['establishing', 'action', 'angle', 'detail', 'reaction', 'action', 'angle', 'detail', 'reveal']
    },
    editorial: {
      3: ['angle', 'detail', 'reveal'],
      4: ['establishing', 'angle', 'detail', 'reveal'],
      6: ['establishing', 'angle', 'action', 'detail', 'angle', 'reveal'],
      9: ['establishing', 'angle', 'action', 'detail', 'reaction', 'angle', 'detail', 'action', 'reveal']
    },
    intimate: {
      3: ['detail', 'reaction', 'reveal'],
      4: ['action', 'detail', 'reaction', 'reveal'],
      6: ['establishing', 'action', 'detail', 'reaction', 'angle', 'reveal'],
      9: ['establishing', 'detail', 'action', 'reaction', 'detail', 'angle', 'reaction', 'detail', 'reveal']
    },
    craft: {
      3: ['establishing', 'action', 'detail'],
      4: ['establishing', 'action', 'detail', 'reveal'],
      6: ['establishing', 'action', 'detail', 'angle', 'reaction', 'reveal'],
      9: ['establishing', 'action', 'detail', 'action', 'angle', 'detail', 'reaction', 'angle', 'reveal']
    },
    motion: {
      3: ['establishing', 'action', 'reaction'],
      4: ['establishing', 'action', 'angle', 'reaction'],
      6: ['establishing', 'action', 'angle', 'reaction', 'detail', 'reveal'],
      9: ['establishing', 'action', 'reaction', 'angle', 'action', 'detail', 'angle', 'reaction', 'reveal']
    },
    duo: {
      3: ['establishing', 'action', 'reveal'],
      4: ['establishing', 'action', 'detail', 'reaction'],
      6: ['establishing', 'action', 'angle', 'detail', 'reaction', 'reveal'],
      9: ['establishing', 'action', 'reaction', 'angle', 'detail', 'action', 'reaction', 'angle', 'reveal']
    }
  };

  function shortClean(val, fallback) {
    const s = String(val || '').replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u, '').replace(/\s*\([^)]*\)\s*$/g, '').trim();
    return s || fallback || '';
  }

  function applyNoMirrorText(text) {
    return String(text || '')
      .replace(/\bin (?:the |a )?(?:large |glowing |full-length |vanity |salon |gym |studio )?(?:wall )?mirror(?: reflection)?\b/gi, 'toward the lens')
      .replace(/\b(?:rear double-mirror|double-mirror)\b/gi, 'rear three-quarter')
      .replace(/\bhandheld mirror\b/gi, 'clean profile angle')
      .replace(/\bmirror check\b/gi, 'profile check')
      .replace(/\bmirror reveal\b/gi, 'frontal reveal')
      .replace(/\bmirror\b/gi, 'camera');
  }

  function resolvePanelText(text, ctx, opts = {}) {
    let out = String(text || '');
    const hadPrefix = /^\s*(?:•\s*)?(?:PANEL|Panel|FRAME|Frame)\s*\d+/i.test(out);
    const prefixMatch = hadPrefix ? out.match(/^(\s*(?:•\s*)?(?:PANEL|Panel|FRAME|Frame)\s*\d+\s*(?:\([^)]*\))?\s*:\s*)/i) : null;
    const prefix = (opts.keepPrefix && prefixMatch) ? prefixMatch[1] : '';
    let body = (prefixMatch ? out.slice(prefixMatch[1].length) : out).trim();

    if (ctx && typeof ctx === 'object') {
      const mMap = { dry: 'dry blown-out', damp: 'damp misted', wet: 'soaked wet' };
      const moistLabel = mMap[ctx.moisture] || (ctx.moisture || 'natural');
      const isBarber = ctx.role === 'barber';
      const isArtist = ctx.role === 'artist';
      const isCoach = ctx.role === 'coach';
      const roleOpen = isBarber
        ? 'adult female model (barber) standing beside seated male client'
        : (isArtist
          ? 'adult female model (artist) poised beside seated male client'
          : (isCoach ? 'adult female coach guiding active athlete' : 'subject seated comfortably poised for session'));
      const roleAction = isBarber
        ? 'female model (barber) executing crisp precision cuts on male client'
        : 'experienced barber executing clean precision pass';
      const tokens = {
        hair: shortClean(ctx.hair, 'the selected haircut'),
        haircut: shortClean(ctx.hair || ctx.haircut, 'the selected haircut'),
        herHair: shortClean(ctx.herHair || ctx.hair, 'her hairstyle'),
        afterHair: shortClean(ctx.afterHair || ctx.hair, 'the transformed haircut'),
        outfit: shortClean(ctx.outfit, 'the selected outfit'),
        herOutfit: shortClean(ctx.herOutfit || ctx.outfit, 'her outfit'),
        afterOutfit: shortClean(ctx.afterOutfit || ctx.outfit, 'the transformed outfit'),
        venue: shortClean(ctx.venue, 'the chosen setting'),
        lighting: shortClean(ctx.lighting, 'natural flattering light'),
        moisture: moistLabel,
        expression: shortClean(ctx.expression, 'calm natural composure'),
        time: shortClean(ctx.time, 'golden hour light'),
        action: shortClean(ctx.action, 'relaxed candid poise'),
        ritual: shortClean(ctx.ritual, 'targeted skincare ritual'),
        dynamic: shortClean(ctx.dynamic, 'warm candid interaction'),
        movement: shortClean(ctx.movement, 'controlled strength movement'),
        placement: shortClean(ctx.placement, 'chosen anatomical placement'),
        motif: shortClean(ctx.motif, 'fine-line tattoo motif'),
        role: shortClean(ctx.role, 'solo'),
        role_open: roleOpen,
        role_action: roleAction
      };
      body = body.replace(/\{\{(\w+)\}\}/g, (_, k) => (tokens[k] !== undefined ? tokens[k] : `{{${k}}}`));

      // Moisture harmony for static packs
      if (ctx.moisture === 'wet') {
        body = body.replace(/\b(?:dry airy blowout|dry blown-out|voluminous dry blowout)\b/gi, 'sleek soaked wet-look texture');
      } else if (ctx.moisture === 'dry') {
        body = body.replace(/\b(?:soaked wet-look|drenched soaking wet)\b/gi, 'dry airy styled');
      }

      if (ctx.noMirror) {
        body = applyNoMirrorText(body);
      }

      if (window.AfterglowVeil) {
        if (ctx.isAiFace && typeof window.AfterglowVeil.sanitizeForAiFace === 'function') {
          body = window.AfterglowVeil.sanitizeForAiFace(body);
        }
        if ((ctx.hideEyes || (ctx.veilTier && ctx.veilTier !== 'none' && ctx.veilTier !== 'subtle')) && typeof window.AfterglowVeil.sanitizeHiddenFaceText === 'function') {
          body = window.AfterglowVeil.sanitizeHiddenFaceText(body, !!ctx.hideEyes, ctx.veilTier || '', ctx.obfuscMode || 'none');
        }
      }
    }
    return prefix + body;
  }

  function makePanelId() {
    return 'p_' + Math.random().toString(36).slice(2, 9);
  }

  function pickNonDuplicate(pool, usedBodies, fallbackSeed) {
    const clean = pool.filter(x => !usedBodies.has(x));
    const src = clean.length ? clean : pool;
    if (!src.length) return fallbackSeed || 'Natural editorial frame maintaining complete look continuity.';
    const pick = src[Math.floor(Math.random() * src.length)];
    usedBodies.add(pick);
    return pick;
  }

  function generateDynamicPanels(studio, ctx, opts = {}) {
    const gridLayout = opts.gridLayout || '2x2';
    const count = getPanelCount(gridLayout);
    const arcStyle = ARC_STYLES.some(a => a.id === opts.arcStyle) ? opts.arcStyle : 'progression';
    const vibe = String(opts.vibe || '').trim();
    const existing = Array.isArray(opts.existingPanels) ? opts.existingPanels : [];
    const bank = STUDIO_DYNAMIC_BEATS[studio] || STUDIO_DYNAMIC_BEATS.photoshoot;
    const seqMap = ARC_BEAT_SEQUENCES[arcStyle] || ARC_BEAT_SEQUENCES.progression;
    const beats = seqMap[count] || Array.from({ length: count }, (_, i) => ['establishing', 'action', 'angle', 'detail', 'reaction', 'reveal'][i % 6]);

    const used = new Set();
    existing.forEach((p, idx) => {
      if (idx < count && p && p.locked && p.text) used.add(p.text);
    });

    const out = [];
    for (let i = 0; i < count; i++) {
      const prev = existing[i];
      if (prev && prev.locked && prev.text) {
        out.push({ ...prev });
        continue;
      }
      const beat = beats[i] || 'action';
      const tpl = pickNonDuplicate(bank[beat] || bank.action || [], used);
      const raw = vibe ? `[${vibe}] — ${tpl}` : tpl;
      out.push({
        id: prev?.id || makePanelId(),
        text: raw,
        beat,
        locked: false,
        source: vibe ? 'forged' : 'dynamic'
      });
    }
    return out;
  }

  function hydratePanelsFromPack(studio, packKey, gridLayout = '2x2', existingPanels = []) {
    const count = getPanelCount(gridLayout);
    const rawList = getResolvedPanels(studio, packKey, gridLayout);
    const existing = Array.isArray(existingPanels) ? existingPanels : [];
    const out = [];
    for (let i = 0; i < count; i++) {
      const prev = existing[i];
      if (prev && prev.locked && prev.text) {
        out.push({ ...prev });
        continue;
      }
      out.push({
        id: prev?.id || makePanelId(),
        text: stripPanelPrefix(rawList[i] || 'Natural candid frame maintaining complete styling continuity.'),
        beat: 'recipe',
        locked: false,
        source: 'pack'
      });
    }
    return out;
  }

  function rerollSinglePanel(studio, panels, index, ctx, opts = {}) {
    const arr = Array.isArray(panels) ? panels.map(p => ({ ...p })) : [];
    if (index < 0 || index >= arr.length) return arr;
    const bank = STUDIO_DYNAMIC_BEATS[studio] || STUDIO_DYNAMIC_BEATS.photoshoot;
    const cur = arr[index];
    const beatKeys = Object.keys(bank);
    const beat = (cur.beat && bank[cur.beat]) ? cur.beat : beatKeys[index % beatKeys.length];
    const used = new Set(arr.map(p => stripPanelPrefix(p.text)));
    const vibe = String(opts.vibe || '').trim();
    const tpl = pickNonDuplicate(bank[beat] || bank.action || [], used);
    arr[index] = {
      ...cur,
      text: vibe ? `[${vibe}] — ${tpl}` : tpl,
      beat,
      source: vibe ? 'forged' : 'dynamic'
    };
    return arr;
  }

  function movePanel(panels, fromIdx, toIdx) {
    const arr = Array.isArray(panels) ? panels.map(p => ({ ...p })) : [];
    if (fromIdx < 0 || toIdx < 0 || fromIdx >= arr.length || toIdx >= arr.length || fromIdx === toIdx) return arr;
    const tmp = arr[fromIdx];
    arr[fromIdx] = arr[toIdx];
    arr[toIdx] = tmp;
    return arr;
  }

  function ensurePanelArray(studio, panels, packKey, gridLayout, mode) {
    const count = getPanelCount(gridLayout);
    const src = Array.isArray(panels) ? panels : [];
    if (src.length === count) return src;
    if (src.length > count) return src.slice(0, count);
    const fill = (mode === 'dynamic')
      ? generateDynamicPanels(studio, {}, { gridLayout, existingPanels: src })
      : hydratePanelsFromPack(studio, packKey, gridLayout, src);
    return src.concat(fill.slice(src.length, count));
  }

  function getActivePanelsForPrompt(studio, col = {}, liveCtx = null) {
    const gridLayout = col.gridLayout || '2x2';
    const count = getPanelCount(gridLayout);
    const pos = getPanelPositions(gridLayout);
    if ((col.collageMode === 'dynamic' || col.collageMode === 'custom') && Array.isArray(col.panels) && col.panels.length) {
      return ensurePanelArray(studio, col.panels, col.packKey, gridLayout, col.collageMode)
        .slice(0, count)
        .map((p, i) => {
          const clean = stripPanelPrefix(typeof p === 'string' ? p : (p?.text || ''));
          const resolved = liveCtx ? resolvePanelText(clean, liveCtx) : clean;
          return `Panel ${i + 1} (${pos[i] || 'Frame ' + (i + 1)}): ${resolved}`;
        });
    }
    return getResolvedPanels(studio, col.packKey, gridLayout, liveCtx);
  }

  function formatCollagePromptBlock(opts = {}) {
    const {
      gridLayout = '2x2',
      panels = [],
      ctx = null,
      heading = '',
      lockHair = true,
      lockOutfit = true,
      hairLabel = '',
      overlapSpec = null,
      hairKey = 'butterfly',
      outfitKey = 'charcoal_zip',
      glassesKey = 'clear_frames',
      hideBust = false,
      twoPerson = false
    } = opts;
    const pos = getPanelPositions(gridLayout);
    const count = getPanelCount(gridLayout);
    const lines = [];
    const layoutNote = gridLayout === 'hero_insets'
      ? 'ASYMMETRIC 1 HERO + 3 INSETS LAYOUT (Panel 1 large primary hero on left; Panels 2–4 stacked right inset column)'
      : (gridLayout === '3x3'
        ? '3×3 CONTACT SHEET GRID (9 balanced sequential panels)'
        : (gridLayout === '2x3'
          ? '2×3 CONTACT SHEET GRID (6 balanced panels)'
          : (gridLayout === 'triptych'
            ? '1×3 EDITORIAL TRIPTYCH (3 vertical panels)'
            : (gridLayout === 'set' ? '4 SEPARATE SHOTS SERIES' : '2×2 GRID LAYOUT (4 balanced panels)'))));
    lines.push(heading || layoutNote);
    if (heading) lines.push(`LAYOUT: ${layoutNote}.`);
    if (twoPerson) lines.push('TWO-PERSON COLLAGE LOCK: Every panel features the exact same two subjects with consistent wardrobe, lighting, and candid chemistry across all panels.');
    panels.slice(0, count).forEach((p, idx) => {
      const raw = typeof p === 'string' ? p : (p?.text || '');
      const clean = stripPanelPrefix(raw);
      const resolved = ctx ? resolvePanelText(clean, ctx) : clean;
      lines.push(`Panel ${idx + 1} (${pos[idx] || 'Frame ' + (idx + 1)}): ${resolved}`);
    });
    if (overlapSpec) {
      const ovC = getOverlapLookClause(overlapSpec, hairKey, outfitKey, glassesKey);
      if (ovC) lines.push(ovC);
    }
    if (hairLabel && lockHair) {
      lines.push(`HAIRCUT LOCK ACROSS ALL PANELS: Every single panel must feature the exact selected haircut — ${hairLabel}.`);
    }
    lines.push(getContinuityLockClause(lockHair, lockOutfit));
    const bustC = getBustFramingClause(hideBust);
    if (bustC) lines.push(bustC);
    return lines.filter(Boolean);
  }

  function renderDynamicPanelEditor(opts = {}) {
    const {
      studio = 'photoshoot',
      gridLayout = '2x2',
      collageMode = 'pack',
      arcStyle = 'progression',
      vibe = '',
      panels = [],
      packKey = '',
      liveCtx = null,
      hidePanelCards = false,
      hideToolbarInPack = false,
      onUpdate,
      onToast
    } = opts;
    const notify = typeof onToast === 'function' ? onToast : (m) => window.AfterglowUtils?.toast?.(m);
    const pos = getPanelPositions(gridLayout);
    const count = getPanelCount(gridLayout);
    const currentPanels = ensurePanelArray(studio, panels, packKey, gridLayout, collageMode);
    const emit = (patch) => {
      if (typeof onUpdate === 'function') onUpdate(patch);
    };

    const wrap = document.createElement('div');
    wrap.className = 'ag-dynamic-editor';
    const layoutMeta = GRID_LAYOUTS.find(g => g.id === gridLayout) || GRID_LAYOUTS[0];
    const lockedCount = currentPanels.filter(p => p && p.locked).length;

    const getMixes = () => window.AfterglowVault?.getPoseMixesForStudio
      ? window.AfterglowVault.getPoseMixesForStudio(studio)
      : [];
    const setMixes = (list) => window.AfterglowVault?.savePoseMixesForStudio
      ? window.AfterglowVault.savePoseMixesForStudio(studio, list)
      : false;
    const mixes = getMixes();

    wrap.innerHTML = `
      <div class="ag-collage-mode-bar">
        <div class="seg-control" role="group" aria-label="Collage generation mode">
          <button type="button" class="seg-btn ag-cm-btn ${collageMode === 'pack' ? 'active' : ''}" data-cm="pack">📦 Recipe / Pack</button>
          <button type="button" class="seg-btn ag-cm-btn ${collageMode === 'dynamic' ? 'active' : ''}" data-cm="dynamic">⚡ Dynamic Arc</button>
          <button type="button" class="seg-btn ag-cm-btn ${collageMode === 'custom' ? 'active' : ''}" data-cm="custom">✎ Custom Mix</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${!(hideToolbarInPack && collageMode === 'pack') ? `<button type="button" class="btn btn-secondary btn-small ag-dyn-shuffle">🎲 Shuffle Unlocked</button>` : ''}
          <button type="button" class="btn btn-secondary btn-small ag-dyn-save-mix">💾 Save Mix</button>
        </div>
      </div>
      ${!(hideToolbarInPack && collageMode === 'pack') ? `
      <div class="ag-dynamic-toolbar">
        <select class="ag-dyn-arc-sel" aria-label="Dynamic arc style">
          ${ARC_STYLES.map(a => `<option value="${escapeHtml(a.id)}" ${arcStyle === a.id ? 'selected' : ''}>${escapeHtml(a.label)}</option>`).join('')}
        </select>
        <input type="text" class="ag-dyn-vibe-inp" placeholder="Optional vibe / theme to forge ${count} live panels…" value="${escapeHtml(vibe)}">
        <button type="button" class="btn btn-primary btn-small ag-dyn-generate">⚡ Generate ${count} Panels</button>
      </div>` : ''}
      <div class="ag-collage-wireframe-wrap">
        <div class="ag-collage-wireframe wf-${escapeHtml(gridLayout)}" role="group" aria-label="Layout wireframe preview">
          ${currentPanels.map((p, idx) => `
            <button type="button" class="ag-wf-tile ${p?.locked ? 'is-locked' : ''}" data-wf-idx="${idx}" title="Jump to Panel ${idx + 1} (${escapeHtml(pos[idx] || '')})">
              <span>${idx + 1}</span>
              <span class="ag-wf-tile-meta">${p?.locked ? '🔒' : (p?.source === 'edited' ? '✎' : (gridLayout === 'hero_insets' && idx === 0 ? 'HERO' : ''))}</span>
            </button>
          `).join('')}
        </div>
        <div class="ag-collage-wf-info">
          <strong>${escapeHtml(layoutMeta.label)}</strong> · ${lockedCount} locked · Mode: <strong>${collageMode === 'dynamic' ? 'Dynamic Arc' : (collageMode === 'custom' ? 'Custom Mix' : 'Recipe / Pack')}</strong><br>
          Click any tile to highlight its panel card. Locked panels stay untouched when regenerating or shuffling.
          ${liveCtx ? '<br><span>Live sync active: haircut, moisture, outfit, lighting &amp; privacy rules hydrate panels automatically.</span>' : ''}
        </div>
      </div>
      ${mixes.length ? `
        <div class="ag-saved-mixes-bar">
          <span style="font-size:11px;font-weight:700;color:var(--muted);">Saved Mixes:</span>
          ${mixes.map((m, mi) => `
            <span class="ag-mix-pill">
              <button type="button" class="ag-mix-load" data-mi="${mi}">${escapeHtml(m.name || 'Mix ' + (mi + 1))}</button>
              <button type="button" class="ag-mix-del" data-mi="${mi}" title="Delete mix" aria-label="Delete mix">✕</button>
            </span>
          `).join('')}
        </div>
      ` : ''}
      ${!hidePanelCards ? `
      <div class="ag-panel-editor-grid grid-${escapeHtml(gridLayout)}">
        ${currentPanels.map((p, idx) => {
          const src = p?.source || 'pack';
          const srcLbl = src === 'dynamic' ? 'Dynamic' : (src === 'forged' ? 'Forged' : (src === 'edited' ? 'Edited' : 'Recipe'));
          const displayTxt = liveCtx ? resolvePanelText(stripPanelPrefix(p?.text || ''), liveCtx) : stripPanelPrefix(p?.text || '');
          return `
            <div class="ag-panel-card ${p?.locked ? 'is-locked' : ''}" data-panel-idx="${idx}">
              <div class="ag-panel-card-head">
                <span class="ag-panel-card-title">
                  <span>Panel ${idx + 1}</span>
                  <span class="ag-panel-pos">${escapeHtml(pos[idx] || '')}</span>
                  <span class="ag-panel-badge src-${escapeHtml(src)}">${srcLbl}</span>
                </span>
                <span class="ag-panel-actions">
                  <button type="button" class="ag-panel-btn ag-p-up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="Move earlier" aria-label="Move Panel ${idx + 1} earlier">↑</button>
                  <button type="button" class="ag-panel-btn ag-p-down" data-idx="${idx}" ${idx === currentPanels.length - 1 ? 'disabled' : ''} title="Move later" aria-label="Move Panel ${idx + 1} later">↓</button>
                  <button type="button" class="ag-panel-btn ag-p-reroll" data-idx="${idx}" ${p?.locked ? 'disabled' : ''} title="Reroll this panel" aria-label="Reroll Panel ${idx + 1}">↻</button>
                  <button type="button" class="ag-panel-btn ag-p-lock ${p?.locked ? 'is-active' : ''}" data-idx="${idx}" aria-pressed="${!!p?.locked}" title="${p?.locked ? 'Unlock panel' : 'Lock panel'}" aria-label="${p?.locked ? 'Unlock' : 'Lock'} Panel ${idx + 1}">${p?.locked ? '🔒' : '🔓'}</button>
                </span>
              </div>
              <textarea class="ag-panel-textarea" data-idx="${idx}" aria-label="Panel ${idx + 1} description">${escapeHtml(displayTxt)}</textarea>
            </div>
          `;
        }).join('')}
      </div>` : ''}
    `;

    // Wire mode switches
    wrap.querySelectorAll('.ag-cm-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.cm || 'pack';
        let nextPanels = currentPanels;
        if (nextMode === 'dynamic') {
          nextPanels = generateDynamicPanels(studio, liveCtx || {}, { gridLayout, arcStyle, vibe, existingPanels: currentPanels });
        } else if (nextMode === 'pack') {
          nextPanels = hydratePanelsFromPack(studio, packKey, gridLayout, currentPanels);
        }
        emit({ collageMode: nextMode, panels: nextPanels });
      });
    });

    // Wire wireframe tile jump
    wrap.querySelectorAll('.ag-wf-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        const idx = Number(tile.dataset.wfIdx);
        wrap.querySelectorAll('.ag-wf-tile, .ag-panel-card').forEach(el => el.classList.remove('is-focused'));
        tile.classList.add('is-focused');
        const target = wrap.querySelector(`.ag-panel-card[data-panel-idx="${idx}"]`)
          || wrap.parentElement?.parentElement?.querySelector(`.quadrant-card[data-panel-idx="${idx}"]`);
        if (target) {
          target.classList.add('is-focused');
          target.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    // Wire toolbar controls
    const arcSel = wrap.querySelector('.ag-dyn-arc-sel');
    const vibeInp = wrap.querySelector('.ag-dyn-vibe-inp');
    arcSel?.addEventListener('change', (e) => {
      const nextArc = e.target.value;
      const nextPanels = generateDynamicPanels(studio, liveCtx || {}, { gridLayout, arcStyle: nextArc, vibe: vibeInp?.value || vibe, existingPanels: currentPanels });
      emit({ collageMode: 'dynamic', arcStyle: nextArc, vibe: vibeInp?.value || vibe, panels: nextPanels });
    });
    vibeInp?.addEventListener('change', (e) => emit({ vibe: e.target.value }));
    wrap.querySelector('.ag-dyn-generate')?.addEventListener('click', () => {
      const v = (vibeInp?.value || '').trim();
      const nextPanels = generateDynamicPanels(studio, liveCtx || {}, { gridLayout, arcStyle: arcSel?.value || arcStyle, vibe: v, existingPanels: currentPanels });
      emit({ collageMode: 'dynamic', arcStyle: arcSel?.value || arcStyle, vibe: v, panels: nextPanels });
      notify(v ? `⚡ Forged ${count} dynamic panels for "${v}"!` : `⚡ Generated ${count} fresh live panels!`);
    });
    wrap.querySelector('.ag-dyn-shuffle')?.addEventListener('click', () => {
      const nextPanels = generateDynamicPanels(studio, liveCtx || {}, { gridLayout, arcStyle: arcSel?.value || arcStyle, vibe: vibeInp?.value || vibe, existingPanels: currentPanels });
      emit({ collageMode: collageMode === 'pack' ? 'dynamic' : collageMode, panels: nextPanels });
      notify('🎲 Shuffled unlocked panels!');
    });
    wrap.querySelector('.ag-dyn-save-mix')?.addEventListener('click', () => {
      const suggested = `${studio.replace(/_/g, ' ')} ${layoutMeta.short}`;
      const name = (typeof window.prompt === 'function' ? window.prompt('Name this collage mix:', suggested) : suggested);
      if (!name || !name.trim()) return;
      const list = getMixes();
      list.unshift({
        id: 'mix_' + Date.now(),
        name: name.trim().slice(0, 48),
        studio,
        gridLayout,
        arcStyle: arcSel?.value || arcStyle,
        vibe: vibeInp?.value || vibe,
        panels: currentPanels.map(p => ({ ...p })),
        createdAt: Date.now()
      });
      setMixes(list.slice(0, 24));
      notify(`💾 Saved collage mix "${name.trim()}"!`);
      emit({});
    });

    // Saved mixes load / delete
    wrap.querySelectorAll('.ag-mix-load').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = getMixes()[Number(btn.dataset.mi)];
        if (!m || !Array.isArray(m.panels)) return;
        emit({
          gridLayout: m.gridLayout || gridLayout,
          arcStyle: m.arcStyle || arcStyle,
          vibe: m.vibe || '',
          collageMode: 'custom',
          panels: m.panels.map(p => ({ ...p }))
        });
        notify(`Loaded mix "${m.name}"!`);
      });
    });
    wrap.querySelectorAll('.ag-mix-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const list = getMixes();
        list.splice(Number(btn.dataset.mi), 1);
        setMixes(list);
        emit({});
      });
    });

    // Per-panel actions
    wrap.querySelectorAll('.ag-p-lock').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const next = currentPanels.map((p, i) => i === idx ? { ...p, locked: !p.locked } : { ...p });
        emit({ panels: next });
      });
    });
    wrap.querySelectorAll('.ag-p-reroll').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const next = rerollSinglePanel(studio, currentPanels, idx, liveCtx || {}, { vibe: vibeInp?.value || vibe });
        emit({ collageMode: collageMode === 'pack' ? 'custom' : collageMode, panels: next });
      });
    });
    wrap.querySelectorAll('.ag-p-up').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        emit({ collageMode: collageMode === 'pack' ? 'custom' : collageMode, panels: movePanel(currentPanels, idx, idx - 1) });
      });
    });
    wrap.querySelectorAll('.ag-p-down').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        emit({ collageMode: collageMode === 'pack' ? 'custom' : collageMode, panels: movePanel(currentPanels, idx, idx + 1) });
      });
    });
    let editTimer = null;
    wrap.querySelectorAll('.ag-panel-textarea').forEach(ta => {
      ta.addEventListener('input', () => {
        const idx = Number(ta.dataset.idx);
        clearTimeout(editTimer);
        editTimer = setTimeout(() => {
          const next = currentPanels.map((p, i) => i === idx ? { ...p, text: ta.value, source: 'edited' } : { ...p });
          emit({ collageMode: 'custom', panels: next });
        }, 250);
      });
    });

    return wrap;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const STUDIO_CAT_STORAGE_KEY = 'afterglow-studio-collage-cats-v1';
  const studioCatState = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STUDIO_CAT_STORAGE_KEY) || '{}');
      return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
    } catch (_) {
      return {};
    }
  })();
  const saveStudioCatState = () => {
    try { localStorage.setItem(STUDIO_CAT_STORAGE_KEY, JSON.stringify(studioCatState)); } catch (_) {}
  };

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
      collageMode = 'pack',
      arcStyle = 'progression',
      vibe = '',
      panels = [],
      liveCtx = null,
      dynamicEnabled = true,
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
    const prevStudioCat = studioCatState[studio];
    if (!studioCatState[studio]) {
      studioCatState[studio] = activePackCat;
    } else if (studioCatState[studio] !== '__all__' && !byCat[studioCatState[studio]]) {
      studioCatState[studio] = activePackCat;
    } else if (studioCatState[studio] !== '__all__' && activePackKey && packs[activePackKey]?.cat !== studioCatState[studio]) {
      studioCatState[studio] = activePackCat;
    }
    if (prevStudioCat && prevStudioCat !== studioCatState[studio]) saveStudioCatState();
    const curCat = studioCatState[studio];

    const card = document.createElement('div');
    card.className = 'collage-director-card';
    card.innerHTML = `
      <div class="collage-director-header">
        <div class="collage-director-title-group">
          <span class="collage-director-badge">🧩 Collage &amp; Grid Director</span>
          <h4 class="collage-director-title">Tailor-Made ${escapeHtml(studio.replace(/_/g, ' & ').toUpperCase())} Collage</h4>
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
          <div class="custom-select" id="studioCollageCustomSel" style="flex:1 1 180px;min-width:0;max-width:100%;">
            <button type="button" class="select-trigger" aria-expanded="false">
              <span class="current">${escapeHtml(activePack?.label || 'Choose collage pack…')}</span>
              <span class="chevron">⌄</span>
            </button>
            <div class="select-menu">
              <input class="select-search" type="search" placeholder="Search ${packKeys.length} collage packs…" aria-label="Search Collage Packs">
              <div class="option-list">
                ${(curCat === '__all__' ? cats : [curCat]).filter(c => byCat[c]?.length).map(c => `
                  <div class="choice-group-header">${escapeHtml(c)}</div>
                  ${byCat[c].map(k => `<button type="button" class="choice ${k === activePackKey ? 'selected' : ''}" data-pack="${escapeHtml(k)}"><span class="choice-title">${escapeHtml(packs[k].label)}</span></button>`).join('')}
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
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:8px;margin-top:8px;">
          ${useOverlapHair ? `
          <div>
            <label for="studioCollageUploadedHairSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Uploaded Haircut:</label>
            <div class="select-wrap">
              <select id="studioCollageUploadedHairSel" class="director-preset-select" aria-label="Uploaded Collage Haircut">
                ${Object.entries(COLLAGE_UPLOADED_HAIRS).map(([k, v]) => `<option value="${escapeHtml(k)}" ${hairKey === k ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
              </select>
            </div>
          </div>` : ''}
          ${useOverlapOutfit ? `
          <div>
            <label for="studioCollageUploadedOutfitSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Uploaded Outfit:</label>
            <div class="select-wrap">
              <select id="studioCollageUploadedOutfitSel" class="director-preset-select" aria-label="Uploaded Collage Outfit">
                ${Object.entries(COLLAGE_UPLOADED_OUTFITS).map(([k, v]) => `<option value="${escapeHtml(k)}" ${outfitKey === k ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
              </select>
            </div>
          </div>` : ''}
          ${useOverlapGlasses ? `
          <div>
            <label for="studioCollageUploadedGlassesSel" style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Glasses / Eyewear:</label>
            <div class="select-wrap">
              <select id="studioCollageUploadedGlassesSel" class="director-preset-select" aria-label="Uploaded Collage Glasses">
                ${Object.entries(COLLAGE_UPLOADED_GLASSES).map(([k, v]) => `<option value="${escapeHtml(k)}" ${glassesKey === k ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
              </select>
            </div>
          </div>` : ''}
        </div>
      ` : ''}
      ${!dynamicEnabled && activePack ? `
        <div class="quadrant-desc" style="margin-top:8px;line-height:1.45;">
          ${getResolvedPanels(studio, activePackKey, gridLayout, liveCtx).map(p => `<div>• ${escapeHtml(p)}</div>`).join('')}
        </div>
      ` : ''}
      <div class="ag-studio-dynamic-host"></div>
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
          glassesKey,
          collageMode,
          arcStyle,
          vibe,
          panels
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
        const nextPanels = (collageMode === 'dynamic')
          ? generateDynamicPanels(studio, liveCtx || {}, { gridLayout: nextGrid, arcStyle, vibe, existingPanels: panels })
          : hydratePanelsFromPack(studio, nextPack, nextGrid, panels);
        emitChange({ gridLayout: nextGrid, packKey: nextPack, panels: nextPanels });
      });
    });
    const catSel = card.querySelector('#studioCollageCatSel');
    if (catSel) {
      catSel.addEventListener('change', e => {
        const nextCat = e.target.value;
        studioCatState[studio] = nextCat;
        saveStudioCatState();
        const nextList = (nextCat === '__all__' || !byCat[nextCat]) ? packKeys : byCat[nextCat];
        const nextPack = nextList.includes(activePackKey) ? activePackKey : (nextList[0] || activePackKey);
        emitChange({ packKey: nextPack, collageMode: 'pack', panels: hydratePanelsFromPack(studio, nextPack, gridLayout, panels) });
      });
    }
    const customSel = card.querySelector('#studioCollageCustomSel');
    if (customSel) {
      const trig = customSel.querySelector('.select-trigger');
      const sInp = customSel.querySelector('.select-search');
      const optBtns = Array.from(customSel.querySelectorAll('.choice[data-pack]'));
      const grpEls = Array.from(customSel.querySelectorAll('.choice-group-header'));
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
          while (el && !el.classList.contains('choice-group-header')) {
            if (el.style.display !== 'none') anyVis = true;
            el = el.nextElementSibling;
          }
          g.style.display = anyVis ? '' : 'none';
        });
      });
      sInp?.addEventListener('keydown', (e) => {
        const vis = optBtns.filter(b => b.style.display !== 'none');
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          customSel.classList.remove('open');
          trig?.setAttribute('aria-expanded', 'false');
          trig?.focus();
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!vis.length) return;
          const cur = vis.findIndex(b => b.classList.contains('kbd-active'));
          const next = e.key === 'ArrowDown' ? (cur < 0 ? 0 : Math.min(vis.length - 1, cur + 1)) : (cur <= 0 ? 0 : cur - 1);
          vis.forEach(b => b.classList.remove('kbd-active'));
          vis[next].classList.add('kbd-active');
          vis[next].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
          e.preventDefault();
          (vis.find(b => b.classList.contains('kbd-active')) || vis[0])?.click();
        }
      });
      if (!window.__agCollageSelCloseBound) {
        window.__agCollageSelCloseBound = true;
        document.addEventListener('click', (e) => {
          if (!e.target.closest?.('#studioCollageCustomSel')) {
            const open = document.querySelector('#studioCollageCustomSel.open');
            if (open) {
              open.classList.remove('open');
              open.querySelector('.select-trigger')?.setAttribute('aria-expanded', 'false');
            }
          }
        });
      }
      optBtns.forEach(b => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          customSel.classList.remove('open');
          trig?.setAttribute('aria-expanded', 'false');
          emitChange({ packKey: b.dataset.pack, collageMode: 'pack', panels: hydratePanelsFromPack(studio, b.dataset.pack, gridLayout, panels) });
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
    const dynHost = card.querySelector('.ag-studio-dynamic-host');
    if (dynamicEnabled && dynHost) {
      dynHost.appendChild(renderDynamicPanelEditor({
        studio,
        gridLayout,
        collageMode,
        arcStyle,
        vibe,
        panels,
        packKey: activePackKey,
        liveCtx,
        onUpdate: (patch) => emitChange(patch)
      }));
    }
    return card;
  }

  window.AfterglowCollages = {
    GRID_LAYOUTS,
    ARC_STYLES,
    STUDIO_DYNAMIC_BEATS,
    STUDIO_COLLAGE_PACKS,
    COLLAGE_UPLOADED_HAIRS,
    COLLAGE_UPLOADED_OUTFITS,
    COLLAGE_UPLOADED_GLASSES,
    getPanelPositions,
    getPanelCount,
    getPanelPrefix,
    stripPanelPrefix,
    resolvePanelText,
    generateDynamicPanels,
    hydratePanelsFromPack,
    rerollSinglePanel,
    movePanel,
    ensurePanelArray,
    getActivePanelsForPrompt,
    formatCollagePromptBlock,
    renderDynamicPanelEditor,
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
