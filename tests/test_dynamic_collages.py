"""Headless browser test suite for the unified Dynamic Collage Engine."""

import shutil
import sys
import tempfile

sys.path.insert(0, 'tests')
import run_all


def run_with_reload(browser, rel_path, step1_js, step2_js):
    udd = tempfile.mkdtemp(prefix='ag_dyn_col_')
    try:
        r1 = run_all.run_page_test(browser, rel_path, step1_js, user_data_dir=udd)
        r2 = run_all.run_page_test(browser, rel_path, step2_js, user_data_dir=udd)
        return r1 + r2
    finally:
        shutil.rmtree(udd, ignore_errors=True)


def main():
    browser = run_all.find_browser()
    total_pass = 0
    total_fail = 0

    def report(label, results):
        nonlocal total_pass, total_fail
        fails = [r for r in results if not r['ok']]
        total_pass += len(results) - len(fails)
        total_fail += len(fails)
        print(f'[{label}] {len(results) - len(fails)}/{len(results)} passed')
        for f in fails:
            print(f'  FAIL {f["name"]}: {f["detail"]}')

    # 1. Core Engine unit checks inside photoshoot.html
    engine_js = r'''
    const C = window.AfterglowCollages;
    ok('layouts_include_3x3_and_hero', C.GRID_LAYOUTS.some(g => g.id === '3x3' && g.count === 9) && C.GRID_LAYOUTS.some(g => g.id === 'hero_insets' && g.count === 4), 'missing 3x3 or hero_insets');
    const p3x3 = C.getResolvedPanels('beach_resort', 'beach_solo_infinity_edge_2x2', '3x3');
    ok('resolved_3x3_has_9_panels', p3x3.length === 9 && p3x3[8].includes('Row 3'), 'len=' + p3x3.length + ' last=' + p3x3[8]);
    const pHero = C.getResolvedPanels('beach_resort', 'beach_solo_infinity_edge_2x2', 'hero_insets');
    ok('resolved_hero_insets_labels', pHero.length === 4 && pHero[0].includes('Hero Main') && pHero[3].includes('Inset 3'), 'p0=' + pHero[0] + ' p3=' + pHero[3]);

    // Interpolation + noMirror + moisture harmonization
    const res = C.resolvePanelText('Frame in {{venue}} with {{moisture}} {{hair}}, looking in the mirror reflection.', {
      venue: 'Sunlit Loft', moisture: 'wet', hair: 'French bob', noMirror: true
    });
    ok('token_interpolation_works', res.includes('Sunlit Loft') && res.includes('soaked wet') && res.includes('French bob'), 'res=' + res);
    ok('no_mirror_sanitizer_works', !/mirror reflection/i.test(res), 'res=' + res);

    // Dynamic generation + lock preservation + reroll + reorder
    const g1 = C.generateDynamicPanels('photoshoot', { hair: 'Butterfly', outfit: 'Slip dress', venue: 'Loft', lighting: 'Window', moisture: 'dry' }, { gridLayout: '2x2', arcStyle: 'editorial' });
    ok('dyn_gen_4_panels', g1.length === 4 && g1.every(p => p.text.length > 20 && p.source === 'dynamic'), 'len=' + g1.length);
    g1[0].locked = true;
    const lockedText = g1[0].text;
    const g2 = C.generateDynamicPanels('photoshoot', { hair: 'Butterfly', outfit: 'Slip dress', venue: 'Loft', lighting: 'Window', moisture: 'dry' }, { gridLayout: '2x2', arcStyle: 'intimate', existingPanels: g1 });
    ok('dyn_lock_preserved', g2[0].text === lockedText && g2[0].locked === true, 'locked changed');
    const rerolled = C.rerollSinglePanel('photoshoot', g2, 1, {}, {});
    ok('reroll_keeps_locked_p0', rerolled[0].text === lockedText && rerolled.length === 4, 'reroll broke lock');
    const moved = C.movePanel(rerolled, 0, 2);
    ok('move_panel_swaps', moved[2].text === lockedText && moved[0].text === rerolled[2].text, 'move failed');

    // Vault studio isolation
    const V = window.AfterglowVault;
    V.savePoseMixes([{ name: 'Legacy Mix', panels: [] }]);
    V.savePoseMixesForStudio('salon', [{ name: 'Salon Mix', panels: [{ text: 'Cut frame' }] }]);
    ok('vault_legacy_maps_to_photoshoot', V.getPoseMixesForStudio('photoshoot').some(m => m.name === 'Legacy Mix') && !V.getPoseMixesForStudio('photoshoot').some(m => m.name === 'Salon Mix'), 'ps mixes leaked');
    ok('vault_salon_isolated', V.getPoseMixesForStudio('salon').length === 1 && V.getPoseMixesForStudio('salon')[0].name === 'Salon Mix', 'salon mix missing');

    // Linter duplicate panel detection
    const dupFindings = window.AfterglowLinter.analyzePrompt('Panel 1 (Top-Left): Standing calmly by the large arched window in natural daylight.\nPanel 2 (Top-Right): Standing calmly by the large arched window in natural daylight.');
    ok('linter_catches_dup_panels', dupFindings.some(f => f.id === 'collage-panel-duplicate'), 'missing duplicate finding');
    '''
    report('engine_unit', run_all.run_page_test(browser, 'photoshoot.html', engine_js))

    # 2. Photoshoot dynamic UI + 3x3 + lock + reload persistence
    ps_1 = r'''
    const api = window.AfterglowEngine.getStudio('photoshoot');
    api.setOutputType('collage');
    api.goSection('finish', false);
    ok('ps_pack_no_dup_dynamic_cards', document.querySelectorAll('.ag-panel-card').length === 0, 'dup cards=' + document.querySelectorAll('.ag-panel-card').length);
    document.querySelector('.ps-grid-layout-btn[data-grid="3x3"]').click();
    const tiles = document.querySelectorAll('.ag-wf-tile');
    ok('ps_3x3_wireframe_9_tiles', tiles.length === 9, 'tiles=' + tiles.length);
    document.querySelector('.ag-cm-btn[data-cm="dynamic"]').click();
    ok('ps_dyn_hides_old_quadrants', document.querySelectorAll('.quadrant-card').length === 0, 'quads=' + document.querySelectorAll('.quadrant-card').length);
    const ta0 = document.querySelector('.ag-panel-textarea[data-idx="0"]');
    const beforeTxt = ta0.value;
    document.querySelector('.ag-p-lock[data-idx="0"]').click();
    const vibeInp = document.querySelector('.ag-dyn-vibe-inp');
    vibeInp.value = 'Moody Rain Noir';
    vibeInp.dispatchEvent(new Event('change', { bubbles: true }));
    document.querySelector('.ag-dyn-generate').click();
    ok('ps_locked_p1_unchanged_after_gen', document.querySelector('.ag-panel-textarea[data-idx="0"]').value === beforeTxt, 'p0 changed');
    ok('ps_unlocked_p2_got_vibe', document.querySelector('.ag-panel-textarea[data-idx="1"]').value.includes('Moody Rain Noir'), 'p1 missing vibe');
    ok('ps_prompt_has_9_panels', document.getElementById('prompt').value.includes('3×3 CONTACT SHEET') && document.getElementById('prompt').value.includes('PANEL 9'), 'prompt missing 3x3/panel 9');
    '''
    ps_2 = r'''
    ok('ps_reopen_3x3_tiles', document.querySelectorAll('.ag-wf-tile').length === 9, 'tiles=' + document.querySelectorAll('.ag-wf-tile').length);
    ok('ps_reopen_dynamic_active', document.querySelector('.ag-cm-btn.active')?.dataset?.cm === 'dynamic', 'mode=' + document.querySelector('.ag-cm-btn.active')?.dataset?.cm);
    ok('ps_reopen_p1_still_locked', document.querySelector('.ag-p-lock[data-idx="0"]')?.classList?.contains('is-active'), 'p0 lock lost');
    ok('ps_reopen_vibe_preserved', document.querySelector('.ag-panel-textarea[data-idx="1"]')?.value?.includes('Moody Rain Noir'), 'vibe lost');
    '''
    report('photoshoot_dynamic_reload', run_with_reload(browser, 'photoshoot.html', ps_1, ps_2))

    # 3. Salon Hero+3 + dynamic + reload
    sl_1 = r'''
    const api = window.AfterglowEngine.getStudio('salon');
    api.setOutputType('collage');
    api.goSection('finish', false);
    ok('sl_pack_no_dup_dynamic_cards', document.querySelectorAll('.ag-panel-card').length === 0, 'dup cards=' + document.querySelectorAll('.ag-panel-card').length);
    document.querySelector('.salon-grid-layout-btn[data-grid="hero_insets"]').click();
    ok('sl_hero_wireframe_4_tiles', document.querySelectorAll('.ag-wf-tile').length === 4, 'tiles=' + document.querySelectorAll('.ag-wf-tile').length);
    document.querySelector('.ag-cm-btn[data-cm="dynamic"]').click();
    ok('sl_dyn_hides_old_quadrants', document.querySelectorAll('.quadrant-card').length === 0, 'quads=' + document.querySelectorAll('.quadrant-card').length);
    const pTxt = document.getElementById('prompt').value;
    ok('sl_prompt_has_hero_main', pTxt.includes('Hero Main') && pTxt.includes('Inset 3'), 'missing Hero Main / Inset 3');
    '''
    sl_2 = r'''
    ok('sl_reopen_hero_active', document.querySelector('.salon-grid-layout-btn.btn-primary')?.dataset?.grid === 'hero_insets', 'grid=' + document.querySelector('.salon-grid-layout-btn.btn-primary')?.dataset?.grid);
    ok('sl_reopen_dynamic_active', document.querySelector('.ag-cm-btn.active')?.dataset?.cm === 'dynamic', 'mode=' + document.querySelector('.ag-cm-btn.active')?.dataset?.cm);
    '''
    report('salon_dynamic_reload', run_with_reload(browser, 'salon.html', sl_1, sl_2))

    # 4. Shared studio (beach_resort) dynamic mode + Hero+3 + reload
    br_1 = r'''
    const api = window.AfterglowEngine.getStudio('beach_resort');
    api.ctx.values.numImages = api.getFields().numImages.opts[1];
    api.goSection('finish', false);
    api.buildPrompt();
    document.querySelector('.atelier-grid-btn[data-grid="hero_insets"]').click();
    document.querySelector('.ag-cm-btn[data-cm="dynamic"]').click();
    ok('br_prompt_has_hero_insets', document.getElementById('prompt').value.includes('HERO_INSETS') && document.getElementById('prompt').value.includes('Hero Main'), 'missing hero_insets');
    ok('br_has_dynamic_editor', document.querySelectorAll('.ag-panel-card').length === 4, 'cards=' + document.querySelectorAll('.ag-panel-card').length);
    '''
    br_2 = r'''
    ok('br_reopen_dynamic_mode', document.querySelector('.ag-cm-btn.active')?.dataset?.cm === 'dynamic', 'mode=' + document.querySelector('.ag-cm-btn.active')?.dataset?.cm);
    ok('br_reopen_hero_insets', document.querySelector('.ag-collage-wireframe.wf-hero_insets') !== null, 'missing wf-hero_insets');
    '''
    report('beach_resort_dynamic_reload', run_with_reload(browser, 'beach_resort.html', br_1, br_2))

    print(f'\nDYNAMIC COLLAGE SUMMARY: {total_pass} passed, {total_fail} failed')
    return 0 if total_fail == 0 else 1


if __name__ == '__main__':
    sys.exit(main())
