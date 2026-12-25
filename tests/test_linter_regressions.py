"""Automated regression tests for shared-linter.js, shared-tools.js, Vault upgrades, and PWA wiring."""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STUDIOS = [
    'photoshoot.html', 'salon.html', 'tattoo.html', 'makeup_spa.html',
    'video.html', 'storyboard.html', 'romance.html', 'gym.html',
    'beach_resort.html', 'transformation.html', 'image_doctor.html',
]


def test_html_and_pwa_wiring():
    failures = []
    for fname in STUDIOS:
        path = os.path.join(ROOT, fname)
        with open(path, 'r', encoding='utf-8') as f:
            html = f.read()
        for needle in ('manifest.json', 'icon.svg', 'js/shared-tools.js', 'js/shared-features.js'):
            if needle not in html:
                failures.append(f'{fname}: missing {needle}')
    for required in ('manifest.json', 'icon.svg', 'sw.js', 'js/shared-tools.js', 'js/shared-features.js'):
        if not os.path.exists(os.path.join(ROOT, required)):
            failures.append(f'missing root file: {required}')
    with open(os.path.join(ROOT, 'index.html'), 'r', encoding='utf-8') as f:
        hub = f.read()
    for needle in ('manifest.json', 'icon.svg', 'sw.js'):
        if needle not in hub:
            failures.append(f'index.html: missing {needle}')
    return failures


