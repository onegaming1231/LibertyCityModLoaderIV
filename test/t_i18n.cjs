// Language: English text on screen is swapped for Russian, numbers kept
//   node test/t_i18n.cjs
const fs = require('fs'), path = require('path'), assert = require('assert'), ts = require('typescript');
const src = ts.transpileModule(fs.readFileSync(path.join(__dirname, '../src/i18n.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
global.localStorage = { getItem: () => 'ru', setItem() {} };
global.Node = { TEXT_NODE: 3 }; global.Element = class {};
global.document = { documentElement: {}, body: { nodeType: 1, childNodes: [] } };
global.MutationObserver = class { observe() {} };
const m = { exports: {} }; new Function('module', 'exports', src)(m, m.exports);
const { tr, startTranslation } = m.exports;
startTranslation();
try {
  assert.strictEqual(tr('Install'), 'Установить');
  assert.strictEqual(tr('  My Mods '), '  Мои моды ');
  assert.strictEqual(tr('Ready to install 12 file(s). Check the list, then press Install.'), 'Готово к установке: 12 файл(ов). Проверьте список и нажмите «Установить».');
  assert.strictEqual(tr('Some mod name'), null);
  assert.strictEqual(tr('Установить'), null); // already translated: left alone (no loop)
  console.log('I18N TEST OK');
} catch (e) { console.log('I18N TEST FAILED', e.message); process.exitCode = 1; }
