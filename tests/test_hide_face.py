#!/usr/bin/env python3
"""
Focused Headless Chrome verification for "Hide face of model"
across all 11 Afterglow studios and every output format.
"""

import json
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _browser import find_browser
from run_all import run_page_test

STUDIOS = [
    ('photoshoot.html', 'finish'),
    ('salon.html', 'finish'),
    ('tattoo.html', 'finish'),
    ('makeup_spa.html', 'finish'),
    ('video.html', 'finish'),
    ('storyboard.html', 'finish'),
    ('romance.html', 'finish'),
    ('gym.html', 'finish'),
    ('beach_resort.html', 'finish'),
    ('transformation.html', 'finish'),
    ('image_doctor.html', 'doctorFinishSec'),
]


def make_base_studio_js(page, finish_sec):
    return f'''
const api = window.AfterglowEngine?.getActive?.();
ok('api_active', !!api, 'AfterglowEngine.getActive() returned null');
const tb = document.getElementById('hideFaceToolbarBtn');
ok('toolbar_chip_exists', !!tb, '#hideFaceToolbarBtn missing');
ok('toolbar_chip_default_off', tb && tb.getAttribute('aria-pressed') === 'false' && !api.getHideFaceModel());

// Navigate to Finish section
api.goSection('{finish_sec}');
const card = document.getElementById('hideFaceCard');
const chk = document.getElementById('hideFaceModelToggle');
const controls = document.getElementById('hideFaceActiveControls');
ok('finish_card_exists', !!card, '#hideFaceCard missing on {page} ({finish_sec})');
ok('finish_toggle_exists', !!chk, '#hideFaceModelToggle missing');
ok('controls_hidden_when_off', !!controls && controls.style.display === 'none');

// Toggle ON via Finish card switch
chk.checked = true;
chk.dispatchEvent(new Event('change', {{ bubbles: true }}));
const promptOn = document.getElementById('prompt').value;
ok('toggle_on_updates_engine', api.getHideFaceModel() === true);
ok('toolbar_chip_synced_on', tb.classList.contains('active') && tb.getAttribute('aria-pressed') === 'true');
ok('controls_shown_when_on', controls.style.display !== 'none');
ok('select_exists_when_on', !!document.getElementById('hideFaceStrategySelect'));
ok('status_pill_populated', (document.getElementById('hideFaceStatusPill')?.textContent || '').includes('✦'));
ok('prompt_has_hide_face_block', /HIDE FACE OF MODEL/i.test(promptOn), promptOn.slice(0, 200));
ok('prompt_has_hide_face_negatives', /recognizable face|visible frontal face/i.test(promptOn));
ok('summary_tag_has_face_hidden', (document.getElementById('summary')?.textContent || '').includes('Hidden'));
ok('privacy_banner_shows_hide_face', (document.getElementById('agPrivacyBanner')?.textContent || '').includes('Hide face of model'));

// Strategy manual override works
const sel = document.getElementById('hideFaceStrategySelect');
sel.value = 'backlit_shadow_silhouette';
sel.dispatchEvent(new Event('change', {{ bubbles: true }}));
ok('manual_override_locked', api.getHideFaceStrategy() === 'backlit_shadow_silhouette' && document.getElementById('prompt').value.includes('Shadow Silhouette'));
ok('status_pill_shows_locked', (document.getElementById('hideFaceStatusPill')?.textContent || '').includes('Locked:'));

// Reset override to auto & clear via Privacy Banner "Show Face"
sel.value = 'auto';
sel.dispatchEvent(new Event('change', {{ bubbles: true }}));
document.getElementById('agClearPrivacyBtn')?.click();
ok('banner_show_face_turns_off', api.getHideFaceModel() === false && !document.getElementById('hideFaceModelToggle').checked && !tb.classList.contains('active'));
ok('prompt_cleared_after_off', !/HIDE FACE OF MODEL/i.test(document.getElementById('prompt').value));

// Toolbar chip toggles ON & Undo reverts cleanly
tb.click();
ok('toolbar_chip_turns_on', api.getHideFaceModel() === true && document.getElementById('hideFaceModelToggle').checked);
api.undo();
ok('undo_reverts_hide_face', api.getHideFaceModel() === false);
'''