def test_js_node_checks():
    node_script = r"""
const fs = require('fs');
const path = require('path');
const root = process.argv[1];

// Minimal DOM/browser mocks
const store = new Map();
global.localStorage = {
  getItem: k => store.has(k) ? store.get(k) : null,
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: k => store.delete(k),
};
const elStub = () => ({
  value: '', textContent: '', innerHTML: '', dataset: {}, style: {},
  classList: { add(){}, remove(){}, toggle(){}, contains(){ return false; } },
  addEventListener(){}, setAttribute(){}, appendChild(){}, insertBefore(){},
  querySelector: () => null, querySelectorAll: () => [],
  parentElement: { insertBefore(){}, querySelector: () => null },
});
global.location = { pathname: '/photoshoot.html', search: '', hash: '', protocol: 'file:', hostname: '' };
global.document = {
  readyState: 'loading',
  body: { appendChild(){}, append(){}, dataset: { studio: 'photoshoot' } },
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => [],
  createElement: elStub,
  addEventListener(){},
  dispatchEvent(){},
};
global.window = global;
global.CustomEvent = class { constructor(type, init){ this.type = type; this.detail = init?.detail; } };
global.navigator = {};

eval(fs.readFileSync(path.join(root, 'js/shared-linter.js'), 'utf8'));
eval(fs.readFileSync(path.join(root, 'js/shared-tools.js'), 'utf8'));
eval(fs.readFileSync(path.join(root, 'js/shared-features.js'), 'utf8'));
eval(fs.readFileSync(path.join(root, 'js/shared-vault.js'), 'utf8'));

const errors = [];
const assert = (cond, msg) => { if (!cond) errors.push(msg); };

// 1. Linter: negative/avoid clauses must NOT leak into positive contradiction checks
if (window.AfterglowLinter && typeof window.AfterglowLinter.lint === 'function') {
  const cleanPrompt = [
    'Editorial portrait of a woman in a softly lit salon with lived-in mirrors and natural background depth.',
    'AVOID / NEGATIVE GUIDANCE:',
    'bokeh, blurred background, black shirt, neon lighting, cartoon, plastic skin'
  ].join('\n');
  const resClean = window.AfterglowLinter.lint(cleanPrompt);
  const issues = Array.isArray(resClean) ? resClean : (resClean?.issues || []);
  assert(issues.length === 0, `Expected 0 issues for clean prompt with negative block, got ${JSON.stringify(issues)}`);
}

// 2. Tools: output adapters
const sample = 'Editorial portrait of a woman with chin-length bob, warm window light.\n\nAVOID / NEGATIVE GUIDANCE:\nblurry, extra fingers, watermark';
const flux = window.AfterglowTools.formatPrompt(sample, 'flux', { tighten: false });
assert(!/AVOID \/ NEGATIVE/i.test(flux), 'Flux adapter must strip negative section');
const mj = window.AfterglowTools.formatPrompt(sample, 'mj', { tighten: false });
assert(mj.includes('--no '), 'Midjourney adapter must emit --no flag');
const sdxl = window.AfterglowTools.formatPrompt(sample, 'sdxl', { tighten: false });
assert(sdxl.includes('POSITIVE:') && sdxl.includes('NEGATIVE:'), 'SDXL adapter must emit POSITIVE/NEGATIVE headers');
const vid = window.AfterglowTools.formatPrompt(sample, 'video', { tighten: false });
assert(vid.includes('[SHOT DIRECTION]'), 'Video adapter must emit [SHOT DIRECTION]');

// 3. Tools: compressor
const verbose = 'Ultra-detailed editorial portrait of a woman with soft natural lighting, authentic photographic realism, magazine-quality composition.';
const tight = window.AfterglowTools.compressPrompt(verbose, 50);
assert(tight.length < verbose.length, 'Compressor must shorten verbose filler phrases');

// 4. Tools: word diff
const d = window.AfterglowTools.computeWordDiff('warm light portrait', 'cool light portrait');
assert(d.left.some(t => t.type === 'del' && t.text === 'warm'), 'Diff must mark removed word');
assert(d.right.some(t => t.type === 'add' && t.text === 'cool'), 'Diff must mark added word');

// 5. Vault: previewImportData + boards
window.AfterglowVault.addEntry({ title: 'Existing', promptText: 'Prompt A', tags: ['test'] });
const preview = window.AfterglowVault.previewImportData({
  items: [
    { prompt: 'Prompt A', title: 'Dup' },
    { prompt: 'Prompt B', title: 'New' },
  ],
  boards: [{ name: 'Board 1', shots: [{ promptId: 'x', note: 'hi' }] }]
});
assert(preview.newCount === 1 && preview.dupCount === 1 && preview.boardCount === 1,
  `Unexpected import preview: ${JSON.stringify(preview)}`);

// 6. Features: palettes, times, neg presets, tone rewriter
assert(window.AfterglowFeatures.PALETTES.length >= 6, 'Expected >= 6 color palettes');
assert(window.AfterglowFeatures.TIMES.length >= 6, 'Expected >= 6 time/weather presets');
assert(window.AfterglowFeatures.NEG_PRESETS.length >= 5, 'Expected >= 5 negative bundles');
const callSheet = window.AfterglowFeatures.rewriteTone('Warm portrait. Soft bob haircut.', 'callsheet');
assert(callSheet.includes('PRODUCTION CALL-SHEET'), 'Call-sheet tone rewriter failed');
const tagTone = window.AfterglowFeatures.rewriteTone('Warm portrait, soft bob haircut, golden hour.', 'tags');
assert(tagTone.includes('Warm portrait'), 'Tag tone rewriter failed');

// 7. Health checker & unified layer registration
assert(typeof window.AfterglowTools.registerLayer === 'function', 'registerLayer must exist');
const hClean = window.AfterglowTools.analyzePromptHealth('Editorial portrait of a woman in warm sunlit window.');
assert(hClean.length === 0, 'Clean prompt should have 0 health notes');
const hPlaceholder = window.AfterglowTools.analyzePromptHealth('Portrait with [TBD] lighting and undefined fabric.');
assert(hPlaceholder.length >= 1, 'Placeholder prompt should trigger health warning');
const hDup = window.AfterglowTools.analyzePromptHealth('soft golden window key light portrait and soft golden window key light portrait.');
assert(hDup.some(n => /Repeated phrase/i.test(n)), 'Repeated 5-word phrase should trigger health warning');

// 8. Identity Card pipeline must preserve prompt body and negatives (no literal "undefined")
localStorage.setItem('afterglow_identity_v1', JSON.stringify({ age: 'mid-20s', eyes: 'dark brown' }));
localStorage.setItem('afterglow_identity_on_v1_photoshoot', '1');
const idOut = window.AfterglowTools.runPipeline('Editorial bob portrait\n\nAVOID / NEGATIVE GUIDANCE:\nblurry');
assert(idOut.staged.includes('Model Identity Anchor'), 'Identity anchor should be prepended');
assert(idOut.staged.includes('Editorial bob portrait'), 'Prompt body must be preserved when Identity is enabled');
assert(idOut.staged.includes('blurry'), 'Negative guidance must be preserved when Identity is enabled');
assert(!idOut.staged.includes('undefined'), 'Identity pipeline must not emit literal undefined');
localStorage.removeItem('afterglow_identity_on_v1_photoshoot');

// 9. compressPrompt keepStructure preserves line breaks in raw mode
const kept = window.AfterglowTools.compressPrompt('Line one\n\nLine two', 0, { keepStructure: true });
assert(kept.includes('\n\n'), 'keepStructure should preserve paragraph breaks');

// 10. Vault importJsonData preserves Campaign Board shot status & seed
const addedB = window.AfterglowVault.importJsonData({
  items: [{ id: 'p_keep', prompt: 'Keeper shot prompt', title: 'Keeper Shot' }],
  boards: [{ name: 'Preserved Board', shots: [{ promptId: 'p_keep', status: 'Keeper', seed: '98765', note: 'hero' }] }]
});
assert(addedB === 1, 'Expected 1 imported prompt');
const savedBoard = window.AfterglowVault.getBoards().find(b => b.name === 'Preserved Board');
assert(savedBoard && savedBoard.shots[0].status === 'Keeper' && savedBoard.shots[0].seed === '98765',
  `Board shot status/seed lost on import: ${JSON.stringify(savedBoard)}`);

console.log(JSON.stringify({ ok: errors.length === 0, errors }));
process.exit(errors.length ? 1 : 0);
"""
    res = subprocess.run(['node', '-e', node_script, ROOT], capture_output=True, text=True)
    if res.returncode != 0:
        return [f'Node checks failed: {res.stdout.strip()} {res.stderr.strip()}']
    return []


