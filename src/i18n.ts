// App language. The app is written in English; for another language each piece of text on screen is swapped
// for its translation as it appears. A number inside a text is matched as {n}, a name as {s}.
import { RU_MORE } from './ru';
export const LANGS: Record<string, string> = { en: 'English', ru: 'Русский' };

const RU: Record<string, string> = {
  // menu and header
  'Menu': 'Меню', 'GTA IV folder': 'Папка GTA IV', 'Found': 'Найдено', 'Set it up': 'Настроить', 'Not set': 'Не задано',
  'Get Mods': 'Найти моды', 'Mod sites and downloads': 'Сайты модов и загрузки', 'Install': 'Установить', 'Drop a zip, rar, 7z or oiv': 'Перетащите zip, rar, 7z или oiv',
  'My Mods': 'Мои моды', 'Archives': 'Архивы', 'Settings': 'Настройки', 'Essentials and look': 'Основное и внешний вид',
  'Files missing': 'Не хватает файлов', 'Mods on:': 'Включено модов:', 'of': 'из', 'Start GTA IV': 'Запустить GTA IV', 'Steam': 'Steam',
  'Play Without Mods': 'Играть без модов', 'Music': 'Музыка', 'Close': 'Закрыть',
  // common buttons
  'Yes': 'Да', 'No': 'Нет', 'Cancel': 'Отмена', 'Back': 'Назад', 'Next': 'Далее', 'Go': 'Перейти', 'Clear': 'Очистить', 'Reset': 'Сбросить',
  'Change': 'Изменить', 'Change...': 'Изменить...', 'Open Folder': 'Открыть папку', 'Refresh': 'Обновить', 'Hide': 'Скрыть', 'Review': 'Посмотреть',
  'Details': 'Подробнее', 'Stop': 'Стоп', 'Files': 'Файлы', 'Pictures': 'Картинки', 'Mods': 'Моды', 'All files': 'Все файлы', 'Same type': 'Тот же тип',
  'On': 'Вкл', 'Off': 'Выкл', 'All': 'Все', 'Missing': 'Отсутствует', 'Saved': 'Сохранено', 'Replace': 'Заменить', 'more': 'ещё',
  // music player
  'My music': 'Моя музыка', 'Choose Music Folder...': 'Выбрать папку с музыкой...', "Can't play": 'Не удаётся воспроизвести',
  "YouTube Music isn't open": 'YouTube Music не открыт', 'Playing': 'Играет', 'Nothing playing': 'Ничего не играет', 'Reconnect': 'Переподключить', 'Connect': 'Подключить', 'Folder:': 'Папка:',
  'Connecting... if YouTube Music asks, click Allow.': 'Подключение... если YouTube Music спросит, нажмите «Разрешить».',
  "Couldn't reach YouTube Music. Open it, then Plugins > API Server > Enabled, and try again.": 'Не удалось подключиться к YouTube Music. Откройте его, затем Plugins > API Server > Enabled и попробуйте снова.',
  'Pick a folder. mp3, wav, wma, m4a, aac and flac play in random order.': 'Выберите папку. mp3, wav, wma, m4a, aac и flac играют в случайном порядке.',
  'Open the YouTube Music app: Plugins > API Server > Enabled. Then press Connect and click Allow.': 'Откройте YouTube Music: Plugins > API Server > Enabled. Затем нажмите «Подключить» и «Разрешить».',
  // Get Mods
  'Mod sites': 'Сайты модов', 'Nexus Mods': 'Nexus Mods', "Gillian's Guide": 'Подсказка',
  'The biggest GTA 4 library: cars, skins, scripts, maps.': 'Самая большая библиотека GTA 4: машины, скины, скрипты, карты.',
  'Quality mods and fixes. Log in once, then use Manual Download or Mod Manager Download.': 'Качественные моды и исправления. Войдите один раз, затем используйте Manual Download или Mod Manager Download.',
  'Huge collection of cars, weapons and skins.': 'Огромная коллекция машин, оружия и скинов.',
  'Scripts and plugins, straight from the modders.': 'Скрипты и плагины прямо от авторов.',
  'Police mods, cars and scripts for GTA IV.': 'Полицейские моды, машины и скрипты для GTA IV.',
  'Pick a site below, or paste any link in the bar above': 'Выберите сайт ниже или вставьте любую ссылку в строку выше',
  "Find a mod and click the site's Download button": 'Найдите мод и нажмите кнопку загрузки на сайте',
  'Check where the files go, then press Install': 'Проверьте, куда пойдут файлы, и нажмите «Установить»',
  'Paste any website, a mod download link, or a Nexus link...': 'Вставьте любой сайт, ссылку на мод или ссылку Nexus...',
  'Pick a site, press its Download button. The mod lands in Install. Any website works.': 'Выберите сайт и нажмите кнопку загрузки. Мод появится в «Установить». Подходит любой сайт.',
  // Install
  'Drop a mod here': 'Перетащите мод сюда', '.zip .rar .7z .oiv or a folder - from any website': '.zip .rar .7z .oiv или папка - с любого сайта',
  'Choose File...': 'Выбрать файл...', 'Choose Folder...': 'Выбрать папку...', 'Pick your GTA IV folder in Settings first.': 'Сначала выберите папку GTA IV в настройках.',
  'Mod name': 'Название мода', 'Before you install': 'Перед установкой', 'What the readme says': 'Что написано в readme',
  'File': 'Файл', 'Goes to': 'Куда', 'Type': 'Тип', 'Why': 'Почему', 'Size': 'Размер', 'View Pictures': 'Смотреть картинки',
  'Pick a mod': 'Выберите мод', 'Pick the mod folder': 'Выберите папку мода', 'Cancelled. Nothing was installed.': 'Отменено. Ничего не установлено.',
  'Choose where this file goes': 'Выбрать, куда пойдёт этот файл', 'See it in 3D': 'Посмотреть в 3D',
  'Click a yellow row to choose where it goes (the app remembers it).': 'Нажмите на жёлтую строку, чтобы выбрать место (программа запомнит).',
  'Everything has a place. Press Install. (Press Change on any file to put it somewhere else.)': 'У всех файлов есть место. Нажмите «Установить». (Нажмите «Изменить» у файла, чтобы положить его в другое место.)',
  'Nothing to install from this download.': 'В этой загрузке нечего устанавливать.',
  'Ready. Press Install. It shows in My Mods, so you can turn it off any time.': 'Готово. Нажмите «Установить». Мод появится в «Мои моды», его можно выключить в любой момент.',
  'Ready to install {n} file(s). Check the list, then press Install.': 'Готово к установке: {n} файл(ов). Проверьте список и нажмите «Установить».',
  'One more piece needed': 'Нужна ещё одна часть', 'New download': 'Новая загрузка',
  "RTX Remix won't fully work until the Base Remix Mod is installed.": 'RTX Remix не будет полностью работать, пока не установлен Base Remix Mod.',
  // My Mods
  'Check for Conflicts': 'Проверить конфликты', 'Updates': 'Обновления', 'Share': 'Поделиться', 'Find Other Mods': 'Найти другие моды', 'Clean Up': 'Очистка',
  'Open Game Folder': 'Открыть папку игры', 'Mod': 'Мод', 'Status': 'Статус', 'Installed': 'Установлен', 'Replaced': 'Заменено', 'Version': 'Версия',
  'Mod Page': 'Страница мода', 'Move Up': 'Выше', 'Move Down': 'Ниже', 'Uninstall': 'Удалить', 'Rename': 'Переименовать',
  'Turn Off': 'Выключить', 'Turn On': 'Включить', 'Turn off': 'Выключить', 'Turn on': 'Включить', 'Drag up or down': 'Перетащите вверх или вниз',
  'No mods here yet. Head to Get Mods, or press Find Other Mods.': 'Модов пока нет. Перейдите в «Найти моды» или нажмите «Найти другие моды».',
  'Found in your game folder': 'Найдено в папке игры', 'Add them to manage them here too (turn on or off, uninstall).': 'Добавьте их, чтобы управлять ими здесь (вкл/выкл, удаление).',
  'Drop here to make it the lowest (it wins)': 'Перетащите сюда, чтобы поставить ниже всех (он главнее)',
  'Save My List': 'Сохранить мой список', 'Open a List': 'Открыть список', 'Save your mod list': 'Сохранить список модов', 'Mod list': 'Список модов', 'Open a mod list': 'Открыть список модов',
  'Save your mod list to a file you can send to a friend, or open a list a friend sent you?': 'Сохранить список модов в файл, чтобы отправить другу, или открыть список, который прислал друг?',
  'Refreshed. Your list is up to date.': 'Обновлено. Ваш список актуален.',
  'Find the Broken Mod': 'Найти сломанный мод', 'Something wrong in the game?': 'Что-то не так в игре?',
  'Your mods are off for testing (Fusion Fix stays on). Play, then turn them back on.': 'Моды выключены для проверки (Fusion Fix остаётся). Поиграйте, затем включите их обратно.',
  'Test 1: all your mods are off (Fusion Fix stays on). Start the game. Is the problem still there?': 'Тест 1: все моды выключены (Fusion Fix остаётся). Запустите игру. Проблема осталась?',
  'Still There': 'Осталась', "It's Gone": 'Пропала', 'Test': 'Тест',
  'To check for updates, log in with your Nexus Mods account first (Settings > Nexus Mods account > Log In with Nexus Mods).': 'Чтобы проверить обновления, сначала войдите в аккаунт Nexus Mods (Настройки > Аккаунт Nexus Mods > Войти через Nexus Mods).',
  // conflicts and clean up
  'No conflicts found. Your mods get along.': 'Конфликтов нет. Ваши моды ладят.', 'Conflict check': 'Проверка конфликтов',
  'Clean Ticked': 'Очистить отмеченное', 'Leftovers found': 'Найдены остатки', 'Tick All': 'Отметить все', 'Untick All': 'Снять все', 'Clear All': 'Очистить все',
  'Add to My Mods': 'Добавить в «Мои моды»', 'Loose files': 'Отдельные файлы', 'Script loader': 'Загрузчик скриптов', 'All cleared': 'Всё очищено',
  // 3D view and textures
  'Reset View': 'Сбросить вид', 'Spin': 'Вращать', 'Save Picture...': 'Сохранить картинку...', 'Save picture': 'Сохранить картинку', 'Paint color': 'Цвет краски', 'Parts': 'Части',
  'Car': 'Машина', 'Character': 'Персонаж', 'Object': 'Объект', 'Any color': 'Любой цвет',
  "Your graphics card can't show 3D here.": 'Ваша видеокарта не может показать 3D здесь.',
  'Drag to turn it. Right-drag to move it. Scroll to zoom.': 'Тяните, чтобы вращать. Правой кнопкой - двигать. Колесо - масштаб.',
  'Replace Picture...': 'Заменить картинку...', 'Replace Picture': 'Заменить картинку', 'Use Changes': 'Применить', 'Texture files': 'Файлы текстур', 'Textures': 'Текстуры',
  "Pick a picture to see it. Replace Picture uses your image (png, jpg, bmp). It's resized to the same size by itself.": 'Выберите картинку, чтобы посмотреть. «Заменить картинку» берёт ваше изображение (png, jpg, bmp) и сама подгоняет размер.',
  // archives
  'Game Archives': 'Архивы игры', 'Open 3D Model...': 'Открыть 3D-модель...', 'Open .wtd File...': 'Открыть файл .wtd...', 'Find File': 'Найти файл',
  'Take Out...': 'Извлечь...', 'Take Out': 'Извлечь', 'Replace With...': 'Заменить на...', 'Add Files...': 'Добавить файлы...', 'Add Files': 'Добавить файлы', 'Textures...': 'Текстуры...', '3D View...': '3D-просмотр...',
  'Tip: double-click a .wtd to see its pictures, or a model (.wft car, .wdd character, .wdr object) to see it in 3D.': 'Совет: дважды щёлкните .wtd, чтобы увидеть картинки, или модель (.wft машина, .wdd персонаж, .wdr объект), чтобы увидеть её в 3D.',
  'Pick an archive on the left, or find a file by name.': 'Выберите архив слева или найдите файл по имени.',
  'Searching (first time: reading what\'s inside your archives)...': 'Поиск (в первый раз читаем содержимое архивов)...',
  'Find a file by name (for example: hud.wtd)': 'Найти файл по имени (например: hud.wtd)', 'In archive': 'В архиве', 'Inside': 'Внутри', 'Open Outside': 'Открыть снаружи',
  'Where should the files go?': 'Куда положить файлы?', 'Pick a model file': 'Выберите файл модели', 'Pick a texture file': 'Выберите файл текстур',
  'Pick one .wtd file in the list (texture files end with .wtd).': 'Выберите один файл .wtd в списке (файлы текстур заканчиваются на .wtd).',
  'Pick one model in the list (.wdr object, .wft car, .wdd character).': 'Выберите одну модель в списке (.wdr объект, .wft машина, .wdd персонаж).',
  // settings
  'Essentials': 'Основное', 'Game version:': 'Версия игры:', '(Complete Edition)': '(Complete Edition)', '(older version)': '(старая версия)',
  'Find It for Me': 'Найти за меня', 'Get Fusion Fix': 'Скачать Fusion Fix', 'Optional:': 'Необязательно:', 'Fix Old Radio': 'Вернуть старое радио', 'Fix Traffic Glitch': 'Исправить трафик',
  'Get ScriptHookDotNet': 'Скачать ScriptHookDotNet', 'Get DLSS-IV': 'Скачать DLSS-IV', 'Traffic variety': 'Разнообразие трафика',
  'Pop up when a mod lands in my Downloads folder': 'Сообщать, когда мод появляется в папке «Загрузки»', 'Remove It': 'Убрать',
  'ScriptHookDotNet: installed (.cs and .net.dll scripts work)': 'ScriptHookDotNet: установлен (скрипты .cs и .net.dll работают)',
  "ScriptHookDotNet: not installed - script mods won't run": 'ScriptHookDotNet: не установлен - скрипты не будут работать',
  'DLSS-IV: installed (settings in DLSS-IV.cfg)': 'DLSS-IV: установлен (настройки в DLSS-IV.cfg)',
  'DLSS-IV: not installed - DLSS / FSR sharp picture and more FPS': 'DLSS-IV: не установлен - чёткая картинка DLSS / FSR и больше FPS',
  'Install 7-Zip (free, 7-zip.org) to open .rar and .7z mods. .zip and .oiv always work.': 'Установите 7-Zip (бесплатно, 7-zip.org), чтобы открывать моды .rar и .7z. .zip и .oiv работают всегда.',
  "'Install with...' Is On": '«Установить с помощью...» включено', "Add 'Install with...' to Right-Click": 'Добавить «Установить с помощью...» в меню правой кнопки',
  'Nexus Mods account (optional)': 'Аккаунт Nexus Mods (необязательно)', 'Log In with Nexus Mods': 'Войти через Nexus Mods', 'Log Out': 'Выйти',
  'Waiting for you to log in...': 'Ждём, пока вы войдёте...', 'Logged in as': 'Вы вошли как', '(Premium)': '(Premium)', '(Free)': '(Бесплатный)', 'Not logged in': 'Вход не выполнен',
  "Not needed to download - just log in inside Get Mods. Logging in here adds one-click 'Mod Manager Download', update checks, and direct downloads for Premium. You log in on the Nexus Mods website - the app never sees your password.": 'Для загрузки не нужен - просто войдите в «Найти моды». Вход здесь добавляет «Mod Manager Download» в один клик, проверку обновлений и прямые загрузки для Premium. Вы входите на сайте Nexus Mods - программа не видит ваш пароль.',
  "Handle 'Mod Manager Download' Buttons": 'Обрабатывать кнопки «Mod Manager Download»',
  'Where mods go': 'Куда идут моды', 'Storage': 'Хранилище', 'Clear Downloaded Files': 'Удалить загруженные файлы', 'Look': 'Внешний вид', 'Language': 'Язык',
  'Live Wallpapers...': 'Живые обои...', 'Game Wallpapers...': 'Обои игры...', 'Picture / Video...': 'Картинка / видео...', 'Pick Color': 'Выбрать цвет', 'Remove Background': 'Убрать фон',
  'Darkness': 'Затемнение', 'Fit': 'Вписать', 'Fill': 'Заполнить', 'Tile': 'Плитка', 'Center': 'По центру',
  'A darker background keeps text easy to read.': 'Тёмный фон помогает читать текст.',
  "The app plays its own Lola video. Change it with a live or game wallpaper, your own picture, GIF or video, or pick a plain color. Saved on this PC.": 'Программа показывает своё видео с Лолой. Замените его живыми обоями, обоями игры, своей картинкой, GIF или видео, либо выберите простой цвет. Сохраняется на этом ПК.',
  "Back to the original look (the app's background video).": 'Вернуть исходный вид (видео программы на фоне).',
  'Anything replaced is kept safe, and put back when you turn a mod off or uninstall it.': 'Всё заменённое сохраняется и возвращается, когда вы выключаете или удаляете мод.',
  'Scripts (.cs, .net.dll) > scripts\\': 'Скрипты (.cs, .net.dll) > scripts\\', 'Plugins (.asi) and helper .dll files > the game folder': 'Плагины (.asi) и вспомогательные .dll > папка игры',
  'Liberty City Mod Loader IV 1.0 - for GTA IV: The Complete Edition with Fusion Fix - made by AnnaEnxo': 'Liberty City Mod Loader IV 1.0 - для GTA IV: The Complete Edition с Fusion Fix - автор AnnaEnxo',
  // status messages
  'Ready. Your game folder is set.': 'Готово. Папка игры выбрана.', 'Ready. Pick a mod site, or drop a mod on Install.': 'Готово. Выберите сайт модов или перетащите мод в «Установить».',
  "That folder doesn't have GTAIV.exe. Pick the folder that has it.": 'В этой папке нет GTAIV.exe. Выберите папку, где он есть.',
  "Couldn't find GTA IV. Press Change and pick the folder with GTAIV.exe.": 'GTA IV не найдена. Нажмите «Изменить» и выберите папку с GTAIV.exe.',
  'Opening your game folder...': 'Открываем папку игры...', 'Logged out of Nexus Mods.': 'Вы вышли из Nexus Mods.',
  'Log in on the Nexus Mods page that opened in your browser, then press Authorise.': 'Войдите на странице Nexus Mods, которая открылась в браузере, и нажмите Authorise.',
  "Nexus 'Mod Manager Download' buttons now open in Liberty City Mod Loader IV.": 'Кнопки Nexus «Mod Manager Download» теперь открываются в Liberty City Mod Loader IV.',
  "Right-click any mod archive and choose 'Install with Liberty City Mod Loader IV'.": 'Щёлкните правой кнопкой по архиву мода и выберите «Установить с помощью Liberty City Mod Loader IV».',
  "Background set. Change 'Darkness' if text is hard to read.": 'Фон установлен. Измените «Затемнение», если текст плохо читается.',
  'Cousin! Your mods have arrived!': 'Брат! Твои моды прибыли!', "Grab a Cluckin' Bell bucket while the files copy.": "Возьми ведёрко Cluckin' Bell, пока файлы копируются.",
  'Sprunk: the official drink of mod installing.': 'Sprunk: официальный напиток установки модов.', 'Packie says: clean job, no loose ends.': 'Пэки говорит: чистая работа, без хвостов.',
};
const DICTS: Record<string, Record<string, string>> = { ru: { ...RU, ...RU_MORE } };

