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
        cat: '2×2 Detail & Placement',
        label: '🖋️ 100mm Macro Ink + Context (2×2)',
        panels: [
          'Panel 1 (Top-Left): Extreme macro 100mm f/2.8 focus on single-needle linework, micro-stippling, and natural skin pores.',
          'Panel 2 (Top-Right): Low raking sidelight angle highlighting natural skin curvature and tactile dermal integration.',
          'Panel 3 (Bottom-Left): Medium chest-up / torso crop revealing the draped garment edge, posture, and anatomical placement context.',
          'Panel 4 (Bottom-Right): Candid portrait crop showing the model admiring the finished tattoo in calm editorial poise.'
        ]
      },
      tattoo_spine_backless: {
        cat: '2×2 Detail & Placement',
        label: '🗡️ Open Spine & Backless Reveal (2×2)',
        panels: [
          'Panel 1 (Top-Left): Over-the-shoulder three-quarter back view revealing the full spine/scapula placement cleanly.',
          'Panel 2 (Top-Right): Tight macro on delicate ink shading along the collarbone or shoulder blade.',
          'Panel 3 (Bottom-Left): Side profile turn showing hair swept aside and the garment neckline framing the ink.',
          'Panel 4 (Bottom-Right): Relaxed poised glance back toward the lens in warm architectural light.'
        ]
      },
      tattoo_micro_jewelry: {
        cat: '2×2 Detail & Placement',
        label: '✨ Subtle Micro-Tattoo & Jewelry Quartet (2×2)',
        panels: [
          'Panel 1 (Top-Left): Delicate wrist/forearm fine-line motif paired with minimal metallic jewelry.',
          'Panel 2 (Top-Right): Collarbone / upper-rib placement framed cleanly above the garment neckline.',
          'Panel 3 (Bottom-Left): Close editorial detail shot balancing skin texture, hair wisps, and ink precision.',
          'Panel 4 (Bottom-Right): Medium portrait crop tying together outfit, jewelry, and subtle ink.'
        ]
      },
      tattoo_session_arc: {
        cat: '2×2 Session Progress',
        label: '⚡ Stencil → Needle → Fresh Ink → Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Clean purple thermal stencil aligned along natural anatomical contours before ink begins.',
          'Panel 2 (Top-Right): Focused tattoo artist gloved hand steady against skin executing crisp single-needle lines.',
          'Panel 3 (Bottom-Left): Freshly wiped finished ink with subtle natural dermal redness and soothing balm sheen.',
          'Panel 4 (Bottom-Right): Calm post-session studio portrait showcasing placement and styling harmony.'
        ]
      },
      tattoo_artist_flirt_2x2: {
        cat: '🔥 2-Person Flirty & Seductive',
        label: '🔥 Artist & Model Flirty Ink Session (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tattoo artist leaning in close to align the stencil along her collarbone/shoulder while she holds lingering, flirty eye contact.',
          'Panel 2 (Top-Right): Artist\'s hand gently steadying her waist/shoulder during fine-line work as she glances back over her shoulder with a coy parted-lip smile.',
          'Panel 3 (Bottom-Left): Quiet candid banter inches apart under warm studio lamp light, her fingertips resting lightly on his forearm.',
          'Panel 4 (Bottom-Right): Standing close together in front of the studio mirror admiring the fresh ink with a playful seductive half-smile.'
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
      }
    },
    makeup_spa: {
      prep_vanity_arc: {
        cat: '2×2 Vanity & Glam',
        label: '💄 Vanity Prep: Clips → Serum → Liner → Glow (2×2)',
        panels: [
          'Panel 1 (Top-Left): Hair restraint prep — model seated calmly with sectioning clips framing cheekbones.',
          'Panel 2 (Top-Right): 100mm close-up of luminous serum glaze and natural skin micro-pores.',
          'Panel 3 (Bottom-Left): Precision makeup application — clean winged liner / lip tint detail.',
          'Panel 4 (Bottom-Right): Quiet candid vanity reveal beneath warm studio light.'
        ]
      },
      prep_soft_glam: {
        cat: '2×2 Vanity & Glam',
        label: '✨ Soft Glam Quartet (2×2)',
        panels: [
          'Panel 1 (Top-Left): Pre-glam clean skin and brushed brows in crisp vanity light.',
          'Panel 2 (Top-Right): Sweeping fine luminous powder across cheekbones with a soft fan brush.',
          'Panel 3 (Bottom-Left): Close-up on satin lip tint and subtle inner-corner highlight.',
          'Panel 4 (Bottom-Right): Poised medium chest-up portrait showcasing finished soft glam.'
        ]
      },
      prep_steam_guasha: {
        cat: '2×2 Spa & Wellness',
        label: '🧖‍♀️ Steam Towel & Gua Sha Wellness (2×2)',
        panels: [
          'Panel 1 (Top-Left): Reclined tranquilly beneath warm backlit eucalyptus spa steam mist.',
          'Panel 2 (Top-Right): Chilled rose-quartz gua sha stone gliding calmly upward along oiled jawline.',
          'Panel 3 (Bottom-Left): Soft warm linen compress cradled gently around cheeks and temples.',
          'Panel 4 (Bottom-Right): Serene post-facial dewy glow in soft spa daylight.'
        ]
      },
      prep_post_shower: {
        cat: '2×2 Spa & Wellness',
        label: '💧 Post-Shower Dewy Skin & Hair Mask (2×2)',
        panels: [
          'Panel 1 (Top-Left): Fresh out-of-shower damp hair wisps and hydrated bare-skin collarbone glow.',
          'Panel 2 (Top-Right): Applying nourishing botanical hair oil / mask smoothly through mid-lengths.',
          'Panel 3 (Bottom-Left): Peeling back a cooling hydrogel eye/cheek patch in candid bathroom light.',
          'Panel 4 (Bottom-Right): Relaxed towel/robe portrait with luminous hydrated skin.'
        ]
      },
      prep_mua_flirt_2x2: {
        cat: '🔥 2-Person Flirty & Seductive',
        label: '🔥 MUA & Model Flirty Vanity Session (2×2)',
        panels: [
          'Panel 1 (Top-Left): Makeup artist gently tilting her chin upward to apply satin lip tint while she holds intense, flirty eye contact.',
          'Panel 2 (Top-Right): Playful smirk in the vanity mirror as the MUA stands close behind her chair pinning front hair strands back.',
          'Panel 3 (Bottom-Left): Leaning in close during cheekbone highlight sweep, her fingers lightly grazing his wrist.',
          'Panel 4 (Bottom-Right): Coy over-the-shoulder wink toward the lens as the MUA smooths hair over her collarbone.'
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
      }
    },
    romance: {
      romance_pillion_sunset: {
        cat: '2×2 Outdoor & Ride',
        label: '🏍️ Pillion Sunset Ride & Helmet-Off (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated behind her partner on the motorcycle, hands resting naturally on his leather jacket shoulders at golden hour.',
          'Panel 2 (Top-Right): Helmet-off roadside pause as sunset breeze lifts her hair and she glances back with a warm smile.',
          'Panel 3 (Bottom-Left): Close candid over-the-shoulder frame sharing a quiet laugh beside the parked bike.',
          'Panel 4 (Bottom-Right): Leaning gently against his shoulder watching dusk settle over the highway.'
        ]
      },
      romance_rainy_umbrella: {
        cat: '2×2 Outdoor & Ride',
        label: '☔ Rainy Shared Umbrella & Neon (2×2)',
        panels: [
          'Panel 1 (Top-Left): Walking close together beneath one clear umbrella as rain streaks neon city bokeh.',
          'Panel 2 (Top-Right): Close two-shot under the umbrella rim with damp hair wisps and warm streetlights.',
          'Panel 3 (Bottom-Left): Looking up through rain-lit lashes with his coat draped over her shoulders.',
          'Panel 4 (Bottom-Right): Pausing beneath a glowing awning in quiet rain-washed intimacy.'
        ]
      },
      romance_bistro_flirt: {
        cat: '2×2 Date & Intimacy',
        label: '🕯️ Candlelit Bistro Flirt & Table Touch (2×2)',
        panels: [
          'Panel 1 (Top-Left): Across the candlelit table, chin resting lightly on her hand with warm eye contact.',
          'Panel 2 (Top-Right): Close-up of fingers brushing across the linen tablecloth beside warm glassware.',
          'Panel 3 (Bottom-Left): Candid mid-laugh moment as warm amber pendant light glows over her hair.',
          'Panel 4 (Bottom-Right): Leaning in slightly across the table with a soft coy half-smile.'
        ]
      },
      romance_rooftop_embrace: {
        cat: '2×2 Date & Intimacy',
        label: '🌆 Rooftop Embrace & Over-Shoulder Glance (2×2)',
        panels: [
          'Panel 1 (Top-Left): Standing at a dusk rooftop railing with his arm resting gently around her waist.',
          'Panel 2 (Top-Right): Turning 3/4 back toward the lens while he leans close near her shoulder.',
          'Panel 3 (Bottom-Left): Soft forehead-to-temple candid pause against city twilight lights.',
          'Panel 4 (Bottom-Right): Warm relaxed portrait catching evening breeze.'
        ]
      },
      romance_seductive_closeness: {
        cat: '🔥 2-Person Flirty & Seductive',
        label: '🔥 Seductive Closeness & Whisper (2×2)',
        panels: [
          'Panel 1 (Top-Left): His hand resting firmly at the small of her back pulling her close in warm dim amber light.',
          'Panel 2 (Top-Right): Soft chin-lift inches apart with parted lips and magnetic, heavy-lidded eye contact.',
          'Panel 3 (Bottom-Left): Leaning in to whisper near her neck and collarbone while her fingers grip his collar.',
          'Panel 4 (Bottom-Right): Intimate slow-embrace silhouette catching warm rim light across shoulders.'
        ]
      },
      romance_flirty_tease: {
        cat: '🔥 2-Person Flirty & Seductive',
        label: '😉 Playful Tease & Mirror Pull (2×2)',
        panels: [
          'Panel 1 (Top-Left): Playfully tugging his collar/lapel toward her with a teasing, confident half-smile.',
          'Panel 2 (Top-Right): Biting her lower lip softly while glancing up through lashes as he leans in.',
          'Panel 3 (Bottom-Left): His hands resting on her waist in front of a warm mirror as she glances back coyly.',
          'Panel 4 (Bottom-Right): Candid breathless laugh leaning warmly into his chest.'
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
      }
    },
    gym: {
      gym_reformer_pilates: {
        cat: '2×2 Studio & Strength',
        label: '🧘‍♀️ Reformer Pilates Flow & Core Check (2×2)',
        panels: [
          'Panel 1 (Top-Left): Seated upright on the reformer carriage adjusting straps in crisp sunlit studio.',
          'Panel 2 (Top-Right): Controlled plank / carriage extension showing sleek athletic posture and focused breath.',
          'Panel 3 (Bottom-Left): Mid-set stretch pause catching natural dewy sheen across shoulders and collarbones.',
          'Panel 4 (Bottom-Right): Calm post-session seated recovery with relaxed shoulders.'
        ]
      },
      gym_mirror_lift: {
        cat: '2×2 Studio & Strength',
        label: '🏋️‍♀️ Gym Mirror Check & Lifting Focus (2×2)',
        panels: [
          'Panel 1 (Top-Left): Pre-lift setup beside the rack checking grip and posture.',
          'Panel 2 (Top-Right): Focused compound lift execution with authentic muscular engagement.',
          'Panel 3 (Bottom-Left): Quick hydration / towel pause between sets under crisp overhead gym light.',
          'Panel 4 (Bottom-Right): Accomplished post-set portrait in fitted activewear.'
        ]
      },
      gym_boxing_bag: {
        cat: '2×2 Cardio & Combat',
        label: '🥊 Boxing Wrap, Bag Work & Post-Round (2×2)',
        panels: [
          'Panel 1 (Top-Left): Tightening hand wraps on the bench before stepping up to the heavy bag.',
          'Panel 2 (Top-Right): Dynamic mid-punch strike against the leather bag with hair in motion.',
          'Panel 3 (Bottom-Left): Between-round catch-breath leaning lightly against ring ropes.',
          'Panel 4 (Bottom-Right): Post-round recovery portrait with authentic exertion glow.'
        ]
      },
      gym_rooftop_cardio: {
        cat: '2×2 Cardio & Combat',
        label: '☀️ Rooftop Conditioning & Sprint Recovery (2×2)',
        panels: [
          'Panel 1 (Top-Left): Golden-hour warmup stretch on an open rooftop turf.',
          'Panel 2 (Top-Right): Dynamic conditioning lunge / sprint stride against city skyline.',
          'Panel 3 (Bottom-Left): Resting hands on knees / waist catching breath in warm sunset rim light.',
          'Panel 4 (Bottom-Right): Cool-down recovery portrait with natural post-cardio glow.'
        ]
      },
      gym_partner_flirt_2x2: {
        cat: '🔥 2-Person Flirty & Seductive',
        label: '🔥 Training Partner Spot & Flirt (2×2)',
        panels: [
          'Panel 1 (Top-Left): Training partner standing close behind her waist spotting her posture at the rack as she glances back with a flirty smirk.',
          'Panel 2 (Top-Right): Playful between-set water-bottle / towel tease inches apart under crisp gym lighting.',
          'Panel 3 (Bottom-Left): Leaning shoulder-to-shoulder at the studio mirror checking form with a coy parted-lip smile.',
          'Panel 4 (Bottom-Right): Post-workout stretch with partner\'s hand steadying her shoulder and warm eye contact.'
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
      }
    }
  };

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

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderStudioCollageCard(opts) {
    const { studio, gridLayout = '2x2', packKey, hideBust = false, onChange } = opts || {};
    const packs = STUDIO_COLLAGE_PACKS[studio] || {};
    const packKeys = Object.keys(packs);
    const activePackKey = (packKey && packs[packKey]) ? packKey : (packKeys[0] || '');
    const activePack = packs[activePackKey];

    const card = document.createElement('div');
    card.className = 'collage-director-card';
    card.innerHTML = `
      <div class="collage-director-header">
        <div class="collage-director-title-group">
          <span class="collage-director-badge">🧩 Collage &amp; Grid Director</span>
          <h4 class="collage-director-title">Tailor-Made ${escapeHtml(studio.replace('_', ' & ').toUpperCase())} Collage</h4>
          <p class="collage-director-subtitle">Choose your grid layout, page-specific collage pack, and upper-torso framing.</p>
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${GRID_LAYOUTS.map(g => `<button type="button" class="btn btn-small ${gridLayout === g.id ? 'btn-primary' : 'btn-secondary'} atelier-grid-btn" data-grid="${g.id}">${escapeHtml(g.label)}</button>`).join('')}
      </div>
      ${packKeys.length ? `
        <div class="collage-preset-bar">
          <label for="studioCollagePackSel">Collage Pack:</label>
          <div class="select-wrap">
            <select id="studioCollagePackSel" class="director-preset-select">
              ${(() => {
                const cats = [];
                const byCat = {};
                packKeys.forEach(k => {
                  const c = packs[k].cat || 'Collage Packs';
                  if (!byCat[c]) { byCat[c] = []; cats.push(c); }
                  byCat[c].push(k);
                });
                return cats.map(c => `<optgroup label="${escapeHtml(c)}">${byCat[c].map(k => `<option value="${k}" ${k === activePackKey ? 'selected' : ''}>${escapeHtml(packs[k].label)}</option>`).join('')}</optgroup>`).join('');
              })()}
            </select>
          </div>
        </div>
      ` : ''}
      <div class="collage-lock-toggles" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding:8px 10px;border-radius:var(--radius-sm);font-size:12px;">
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="studioCollageHideBustChk" ${hideBust ? 'checked' : ''}>
          <span>🚫 Hide Bust / Modest Above-Collarbone Crop</span>
        </label>
      </div>
      ${activePack ? `
        <div class="quadrant-desc" style="margin-top:8px;line-height:1.45;">
          ${activePack.panels.slice(0, (GRID_LAYOUTS.find(g => g.id === gridLayout)?.count || 4)).map(p => `<div>• ${escapeHtml(p)}</div>`).join('')}
        </div>
      ` : ''}
    `;

    card.querySelectorAll('.atelier-grid-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (typeof onChange === 'function') onChange({ gridLayout: btn.dataset.grid, packKey: activePackKey, hideBust });
      });
    });
    const sel = card.querySelector('#studioCollagePackSel');
    if (sel) {
      sel.addEventListener('change', e => {
        if (typeof onChange === 'function') onChange({ gridLayout, packKey: e.target.value, hideBust });
      });
    }
    const chk = card.querySelector('#studioCollageHideBustChk');
    if (chk) {
      chk.addEventListener('change', e => {
        if (typeof onChange === 'function') onChange({ gridLayout, packKey: activePackKey, hideBust: !!e.target.checked });
      });
    }
    return card;
  }

  window.AfterglowCollages = {
    GRID_LAYOUTS,
    STUDIO_COLLAGE_PACKS,
    getBustFramingClause,
    getBustNegatives,
    renderStudioCollageCard
  };
})();