def test_extra_regressions():
    failures = []
    with open(os.path.join(ROOT, 'js', 'shared-shell.js'), encoding='utf-8') as f:
        shell_src = f.read()
    if 'prefers-color-scheme: dark' not in shell_src:
        failures.append('shared-shell.js missing OS dark-mode fallback')
    if '#agDiffModal.open' not in shell_src:
        failures.append('shared-shell.js Escape guard missing tool modals')
    with open(os.path.join(ROOT, 'index.html'), encoding='utf-8') as f:
        idx_src = f.read()
    if 'prefers-color-scheme: dark' not in idx_src:
        failures.append('index.html missing OS dark-mode fallback')
    with open(os.path.join(ROOT, 'js', 'studio-engine.js'), encoding='utf-8') as f:
        eng_src = f.read()
    if eng_src.count('syncRoleBar()') < 6:
        failures.append('studio-engine.js missing syncRoleBar() calls in undo/redo/reset/preset/history')
    with open(os.path.join(ROOT, 'sw.js'), encoding='utf-8') as f:
        sw_src = f.read()
    for studio_file in ['photoshoot.html', 'salon.html', 'js/studios/photoshoot.js', 'js/studios/salon.js']:
        if studio_file not in sw_src:
            failures.append(f'sw.js missing precache entry for {studio_file}')
    if 'agRoleContextPill' not in eng_src:
        failures.append('studio-engine.js missing compact role context pill for non-role tabs')
    for fname, expected_sec in [
        ('salon.js', "sectionId: 'salonStageSec'"),
        ('tattoo.js', "sectionId: 'tattooSessionSec'"),
        ('makeup_spa.js', "sectionId: 'prepRitualSec'"),
        ('gym.js', "sectionId: 'gymWorkoutSec'")
    ]:
        with open(os.path.join(ROOT, 'js', 'studios', fname), encoding='utf-8') as f:
            s_src = f.read()
        if 'salon-seating-switch-card' in s_src:
            failures.append(f'{fname} still contains duplicate salon-seating-switch-card')
        if expected_sec not in s_src:
            failures.append(f'{fname} missing roleToggle {expected_sec}')
    for fname in ['tattoo.js', 'makeup_spa.js', 'gym.js']:
        with open(os.path.join(ROOT, 'js', 'studios', fname), encoding='utf-8') as f:
            s_src = f.read()
        if 'filterOpts:' not in s_src:
            failures.append(f'{fname} missing role-based filterOpts on primary action field')
    return failures


