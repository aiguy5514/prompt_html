#!/usr/bin/env python3
"""
Verification suite for Live Prompt Conflict Linter, Cross-Studio Look Handoff,
and Unified Cross-Studio Prompt Vault.
"""

import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

STUDIOS = [
    'photoshoot.html', 'salon.html', 'beach_resort.html', 'gym.html',
    'image_doctor.html', 'makeup_spa.html', 'romance.html', 'storyboard.html',
    'tattoo.html', 'transformation.html', 'video.html'
]

def check_static():
    failures = []
    for s in STUDIOS:
        path = os.path.join(ROOT, s)
        with open(path, 'r', encoding='utf-8') as f:
            html = f.read()
        for mod in ('js/shared-linter.js', 'js/shared-synergy.js', 'js/shared-handoff.js', 'js/shared-vault.js', 'js/shared-shell.js'):
            if f'src="{mod}"' not in html:
                failures.append(f'{s}: missing {mod}')
        if s != 'image_doctor.html' and 'src="js/shared-realism.js"' not in html:
            failures.append(f'{s}: missing js/shared-realism.js')

    with open(os.path.join(ROOT, 'index.html'), 'r', encoding='utf-8') as f:
        hub = f.read()
    if 'src="js/shared-vault.js"' not in hub or 'id="hubVaultBtn"' not in hub:
        failures.append('index.html: missing shared-vault.js or #hubVaultBtn')

    with open(os.path.join(ROOT, 'css', 'shared.css'), 'r', encoding='utf-8') as f:
        css = f.read()
    for cls in ('.ag-linter-pill', '.ag-linter-panel', '.ag-synergy-card', '.ag-ob-synergy-badge', '.ag-handoff-popover', '.ag-vault-modal', '.ag-vault-card'):
        if cls not in css:
            failures.append(f'css/shared.css: missing {cls}')

    assert not failures, 'Static audit failures:\n' + '\n'.join(failures)
    print(f'[PASS] Static markup & CSS audit ({len(STUDIOS)} studios + index.html + shared.css)')


