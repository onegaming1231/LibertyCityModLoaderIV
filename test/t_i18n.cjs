// Language: English text on screen is swapped for Russian, numbers kept
//   node test/t_i18n.cjs
const fs = require('fs'), path = require('path'), assert = require('assert'), ts = require('typescript');
global.localStorage = { getItem: () => 'ru', setItem() {} };
global.Node = { TEXT_NODE: 3 }; global.Element = class {};
global.document = { documentElement: {}, body: { nodeType: 1, childNodes: [] } };
global.MutationObserver = class { observe() {} };
const load = (f) => { const m = { exports: {} }; new Function('module', 'exports', 'require', ts.transpileModule(fs.readFileSync(path.join(__dirname, '../src', f), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText)(m, m.exports, () => load('ru.ts').exports); return m; };
const m = load('i18n.ts');
const { tr, startTranslation } = m.exports;
startTranslation();
try {
  assert.strictEqual(tr('Install'), 'Установить');
  assert.strictEqual(tr('  My Mods '), '  Мои моды ');
  assert.strictEqual(tr('Ready to install 12 file(s). Check the list, then press Install.'), 'Готово к установке: 12 файл(ов). Проверьте список и нажмите «Установить».');
  assert.strictEqual(tr('Some mod name'), null);
  assert.strictEqual(tr('Установить'), null); // already translated: left alone (no loop)
  // words that are the same in both languages must not count as a change (that froze the app)
  for (const [k, v] of Object.entries({ Steam: 1, 'Nexus Mods': 1, '(Premium)': 1, '(Complete Edition)': 1 })) assert.strictEqual(tr(k), null, k);
  // names and several lines
  assert.strictEqual(tr("Uninstall 'My 5x Mod'?\n\nIts files leave the game, and anything it replaced is put back."), 'Удалить «My 5x Mod»?\n\nЕго файлы уйдут из игры, а всё заменённое вернётся на место.');
  assert.strictEqual(tr("pc\\hud.dat  (also changed by 'Neon')"), 'pc\\hud.dat  (также меняет «Neon»)');
  // a translation is never translated again (that would change the page forever)
  const all = load('ru.ts').exports.RU_MORE;
  for (const k of Object.keys(all)) { const t = k.replace(/\{n\}/g, '7').replace(/\{s\}/g, 'Some Mod'); const once = tr(t); assert.ok(once, k); assert.strictEqual(tr(once), null, k); }
  console.log('I18N TEST OK');
} catch (e) { console.log('I18N TEST FAILED', e.message); process.exitCode = 1; }
