/**
 * WhatsApp Web Language: runs inside the WhatsApp page before WhatsApp starts.
 *
 * WhatsApp Web shows the language of the phone: it keeps it in localStorage and in the
 * wa_web_lang_pref cookie, which the server reads to choose the language of the page,
 * and it replaces both whenever the phone sends its language again.
 * Here the language picked in the extension is written into both, and WhatsApp's own
 * writes of the phone language are turned into that language, so it stays after a refresh.
 */
(() => {
  'use strict';

  // written by content.js from the extension's settings; absent means "follow the phone"
  let choice = null;
  try {
    choice = JSON.parse(localStorage.getItem('WLangChoice'));
  } catch {}
  if (!choice?.lang || !choice?.cookie) return;

  const { lang, cookie } = choice;
  const KEYS = new Set(['WALangPref', 'WALangPhonePref', 'WALangUserPref']);
  const stored = JSON.stringify(lang);

  const setItem = Storage.prototype.setItem;
  for (const key of KEYS) setItem.call(localStorage, key, stored);
  Storage.prototype.setItem = function (key, value) {
    return setItem.call(this, key, this === localStorage && KEYS.has(key) ? stored : value);
  };

  const cookieProperty = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie');
  Object.defineProperty(Document.prototype, 'cookie', {
    configurable: true,
    enumerable: cookieProperty.enumerable,
    get: cookieProperty.get,
    set(value) {
      if (typeof value === 'string') value = value.replace(/^(\s*wa_web_lang_pref=)[^;]*/, `$1${cookie}`);
      cookieProperty.set.call(this, value);
    },
  });

  // When the phone sends its language, WhatsApp switches to it and reloads the page.
  // Its language module is asked to use the picked language instead, so nothing changes.
  // A language the user sets inside WhatsApp itself (priority 6 and up) is left alone.
  const SAVED = 6;
  function patch() {
    let l10n = null;
    try {
      l10n = window.require?.('WAWebL10N')?.default;
    } catch {}
    if (typeof l10n?.setLocale !== 'function') return false;
    if (!l10n.setLocale.keepsLanguage) {
      const original = l10n.setLocale;
      const keep = function (locale, priority, reload) {
        return original.call(this, (priority ?? 0) < SAVED ? lang : locale, priority, reload);
      };
      keep.keepsLanguage = true;
      l10n.setLocale = keep;
    }
    return true;
  }

  // the module exists once WhatsApp's scripts have run; the phone talks to the page later
  window.addEventListener('load', () => {
    let tries = 0;
    const timer = setInterval(() => {
      if (patch() || ++tries > 600) clearInterval(timer);
    }, 200);
  });
})();
