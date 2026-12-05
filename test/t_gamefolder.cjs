// Picking the game folder: the "Grand Theft Auto IV" folder works too, and a locked folder says why
//   node test/t_gamefolder.cjs
const fs = require('fs'), path = require('path'), assert = require('assert');
const { API } = require('../electron/engine/worker.cjs');
const G = path.join(__dirname, 'game_folder'); fs.rmSync(G, { recursive: true, force: true });
fs.mkdirSync(path.join(G, 'GTAIV'), { recursive: true }); fs.writeFileSync(path.join(G, 'GTAIV', 'GTAIV.exe'), 'x');
try {
  const r = API.openGame(G);
  assert.ok(r.ok); assert.strictEqual(path.resolve(r.game), path.resolve(G, 'GTAIV'));
  assert.strictEqual(API.openGame(path.join(G, 'nothing')).ok, false);
  if (process.getuid && process.getuid() !== 0) { // root can write anywhere, so only check this as a normal user
    fs.chmodSync(path.join(G, 'GTAIV'), 0o555);
    assert.throws(() => API.openGame(path.join(G, 'GTAIV')), (e) => e.friendly && /administrator/.test(e.message));
    fs.chmodSync(path.join(G, 'GTAIV'), 0o755);
  }
  console.log('GAME FOLDER TEST OK');
} catch (e) { console.log('GAME FOLDER TEST FAILED', e.message); process.exitCode = 1; }
fs.rmSync(G, { recursive: true, force: true });
process.exit();
