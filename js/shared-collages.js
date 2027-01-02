/* ==========================================================================
   AFTERGLOW SHARED COLLAGE REGISTRY (js/shared-collages.js)
   ========================================================================== */
(function () {
  'use strict';

  const GRID_LAYOUTS = [
    { id: '2x2', label: '2×2 Grid (4 Panels)', count: 4 },
    { id: '2x3', label: '2×3 Sheet (6 Panels)', count: 6 },
    { id: 'triptych', label: '1×3 Triptych (3 Panels)', count: 3 },
    { id: 'set', label: '4 Separate Shots', count: 4 }
  ];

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
      ["tattoo_solo_mirror_crop_2x2","✨ Vanity Mirror Rib & Shoulder Check (2×2)",["Raising one arm near mirror to admire fresh ribcage/shoulder ink.","Fingertips grazing lightly below finished linework.","Soft lip-bite checking side silhouette.","Confident parted-lip smile in mirror."]],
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
      ["tattoo_mirror_back_trace_2x2","✨ Mirror Spine Trace & Over-Shoulder Look (2×2)",["Standing in front of full-length mirror as artist traces spine placement from behind.","Their eyes lock in the mirror with a magnetic, coy half-smile.","Artist's hand resting lightly at her waist adjusting posture.","Leaning back slightly against his arm with a playful glance."]],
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
      ["prep_solo_powder_puff_2x2","✨ Velvet Powder Puff & Lash Curl (2×2)",["Pressing velvet puff gently along nose and cheek.","Curling lashes in vanity mirror.","Soft lip-bite checking final glam.","Poised medium portrait."]]
    ],
    "🔥 2-Person: Sexy & Seductive": [
      ["prep_mua_flirt_2x2","🔥 MUA & Model Flirty Vanity Session (2×2)",["Makeup artist gently tilting her chin upward to apply satin lip tint while she holds intense, flirty eye contact.","Playful smirk in the vanity mirror as the MUA stands close behind her chair pinning front hair strands back.","Leaning in close during cheekbone highlight sweep, her fingers lightly grazing his wrist.","Coy over-the-shoulder wink toward the lens as the MUA smooths hair over her collarbone."]],
      ["prep_mua_lip_touch_2x2","💄 MUA Lip Touch & Chin-Lift Tease (2×2)",["MUA's thumb resting lightly beneath her lower lip while she gazes steadily up through lashes.","Leaning close at the vanity counter whispering shade choices with a parted-lip half-smile.","MUA leaning over her shoulder to check mirror symmetry as their eyes meet in the glass.","Playful wink and glossy lip pout as the MUA steps back smiling."]],
      ["prep_spa_massage_flirt_2x2","🧖‍♀️ Warm Oil Shoulder Trace & Spa Flirt (2×2)",["Therapist/partner smoothing warm aromatic oil across her bare shoulders as she glances back coyly.","Relaxed back-arch on the spa table with dreamy half-lidded eyes and dewy collarbone glow.","Gentle gua sha / temple massage while she holds lingering, warm eye contact.","Draped in plush spa robe glancing over her shoulder with a soft seductive smile."]],
      ["prep_backstage_mirror_2x2","✨ Backstage Vanity Mirror Chemistry (2×2)",["MUA standing behind her vanity chair adjusting her collar/robe while they lock eyes in the mirror.","She playfully tugs his sleeve/wrist closer while checking her winged liner.","Close forehead-near-cheek moment applying final shimmer along her collarbone.","Shared laugh and cheeky wink reflected in warm vanity bulbs."]],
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
      ["gym_mirror_flex_flirt_2x2","✨ Gym Mirror Check & Strap Adjust (2×2)",["Facing the gym mirror adjusting her activewear strap with a confident sultry half-smile.","Turned 3/4 sideways glancing back over her shoulder with a coy smirk.","Raising one arm behind her head fixing her high ponytail with a relaxed torso arch.","Leaning slightly toward the mirror with a playful wink."]],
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

  // --- COMPREHENSIVE EXPANSION PACKS (+360+ curated packs across all 6 shared studios) ---
  const CATEGORY_MERGE_MAP = {
    '🎞️ 1×3 Expanded Triptychs': '🎞️ 1×3 Triptych (3 Panels)',
    '🎞️ 2×3 Expanded Contact Rolls': '🎞️ 6-Panel Contact (2×3)'
  };
  const STUDIO_CATEGORY_MERGE_MAP = {
    tattoo: {
      '👥 2-Person: Artist & Client Session': '🛠️ 2-Person: Active Work & Craft',
      '💋 Solo Ink & Studio': '💋 Solo Editorial, Detail & Seductive'
    },
    makeup_spa: {
      '💆‍♀️ Facial & Spa Ritual': '🧖‍♀️ Skincare, Facial & Spa Rituals (2×2)',
      '💄 Vanity & Glam': '💋 Solo Vanity, Spa & Seductive'
    },
    romance: {
      '🔥 2-Person: Intimate & Candid': '🔥 2-Person: Sexy & Seductive'
    },
    gym: {
      '🥊 Strength & Conditioning': '💋 Solo Training & Seductive'
    }
  };
  function mergeExtraRegistry(base, rawExtra) {
    const exp = expandCollageRegistry(rawExtra);
    for (const [studio, dict] of Object.entries(exp)) {
      if (!base[studio]) base[studio] = {};
      Object.assign(base[studio], dict);
    }
    for (const [studio, dict] of Object.entries(base)) {
      const sMap = STUDIO_CATEGORY_MERGE_MAP[studio] || {};
      for (const pack of Object.values(dict)) {
        if (!pack || !pack.cat) continue;
        if (sMap[pack.cat]) pack.cat = sMap[pack.cat];
        else if (CATEGORY_MERGE_MAP[pack.cat]) pack.cat = CATEGORY_MERGE_MAP[pack.cat];
      }
    }
  }

  function makeTrip(slug, label, p1, p2, p3) {
    return [slug, label, [`Panel 1 (Left): ${p1}`, `Panel 2 (Center): ${p2}`, `Panel 3 (Right): ${p3}`], 'triptych', 1];
  }
  function makeSix(slug, label, arr) {
    return [slug, label, [
      `Panel 1 (Top-Left): ${arr[0]}`, `Panel 2 (Top-Center): ${arr[1]}`, `Panel 3 (Top-Right): ${arr[2]}`,
      `Panel 4 (Bottom-Left): ${arr[3]}`, `Panel 5 (Bottom-Center): ${arr[4]}`, `Panel 6 (Bottom-Right): ${arr[5]}`
    ], null, 1];
  }
  function makeQuad(slug, label, p1, p2, p3, p4) {
    return [slug, label, [p1, p2, p3, p4]];
  }

  mergeExtraRegistry(STUDIO_COLLAGE_PACKS, {
    tattoo: {
      "🎨 Styles & Techniques (2×2)": [
        makeQuad('tat_st_micro_realism', '🖤 Micro-Realism Fine Portrait Study (2×2)', 'Macro 100mm focus on ultra-fine micro-realism shading and skin pores.', 'Raking side lamp highlighting delicate tonal gradients without heavy outlines.', 'Mid-shot showing garment drape framing the intricate artwork.', 'Calm editorial glance showing scale and realistic integration.'),
        makeQuad('tat_st_botanical_fineline', '🌿 Fine-Line Botanical Stem Series (2×2)', 'Delicate single-needle wildflower and leaf stems tracing natural bone contours.', 'Close-up on stippled petals and airy negative space between lines.', 'Three-quarter turn showing stems flowing gracefully along shoulder or rib.', 'Soft natural window portrait celebrating organic placement.'),
        makeQuad('tat_st_ornamental_mandala', '✨ Ornamental Filigree & Mandala (2×2)', 'Symmetrical fine-line geometric lacework centered cleanly on skin.', 'Macro crop capturing precise dotwork shading and micro-beads.', 'Back or collarbone drape framing the ornamental centerpiece.', 'Poised over-shoulder editorial frame under warm sidelight.'),
        makeQuad('tat_st_cyber_sigil', '⚡ Cyber-Sigilism Sharp Linework (2×2)', 'Organic spiky black abstract tendrils curving along jawline or torso.', 'Stark direct-flash macro revealing crisp ink contrast on raw skin.', 'Edgy angled torso framing paired with minimalist dark apparel.', 'Confident direct gaze under cool studio neon rim.'),
        makeQuad('tat_st_japanese_irezumi', '🐉 Fine-Line Japanese Motif Study (2×2)', 'Flowing wave, peony, or koi ink wrapping smoothly over curved muscle.', 'Tight detail crop on layered wind-bar shading and crisp petal edges.', 'Three-quarter stance revealing cohesive flow down arm or back.', 'Calm atmospheric portrait bathed in warm lantern glow.'),
        makeQuad('tat_st_traditional_bold', '⚓ Classic Traditional Bold Line (2×2)', 'Timeless thick black outline flash motif with rich saturated tone.', 'Close macro showing clean packed shading and fresh balm luster.', 'Retro studio framing beside vintage wooden station and leather chair.', 'Confident relaxed half-smile displaying bold classic ink.'),
        makeQuad('tat_st_geometric_dotwork', '◆ Sacred Geometric Dotwork (2×2)', 'Architectural compass lines and delicate pointillist shading gradients.', '100mm macro revealing individual stippled dots along fine arcs.', 'Clean symmetrical body angle aligning geometry with skeletal line.', 'Minimalist monochrome portrait highlighting calm precision.'),
        makeQuad('tat_st_watercolor_wash', '🎨 Soft Watercolor Ink Wash (2×2)', 'Translucent muted pastel ink splashes anchored by delicate black line.', 'Macro focusing on airy feathered pigment blending into natural skin.', 'Sunlit window turn showcasing soft tonal harmony with outfit.', 'Warm candid smile framing artistic watercolor shoulder piece.'),
        makeQuad('tat_st_calligraphy_script', '✍️ Fine Script & Calligraphy (2×2)', 'Graceful italic fine-line lettering curving cleanly beneath collarbone.', 'Tight macro proving crisp razor-thin serifs and even spacing.', 'Subtle chin-lift angle balancing necklace edge and script placement.', 'Soft understated editorial portrait in directional daylight.'),
        makeQuad('tat_st_blackwork_solid', '⬛ Bold Minimalist Blackwork (2×2)', 'High-contrast solid black graphic band or silhouette wrapping cleanly.', 'Macro on sharp matte-black edge precision against natural skin texture.', 'Architectural silhouette pose emphasizing crisp graphic negative space.', 'Poised monochrome portrait under sculpted studio shadow.'),
        makeQuad('tat_st_sketch_etching', '✒️ Woodcut Etching & Crosshatch (2×2)', 'Fine vintage engraving crosshatch lines depicting flora or fauna.', 'Extreme macro highlighting parallel hatch marks and stipple shadow.', 'Warm gallery-lit 3/4 view emphasizing artisanal sketchbook charm.', 'Relaxed editorial turn showing cohesive placement balance.'),
        makeQuad('tat_st_single_line', '〰️ Continuous Single-Line Art (2×2)', 'Effortless minimalist single-line contour curving delicately across arm.', 'Close detail showing clean unbroken line tension and airy skin margin.', 'Casual sunlit lifestyle pose showing subtle everyday elegance.', 'Gentle look-back smiling calmly over shoulder.'),
        makeQuad('tat_st_celestial_astro', '🌙 Celestial Sun, Moon & Stars (2×2)', 'Delicate crescent moon, sunburst rays, and micro-constellation dots.', 'Macro shimmer on fine stippled stardust along nape or sternum.', 'Dreamy golden-hour angle highlighting warm glow over ink.', 'Soft serene portrait completing the celestial story.'),
        makeQuad('tat_st_patchwork_sleeve', '🧩 Curated Patchwork Sleeve Tour (2×2)', 'Wide forearm view showing balanced spacing across multiple micro-pieces.', 'Close crop focusing on interplay between botanical and script stickers.', 'Seated café/loft angle showcasing lived-in cohesive sleeve vibe.', 'Direct poised portrait framing complete styled arm.'),
        makeQuad('tat_st_white_ink', '🤍 Subtle White-Ink Highlight Study (2×2)', 'Ultra-delicate muted white-ink lace catching soft grazing sidelight.', 'Macro texture focus revealing faint tactile ink relief against pores.', 'Backlit airy window framing enhancing whisper-quiet minimalism.', 'Serene close-up with natural unretouched complexion.'),
        makeQuad('tat_st_neotrad_floral', '🌹 Neo-Traditional Lush Florals (2×2)', 'Rich sculptural rose/peony linework with layered shading depth.', 'Macro on sweeping curved contour lines and soft velvet stipple.', 'Off-shoulder drape framing complete floral shoulder silhouette.', 'Editorial portrait balancing bold ink and quiet luxury attire.')
      ],
      "📍 Placements & Framing (2×2)": [
        makeQuad('tat_pl_collarbone', 'Clavicle & Collarbone Showcase (2×2)', 'Front 3/4 view aligning fine ink cleanly parallel to collarbone.', 'Tilted chin close-up highlighting bare hollow of shoulder.', 'Open-neckline portrait anchoring jewelry and delicate script.', 'Soft direct gaze in warm raking daylight.'),
        makeQuad('tat_pl_sternum', 'Minimalist Upper-Sternum Line (2×2)', 'Centered upright angle framing symmetrical fine-line sternum accent.', 'Macro focus on clean vertical balance above modest neckline.', 'Side-lit three-quarter crop emphasizing graceful posture.', 'Calm poised portrait with understated hair framing.'),
        makeQuad('tat_pl_ribcage', 'Side-Ribcage Architectural Flow (2×2)', 'Raised-arm pose stretching side torso smoothly to reveal crisp linework.', 'Raking sidelight macro highlighting curved ribcage contours.', 'Seated 3/4 twist keeping garment edge neat around fresh ink.', 'Poised closing frame looking softly over shoulder.'),
        makeQuad('tat_pl_spine', 'Full Spine Vertebrae Study (2×2)', 'Clean backless view aligning delicate art down center spine.', 'High-clip hair lift uncovering upper-neck to shoulder-blade flow.', 'Tight macro on symmetrical midpoint linework and stippling.', 'Over-shoulder serene glance under soft architectural light.'),
        makeQuad('tat_pl_scapula', 'Shoulder-Blade & Back-Corner (2×2)', 'Swept-forward hair revealing clean bare scapula motif.', 'Low raking studio light catching subtle back-muscle curvature.', 'Close detail crop on crisp botanical shading near shoulder.', 'Turned-back poised portrait with calm natural smile.'),
        makeQuad('tat_pl_nape_ear', 'Nape & Behind-the-Ear Micro (2×2)', 'High updo exposing crisp miniature ink behind ear and along nape.', 'Extreme macro on delicate petal or glyph near jawline.', 'Pure 90° side-profile study under soft bright fill.', 'Unpinned soft glance over bare shoulder.'),
        makeQuad('tat_pl_wrist', 'Inner Wrist Micro-Script (2×2)', 'Palm-up wrist resting casually on wooden table in soft morning light.', 'Macro focus on ultra-fine lettering and delicate bracelet stack.', 'Holding ceramic espresso cup showcasing everyday wrist placement.', 'Relaxed waist-up portrait tying look together.'),
        makeQuad('tat_pl_forearm', 'Outer & Inner Forearm Wrap (2×2)', 'Bent-elbow framing revealing full balanced forearm artwork.', 'Macro detail across curved forearm stippling and shading.', 'Seated studio stool pose resting arm naturally across knee.', 'Confident direct gaze with crisp sleeves rolled neatly.'),
        makeQuad('tat_pl_hip_waist', 'Hipbone & Waistline Placement (2×2)', 'Side-profile stance framing delicate waist/hip linework cleanly.', 'Close raking-light macro along smooth natural curve.', 'Casual leaned doorway angle highlighting effortless proportion.', 'Warm closing portrait in neutral studio tones.'),
        makeQuad('tat_pl_thigh', 'Upper-Thigh Editorial Composition (2×2)', 'Seated on studio plinth revealing sleek thigh art beside draped fabric.', 'Tight 100mm macro on intricate shading and skin texture.', 'Three-quarter editorial turn showing full balanced scale.', 'Calm poised closing portrait in diffused daylight.'),
        makeQuad('tat_pl_ankle_calf', 'Ankle & Achilles Delicate Band (2×2)', 'Low framing showing fine linework wrapping gracefully around ankle.', 'Close detail pairing minimalist sandals and delicate ink band.', 'Seated steps/bench candid crossing ankles naturally.', 'Warm sunlit full-length framing completing story.'),
        makeQuad('tat_pl_hand_finger', 'Micro Finger & Hand Accents (2×2)', 'Hands posed lightly near collarbone showing crisp micro-symbols.', 'Extreme macro on ring-finger linework and natural cuticles.', 'Adjusting sunglasses or tucking hair highlighting hand art.', 'Editorial beauty portrait tying fingers and gaze together.')
      ],
      "🌙 Mood, Studio & Aftercare (2×2)": [
        makeQuad('tat_md_neon_night', 'Neon After-Hours Ink Shop (2×2)', 'Moody evening studio bathed in soft magenta and teal window glow.', 'Gloved needle pass illuminated by crisp overhead articulated lamp.', 'Wet reflection gleam off fresh balm under warm neon bokeh.', 'Close atmospheric portrait beside glowing shop glass.'),
        makeQuad('tat_md_rainy_loft', 'Rainy Loft Window Ink Session (2×2)', 'Rain-streaked tall loft windows casting cool overcast silver light.', 'Calm seated sketch review with steaming mug beside tray.', 'Soft diffused shading detail retaining natural skin tones.', 'Quiet closing portrait overlooking blurred wet streets.'),
        makeQuad('tat_md_sunlit_gallery', 'Minimalist Daylight Ink Gallery (2×2)', 'White limewash walls, clean travertine plinths, and soft morning fill.', 'Curated botanical flash framed quietly beside sunlit chair.', 'Ultra-clean macro showing fine-line precision without glare.', 'Serene airy closing portrait matching quiet-luxury tone.'),
        makeQuad('tat_md_bw_film', 'Monochrome 35mm Ink Contact (2×2)', 'Classic Ilford HP5 high-contrast black-and-white studio establishing.', 'Expressive grain study across gloved hands and steel needle grip.', 'Dramatic shadow play framing crisp dark ink on luminous skin.', 'Timeless silver-gelatin portrait locking poised gaze.'),
        makeQuad('tat_md_healing_balm', 'Day-3 Healing Balm Care (2×2)', 'Gentle clean fingertips dabbing thin sheen of soothing aftercare balm.', 'Macro focus on hydrated settling lines and healthy skin texture.', 'Calm morning bathroom/vanity light checking healing evenness.', 'Relaxed fresh-faced portrait glowing with natural calm.'),
        makeQuad('tat_md_saniderm_peel', 'Protective Film Reveal Moment (2×2)', 'Carefully lifting edge of clear protective film beneath warm water.', 'Fresh clean revealed ink glistening softly with faint soap foam.', 'Blotting gently dry with crisp sterile white towel.', 'Delighted natural half-smile admiring healed clean lines.'),
        makeQuad('tat_md_flash_wall', 'Flash-Wall Browse & Consult (2×2)', 'Standing thoughtfully before framed vintage fine-line flash wall.', 'Pointing out favorite botanical motif on crisp studio table sheet.', 'Holding purple tracing paper gently near shoulder checking scale.', 'Excited candid laugh ready to begin session.'),
        makeQuad('tat_md_fresh_macro', 'Fresh Redness Dermal Study (2×2)', 'Immediate post-wipe macro showing subtle honest dermal redness.', 'Crisp ink saturation glistening softly with natural balm barrier.', 'Side-lit relief check demonstrating gentle trauma-free craft.', 'Calm editorial close-up completing session proof.'),
        makeQuad('tat_md_mirror_check', 'Full-Length Mirror Symmetry Check (2×2)', 'Standing calmly inspecting stencil alignment in studio mirror.', 'Over-shoulder turn confirming vertical balance from both angles.', 'Post-ink check lifting hair clear of nape and collarbone.', 'Confident final grin framing finished masterpiece.'),
        makeQuad('tat_md_duo_artist_craft', 'Artist Focus & Tool Ritual (2×2)', 'Carefully arranging fresh ink caps, green soap, and sterile wrap.', 'Focused gloved hand executing smooth unhurried linework.', 'Gentle wipe clearing foam to reveal crisp clean stroke.', 'Proud step-back admiring completed piece with client.')
      ],
      "🎞️ 1×3 Expanded Triptychs": [
        makeTrip('tat_t_stencil_line_balm', 'Stencil → Needle → Balm (1×3)', 'Purple thermal stencil pressed cleanly along natural contour.', 'Steady gloved single-needle linework under focused lamp.', 'Freshly wiped crisp ink glistening softly with soothing balm.'),
        makeTrip('tat_t_bare_ink_reveal', 'Bare → Active Ink → Reveal (1×3)', 'Clean bare skin canvas bathed in soft studio light.', 'Mid-session fine-line pass with taut steady skin stretch.', 'Poised finished portrait proudly revealing balanced ink.'),
        makeTrip('tat_t_consult_shade_smile', 'Consult → Shade → Smile (1×3)', 'Reviewing delicate sketch placement beside studio window.', 'Soft whip-shading stipple pass under warm task light.', 'Warm genuine closing smile checking finished linework.'),
        makeTrip('tat_t_macro_profile_full', 'Macro → Profile → Full (1×3)', 'Extreme 100mm macro on stippling and authentic pores.', 'Clean 90° side-profile silhouette showcasing placement.', 'Three-quarter full styling shot anchoring ink and outfit.'),
        makeTrip('tat_t_wrist_forearm_full', 'Wrist → Forearm → Full (1×3)', 'Intimate macro on delicate inner-wrist micro-script.', 'Medium shot framing full cohesive forearm art.', 'Confident waist-up editorial closing portrait.'),
        makeTrip('tat_t_spine_shoulder_gaze', 'Spine → Shoulder → Gaze (1×3)', 'Full open-back vertical spine ink in soft shadow.', 'Close turn over bare shoulder revealing crisp detail.', 'Serene direct closing glance with swept hair.'),
        makeTrip('tat_t_nape_lift_line', 'Hair Lift → Nape → Wink (1×3)', 'Both hands gathering hair high off bare neck.', 'Close macro revealing fine-line nape art clearly.', 'Playful over-shoulder wink letting wispy strands fall.'),
        makeTrip('tat_t_rib_stretch_glow', 'Rib Prep → Stretch → Glow (1×3)', 'Raised arm framing sleek natural ribcage curve.', 'Raking sidelight showcasing crisp stippled ink lines.', 'Warm golden half-smile leaning softly forward.'),
        makeTrip('tat_t_night_lamp_line', 'Lamp Glow → Ink → Mirror (1×3)', 'Quiet late-evening studio beneath one amber spot.', 'Close focused pass executing delicate fine-line arc.', 'Checking symmetry quietly together in soft mirror light.'),
        makeTrip('tat_t_day1_balm_healed', 'Fresh → Balm → Healed (1×3)', 'Immediate post-wipe ink with faint honest redness.', 'Thin hydrating sheen of balm settling evenly on skin.', 'Matte settled healed fine-line ink weeks later.'),
        makeTrip('tat_t_couple_match_hold', 'Match → Hold → Show (1×3)', 'Couple getting symmetrical minimalist wrist stencils.', 'Intertwined hands steadying calmly during fine-line work.', 'Both smiling softly displaying matching finished pieces.'),
        makeTrip('tat_t_artist_wipe_admire', 'Focus → Wipe → Admire (1×3)', 'Artist leaning intently executing fine linework.', 'Gentle gauze wipe revealing crisp dark ink line.', 'Proud calm closing shot admiring finished craft.')
      ],
      "🎞️ 2×3 Expanded Contact Rolls": [
        makeSix('tat_6_sleeve_journey', '6-Panel Full Sleeve Session (2×3)', ['Flash wall selection & arm prep.', 'Clean stencil wrap across forearm.', 'Focused linework pass at wrist.', 'Soft stipple shading near elbow.', 'Gentle green-soap foam wipe.', 'Finished sleeve portrait in window light.']),
        makeSix('tat_6_botanical_study', '6-Panel Botanical Fine-Line Roll (2×3)', ['Pressed flower & sketch sheet.', 'Stem stencil aligning collarbone.', 'Single-needle leaf detail pass.', 'Macro stippled petal texture.', 'Wiping excess ink softly clean.', 'Airy sunlit editorial closing portrait.']),
        makeSix('tat_6_micro_roll', '6-Panel Micro-Tattoo Proof Sheet (2×3)', ['Wrist micro-script detail.', 'Behind-ear miniature motif.', 'Ankle band fine line.', 'Ring-finger subtle dotwork.', 'Collarbone tiny star glyph.', 'Cohesive styled closing portrait.']),
        makeSix('tat_6_spine_sheet', '6-Panel Backless Spine Study (2×3)', ['Sweeping hair forward off back.', 'Vertical alignment marker check.', 'Upper-spine delicate linework.', 'Mid-back ornamental shading.', 'Balm sheen in raking light.', 'Over-shoulder serene final gaze.']),
        makeSix('tat_6_studio_craft', '6-Panel Studio Craft Contact (2×3)', ['Ink cap & sterile tray flatlay.', 'Gloving up & lamp adjustment.', 'Thermal stencil crisp transfer.', 'Precision needle skin stretch.', 'Soft towel blot finish.', 'Artist & client calm closing shot.']),
        makeSix('tat_6_after_hours', '6-Panel Neon After-Hours Ink (2×3)', ['Evening rain outside studio glass.', 'Warm neon glow across chair.', 'Focused pass under task spot.', 'Close macro glistening balm.', 'Shared quiet laugh pause.', 'Closing silhouette beside window.']),
        makeSix('tat_6_healing_arc', '6-Panel Healing Care Arc (2×3)', ['Fresh session finish & redness.', 'Clean protective film seal.', 'Warm shower gentle rinse.', 'Dabbing thin balm layer.', 'Soft natural settling day-5.', 'Healed matte fine-line reveal.']),
        makeSix('tat_6_placement_tour', '6-Panel Placement Framing Tour (2×3)', ['Wide studio establishing shot.', 'Left-side 3/4 placement view.', 'Right-side silhouette angle.', 'Extreme 100mm linework macro.', 'Overhead natural drape crop.', 'Editorial hero closing frame.']),
        makeSix('tat_6_couple_ink_day', '6-Panel Couple Ink Day (2×3)', ['Walking into sunlit ink loft.', 'Comparing sketches side-by-side.', 'Holding free hand during ink.', 'Matching wrist stencils revealed.', 'Admiring fresh balm sheen.', 'Close warm portrait together.']),
        makeSix('tat_6_mono_ink_study', '6-Panel Monochrome Ink Roll (2×3)', ['High-contrast B&W chair prep.', 'Hands tying hair up cleanly.', 'Crisp stencil close-up grain.', 'Intense focused linework frame.', 'Raking shadow over bare back.', 'Timeless Leica portrait finish.'])
      ]
    },
    makeup_spa: {
      "🧖‍♀️ Skincare, Facial & Spa Rituals (2×2)": [
        makeQuad('ms_sp_guasha_sculpt', '💎 Jade Gua Sha Jawline Sculpt (2×2)', 'Applying luminous botanical oil generously across clean cheeks and neck.', 'Gliding chilled jade gua sha upward cleanly along jawline contour.', 'Gentle temple sweep releasing tension with eyes softly closed.', 'Dewy sculpted post-massage glow in soft morning daylight.'),
        makeQuad('ms_sp_ice_roller', '🧊 Morning Ice-Roller Depuff (2×2)', 'Bare fresh morning skin framed by plush white terry headband.', 'Rolling frosted cryo-globe gently beneath outer eyes and cheek.', 'Subtle fresh flush blooming naturally across cheekbones.', 'Radiant awake closing portrait holding ceramic espresso cup.'),
        makeQuad('ms_sp_sheet_mask', '✨ Hydrating Silk Sheet-Mask Pause (2×2)', 'Smoothing translucent serum-soaked mask neatly over cheekbones.', 'Relaxed reclined pause on stacked crisp linen spa pillows.', 'Peeling mask softly back revealing glass-like hydrated bounce.', 'Pressing remaining essence gently into bare skin with fingertips.'),
        makeQuad('ms_sp_clay_detox', '🌿 Botanical Clay Detox Mask (2×2)', 'Brushing velvety sage clay mask evenly along cheeks and forehead.', 'Quiet candlelit wait beside eucalyptus steam and warm towel.', 'Rinsing gently clear with warm damp cotton spa cloth.', 'Balanced pore-clean luminous skin reveal smiling softly.'),
        makeQuad('ms_sp_jade_roller', '💚 Chilled Jade Roller Ritual (2×2)', 'Mist of cool rosewater sparkling gently across forehead.', 'Rolling smooth jade upward along cheekbones in calm rhythm.', 'Smaller tip gliding softly around delicate brow and eye zone.', 'Serene glowing complexion framed in soft linen robe.'),
        makeQuad('ms_sp_rosewater_mist', '🌹 Backlit Rosewater Mist Veil (2×2)', 'Holding frosted glass atomizer misting luminous veil in sunlight.', 'Fine translucent dew droplets resting authentically on cheek pores.', 'Soft fingers gently patting hydration into collarbones.', 'Poised calm close-up catching natural wet specular sheen.'),
        makeQuad('ms_sp_facial_cupping', '🫧 Delicate Facial Cupping Lift (2×2)', 'Applying silky slip oil across jawline and neck safely.', 'Gentle silicone cupping glide along outer cheekbone contour.', 'Relaxed eyes-closed serenity beneath warm amber spa lamp.', 'Fresh healthy micro-circulation glow in clean daylight.'),
        makeQuad('ms_sp_oil_cleanse', '🫧 Silky Oil-Cleansing Melt (2×2)', 'Warming golden cleansing oil gently between bare fingertips.', 'Massaging silky oil across cheeks melting away soft glam.', 'Warm steamed muslin cloth lifting cleanly off skin.', 'Spotless hydrated bare face radiating calm freshness.'),
        makeQuad('ms_sp_led_mask', '🔴 Spa LED Glow Cabin Session (2×2)', 'Reclined serene spa setup beneath soft warm diffused light.', 'Removing LED visor calmly revealing rested luminous cheeks.', 'Applying cooling hyaluronic serum drop straight onto skin.', 'Glowing glass-skin finish resting on soft white linen.'),
        makeQuad('ms_sp_hydro_jelly', '💧 Cooling Hydro-Jelly Peel (2×2)', 'Smoothing glossy botanical jelly layer softly around contours.', 'Tranquil spa rest bathed in subtle humid candlelit haze.', 'Clean satisfying edge peel revealing plump dewy bounce.', 'Fresh bare complexion shining under natural skylight.'),
        makeQuad('ms_sp_eye_patch', '👁️ Gold Under-Eye Patch Prep (2×2)', 'Placing delicate translucent gel patches smoothly beneath eyes.', 'Sipping warm herbal tea calmly in silk morning robe.', 'Peeling patches away unveiling smooth rested under-eyes.', 'Bright awakened gaze smiling warmly toward mirror.'),
        makeQuad('ms_sp_steam_towel', '♨️ Steaming Herbal Towel Press (2×2)', 'Placing folded aromatic hot towel gently across face and neck.', 'Soft wispy steam plumes curling peacefully beside spa bed.', 'Unwrapping towel slowly revealing warm flushed glow.', 'Deep serene exhale with relaxed bare shoulders.'),
        makeQuad('ms_sp_neck_massage', '💆‍♀️ Neck & Collarbone Oil Ritual (2×2)', 'Warming aromatic oil along palms before soothing shoulder press.', 'Gentle sweeping strokes gliding neatly down bare collarbone.', 'Soft head-tilt releasing neck tension eyes gently shut.', 'Calm dewy skin catching soft amber vanity bounce.'),
        makeQuad('ms_sp_scalp_oil', '🌿 Warm Scalp Oil & Comb Ritual (2×2)', 'Parting hair neatly using wide-tooth neem wood comb.', 'Drizzling warm botanical oil lightly along crown parting.', 'Slow relaxing fingertip scalp massage with serene focus.', 'Wrapping soft warm towel neatly around oiled strands.'),
        makeQuad('ms_sp_hammam_cabin', '🕯️ Warm Cedar Hammam Steam (2×2)', 'Soft eucalyptus steam enveloping minimalist stone bench.', 'Glistening condensation droplets resting naturally on bare skin.', 'Cooling rosewater splash pause in quiet dim warmth.', 'Luminous calm post-steam portrait wrapped in linen.'),
        makeQuad('ms_sp_glass_finish', '✨ Post-Facial Glass-Skin Glow (2×2)', 'Bare hydrated cheeks showing real micro-pores and sheen.', 'Patting rich peptide moisturizer upward gently along jaw.', 'Three-quarter profile catching crisp window reflection.', 'Effortless bare-faced hero portrait exuding quiet ease.')
      ],
      "💄 Glam Styles & Editorial Looks (2×2)": [
        makeQuad('ms_gl_clean_girl', '✨ Clean-Girl Dewy Minimalism (2×2)', 'Brushing feathery soap brows upward cleanly in sunlit mirror.', 'Dabbing sheer cream blush lightly across nose bridge.', 'Sweeping clear peptide balm cleanly across hydrated lips.', 'Effortless sunlit minimal glam radiating fresh youth.'),
        makeQuad('ms_gl_kbeauty_glass', '🇰🇷 Korean Glass-Skin Luminosity (2×2)', 'Pressing sheer dewy cushion softly across apples of cheeks.', 'Adding delicate champagne micro-shimmer inside inner corners.', 'Applying translucent gradient berry lip tint softly.', 'Luminous porcelain-dewy portrait under soft airy fill.'),
        makeQuad('ms_gl_90s_matte', '🖤 90s Supermodel Velvet Matte (2×2)', 'Sculpting soft cool taupe contour cleanly along cheekbone.', 'Blending velvety espresso matte shadow along outer crease.', 'Lining plush muted cocoa-nude lip with clean satin finish.', 'Timeless poised 90s editorial gaze under beauty dish.'),
        makeQuad('ms_gl_espresso_wing', '🖋️ Espresso Siren Kitten Wing (2×2)', 'Tightlining upper lash line crisply with dark espresso pencil.', 'Drawing sleek micro-wing subtly elongating outer corner.', 'Pressing warm nude satin balm cleanly over lips.', 'Alluring sultry sideways glance catching soft glint.'),
        makeQuad('ms_gl_crimson_lip', '💋 Classic Velvet Crimson Lip (2×2)', 'Bare glowing skin with curled clean lashes and groomed brows.', 'Tracing crisp cupid’s bow sharply with deep red pencil.', 'Filling velvety crimson lipstick cleanly with fine brush.', 'Magnetic confident editorial portrait in warm light.'),
        makeQuad('ms_gl_soft_bridal', '💍 Soft Luminous Bridal Glow (2×2)', 'Delicate champagne highlight gliding softly over cheekbone.', 'Soft romantic rosewood tint blended across lids and cheeks.', 'Adding fine individual wispy lashes for timeless gaze.', 'Radiant serene bridal portrait catching soft window light.'),
        makeQuad('ms_gl_diya_gold', '🪔 Festive Gold & Kohl Editorial (2×2)', 'Pressing burnished champagne-gold foil softly over lid.', 'Smudging rich velvety kohl along lower waterline.', 'Warm terracotta-berry satin lip completing festive balance.', 'Warm candlelit portrait glowing with golden brilliance.'),
        makeQuad('ms_gl_bronze_sunkiss', '☀️ Sun-Kissed Bronze Glow (2×2)', 'Sweeping warm satin bronzer lightly across temples and cheeks.', 'Enhancing natural faux-freckle warmth over nose bridge.', 'Golden-sheen clear gloss catching bright afternoon sun.', 'Radiant effortless coastal editorial portrait.'),
        makeQuad('ms_gl_silver_mono', '🩶 Monochrome Silver Studio Glam (2×2)', 'Dabbing cool metallic pearl veil delicately onto bare lids.', 'Clean sharp brow lamination framing direct cool eyes.', 'Muted sheer plum-grey balm finishing restrained palette.', 'Crisp black-and-white style editorial beauty close-up.'),
        makeQuad('ms_gl_smoky_kohl', '🔥 Smoky Kohl After-Dark Drama (2×2)', 'Buffing rich charcoal-brown kohl smoothly along outer lid.', 'Pressing soft satin shimmer cleanly into lid center.', 'Keeping lips understated blurred nude for balanced tension.', 'Smoldering direct lens contact under low moody lamp.'),
        makeQuad('ms_gl_berry_stain', '🍇 Blurred Glossy Berry Stain (2×2)', 'Pressing deep plum stain lightly onto center of lips.', 'Blotting gently outward with fingertip for lived-in softness.', 'Sealing softly with plush clear glass lip oil.', 'Flirty close-up catching crisp specular lip glint.'),
        makeQuad('ms_gl_bare_brow', '🤍 Editorial Bare-Brow Beauty (2×2)', 'Unconcealed natural skin retaining honest pores and texture.', 'Subtle eyelash curl opening eyes without heavy mascara.', 'Clear conditioning brow gel brushing hairs naturally upward.', 'Raw high-fashion beauty portrait in pure north light.'),
        makeQuad('ms_gl_lash_macro', '👁️ Macro Lash & Iris Detail (2×2)', 'Curved steel lash curler gently lifting outer lashes.', 'Separating fine mascara wisps neatly with clean fan brush.', 'Extreme 100mm macro capturing sharp crisp iris catchlight.', 'Soft luminous eye-focused portrait framed by loose strands.'),
        makeQuad('ms_gl_backstage_touch', '🎬 Backstage Runway Touch-Up (2×2)', 'Warm Hollywood bulb vanity glow framing quick powder blot.', 'Artist hand dusting sheer translucent highlight across cheek.', 'Last-second gloss tap holding calm focused gaze.', 'Stepping smoothly toward bright spotlight entrance.')
      ],
      "💨 Hair Prep, Rollers & Finishing (2×2)": [
        makeQuad('ms_hp_velcro_rollers', '🌀 Velcro Crown Rollers Set (2×2)', 'Wrapping glossy freshly dried crown section around large roller.', 'Full balanced crown roller set catching glowing vanity bulbs.', 'Gently unrolling coils letting lush bouncy curls tumble.', 'Finger-raking airy effortless 90s blowout bounce.'),
        makeQuad('ms_hp_claw_clip', '🎀 Claw-Clip Updo Prep & Release (2×2)', 'Sweeping damp hair smoothly upward into tortoiseshell clip.', 'Soft face-framing tendrils curling gently beside cheekbones.', 'Mid-motion clip unfastening letting hair cascade down.', 'Polished luminous glam portrait framed by fresh waves.'),
        makeQuad('ms_hp_pin_curls', '✨ Sculpted Pin-Curl Wave Set (2×2)', 'Coiling sleek warm wave sections neatly into aluminum clips.', 'Applying full luminous glam calmly while hair cools.', 'Dropping final clips cleanly exposing glossy waves.', 'Wide-tooth comb glide revealing soft Hollywood bounce.'),
        makeQuad('ms_hp_diffuser_prep', '💨 Curl Diffuser Vanity Prep (2×2)', 'Spritzing fine hydrating curl mist across damp spirals.', 'Cupping gentle diffuser bowl upward beside cheek.', 'Scrunching finished soft defined curls with oil drop.', 'Radiant fresh portrait bursting with lively volume.'),
        makeQuad('ms_hp_hot_brush', '✨ Silk Hot-Brush Gloss Pass (2×2)', 'Brushing sleek round hot brush slowly through dry ends.', 'Gentle inward C-bevel curling cleanly beneath chin.', 'Spritzing weightless shine mist catching warm glow.', 'Mirror-gloss smooth finish framed beside vanity lights.'),
        makeQuad('ms_hp_silk_bonnet', '🤍 Silk Bonnet Morning Unwrap (2×2)', 'Slipping plush champagne silk bonnet calmly off crown.', 'Fresh protected bouncy waves falling effortlessly around face.', 'Gentle finger shake loosening natural root volume.', 'Bright sunlit morning smile ready for skincare.'),
        makeQuad('ms_hp_earring_gloss', '💎 Final Earring & Gloss Touch (2×2)', 'Fastening minimalist gold hoop earring carefully near ear.', 'Quick final swipe of clear peptide lip gloss.', 'Smoothing tiny flyaway strand calmly across temple.', 'Finished poised evening reveal ready to step out.'),
        makeQuad('ms_hp_robe_to_dress', '👗 Silk Robe to Evening Dress (2×2)', 'Tying champagne silk robe calmly post-skincare ritual.', 'Adjusting completed sculpted waves over bare collarbone.', 'Fastening delicate necklace clasp neatly in vanity glow.', 'Radiant fully dressed portrait completing prep arc.')
      ],
      "🎞️ 1×3 Expanded Triptychs": [
        makeTrip('ms_t_bare_serum_glass', 'Bare → Serum → Glass (1×3)', 'Freshly cleansed bare skin in clean morning light.', 'Golden glass dropper applying luminous serum beads.', 'Radiant hydrated glass-skin finish with real pores.'),
        makeTrip('ms_t_roller_unpin_bounce', 'Rollers → Unpin → Bounce (1×3)', 'Full set of glossy Velcro crown rollers cooling.', 'Gently lifting rollers free releasing springy curl.', 'Bouncy airy 90s blowout framed around cheekbones.'),
        makeTrip('ms_t_liner_gloss_wink', 'Liner → Gloss → Wink (1×3)', 'Precision espresso kitten wing applied cleanly.', 'Plush clear lip gloss swipe catching bulb glint.', 'Playful confident wink ready for evening out.'),
        makeTrip('ms_t_steam_mask_glow', 'Steam → Mask → Glow (1×3)', 'Warm aromatic herbal steam misting softly.', 'Even sage detox clay mask resting calmly.', 'Dewy clean radiant complexion post-rinse.'),
        makeTrip('ms_t_clean_smoky_night', 'Clean → Smoky → Night (1×3)', 'Minimal hydrated bare base before eye glam.', 'Softly smoked espresso shadow sculpted along crease.', 'Sultry after-dark closing portrait under warm lamp.'),
        makeTrip('ms_t_bridal_veil_smile', 'Prep → Veil → Smile (1×3)', 'Luminous bridal skin and soft rosewood lip set.', 'Adjusting sheer delicate veil gently over updo.', 'Timeless radiant bridal smile catching daylight.'),
        makeTrip('ms_t_ice_dew_sun', 'Ice → Dew → Sun (1×3)', 'Cooling ice-globe gliding neatly under eyes.', 'Patting dewy peptide mist into bare cheeks.', 'Fresh sunlit portrait overflowing with radiance.'),
        makeTrip('ms_t_brush_blend_reveal', 'Brush → Blend → Reveal (1×3)', 'Fine bristle brush dabbing soft cream blush.', 'Seamless luminous cheek blending in mirror light.', 'Effortless finished editorial portrait.'),
        makeTrip('ms_t_lip_scrub_balm', 'Prep → Stain → Balm (1×3)', 'Soft bare hydrated lips cleanly prepped.', 'Dabbing blurred rose-berry tint across center.', 'High-gloss clear balm sealing plush shine.'),
        makeTrip('ms_t_bath_towel_robe', 'Steam → Towel → Robe (1×3)', 'Soft hazy post-shower steam filling vanity.', 'Plush white towel turban wrapped securely.', 'Relaxed champagne silk robe morning smile.'),
        makeTrip('ms_t_mua_mirror_ready', 'MUA → Check → Ready (1×3)', 'Artist brushing final highlight softly on cheek.', 'Inspecting completed balance calmly in vanity.', 'Confident finished glam portrait ready to shoot.'),
        makeTrip('ms_t_mono_bare_gaze', 'Bare → Wing → Gaze (1×3)', 'Monochrome bare prep framed cleanly.', 'Crisp fine black liner flicked sharply.', 'Magnetic silver-gelatin beauty portrait.')
      ],
      "🎞️ 2×3 Expanded Contact Rolls": [
        makeSix('ms_6_full_facial', '6-Panel Full Facial Reset (2×3)', ['Hair pinned back cleanly.', 'Warm cleansing oil melt.', 'Steaming herbal towel press.', 'Jade gua sha jawline lift.', 'Hydrating serum dropper bead.', 'Luminous glass-skin closing glow.']),
        makeSix('ms_6_bridal_morning', '6-Panel Bridal Morning Sheet (2×3)', ['Silk robe coffee pause.', 'Under-eye gel patches.', 'Dewy rosewood blush blend.', 'Velcro rollers unpinning.', 'Fastening pearl earrings.', 'Radiant bridal veil portrait.']),
        makeSix('ms_6_backstage_glam', '6-Panel Backstage Glam Roll (2×3)', ['Vanity bulb station chaos.', 'Quick skin mist hydration.', 'Powder brush cheek tap.', 'Fine lash curling macro.', 'Final gloss blot touch.', 'Confident stepping-out look.']),
        makeSix('ms_6_night_out_prep', '6-Panel Night-Out Prep (2×3)', ['Bare glow morning robe.', 'Smoky espresso lid blend.', 'Sharp kitten-wing liner.', 'Velvet berry lip stain.', 'Hair clip tumbling loose.', 'After-dark finished wink.']),
        makeSix('ms_6_glass_skin', '6-Panel Glass-Skin Routine (2×3)', ['Foam gentle morning wash.', 'Chilled ice-roller depuff.', 'Rosewater mist backlit veil.', 'Niacinamide serum pat.', 'Peptide lip balm gloss.', 'Unfiltered dewy hero frame.']),
        makeSix('ms_6_spa_cabin', '6-Panel Steam Cabin Sanctuary (2×3)', ['Candlelit wooden spa entry.', 'Eucalyptus steam haze.', 'Clay botanical mask brush.', 'Quiet closed-eye stillness.', 'Warm damp cloth wipe.', 'Glowing linen robe smile.']),
        makeSix('ms_6_roller_blowout', '6-Panel Roller Blowout Arc (2×3)', ['Damp brushed prep sections.', 'Setting large crown rollers.', 'Makeup done while cooling.', 'First roller unpinned softly.', 'Finger-rake airy bounce.', 'Bouncy glam mirror reveal.']),
        makeSix('ms_6_bold_lip', '6-Panel Bold Lip Study (2×3)', ['Clean bare lip prep.', 'Sharp red pencil trace.', 'Fine brush crimson fill.', 'Soft tissue blot check.', 'Subtle gloss center tap.', 'Direct sultry portrait.']),
        makeSix('ms_6_no_makeup', '6-Panel Minimalist No-Makeup (2×3)', ['Raw sunlit skin close-up.', 'Clear upward soap brows.', 'Subtle lash curl lift.', 'Tiny cream cheek dab.', 'Translucent balm tap.', 'Fresh effortless hero shot.']),
        makeSix('ms_6_after_dark_touch', '6-Panel After-Dark Touchup (2×3)', ['Dim warm vanity mirror.', 'Oil-blotting paper tap.', 'Refreshed espresso tightline.', 'Reapplying satin lip tint.', 'Tucking stray waves aside.', 'Glowing midnight smile.'])
      ]
    },
    romance: {
      "🏍️ Roadtrips, Bikes & Travel (2×2)": [
        makeQuad('rom_rt_highway_pillion', '🏍️ Highway Sunset Pillion (2×2)', 'Parked motorcycle along golden highway shoulder bathed in warm rays.', 'Seated closely behind him resting cheek softly against his jacket.', 'Hair whipping lightly in gentle evening breeze along open road.', 'Warm shared laugh leaning helmets together against amber horizon.'),
        makeQuad('rom_rt_coastal_cliff', '🌊 Coastal Cliff Turnout (2×2)', 'Leaning together against stone cliff railing overlooking shimmering sea.', 'His arm wrapped comfortably across her waist catching ocean breeze.', 'Sweeping windblown strands aside with soft affectionate glance.', 'Timeless sunset silhouette facing glowing coastal horizon.'),
        makeQuad('rom_rt_ghat_mist', '🌫️ Misty Ghat Switchback (2×2)', 'Mountain fog drifting softly across winding green hairpin road.', 'Sharing warm roadside tea cups tucked close beside parked bike.', 'His jacket draped casually over her shoulders against chill.', 'Tender forehead-to-temple pause amid serene valley clouds.'),
        makeQuad('rom_rt_helmet_shake', '💨 Helmet-Off Hair Shake (2×2)', 'Slipping riding helmet calmly off exposing tousled windswept hair.', 'Playful candid laugh as he brushes loose strand from her cheek.', 'Relaxed side-by-side lean resting against leather bike tank.', 'Glowing golden-hour portrait bursting with spontaneous warmth.'),
        makeQuad('rom_rt_diner_stop', '☕ Roadside Diner Stop (2×2)', 'Sliding into cozy vinyl diner booth bathed in warm afternoon glare.', 'Reaching playfully across coffee mugs holding warm eye contact.', 'Sharing fries mid-laugh with effortless candid closeness.', 'Stepping outside arm-in-arm toward glowing open highway.'),
        makeQuad('rom_rt_vintage_coupe', '🚗 Vintage Coupe Hood Dusk (2×2)', 'Seated side-by-side on vintage car hood under pastel twilight.', 'Her head resting comfortably against his shoulder looking away.', 'Soft close laugh framed through warm rolled-down window.', 'Golden headlight glow illuminating quiet intimate two-shot.'),
        makeQuad('rom_rt_train_window', '🚂 Train Window Lean (2×2)', 'Seated close beside sun-dappled train window watching fields blur.', 'Sharing wired earphones quietly leaning temples softly together.', 'Fingers intertwined gently across folded linen travel coat.', 'Warm candid smile turning softly back toward lens.'),
        makeQuad('rom_rt_airport_reunion', '✈️ Airport Gate Reunion (2×2)', 'Spotting each other across airy glass terminal corridor.', 'Tight relieved embrace lifting her slightly in warm light.', 'Walking out hand-in-hand beside rolling carry-on luggage.', 'Close genuine grin framed in soft window haze.'),
        makeQuad('rom_rt_harbor_pier', '⚓ Harbor Pier Dusk Walk (2×2)', 'Unscripted stride down weathered wooden pier beside moored boats.', 'Pausing by railing wrapping hands around warm scarf.', 'Shimmering evening lights reflecting softly across calm harbor.', 'Gentle closing kiss on temple under indigo sky.'),
        makeQuad('rom_rt_mountain_tea', '🍵 Mountain Overlook Chai (2×2)', 'Perched quietly on rocky ridge overlooking misty layered hills.', 'Clinking steel chai cups playfully laughing together.', 'Resting chin comfortably on his shoulder watching golden glow.', 'Warm wide establishing frame capturing peaceful vastness.'),
        makeQuad('rom_rt_desert_straight', '🏜️ Desert Straightaway Sunset (2×2)', 'Open golden canyon road glowing ochre beneath low sun.', 'Walking hand-in-hand straight down dusty roadside shoulder.', 'Warm backlit rim encircling hair strands and fluttering linen.', 'Intimate close-up smiling through soft desert breeze.'),
        makeQuad('rom_rt_forest_tunnel', '🌲 Forest Canopy Sunbeams (2×2)', 'Towering emerald pines filtering golden morning sunbeams onto road.', 'Pausing mid-walk turning back holding his outstretched hand.', 'Quiet tender hug enveloped in dappled leaf shadow.', 'Serene authentic smile framed naturally amid forest mist.'),
        makeQuad('rom_rt_rain_shelter', '🌧️ Roadside Rain Shelter (2×2)', 'Ducking laughing together beneath narrow wooden café awning.', 'Shaking water droplets playfully off damp hair strands.', 'Standing shoulders pressed close watching silver rain sheet.', 'Soft lingering gaze illuminated by warm lantern glow.'),
        makeQuad('rom_rt_ferry_breeze', '⛴️ Ferry Railing Sea Breeze (2×2)', 'Side-by-side along open ferry deck watching shimmering wake.', 'His arm wrapping securely as wind sweeps her loose hair.', 'Candid sideways smile catching crisp afternoon sun.', 'Close affectionate forehead touch over deep blue water.')
      ],
      "🏠 Home, Morning & Cozy Life (2×2)": [
        makeQuad('rom_hm_kitchen_sway', '☕ Morning Kitchen Slow Sway (2×2)', 'Sunbeams pouring across calm morning kitchen beside coffee pot.', 'Barefoot slow sway holding waist softly before breakfast.', 'Her cheek resting warmly against his cotton tee.', 'Bright effortless laugh sharing first espresso sip.'),
        makeQuad('rom_hm_earphones_couch', '🎧 Shared Earphones Sofa (2×2)', 'Curled up close across textured linen living-room sofa.', 'Sharing wired earphones trading quiet amused looks.', 'Head resting gently on his chest listening calmly.', 'Close tender shot capturing intertwined hands.'),
        makeQuad('rom_hm_sunday_linen', '🛏️ Sunday Morning Linen Bed (2×2)', 'Soft airy daylight filtering across rumpled cream cotton sheets.', 'Unscripted half-awake grin peeking softly past tousled hair.', 'Quiet affectionate hug buried warmly under light quilt.', 'Lazy late-morning coffee tray pause smiling close.'),
        makeQuad('rom_hm_balcony_tea', '🌅 Balcony Golden Chai (2×2)', 'Stepping onto breezy urban balcony glowing in dawn warmth.', 'Side-by-side leaning elbows casually along wrought-iron rail.', 'Gentle shoulder lean sipping warm ceramic mugs quietly.', 'Soft sunlit portrait turning warmly toward each other.'),
        makeQuad('rom_hm_rain_window', '🌧️ Rainy Window Cuddle (2×2)', 'Cool raindrops trailing cleanly down wide glass pane.', 'Wrapped together under knitted throw watching overcast sky.', 'His fingers brushing loose hair softly behind her ear.', 'Quiet peaceful smile framed by misty soft window light.'),
        makeQuad('rom_hm_vinyl_dance', '🎶 Vinyl Record Slow Dance (2×2)', 'Placing needle gently onto spinning vintage vinyl sleeve.', 'Playful spin mid-living-room bathed in warm amber lamp.', 'Close slow sway foreheads almost touching softly.', 'Joyful candid dip laughing effortlessly together.'),
        makeQuad('rom_hm_baking_flour', '🥐 Kitchen Flour Laugh (2×2)', 'Standing shoulder-to-shoulder rolling dough on wooden counter.', 'Tiny smudge of flour playfully tapping tip of her nose.', 'Spontaneous bright laugh leaning back against his arm.', 'Warm cozy shot pulling golden bake out together.'),
        makeQuad('rom_hm_bookshelf_reach', '📚 Quiet Bookshelf Reach (2×2)', 'Standing close browsing warm timber home library shelves.', 'Reaching gently upward as his hand rests lightly on waist.', 'Trading quiet knowing smiles over open hardbound spine.', 'Seated together on rug reading calmly in afternoon glow.'),
        makeQuad('rom_hm_doorway_kiss', '🚪 Morning Doorway Goodbye (2×2)', 'Pausing quietly inside sunlit wooden apartment entry.', 'Holding lapel playfully pulling him back a soft inch.', 'Tender lingering cheek kiss bathed in warm hallway sun.', 'Warm parting smile looking softly over shoulder.'),
        makeQuad('rom_hm_terrace_lights', '✨ Terrace String Lights (2×2)', 'Warm bistro bulb garlands glowing over cozy rooftop cushions.', 'Clinking glasses quietly relaxing on low woven rug.', 'Leaning side-by-side sharing whispered late-night jokes.', 'Tender closing portrait wrapped softly in golden bokeh.'),
        makeQuad('rom_hm_mirror_brush', '🪥 Morning Vanity Mirror Duo (2×2)', 'Standing side-by-side brushing teeth or hair casually.', 'Playful mirror glance teasing each other mid-routine.', 'His arms wrapping softly around her waist from behind.', 'Bright fresh natural grin glowing in morning light.'),
        makeQuad('rom_hm_fireplace_rug', '🔥 Fireside Rug Chill (2×2)', 'Amber firelight dancing softly across woven wool living rug.', 'Seated leaning warmly against sofa reading/chatting.', 'Shared blanket enveloping shoulders in hushed warmth.', 'Soft sleepy affectionate gaze catching golden glow.'),
        makeQuad('rom_hm_robe_hug', '🤍 Post-Shower Cozy Robe Hug (2×2)', 'Wrapped in crisp plush robes after long evening.', 'Towel-blotting damp curls while smiling playfully.', 'Warm close embrace catching faint clean skin glow.', 'Calm relaxed forehead touch in soft lamp shade.'),
        makeQuad('rom_hm_afternoon_nap', '💤 Lazy Afternoon Light Pause (2×2)', 'Filtered late-afternoon sunbeams cutting through sheer drapes.', 'Curled quietly together across soft armchair cushion.', 'Fingers resting softly laced against cotton sleeve.', 'Gentle waking smile catching dreamy golden haze.')
      ],
      "🌙 Dates, Festivals & Nightlife (2×2)": [
        makeQuad('rom_dt_rooftop_toast', '🌇 Rooftop Twilight Toast (2×2)', 'Dressed-up arrival along sleek skyline glass terrace.', 'Clinking glasses against deep indigo city bokeh.', 'His hand steadying her back as she glances warmly.', 'Intimate close-up smiling over twilight horizon.'),
        makeQuad('rom_dt_bistro_booth', '🕯️ Candlelit Bistro Booth (2×2)', 'Leaning elbows across tiny white-linen table glowing amber.', 'Lingering teasing eye contact past flickering candle flame.', 'Reaching warmly to hold fingers across tabletop.', 'Quiet whispered laugh stepping out beneath awning.'),
        makeQuad('rom_dt_jazz_bar', '🎷 Dim Jazz Bar Slow Sway (2×2)', 'Moody timber lounge illuminated by tiny brass table lamps.', 'Heads angled close talking warmly over soft music.', 'Slow sway beside velvet curtain in intimate shadow.', 'Soft parted-lip smirk reflecting amber room sheen.'),
        makeQuad('rom_dt_gelato_walk', '🍦 Old-Town Gelato Walk (2×2)', 'Strolling cobbled evening street past glowing bakery windows.', 'Playfully offering quick spoon taste mid-walk.', 'Spontaneous bright laugh bumping shoulders effortlessly.', 'Warm golden storefront bokeh framing happy pair.'),
        makeQuad('rom_dt_gallery_whisper', '🏛️ Art Gallery Whisper (2×2)', 'Walking calmly side-by-side through sunlit white museum hall.', 'Leaning close whispering playful comment near her ear.', 'Standing quietly framed against minimalist tall sculpture.', 'Poised understated editorial two-shot at courtyard arch.'),
        makeQuad('rom_dt_festive_diya', '🪔 Festive Diya Courtyard Glow (2×2)', 'Dressed in rich traditional silks beside glowing clay lamps.', 'Helping adjust delicate earring/dupatta gently together.', 'Warm flickering golden light dancing across joyful faces.', 'Timeless romantic portrait amid glowing festive sparkles.'),
        makeQuad('rom_dt_dress_up', '✨ Pre-Event Suit & Dress Zip (2×2)', 'Standing behind her carefully fastening evening dress zip.', 'Adjusting crisp blazer lapel smiling playfully together.', 'Checking full dressed silhouettes side-by-side in light.', 'Confident magnetic closing frame ready for night out.'),
        makeQuad('rom_dt_monsoon_umbrella', '☔ Monsoon Shared Umbrella (2×2)', 'Stepping briskly down rain-slicked avenue under clear umbrella.', 'Pulling her closer beneath shelter as breeze blows mist.', 'Shimmering amber and cyan street reflections surrounding pair.', 'Warm candid grin glancing directly at each other.'),
        makeQuad('rom_dt_neon_crosswalk', '🌃 Neon Crosswalk Pull (2×2)', 'Leading playfully by hand across glowing wet night crosswalk.', 'Turning back laughing mid-stride catching vibrant neon flare.', 'Standing paused softly under glowing street overhang.', 'Cinematic filmic close-up holding intense warmth.'),
        makeQuad('rom_dt_carnival_glow', '🎡 Carnival Ferris Twilight (2×2)', 'Warm colorful fairground bulbs sparkling in evening blur.', 'Sharing sweet treat walking closely through lively glow.', 'Playful candid laugh tilted against glowing ferris wheel.', 'Intimate tender close-up wrapped in twinkling bokeh.'),
        makeQuad('rom_dt_greenhouse_bar', '🌿 Rooftop Greenhouse Drinks (2×2)', 'Surrounded by hanging ferns inside warm glass cocktail bar.', 'Resting chin gently on hand watching him speak.', 'Clinking coupe glasses beneath softly glowing skylight.', 'Cozy romantic portrait among lush twilight foliage.'),
        makeQuad('rom_dt_midnight_fries', '🍟 Midnight Street Food Pause (2×2)', 'Late-night dressed-up casual lean against stone curb.', 'Laughing sharing warm street fries under sodium lamp.', 'His jacket draped casually around her bare shoulders.', 'Effortless authentic closing shot overflowing with joy.')
      ],
      "🎞️ 1×3 Expanded Triptychs": [
        makeTrip('rom_t_glance_walk_hold', 'Glance → Walk → Hold (1×3)', 'Catching each other’s eyes softly across warm room.', 'Walking easily side-by-side matching natural stride.', 'Intertwined fingers pausing warmly close together.'),
        makeTrip('rom_t_coffee_laugh_lean', 'Coffee → Laugh → Lean (1×3)', 'Holding warm morning mugs opposite at wooden table.', 'Genuine spontaneous laugh mid-conversation.', 'Heads resting comfortably together beside window.'),
        makeTrip('rom_t_rain_shelter_kiss', 'Rain → Shelter → Kiss (1×3)', 'Running hand-in-hand through sparkling evening drizzle.', 'Ducking breathless laughing beneath café awning.', 'Tender lingering forehead kiss watching rain fall.'),
        makeTrip('rom_t_helmet_hair_smile', 'Helmet → Hair → Smile (1×3)', 'Removing riding helmet after sunset highway run.', 'He brushes windblown hair gently off her cheek.', 'Warm golden closing smile beside parked motorcycle.'),
        makeTrip('rom_t_sunset_whisper_hold', 'Sunset → Whisper → Hold (1×3)', 'Standing quietly overlooking amber coastal horizon.', 'Leaning softly whispering close near her ear.', 'Wrapped warmly together silhouetted against dusk.'),
        makeTrip('rom_t_mirror_zip_toast', 'Prep → Zip → Toast (1×3)', 'Playful pre-date mirror check in silk robe.', 'Fastening evening dress zipper gently from behind.', 'Clinking glasses warmly beneath rooftop twilight.'),
        makeTrip('rom_t_doorway_close_gaze', 'Entry → Pull → Gaze (1×3)', 'Pausing calmly inside warm sunlit doorway.', 'Gently tugging him closer by jacket lapel.', 'Intimate quiet eye contact inches apart.'),
        makeTrip('rom_t_song_sway_dip', 'Vinyl → Sway → Dip (1×3)', 'Dropping needle gently onto vintage warm record.', 'Slow cozy living-room sway in amber lamp.', 'Playful candid dip bursting into bright laughter.'),
        makeTrip('rom_t_car_overlook_sky', 'Drive → Park → Sky (1×3)', 'Golden dashboard light framing relaxed drive.', 'Opening doors stepping beside scenic cliff ledge.', 'Resting warmly together watching pastel twilight.'),
        makeTrip('rom_t_balcony_turn_touch', 'Breeze → Turn → Touch (1×3)', 'Facing warm city breeze leaning on balcony rail.', 'Turning softly back with coy warm smile.', 'Foreheads touching quietly under dusk glow.'),
        makeTrip('rom_t_window_touch_laugh', 'Window → Touch → Laugh (1×3)', 'Sitting quietly beside misty rain-streaked pane.', 'Tracing fingers lightly near his wrist.', 'Warm bright laugh breaking quiet stillness.'),
        makeTrip('rom_t_night_neon_close', 'Walk → Neon → Close (1×3)', 'Stepping down glowing wet midnight street.', 'Pausing softly beneath vibrant amber signage.', 'Tender close two-shot illuminated in film grain.')
      ],
      "🎞️ 2×3 Expanded Contact Rolls": [
        makeSix('rom_6_highway_ride', '6-Panel Full Highway Ride (2×3)', ['Pre-ride gear check beside bike.', 'Pulling onto golden open highway.', 'Close pillion lean in amber light.', 'Roadside chai pause mid-laugh.', 'Helmet-off hair shake at dusk.', 'Warm closing silhouette beside bike.']),
        makeSix('rom_6_lazy_sunday', '6-Panel Lazy Sunday Home (2×3)', ['Soft dawn linen bed wake-up.', 'Pouring two steaming mugs.', 'Slow barefoot kitchen sway.', 'Shared earphones on couch.', 'Reading side-by-side in sun.', 'Cozy golden afternoon nap.']),
        makeSix('rom_6_evening_date', '6-Panel Evening Date Arc (2×3)', ['Zipping evening dress together.', 'Strolling down lit boulevard.', 'Candlelit bistro table toast.', 'Whispered joke mid-laugh.', 'City street neon pause.', 'Quiet doorway kiss home.']),
        makeSix('rom_6_monsoon_walk', '6-Panel Monsoon City Walk (2×3)', ['First silver drops on pavement.', 'Opening shared clear umbrella.', 'Stepping close over puddles.', 'Chai glass pause under awning.', 'Rain-slicked amber reflections.', 'Warm forehead touch smiling.']),
        makeSix('rom_6_rooftop_twilight', '6-Panel Rooftop Twilight (2×3)', ['Stepping onto skyline deck.', 'Golden light catching her hair.', 'Clinking coupe glasses.', 'Leaning arms along railing.', 'Deep blue-hour city bokeh.', 'Intimate tender closing gaze.']),
        makeSix('rom_6_festive_duo', '6-Panel Festive Glam Duo (2×3)', ['Warm silk & kurta prep.', 'Fixing earring softly together.', 'Lighting courtyard clay diyas.', 'Spinning laugh amid glow.', 'Side-by-side golden portrait.', 'Peaceful festive embrace.']),
        makeSix('rom_6_coastal_weekend', '6-Panel Coastal Weekend (2×3)', ['Barefoot sandy beach walk.', 'Playing near turquoise surf.', 'Sun-kissed linen terrace lunch.', 'Golden cliffside overlook.', 'Salt-mist breeze hair tuck.', 'Twilight closing two-shot.']),
        makeSix('rom_6_cafe_afternoon', '6-Panel Café Afternoon (2×3)', ['Corner window bistro seat.', 'Pouring warm latte art.', 'Trading quiet amused smirks.', 'Fingers laced across marble.', 'Walking outside holding bags.', 'Sweet parting street grin.']),
        makeSix('rom_6_vintage_film', '6-Panel Vintage Film Love (2×3)', ['Warm Portra grain establishing.', 'Candid blurry mid-stride turn.', 'Car hood sunset lounge.', 'Shy smile brushing stray hair.', 'Playful whispered closeness.', 'Timeless analog final frame.']),
        makeSix('rom_6_morning_sheets', '6-Panel Quiet Morning Sheets (2×3)', ['Soft sheer curtain glow.', 'Sleepy tangled morning stretch.', 'Gentle forehead kiss waking.', 'Espresso cups on nightstand.', 'Playful pillow laugh pause.', 'Serene sunlit morning hug.']),
        makeSix('rom_6_afterparty_elev', '6-Panel Afterparty Elevator (2×3)', ['Brass elevator doors closing.', 'Direct-flash candid smirk.', 'Leaning loosely against wall.', 'His tie loosened playfully.', 'Close mirror reflection flash.', 'Stepping out laughing together.']),
        makeSix('rom_6_candle_dinner', '6-Panel Candlelit Dinner (2×3)', ['Low amber restaurant entrance.', 'Pouring deep red wine glass.', 'Resting chin admiring softly.', 'Hand gently over wrist.', 'Soft candlelight cheek glow.', 'Warm happy closing stroll.'])
      ]
    },
    gym: {
      "🧘 Pilates, Yoga, Barre & Mobility (2×2)": [
        makeQuad('gym_pl_reformer_glide', '🧘 Reformer Carriage Glide (2×2)', 'Wide sunlit wooden loft showing reformer alignment and crisp straps.', 'Controlled slow lunge extending carriage gracefully.', 'Core-engaged teaser hold catching natural morning light.', 'Serene accomplished closing pause seated calmly on carriage.'),
        makeQuad('gym_pl_mat_core', 'Mat Pilates Core Precision (2×2)', 'Clean neutral mat laid across bright oak floor.', 'Focused hundred/roll-up highlighting taut athletic core.', 'Side-plank balance reaching arm cleanly overhead.', 'Relaxed post-flow breath smiling quietly in sunlight.'),
        makeQuad('gym_pl_vinyasa_flow', 'Sunlit Vinyasa Flow Sequence (2×2)', 'Grounded mountain pose opening softly in airy window glow.', 'Crisp warrior-II stance showing strong aligned posture.', 'Fluid side-angle stretch elongating torso cleanly.', 'Calm seated lotus breath closing peacefully.'),
        makeQuad('gym_pl_balance_focus', 'Balance & Inversion Study (2×2)', 'Quiet grounded prep setting forearms solidly on mat.', 'Steady controlled inversion showing calm composed focus.', 'Balanced tree/dancer pose framed beside tall window.', 'Warm relieved smile landing lightly back to floor.'),
        makeQuad('gym_pl_barre_poise', 'Barre Arabesque Poise (2×2)', 'Poised posture holding sleek wooden studio barre lightly.', 'Graceful extended arabesque highlighting clean leg line.', 'Elevated relevé calf focus framed in natural sidelight.', 'Effortless soft cool-down lean against mirrored wall.'),
        makeQuad('gym_pl_hip_opener', 'Deep Hip-Opener Mobility (2×2)', 'Focused pigeon stretch resting upright on clean mat.', 'Gentle lunge twist expanding chest toward sunlit wall.', 'Side-straddle lean showcasing smooth calm flexibility.', 'Rested seated exhale wiping faint dewy brow.'),
        makeQuad('gym_pl_band_burn', 'Banded Glute & Core Activation (2×2)', 'Looping resistance band neatly above knees pre-set.', 'Controlled lateral walk highlighting sharp athletic tension.', 'Bridge hold squeezing cleanly under directional window light.', 'Brief smirk shaking out tired legs smiling warmly.'),
        makeQuad('gym_pl_foam_roll', 'Foam-Roll Recovery Ritual (2×2)', 'Releasing tight back smoothly over dark textured foam roller.', 'Controlled glute/hamstring roll with calm steady breathing.', 'Quiet upper-back thoracic stretch eyes softly closed.', 'Hydrating post-session resting calmly on mat.'),
        makeQuad('gym_pl_balcony_yoga', 'Morning Balcony Yoga Flow (2×2)', 'City horizon glowing softly behind serene balcony mat.', 'Upward sun-salutation reach embracing crisp dawn breeze.', 'Balanced lunging twist bathed in golden morning light.', 'Peaceful seated meditation sipping warm lemon water.'),
        makeQuad('gym_pl_breathwork', 'Quiet Breathwork & Stillness (2×2)', 'Seated tall palms resting peacefully over knees.', 'Deep slow inhale lifting collarbone gently.', 'Soft downward gaze bathed in calm diffused fill.', 'Restored serene half-smile concluding practice.'),
        makeQuad('gym_pl_wall_sit', 'Wall-Sit Grit & Focus (2×2)', 'Grounded aligned back flush against raw concrete wall.', 'Tight side-angle framing steady 90° knee tension.', 'Determined direct gaze breathing steadily mid-burn.', 'Standing up laughing shaking out burning quads.'),
        makeQuad('gym_pl_ring_stretch', 'Pilates Ring Precision (2×2)', 'Holding matte studio magic-circle cleanly before chest.', 'Focused inner-thigh press seated upright with poise.', 'Overhead arc reach framing sleek torso alignment.', 'Relaxed shoulder roll smiling after clean set.'),
        makeQuad('gym_pl_split_study', 'Mobility Split Progression (2×2)', 'Gentle hamstring prep reaching cleanly toward toes.', 'Half-split upright spine holding steady calm breath.', 'Full graceful split stretch bathed in sunlit floor glow.', 'Accomplished calm closing pose smiling sideways.'),
        makeQuad('gym_pl_savasana', 'Calm Savasana Cool-Down (2×2)', 'Dim soft-lit studio winding down post-flow.', 'Reclined serene stillness palms resting open softly.', 'Slow gentle knee-hug release eyes shut calmly.', 'Refreshed upright portrait glowing with natural calm.')
      ],
      "🏃 Cardio, Boxing & Outdoor Training (2×2)": [
        makeQuad('gym_cd_jump_rope', '⚡ Jump-Rope Speed Session (2×2)', 'Measuring sleek jump rope handles casually before warm-up.', 'Mid-air crisp bounce catching light rope motion blur.', 'Sweat sheen gleaming under high overhead gym bay.', 'Bent-hands-on-knees bright breath pause smiling.'),
        makeQuad('gym_cd_heavy_bag', '🥊 Heavy-Bag Wraps & Impact (2×2)', 'Wrapping matte cotton hand wraps tightly around wrists.', 'Sharp crisp cross-punch connecting solidly with worn bag.', 'Dynamic slip-and-pivot showing kinetic hair whip.', 'Leaning calmly against chain wiping dewy brow.'),
        makeQuad('gym_cd_shadowbox', 'Shadowboxing Focus Flow (2×2)', 'Tight guard stance staring sharply past gloved knuckles.', 'Snappy jab extension captured with slight shutter speed.', 'Footwork angle pivot turning cleanly beneath spotlight.', 'Determined calm exhale shaking out shoulders.'),
        makeQuad('gym_cd_turf_sled', '🔥 Turf Sled Push Grit (2×2)', 'Gripping vertical sled poles leaning deeply forward.', 'Explosive stride driving heavy plates across green turf.', 'Low dramatic angle emphasizing leg drive and sweat.', 'Standing tall panting triumphantly post-lane.'),
        makeQuad('gym_cd_track_sprint', '🏃 Track Sprint Start Blocks (2×2)', 'Crouching coiled low on crisp red running track.', 'Explosive first-step drive leaning hard down lane.', 'Dynamic side-pan capturing full mid-stride power.', 'Hands-on-hips cooling breath in late golden sun.'),
        makeQuad('gym_cd_stair_climb', 'Stair-Master Endless Climb (2×2)', 'Steady rhythmic climbing shot from dramatic rear-diagonal.', 'Close side view highlighting natural glistening sweat sheen.', 'Gripping towel casually adjusting pace control.', 'Satisfied tired grin concluding intense cardio block.'),
        makeQuad('gym_cd_assault_bike', 'Assault-Bike All-Out Sprint (2×2)', 'Locked focused posture driving arms and legs hard.', 'Tight intense profile capturing raw effort and sheen.', 'Mid-interval exhale leaning softly over handles.', 'Stepping off grinning shaking tired hands.'),
        makeQuad('gym_cd_beach_jog', '🌅 Barefoot Shoreline Jog (2×2)', 'Morning tide glistening softly beneath bare running stride.', 'Dynamic mid-motion turn kicking light ocean spray.', 'Sweeping windswept damp hair cleanly off temples.', 'Hands-on-waist bright breath pause overlooking horizon.'),
        makeQuad('gym_cd_park_calis', 'Outdoor Park Calisthenics (2×2)', 'Chalking hands firmly beside matte steel pull-up bar.', 'Crisp controlled pull-up silhouetted against morning trees.', 'Steady dip lockout catching crisp directional sun.', 'Relaxed bench pause enjoying fresh outdoor air.'),
        makeQuad('gym_cd_kb_swing', 'Kettlebell Dynamic Swing (2×2)', 'Athletic hinged setup gripping heavy iron bell firmly.', 'Explosive top lockout floating bell cleanly at chest.', 'Crisp side form-check showing taut aligned spine.', 'Setting bell down wiping chalked hands calmly.'),
        makeQuad('gym_cd_battle_ropes', 'Battle-Rope Double Waves (2×2)', 'Low athletic squat gripping thick black rope ends.', 'Explosive alternating waves sending dramatic ripples down floor.', 'Direct gritty low-angle framed under harsh gym spot.', 'Releasing ropes laughing catching hard breath.'),
        makeQuad('gym_cd_cycle_climb', 'Spin Studio Dark Climb (2×2)', 'Clipped into sleek studio bike under moody amber LED.', 'Out-of-saddle high-resistance climb glistening with sweat.', 'Focused determined profile catching rim backlight.', 'Cool-down towel drape smiling relaxed after ride.')
      ],
      "♨️ Recovery, Sauna & Aesthetic (2×2)": [
        makeQuad('gym_rc_cedar_sauna', '♨️ Cedar Sauna Steam Sweat (2×2)', 'Stepping into warm slatted cedar sauna glowing softly.', 'Ladling water softly over hot stones sending steam curl.', 'Natural honest sweat droplets glistening across collarbones.', 'Peaceful towel-wrapped cool-down eyes softly shut.'),
        makeQuad('gym_rc_cold_plunge', '🧊 Cold-Plunge Breath Reset (2×2)', 'Poised brave pause stepping cleanly toward chilled tub.', 'Calm controlled exhale submerged steadily to shoulders.', 'Focused composed stillness shaking off initial shock.', 'Radiant energized smile wrapped snugly in robe.'),
        makeQuad('gym_rc_locker_towel', 'Post-Set Locker Towel Pause (2×2)', 'Seated calmly on oak locker bench post-training.', 'Draping soft dark towel effortlessly across shoulders.', 'Taking cool sip from matte insulated steel bottle.', 'Confident unposed portrait in quiet muted light.'),
        makeQuad('gym_rc_shaker_pause', 'Hydration & Breath Interlude (2×2)', 'Unscrewing sleek matte shaker resting comfortably on knee.', 'Mid-sip candid gaze looking softly toward tall window.', 'Checking fitness watch casually between working sets.', 'Fresh determined half-smile ready for next round.'),
        makeQuad('gym_rc_chalk_macro', 'Chalk-Dust Grip Macro Study (2×2)', 'Clapping chalk lightly sending crisp white cloud aloft.', 'Tight macro gripping knurled steel barbell tightly.', 'White chalk dust dusting dark activewear seams.', 'Focused calm profile preparing for heavy pull.'),
        makeQuad('gym_rc_monochrome', '🖤 Monochrome Physique Editorial (2×2)', 'Stark silver-gelatin B&W standing stance in deep shadow.', 'Sculpted rim lighting tracing natural shoulder contour.', 'Clean profile turn revealing strong back definition.', 'Timeless poised portrait capturing raw athletic grit.'),
        makeQuad('gym_rc_harsh_spot', 'Industrial Spot Power Study (2×2)', 'Single overhead cone lamp slicing dramatic dark gym bay.', 'Low angle elevating athletic silhouette beside rack.', 'Crisp specular sweat highlight catching collarbones.', 'Unflinching steady direct lens contact.'),
        makeQuad('gym_rc_direct_flash', 'Direct-Flash Gritty Gym Candid (2×2)', 'Raw on-camera flash catching authentic textures and sheen.', 'Casual leaning pause beside weight plates mid-session.', 'Mid-laugh adjusting ponytail cleanly between sets.', 'Authentic candid closing frame with analog film charm.'),
        makeQuad('gym_rc_window_cool', 'Sunlit Window Cool-Down (2×2)', 'Soft afternoon rays pouring onto calm stretch corner.', 'Gentle shoulder stretch resting against warm wall.', 'Breezy stray hairs framing luminous post-workout flush.', 'Serene content half-smile concluding session.'),
        makeQuad('gym_rc_bag_pack', 'Gym-Bag Arrival & Zip (2×2)', 'Slipping sleek canvas duffle smoothly over shoulder.', 'Tying athletic trainer laces firmly on wooden bench.', 'Adjusting wireless earbuds stepping calmly onto floor.', 'Zipping up heading out glowing after great lift.'),
        makeQuad('gym_rc_hoodie_reveal', 'Pump-Cover Hoodie Reveal (2×2)', 'Arriving in oversized boxy cotton gym hoodie.', 'Pulling hoodie smoothly off after warm-up sets.', 'Fitted sleek athletic set revealed under crisp light.', 'Confident accomplished smile ready to lift.'),
        makeQuad('gym_rc_stretching_duo', 'Post-Session Partner Stretch (2×2)', 'Helping ease tight shoulder stretch gently after training.', 'Quiet relaxed laugh trading water bottles calmly.', 'Walking out together duffles slung casually.', 'Glowing easy chemistry concluding evening session.')
      ],
      "🎞️ 1×3 Expanded Triptychs": [
        makeTrip('gym_t_wrap_jab_breath', 'Wrap → Jab → Breath (1×3)', 'Tightening cotton hand wraps sharply before bag.', 'Snappy heavy-bag cross showing pure motion power.', 'Leaning calmly catching heavy post-round breath.'),
        makeTrip('gym_t_setup_lift_drop', 'Setup → Lift → Reset (1×3)', 'Hinged chalked setup locking grip cleanly on bar.', 'Explosive controlled lockout showcasing clean form.', 'Setting bar down smiling softly post-rep.'),
        makeTrip('gym_t_stretch_hold_smile', 'Prep → Stretch → Glow (1×3)', 'Quiet seated mat prep in airy morning fill.', 'Full deep balanced stretch holding calm breath.', 'Relaxed post-mobility smile radiating ease.'),
        makeTrip('gym_t_chalk_pull_pause', 'Chalk → Pull → Pause (1×3)', 'Clapping chalk cloud dramatically in sunlight.', 'Focused heavy deadlift or row execution.', 'Steady victorious exhale resting hands on hips.'),
        makeTrip('gym_t_sprint_stop_sweat', 'Sprint → Stop → Sheen (1×3)', 'Explosive sprint burst off starting line.', 'Coasting smoothly down open lane to stop.', 'Close portrait glistening honestly with sweat.'),
        makeTrip('gym_t_sauna_mist_cold', 'Sauna → Mist → Cold (1×3)', 'Warm glowing cedar sauna interior calm.', 'Steam rising dramatically off dark stones.', 'Refreshing energized plunge breathing calmly.'),
        makeTrip('gym_t_reformer_extend', 'Mount → Extend → Reset (1×3)', 'Poised balanced reformer carriage starting stance.', 'Graceful full extension under controlled spring load.', 'Calm seated pause beaming softly in sunlit loft.'),
        makeTrip('gym_t_mat_flow_calm', 'Flow → Hold → Calm (1×3)', 'Dynamic sunlit vinyasa transition pose.', 'Steady aligned warrior hold in bright window.', 'Quiet peaceful eyes-closed breath cool-down.'),
        makeTrip('gym_t_tie_set_recover', 'Tie Hair → Set → Recover (1×3)', 'Sweeping hair sharply into taut high ponytail.', 'Intense focused mid-set working rep.', 'Soft wiped-brow sigh smiling beside rack.'),
        makeTrip('gym_t_rope_peak_shake', 'Grip → Wave → Done (1×3)', 'Squatting low gripping heavy battle ropes.', 'Explosive double-wave peak kinetic energy.', 'Dropping ropes laughing catching breath.'),
        makeTrip('gym_t_band_burn_glow', 'Band → Burn → Glow (1×3)', 'Sliding resistance band neatly above knees.', 'Controlled intense hip-bridge peak squeeze.', 'Standing smiling with luminous post-set flush.'),
        makeTrip('gym_t_arrive_train_out', 'Arrive → Train → Out (1×3)', 'Lacing crisp trainers on gym bench.', 'Peak working lift under moody spotlights.', 'Walking out radiant with canvas duffle.')
      ],
      "🎞️ 2×3 Expanded Contact Rolls": [
        makeSix('gym_6_leg_day', '6-Panel Full Leg Day (2×3)', ['Arrival & band warm-up.', 'Deep controlled squat setup.', 'Peak heavy leg-press effort.', 'Romanian deadlift form-check.', 'Water bottle breath recovery.', 'Accomplished tired grin finish.']),
        makeSix('gym_6_reformer_sheet', '6-Panel Reformer Pilates Roll (2×3)', ['Sunlit loft mat entry.', 'Footwork carriage precision.', 'Overhead strap arm pull.', 'Side-plank graceful lift.', 'Deep hamstring strap stretch.', 'Calm rested closing portrait.']),
        makeSix('gym_6_boxing_round', '6-Panel Boxing Round Sheet (2×3)', ['Hand wrap knot detail.', 'Skip-rope warm-up bounce.', 'Focused guard silhouette.', 'Heavy-bag explosive hook.', 'Sweat sheen corner pause.', 'Relaxed cool-down smile.']),
        makeSix('gym_6_track_cardio', '6-Panel Track & Cardio Roll (2×3)', ['Sunrise empty running track.', 'Block sprint launch coil.', 'Mid-stride speed pan.', 'Recovery walk hands high.', 'Hydration pause in gold light.', 'Radiant athletic closing frame.']),
        makeSix('gym_6_upper_sculpt', '6-Panel Upper-Body Sculpt (2×3)', ['Light shoulder band prep.', 'Focused dumbbell lateral raise.', 'Cable row clean form.', 'Overhead press steady lockout.', 'Chalk dust pause by rack.', 'Confident sleek profile finish.']),
        makeSix('gym_6_recovery_sauna', '6-Panel Sauna & Recovery Roll (2×3)', ['Foam-roll back release.', 'Slow doorway chest stretch.', 'Entering warm cedar sauna.', 'Steam curl off stones.', 'Cold plunge deep exhale.', 'Luminous calm robe finish.']),
        makeSix('gym_6_yoga_flow', '6-Panel Sunlit Yoga Roll (2×3)', ['Seated calm breath opening.', 'Downward-dog clean line.', 'Warrior-II steady gaze.', 'Graceful dancer balance.', 'Deep forward fold release.', 'Peaceful glowing closing smile.']),
        makeSix('gym_6_calisthenics', '6-Panel Calisthenics Park (2×3)', ['Morning sun over iron bars.', 'Chalked grip reaching high.', 'Strong strict pull-up.', 'Dip lockout power line.', 'Seated bench breath rest.', 'Bright outdoor closing grin.']),
        makeSix('gym_6_strength_ed', '6-Panel Strength Editorial (2×3)', ['Dramatic monochrome wide.', 'Knurled steel grip macro.', 'Side silhouette power frame.', 'Harsh overhead sweat glint.', 'Direct fierce lens stare.', 'Quiet composed final shot.']),
        makeSix('gym_6_post_reset', '6-Panel Post-Workout Reset (2×3)', ['Unpinning damp ponytail.', 'Soft neck towel wipe.', 'Shaker bottle cool sip.', 'Slipping oversized hoodie on.', 'Packing sleek gym duffle.', 'Glowing fresh walk-out.'])
      ]
    },
    beach_resort: {
      "⛵ Yachts, Islands & Water Sports (2×2)": [
        makeQuad('br_yt_superyacht_bow', '⛵ Superyacht Bow Lounge (2×2)', 'Reclined across crisp white teak bow cushions anchored in bay.', 'Hair lifting freely in golden sea breeze leaning on elbow.', 'Three-quarter sunlit profile against sweeping emerald coast.', 'Radiant sunglasses-tilt smile over sparkling blue wake.'),
        makeQuad('br_yt_catamaran_net', 'Catamaran Bow Netting (2×2)', 'Stretching playfully across woven netting directly above reef.', 'Low framing revealing turquoise water rippling clearly below.', 'Damp salt-misted hair cascading smoothly down bare shoulders.', 'Candid joyful laugh squinting upward in bright sun.'),
        makeQuad('br_yt_wooden_jetty', 'Wooden Jetty Sunset Walk (2×2)', 'Barefoot stride along weathered teak pier over calm lagoon.', 'Pausing midway turning back glancing softly over shoulder.', 'Holding airy linen coverup billowing lightly in warm breeze.', 'Glowing twilight silhouette framed by warm pier lanterns.'),
        makeQuad('br_yt_kayak_cove', 'Clear Kayak Turquoise Cove (2×2)', 'Gliding peacefully across glassy shallow cove surrounded by cliffs.', 'Gentle paddle pause dipping bare fingertips in cool water.', 'Sun-warmed profile catching bright aqua water bounce.', 'Happy relaxed closing smile anchored beneath sunlit sky.'),
        makeQuad('br_yt_paddle_dawn', 'Paddleboard Calm Sunrise (2×2)', 'Balanced poised standing softly on board over mirror-flat sea.', 'Soft pastel dawn sky bathing silhouette in pink-gold rim.', 'Seated peaceful cross-legged rest drifting gently offshore.', 'Bright serene smile greeting quiet coastal morning.'),
        makeQuad('br_yt_surfboard_walk', 'Surfboard Shoreline Carry (2×2)', 'Carrying sleek board casually beneath arm along wet sand.', 'Rinsing salt droplets gently off face in rolling foam.', 'Confident gaze scanning clean morning ocean swell.', 'Triumphant golden sun-drenched laugh heading up beach.'),
        makeQuad('br_yt_snorkel_rinse', 'Post-Snorkel Lagoon Rinse (2×2)', 'Removing mask casually stepping waist-deep onto pale sand.', 'Slicking drenched dark hair smoothly back off glowing face.', 'Crystal droplets catching bright midday turquoise glare.', 'Playful wet-look grin dripping softly in warm breeze.'),
        makeQuad('br_yt_pool_ladder', 'Pool-Ladder Slow Climb (2×2)', 'Hands gripping brushed chrome ladder emerging calmly from pool.', 'Water sheets cascading smoothly off glistening collarbones.', 'Pausing midway turning face softly into golden warmth.', 'Fresh sunlit smile shaking tiny droplets from ends.'),
        makeQuad('br_yt_underwater_skim', 'Infinity-Edge Water Skim (2×2)', 'Resting forearms smoothly along seamless infinity rim.', 'Shimmering turquoise caustics dancing across bare shoulders.', 'Chin resting gently watching calm horizon melt into sky.', 'Close radiant wet-hair portrait glowing in warm sun.'),
        makeQuad('br_yt_cliff_gaze', 'Limestone Cliff Ocean Gaze (2×2)', 'Seated poised along sunlit white cliff terrace overlooking cove.', 'Wind sweeping sheer sarong gracefully against bright blue sea.', 'Side-profile contemplation bathed in crisp honey light.', 'Serene vacation closing portrait framing vast coastline.'),
        makeQuad('br_yt_sail_breeze', 'Sail-Rig Afternoon Breeze (2×2)', 'Standing casually beneath billowing white canvas sail.', 'Adjusting straw hat firmly against lively sea gust.', 'Warm golden sidelight catching glowing sun-kissed cheeks.', 'Candid joy looking out toward open sunlit sea.'),
        makeQuad('br_yt_pier_swing', 'Overwater Pier Leg Swing (2×2)', 'Seated playfully dangling bare feet cleanly above clear water.', 'Leaning slightly back onto palms soaking up warm sun.', 'Bright unposed smile tucking damp strand behind ear.', 'Golden twilight glow closing peaceful island day.'),
        makeQuad('br_yt_beach_shower', 'Open-Air Beach Shower Rinse (2×2)', 'Stepping calmly beneath bamboo outdoor shower surrounded by palms.', 'Closing eyes peacefully letting cool water cascade over hair.', 'Fresh glistening skin pores catching dappled palm shadows.', 'Wrapping plush striped towel laughing in bright light.'),
        makeQuad('br_yt_infinity_lean', 'Aegean Edge Rim Pause (2×2)', 'Back-facing wide shot absorbing dramatic caldera drop.', 'Slow turn over shoulder with damp slicked-back curls.', 'Resting fingertips lightly along cool wet tile lip.', 'Intimate radiant half-smile against blazing sunset.')
      ],
      "🌍 Destinations & Resort Moods (2×2)": [
        makeQuad('br_ds_santorini', 'Santorini Whitewashed Terrace (2×2)', 'Stark sunlit Cycladic arches framing cobalt Aegean sea.', 'Draped neutral linen fluttering softly down stone stairs.', 'Close sunlit profile highlighting crisp glowing skin.', 'Effortless afternoon smile beside bougainvillea bloom.'),
        makeQuad('br_ds_amalfi', 'Amalfi Lemon Pergola (2×2)', 'Dappled sunlight filtering through bright yellow lemon vines.', 'Seated casually at tiled bistro table with citrus spritz.', 'Warm Riviera breeze moving loose sunlit waves.', 'Glowing timeless portrait overlooking cliffside coast.'),
        makeQuad('br_ds_bali_blacksand', 'Bali Volcanic Black Sand (2×2)', 'Wet obsidian shoreline reflecting dramatic silver-gold surf.', 'Editorial emergence framed by sharp basalt rock stacks.', 'Contrasting glossy dark wet hair against crisp pale linen.', 'Moody serene gaze bathed in warm humid glow.'),
        makeQuad('br_ds_maldives_deck', 'Maldives Overwater Deck (2×2)', 'Crystal pale lagoon stretching seamlessly beneath timber deck.', 'Morning robe coffee stretch welcoming bright coral sun.', 'Dipping feet casually into glass-clear shallow water.', 'Peaceful sun-warmed portrait radiating island luxury.'),
        makeQuad('br_ds_goa_monsoon', 'Goa Monsoon Palm Twilight (2×2)', 'Lush rain-drenched palms swaying beneath brooding silver sky.', 'Barefoot stroll along damp quiet shoreline foam.', 'Fresh salt-mist damp hair framing warm glowing smile.', 'Soft golden sunset peeking gently through dusk clouds.'),
        makeQuad('br_ds_moroccan_zellige', 'Moroccan Zellige Courtyard Pool (2×2)', 'Emerald geometric tile plunge pool bathed in arched shade.', 'Dipping fingertips gently creating delicate bright ripples.', 'Warm terracotta light reflecting warmly off bare arms.', 'Poised calm editorial gaze framed by carved arch.'),
        makeQuad('br_ds_riviera_stripe', 'French Riviera Striped Umbrella (2×2)', 'Classic vintage striped loungers aligned across sunlit pebbles.', 'Adjusting oval tortoiseshell sunglasses playfully over nose.', 'Crisp breezy white poplin knotted lightly over swim.', 'Timeless glossy 1970s Riviera analog smile.'),
        makeQuad('br_ds_tulum_cabana', 'Tulum Woven Cabana Shade (2×2)', 'Natural palm-thatch cabana casting graphic slatted shadows.', 'Lounging calmly across neutral unbleached linen daybed.', 'Warm honey sun glazing glistening collarbone and hair.', 'Relaxed effortless smile soaking in jungle breeze.'),
        makeQuad('br_ds_capri_grotto', 'Capri Rocky Sea Grotto (2×2)', 'Dramatic coastal limestone rock framing dazzling emerald surf.', 'Climbing softly out of clear cove slick with water.', 'Bright sea-bounce light illuminating sharp real skin pores.', 'Radiant sun-drenched closing glance over shoulder.'),
        makeQuad('br_ds_desert_oasis', 'Desert Oasis Travertine Pool (2×2)', 'Minimalist warm stone pool surrounded by ochre dunes.', 'Sharp palm shadows cutting geometrically across still water.', 'Sun-warmed terracotta swim harmonizing seamlessly with sand.', 'Serene high-fashion portrait bathed in liquid amber.'),
        makeQuad('br_ds_lake_como', 'Lake Como Stone Dock (2×2)', 'Classic timber boat gently bobbing beside moss-toned stone.', 'Breezy silk scarf drifting lightly over alpine sunlight.', 'Poised waist-up lean resting gently on balustrade.', 'Refined quiet-luxury portrait framing misty mountains.'),
        makeQuad('br_ds_kyoto_onsen', 'Cedars & Mist Thermal Pool (2×2)', 'Tranquil steaming rock bath tucked quietly beside moss garden.', 'Pinned messy updo catching delicate wisps of soft steam.', 'Closed-eye serene stillness absorbing quiet forest sound.', 'Luminous calm dewy face resting softly on folded towel.')
      ],
      "👗 Resortwear & Golden Light (2×2)": [
        makeQuad('br_rw_linen_shirt', 'Oversized Belgian Linen Shirt (2×2)', 'Crisp unbuttoned ivory linen slipping loosely off shoulder.', 'Breezy golden walk along warm sunlit stone terrace.', 'Close collar detail highlighting delicate gold chain stack.', 'Easy warm smile tucking sunlit strands behind ear.'),
        makeQuad('br_rw_crochet_cover', 'Hand-Crocheted Openwork Knit (2×2)', 'Tactile cream crochet texture catching backlit afternoon sun.', 'Three-quarter turn framing intricate openwork shadows.', 'Seated casually on woven deck chair holding cold glass.', 'Soft glowing closing portrait in warm coastal light.'),
        makeQuad('br_rw_silk_sarong', 'Liquid Silk Sarong Wrap (2×2)', 'Knotting printed coastal silk gracefully along waist.', 'Fabric catching lively ocean breeze framing natural stride.', 'Glowing skin contrast beside luminous satin sheen.', 'Poised relaxed closing smile overlooking bright sea.'),
        makeQuad('br_rw_sunglasses_play', 'Sunglasses Rim & Tease (2×2)', 'Lowering sleek tortoiseshell frames lightly down nose.', 'Adjusting thin gold wire temples smiling sideways.', 'Sharp reflected palm skyline glinting faintly on lens.', 'Bright unposed closing grin pushing shades into hair.'),
        makeQuad('br_rw_straw_hat', 'Wide-Brim Straw Sunhat Shade (2×2)', 'Delicate woven straw patterns casting dappled cheek shadows.', 'Holding wide brim lightly against brisk ocean wind.', 'Soft upward peek peeking shyly beneath curved rim.', 'Radiant vacation hero frame bathed in golden sun.'),
        makeQuad('br_rw_golden_shimmer', 'Golden-Hour Liquid Shimmer (2×2)', 'Blazing low sun reflecting ribbons of gold across water.', 'Backlit luminous halo wrapping every stray hair strand.', 'Warm glowing collarbone glistening softly post-swim.', 'Intimate soft smile holding quiet golden magic.'),
        makeQuad('br_rw_blue_hour', 'Blue-Hour Twilight Pool (2×2)', 'Deep velvety indigo sky contrasting warm glowing underwater lamps.', 'Peaceful serene pause resting arms along warm stone edge.', 'Soft ambient reflection illuminating delicate face contour.', 'Timeless tranquil closing portrait under emerging stars.'),
        makeQuad('br_rw_direct_flash', 'Direct-Flash Poolside Night (2×2)', 'Playful 35mm flash snap beside shimmering dark evening pool.', 'Towel wrapped casually smiling laughing toward camera.', 'Wet glistening hair catching sharp glossy flash specular.', 'Spontaneous energetic holiday memory frame.'),
        makeQuad('br_rw_wet_footprints', 'Barefoot Wet-Sand Footprints (2×2)', 'Wide shoreline walk trailing clean footprints across mirror sand.', 'Close low crop on cool sea foam swirling gently over ankles.', 'Three-quarter joyful spin splashing tiny bright arcs.', 'Peaceful sunlit smile watching distant fading tide.'),
        makeQuad('br_rw_jewelry_macro', 'Shell & Gold Jewelry Macro (2×2)', 'Tight crop highlighting delicate layered gold pendants on skin.', 'Fine water droplets beading naturally beside tiny hoops.', 'Warm sun catching shimmering bracelet holding glass.', 'Soft glowing portrait tying accessories effortlessly together.'),
        makeQuad('br_rw_aperol_toast', 'Aperol Terrace Sunset Toast (2×2)', 'Clinking glowing citrus spritz glass softly on stone ledge.', 'Warm amber sunset bouncing sharply through ice cubes.', 'Relaxed breezy lean trading warm effortless smile.', 'Timeless Mediterranean holiday hero portrait.'),
        makeQuad('br_rw_towel_wrap', 'Post-Swim Plush Towel Wrap (2×2)', 'Wrapping striped cotton resort towel snugly over damp swim.', 'Squeezing cool ocean drops calmly out of long ends.', 'Warm glowing sun-kissed cheeks wearing soft natural grin.', 'Relaxed lounger pause soaking up late afternoon rays.')
      ],
      "🎞️ 1×3 Expanded Triptychs": [
        makeTrip('br_t_walk_dip_emerge', 'Walk → Dip → Emerge (1×3)', 'Barefoot stride along sunlit infinity pool rim.', 'Peaceful waist-deep immersion beneath bright ripples.', 'Emerging smoothly sweeping wet dark hair back.'),
        makeTrip('br_t_cabana_sun_shade', 'Cabana → Sun → Shade (1×3)', 'Lounging calmly beneath breezy linen curtain.', 'Stepping out briefly into blazing honey light.', 'Cool serene smile resting back in dappled shade.'),
        makeTrip('br_t_dry_splash_slick', 'Dry → Splash → Slick (1×3)', 'Airy dry coastal waves blowing in breeze.', 'Playful splash scattering sparkling sunlit droplets.', 'Sleek saturated post-swim wet hair close-up.'),
        makeTrip('br_t_deck_rail_horizon', 'Deck → Rail → Horizon (1×3)', 'Walking forward onto teak superyacht bow.', 'Resting hands calmly along sleek chrome railing.', 'Over-shoulder sunlit glance against open sea.'),
        makeTrip('br_t_linen_open_swim', 'Linen → Slip → Swim (1×3)', 'Oversized crisp white shirt billowing over swim.', 'Slipping shoulder gently free into warm sun.', 'Sculpted coastal swimsuit glowing beside water.'),
        makeTrip('br_t_hat_tilt_smile', 'Hat → Tilt → Smile (1×3)', 'Wide straw sunhat framing dappled cheek shade.', 'Tilting brim softly upward catching warm light.', 'Bright radiant holiday smile directly into lens.'),
        makeTrip('br_t_sand_foam_walk', 'Sand → Foam → Walk (1×3)', 'Soft pale sand trailing barefoot footprints.', 'Cool translucent surf foam swirling around ankles.', 'Easy breezy walk glancing warmly back.'),
        makeTrip('br_t_ladder_rise_sweep', 'Ladder → Rise → Sweep (1×3)', 'Gripping cool chrome pool ladder calmly.', 'Rising glistening waist-high from turquoise water.', 'Sweeping drenched hair smoothly over one shoulder.'),
        makeTrip('br_t_sunset_rim_gaze', 'Sunset → Rim → Gaze (1×3)', 'Wide blazing sunset painting calm lagoon gold.', 'Warm glowing rim tracing silhouette and strands.', 'Quiet radiant close-up bathed in amber twilight.'),
        makeTrip('br_t_shower_towel_glow', 'Shower → Towel → Glow (1×3)', 'Fresh bamboo outdoor rinse under palm shade.', 'Wrapping plush striped towel snugly around shoulders.', 'Dewy clean smiling portrait in late sun.'),
        makeTrip('br_t_toast_laugh_dusk', 'Toast → Laugh → Dusk (1×3)', 'Lifting chilled terrace spritz against sea glow.', 'Genuine bright laugh leaning over stone rail.', 'Deep blue-hour portrait framed by warm lanterns.'),
        makeTrip('br_t_wave_turn_hair', 'Wave → Turn → Hair (1×3)', 'Standing ankle-deep watching rolling bright surf.', 'Playful quick pivot turning softly toward lens.', 'Wind-swept damp strands glowing in pure sunlight.')
      ],
      "🎞️ 2×3 Expanded Contact Rolls": [
        makeSix('br_6_mediterranean', '6-Panel Mediterranean Summer (2×3)', ['Whitewashed archway morning.', 'Lemon pergola iced drink.', 'Cliffside terrace sun-lounge.', 'Swimming in bright blue cove.', 'Linen shirt breezy walk.', 'Golden-hour radiant closing.']),
        makeSix('br_6_yacht_sheet', '6-Panel Yacht Weekend Roll (2×3)', ['Stepping down teak jetty.', 'Anchoring in emerald bay.', 'Catamaran net sunny lounge.', 'Refreshing dive off stern.', 'Slicked-back wet deck climb.', 'Champagne toast at sunset.']),
        makeSix('br_6_poolside_ed', '6-Panel Poolside Editorial (2×3)', ['Crisp morning deck geometry.', 'Sunhat shade portrait.', 'Dipping feet in caustics.', 'Floating serene edge pause.', 'Wet-hair comb-back macro.', 'Effortless evening dry wrap.']),
        makeSix('br_6_monsoon_beach', '6-Panel Monsoon Beach Roll (2×3)', ['Dramatic silver cloud coast.', 'Rain-misted palm canopy.', 'Barefoot wet dark sand.', 'Fresh damp breezy strands.', 'Cozy porch chai pause.', 'Warm dusk peeking through.']),
        makeSix('br_6_resort_lookbook', '6-Panel Resortwear Lookbook (2×3)', ['Oversized linen silhouette.', 'Hand-crochet texture macro.', 'Flowing silk sarong turn.', 'Tortoiseshell shade adjust.', 'Gold pendant sun glint.', 'Final golden hero portrait.']),
        makeSix('br_6_bali_cove', '6-Panel Bali Black-Sand Study (2×3)', ['Volcanic cliff establishing.', 'Silver foam hitting basalt.', 'Emerging glistening calm.', 'Palm-shadow outdoor rinse.', 'Tactile woven beach bag.', 'Warm serene twilight gaze.']),
        makeSix('br_6_twilight_roll', '6-Panel Sunset to Blue-Hour (2×3)', ['Late honey golden deck.', 'Glowing backlit hair halo.', 'Deep coral horizon sky.', 'Underwater lamps turning on.', 'Indigo silhouette pool rim.', 'Warm candlelit dinner toast.']),
        makeSix('br_6_water_hair', '6-Panel Wet-Hair Motion Roll (2×3)', ['Dry airy breeze arrival.', 'First cool splash moment.', 'Submerged sleek emergence.', 'Dramatic side-sweep whip.', 'Droplets shining on skin.', 'Relaxed drying sunlit grin.']),
        makeSix('br_6_overwater', '6-Panel Overwater Villa Roll (2×3)', ['Silk robe deck sunrise.', 'Steps descending to lagoon.', 'Clear reef snorkel dip.', 'Outdoor deck towel dry.', 'Lazy hammock breeze nap.', 'Glowing lantern night view.']),
        makeSix('br_6_riviera_day', '6-Panel Riviera Afternoon (2×3)', ['Striped umbrella lounge.', 'Vintage sunglasses smirk.', 'Cool citrus spritz glass.', 'Coastal pebbled shoreline.', 'Knotted white poplin stroll.', 'Timeless Portra film finish.'])
      ]
    },
    transformation: {
      "✂️ Haircut-Specific Transformations (2×2)": [
        makeQuad('tf_hc_waist_to_bob', '✂️ Waist-Length to Chin Bob (2×2)', 'BEFORE: Long straight unstyled waist-length hair in plain tee.', 'PROCESS: Crisp horizontal blunt snip releasing thick long section.', 'TRANSITION: Combing sleek chin-length wet perimeter neatly even.', 'AFTER: Bouncy sculpted chin-length bob glowing in daylight.'),
        makeQuad('tf_hc_long_to_pixie', 'Long Layers to Bold Pixie (2×2)', 'BEFORE: Heavy grown-out long hair obscuring jawline cleanly.', 'PROCESS: Brave scissor chop clearing long lengths past shoulders.', 'TRANSITION: Delicate precision tapering framing ear and nape.', 'AFTER: Confident airy textured pixie revealing bone structure.'),
        makeQuad('tf_hc_flat_to_butterfly', 'Flat One-Length to Butterfly (2×2)', 'BEFORE: Straight flat single-length hair lacking soft lift.', 'PROCESS: Elevated angled crown layering slicing airy cascades.', 'TRANSITION: Big round-brush blowout curving wing layers outward.', 'AFTER: Voluminous bouncy butterfly cut bursting with motion.'),
        makeQuad('tf_hc_blunt_to_wolf', 'Blunt Straight to Wolf Shag (2×2)', 'BEFORE: Heavy tidy blunt straight perimeter resting flat.', 'PROCESS: Dynamic razor-shattering layers around cheekbones.', 'TRANSITION: Diffusing tousled piecey crown texture effortlessly.', 'AFTER: Edgy lived-in modern wolf cut framing eyes.'),
        makeQuad('tf_hc_no_bangs_curtain', 'Plain Forehead to Curtain Bangs (2×2)', 'BEFORE: Long center-parted hair leaving forehead bare.', 'PROCESS: Combing neat triangle guide section down over nose.', 'TRANSITION: Point-cutting soft diagonal sweep past cheekbones.', 'AFTER: Effortless wispy curtain bangs framing bright smile.'),
        makeQuad('tf_hc_straight_to_curl', 'Pin-Straight to Bouncy Curls (2×2)', 'BEFORE: Sleek flat pin-straight strands lying smoothly.', 'PROCESS: Wrapping medium sections neatly around heated barrel.', 'TRANSITION: Pinning cooled curls gently releasing airy spirals.', 'AFTER: Lush bouncy red-carpet waves catching warm shine.'),
        makeQuad('tf_hc_curly_to_glass', 'Big Natural Curls to Glass Press (2×2)', 'BEFORE: Full voluminous hydrated natural coils and curls.', 'PROCESS: Tension blow-dry smoothing damp strands silky straight.', 'TRANSITION: Single titanium flat-iron glide boosting mirror gloss.', 'AFTER: Sleek liquid-glass hair swinging effortlessly smooth.'),
        makeQuad('tf_hc_messy_to_french', 'Grown-Out to Chic French Bob (2×2)', 'BEFORE: Slightly uneven shoulder-length grown-out layers.', 'PROCESS: Sharp chin-level perimeter cut creating airy edge.', 'TRANSITION: Micro-snipping delicate brow-grazing French wisps.', 'AFTER: Effortless Parisian French bob tucked gently by ear.'),
        makeQuad('tf_hc_grown_to_bixie', 'Mid-Length to Tapered Bixie (2×2)', 'BEFORE: Heavy mid-chest hair weighing softly at ends.', 'PROCESS: Sculpting tapered soft nape and delicate ear curve.', 'TRANSITION: Feathering airy crown layers for playful bounce.', 'AFTER: Chic modern bixie balancing pixie edge & bob softness.'),
        makeQuad('tf_hc_splits_to_blunt', 'Dry Split Ends to Crisp Trim (2×2)', 'BEFORE: Slightly dry wispy uneven ends lacking clean weight.', 'PROCESS: Decisive clean horizontal dusting removing worn inches.', 'TRANSITION: Glossing warm argan serum lightly across fresh edge.', 'AFTER: Thick healthy mirror-edged blunt trim swinging cleanly.'),
        makeQuad('tf_hc_one_to_hime', 'Classic Long to Sharp Hime Cut (2×2)', 'BEFORE: Flowing uninterrupted long straight layers.', 'PROCESS: Sectioning crisp cheek-level front panels cleanly.', 'TRANSITION: Razor-sharp straight horizontal cheek-line slice.', 'AFTER: Striking high-fashion Hime cut in clean studio light.'),
        makeQuad('tf_hc_long_to_italian', 'Long Hair to Italian Plush Bob (2×2)', 'BEFORE: Heavy plain long silhouette lacking shoulder volume.', 'PROCESS: Cutting lush thick collarbone-grazing blunt perimeter.', 'TRANSITION: Blowing plush rounded bevel gently inward.', 'AFTER: Glamorous full-bodied Italian bob radiating elegance.'),
        makeQuad('tf_hc_dull_to_copper', 'Muted Brunette to Copper Gloss (2×2)', 'BEFORE: Neutral flat dark-brown hair in soft studio fill.', 'PROCESS: Painting spiced copper-auburn glaze section by section.', 'TRANSITION: Basin warm gloss rinse unlocking vibrant sheen.', 'AFTER: Burnished radiant copper hair catching golden fire.'),
        makeQuad('tf_hc_dark_to_honey', 'Solid Dark to Honey Balayage (2×2)', 'BEFORE: Uniform deep espresso base with minimal contrast.', 'PROCESS: Hand-painting delicate sunlit honey ribbons cleanly.', 'TRANSITION: Seamless shadow-root melt toned warm beige.', 'AFTER: Sun-kissed dimensional waves bursting with warmth.')
      ],
      "👗 Style, Glam & Lifestyle Glow-Ups (2×2)": [
        makeQuad('tf_st_pajama_power', 'Pajamas to Tailored Power Suit (2×2)', 'BEFORE: Cozy relaxed morning cotton tee and messy bun.', 'PROCESS: Slipping crisp pressed blazer over smooth base layer.', 'TRANSITION: Sleeking hair cleanly back fastening minimalist hoops.', 'AFTER: Commanding tailored black power suit in sharp light.'),
        makeQuad('tf_st_casual_saree', 'Everyday Tee to Modern Saree (2×2)', 'BEFORE: Plain weekend jeans and casual soft cotton top.', 'PROCESS: Draping fluid modern satin saree pleats cleanly.', 'TRANSITION: Adding warm kohl eyes, jhumkas, and soft waves.', 'AFTER: Showstopping effortless saree portrait glowing warmly.'),
        makeQuad('tf_st_hoodie_slip', 'Oversized Hoodie to Silk Slip (2×2)', 'BEFORE: Boxy lounge hoodie and bare minimal morning face.', 'PROCESS: Unzipping out into fluid champagne bias-cut slip.', 'TRANSITION: Adding luminous skin gloss and dainty gold chain.', 'AFTER: Intimate glowing evening portrait in warm amber.'),
        makeQuad('tf_st_office_midnight', '9-to-5 Office to Midnight Glam (2×2)', 'BEFORE: Crisp daytime button-down neatly buttoned with soft look.', 'PROCESS: Unbuttoning collar slightly sweeping hair loose.', 'TRANSITION: Adding sharp espresso wing and bold berry lip.', 'AFTER: Confident sultry after-dark look glowing in neon.'),
        makeQuad('tf_st_travel_resort', 'Airport Travel to Resort Chic (2×2)', 'BEFORE: Comfortable oversized travel set carrying rolling tote.', 'PROCESS: Changing into breezy ivory linen over sculpted swim.', 'TRANSITION: Sprinkling fresh salt-mist waves and tinted shades.', 'AFTER: Sun-drenched Mediterranean terrace luxury reveal.'),
        makeQuad('tf_st_gym_dinner', 'Post-Gym Set to Dinner Ready (2×2)', 'BEFORE: Damp hair tied high in fitted activewear post-set.', 'PROCESS: Fresh glowing shower rinse wiping away gym flush.', 'TRANSITION: Dressing sleek fitted midi dress with brushed curls.', 'AFTER: Polished luminous restaurant reveal smiling warmly.'),
        makeQuad('tf_st_bare_wing', 'Bare Morning to Editorial Wing (2×2)', 'BEFORE: Fresh bare washed skin wearing soft robe.', 'PROCESS: Combing upward soap brows and dabbing luminous dew.', 'TRANSITION: Flicking razor-sharp carbon black kitten eyeliner.', 'AFTER: Striking polished beauty portrait catching sharp glint.'),
        makeQuad('tf_st_tired_glass', 'Tired Skin to Dewy Glass Glow (2×2)', 'BEFORE: Understated sleepy dry-toned morning face.', 'PROCESS: Chilled ice-roller depuffing and steam mist soak.', 'TRANSITION: Pressing hydrating peptide serums generously.', 'AFTER: Radiant plump mirror-like glass skin hero frame.'),
        makeQuad('tf_st_morning_90s', 'Bedhead Morning to 90s Blowout (2×2)', 'BEFORE: Cute tousled flat morning bedhead strands.', 'PROCESS: Sectioning damp hair wrapping plush Velcro rollers.', 'TRANSITION: Unpinning cooled bouncy coils into feathery layers.', 'AFTER: Plush Hollywood 90s blowout bouncing effortlessly.'),
        makeQuad('tf_st_rain_cozy', 'Rain-Soaked to Cozy Fireplace (2×2)', 'BEFORE: Dripping damp windswept hair stepping inside doorway.', 'PROCESS: Pressing soft plush towel warmly through wet lengths.', 'TRANSITION: Pulling oversized cream knit sweater over shoulders.', 'AFTER: Cozy serene smile holding steaming ceramic tea.'),
        makeQuad('tf_st_mono_color', 'All-Neutral to Bold Color Pop (2×2)', 'BEFORE: Minimalist muted grey-beige everyday wardrobe.', 'PROCESS: Swapping in sharp crimson blazer or emerald satin.', 'TRANSITION: Matching subtle bold lip accent and sleek hair.', 'AFTER: Electric editorial statement commanding full frame.'),
        makeQuad('tf_st_vintage_modern', 'Retro Vintage to Modern Minimal (2×2)', 'BEFORE: Soft nostalgic layered vintage styling.', 'PROCESS: Streamlining silhouette into clean monochrome tailoring.', 'TRANSITION: Polishing glossy glass hair and understated glow.', 'AFTER: Crisp contemporary quiet-luxury editorial reveal.'),
        makeQuad('tf_st_plain_bridal', 'Simple Casual to Bridal Festive (2×2)', 'BEFORE: Plain comfortable cotton tunic and natural face.', 'PROCESS: Intricate soft bridal glow and luminous pin-up.', 'TRANSITION: Draping ornate embroidered veil and heirloom jewelry.', 'AFTER: Breathtaking radiant bridal celebration portrait.'),
        makeQuad('tf_st_minimal_bold', 'Soft Minimal to Statement Bold (2×2)', 'BEFORE: Quiet whisper-soft barely-there everyday look.', 'PROCESS: Sculpting sharp cheekbone contour and bold brows.', 'TRANSITION: Adding sleek leather trench and glossy dark lip.', 'AFTER: Unapologetic magnetic high-fashion hero portrait.')
      ],
      "💧 Texture & Wet-Dry Arcs (2×2)": [
        makeQuad('tf_tx_soaked_blow', 'Soaked Wet to Fluffy Blowout (2×2)', 'BEFORE: Heavy dripping water-darkened wet locks.', 'PROCESS: Soft microfiber blot lifting excess moisture evenly.', 'TRANSITION: Round-brush high-tension dryer lift at roots.', 'AFTER: Weightless silky airy blowout glowing softly.'),
        makeQuad('tf_tx_frizz_keratin', 'Humidity Frizz to Keratin Glass (2×2)', 'BEFORE: Puffy damp monsoon-frizzed natural waves.', 'PROCESS: Brushing smooth keratin glaze cleanly through strands.', 'TRANSITION: Slow flat-iron heat seal locking mirror smoothness.', 'AFTER: Sleek liquid-straight glass shine bouncing free.'),
        makeQuad('tf_tx_flat_volume', 'Flat Limp Hair to Mega Volume (2×2)', 'BEFORE: Fine flat crown sitting close against head.', 'PROCESS: Lifting root mist and big round-brush tension.', 'TRANSITION: Setting large crown rollers briefly to cool.', 'AFTER: Lush buoyant airy volume framing cheekbones.'),
        makeQuad('tf_tx_pin_waves', 'Straight Damp to Pin-Curl Waves (2×2)', 'BEFORE: Smooth combed wet hair pre-styling.', 'PROCESS: Looping glossy S-curves cleanly into silver clips.', 'TRANSITION: Releasing dry set combing softly wide-tooth.', 'AFTER: Sculptural soft Old-Hollywood waves gleaming.'),
        makeQuad('tf_tx_roller_bounce', 'Plain Ends to Roller Bounce (2×2)', 'BEFORE: Straight unadorned everyday ends.', 'PROCESS: Curling tips tightly over plush Velcro barrels.', 'TRANSITION: Gentle cool release shaking fingers lightly.', 'AFTER: Soft flipped rounded vintage ends glowing.'),
        makeQuad('tf_tx_air_sculpt', 'Air-Dry Casual to Heat Sculpt (2×2)', 'BEFORE: Relaxed undone natural air-dried bends.', 'PROCESS: Defining crisp symmetrical side parting with comb.', 'TRANSITION: Polishing glossy curved bevel along jawline.', 'AFTER: Sharp refined salon-sculpted finish.'),
        makeQuad('tf_tx_oil_gloss', 'Dull Dry Ends to Mirror Gloss (2×2)', 'BEFORE: Slightly dry matte ends under flat light.', 'PROCESS: Applying warm nourishing botanical oil mask.', 'TRANSITION: Cool basin rinse sealing smooth cuticle.', 'AFTER: Luminous glossy silk shine reflecting light.'),
        makeQuad('tf_tx_towel_sleek', 'Towel Turban to Sleek Press (2×2)', 'BEFORE: Plush white towel wrapped snug after wash.', 'PROCESS: Unwrapping damp cleanly combed center curtain.', 'TRANSITION: Sleek straight press gliding smoothly downward.', 'AFTER: Razor-sharp symmetrical glossy hair reveal.'),
        makeQuad('tf_tx_tangle_silk', 'Windswept Tangle to Silky Comb (2×2)', 'BEFORE: Playful windswept outdoor tangles over shoulders.', 'PROCESS: Wide-tooth gentle detangling starting smoothly at ends.', 'TRANSITION: Light weightless mist taming delicate flyaways.', 'AFTER: Effortless silky curtain flowing cleanly.'),
        makeQuad('tf_tx_dry_pool_slick', 'Dry Blowout to Pool-Slick Wet (2×2)', 'BEFORE: Full buoyant sunlit dry resort waves.', 'PROCESS: Stepping cleanly beneath shimmering infinity surface.', 'TRANSITION: Pushing soaked dark ribbons smoothly backward.', 'AFTER: High-gloss editorial wet-look glistening.')
      ],
      "🎞️ 1×3 Expanded Triptychs": [
        makeTrip('tf_t_long_snip_bob', 'Long → Snip → Bob (1×3)', 'BEFORE: Plain long straight baseline length.', 'MID: Clean decisive blunt scissor slice.', 'AFTER: Bouncy fresh chin-length French bob.'),
        makeTrip('tf_t_flat_cut_bounce', 'Flat → Layer → Bounce (1×3)', 'BEFORE: Flat heavy single-length hair.', 'MID: Elevated angled crown layering pass.', 'AFTER: Voluminous airy butterfly blowout.'),
        makeTrip('tf_t_bare_prep_glam', 'Bare → Prep → Glam (1×3)', 'BEFORE: Fresh cleansed bare morning face.', 'MID: Soft blending blush & luminous highlight.', 'AFTER: Polished radiant full-glam portrait.'),
        makeTrip('tf_t_wet_brush_glass', 'Wet → Brush → Glass (1×3)', 'BEFORE: Saturated wet hair combed straight.', 'MID: Round-brush tension blow-dry airflow.', 'AFTER: Mirror-gloss sleek glass hair swing.'),
        makeTrip('tf_t_hoodie_dress_out', 'Hoodie → Dress → Out (1×3)', 'BEFORE: Relaxed oversized morning lounge hoodie.', 'MID: Adjusting delicate evening slip neckline.', 'AFTER: Radiant dressed-up midnight hero shot.'),
        makeTrip('tf_t_dull_tint_shine', 'Dull → Tint → Shine (1×3)', 'BEFORE: Muted flat uncolored base tone.', 'MID: Hand-painting rich copper/honey gloss.', 'AFTER: Sun-kissed gleaming dimensional color.'),
        makeTrip('tf_t_plain_liner_bold', 'Plain → Wing → Bold (1×3)', 'BEFORE: Minimal calm natural bare lids.', 'MID: Sharp espresso kitten wing precision.', 'AFTER: Magnetic finished look holding lens.'),
        makeTrip('tf_t_curly_press_sleek', 'Curls → Press → Sleek (1×3)', 'BEFORE: Lush bouncy natural spiral curls.', 'MID: Smooth flat-iron tension press glide.', 'AFTER: Silky glassy straight editorial look.'),
        makeTrip('tf_t_straight_curl_vol', 'Straight → Curl → Vol (1×3)', 'BEFORE: Pin-straight sleek everyday length.', 'MID: Wrapped hot-roller coils cooling.', 'AFTER: Plump voluminous wave bounce.'),
        makeTrip('tf_t_morning_coffee_poise', 'Wake → Coffee → Poise (1×3)', 'BEFORE: Sleepy tousled sunlit bedhead.', 'MID: Fresh washed robe coffee pause.', 'AFTER: Crisp tailored polished confidence.'),
        makeTrip('tf_t_casual_saree_glow', 'Casual → Drape → Glow (1×3)', 'BEFORE: Simple everyday cotton tee look.', 'MID: Pleating flowing satin saree carefully.', 'AFTER: Radiant festive saree portrait.'),
        makeTrip('tf_t_before_turn_after', 'Before → Turn → After (1×3)', 'BEFORE: Neutral front baseline shot.', 'MID: Dynamic mid-makeover motion turn.', 'AFTER: Dramatic glowing finished hero frame.')
      ],
      "🎞️ 2×3 Expanded Contact Rolls": [
        makeSix('tf_6_big_chop', '6-Panel Big Chop Journey (2×3)', ['BEFORE: Long waist-length baseline.', 'Consult tying clean section band.', 'Bold decisive shear cut release.', 'Precision nape & jaw tailoring.', 'Towel-free blow-dry bounce.', 'AFTER: Radiant fresh short reveal.']),
        makeSix('tf_6_bridal_glowup', '6-Panel Bridal Glow-Up Sheet (2×3)', ['BEFORE: Bare cleansed morning robe.', 'Hydrating under-eye gel prep.', 'Luminous soft bridal makeup.', 'Setting soft pinned updo waves.', 'Adjusting delicate veil & gold.', 'AFTER: Timeless bridal portrait.']),
        makeSix('tf_6_color_melt', '6-Panel Hair Color Melt (2×3)', ['BEFORE: Flat dark natural base.', 'Hand-painting ribbon highlights.', 'Checking processing lift tone.', 'Basin toning gloss rinse.', 'Blow-dry revealing soft shine.', 'AFTER: Sun-lit dimensional waves.']),
        makeSix('tf_6_wet_glass', '6-Panel Wet-to-Glass Roll (2×3)', ['BEFORE: Soaked heavy basin hair.', 'Microfiber gentle towel squeeze.', 'Comb tension smoothing straight.', 'Direct concentrator silk press.', 'Flat-iron mirror-shine seal.', 'AFTER: Liquid glass hair reveal.']),
        makeSix('tf_6_wardrobe_swap', '6-Panel Wardrobe Swap Sheet (2×3)', ['BEFORE: Cozy plain cotton tee.', 'Slipping into tailored trousers.', 'Adding structured dark blazer.', 'Fastening delicate chain clasp.', 'Brushing polished glossy hair.', 'AFTER: Quiet-luxury hero frame.']),
        makeSix('tf_6_90s_evolution', '6-Panel 90s Blowout Evolution (2×3)', ['BEFORE: Flat straight unstyled.', 'Slicing soft face-frame layers.', 'Round-brush crown root lift.', 'Setting plush Velcro rollers.', 'Dropping rollers with bounce.', 'AFTER: Lush bouncy 90s blowout.']),
        makeSix('tf_6_skincare_reset', '6-Panel Skincare Reset Arc (2×3)', ['BEFORE: Tired morning dry skin.', 'Silky cleansing oil melt.', 'Steaming warm herbal towel.', 'Gua sha sculpted jaw glide.', 'Dropping dewy serum glow.', 'AFTER: Plump glass-skin portrait.']),
        makeSix('tf_6_day_to_night', '6-Panel Day-to-Night Roll (2×3)', ['BEFORE: Casual daytime office shirt.', 'Unpinning work bun loose.', 'Smoking espresso eye crease.', 'Deep berry blurred lip stain.', 'Slipping on sleek leather coat.', 'AFTER: After-dark confident wink.']),
        makeSix('tf_6_curly_sculpt', '6-Panel Curly Sculpt Arc (2×3)', ['BEFORE: Unshaped heavy curls.', 'Dry curl-by-curl carving.', 'Hydrating mist & cream scrunch.', 'Diffuser bowl upward lift.', 'Oil gloss breaking cast.', 'AFTER: Bouncy sculpted halo.']),
        makeSix('tf_6_editorial_makeover', '6-Panel Editorial Makeover (2×3)', ['BEFORE: Clean neutral baseline.', 'Cutting sharp framed silhouette.', 'Polishing fresh glowing complexion.', 'Swapping bold tailored look.', '3/4 angle lighting proof.', 'AFTER: Magazine-cover final frame.'])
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

  const HAIR_COLLAGE_RE = /\b(?:haircut|salon|barber|cape|clipper|scissor|shears|razor|shave|hair\s*cut|big\s*chop|bangs\s*(?:trim|cut|refresh)|fade|undercut|taper|champi|trim\b|buzz|fringe\s*(?:trim|cut))\b/i;

  function isHairCuttingText(text) {
    return HAIR_COLLAGE_RE.test(String(text || ''));
  }

  function isHairRelatedPack(studio, packKey) {
    if (studio === 'salon') return true;
    const pack = STUDIO_COLLAGE_PACKS[studio]?.[packKey];
    if (!pack) return false;
    return isHairCuttingText([pack.cat, pack.label, ...(pack.panels || [])].join(' '));
  }

  function stripCapeProse(text) {
    if (!text) return text;
    return String(text)
      .replace(/,?\s*(?:draped|wrapped|shielded)\s+(?:in|under|beneath|with)\s+(?:a|an|the)?\s*[^,.;]*\b(?:cape|drape|bib|apron|paper\s+(?:collar|neck)\s+strip)\b[^,.;]*/gi, '')
      .replace(/,?\s*(?:over|above|with)\s+(?:a|an|the)?\s*(?:crisp\s+)?(?:white\s+)?(?:sanitary\s+)?(?:cr[eê]pe\s+)?paper\s+(?:collar|neck)\s+strip/gi, '')
      .replace(/\bbeneath\s+the\s+draped\s+(?:cutting|salon|barber)\s+cape\b/gi, 'in her uncovered selected clothes')
      .replace(/\b(?:draped|clean|closed|snapped|fastened|silky|black|charcoal|pinstriped|vintage|frosted|translucent)\s+(?:(?:salon|barber|cutting|shampoo|vinyl|nylon|hair\s*prep)\s+)*cape\b(?:\s+shoulders?)?/gi, 'selected clothes')
      .replace(/\b(?:salon|barber|cutting|shampoo|vinyl|nylon|hair\s*prep)\s+cape\b(?:\s+shoulders?)?/gi, 'selected clothes')
      .replace(/\bcape\b(?:\s+shoulders?)?/gi, 'selected clothes')
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+([,.;:])/g, '$1')
      .trim();
  }

  function getCapeToggleClause(noCape, outfitDesc, standing = false) {
    if (!noCape) return '';
    const clothes = String(outfitDesc || 'her chosen outfit').trim().replace(/\.$/, '');
    const accumZones = standing
      ? 'shoulders, upper chest, collar/neckline, sleeves, front torso, and waist/hem'
      : 'shoulders, upper chest, collar/neckline, sleeves, front torso, and lap folds';
    return `CUTTING CAPE OFF — CUT HAIR ON SELECTED CLOTHES: Strictly ZERO cutting cape, salon gown, barber drape, protective bib, shoulder towel shield, or paper neck strip anywhere in frame. The subject wears her selected clothes directly and completely uncovered (${clothes}). Freshly cut hair clippings, snipped ends, and fine fallen strands visibly accumulate and cling realistically across the ${accumZones} of the selected clothes, building up naturally as cutting progresses.`;
  }

  function getCapeToggleNegatives(noCape) {
    return noCape
      ? ['cutting cape', 'salon cape', 'barber cape', 'shampoo cape', 'vinyl cape', 'nylon cape', 'plastic cape', 'paper neck strip', 'sanitary neck strip', 'protective bib', 'drape sheet over shoulders', 'clean hair-free clothes', 'spotless shoulders with zero cut hair']
      : [];
  }

  function getPostureClause(standing = false) {
    return standing
      ? 'POSTURE LOCK (STANDING): The subject is standing upright throughout — natural grounded standing stance on both feet with relaxed weight distribution, NO salon chair, barber chair, stool, bench, or seated pose.'
      : 'POSTURE LOCK (SEATED / SITTING): The subject is seated (sitting) comfortably throughout — natural relaxed seated posture on an appropriate chair, stool, bench, or seat for the scene, NO standing pose.';
  }

  function getPostureNegatives(standing = false) {
    return standing
      ? ['seated client', 'sitting in a salon chair', 'sitting down', 'salon chair', 'barber chair', 'hydraulic chair', 'stool', 'seated pose', 'chair backrest', 'chair armrests']
      : ['standing client', 'standing pose', 'standing haircut', 'upright standing stance'];
  }

  function adaptTextForPosture(text, mode) {
    if (!text || (mode !== 'standing' && mode !== 'sitting')) return text;
    let out = String(text);
    if (mode === 'standing') {
      out = out
        // Basin/wash station safe phrasing (avoid standing inside a sink)
        .replace(/\breclined(?:\s+comfortably|\s+peacefully|\s+calmly)?\s+(?:over|at)\s+(?:the\s+)?(?:porcelain\s+|ceramic\s+)?(?:shampoo\s+basin|washbasin|wash\s+basin|backwash\s+basin)\b/gi, 'standing leaning slightly back at the elevated washbasin')
        // Full seated phrases with venue/seat nouns
        .replace(/\b(?:seated|sitting|perched|settled)\s+(?:calmly\s+|comfortably\s+|upright\s+|squarely\s+|casually\s+|quietly\s+|still\s+|sideways\s+)?(?:in|on|at)\s+(?:the\s+|a\s+)?(?:low-profile\s+|low\s+|backless\s+|tall\s+|padded\s+|black\s+|leather\s+|chrome\s+|hydraulic\s+|vintage\s+|rolling\s+|salon\s+|barber\s+|styling\s+|swivel\s+|vanity\s+|tattoo\s+|examination\s+)*(?:Belmont\s+)?(?:chair|stool|bench)(?:\s+with\s+smooth\s+casters[^.;,]*)?/gi, 'standing upright beside the station')
        .replace(/\b(?:seated|sitting|perched)\s+sideways\b/gi, 'standing angled sideways')
        .replace(/\b(?:vintage |classic chrome |antique )?(?:Belmont\s+)?hydraulic(?:\s+Belmont|\s+barber)?\s+chair|black leather (?:hydraulic |salon )?styling chair|Belmont chair|tall styling chair|low backless (?:salon )?(?:cutting )?stool|low backless stool|cutting stool|barber chair|salon chair|styling chair|hydraulic chair|vanity chair|tattoo chair|swivel stool|rolling stool|backless stool\b/gi, 'open standing floor space beside the station')
        .replace(/\b(?:hydraulic\s+pump\s+lever|chair\s+height|stool\s+frame|stool\s+rim|chair\s+armrests?|leather\s+armrests?|chrome\s+(?:leather\s+)?armrests?|armrests?|chair\s+back(?:rest)?|tufted\s+Belmont\s+leather\s+headrest|padded\s+leather\s+headrest|crescent\s+headrest|headrest|metal\s+footrest|footrest|chrome\s+foot-?ring)\b/gi, 'open standing space')
        .replace(/\b(?:feet\s+flat\s+on\s+the\s+open\s+standing\s+space|ankles\s+crossed\s+on\s+the\s+open\s+standing\s+space|ankles\s+hooked\s+gracefully\s+around\s+the\s+open\s+standing\s+space)\b/gi, 'both feet planted naturally on the floor')
        .replace(/\b(?:in|on)\s+her\s+(?:draped\s+)?lap\b/gi, 'along her front waist and torso')
        .replace(/\blap\s+folds\b/gi, 'front torso and waist/hem folds')
        .replace(/\bshoulders,?\s*chest,?\s*and\s*lap\b/gi, 'shoulders, chest, sleeves, and front hem')
        .replace(/\bshoulders\s+and\s+lap\b/gi, 'shoulders, front torso, and waist/hem')
        .replace(/\bsitting\s+down\b/gi, 'standing upright')
        .replace(/\bin-chair\s+consultation\b/gi, 'standing consultation')
        .replace(/\bseated\s+client\b/gi, 'standing client')
        .replace(/\bseated\s+pose\b/gi, 'standing pose')
        .replace(/\b(?:seated|standing)\s+or\s+reclined\b/gi, 'standing')
        .replace(/\b(?:seated|perched)\s+upright\b/gi, 'standing upright')
        .replace(/\b(?:seated|perched)\b/gi, 'standing')
        .replace(/\bchair\s+posture\b/gi, 'standing posture')
        .replace(/\bposture\s+on\s+(?:the\s+)?(?:stool|chair)\b/gi, 'standing posture');
    } else {
      out = out
        .replace(/\bstanding\s+(?:upright|tall|calmly|casually|quietly)?\s*(?:alone\s+)?(?:on\s+the\s+open\s+(?:salon\s+)?floor(?:\s*\/\s*rubber\s+anti-fatigue\s+barber\s+mat)?|beside\s+the\s+station|on\s+(?:a|the)\s+rubber\s+anti-fatigue\s+barber\s+mat)\b/gi, 'seated comfortably in the chair/seat')
        .replace(/\bzero\s+chair\s+or\s+stool(?:\s+in\s+frame)?\b/gi, 'comfortably seated in a chair or stool')
        .replace(/\bstanding\s+client\b/gi, 'seated client')
        .replace(/\bstanding\s+pose\b/gi, 'seated pose')
        .replace(/\bstanding\s+haircut\b/gi, 'seated haircut')
        .replace(/\bupright\s+standing\s+stance\b/gi, 'relaxed seated posture')
        .replace(/\bgrounded\s+standing\s+stance\b/gi, 'relaxed seated posture')
        .replace(/\bboth\s+feet\s+planted\s+(?:naturally\s+)?on\s+the\s+floor\b/gi, 'relaxed seated posture with comfortable leg alignment')
        .replace(/\bhanging\s+straight\s+down\s+past\s+the\s+waist\/knees\s+while\s+standing\b/gi, 'draped cleanly across chest, torso, and lap while seated')
        .replace(/\bstanding\s+upright\b/gi, 'seated comfortably')
        .replace(/\bfront\s+torso,\s*sleeves,\s*and\s*waist\/hem\b/gi, 'shoulders, front torso, and lap');
    }
    return out.replace(/ {2,}/g, ' ');
  }

  function applyPostureToPrompt(fullText, mode) {
    if (!fullText || (mode !== 'standing' && mode !== 'sitting')) return fullText;
    const isStanding = (mode === 'standing');
    const negs = getPostureNegatives(isStanding);
    const lockLine = getPostureClause(isStanding);
    const hasGlobalLock = /POSTURE LOCK \((?:STANDING|SEATED)/i.test(fullText);

    // Split line-by-line so multi-shot packs (Storyboard) adapt EVERY shot's positive prose
    // while leaving EVERY negative bullet untouched and appending posture negatives to every AVOID block.
    const lines = String(fullText).split('\n');
    const out = [];
    let inNeg = false;
    let sawNeg = false;
    let negBuf = [];
    let lockAdded = hasGlobalLock;

    const flushNeg = () => {
      const low = negBuf.join('\n').toLowerCase();
      negBuf.forEach(l => out.push(l));
      negs.forEach(n => {
        if (!low.includes(n.toLowerCase())) out.push('• ' + n);
      });
      negBuf = [];
      inNeg = false;
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^[ \t]*(?:AVOID \/ NEGATIVE GUIDANCE:?|Avoid:)[ \t]*$/i.test(line)) {
        if (inNeg) flushNeg();
        if (!lockAdded) {
          out.push(lockLine, '');
          lockAdded = true;
        }
        sawNeg = true;
        inNeg = true;
        out.push(line);
        continue;
      }
      if (inNeg) {
        if (/^[ \t]*-{8,}[ \t]*$/.test(line) || /^[ \t]*(?:OUTPUT INSTRUCTIONS|OUTPUT|COLOR HARMONY|FINAL FACE-NOVELTY CHECK:|REFERENCE-IMAGE EDIT|AI-GENERATED FACE|Shot \d+)\b/.test(line)) {
          flushNeg();
          out.push(adaptTextForPosture(line, mode));
        } else if (line.trim() === '' && i + 1 < lines.length && /^[ \t]*-{8,}/.test(lines[i + 1])) {
          flushNeg();
          out.push('');
        } else {
          negBuf.push(line);
        }
      } else {
        out.push(adaptTextForPosture(line, mode));
      }
    }
    if (inNeg) flushNeg();
    if (!sawNeg) {
      if (!lockAdded) out.push('', lockLine);
      out.push('', 'AVOID / NEGATIVE GUIDANCE', ...negs.map(n => '• ' + n));
    }
    return out.join('\n');
  }

  function getHairPanelDirection(idx, total, opts = {}) {
    const { isConcealed = false, veilTier = 'auto', noMirror = false, sceneText = '' } = opts;
    if (isConcealed || veilTier === '80_85' || veilTier === '95_100') return '';
    const isBasin = /shampoo basin|washbasin|backwash basin|reclined.*basin/i.test(sceneText || '');
    if (isBasin) {
      return (veilTier === '40_45' || veilTier === '50' || veilTier === '65_70')
        ? 'Facing & acting: relaxed reclined jawline angle, calm softened brow, serene resting composure.'
        : 'Facing & acting: relaxed reclined 3/4 side view showing face clearly above the basin rim, soft brows, eyes comfortably closed or drifting serenely with calm neutral lips.';
    }
    const isPartialVeil = (veilTier === '40_45' || veilTier === '50' || veilTier === '65_70');
    if (isPartialVeil) {
      const partial = total === 3
        ? ['3/4-front camera side, chin level, calm resting poise', '45° side-front angle keeping jaw & cheek visible beside hands, slight head tilt', '3/4-front closing angle, chin lifted slightly, soft closed-lip half-smile']
        : total === 6
          ? ['3/4-front opening angle, chin level, calm resting poise', 'soft front-angled view, subtle head tilt, relaxed composure', '45° side-front angle beside active hands, calm focused jaw line', 'crisp 75–90° profile highlighting jawline and cut perimeter', 'elevated 3/4 check angle catching hair motion and contour', 'natural 3/4-front closing angle, chin lifted slightly, soft half-smile']
          : ['3/4-front eye-level camera side, chin level, calm resting poise', '45° side-front angle keeping cheek & jawline clear beside hands, slight head tilt', 'crisp 60–90° profile tracing jawline and cut perimeter, relaxed mouth', 'natural 3/4-front reveal, chin lifted slightly, subtle unforced half-smile'];
      return `Facing & acting: ${partial[idx % partial.length]}.`;
    }
    const revealVerb = noMirror ? '3/4-front facing toward the lens' : '3/4-front mirror/lens reveal';
    const cues = total === 3
      ? [
          '3/4-front eye-level camera side, chin level, calm expectant eye-line and relaxed neutral closed-lip composure',
          '45° side-front angle keeping her face clearly visible alongside hands/tools, slight natural head tilt, attentive gaze drifting softly toward the mirror or blade work',
          `natural ${revealVerb}, chin lifted ~10°, subtle unforced closed-lip half-smile with warm genuine eyes (zero forced stock grin)`
        ]
      : total === 6
        ? [
            'relaxed 3/4-front opening angle, face oriented cleanly toward the camera side, chin level, calm curious eye-line, neutral closed lips',
            'soft front-angled view during prep/sectioning, subtle head tilt, relaxed brow and quiet candid stillness',
            '45° side-front action framing keeping her face clearly visible beside active hands/tools, gaze tracking movement naturally',
            'crisp 75–90° side-profile close-up tracing jawline and cut perimeter cleanly, calm resting expression',
            'slightly elevated 3/4 check angle catching hair movement and facial contour, soft natural parted-lip candid reaction',
            `confident natural ${revealVerb}, chin lifted softly, unforced half-smile with authentic cheek warmth (zero stiff grin)`
          ]
        : [
            '3/4-front eye-level camera side, face clearly oriented toward the camera side, chin level, calm expectant gaze, relaxed brow, neutral closed-lip composure',
            '45° side-front angle keeping her face clearly visible alongside hands/tools, slight natural head tilt, attentive candid gaze drifting subtly sideways toward the mirror or blade work',
            'crisp 60–90° side-profile angle tracing jawline, cheek, and cut perimeter cleanly, relaxed mouth, serene focused poise',
            `natural ${revealVerb}, chin lifted ~10°, subtle unforced half-smile with authentic cheek softness (zero stiff grin or dead stare)`
          ];
    return `Facing & acting: ${cues[idx % cues.length]}.`;
  }

  function getCollageActingRule(isConcealed = false) {
    if (isConcealed) return '';
    return 'PER-PANEL FACING & ACTING: Follow each panel\'s distinct camera side, head orientation, eye-line, and candid micro-expression above—do not lock one static mugshot pose, repeat the same expression across panels, or turn her face away unnecessarily.';
  }

  function getHaircutCraftBlueprint(haircutName, haircutDesc) {
    const blob = `${haircutName || ''} ${haircutDesc || ''}`.toLowerCase();
    const label = String(haircutName || 'selected haircut').trim();
    if (/\bhime\b/.test(blob)) {
      return {
        key: 'hime',
        prep: `dual-zone Hime parting isolating straight cheek-length sidelocks from uninterrupted long back length (${label})`,
        cut: 'razor-horizontal laser-blunt sidelock chop strictly at jawline/cheek level contrasted against untouched long straight rear cascade',
        style: 'glass-sleek flat-iron pass aligning crisp cheek blocks parallel to cheekbones',
        reveal: 'sharp graphic dual-tier Hime sidelocks framing cheeks against full long back length',
        visibility: 'all long rear length brushed neatly behind both shoulders and out of the cheek zone while ONLY the isolated straight front sidelocks hang forward cleanly over the cheekbones/jaw so the blunt horizontal cut line is 100% unobstructed'
      };
    }
    if (/\b(?:temple|burst fade|c-cup|sideburn|ear-level)\b/.test(blob)) {
      return {
        key: 'fade_undercut',
        prep: `lifting and clipping ALL upper, crown, and side-panel hair high and BACK away from the temple and ear with alligator clamps (${label})`,
        cut: 'graduated #0→#1→#2 clipper-guard blend climbing smoothly into temple C-cup and nape taper, leaving a distinct shadowed fade transition',
        style: 'fine zero-gap T-blade hairline crisp-up along temples, ear arches, and neck perimeter',
        reveal: 'razor-sharp seamless skin-to-length fade gradient and crisp clean neckline/temple geometry',
        visibility: 'long top and side hair pulled tightly UP and BACK off the face and pinned clear behind the crown, with the barber gently folding the top of the ear forward/down—exposing 100% of bare temple skin, C-cup corner, and fade transition to the lens (zero stray hair falling over the temple)'
      };
    }
    if (/\b(?:nape|triangle|lotus|hidden undercut|under-layer|underside)\b/.test(blob)) {
      return {
        key: 'fade_undercut',
        prep: `gathering 100% of upper and mid-back hair high on top of the crown, clamping tightly with large alligator/duckbill clips (${label})`,
        cut: 'graduated #0→#1→#2 clipper-guard blend (or crisp etched geometric undercut) carved cleanly across the lower nape up to the occipital bone',
        style: 'fine zero-gap T-blade hairline crisp-up outlining the exact lower nape shape and behind-ear corners',
        reveal: 'razor-sharp clean nape undercut/taper exposed neatly beneath the lifted upper hair curtain',
        visibility: 'ALL long upper hair gathered cleanly HIGH on top of the head and clamped securely out of the way, head tilted forward with chin dipped toward chest—keeping 100% of the bare nape, occipital line, and cut perimeter completely uncovered (zero loose strands hanging over the nape)'
      };
    }
    if (/\b(?:buzz|skin fade|drop fade|taper fade|clipper taper|undercut|induction)\b/.test(blob)) {
      return {
        key: 'fade_undercut',
        prep: `clipping overhanging top hair high and pulling side panels cleanly back with alligator clamps to isolate the crisp fade/undercut baseline (${label})`,
        cut: 'graduated #0→#1→#2 clipper-guard blend climbing smoothly into temple C-cup and nape taper, leaving a distinct shadowed fade transition',
        style: 'fine zero-gap T-blade hairline crisp-up along temples, ear arches, and neck perimeter',
        reveal: 'razor-sharp seamless skin-to-length fade gradient and crisp clean neckline/temple geometry',
        visibility: 'longer upper/top hair pinned tightly UP and AWAY from the active fade zone, bare temple/side/nape skin kept 100% visible with zero loose overhanging strands hiding the transition line, and ear folded gently forward when outlining around it'
      };
    }
    if (/\b(?:pixie|bixie|mixie|gar[çc]onne|gamine crop|boyish crop|swept-back crop|face-framing crop|short side-part crop|short textured crop)\b/.test(blob)) {
      return {
        key: 'pixie_bixie',
        prep: `isolating crown height from close-tapered sides and nape around the ears (${label})`,
        cut: 'scissor-over-comb tapering hugging the ears and nape tightly, followed by elevated crown point-cutting for choppy airy lift',
        style: 'fingertip matte texture molding separating wispy temple points and lifted crown pieces',
        reveal: 'sculpted close-cropped nape and ears contrasting cleanly against feathery lifted crown texture',
        visibility: 'side strands combed cleanly around and off the ear arch with head angled slightly opposite the blade so the tapered ear outline, temple point, and cropped nape stay 100% unobstructed'
      };
    }
    if (/\b(?:wolf|shag|mullet|kitty cut)\b/.test(blob)) {
      return {
        key: 'wolf_shag',
        prep: `radial crown-to-nape sectioning establishing heavy weight removal zones around cheeks and upper crown (${label})`,
        cut: 'high 90°–135° crown elevation with shattered point-cutting/feather-razor carving choppy cheekbone layers and wispy debulked ends',
        style: 'diffused finger-scrunch lift maximizing messy rock-editorial crown volume and outward-kicked tendrils',
        reveal: 'shattered multi-tier face-framing layers tapering cleanly into airy wispy wolf/shag tails',
        visibility: 'back bulk pinned loosely behind shoulders while active front face-framing cheek layers are drawn cleanly forward and crown ribbons lifted straight up away from the scalp so both the elevated step layers and razor/shear cut line stand visibly separated'
      };
    }
    if (/\b(?:butterfly)\b/.test(blob)) {
      return {
        key: 'butterfly',
        prep: `two-tier Butterfly mapping separating front cheekbone-to-collarbone wing panels from lower long length (${label})`,
        cut: 'front wing sections over-directed forward toward the nose bridge and cut at a steep 45° diagonal angle; crown lifted 180° overhead for airy bounce',
        style: 'large ceramic round-brush wrap rolling front wings smoothly AWAY from the face for swept bouncy dimension',
        reveal: 'distinct lifted cheekbone wings cascading seamlessly into airy voluminous long butterfly layers',
        visibility: 'long rear length swept cleanly behind both shoulders and clipped inactive while ONLY the isolated front wing section is combed smoothly forward past the cheek/nose so the steep 45° diagonal cut angle is clearly visible'
      };
    }
    if (/\b(?:asymmetric)\b/.test(blob)) {
      return {
        key: 'asymmetric',
        prep: `off-center parting establishing deliberate longer-left vs. shorter-right diagonal A-line guide (${label})`,
        cut: 'steep diagonal forward graduation keeping one front corner visibly longer along the collarbone while the opposite side hugs the jaw',
        style: 'sleek directional tension wrap emphasizing the sharp asymmetrical front bias',
        reveal: 'crisp unmistakable asymmetric silhouette with one angled longer corner contrasting against the clean short side',
        visibility: 'shorter side tucked cleanly back behind its ear to expose the jaw cut while the longer diagonal front corner falls visibly forward across the collarbone—clearly contrasting left vs. right length in frame'
      };
    }
    if (/\b(?:french bob|italian bob|micro bob|blunt bob|chin-length bob|chin-grazing|box bob|pageboy|wedge bob|rounded bob)\b/.test(blob)) {
      return {
        key: 'short_bob',
        prep: `low nape-to-crown horizontal subsections setting a strict 0° zero-elevation jawline/chin guide-line (${label})`,
        cut: 'crisp club-cut horizontal shear pass right at chin/jawline level with subtle internal undercut bevel so ends curve inward cleanly',
        style: 'boar-bristle round-brush C-curve beveling thick glossy bob ends softly inward along the jawline',
        reveal: 'sharp cohesive chin-hugging bob perimeter showing thick even weight and clean bare neck below',
        visibility: 'upper crown layers clipped horizontally up above the working perimeter while the lower combed ribbon falls flat straight at 0° over bare neck skin (chin held level/slightly tucked), showing the crisp horizontal chin-level cut line unmistakably'
      };
    }
    if (/\b(?:jellyfish)\b/.test(blob)) {
      return {
        key: 'jellyfish',
        prep: `high horizontal ear-level horseshoe parting separating the upper round bob shell from long straight under-length (${label})`,
        cut: 'crisp 0° club-cut upper bob ring framing cheeks cleanly while leaving the lower back cascade untouched and dramatically longer',
        style: 'rounded brush bevel on the upper dome contrasted against sleek straight lower lengths',
        reveal: 'unmistakable two-tier jellyfish silhouette: sculpted upper bob cap over flowing long bottom lengths',
        visibility: 'long straight under-layer draped cleanly behind both shoulders while the rounded upper bob shell hangs isolated forward around the cheeks so BOTH distinct length tiers are unmistakably readable'
      };
    }
    if (/\b(?:octopus)\b/.test(blob)) {
      return {
        key: 'octopus',
        prep: `heavy crown-weighted horseshoe sectioning dividing high rounded top bulk from wispy thinned perimeter tails (${label})`,
        cut: 'high 135°–180° crown elevation sculpting rounded upper volume while aggressively feather-razor thinning lower tentacle ends',
        style: 'flipped round-brush volume at the crown tapering cleanly into airy splayed wispy ends',
        reveal: 'dramatic voluminous rounded crown flaring into lightweight feathered octopus tail layers',
        visibility: 'upper rounded dome bulk lifted cleanly above clipped lower sections during crown cutting, then released straight down over shoulders to clearly contrast dense rounded crown volume against ultra-thin wispy tails'
      };
    }
    if (/\b(?:hush cut|tassel cut)\b/.test(blob)) {
      return {
        key: /\btassel\b/.test(blob) ? 'tassel_bob' : 'hush_cut',
        prep: /\btassel\b/.test(blob)
          ? `crisp horizontal nape subsections combed flat at 0° natural fall with zero lift (${label})`
          : `soft radial crown-to-cheek parting mapping airy internal lightness without harsh step lines (${label})`,
        cut: /\btassel\b/.test(blob)
          ? 'razor-sharp blunt chin/collarbone perimeter chop followed by ultra-fine vertical tip point-cutting so ends hang crisp like silk tassels'
          : 'delicate low-tension dry/damp slide-cutting and feathered internal point-cutting sculpting barely-there whisper layers around cheekbones',
        style: /\btassel\b/.test(blob)
          ? 'flat-iron vertical glide locking razor-straight sleek tassel edge alignment'
          : 'lightweight air-flow brush sweep giving effortless translucent movement around the jaw',
        reveal: /\btassel\b/.test(blob)
          ? 'sharp ultra-clean linear tassel-bob edge resting crisp and straight with zero bulky curve'
          : 'soft diffused Korean hush silhouette with whisper-light airy face framing and natural flow',
        visibility: /\btassel\b/.test(blob)
          ? 'inactive upper tiers clipped flat upward while the razor-straight lower perimeter combs straight down over contrasting bare neck/clothes so the exact linear tassel edge stands crisp'
          : 'rear bulk tucked cleanly behind shoulders while delicate cheekbone strands pull gently forward in clear sidelight so whisper-soft slide-cut layers read cleanly'
      };
    }
    if (/\b(?:french twist|slicked[- ]?back|wet[- ]?look|half[- ]?up|pinned[- ]?back|twisted half|braided crown)\b/.test(blob)) {
      return {
        key: 'styled_updo',
        prep: `clean directional hairline comb-back and upper-half anchor pinning separating loose lengths where requested (${label})`,
        cut: 'precision securing with hidden pins/twist tension plus light micro-dusting strictly on exposed trailing ends only',
        style: 'fine-tooth tail-comb smoothing sculptural crown contour and polishing delicate temple baby hairs',
        reveal: `refined secured ${label} silhouette showing clean hairline symmetry and sculpted crown tension`,
        visibility: 'all sides combed taut back away from temples and forehead toward the anchor point, clearly exposing the full hairline, ears, and sculpted twist/pin tension'
      };
    }
    if (/\b(?:glass hair|sleek straight|silk press)\b/.test(blob)) {
      return {
        key: 'glass_sleek',
        prep: `razor-straight precision parting dividing damp hair into ultra-thin horizontal flat-iron/press subsections (${label})`,
        cut: 'zero-elevation blunt perimeter clean-up ensuring every strand terminates on one exact crisp horizontal plane',
        style: 'tight tension chase-comb paired with slow single-pass flat-iron polishing for mirror-reflective glass sheen',
        reveal: 'liquid-gloss razor-straight glass hair silhouette with razor-even perimeter reflection',
        visibility: 'upper hair clipped cleanly upward while ONLY one paper-thin horizontal curtain combs straight down flat against the neck/back so the razor-even edge and mirror sheen stay unobstructed'
      };
    }
    if (/\b(?:blowout|bombshell|90s blowout|polished blowout)\b/.test(blob)) {
      return {
        key: 'blowout_volume',
        prep: `brick-pattern crown sectioning creating generous lift zones and wide face-framing curtain panels (${label})`,
        cut: 'long rounded C-curve face-framing layers angled smoothly from cheekbone down to chest with soft internal bounce layering',
        style: 'large thermal round-brush rolling crown sections backward and pinning warm Velcro rollers for bouncy root lift',
        reveal: 'lush bouncy salon blowout with dramatic rounded root volume and glossy curved sweeping ends',
        visibility: 'non-working quadrants held neatly away in large clips/Velcro rollers while the active crown/front panel pulls smoothly UP and BACK over the round brush so root lift and curved tension are fully readable'
      };
    }
    if (/\b(?:rachel|feather cut|feathered|dramatic flip|swoopy|flipped[- ]?out)\b/.test(blob)) {
      return {
        key: 'feathered_layers',
        prep: `diagonal forward face-framing sections aligned from brow corner to collarbone with crisp off-center/side parting (${label})`,
        cut: 'steep 45°–90° over-directed layering carved with feathered slide-cutting so stacked cheek pieces kick outward effortlessly',
        style: 'round brush rolled firmly OUTWARD at cheekbones and ends to accentuate crisp feathered wing flips',
        reveal: 'layered feathered silhouette with distinctive outward-flipped cheekbones and airy stepped movement',
        visibility: 'back length swept behind shoulders while active cheek-level diagonal panels are pulled forward cleanly in front of the ear so the feathered outward kick and stepped layers stand clearly visible'
      };
    }
    if (/\b(?:hollywood|retro brushed|mermaid wave|beach wave|air[- ]?dried|waves?\b|wavy)\b/.test(blob)) {
      return {
        key: 'waves_texture',
        prep: `wide clean horizontal wave sections preserving natural bend pattern without flattening mid-length elasticity (${label})`,
        cut: 'long soft-blended perimeter trimming and delicate internal slide-cutting so waves stack fluidly without pyramid bulk',
        style: 'wide-barrel sculpting / boar-bristle wave brushing (or diffused air-dry scrunch) setting cohesive glossy S-curves',
        reveal: 'effortless cohesive flowing wave silhouette with gleaming sculpted S-curves and airy soft ends',
        visibility: 'inactive wave tiers clipped gently aside without crushing the S-bend while the active section lifts lightly away from the shoulder showing clear wave curve alignment'
      };
    }
    if (/\b(?:bob)\b/.test(blob)) {
      return {
        key: 'bob_general',
        prep: `clean nape-to-crown horizontal subsections setting a crisp level jaw-to-shoulder bob baseline (${label})`,
        cut: 'precision horizontal perimeter shear pass with subtle internal graduation and tailored face-framing cheek detail',
        style: 'round-brush smoothing sculpting soft rounded bevel and airy controlled bob movement',
        reveal: `balanced sculpted ${label} silhouette showing clean even weight and fresh jawline/neck framing`,
        visibility: 'upper crown hair clipped neatly upward while the active horizontal bob perimeter lies flat straight down over bare neck/shoulders so the level jaw-to-shoulder line reads clearly'
      };
    }
    if (/\b(?:curtain bang|curtain fringe|curtain layer|birkin bang|wispy fringe|side[- ]?swept fringe|side[- ]?swept bang|side[- ]?swept|french[- ]?girl fringe|curtain[- ]?parted)\b/.test(blob)) {
      return {
        key: 'curtain_bangs',
        prep: `crisp triangular center-crown fringe parting combed smoothly forward over the bridge of the nose (${label})`,
        cut: 'pinched 180° center twist-cut angling softly longer toward cheekbones so center skims brows/eyes while wings flare outward',
        style: 'small round brush rolling fringe gently backward away from temples for effortless parted curtain sweep',
        reveal: 'symmetrical feathered curtain fringe opening softly around brows and sweeping gracefully down the cheekbones',
        visibility: 'ALL non-fringe side and back hair tucked/clipped cleanly BEHIND both ears and shoulders so ONLY the crisp triangular front fringe section falls forward over forehead and nose bridge for unobstructed cutting landmark visibility'
      };
    }
    if (/\b(?:micro-fringe|micro bang|baby bang|blunt full fringe|heavy bang)\b/.test(blob)) {
      return {
        key: 'blunt_bangs',
        prep: `dense horizontal forehead fringe section combed straight down taut with zero elevation lift (${label})`,
        cut: 'straight club-cut shear pass right at mid-forehead/brow landmark accounting cleanly for natural bounce-back',
        style: 'flat paddle-brush downward tension polish locking crisp graphic straight fringe alignment',
        reveal: 'laser-straight dense blunt fringe cutting a bold graphic horizontal line above the brows',
        visibility: 'ALL side temples and back lengths clipped tightly BACK behind both ears so the isolated horizontal forehead fringe sheet hangs cleanly straight down across bare forehead with zero interfering side strands'
      };
    }
    if (/\b(?:curls?|curly|coils?|coily|ringlets?|afro)\b/.test(blob)) {
      return {
        key: 'curly_coily',
        prep: `dry curl-by-curl visual mapping respecting natural spiral spring pattern without pulling wet coils flat (${label})`,
        cut: 'selective individual dry-curl carving at the curve apex to sculpt a rounded buoyant halo and eliminate heavy triangle bulk',
        style: 'wide diffuser bowl gently cradling hydrated spirals upward on low heat to lock defined springy coil separation',
        reveal: 'balanced rounded curl silhouette with lively hydrated ringlet definition and airy crown lift',
        visibility: 'neighboring curls parted loosely aside by hand (NEVER combed wet flat or crushed under clips) while ONE individual dry spiral coil is gently lifted free so the exact curl-apex cut point is 100% visible'
      };
    }
    if (/\b(?:u-shaped|u-cut|v-shaped|v-cut|v-layered|3-step cut|step cut)\b/.test(blob)) {
      return {
        key: 'uv_layers',
        prep: `center back parting combing rear sections cleanly down the spine to map symmetric U/V perimeter contour (${label})`,
        cut: 'diagonal forward-to-back perimeter slicing and side-to-side finger length matching carving a crisp sweeping U-curve or sharp V-point',
        style: 'round-brush downward tension smoothing curved beveled ends across the upper back',
        reveal: 'distinct symmetrical U-curved or sharply V-tapered layered silhouette flowing cleanly down the back',
        visibility: 'framed cleanly from rear / rear-3/4 angle with ALL hair brushed smoothly straight DOWN across the center back/spine (zero shoulders pulling lengths forward) so the symmetric U-curve or sharp V-point reads clearly'
      };
    }
    if (/\b(?:ponytail|pony\b|braids?|updo|chignon|buns?|topknot)\b/.test(blob)) {
      return {
        key: 'updo_pony',
        prep: `high-tension comb smoothing sections cleanly toward the anchor point while keeping hairline baby wisps soft (${label})`,
        cut: 'secured neatly before precision dusting of only the trailing perimeter ends (zero chopping into secured crown mass)',
        style: 'fine-tooth tail-comb smoothing sleek flyaway control and defining polished anchor/wrap symmetry',
        reveal: 'crisp sculpted secured silhouette with polished hairline symmetry and clean finished ends',
        visibility: 'all perimeter hair pulled tightly back away from temples, ears, and nape into the secured crown anchor—keeping the full hairline, ear outline, and tail wrap completely exposed'
      };
    }
    if (/\b(?:lob|collarbone|clavicle|blunt long|blunt jaw|one-length|natural shoulder-length straight|center-parted mid-back)\b/.test(blob)) {
      return {
        key: 'lob_blunt',
        prep: `clean center or side parting combing damp hair straight down over shoulders at 0° natural fall (${label})`,
        cut: 'decisive straight horizontal blunt perimeter trim skimming collarbone/shoulder landmark with crisp dense fallen ends',
        style: 'sleek downward paddle-brush blowout and subtle end tuck polishing mirror-straight edge weight',
        reveal: 'dense razor-clean blunt perimeter resting crisply along the collarbone/shoulders with uniform shine',
        visibility: 'upper crown layers pinned neatly up out of the way while the active working section hangs straight down flat at 0° against shoulders/collarbone so the crisp straight baseline is unmistakably visible'
      };
    }
    return {
      key: 'layered_default',
      prep: `clean four-quadrant parting mapping crown, sides, and perimeter guide-line for ${label}`,
      cut: 'elevated 45°–90° graduation pass clamping taut flat ribbons to blend internal layers cleanly with matched left-right symmetry',
      style: 'ceramic round-brush blowout carving smooth curved lift and buoyant feathered ends',
      reveal: `cleanly proportioned, visibly sculpted ${label} silhouette with crisp balanced movement and refined edges`,
      visibility: 'inactive quadrants pinned cleanly away in matte duckbill clips while ONLY the active working ribbon is isolated flat and lifted clear of the body/face so the guide-line and cut point remain 100% visible'
    };
  }

  function getZoneExposureOverride(sceneText) {
    const t = String(sceneText || '');
    if (/\b(?:temple|sideburn|c-cup|burst fade)\b/i.test(t)) return 'Zone exposure: pull & clip ALL long upper/side hair UP and BACK away from the temple, gently folding ear forward if needed, so 100% of bare temple skin and transition line stay completely unobstructed.';
    if (/\b(?:nape|occipital|hidden triangle|lotus nape|under-layer)\b/i.test(t)) return 'Zone exposure: gather and clamp ALL upper/back hair HIGH on top of the crown with large clips, dipping chin gently forward so 100% of bare nape skin and cut edge stay completely uncovered.';
    if (/\b(?:behind[- ]the[- ]ear|ear tuck|ear arch)\b/i.test(t)) return 'Zone exposure: sweep and clip surrounding side hair cleanly back behind the ear so the ear arch, jawline, and micro-detail zone are 100% exposed.';
    if (/\b(?:armpit|underarm)\b/i.test(t)) return 'Zone exposure: raise active arm smoothly high behind the head with shoulder open so the underarm surface stays cleanly visible and stretched flat.';
    return '';
  }

  function getCuttingMechanicsDetail(sceneText, opts = {}) {
    const t = String(sceneText || '');
    const { noCape = false, moisture = 'damp', isSolo = false, panelIdx = 0, panelTotal = 4, haircutLabel = '', haircutDesc = '', packLabel = '', standing = false } = opts;
    if (isSolo) return '';
    const dropSurface = noCape
      ? (standing ? 'selected clothes (shoulders, collar, chest, sleeves, and front hem)' : 'selected clothes (shoulders, collar, chest, and lap)')
      : (standing ? 'draped cape shoulders, front torso, and floor' : 'draped cape shoulders and lap');
    const wetness = moisture === 'wet' ? 'water-soaked taut ribbons' : (moisture === 'dry' ? 'dry separated strands' : 'damp spray-misted ribbons held taut');
    const bp = getHaircutCraftBlueprint(haircutLabel, haircutDesc);
    const zoneExp = getZoneExposureOverride(t);
    const visNote = zoneExp ? ` ${zoneExp}` : (bp.visibility ? ` Hair visibility & pinning: ${bp.visibility}.` : '');
    const packCue = packLabel ? ` (${String(packLabel).replace(/^[^\w]+/, '').replace(/\s*\([^)]*\)\s*$/, '').trim()} focus)` : '';
    // 0. Clear opening/closing narrative beats (tailored to exact target haircut architecture)
    if (panelIdx === 0 && /\b(?:before|uncut|arrival|consultation|in-chair consultation|discussing desired length)\b/i.test(t) && !/\b(?:scissor|shears|clipper|razor|trim|snip|buzz|fade)\b/i.test(t)) {
      return `Tailor-made prep (${bp.key}${packCue}): FULL UNCUT starting length visible before bulk removal, mapping ${bp.prep}.${visNote}`;
    }
    if (panelIdx === panelTotal - 1 && /\b(?:after\b|reveal|admir(?:e|ing)|mirror reveal|candid reveal|closing beat|quiet closing|satisfied|finished haircut)\b/i.test(t) && !/\b(?:active(?:ly)?\s+(?:cut|snip|buzz)|mid-cut|clamps\s+a|gliding\s+detail|operating)\b/i.test(t)) {
      return `Tailor-made reveal (${bp.key}${packCue}): visibly shorter/transformed compared to earlier panels, showcasing ${bp.reveal}, with freshly cut hair clippings brushed away or resting lightly on ${dropSurface}.`;
    }
    // 1. Foil shaver MUST be checked before hair-coloring "foil"
    if (/\b(?:foil shaver|dual[- ]foil)\b/i.test(t)) {
      return `Grooming mechanics (${bp.key}): right hand pressing chrome foil shaver flat against bare lower nape/temple skin while left fingertips gently stretch adjacent skin, clean skin-smooth shaved boundary meeting longer hair above, tiny stubble specks on ${dropSurface}.${visNote}`;
    }
    // Match the SINGLE dominant physical process for this panel so tools never contradict each other
    if (/\b(?:shampoo|washbasin|wash basin|backwash|rinse|lather.*scalp|emulsion|gloss toning)\b/i.test(t) && !/\b(?:straight[- ]razor|shave|beard|jawline)\b/i.test(t)) {
      return 'Prep mechanics: wet/gloved fingertips massaging cleanly along scalp parting and saturated soaked lengths at the basin, visible water droplets and light foam sheen (ZERO scissors, clippers, or dry brushes in frame).';
    }
    if (/\b(?:foil(?!\s*shaver)|balayage|tint brush|color brush|dye|bleach|developer|root touch)\b/i.test(t)) {
      return `Prep mechanics (${bp.key}): slim flat tint brush sweeping even pigment/gloss across isolated sectioned strands braced on clean foil or tail-comb, crisp grid parting lines visible (ZERO cutting shears or clippers).${visNote}`;
    }
    if (/\b(?:steam.*towel|hot towel|towel press|towel turban|alum block|post-shave balm)\b/i.test(t)) {
      return `Prep/finish mechanics: both hands holding and pressing folded cotton towel (or translucent alum block) smoothly along nape/skin contour, zero blades or scissors held in frame.${zoneExp ? ' ' + zoneExp : ''}`;
    }
    if (/\b(?:duster|neck brush|cape_sweep|paddle.*sweep|dusting|sweep.*clipping|brush.*clipping)\b/i.test(t)) {
      return `Cleanup mechanics (${bp.key}): soft wooden horsehair neck duster (or wide paddle brush) sweeping visible freshly snipped hair clippings cleanly down off the neck and ${dropSurface}, exposing ${bp.reveal}.`;
    }
    if (/\b(?:diffuser|round brush|blowout|blow[- ]?dry|flat[- ]?iron|curling iron|dryer|boar-bristle)\b/i.test(t) && !/\b(?:scissor|shears|clipper|razor)\b/i.test(t)) {
      return `Tailor-made styling (${bp.key}): ${bp.style}; left hand rotating round brush (or cradling diffuser bowl) while right hand aims narrow dryer nozzle downward 6 cm along the shaft toward the cut ends (zero cutting shears or clippers).${visNote}`;
    }
    if (/\b(?:over[- ]?comb)\b/i.test(t) && /\b(?:clipper|trimmer)\b/i.test(t)) {
      return `Tailor-made cutting (${bp.key}): ${bp.cut}. Left hand holds ONLY one ivory-white flat-top barber comb lifting a clean shelf outward; right hand glides a separate cordless clipper/trimmer flat along the comb's outer teeth (never fused), fine buzzed hair dust falling onto ${dropSurface}.${visNote}`;
    }
    if (/\b(?:over[- ]?comb)\b/i.test(t)) {
      return `Tailor-made cutting (${bp.key}): ${bp.cut}. Left hand holds ONLY one ivory-white flat-top barber comb lifting a horizontal hair shelf outward; right hand runs separate open brushed-steel shears parallel along the comb's outer edge snipping protruding tips onto ${dropSurface}.${visNote}`;
    }
    if (/\b(?:clipper|buzz|fade|undercut|taper|t-blade|trimmer|guard)\b/i.test(t)) {
      return `Tailor-made cutting (${bp.key}): ${bp.cut}. Right hand grips cordless clipper/trimmer barrel solidly with guard flush against scalp taper contour while left hand lifts overhanging top section or folds ear clear; fine buzzed clippings dusting ${dropSurface}.${visNote}`;
    }
    if (/\b(?:straight[- ]razor|feathering razor|feather razor|shavette|razor.*carv|razor.*nape|razor.*perimeter|razor.*shave)\b/i.test(t)) {
      return `Tailor-made cutting (${bp.key}): ${bp.cut}. Right hand grips the razor shank cleanly with solid steel blade angled 25°–30° flat against stretched skin (or gliding downward over index finger for feathering); tiny snipped ends resting on ${dropSurface} (zero floating wire loops).${visNote}`;
    }
    if (/\b(?:thinning|texturiz.*shears|notched)\b/i.test(t)) {
      return `Tailor-made cutting (${bp.key}): ${bp.cut}. Left hand clamps a thin flat ribbon of ${wetness} taut between extended index and middle fingers; right hand closes notched thinning shears selectively mid-shaft (zero comb in scissor hand), snipped strands dusting ${dropSurface}.${visNote}`;
    }
    if (/\b(?:slide cut|point[- ]?cut|blunt pass|perimeter cut|scissor|shears|snip|shear cut|layer elevation|elevation|twisted_butterfly|bangs trim|fringe trim|chop\b|trim\b|razor[- ]straight.*pass)\b/i.test(t)) {
      const cutAction = /\b(?:point[- ]?cut|notched|texturiz)/i.test(t) ? 'shear tips angling sharply 45° inward point-cutting feathered edges'
        : /\b(?:slide cut|carv)/i.test(t) ? 'slightly open brushed-steel blades gliding downward in a smooth angled carving stroke'
          : 'open brushed-steel shear blades visibly straddling and actively snipping the exact cut line 1 cm below the knuckles';
      return `Tailor-made cutting (${bp.key}): ${bp.cut}. Left hand clamps a flat taut ribbon of ${wetness} between extended index and middle fingers; right hand holds ONLY stainless cutting shears (thumb & ring finger in rings, pinky on tang, ZERO comb in scissor hand) with ${cutAction}, freshly snipped hair clippings falling visibly onto ${dropSurface}.${visNote}`;
    }
    if (/\b(?:spray|mist|comb_down|comb[- ]through|carbon.*comb|parting|sectioning|duckbill|alligator)\b/i.test(t)) {
      return `Tailor-made prep (${bp.key}): ${bp.prep}; fine translucent water droplets beaded along combed-taut strands with matte duckbill/alligator clips pinning inactive quadrants cleanly away (ZERO scissors or clippers held in frame).${visNote}`;
    }
    return zoneExp || '';
  }

  function getCuttingRealismRule(noCape = false, haircutLabel = '', haircutDesc = '', standing = false) {
    const surface = noCape
      ? (standing ? 'the selected clothes (shoulders, collar, chest, sleeves, and front hem)' : 'the selected clothes (shoulders, collar, chest, and lap)')
      : (standing ? 'the cutting cape and floor' : 'the cutting cape and floor');
    const bp = getHaircutCraftBlueprint(haircutLabel, haircutDesc);
    return `HAIRCUT EXECUTION & LENGTH PROGRESSION (${String(haircutLabel || 'SELECTED HAIRCUT').toUpperCase()}): Show genuine salon progression tailored specifically to ${haircutLabel || 'the selected haircut'} — start from uncut length (${bp.prep}), execute authentic ${bp.cut}, and resolve to a visibly shorter/sculpted silhouette (${bp.reveal}). Whenever a panel shows active cutting, render steel blades making believable contact directly at the clamped hair ribbon with clean comb/scissor hand separation and freshly snipped hair clippings visibly falling and gathering on ${surface}.`;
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
      noCape = false,
      standing = false,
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
    const prevStudioCat = studioCatState[studio];
    if (!studioCatState[studio]) {
      studioCatState[studio] = '__all__';
    } else if (studioCatState[studio] !== '__all__' && !byCat[studioCatState[studio]]) {
      studioCatState[studio] = '__all__';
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
              <option value="__all__" ${curCat === '__all__' ? 'selected' : ''}>Show All (${packKeys.length})</option>
              ${cats.map(c => `<option value="${escapeHtml(c)}" ${c === curCat ? 'selected' : ''}>${escapeHtml(c)} (${byCat[c].length})</option>`).join('')}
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
        ${isHairRelatedPack(studio, activePackKey) ? `
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="studioCollageCapeChk" ${!noCape ? 'checked' : ''}>
          <span>💈 Cutting Cape (${noCape ? 'OFF — Hair on Clothes' : 'ON'})</span>
        </label>
        <span class="ag-collage-posture-seg" style="display:inline-flex;align-items:center;gap:4px;">
          <button type="button" class="btn btn-small ${!standing ? 'btn-primary' : 'btn-secondary'}" id="studioCollageSitBtn" aria-pressed="${!standing}">🪑 Sitting</button>
          <button type="button" class="btn btn-small ${standing ? 'btn-primary' : 'btn-secondary'}" id="studioCollageStandBtn" aria-pressed="${standing}">🧍 Standing</button>
        </span>` : ''}
      </div>
      ${(() => {
        const pills = [];
        if (useOverlapHair && hairKey !== 'keep') pills.push(`<span class="ag-ov-pill">✂️ Haircut → <strong>${escapeHtml(COLLAGE_UPLOADED_HAIRS[hairKey]?.label || hairKey)}</strong> <button type="button" class="ag-ov-pill-x" data-clear-ov="hair" aria-label="Turn off Haircut override" title="Revert to earlier-tab haircut">✕</button></span>`);
        if (useOverlapOutfit && outfitKey !== 'keep') pills.push(`<span class="ag-ov-pill">👗 Outfit → <strong>${escapeHtml(COLLAGE_UPLOADED_OUTFITS[outfitKey]?.label || outfitKey)}</strong> <button type="button" class="ag-ov-pill-x" data-clear-ov="outfit" aria-label="Turn off Outfit override" title="Revert to earlier-tab outfit">✕</button></span>`);
        if (useOverlapGlasses && glassesKey !== 'keep') pills.push(`<span class="ag-ov-pill">👓 Glasses → <strong>${escapeHtml(COLLAGE_UPLOADED_GLASSES[glassesKey]?.label || glassesKey)}</strong> <button type="button" class="ag-ov-pill-x" data-clear-ov="glasses" aria-label="Turn off Glasses override" title="Revert to earlier-tab accessories">✕</button></span>`);
        if (hideBust) pills.push(`<span class="ag-ov-pill">🚫 Hide Bust → <strong>ON</strong> <button type="button" class="ag-ov-pill-x" data-clear-ov="hideBust" aria-label="Turn off Hide Bust" title="Allow normal framing">✕</button></span>`);
        if (isHairRelatedPack(studio, activePackKey) && noCape) pills.push(`<span class="ag-ov-pill">💈 Cape → <strong>OFF</strong> <button type="button" class="ag-ov-pill-x" data-clear-ov="noCape" aria-label="Re-enable Cutting Cape" title="Re-enable cutting cape">✕</button></span>`);
        if (isHairRelatedPack(studio, activePackKey) && standing) pills.push(`<span class="ag-ov-pill">🧍 Posture → <strong>Standing</strong> <button type="button" class="ag-ov-pill-x" data-clear-ov="standing" aria-label="Switch back to Sitting" title="Switch back to sitting">✕</button></span>`);
        if (studio !== 'romance' && studio !== 'transformation') pills.push(`<span class="ag-ov-pill is-info">🎭 Pose &amp; Action → <strong>Panel-driven</strong></span>`);
        return pills.length ? `<div class="ag-collage-overrides-strip" role="status"><span class="ag-ov-strip-label">⚡ Overrides earlier tabs:</span>${pills.join('')}</div>` : '';
      })()}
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
          noCape,
          standing,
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
        saveStudioCatState();
        const nextList = (nextCat === '__all__' || !byCat[nextCat]) ? packKeys : byCat[nextCat];
        const nextPack = nextList.includes(activePackKey) ? activePackKey : (nextList[0] || activePackKey);
        emitChange({ packKey: nextPack });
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
    card.querySelector('#studioCollageCapeChk')?.addEventListener('change', e => emitChange({ noCape: !e.target.checked }));
    card.querySelector('#studioCollageSitBtn')?.addEventListener('click', () => emitChange({ standing: false }));
    card.querySelector('#studioCollageStandBtn')?.addEventListener('click', () => emitChange({ standing: true }));
    card.querySelectorAll('.ag-ov-pill-x[data-clear-ov]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.clearOv;
        if (k === 'hair') emitChange({ overlapHair: false });
        else if (k === 'outfit') emitChange({ overlapOutfit: false });
        else if (k === 'glasses') emitChange({ overlapGlasses: false });
        else if (k === 'hideBust') emitChange({ hideBust: false });
        else if (k === 'noCape') emitChange({ noCape: false });
        else if (k === 'standing') emitChange({ standing: false });
      });
    });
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
    isHairCuttingText,
    isHairRelatedPack,
    stripCapeProse,
    getCapeToggleClause,
    getCapeToggleNegatives,
    getPostureClause,
    getPostureNegatives,
    adaptTextForPosture,
    applyPostureToPrompt,
    getHairPanelDirection,
    getCollageActingRule,
    getHaircutCraftBlueprint,
    getCuttingMechanicsDetail,
    getCuttingRealismRule,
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