SMART_ENGINE_JS = r'''
const V = window.AfterglowVeil;
ok('veil_exports_exist', !!(V && V.applySmartHideFace && V.selectHideFaceStrategy && V.getHideFaceStrategyOptions));

// 1. Mirror scene -> mirror_safe_turn
const rMirror = V.applySmartHideFace(
  'She checks her face in the vanity mirror, meeting his eyes in the mirror.\n\nAVOID / NEGATIVE GUIDANCE:\n• blurry hair',
  { studioId: 'salon' }
);
ok('smart_mirror_picks_mirror_safe', rMirror.strategy.id === 'mirror_safe_turn', rMirror.strategy.id);
ok('smart_mirror_sanitizes_reflection_leak', !/meeting his eyes in the mirror/i.test(rMirror.text.split('AVOID')[0]));
ok('smart_mirror_preserves_existing_neg', rMirror.text.includes('• blurry hair'));
ok('smart_mirror_adds_reflection_neg', /face visible in mirror reflection/i.test(rMirror.text.split('AVOID')[1] || ''));

// 2. Tattoo spine/macro -> neck_down_framing
const rTattoo = V.applySmartHideFace(
  '100mm macro shot of delicate single-needle botanical ink down her bare spine and upper back.\n\nAVOID / NEGATIVE GUIDANCE:\n• smudged ink',
  { studioId: 'tattoo' }
);
ok('smart_tattoo_picks_neck_down', rTattoo.strategy.id === 'neck_down_framing', rTattoo.strategy.id);
ok('smart_tattoo_preserves_ink_neg', rTattoo.text.includes('• smudged ink'));

// 3. Romance couple -> partner_occlusion
const rRom = V.applySmartHideFace(
  'Intimate couple portrait on a sunset rooftop, male partner embracing her from behind.\n\nAVOID / NEGATIVE GUIDANCE:\n• extra people',
  { studioId: 'romance', hasPartner: true }
);
ok('smart_romance_picks_partner_occlusion', rRom.strategy.id === 'partner_occlusion', rRom.strategy.id);

// 4. Candlelit moody portrait -> backlit_shadow_silhouette
const rMood = V.applySmartHideFace(
  'Low-key portrait illuminated by warm flickering candlelight and golden rim light.\n\nAVOID / NEGATIVE GUIDANCE:\n• plastic skin',
  { studioId: 'photoshoot' }
);
ok('smart_moody_picks_silhouette', rMood.strategy.id === 'backlit_shadow_silhouette', rMood.strategy.id);

// 5. Dual-role mode explicitly targets adult female model
const rDual = V.applySmartHideFace(
  'The adult female model is the barber holding shears beside a seated male client.\n\nAVOID / NEGATIVE GUIDANCE:\n• extra fingers',
  { studioId: 'salon', isDualRole: true }
);
ok('smart_dual_role_mentions_female_model', /adult female model/i.test(rDual.text) && /ONLY the adult female model/i.test(rDual.text));

// 6. Video temporal lock
const rVid = V.applySmartHideFace(
  '0–2s: standing poised. 2–4s: slow turn. 4–6s: wind sweeps hair. 48fps cinema shot.\n\nAVOID / NEGATIVE GUIDANCE:\n• morphing',
  { studioId: 'video' }
);
ok('smart_video_temporal_lock', /TEMPORAL CONCEALMENT LOCK/i.test(rVid.text) && /turning face toward camera mid-clip/i.test(rVid.text));

// 7. Collage per-panel smart variation (Auto) vs uniform (Manual)
const collagePrompt = [
  '2×2 EDITORIAL COLLAGE',
  'Panel 1 (Top-Left): She checks her reflection in the salon mirror.',
  'Panel 2 (Top-Right): Macro close-up of her nape and back hair ends.',
  'Panel 3 (Bottom-Left): Candlelit silhouette profile against warm window.',
  'Panel 4 (Bottom-Right): Walking mid-stride tossing her hair softly.',
  '',
  'AVOID / NEGATIVE GUIDANCE:',
  '• watermark'
].join('\n');
const rColAuto = V.applySmartHideFace(collagePrompt, { studioId: 'photoshoot', mode: 'collage', strategyOverride: 'auto' });
ok('collage_auto_detects_4_panels', rColAuto.panelCount === 4, `count=${rColAuto.panelCount}`);
const uniqueStrats = new Set(rColAuto.panelStrategies.map(p => p.id));
ok('collage_auto_varies_strategies', uniqueStrats.size >= 3, [...uniqueStrats].join(', '));
ok('collage_auto_preserves_neg', rColAuto.text.includes('• watermark'));

const rColManual = V.applySmartHideFace(collagePrompt, { studioId: 'photoshoot', mode: 'collage', strategyOverride: 'back_view_turned_away' });
ok('collage_manual_locks_uniformly', rColManual.panelStrategies.every(p => p.id === 'back_view_turned_away'));

// 8. Premade Single-Image Scene Override All mode still gets hidden
const api = window.AfterglowEngine.getActive();
api.goSection('finish');
const numEl = document.getElementById('numImages');
if (numEl && [...numEl.options].some(o => o.value === 'premade_scene')) {
  numEl.value = 'premade_scene';
  numEl.dispatchEvent(new Event('change', { bubbles: true }));
  const sceneSel = document.getElementById('agPremadeSceneSel');
  if (sceneSel && sceneSel.options.length > 1) {
    sceneSel.selectedIndex = 1;
    sceneSel.dispatchEvent(new Event('change', { bubbles: true }));
  }
  const ovChk = document.getElementById('agSceneOverrideChk');
  if (ovChk && !ovChk.checked) { ovChk.checked = true; ovChk.dispatchEvent(new Event('change', { bubbles: true })); }
  api.setHideFaceModel(true, 'auto');
  const sp = document.getElementById('prompt').value;
  ok('premade_scene_override_all_still_hides_face', /PREMADE SCENE/i.test(sp) && /HIDE FACE OF MODEL/i.test(sp), sp.slice(0, 220));
  // Check collage mode too
  numEl.value = 'collage';
  numEl.dispatchEvent(new Event('change', { bubbles: true }));
  const cp = document.getElementById('prompt').value;
  ok('collage_mode_still_hides_face', /HIDE FACE OF MODEL/i.test(cp) && !!document.getElementById('hideFaceCard'));
  // Check free_series mode too
  if ([...numEl.options].some(o => o.value === 'free_series')) {
    numEl.value = 'free_series';
    numEl.dispatchEvent(new Event('change', { bubbles: true }));
    ok('free_series_still_hides_face', /HIDE FACE OF MODEL/i.test(document.getElementById('prompt').value) && !!document.getElementById('hideFaceCard'));
  }
} else {
  ok('premade_scene_override_all_still_hides_face', false, 'premade_scene option missing in photoshoot');
}

// 9. Linter does not fire self-contradiction on hidden-face prompt
const linter = window.AfterglowLinter;
if (linter?.analyzePrompt) {
  const findings = linter.analyzePrompt(rMirror.text);
  const gazeConflict = findings.find(f => f.id === 'veil-vs-direct-gaze');
  ok('linter_no_self_conflict_mirror', !gazeConflict, JSON.stringify(gazeConflict));
}

// 10. Draft A/B/C isolation
api.setHideFaceModel(true, 'backlit_shadow_silhouette');
document.querySelector('.ag-draft-tab[data-draft="B"]')?.click();
// Draft B initialized from A should preserve it; turn OFF in B and switch back to A
api.setHideFaceModel(false);
document.querySelector('.ag-draft-tab[data-draft="A"]')?.click();
ok('draft_a_restores_hide_face', api.getHideFaceModel() === true && api.getHideFaceStrategy() === 'backlit_shadow_silhouette');
'''