let dict: Record<string, string> | null = null;
let patterns: [RegExp, string, string[]][] = [];   // the texts with a name in them
export function getLang() { try { return localStorage.getItem('lcml-lang') || 'en'; } catch (e) { return 'en'; } }
export function setLang(l: string) { try { localStorage.setItem('lcml-lang', l); } catch (e) { /* */ } location.reload(); }

export function tr(s: string): string | null {
  if (!dict) return null;
  const t = s.trim(); if (!t) return null;
  let r: string | undefined = dict[t];
  // same text in both languages (like "Steam") counts as no change, or the page keeps changing it forever
  if (r !== undefined) return r === t ? null : s.replace(t, r);
  const nums: string[] = [];
  const k = t.replace(/\d+(?:\.\d+)?/g, (m) => { nums.push(m); return '{n}'; });
  r = nums.length ? dict[k] : undefined;
  if (r === undefined) return tr2(s, t);
  let i = 0; const out = s.replace(t, r.replace(/\{n\}/g, () => nums[i++] ?? ''));
  return out === s ? null : out;
}

function tr2(s: string, t: string): string | null {
  // a message with several lines: line by line
  if (t.includes('\n')) { const out = s.split('\n').map((l) => tr(l) ?? l).join('\n'); return out === s ? null : out; }
  for (const [re, to, kinds] of patterns) {
    const m = re.exec(t); if (!m) continue;
    const left: Record<string, string[]> = { '{n}': [], '{s}': [] };
    kinds.forEach((k, i) => left[k].push(m[i + 1]));
    const out = s.replace(t, () => to.replace(/\{[ns]\}/g, (k) => left[k].shift() ?? ''));
    return out === s ? null : out;
  }
  return null;
}

function fix(n: Node) {
  if (n.nodeType === Node.TEXT_NODE) { const v = tr(n.nodeValue || ''); if (v !== null) n.nodeValue = v; return; }
  if (!(n instanceof Element) || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
  for (const a of ['title', 'placeholder']) { const v = n.getAttribute(a); if (v) { const t = tr(v); if (t !== null) n.setAttribute(a, t); } }
  n.childNodes.forEach(fix);
}

export function startTranslation() {
  dict = DICTS[getLang()] || null;
  if (!dict) return;
  patterns = Object.entries(dict).filter(([k]) => k.includes('{s}')).map(([k, v]) => [
    new RegExp('^' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\{n\\\}/g, '(\\d+(?:\\.\\d+)?)').replace(/\\\{s\\\}/g, '(.+?)') + '$'), v, k.match(/\{[ns]\}/g) || []]);
  document.documentElement.lang = getLang();
  fix(document.body);
  new MutationObserver((ms) => { for (const m of ms) { if (m.type === 'characterData') fix(m.target); else if (m.type === 'attributes') fix(m.target); else m.addedNodes.forEach(fix); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder'] });
}
