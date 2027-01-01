// Clean names and pictures from the mod's own page (with a pretend Nexus)
//   node test/t_names.cjs
const fs = require('fs'), path = require('path'), os = require('os'), assert = require('assert');
const C = require('../electron/engine/core.cjs'), P = require('../electron/engine/plan.cjs'), X = require('../electron/engine/features.cjs');
const G = fs.mkdtempSync(path.join(os.tmpdir(), 'lcml-')), asked = [];
fs.writeFileSync(path.join(G, 'GTAIV.exe'), 'x'); C.setGame(G);
C.E.host.status = () => {}; C.E.host.image = async (op, a) => a.bytes; C.E.host.secret = async (op, v) => v;
let online = false;
global.fetch = async (url) => {
  asked.push(String(url)); if (!online) throw new Error('offline');
  const json = { name: 'gta 4 Optimized Settings', picture_url: 'https://pics/main.jpg' };
  return { ok: true, status: 200, json: async () => json, arrayBuffer: async () => Buffer.from('PIC') };
};
(async () => {
  try {
    const old = 'Gta 4 Optimized 1883 Final 2026 12 02T16 58Z 3D4fPFzR', ff = 'Releases ThirteenAGGTAIV.EFLC.FusionFix GitHub';
    C.saveDb([{ Name: old, Files: [], Library: true }, { Name: ff, Files: ['plugins\\GTAIV.EFLC.FusionFix.asi'], Library: true }, { Name: '9X.TACE.Lite', Files: [], Library: true }]);
    const row = (n) => X.myMods().find(m => m.name === n);
    assert.strictEqual(row(old).title, 'Gta 4 Optimized'); assert.strictEqual(row(old).fileName, old); assert.strictEqual(row('9X.TACE.Lite').title, '9X TACE Lite');
    const far = Date.now() + 9e9; C.writeJson(path.join(G, 'LCModInstaller', 'settings.json'), { NexusLogin: JSON.stringify({ access: 'a', refresh: 'r', expires: far, until: far, at: far }) });
    await X.modInfo(); assert.ok(!C.loadDb()[0].InfoAt, 'no internet: tried again next time');
    online = true; assert.strictEqual(await X.modInfo(), true);
    assert.strictEqual(row(ff).title, 'Fusion Fix'); assert.ok(row(ff).thumb);
    assert.ok(asked.some(u => /mods\/1883\.json/.test(u)), 'asks Nexus for mod 1883');
    assert.strictEqual(row(old).title, 'Gta 4 Optimized Settings'); assert.strictEqual(row(old).nexusId, '1883'); assert.ok(row(old).thumb);
    // an update is found, and a change made while Nexus was answering stays
    const plain = global.fetch;
    global.fetch = async (url) => {
      const files = { files: [{ category_name: 'MAIN', file_id: 9, version: '3.0', uploaded_timestamp: Date.now() }] };
      if (/files\.json/.test(url)) { const l = C.loadDb(); l[2].Enabled = false; C.saveDb(l); return { ok: true, status: 200, json: async () => files }; }
      return plain(url);
    };
    const r = await X.checkUpdates('', old); assert.strictEqual(r.found[0].name, old); assert.strictEqual(row(old).update, '3.0'); assert.strictEqual(C.loadDb()[2].Enabled, false);
    global.fetch = plain;
    const n = asked.length; await X.modInfo(); assert.strictEqual(asked.length, n, 'asked one time only');
    P.renameMod(old, 'My Name'); assert.strictEqual(row(old).title, 'My Name'); assert.strictEqual(row(old).fileName, old);
    console.log('NAMES TEST OK');
  } catch (e) { console.log('NAMES TEST FAILED', e.stack); process.exitCode = 1; } finally { fs.rmSync(G, { recursive: true, force: true }); }
})();