def check_js_logic():
    node_script = r"""
const fs = require('fs');
const path = require('path');
const assert = require('assert');

// Minimal browser shim
const store = {};
global.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; },
  get length() { return Object.keys(store).length; },
  key: i => Object.keys(store)[i] || null
};
global.location = { pathname: '/photoshoot.html', search: '', hash: '', href: '' };
global.document = {
  readyState: 'complete',
  addEventListener: () => {},
  querySelector: () => null,
  querySelectorAll: () => [],
  getElementById: () => null
};
global.window = global;

// Load modules
eval(fs.readFileSync(path.join(process.argv[1], 'js/shared-linter.js'), 'utf8'));
eval(fs.readFileSync(path.join(process.argv[1], 'js/shared-synergy.js'), 'utf8'));
eval(fs.readFileSync(path.join(process.argv[1], 'js/shared-handoff.js'), 'utf8'));
eval(fs.readFileSync(path.join(process.argv[1], 'js/shared-vault.js'), 'utf8'));
eval(fs.readFileSync(path.join(process.argv[1], 'js/shared-option-browser.js'), 'utf8'));
eval(fs.readFileSync(path.join(process.argv[1], 'js/shared-realism.js'), 'utf8'));

// 1. Linter tests
const L = global.AfterglowLinter;
assert.strictEqual(L.analyzePrompt('Create a candid portrait with freshly blown-out salon finish.\nAvoid: soaked wet dripping hair, wig-like hairline.').length, 0, 'Negative section should not trigger wet-vs-dry conflict');
assert.strictEqual(L.analyzePrompt('Soaked hair strand physics with realistic wet weight and zero dry fluffy flyaways.').length, 0, 'Negated phrase (zero dry fluffy) should not trigger moisture-vs-dry');

const wetDry = L.analyzePrompt('Soaked wet strand physics with dripping wet hair and a fresh salon blow-dry finish.');
assert(wetDry.some(f => f.id === 'moisture-vs-dry'), 'Should detect moisture-vs-dry');

const framing = L.analyzePrompt('Close-up beauty portrait framed tightly around the face wearing pointed-toe pumps and full-body pose.');
assert(framing.some(f => f.id === 'framing-vs-fullbody'), 'Should detect framing-vs-fullbody');

const seating = L.analyzePrompt('Seated on a backless cutting stool inside a reclined Belmont chair.');
assert(seating.some(f => f.id === 'seating-conflict'), 'Should detect seating-conflict');
assert.strictEqual(L.analyzePrompt('Female barber standing beside the hydraulic chair while the male client is seated in the barber chair.').length, 0, 'Two-person barber standing beside seated client should not trigger seating-conflict');

const lighting = L.analyzePrompt('Bold direct-flash photography with pure candlelight only.');
assert(lighting.some(f => f.id === 'lighting-conflict'), 'Should detect lighting-conflict');

const identity = L.analyzePrompt('Generate a fresh AI-generated face and preserve exact face from the reference.');
assert(identity.some(f => f.id === 'identity-mode-conflict'), 'Should detect identity-mode-conflict');

const hairLen = L.analyzePrompt('A closely cropped pixie cut styled into a long sleek ponytail.');
assert(hairLen.some(f => f.id === 'hair-length-vs-style'), 'Should detect hair-length-vs-style');

const veil = L.analyzePrompt('90% of her face veiled with direct eye contact with the lens.');
assert(veil.some(f => f.id === 'veil-vs-direct-gaze'), 'Should detect veil-vs-direct-gaze');

const angle = L.analyzePrompt("Overhead bird's-eye view with a low-angle looking up.");
assert(angle.some(f => f.id === 'camera-angle-conflict'), 'Should detect camera-angle-conflict');

const env = L.analyzePrompt('Inside a pure-white studio with ocean waves crashing.');
assert(env.some(f => f.id === 'environment-conflict'), 'Should detect environment-conflict');

const mirror = L.analyzePrompt('Facing the vanity mirror in a mirror-free room.');
assert(mirror.some(f => f.id === 'mirror-vs-no-mirror'), 'Should detect mirror-vs-no-mirror');

const solo = L.analyzePrompt('Solo subject alone in frame while the barber standing beside her.');
assert(solo.some(f => f.id === 'solo-vs-multiperson'), 'Should detect solo-vs-multiperson');

const cov = L.analyzePrompt('Tattoo inked across her upper back wearing a full-length opaque salon cape covering shoulders.');
assert(cov.some(f => f.id === 'outfit-vs-coverage'), 'Should detect outfit-vs-coverage');

const helmet = L.analyzePrompt('Wearing a full-face motorcycle helmet with a voluminous salon blowout.');
assert(helmet.some(f => f.id === 'helmet-vs-hair-styling'), 'Should detect helmet-vs-hair-styling');

// 1b. Proactive Option Conflict Guard tests
const activeChairPrompt = 'She is seated in the barber chair with soaked hair strand physics.\nAvoid: dry fluffy hair.';
const blockStanding = L.getOptionConflict('Standing upright beside the counter', 'Neutral posture', activeChairPrompt);
assert(blockStanding && blockStanding.ruleId === 'seating-conflict', 'Should block standing when seated in barber chair is active');

const allowSeated = L.getOptionConflict('Seated relaxed in chair', 'Neutral posture', activeChairPrompt);
assert.strictEqual(allowSeated, null, 'Should allow compatible seated option');

const blockDry = L.getOptionConflict('Fresh salon blow-dry finish', 'Natural damp', activeChairPrompt);
assert(blockDry && blockDry.ruleId === 'moisture-vs-dry', 'Should block dry blow-dry when soaked hair is active');

const sameFieldSwitch = L.getOptionConflict('Standing upright', 'seated in the barber chair', activeChairPrompt);
assert.strictEqual(sameFieldSwitch, null, 'Should allow switching away from seated in the same field');

// 2. Handoff tests
const H = global.AfterglowHandoff;
assert.strictEqual(H.STUDIO_LIST.length, 11, 'Should list all 11 studios');
const payload = H.captureLook();
assert.strictEqual(payload.sourceFile, 'photoshoot.html');
assert(store['afterglow_handoff_v1'], 'Should persist handoff payload');

// 3. Vault tests
const V = global.AfterglowVault;
const e1 = V.addEntry({ title: 'Neon Bob', tags: 'bob, neon', promptText: 'Photorealistic neon bob prompt' });
assert(e1 && e1.id, 'Should add vault entry');
assert.strictEqual(V.getAll().length, 1);
V.toggleStar(e1.id);
assert.strictEqual(V.getAll()[0].starred, true, 'Should star entry');
const dupAdded = V.importJsonData({ items: [{ title: 'Neon Bob', prompt: 'Photorealistic neon bob prompt' }, { title: 'Second', prompt: 'Another prompt' }] });
assert.strictEqual(dupAdded, 1, 'Should deduplicate identical prompt on import');
assert.strictEqual(V.getAll().length, 2);
V.removeEntry(e1.id);
assert.strictEqual(V.getAll().length, 1);

// 4. Option Browser 25+ threshold & Preset/Panel API check
const OB = global.AfterglowOptionBrowser;
assert.strictEqual(OB.NATIVE_BROWSE_THRESHOLD, 25, 'Should use 25-option threshold for Option Browser');
assert.strictEqual(typeof OB.openForNativeSelect, 'function', 'Should expose openForNativeSelect');
assert.strictEqual(typeof OB.openForDomCustomSelect, 'function', 'Should expose openForDomCustomSelect');
assert.strictEqual(OB.shouldBrowseNativeSelect({ id: 'collagePresetSelect', options: { length: 20 } }), true, 'Quick Storyboard Preset with 20 options should open Option Browser');
assert.strictEqual(OB.shouldBrowseNativeSelect({ id: 'collagePresetCatSelect', options: { length: 5 } }), false, 'Short category filter should remain native');

// 5. AfterglowRealism multi-frame & bimanual tool ergonomics checks
const R = global.AfterglowRealism;
const mf = R.getMultiFrameRealismBullet({ frameCount: 4, isSalon: true, sameToolLock: true, toolLabel: 'Straight Razor Beard Shave', surfaceMode: 'lather_shave' });
assert(mf.includes('4 Candid Frames') && mf.includes('Straight Razor Beard Shave') && mf.includes('clean cape collar'), 'Multi-frame realism should lock tool and keep cape collar clean');
assert(!/\b(?:bokeh|dark-shirted|HDR|black-shirt)\b/i.test(mf), 'Multi-frame positive realism should not leak bokeh, dark-shirted, or HDR tokens');
const mfNeg = R.getMultiFrameNegatives({ isSalon: true, sameToolLock: true, surfaceMode: 'lather_shave' }).join(' ');
assert(mfNeg.includes('duplicated background people') && mfNeg.includes('switching tools between frames') && !/\bblack-shirt|bokeh\b/i.test(mfNeg), 'Multi-frame negatives should stay clean without black-shirt/bokeh token leakage');
['razor', 'trimmer', 'clipper', 'shaver', 'shears', 'over_comb_scissor', 'over_comb_clipper', 'comb', 'spray', 'dryer', 'duster', 'makeup_brush', 'tattoo_machine'].forEach(t => {
  const sHis = R.getBimanualToolSpec(t, { pronoun: 'his' });
  const sHer = R.getBimanualToolSpec(t, { pronoun: 'her' });
  assert(sHis.includes('right') && sHis.includes('left'), `Bimanual spec for ${t} must assign both right and left hand`);
  assert(!/\bhis\b/i.test(sHer), `Female practitioner spec for ${t} must not leak male pronoun his`);
});
const shearsSpec = R.getBimanualToolSpec('shears', { pronoun: 'his' });
assert(shearsSpec.includes('zero comb in the scissor hand'), 'Shears spec must prevent scissor+comb fusion');
const razorSpec = R.getBimanualToolSpec('razor', { pronoun: 'her' });
assert(razorSpec.includes('below the mouth'), 'Razor spec must keep support hand below mouth and off nose');
const tNeg = R.getToolNegatives(['razor', 'shears']).join(' ');
assert(tNeg.includes('floating wire loop') && tNeg.includes('scissors and comb in same hand'), 'Tool negatives should forbid wire loops and scissor-comb fusion');

// 6. AfterglowSynergy hybrid semantic engine, lock safety & undo tests
const SYN = global.AfterglowSynergy;
const mockLocked = new Set(['lighting']);
const mockFields = {
  hair: {
    label: 'Haircut',
    section: 'look',
    opts: [
      { label: 'Default Waves', text: 'soft loose waves' },
      { label: 'Sleek high ponytail', text: 'a sleek high ponytail pulled smoothly up with exposed neck' },
      { label: 'Razor-cut asymmetric micro bob', text: 'short micro bob' }
    ]
  },
  outfit: {
    label: 'Outfit',
    section: 'wardrobe',
    opts: [
      { label: 'Oversized Coat', text: 'heavy oversized wool coat' },
      { label: 'Backless Halter Slip', text: 'sleeveless open-back halter satin dress', cat: 'evening' }
    ]
  },
  lighting: {
    label: 'Lighting',
    section: 'scene',
    opts: [
      { label: 'Soft Diffused', text: 'soft flat ambient daylight' },
      { label: 'Bold Direct-Flash', text: 'bold direct-flash on-camera strobe highlights' }
    ]
  },
  framing: {
    label: 'Framing',
    section: 'camera',
    opts: [
      { label: 'Front Straight', text: 'front straight shot' },
      { label: 'Side Profile Angle', text: 'three-quarter side-profile portrait framing' }
    ]
  }
};
const mockValues = {
  hair: mockFields.hair.opts[0],
  outfit: mockFields.outfit.opts[0],
  lighting: mockFields.lighting.opts[0],
  framing: mockFields.framing.opts[0]
};
const mockAdapter = {
  api: { buildPrompt: () => {}, save: () => {}, renderFields: () => {}, goSection: () => {} },
  fields: mockFields,
  values: mockValues,
  sections: [{ id: 'look', name: '1 · Look' }, { id: 'wardrobe', name: '2 · Wardrobe' }, { id: 'camera', name: '4 · Camera' }, { id: 'scene', name: '5 · Scene' }],
  getFieldSectionId: fid => mockFields[fid]?.section || '',
  getSectionLabel: sid => sid,
  isLocked: fid => mockLocked.has(fid),
  isFieldRelevant: () => true,
  syncCategoryFilter: () => {},
  refreshStudioUI: () => {},
  goSection: () => true,
  getActiveSectionId: () => 'look'
};
const synSugs = SYN.findSuggestions({ fieldId: 'hair', option: mockFields.hair.opts[1] }, mockAdapter);
assert(synSugs.length >= 2, 'Sleek high ponytail should recommend multiple distinct Option B enhancements');
const outfitSug = synSugs.find(s => s.targetFieldId === 'outfit');
assert(outfitSug && outfitSug.option.label === 'Backless Halter Slip' && outfitSug.reason.length > 10, 'High ponytail should suggest open-back/halter outfit with clear reason');
const framingSug = synSugs.find(s => s.targetFieldId === 'framing');
assert(framingSug && framingSug.option.label === 'Side Profile Angle', 'High ponytail should suggest side-profile framing');
// Lock check: locked lighting must stay protected even if suggested
mockLocked.add('outfit');
const lockRes = SYN.applySuggestionItem(outfitSug, mockAdapter);
assert.strictEqual(lockRes.ok, false, 'Locked field must not be overwritten');
assert.strictEqual(mockValues.outfit.label, 'Oversized Coat');
mockLocked.delete('outfit');
// Apply & Undo
const appRes = SYN.applySuggestionItem(outfitSug, mockAdapter);
assert.strictEqual(appRes.ok, true);
assert.strictEqual(mockValues.outfit.label, 'Backless Halter Slip');
assert(SYN.undoLast(mockAdapter), 'Undo should restore previous option');
assert.strictEqual(mockValues.outfit.label, 'Oversized Coat');
// Passive lookup check
mockValues.hair = mockFields.hair.opts[1];
const passive = SYN.getOptionSynergy('outfit', mockFields.outfit.opts[1], mockAdapter);
assert(passive && passive.shortTarget.includes('Sleek high ponytail'), 'Passive getOptionSynergy should flag halter dress as pairing with ponytail');

console.log('[PASS] JS unit tests: Linter, Synergy, Handoff, Vault, OptionBrowser, Realism');
"""
    res = subprocess.run(['node', '-e', node_script, ROOT], capture_output=True, text=True)
    if res.returncode != 0:
        print(res.stdout)
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)
    print(res.stdout.strip())


if __name__ == '__main__':
    check_static()
    check_js_logic()
    print('ALL SUITE FEATURE CHECKS PASSED!')
