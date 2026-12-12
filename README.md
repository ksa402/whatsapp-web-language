<div align="center">

<img src="src/icons/icon128.png" width="96" alt="">

# WhatsApp Web Language

Pick the language of WhatsApp Web yourself and keep it after every refresh, instead of the language of your phone.

**Completely free and open source** (MIT): no ads, no accounts, no paid version.

<a href="https://chromewebstore.google.com/detail/hplllhnbjmnmdmpjlfpkhonklehommhm">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="store/chrome-web-store-dark.png">
    <img src="store/chrome-web-store-light.png" width="280" alt="Available in the Chrome Web Store">
  </picture>
</a>

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/ksa402)

</div>

> **بالعربية:** اختر لغة واتساب ويب بنفسك من أكثر من 60 لغة، وتبقى كما هي حتى بعد تحديث الصفحة بدل أن تتبع لغة الجوال.

![Screenshot](store/screenshot1_1280x800.png)

## Features

- Every language WhatsApp Web is translated into (60), each listed in its own name
- Stays after refreshing the page, and when the phone sends its own language again
- "Phone language (default)" puts WhatsApp Web back the way it was
- Open WhatsApp Web tabs switch at once
- The popup in 18 languages: Arabic, English, Spanish, Portuguese, French, German, Italian, Turkish, Indonesian, Filipino, Russian, Chinese, Japanese, Korean, Hindi, Bengali, Urdu and Persian; light or dark with your system

![Screenshot](store/screenshot2_1280x800.png)

## How it works

WhatsApp Web keeps the phone's language in two places: the `wa_web_lang_pref` cookie, which the WhatsApp server reads to
choose the language of the page, and the `WALangPhonePref` value in the page's storage. The extension writes the
language you picked into both, and when WhatsApp later writes the phone's language there, it writes yours instead.

The same can be done once by hand from the browser console (F12) on WhatsApp Web, but it is lost the next time the
phone sends its language:

```js
localStorage.setItem('WALangPhonePref', JSON.stringify('en'));
document.cookie = 'wa_web_lang_pref=en_US; path=/; domain=.web.whatsapp.com; secure; max-age=31536000';
location.reload();
```

## Install

From the [Chrome Web Store](https://chromewebstore.google.com/detail/hplllhnbjmnmdmpjlfpkhonklehommhm) (Chrome, Edge, Brave and other Chromium browsers).

Or by hand:

1. Download the zip from the [latest release](https://github.com/ksa402/whatsapp-web-language/releases/latest) and extract it to a folder you will keep.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Press **Load unpacked** and choose that folder (`src` if you cloned the repository).

Firefox: open the `.xpi` file from the latest release.

## Permissions and privacy

| Access | Why |
| --- | --- |
| `storage` | Saves the language you picked |
| `web.whatsapp.com` | Runs only on WhatsApp Web |

The extension makes no network requests of its own and reads no messages. It only changes the language setting that
WhatsApp Web already keeps in your browser.

## Project structure

```text
src/                 # the extension
├── manifest.json
├── _locales/        # store name and description translations
├── content/         # page.js runs before WhatsApp; content.js keeps it in step with your choice
├── icons/           # extension icons
├── popup/           # toolbar popup
└── shared/          # the design every popup shares, and the list of WhatsApp languages
tools/package.py     # builds the release zip (and the Firefox copy)
```

## Development

```sh
npm install
npm run lint
npm run format
npm run package
```

## Support

If this saves you time, you can [buy me a coffee](https://buymeacoffee.com/ksa402).

This is an independent project, not affiliated with or endorsed by WhatsApp or Meta.
