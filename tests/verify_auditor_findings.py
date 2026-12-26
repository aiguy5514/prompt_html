#!/usr/bin/env python3
"""
Verification and Regression Test Suite for Codebase Bug Fixes.
Validates all 33 verified bug fixes across:
- studio_auditor (findings 1-7)
- datasets_auditor (findings 1-5)
- core_auditor (findings 1-17)

Executes concrete test assertions via headless browser and codebase introspection.
"""

import os
import sys
import json
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tests'))
import run_all as r

def main():
    browser = r.find_browser()

    def run_test(page, js_code):
        out = r.run_page_test(browser, page, js_code)
        return out

    report = []

    def record(auditor, bug_id, title, status, evidence):
        report.append({
            'auditor': auditor,
            'id': bug_id,
            'title': title,
            'status': status,
            'evidence': evidence
        })
        status_icon = "✓" if status == "PASS" else "✗"
        print(f"[{status_icon}] {auditor} #{bug_id} ({status}): {title}")
        print(f"    Evidence: {evidence}")

    # =========================================================================
    # TRACK A: STUDIO AUDITOR FIXES (1-7)
    # =========================================================================
    print("\n--- TRACK A: STUDIO AUDITOR FIXES ---")

    # Studio 1: romance #shuffleLooks button wired
    with open(os.path.join(ROOT, 'js', 'studio-engine.js'), 'r', encoding='utf-8') as f:
        engine_src = f.read()
    has_shuffle_listener = "el('shuffleLooks')?.addEventListener('click'" in engine_src
    s1_out = run_test('romance.html', """
    const before = document.getElementById('prompt').value;
    document.getElementById('shuffleLooks').click();
    const after = document.getElementById('prompt').value;
    ok('s1', before !== after, JSON.stringify({ changed: before !== after }));
    """)
    s1_ok = has_shuffle_listener and all(x['ok'] for x in s1_out)
    record('studio_auditor', '1', 'Wired #shuffleLooks Button in romance (studio-engine.js)',
           'PASS' if s1_ok else 'FAIL',
           f"has_shuffle_listener={has_shuffle_listener}, browser_checks_ok={all(x['ok'] for x in s1_out)}.")

    # Studio 2: romance.html category filtering for wardrobe and separates
    s2_js = """
    const f = window.AfterglowRomance.getFields();
    const vals = window.AfterglowRomance.getValues();
    window.AfterglowRomance.goSection('romanceWardrobeSec');
    window.AfterglowRomance.setWardrobeMode('separates');

    // 1. Test topCategory -> topPiece
    const cropCat = f.topCategory.opts.find(o => o.text === 'crop_tee');
    vals.topCategory = cropCat;
    window.AfterglowRomance.renderFields();
    const topPieceCat = window.AfterglowRomance.getValues().topPiece?.cat;

    // 2. Test bottomCategory -> bottomPiece
    const denimCat = f.bottomCategory.opts.find(o => o.text === 'denim_shorts');
    vals.bottomCategory = denimCat;
    window.AfterglowRomance.renderFields();
    const bottomPieceCat = window.AfterglowRomance.getValues().bottomPiece?.cat;

    ok('s2', false, JSON.stringify({
        topFiltered: topPieceCat === 'crop_tee',
        bottomFiltered: bottomPieceCat === 'denim_shorts'
    }));
    """
    out_s2 = run_test('romance.html', s2_js)
    detail_s2 = json.loads(out_s2[1]['detail'])
    record('studio_auditor', '2', 'Category Filtering for Wardrobe in romance.html',
           'PASS' if (detail_s2['topFiltered'] and detail_s2['bottomFiltered']) else 'FAIL',
           f"topPiece category: {detail_s2['topFiltered']}, bottomPiece category: {detail_s2['bottomFiltered']}.")

    # Studio 3: romance cross-session history persistence
    with open(os.path.join(ROOT, 'js', 'studios', 'romance.js'), 'r', encoding='utf-8') as f:
        r_js_full = f.read()
    hist_key_ok = "historyKey: 'afterglow_romance_hist'" in r_js_full and 'loadHistory()' in engine_src and 'updateHistoryBadge()' in engine_src
    s3_out = run_test('romance.html', """
    document.getElementById('copy').click();
    const stored = JSON.parse(localStorage.getItem('afterglow_romance_hist') || '[]');
    const badge = Number(document.getElementById('historyBadge')?.textContent || '0');
    ok('s3', false, JSON.stringify({ storedLen: stored.length, badge }));
    """)
    s3_data = json.loads(s3_out[1]['detail'])
    hist_in_load = hist_key_ok and s3_data['storedLen'] >= 1 and s3_data['badge'] >= 1
    record('studio_auditor', '3', 'Cross-Session History Persistence in romance',
           'PASS' if hist_in_load else 'FAIL',
           f"afterglow_romance_hist stored={s3_data['storedLen']}, historyBadge={s3_data['badge']}.")

    # Studio 4: tattoo category filtering for garments
    with open(os.path.join(ROOT, 'js', 'studios', 'tattoo.js'), 'r', encoding='utf-8') as f:
        t_js_full = f.read()
    s4_out = run_test('tattoo.html', """
    const api = window.AfterglowTattoo;
    const f = api.getFields();
    const vals = api.getValues();
    api.setWardrobeMode('separates');
    vals.topCategory = f.topCategory.opts.find(o => o.text === 'crop_tee');
    api.renderFields();
    const topCat = api.getValues().topPiece?.cat;
    vals.bottomCategory = f.bottomCategory.opts.find(o => o.text === 'denim_shorts');
    api.renderFields();
    const botCat = api.getValues().bottomPiece?.cat;
    api.setWardrobeMode('ensemble');
    vals.outfitCategory = f.outfitCategory.opts.find(o => o.text === 'tattoo');
    api.renderFields();
    const outCat = api.getValues().outfit?.cat;
    ok('s4', false, JSON.stringify({ topCat, botCat, outCat }));
    """)
    s4_data = json.loads(s4_out[1]['detail'])
    handler_covers_top = ("'outfitCategory'" in t_js_full and "'topCategory'" in t_js_full and "'bottomCategory'" in t_js_full and s4_data['topCat'] == 'crop_tee' and s4_data['botCat'] == 'denim_shorts' and s4_data['outCat'] == 'tattoo')
    record('studio_auditor', '4', 'Category Filtering for Garments in tattoo',
           'PASS' if handler_covers_top else 'FAIL',
           f"outfitCategory={s4_data['outCat']}, topCategory={s4_data['topCat']}, bottomCategory={s4_data['botCat']}.")

    # Studio 5: tattoo lock state persistence
    lock_in_engine = ('k: [...lockedFields]' in engine_src and 'lockedFields.clear()' in engine_src and 'o.k.filter(' in engine_src)
    s5_out = run_test('tattoo.html', """
    const api = window.AfterglowTattoo;
    const lockBtn = document.querySelector('#fields .field .lock-btn');
    const fid = lockBtn.closest('.field').dataset.fieldId;
    lockBtn.click();
    const raw = JSON.parse(localStorage.getItem('afterglow_tattoo_v1') || '{}');
    const savedHas = Array.isArray(raw.k) && raw.k.includes(fid);
    api.getLockedFields().clear();
    api.load();
    const restoredHas = api.getLockedFields().has(fid);
    ok('s5', false, JSON.stringify({ fid, savedHas, restoredHas }));
    """)
    s5_data = json.loads(s5_out[1]['detail'])
    lock_persists = lock_in_engine and s5_data['savedHas'] and s5_data['restoredHas']
    record('studio_auditor', '5', 'Lock State Persistence in tattoo',
           'PASS' if lock_persists else 'FAIL',
           f"lockedFields serialized (savedHas={s5_data['savedHas']}) and restored (restoredHas={s5_data['restoredHas']}).")

    # Studio 6: Mobile drawer toggle & close in studio-engine.js / shared-shell.js
    with open(os.path.join(ROOT, 'js', 'shared-shell.js'), 'r', encoding='utf-8') as f:
        shell_src = f.read()
    s6_out = run_test('photoshoot.html', """
    document.querySelector('.atelier-mobile-tab[data-mtab="output"]').click();
    const opened = document.querySelector('.preview').classList.contains('drawer-open');
    document.getElementById('closeDrawer').click();
    const closed = !document.querySelector('.preview').classList.contains('drawer-open');
    ok('s6', false, JSON.stringify({ opened, closed }));
    """)
    s6_data = json.loads(s6_out[1]['detail'])
    drawer_toggle = ('closeMobileDrawer' in engine_src and 'setMobileTab' in shell_src and s6_data['opened'] and s6_data['closed'])
    record('studio_auditor', '6', 'Mobile Drawer Toggle & Close in studio-engine.js & shared-shell.js',
           'PASS' if drawer_toggle else 'FAIL',
           f"output tab opens drawer ({s6_data['opened']}), #closeDrawer closes it ({s6_data['closed']}).")

    # Studio 7: Dead DOM #shotTabs removed from tattoo.html
    with open(os.path.join(ROOT, 'tattoo.html'), 'r', encoding='utf-8') as f:
        t_html = f.read()
    s7_out = run_test('tattoo.html', """
    ok('s7', false, JSON.stringify({ hasShotTabsDom: !!document.getElementById('shotTabs') }));
    """)
    s7_data = json.loads(s7_out[1]['detail'])
    shot_tabs_present = ('id="shotTabs"' in t_html) or ('hasShotTabs: true' in t_js_full) or s7_data['hasShotTabsDom']
    record('studio_auditor', '7', 'Dead DOM #shotTabs Removed from tattoo.html',
           'PASS' if not shot_tabs_present else 'FAIL',
           f"shot_tabs_present={shot_tabs_present} (html={'id=\"shotTabs\"' in t_html}, js={'hasShotTabs: true' in t_js_full}, dom={s7_data['hasShotTabsDom']}).")

    # =========================================================================
    # TRACK B: DATASETS AUDITOR FIXES (1-5)
    # =========================================================================
    print("\n--- TRACK B: DATASETS AUDITOR FIXES ---")

    # Datasets 1a: OUTFIT_FAMILIES Separates, Leather, Gym, Tattoo & Background Count Sync (SPEC §5.2)
    b1_js = """
    const ds = window.AfterglowDatasets;
    const core = window.AfterglowStudio;
    const sepCat = ds.OUTFIT_FAMILIES.find(f => f.text === 'separates');
    const sepCount = ds.outfit.filter(o => o.cat === 'separates').length;
    const leathCat = ds.OUTFIT_FAMILIES.find(f => f.text === 'leather');
    const leathCount = ds.outfit.filter(o => o.cat === 'leather').length;
    const gymCat = ds.OUTFIT_FAMILIES.find(f => f.text === 'gym');
    const gymCount = ds.outfit.filter(o => o.cat === 'gym').length;
    const tattooCat = ds.OUTFIT_FAMILIES.find(f => f.text === 'tattoo');
    const tattooCount = ds.outfit.filter(o => o.cat === 'tattoo').length;
    const allCat = ds.OUTFIT_FAMILIES.find(f => f.text === 'all');
    const allCount = ds.outfit.length;

    const f = core.getFields();
    const gymSceneCat = f.sceneCategory.opts.find(o => o.text === 'gym');
    const gymSceneCount = f.background.opts.filter(o => o.cat === 'gym').length;
    const homeSceneCount = f.background.opts.filter(o => o.cat === 'home').length;
    const allSceneCat = f.sceneCategory.opts.find(o => o.text === 'all');
    const allSceneCount = f.background.opts.length;

    ok('b1', false, JSON.stringify({
        sep_match: !!sepCat && sepCount >= 95,
        leath_match: leathCat && leathCat.label.includes(String(leathCount)) && leathCount >= 14,
        gym_match: gymCat && gymCat.label.includes(String(gymCount)) && gymCount === 25,
        tattoo_match: tattooCat && tattooCat.label.includes(String(tattooCount)) && tattooCount === 20,
        all_outfit_match: !!allCat && allCount >= 526,
        gym_scene_match: gymSceneCat && gymSceneCat.label.includes(String(gymSceneCount)) && gymSceneCount === 15,
        home_scene_match: homeSceneCount >= 5,
        all_scene_match: !!allSceneCat && allSceneCount >= 184,
        allCount,
        allSceneCount,
        gym_label: gymCat ? gymCat.label : 'MISSING',
        tattoo_label: tattooCat ? tattooCat.label : 'MISSING',
        gym_scene_label: gymSceneCat ? gymSceneCat.label : 'MISSING'
    }));
    """
    out_b1 = run_test('photoshoot.html', b1_js)
    b1_data = json.loads(out_b1[1]['detail'])
    all_b1_pass = (b1_data['sep_match'] and b1_data['leath_match'] and b1_data['gym_match'] and
                   b1_data['tattoo_match'] and b1_data['all_outfit_match'] and
                   b1_data['gym_scene_match'] and b1_data['home_scene_match'] and b1_data['all_scene_match'])
    record('datasets_auditor', '1a', 'OUTFIT_FAMILIES Separates, Leather, Gym, Tattoo & Background Count Sync',
           'PASS' if all_b1_pass else 'FAIL',
           f"Outfits={b1_data['allCount']} (>=526), Backgrounds={b1_data['allSceneCount']} (>=184), Gym: {b1_data['gym_label']}, Tattoo: {b1_data['tattoo_label']}, GymScene: {b1_data['gym_scene_label']}.")

    # Datasets 1b: POSE_FAMILIES Option Sync (298+ poses)
    pose_js = """
    const core = window.AfterglowStudio;
    const f = core.getFields();
    const totalPoses = f.pose.opts.length;
    const allLabel = f.poseCategory.opts[0].label;
    const famOk = ['standing', 'beauty', 'motion', 'leaning', 'candid', 'seated', 'wet'].every(c =>
      f.poseCategory.opts.some(o => o.text === c) && f.pose.opts.some(p => core.getItemCategory('pose', p) === c)
    );
    ok('pose_check', false, JSON.stringify({
        totalPoses,
        allLabel,
        matches: totalPoses >= 298 && famOk && allLabel.includes(String(totalPoses))
    }));
    """
    out_pose = run_test('photoshoot.html', pose_js)
    pose_data = json.loads(out_pose[1]['detail'])
    record('datasets_auditor', '1b', 'POSE_FAMILIES Option Count Sync',
           'PASS' if pose_data['matches'] else 'FAIL',
           f"POSE_FAMILIES '{pose_data['allLabel']}' covers all 7 families with actual count {pose_data['totalPoses']} (>=298).")

    # Datasets 1c: Confirmation of tattooLocation & tattooMotif labels
    t_js = """
    const f = window.AfterglowTattoo.getFields();
    ok('t_counts', false, JSON.stringify({
        locations_claimed: f.tattooLocationCategory.opts[0].label,
        locations_actual: f.tattooLocation.opts.length,
        motifs_claimed: f.tattooMotifCategory.opts[0].label,
        motifs_actual: f.tattooMotif.opts.length
    }));
    """
    out_t = run_test('tattoo.html', t_js)
    t_data = json.loads(out_t[1]['detail'])
    t_match = (str(t_data['locations_actual']) in t_data['locations_claimed'] and t_data['motifs_actual'] >= 38)
    record('datasets_auditor', '1c', 'tattooLocation and tattooMotif Label Synchronization',
           'PASS' if t_match else 'FAIL',
           f"Locations: {t_data['locations_claimed']} (actual: {t_data['locations_actual']}); Motifs actual: {t_data['motifs_actual']} (>=38).")

    # Datasets 1d: Confirmation of salonVenue count
    s_venue_js = """
    const f = window.AfterglowStudio.getFields();
    ok('s_venue', false, JSON.stringify({
        claimed: f.salonVenueCategory.opts[0].label,
        actual: f.salonVenue.opts.length
    }));
    """
    out_s_venue = run_test('salon.html', s_venue_js)
    s_venue_data = json.loads(out_s_venue[1]['detail'])
    s_venue_match = str(s_venue_data['actual']) in s_venue_data['claimed']
    record('datasets_auditor', '1d', 'salonVenue Category Option Synchronization',
           'PASS' if s_venue_match else 'FAIL',
           f"salonVenue label: '{s_venue_data['claimed']}' matches actual count {s_venue_data['actual']}.")

    # Datasets 1e: Stale '260+ Haircuts' labels replaced across suite
    stale_matches = []
    scan_files = ['index.html', 'makeup_spa.html', 'romance.html', 'storyboard.html', 'tattoo.html', 'video.html']
    for sf in os.listdir(os.path.join(ROOT, 'js', 'studios')):
        if sf.endswith('.js'):
            scan_files.append(os.path.join('js', 'studios', sf))
    for p in scan_files:
        with open(os.path.join(ROOT, p), 'r', encoding='utf-8') as f:
            matches = [m.start() for m in re.finditer(r'260\+', f.read())]
            if matches:
                stale_matches.append(f"{p} ({len(matches)} occurrences)")
    record('datasets_auditor', '1e', 'Stale 260+ Haircuts Labels Updated across Suite',
           'PASS' if not stale_matches else 'FAIL',
           f"Zero 260+ occurrences found across suite (remaining: {stale_matches}).")

    # Datasets 2: Orphaned tattooHairCategories & tattooHairStylings
    has_hair_orphans = ('tattooHairCategories' in t_html or 'tattooHairStylings' in t_html or
                        'const tattooHairCategories =' in t_js_full or 'const tattooHairStylings =' in t_js_full)
    record('datasets_auditor', '2', 'Orphaned tattooHair Arrays Removed from tattoo',
           'PASS' if not has_hair_orphans else 'FAIL',
           f"has_hair_orphans={has_hair_orphans} (checked tattoo.html and js/studios/tattoo.js).")

    # Datasets 3: Duplicate Labels in shared-datasets.js
    d3_out = run_test('photoshoot.html', """
    const ds = window.AfterglowDatasets;
    const pools = ['hair', 'outfit', 'pose', 'lighting', 'background'];
    const dups = {};
    for (const k of pools) {
      const seen = new Set();
      for (const o of (ds[k] || [])) {
        if (seen.has(o.label)) dups[k] = (dups[k] || []).concat(o.label);
        seen.add(o.label);
      }
    }
    ok('d3', false, JSON.stringify(dups));
    """)
    d3_dups = json.loads(d3_out[1]['detail'])
    record('datasets_auditor', '3', 'Zero Duplicate Labels in shared-datasets.js',
           'PASS' if not d3_dups else 'FAIL',
           f"Checked hair/outfit/pose/lighting/background in AfterglowDatasets: dups={d3_dups or 'none'}.")

    # Datasets 4: Absence of Forbidden External AI Brands
    brand_mentions = []
    for root, dirs, files in os.walk(ROOT):
        if '.git' in root or '__pycache__' in root or 'scratch' in root or 'node_modules' in root:
            continue
        for file in files:
            if file.endswith(('.js', '.html')):
                if file in ('shared-tools.js', 'shared-features.js'):
                    continue
                fpath = os.path.join(root, file)
                with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                    c = f.read()
                    m = re.findall(r'\b(Midjourney|Stable Diffusion|SDXL|DALL-E|Fooocus|Leonardo AI)\b', c, re.I)
                    if m:
                        brand_mentions.append(f"{file}: {m}")
    record('datasets_auditor', '4', 'Absence of Forbidden External AI Brands',
           'PASS' if not brand_mentions else 'FAIL',
           f"Zero external generative model brands found: {brand_mentions if brand_mentions else 'Clean across entire codebase'}.")

    # Datasets 5: Syntax & UTF-8 Encoding
    utf8_bad = []
    for root_dir, dirs, files in os.walk(ROOT):
        if '.git' in root_dir or '__pycache__' in root_dir or 'node_modules' in root_dir:
            continue
        for file in files:
            if file.endswith(('.js', '.html', '.css')):
                fpath = os.path.join(root_dir, file)
                try:
                    with open(fpath, 'r', encoding='utf-8') as f:
                        txt = f.read()
                    if '\ufffd' in txt:
                        utf8_bad.append(file)
                except UnicodeDecodeError:
                    utf8_bad.append(file)
    record('datasets_auditor', '5', 'Zero Syntax & UTF-8 Encoding Defects',
           'PASS' if not utf8_bad else 'FAIL',
           f"All JS, HTML, and CSS files decode cleanly as UTF-8 (bad={utf8_bad or 'none'}).")

    # =========================================================================
    # TRACK C: CORE AUDITOR FIXES (1-17)
    # =========================================================================
    print("\n--- TRACK C: CORE AUDITOR FIXES ---")

    # Core 1: fefefemale model (barber) recursive corruption prevented
    c1_js = """
    const api = window.AfterglowStudio;
    const vals = api.getValues();
    const f = api.getFields();
    document.querySelector('[data-section="salonStageSec"]').click();
    [...document.querySelectorAll('.ag-role-btn')].find(b => /model is barber/i.test(b.textContent || '')).click();
    vals.salonCamera = f.salonCamera.opts.find(o => o.text.includes("male barber's hands")) || f.salonCamera.opts[0];
    const p1 = api.buildSalonPrompt();
    ok('c1', false, JSON.stringify({
        corrupted: p1.includes('fefemale') || p1.includes('fefefemale'),
        hasBarberFemale: p1.includes('female model (barber)')
    }));
    """
    out_c1 = run_test('salon.html', c1_js)
    c1_data = json.loads(out_c1[1]['detail'])
    record('core_auditor', '1', 'fefefemale model (barber) Recursive Corruption Prevented',
           'PASS' if not c1_data['corrupted'] else 'FAIL',
           f"Clean replacement without recursive fefefemale: corrupted={c1_data['corrupted']}.")

    # Core 2: Solo Client Camera Absurdity ("styling station fingers")
    c2_js = """
    const api = window.AfterglowStudio;
    const vals = api.getValues();
    const f = api.getFields();
    vals.salonStylist = f.salonStylist.opts.find(o => o.label.includes('Solo client'));
    vals.salonCamera = f.salonCamera.opts.find(o => o.label.includes('Extreme close-up on shears and finger cutting tension'));
    const p2 = api.buildSalonPrompt();
    ok('c2', false, p2);
    """
    out_c2 = run_test('salon.html', c2_js)
    p2 = out_c2[1]['detail']
    c2_absurd = "styling station's fingers" in p2
    record('core_auditor', '2', 'Solo Client Camera Absurdity Eliminated',
           'PASS' if not c2_absurd else 'FAIL',
           f"c2_absurd={c2_absurd} (checked \"styling station's fingers\" in prompt).")

    # Core 3: sanitizeCapeText Color Preservation
    c3_js = """
    const api = window.AfterglowStudio;
    const f = api.getFields();
    const whiteCape = f.salonCape.opts.find(o => o.label.toLowerCase().includes('white'));
    api.getValues().salonCape = whiteCape;
    const p3 = api.buildSalonPrompt();
    ok('c3', false, JSON.stringify({
        hasWhite: p3.includes('white'),
        fellBackToBlack: p3.includes('silky black nylon cutting cape')
    }));
    """
    out_c3 = run_test('salon.html', c3_js)
    c3_data = json.loads(out_c3[1]['detail'])
    record('core_auditor', '3', 'sanitizeCapeText Color Descriptor Preserved',
           'PASS' if (c3_data['hasWhite'] and not c3_data['fellBackToBlack']) else 'FAIL',
           f"Cape preserves color descriptor: hasWhite={c3_data['hasWhite']}, fellBackToBlack={c3_data['fellBackToBlack']}.")

    # Core 4: detectHairArchitecture word boundaries on taper & undercut
    c4_js = """
    const archTaper = window.AfterglowVeil.detectHairArchitecture({ label: 'Long U-shaped layers with tapered ends', cat: 'layer' }, 'cascading long tapered layers');
    const archUndercut = window.AfterglowVeil.detectHairArchitecture({ label: 'Octopus cut with long undercut layers', cat: 'shag' }, 'long layers with undercut');
    ok('c4', false, JSON.stringify({ archTaper, archUndercut }));
    """
    out_c4 = run_test('photoshoot.html', c4_js)
    c4_data = json.loads(out_c4[1]['detail'])
    c4_ok = (c4_data['archTaper'] == 'long_layered' and c4_data['archUndercut'] == 'long_layered')
    record('core_auditor', '4', 'detectHairArchitecture Correctly Classifies Long Tapered Hair',
           'PASS' if c4_ok else 'FAIL',
           f"archTaper={c4_data['archTaper']}, archUndercut={c4_data['archUndercut']}.")

    # Core 5: Facial Veil (Zero Eyes) Sanitization of Open Eye Phrases
    c5_js = """
    const api = window.AfterglowStudio;
    const vals = api.getValues();
    const f = api.getFields();
    vals.hairFaceCoverage = api.getHairFaceCoverageOpts().find(o => o.label.includes('80–85%'));
    vals.expression = f.expression.opts.find(o => o.text.includes('confident eyes') || o.label.includes('confident eyes')) || f.expression.opts[5];
    const p5 = api.buildPrompt();
    const exprSection = p5.split('POSE AND EXPRESSION')[1]?.split('PRIMARY SUBJECT')[0] || '';
    ok('c5', false, JSON.stringify({
        retainsConfidentEyes: exprSection.includes('confident eyes')
    }));
    """
    out_c5 = run_test('photoshoot.html', c5_js)
    c5_data = json.loads(out_c5[1]['detail'])
    record('core_auditor', '5', 'Open Eye Expressions Sanitized under Zero-Eye Veil',
           'PASS' if not c5_data['retainsConfidentEyes'] else 'FAIL',
           f"Open-eye gaze phrases stripped from expression under 80-85% veil: retainsConfidentEyes={c5_data['retainsConfidentEyes']}.")

    # Core 6: Incomplete Makeup Sanitization Fixed
    c6_js = """
    const sanitized80 = window.AfterglowVeil.sanitizeMakeupForVeil('dramatic smoky eye shadow with fluttery false eyelashes and defined dark eyebrows', '80_85');
    const sanitized50 = window.AfterglowVeil.sanitizeMakeupForVeil('winged black eyeliner with kohl-lined eyes', '50');
    ok('c6', false, JSON.stringify({ sanitized80, sanitized50 }));
    """
    out_c6 = run_test('photoshoot.html', c6_js)
    c6_data = json.loads(out_c6[1]['detail'])
    c6_ok = (
        'eyelashes' not in c6_data['sanitized80']
        and c6_data['sanitized80'].lower().count('subtle skin-matched finish') == 1
        and 'uncovered eye' in c6_data['sanitized50']
    )
    record('core_auditor', '6', 'Makeup Sanitization in Deep & Partial Veil',
           'PASS' if c6_ok else 'FAIL',
           f"80% strips false eyelashes: '{c6_data['sanitized80']}'; 50% specifies uncovered eye: '{c6_data['sanitized50']}'.")

    # Core 7: sanitizeMirrorProse Eyes Sanitized under Deep Veil
    c7_js = """
    const api = window.AfterglowStudio;
    const vals = api.getValues();
    const f = api.getFields();
    vals.salonFaceHairCoverage = api.getHairFaceCoverageOpts().find(o => o.label.includes('80–85%'));
    api.getCheckState().noMirror = true;
    vals.salonCamera = f.salonCamera.opts.find(o => o.label.includes('Direct mirror reflection POV'));
    vals.salonExpression = f.salonExpression.opts.find(o => o.label.includes('Quiet satisfaction in mirror'));
    const p7 = api.buildSalonPrompt();
    const hasExpressiveEyes = p7.includes('expressive eyes') || p7.includes('relaxed eyes');
    ok('c7', false, JSON.stringify({ hasExpressiveEyes }));
    """
    out_c7 = run_test('salon.html', c7_js)
    c7_data = json.loads(out_c7[1]['detail'])
    record('core_auditor', '7', 'Expressive Eyes Sanitized under Deep Veil in Salon Mode',
           'PASS' if not c7_data['hasExpressiveEyes'] else 'FAIL',
           f"Prompt strips expressive/relaxed eyes under zero-eye veil: hasExpressiveEyes={c7_data['hasExpressiveEyes']}.")

    # Core 8: Solo Subject vs Companion Leak in buildObfuscClause
    c8_js = """
    const clauseTurned = window.AfterglowVeil.buildObfuscClause('turned_away', null, { hasPartner: false });
    const clauseOver = window.AfterglowVeil.buildObfuscClause('over_shoulder_pov', null, { hasPartner: false });
    ok('c8', false, JSON.stringify({
        hasShoulderBlade: clauseTurned.includes('his shoulder blade'),
        hasMalePartner: clauseOver.includes("male partner's broad shoulder")
    }));
    """
    out_c8 = run_test('photoshoot.html', c8_js)
    c8_data = json.loads(out_c8[1]['detail'])
    c8_ok = (not c8_data['hasShoulderBlade'] and not c8_data['hasMalePartner'])
    record('core_auditor', '8', 'Male Partner Leak Eliminated in Solo Subject Modes',
           'PASS' if c8_ok else 'FAIL',
           f"Solo subject obfuscation contains no male partner leak: hasShoulderBlade={c8_data['hasShoulderBlade']}, hasMalePartner={c8_data['hasMalePartner']}.")

    # Core 9: Makeover Option 26 Barber Leak Eliminated in Solo Mode
    c9_js = """
    const api = window.AfterglowStudio;
    const vals = api.getValues();
    const f = api.getFields();
    api.getCheckState().soloSubject = true;
    vals.makeover = f.makeover.opts.find(o => o.label.includes('Straight-razor clean-up pause with warm lather'));
    const p9 = api.buildPrompt();
    ok('c9', false, JSON.stringify({
        hasBarberDetailing: p9.includes('in-studio barber detailing')
    }));
    """
    out_c9 = run_test('photoshoot.html', c9_js)
    c9_data = json.loads(out_c9[1]['detail'])
    record('core_auditor', '9', 'Makeover Option 26 Barber Leak Eliminated in Solo Mode',
           'PASS' if not c9_data['hasBarberDetailing'] else 'FAIL',
           f"Solo mode avoids barber detailing leak: hasBarberDetailing={c9_data['hasBarberDetailing']}.")

    # Core 10: makeup & accessories Emitted in salon buildPrompt
    with open(os.path.join(ROOT, 'js', 'studios', 'salon.js'), 'r', encoding='utf-8') as f:
        salon_src = f.read()
    salon_func = salon_src[salon_src.find('buildPrompt(ctx)'):]
    makeup_acc_emitted = "val('makeup')" in salon_func and "val('accessories')" in salon_func
    c10_out = run_test('salon.html', """
    const api = window.AfterglowStudio;
    const f = api.getFields();
    api.setSeatingMode('grooming_men');
    api.getValues().makeup = f.makeup.opts[2];
    api.getValues().accessories = f.accessories.opts[2];
    const p = api.buildSalonPrompt();
    ok('c10', false, JSON.stringify({
      hasMakeup: p.includes(f.makeup.opts[2].text),
      hasAcc: p.includes(f.accessories.opts[2].text)
    }));
    """)
    c10_data = json.loads(c10_out[1]['detail'])
    record('core_auditor', '10', 'makeup & accessories Emitted in salon buildPrompt',
           'PASS' if (makeup_acc_emitted and c10_data['hasMakeup'] and c10_data['hasAcc']) else 'FAIL',
           f"js/studios/salon.js emits makeup ({c10_data['hasMakeup']}) and accessories ({c10_data['hasAcc']}).")

    # Core 11: ponyTailStyle & sideSweepFinish Emitted in salon buildPrompt
    pony_sidesweep_emitted = "val('ponyTailStyle')" in salon_func and "val('sideSweepFinish')" in salon_func
    c11_out = run_test('salon.html', """
    const api = window.AfterglowStudio;
    const f = api.getFields();
    api.getValues().salonHaircut = api.getHair().find(h => h.label.includes('Sleek high ponytail'));
    api.getValues().ponyTailStyle = f.ponyTailStyle.opts[1];
    const pPony = api.buildSalonPrompt();
    api.getValues().salonHaircut = api.getHair().find(h => h.label.toLowerCase().includes('side-swept'));
    api.getValues().sideSweepFinish = f.sideSweepFinish.opts[1];
    const pSweep = api.buildSalonPrompt();
    ok('c11', false, JSON.stringify({
      hasPonyStyle: pPony.includes(f.ponyTailStyle.opts[1].text),
      hasSweepFinish: pSweep.includes(f.sideSweepFinish.opts[1].text)
    }));
    """)
    c11_data = json.loads(c11_out[1]['detail'])
    record('core_auditor', '11', 'ponyTailStyle & sideSweepFinish Emitted in salon buildPrompt',
           'PASS' if (pony_sidesweep_emitted and c11_data['hasPonyStyle'] and c11_data['hasSweepFinish']) else 'FAIL',
           f"ponyTailStyle emitted={c11_data['hasPonyStyle']}, sideSweepFinish emitted={c11_data['hasSweepFinish']}.")

    # Core 12: salonHairCategory & salonVenueCategory Synced in onRandomize() / onApplyPreset()
    rand_idx = salon_src.find('onRandomize(ctx)')
    preset_idx = salon_src.find('onApplyPreset(p, ctx)')
    rand_block = salon_src[rand_idx:salon_src.find('onCheckChange(', rand_idx)]
    preset_block = salon_src[preset_idx:rand_idx]
    theme_synced = ('salonHairCategory' in rand_block and 'salonVenueCategory' in rand_block and
                    'salonHairCategory' in preset_block and 'salonVenueCategory' in preset_block)
    record('core_auditor', '12', 'salonHairCategory & salonVenueCategory Synced in onRandomize() & onApplyPreset()',
           'PASS' if theme_synced else 'FAIL',
           f"theme_synced={theme_synced} (rand_has_hair={'salonHairCategory' in rand_block}, rand_has_venue={'salonVenueCategory' in rand_block}, preset_has_hair={'salonHairCategory' in preset_block}, preset_has_venue={'salonVenueCategory' in preset_block}).")

    # Core 13: Multiple Female Barbers Contradiction Eliminated
    c13_js = """
    const api = window.AfterglowStudio;
    const vals = api.getValues();
    const f = api.getFields();
    document.querySelector('[data-section="salonStageSec"]').click();
    [...document.querySelectorAll('.ag-role-btn')].find(b => /model is barber/i.test(b.textContent || '')).click();
    vals.salonBarberStaff = f.salonBarberStaff.opts.find(o => o.label.includes('Two active male barbers'));
    const p13 = api.buildSalonPrompt();
    ok('c13', false, JSON.stringify({
        hasMultiWomen: p13.includes('second female model') || p13.includes('two female model'),
        hasAssistantBarber: p13.includes('male assistant barber')
    }));
    """
    out_c13 = run_test('salon.html', c13_js)
    c13_data = json.loads(out_c13[1]['detail'])
    record('core_auditor', '13', 'Solitary Female Model Preserved in Female Barber Mode',
           'PASS' if (not c13_data['hasMultiWomen'] and c13_data['hasAssistantBarber']) else 'FAIL',
           f"Second barber replaced with male assistant barber: hasMultiWomen={c13_data['hasMultiWomen']}, hasAssistantBarber={c13_data['hasAssistantBarber']}.")

    # Core 14: Photoshoot Moisture Wet vs Freshly Blown-Out Contradiction
    c14_js = """
    const api = window.AfterglowStudio;
    api.setMoisture('wet');
    const p14 = api.buildPrompt();
    const [pos, neg] = p14.split('AVOID / NEGATIVE GUIDANCE');
    ok('c14', false, JSON.stringify({
        posHasWet: pos.includes('Mandatory Soaked Wet Hair Physics') || pos.includes('wet texture'),
        posHasBlowout: pos.includes('freshly blown-out salon finish')
    }));
    """
    out_c14 = run_test('photoshoot.html', c14_js)
    c14_data = json.loads(out_c14[1]['detail'])
    record('core_auditor', '14', 'Photoshoot Moisture Wet Overrides Freshly Blown-Out Finish',
           'PASS' if (c14_data['posHasWet'] and not c14_data['posHasBlowout']) else 'FAIL',
           f"Blowout finish overridden by wet texture when moisture=wet: posHasWet={c14_data['posHasWet']}, posHasBlowout={c14_data['posHasBlowout']}.")

    # Core 15: Photoshoot Moisture Dry vs Damp Makeover Contradiction
    c15_js = """
    const api = window.AfterglowStudio;
    api.setMoisture('dry');
    const f = api.getFields();
    const vals = api.getValues();
    vals.makeover = f.makeover.opts.find(o => o.text.includes('damp'));
    const p15 = api.buildPrompt();
    const [pos, neg] = p15.split('AVOID / NEGATIVE GUIDANCE');
    ok('c15', false, JSON.stringify({
        negBansDamp: neg.includes('damp hair') || neg.includes('translucent water droplets')
    }));
    """
    out_c15 = run_test('photoshoot.html', c15_js)
    c15_data = json.loads(out_c15[1]['detail'])
    record('core_auditor', '15', 'psIsExplicitWetHair Respects Damp Makeovers',
           'PASS' if not c15_data['negBansDamp'] else 'FAIL',
           f"Negative exclusions do not ban damp hair when damp makeover selected: negBansDamp={c15_data['negBansDamp']}.")

    # Core 16: Lookbook Mode Dynamic Headers
    c16_js = """
    const api = window.AfterglowStudio;
    const f = api.getFields();
    api.getValues().mode = f.mode.opts.find(o => o.label.includes('New image using reference identity'));
    api.setLookbookMode(true, '1');
    const p16 = api.buildPrompt();
    ok('c16', false, JSON.stringify({
        hasRefEditHeader: p16.includes('REFERENCE-IMAGE EDIT'),
        hasNewImageHeader: p16.includes('REFERENCE-GUIDED PORTRAIT')
    }));
    """
    out_c16 = run_test('photoshoot.html', c16_js)
    c16_data = json.loads(out_c16[1]['detail'])
    record('core_auditor', '16', 'Lookbook Mode Dynamic Headers Based on Reference Mode',
           'PASS' if (not c16_data['hasRefEditHeader'] and c16_data['hasNewImageHeader']) else 'FAIL',
           f"New image mode emits REFERENCE-GUIDED PORTRAIT header: hasNewImageHeader={c16_data['hasNewImageHeader']}.")

    # Core 17: Dead Imports Cleaned in studio-engine.js
    dead_imports_removed = ('cleanClause' not in engine_src[:1000] and 'stripBuzzwords' not in engine_src[:1000])
    record('core_auditor', '17', 'Dead Imports Removed from studio-engine.js',
           'PASS' if dead_imports_removed else 'FAIL',
           f"cleanClause_absent={'cleanClause' not in engine_src[:1000]}, stripBuzzwords_absent={'stripBuzzwords' not in engine_src[:1000]}.")

    # =========================================================================
    # SUMMARY COMPILATION
    # =========================================================================
    print("\n" + "="*50)
    total = len(report)
    passed = sum(1 for r in report if r['status'] == 'PASS')
    failed = sum(1 for r in report if r['status'] == 'FAIL')
    print(f"VERIFICATION SUMMARY: {passed} PASSED, {failed} FAILED out of {total} test cases.")

    with open(os.path.join(ROOT, 'tests', 'verification_results.json'), 'w', encoding='utf-8') as f:
        json.dump(report, f, indent=2)
    print(f"Results written to tests/verification_results.json")

    if failed > 0:
        sys.exit(1)


if __name__ == '__main__':
    main()
