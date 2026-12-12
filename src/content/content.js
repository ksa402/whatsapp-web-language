/**
 * WhatsApp Web Language: keeps the page's copy of the picked language in step with the extension.
 *
 * page.js runs before WhatsApp and cannot read the extension's settings, so the picked language
 * is also kept in the page's localStorage (WLangChoice) and in WhatsApp's language cookie.
 * When either is missing or different (first use, a new choice, or after logging out of WhatsApp,
 * which clears localStorage), they are written again and the page reloads once.
 */
/* global WA_LANGUAGES */
(() => {
  'use strict';

  const CHOICE = 'WLangChoice';
  const COOKIE = 'wa_web_lang_pref';
  const LANG_KEYS = ['WALangPref', 'WALangPhonePref', 'WALangUserPref'];
  // a reload this soon after the last one is skipped, so a page that refuses can never loop
  const RELOAD_GAP = 15000;

  const readCookie = () =>
    document.cookie
      .split('; ')
      .find((part) => part.startsWith(`${COOKIE}=`))
      ?.slice(COOKIE.length + 1) ?? null;

  function writeCookie(value) {
    const where = 'path=/; domain=.web.whatsapp.com; secure';
    document.cookie = value
      ? `${COOKIE}=${value}; ${where}; max-age=31536000`
      : `${COOKIE}=; ${where}; max-age=0`;
  }

  function readChoice() {
    try {
      return JSON.parse(localStorage.getItem(CHOICE));
    } catch {
      return null;
    }
  }

  /** Does the page already use this language ('' for the phone's)? */
  function inStep(lang) {
    const entry = WA_LANGUAGES.find(([code]) => code === lang);
    if (!entry) return !readChoice();
    return readChoice()?.lang === lang && readCookie() === entry[2];
  }

  function write(lang) {
    const entry = WA_LANGUAGES.find(([code]) => code === lang);
    if (entry) {
      localStorage.setItem(CHOICE, JSON.stringify({ lang, cookie: entry[2] }));
      for (const key of LANG_KEYS) localStorage.setItem(key, JSON.stringify(lang));
      writeCookie(entry[2]);
    } else {
      // back to the phone's language: WhatsApp picks it up again when the phone connects
      localStorage.removeItem(CHOICE);
      for (const key of LANG_KEYS) localStorage.removeItem(key);
      writeCookie('');
    }
  }

  function reload(always) {
    const last = Number(sessionStorage.getItem('WLangReloaded')) || 0;
    if (!always && Date.now() - last < RELOAD_GAP) return;
    sessionStorage.setItem('WLangReloaded', String(Date.now()));
    location.reload();
  }

  chrome.storage.local.get({ waLang: '' }).then(({ waLang }) => {
    if (inStep(waLang)) return;
    write(waLang);
    reload(false);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.waLang) return;
    const lang = changes.waLang.newValue || '';
    if (inStep(lang)) return;
    write(lang);
    reload(true);
  });

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type === 'GET_STATE') sendResponse({ page: document.documentElement.lang || '' });
  });
})();
