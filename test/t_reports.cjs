// Bugs reported on Nexus (December): data files turned back to vanilla after a restart, .txt files left out,
// numbers cut from names, load order of .img files, playerped.rpf, weapon sounds.
//   node test/t_reports.cjs
const fs = require('fs'), path = require('path'), assert = require('assert'), os = require('os');
const C = require('../electron/engine/core.cjs'), P = require('../electron/engine/plan.cjs'), F = require('../electron/engine/formats.cjs'), X = require('../electron/engine/features.cjs');
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'lcml-')), G = path.join(T, 'game'), M = path.join(T, 'mods');
const w = (base, p, d) => { p = path.join(base, p.replace(/\\/g, '/')); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, d); return p; };
// Windows doesn't care about capital letters, Linux does
const at = (r) => { const p = path.join(G, r.replace(/\\/g, '/')); return C.walkFiles(G).find(f => f.toLowerCase() === p.toLowerCase()) || p; }, read = (r) => fs.readFileSync(at(r), 'latin1');
const asked = [];
C.E.host.status = () => {}; C.E.host.trash = () => {}; C.E.host.ask = async (m, t, b) => { asked.push(m); return /backup/i.test(t) ? 'No' : b[0]; };
const nl = (a) => a.join('\r\n') + '\r\n';
const car = (n, mass) => `${n} ${mass} 6.0 85 0.0 0.0 -0.2 0.0 5 0.17 1.0 140.0`;
// the real layouts of the game's files, with made-up content
const V = {
  'handling.dat': nl(['; handling', car('AAA', 1000), car('BBB', 1000), car('CCC', 1000), car('DDD', 1000)]),
  'vehicles.ide': nl(['cars', 'aaa, aaa, car, AAA', 'bbb, bbb, car, BBB', 'ccc, ccc, car, CCC', 'end', 'txdp', 'aaa, vehshare', 'end']),
  'carcols.dat': nl(['col', '10,10,10,-,black # 0', '20,20,20,-,grey # 1', 'end', 'car3', 'aaa, 1,1,1', 'bbb, 1,1,1', 'end']),
  'cargrp.dat': nl(['#', '# file: cargrp.dat', '#', 'aaa, bbb, ccc,  # POPCYCLE_GROUP_ONE', 'bbb, ccc  # POPCYCLE_GROUP_TWO']),
  'pedgrp.dat': nl(['#', '# file: pedgrp.dat', '#', '', '# POPCYCLE_GROUP_ONE \t', 'M_ONE', 'M_TWO\t', '', '# POPCYCLE_GROUP_TWO', 'M_TWO', 'M_THREE']),
  'peds.ide': nl(['peds', 'M_ONE, M_ONE, CIVMALE', 'M_TWO, M_TWO, CIVMALE', 'end']),
  'images.txt': nl(['# note', 'platformimg:/anim/cuts\t1']),
};
const change = (o) => Object.fromEntries(Object.entries(o).map(([f, [a, b]]) => { assert.ok(V[f].includes(a), f); return [f, V[f].replace(a, b)]; }));
const TACE = change({
  'handling.dat': [car('AAA', 1000), car('AAA', 7777)], 'vehicles.ide': ['bbb, bbb, car, BBB', 'bbb, bbb, car, BBX'], 'carcols.dat': ['20,20,20', '21,21,21'],
  'cargrp.dat': ['aaa, bbb, ccc,', 'bbb,'], 'pedgrp.dat': ['M_ONE\r\nM_TWO', 'M_NEW\r\nM_\xc9T\xc9'.replace(/\xc9/g, 'E')], 'peds.ide': ['peds\r\n', 'peds\r\nM_NEW, M_NEW, CIVMALE\r\n'],
  'images.txt': ['platformimg:/anim/cuts\t1', 'platformimg:/anim/cuts\t0\r\nplatformimg:/models/new\t1'],
});
// a restart of the app, the way worker.cjs does it
function restart() { C.setGame(G); P.resetIndexes(); for (const f of [C.renameOldImgs, C.moveDataFiles, C.moveKeyedData]) f(); C.syncFiles(C.allModFiles(C.loadDb()), C.loadDb()); C.updateArchivesIfStale(); C.publishRootFiles(); }
async function install(p) { const plan = P.loadMod(path.join(M, p)); const r = await P.installPlan(plan); assert.ok(r.ok); return plan; }
const img = (p, names) => { const f = w(M, p, ''); F.img.write(f, names.map(([name, text]) => ({ name, data: Buffer.from(text.padEnd(40, '.')) }))); };
// what Fusion Fix would load: its own sort (first folder, then depth, then name), first one wins
function winnerOf(name) {
  const list = C.walkFiles(at('update')).map(f => C.relOf(f, G)).filter(r => /\.img$/i.test(r)).sort((a, b) => {
    const x = a.toLowerCase().split('\\'), y = b.toLowerCase().split('\\');
    return x[1] !== y[1] ? (x[1] < y[1] ? -1 : 1) : x.length - y.length || a.toLowerCase().localeCompare(b.toLowerCase(), 'en', { numeric: true });
  });
  for (const r of list) { const d = F.img.extract(at(r), null, name); if (d) return d.toString().replace(/\.+$/, ''); }
  return null;
}
(async () => {
  try {
    w(G, 'GTAIV.exe', 'x'); for (const f in V) w(G, 'common\\data\\' + f, V[f]);
    w(G, 'TBoGT\\E2_List.txt', 'old'); w(G, 'TBoGT\\common\\data\\images.txt', 'old'); w(G, 'pc\\models\\cdimages\\playerped.rpf', 'vanilla');
    C.setGame(G);

    // ---- data files come out as the mod's author made them, .txt files included, and stay that way after a restart
    for (const f in TACE) w(M, '9X.TACE.Lite\\update\\common\\data\\' + f, TACE[f]);
    w(M, '9X.TACE.Lite\\update\\TBoGT\\E2_List.txt', 'new'); w(M, '9X.TACE.Lite\\update\\TBoGT\\common\\data\\images.txt', 'new');
    w(M, '9X.TACE.Lite\\update\\readme.txt', 'hello'); w(M, '9X.TACE.Lite\\update\\pc\\models\\cdimages\\playerped.rpf', 'tace');
    const plan = await install('9X.TACE.Lite');
    assert.strictEqual(plan.modName, '9X.TACE.Lite');
    assert.ok(plan.rows.find(r => /readme/.test(r.Source)).Kind === 'SKIP', 'a readme is still left out');
    const good = () => {
      for (const f in TACE) assert.strictEqual(read('update\\common\\data\\' + f), TACE[f], f);
      assert.strictEqual(read('update\\TBoGT\\E2_List.txt'), 'new'); assert.strictEqual(read('update\\TBoGT\\common\\data\\images.txt'), 'new');
      assert.strictEqual(read('update\\pc\\models\\cdimages\\playerped.rpf'), 'tace');
    };
    good(); restart(); good(); restart(); good();

    // ---- a second mod: the lowest one is used as it is, and what only the other one changed is added
    const B = { 'handling.dat': V['handling.dat'].replace(car('BBB', 1000), car('BBB', 5555)), 'pedgrp.dat': V['pedgrp.dat'].replace('M_THREE', 'M_THREE\r\nM_EXTRA'), 'cargrp.dat': V['cargrp.dat'].replace('bbb, ccc  #', 'bbb, ccc, zzz  #') };
    for (const f in B) w(M, 'Second\\common\\data\\' + f, B[f]);
    w(M, 'Second\\pc\\models\\cdimages\\playerped.rpf', 'second');
    asked.length = 0; await install('Second');
    assert.ok(asked.some(m => /playerped\.rpf.*9X\.TACE\.Lite/.test(m)), 'the clash is shown, with the mod it is with');
    restart();
    let h = read('update\\common\\data\\handling.dat'); assert.ok(h.includes(car('AAA', 7777)) && h.includes(car('BBB', 5555)), 'both mods\' cars');
    let g = read('update\\common\\data\\pedgrp.dat'); assert.ok(g.includes('M_EXTRA') && g.includes('M_NEW'));
    assert.match(read('update\\common\\data\\cargrp.dat'), /zzz/);
    assert.strictEqual(read('update\\pc\\models\\cdimages\\playerped.rpf'), 'second', 'the lower mod\'s playerped.rpf is used');
    assert.ok(X.conflictCheck().some(r => r.problem && /playerped\.rpf/.test(r.what)), 'and it is in the conflict list');
    // both change the same car: lower in My Mods wins, whichever way round
    const lib = C.libFile('Second', 'update\\Second\\common\\data\\handling.dat'); fs.rmSync(lib); fs.writeFileSync(lib, V['handling.dat'].replace(car('AAA', 1000), car('AAA', 1111)));
    C.rebuildMerges(); assert.ok(read('update\\common\\data\\handling.dat').includes(car('AAA', 1111)));
    P.moveModOrder('Second', 0); assert.ok(read('update\\common\\data\\handling.dat').includes(car('AAA', 7777)));
    assert.strictEqual(read('update\\pc\\models\\cdimages\\playerped.rpf'), 'tace');
    // turning a mod on that has the same file as another one asks who wins, even from another folder
    P.disableMod('Second'); asked.length = 0; await P.enableMod('Second'); assert.ok(asked.some(m => /playerped\.rpf/.test(m)));
    P.uninstallMod('Second'); good(); P.uninstallMod('9X.TACE.Lite');
    assert.ok(!fs.existsSync(at('update\\common\\data\\handling.dat')) && !fs.existsSync(at('update\\pc\\models\\cdimages\\playerped.rpf')));
    for (const f in V) assert.strictEqual(read('common\\data\\' + f), V[f], 'the game\'s own file is untouched');

    // ---- a few lines only (an add-on car or ped) are added to the game's file
    w(M, 'Addon\\common\\data\\pedgrp.dat', 'M_ADD, # POPCYCLE_GROUP_ONE\r\nM_ADD, # POPCYCLE_GROUP_TWO\r\n'); w(M, 'Addon\\common\\data\\handling.dat', car('NEWCAR', 1) + '\r\n');
    await install('Addon'); g = read('update\\common\\data\\pedgrp.dat'); h = read('update\\common\\data\\handling.dat');
    assert.match(g, /POPCYCLE_GROUP_TWO\r\nM_ADD\r\nM_TWO/); assert.ok(g.includes('M_ONE') && h.includes(car('AAA', 1000)) && h.includes('NEWCAR'));
    P.uninstallMod('Addon');

    // ---- .img load order follows My Mods
    img('5x.Modded.Weapons\\update\\5x.Modded.Weapons\\guns.img', [['ak47.wdr', 'five'], ['only5.wdr', 'five']]);
    img('9x.More.Weapons\\update\\9x.More.Weapons\\guns.img', [['ak47.wdr', 'nine']]);
    await install('5x.Modded.Weapons'); assert.ok(fs.existsSync(at('update\\5x.Modded.Weapons\\guns.img')), 'the 5 stays');
    asked.length = 0; await install('9x.More.Weapons');
    assert.ok(asked.some(m => /ak47\.wdr.*5x\.Modded\.Weapons/.test(m)), 'same model in two .img files is shown');
    const names = () => C.walkFiles(at('update')).filter(f => /\.img$/.test(f)).length;
    assert.strictEqual(winnerOf('ak47.wdr'), 'nine'); assert.strictEqual(winnerOf('only5.wdr'), 'five'); assert.strictEqual(names(), 2);
    restart(); assert.strictEqual(winnerOf('ak47.wdr'), 'nine'); assert.strictEqual(names(), 2);
    assert.ok(X.conflictCheck().some(r => r.problem && /ak47/.test(r.what) && /Used: 9x/.test(r.where)));
    assert.strictEqual(X.findExternalMods().length, 0, 'the numbered folders are not "other mods"');
    P.moveModOrder('5x.Modded.Weapons', 2); assert.strictEqual(winnerOf('ak47.wdr'), 'five');
    assert.ok(fs.existsSync(at('update\\5x.Modded.Weapons\\guns.img')), 'right order already: nothing is moved');
    P.moveModOrder('5x.Modded.Weapons', 0); P.disableMod('9x.More.Weapons'); assert.strictEqual(winnerOf('ak47.wdr'), 'five'); assert.strictEqual(names(), 1);
    P.uninstallMod('5x.Modded.Weapons'); P.uninstallMod('9x.More.Weapons'); assert.strictEqual(names(), 0);
    // a mod may change Fusion Fix's own files, even when Fusion Fix was updated after it
    img('zz Mod\\update\\zz Mod\\a.img', [['gun.sco', 'mod']]); img('FF\\update\\GTAIV.EFLC.FusionFix\\GTAIV.EFLC.FusionFix.img', [['gun.sco', 'ff']]);
    await install('zz Mod'); await install('FF'); assert.strictEqual(winnerOf('gun.sco'), 'mod');
    assert.ok(fs.existsSync(at('update\\GTAIV.EFLC.FusionFix\\GTAIV.EFLC.FusionFix.img'))); P.uninstallMod('FF'); P.uninstallMod('zz Mod');
    assert.deepStrictEqual(fs.existsSync(at('update')) ? fs.readdirSync(at('update')) : [], []);

    // ---- layouts seen on Nexus: several versions in one download, files in folders named like an archive, episodes
    w(M, 'Layouts\\1.0.7.0 and 1.0.8.0\\scripts\\Ped.net.dll', 'old'); w(M, 'Layouts\\Complete Edition\\scripts\\Ped.net.dll', 'new');
    w(M, 'Layouts\\pc\\data\\maps\\manhat05.img\\wall.wpl', 'map'); w(M, 'Layouts\\TLAD\\pc\\models\\cdimages\\vehicles.img\\x.wft', 'tlad');
    await install('Layouts');
    assert.strictEqual(read('scripts\\Ped.net.dll'), 'new');
    assert.ok(F.img.extract(at('update\\Layouts\\layouts.img'), null, 'wall.wpl').toString().startsWith('map'));
    assert.ok(F.img.extract(at('update\\Layouts\\TLAD\\layouts.img'), null, 'x.wft').toString().startsWith('tlad'));
    assert.strictEqual(F.img.extract(at('update\\Layouts\\layouts.img'), null, 'x.wft'), null);
    P.uninstallMod('Layouts');

    // ---- a folder picked by hand in the game's own data never overwrites the game
    const r = P.chooseRowFolder({ Source: path.join(M, 'x', 'vehicles.ide') }, at('common\\data')); assert.strictEqual(r.Dest, 'update\\common\\data\\vehicles.ide');

    // ---- sounds: RESIDENT/WEAPONS in resident.rpf (names are only hashes there)
    const bank = (n) => Buffer.from(n.repeat(700)), H = (n) => parseInt(F.rpf.audioKey(n).slice(1), 16), kids = ['weapons', 'doors', 'someunknownone'].sort((a, b) => H(a) - H(b));
    const toc = Buffer.alloc(2048), ents = [[0x3c0178, 1, 0x80000001, 1], [H('resident'), 0, 0x80000002, 3]], parts = []; let pos = 4096;
    for (const n of kids) { const d = bank(n); ents.push([H(n), d.length, pos, d.length]); const pad = Buffer.alloc(Math.ceil(d.length / 2048) * 2048); d.copy(pad); parts.push(pad); pos += pad.length; }
    ents.forEach((e, i) => e.forEach((v, j) => toc.writeUInt32LE(v, i * 16 + j * 4)));
    const head = Buffer.alloc(2048); head.writeUInt32LE(0x33465052, 0); head.writeUInt32LE(2048, 4); head.writeUInt32LE(5, 8);
    const res = 'pc\\audio\\sfx\\resident.rpf', orig = Buffer.concat([head, toc, ...parts]); w(G, res, orig); C.resetCaches();
    w(M, 'Gun Sounds\\WEAPONS.ivaud', bank('boom'));
    const sp = await install('Gun Sounds'); assert.strictEqual(sp.rows[0].Kind, 'ARCHIVE');
    const out = at('update\\' + res), get = (n) => F.rpf.extract(out, null, 'RESIDENT/' + n);
    assert.ok(get('WEAPONS.ivaud').equals(bank('boom')) && get('DOORS').equals(bank('doors')) && get('someunknownone').equals(bank('someunknownone')));
    assert.ok(fs.readFileSync(at(res)).equals(orig), 'the original sounds are untouched');
    P.uninstallMod('Gun Sounds'); assert.ok(!fs.existsSync(out));
    console.log('REPORTS TEST OK');
  } catch (e) { console.log('REPORTS TEST FAILED', e.stack); process.exitCode = 1; } finally { fs.rmSync(T, { recursive: true, force: true }); }
})();