STORYBOARD_MULTI_JS = r'''
const api = window.AfterglowEngine.getActive();
api.goSection('finish');
api.setHideFaceModel(true, 'auto');
// Full pack mode
document.getElementById('btnSbFinishPack')?.click();
const packText = document.getElementById('prompt').value;
const packBlocks = (packText.match(/HIDE FACE OF MODEL/gi) || []).length;
ok('storyboard_pack_hides_every_shot', packBlocks >= 2, `blocks=${packBlocks}`);
ok('storyboard_pack_has_card', !!document.getElementById('hideFaceCard'));
// Grid mode
document.getElementById('btnSbFinishGrid')?.click();
const gridText = document.getElementById('prompt').value;
ok('storyboard_grid_hides_face', /HIDE FACE OF MODEL/i.test(gridText) && !!document.getElementById('hideFaceCard'));
'''

ROMANCE_MODES_JS = r'''
const api = window.AfterglowEngine.getActive();
api.goSection('finish');
api.setHideFaceModel(true, 'auto');
document.getElementById('finBtnSingle')?.click();
ok('romance_single_hides_face', /HIDE FACE OF MODEL/i.test(document.getElementById('prompt').value));
document.getElementById('finBtnCollage')?.click();
ok('romance_collage_hides_face', /HIDE FACE OF MODEL/i.test(document.getElementById('prompt').value));
document.getElementById('finBtnReel')?.click();
const reelText = document.getElementById('prompt').value;
ok('romance_reel_hides_face_temporal', /HIDE FACE OF MODEL/i.test(reelText) && /TEMPORAL CONCEALMENT LOCK|0\.0s/i.test(reelText));
'''


def main():
    browser = find_browser()
    print(f'Using browser: {browser}\n')
    failed = 0
    total = 0

    def report_suite(label, results):
        nonlocal failed, total
        suite_fail = [r for r in results if not r['ok']]
        total += len(results)
        failed += len(suite_fail)
        status = 'PASS' if not suite_fail else 'FAIL'
        print(f'[{status}] {label}: {len(results) - len(suite_fail)}/{len(results)} passed')
        for r in suite_fail:
            print(f'   ✗ {r["name"]}: {r.get("detail", "")}')

    with tempfile.TemporaryDirectory(prefix='_tmp_hf_') as profile:
        for page, fin_sec in STUDIOS:
            res = run_page_test(browser, page, make_base_studio_js(page, fin_sec), user_data_dir=profile)
            report_suite(f'studio:{page}', res)

        report_suite('smart_engine:photoshoot.html', run_page_test(browser, 'photoshoot.html', SMART_ENGINE_JS, user_data_dir=profile))
        report_suite('modes:storyboard.html', run_page_test(browser, 'storyboard.html', STORYBOARD_MULTI_JS, user_data_dir=profile))
        report_suite('modes:romance.html', run_page_test(browser, 'romance.html', ROMANCE_MODES_JS, user_data_dir=profile))

    print(f'\nTOTAL: {total - failed}/{total} checks passed ({failed} failed)')
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
