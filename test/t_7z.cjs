// 7-Zip problems are explained in plain words; warning-only results still count as unpacked
//   node test/t_7z.cjs
const fs = require('fs'), path = require('path'), os = require('os'), assert = require('assert');
const { run7z } = require('../electron/engine/plan.cjs');
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'lcml7z-'));
// a fake 7z: prints what we tell it, exits with the code we tell it, and can unpack one file
const fake = path.join(T, 'fake7z'); fs.writeFileSync(fake, `#!/usr/bin/env node
const [, , , , o] = process.argv; const d = o.slice(2), [msg, code, make] = process.env.FAKE.split('|');
if (make) { require('fs').mkdirSync(d, { recursive: true }); require('fs').writeFileSync(d + '/a.txt', 'x'); }
console.log(msg); process.exit(+code);`); fs.chmodSync(fake, 0o755);
const go = (fakeOut, dest = path.join(T, 'out' + Math.random())) => { process.env.FAKE = fakeOut; return run7z(fake, path.join(T, 'Mod.zip'), dest); };
const why = (fakeOut) => { try { go(fakeOut); return 'no error'; } catch (e) { assert.ok(e.friendly); return e.message; } };
try {
  go('Everything is Ok|0');
  go('WARNING: There are data after the end of archive|1|make');                          // warning only: fine
  assert.match(why('ERROR: Can not open the file as archive|2'), /isn't a real archive/);
  assert.match(why('ERROR: Unexpected end of archive|2'), /not fully downloaded/);
  assert.match(why('ERROR: Wrong password : x|2'), /password/);
  assert.match(why('ERROR: There is not enough space on the disk|2'), /disk space/);
  assert.match(why('ERROR: something odd|2'), /couldn't unpack Mod\.zip: ERROR: something odd/);
  assert.match(why('WARNING: nothing came out|1'), /couldn't unpack/);                     // warning but nothing unpacked
  console.log('7Z TEST OK');
} catch (e) { console.log('7Z TEST FAILED', e.message); process.exitCode = 1; }
fs.rmSync(T, { recursive: true, force: true });