def _extract_js_block(src, marker):
    idx = src.find(marker)
    if idx == -1:
        return None
    brace_start = src.find('{', idx)
    if brace_start == -1:
        return None
    depth = 0
    for i in range(brace_start, len(src)):
        ch = src[i]
        if ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0:
                return src[brace_start:i + 1]
    return None


def test_salon_2x3_role_station():
    failures = []
    salon_path = os.path.join(ROOT, 'js', 'studios', 'salon.js')
    with open(salon_path, 'r', encoding='utf-8') as f:
        src = f.read()

    # 1. roleToggle.subToggle exposes chair, stool, and standing for BOTH roles (no isVisible hiding it from barber mode)
    sub_block = _extract_js_block(src, 'subToggle:')
    if not sub_block:
        failures.append('salon.js missing roleToggle.subToggle block')
    else:
        for opt_val in ('chair', 'stool', 'standing'):
            if f"id: '{opt_val}'" not in sub_block and f'id: "{opt_val}"' not in sub_block:
                failures.append(f"salon.js roleToggle.subToggle.options missing '{opt_val}'")
        if 'isVisible' in sub_block:
            failures.append('salon.js roleToggle.subToggle must not define isVisible (must stay visible in barber mode)')

    # 2. Required new arrays, fields, and sanitizer helper
    for symbol in (
        'salonStandingClientPoses',
        'salonStandingBarberPoses',
        'salonBarberStoolProximity',
        'salonStandingPose',
        'sanitizeStanding',
    ):
        if symbol not in src:
            failures.append(f'salon.js missing required symbol: {symbol}')

    # 3. Orthogonal 2x3 (salonRole x salonStation) state, combinations, and standing negatives
    for state_var in ('let salonRole', 'let salonStation'):
        if state_var not in src:
            failures.append(f'salon.js missing orthogonal state declaration: {state_var}')
    if 'salonSeatingMode' in src:
        failures.append('salon.js still contains leftover salonSeatingMode reference')

    for role_val in ('client', 'barber'):
        if f"salonRole === '{role_val}'" not in src and f'salonRole === "{role_val}"' not in src:
            failures.append(f"salon.js missing salonRole === '{role_val}' handling")
    for station_val in ('chair', 'stool', 'standing'):
        if f"salonStation === '{station_val}'" not in src and f'salonStation === "{station_val}"' not in src:
            failures.append(f"salon.js missing salonStation === '{station_val}' handling")

    lower_src = src.lower()
    for neg_term in ('barber chair', 'stool', 'seated client'):
        if neg_term not in lower_src:
            failures.append(f"salon.js missing standing negative guidance term: '{neg_term}'")

    # 4. Legacy localStorage migration (ssm: 'grooming_men' | 'stool' | 'chair') preserved
    for legacy_val in ('grooming_men', 'stool', 'chair'):
        if f"'{legacy_val}'" not in src and f'"{legacy_val}"' not in src:
            failures.append(f"salon.js missing legacy ssm migration value: '{legacy_val}'")
    if 'ssm' not in src:
        failures.append('salon.js missing legacy ssm serialization/migration key')
    if 'getLegacySeatingMode' not in src:
        failures.append('salon.js missing getLegacySeatingMode helper')

    return failures


def main():
    failures = []
    failures.extend(test_html_and_pwa_wiring())
    failures.extend(test_js_node_checks())
    failures.extend(test_extra_regressions())
    failures.extend(test_salon_2x3_role_station())
    if failures:
        print('FAILURES:')
        for msg in failures:
            print(' -', msg)
        sys.exit(1)
    print('PASS: test_linter_regressions.py (HTML/PWA wiring, linter, adapters, compressor, diff, vault preview, salon 2x3)')


if __name__ == '__main__':
    main()
