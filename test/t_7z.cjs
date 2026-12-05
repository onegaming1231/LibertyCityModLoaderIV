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

// a zip whose folder entry uses a backslash ("update\pc\") must make a folder, not a file
{
  const F = require('../electron/engine/formats.cjs');
  const T2 = fs.mkdtempSync(path.join(os.tmpdir(), 'lcmlzip-')), z = path.join(T2, 'm.zip');
  F.zip.write(z, [{ name: 'update/pc/', data: Buffer.alloc(0) }, { name: 'update/pc/textures/hud.wtd', data: Buffer.from('x') }]);
  const b = fs.readFileSync(z);
  for (let k = b.indexOf('update/pc/'); k >= 0; k = b.indexOf('update/pc/', k + 1)) if (b[k + 10] !== 't'.charCodeAt(0)) { b[k + 6] = 0x5c; b[k + 9] = 0x5c; }
  fs.writeFileSync(z, b);
  try {
    assert.ok(F.zip.entries(z).some(e => e.name === 'update\\pc\\'), 'test zip has the backslash folder');
    F.zip.extract(z, path.join(T2, 'out'));
    assert.strictEqual(fs.readFileSync(path.join(T2, 'out', 'update', 'pc', 'textures', 'hud.wtd'), 'utf8'), 'x');
    console.log('ZIP BACKSLASH FOLDER TEST OK');
  } catch (e) { console.log('ZIP BACKSLASH FOLDER TEST FAILED', e.message); process.exitCode = 1; }
  fs.rmSync(T2, { recursive: true, force: true });
}
