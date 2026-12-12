/**
 * WhatsApp Web Language: toolbar popup logic.
 */

/* global WA_LANGUAGES */
const WORDS = {
  ar: {
    title: 'لغة واتساب ويب',
    purpose: 'لغة تختارها وتبقى بعد التحديث',
    label: 'لغة واتساب ويب',
    phone: 'لغة الجوال (الافتراضي)',
    stateSet: (name) => `واتساب ويب بلغة: ${name}`,
    statePhone: 'واتساب ويب يتبع لغة جوالك',
    note: 'تبقى حتى بعد تحديث الصفحة. يُعاد تحميل واتساب ويب لتطبيقها.',
    open: 'فتح واتساب ويب',
  },
  en: {
    title: 'WhatsApp Web Language',
    purpose: 'A language you pick, kept after refreshing',
    label: 'WhatsApp Web language',
    phone: 'Phone language (default)',
    stateSet: (name) => `WhatsApp Web is in ${name}`,
    statePhone: 'WhatsApp Web follows your phone',
    note: 'It stays after refreshing the page. WhatsApp Web reloads to apply it.',
    open: 'Open WhatsApp Web',
  },
  es: {
    title: 'Idioma de WhatsApp Web',
    purpose: 'El idioma que elijas, aunque recargues',
    label: 'Idioma de WhatsApp Web',
    phone: 'Idioma del teléfono (predeterminado)',
    stateSet: (name) => `WhatsApp Web está en ${name}`,
    statePhone: 'WhatsApp Web sigue a tu teléfono',
    note: 'Se mantiene al recargar la página. WhatsApp Web se recarga para aplicarlo.',
    open: 'Abrir WhatsApp Web',
  },
  pt: {
    title: 'Idioma do WhatsApp Web',
    purpose: 'O idioma que você escolher, mesmo ao recarregar',
    label: 'Idioma do WhatsApp Web',
    phone: 'Idioma do celular (padrão)',
    stateSet: (name) => `WhatsApp Web está em ${name}`,
    statePhone: 'O WhatsApp Web segue o seu celular',
    note: 'Continua após recarregar a página. O WhatsApp Web recarrega para aplicar.',
    open: 'Abrir o WhatsApp Web',
  },
  fr: {
    title: 'Langue de WhatsApp Web',
    purpose: 'La langue de votre choix, même après actualisation',
    label: 'Langue de WhatsApp Web',
    phone: 'Langue du téléphone (par défaut)',
    stateSet: (name) => `WhatsApp Web est en ${name}`,
    statePhone: 'WhatsApp Web suit votre téléphone',
    note: 'Elle reste après l’actualisation de la page. WhatsApp Web se recharge pour l’appliquer.',
    open: 'Ouvrir WhatsApp Web',
  },
  de: {
    title: 'WhatsApp Web Sprache',
    purpose: 'Deine Sprache, auch nach dem Neuladen',
    label: 'Sprache von WhatsApp Web',
    phone: 'Sprache des Telefons (Standard)',
    stateSet: (name) => `WhatsApp Web ist auf ${name}`,
    statePhone: 'WhatsApp Web folgt deinem Telefon',
    note: 'Sie bleibt nach dem Neuladen. WhatsApp Web lädt neu, um sie anzuwenden.',
    open: 'WhatsApp Web öffnen',
  },
  it: {
    title: 'Lingua di WhatsApp Web',
    purpose: 'La lingua che scegli, anche dopo l’aggiornamento',
    label: 'Lingua di WhatsApp Web',
    phone: 'Lingua del telefono (predefinita)',
    stateSet: (name) => `WhatsApp Web è in ${name}`,
    statePhone: 'WhatsApp Web segue il tuo telefono',
    note: 'Resta dopo aver aggiornato la pagina. WhatsApp Web si ricarica per applicarla.',
    open: 'Apri WhatsApp Web',
  },
  tr: {
    title: 'WhatsApp Web Dili',
    purpose: 'Seçtiğin dil, yenilesen de kalır',
    label: 'WhatsApp Web dili',
    phone: 'Telefon dili (varsayılan)',
    stateSet: (name) => `WhatsApp Web dili: ${name}`,
    statePhone: 'WhatsApp Web telefonunu izliyor',
    note: 'Sayfayı yenileyince de kalır. Uygulamak için WhatsApp Web yeniden yüklenir.',
    open: 'WhatsApp Web’i aç',
  },
  id: {
    title: 'Bahasa WhatsApp Web',
    purpose: 'Bahasa pilihanmu, tetap setelah dimuat ulang',
    label: 'Bahasa WhatsApp Web',
    phone: 'Bahasa ponsel (bawaan)',
    stateSet: (name) => `WhatsApp Web dalam ${name}`,
    statePhone: 'WhatsApp Web mengikuti ponselmu',
    note: 'Tetap setelah halaman dimuat ulang. WhatsApp Web dimuat ulang untuk menerapkannya.',
    open: 'Buka WhatsApp Web',
  },
  fil: {
    title: 'Wika ng WhatsApp Web',
    purpose: 'Ang wikang pinili mo, kahit mag-refresh',
    label: 'Wika ng WhatsApp Web',
    phone: 'Wika ng telepono (default)',
    stateSet: (name) => `Naka-${name} ang WhatsApp Web`,
    statePhone: 'Sumusunod ang WhatsApp Web sa iyong telepono',
    note: 'Nananatili kahit i-refresh ang page. Magre-reload ang WhatsApp Web para ilapat ito.',
    open: 'Buksan ang WhatsApp Web',
  },
  ru: {
    title: 'Язык WhatsApp Web',
    purpose: 'Выбранный язык, даже после обновления',
    label: 'Язык WhatsApp Web',
    phone: 'Язык телефона (по умолчанию)',
    stateSet: (name) => `WhatsApp Web на языке: ${name}`,
    statePhone: 'WhatsApp Web следует за телефоном',
    note: 'Сохраняется после обновления страницы. WhatsApp Web перезагрузится, чтобы применить его.',
    open: 'Открыть WhatsApp Web',
  },
  zh: {
    title: 'WhatsApp Web 语言',
    purpose: '你选的语言，刷新后依然保留',
    label: 'WhatsApp Web 语言',
    phone: '手机语言（默认）',
    stateSet: (name) => `WhatsApp Web 语言：${name}`,
    statePhone: 'WhatsApp Web 跟随你的手机',
    note: '刷新页面后依然保留。WhatsApp Web 会重新加载以应用。',
    open: '打开 WhatsApp Web',
  },
  ja: {
    title: 'WhatsApp Web の言語',
    purpose: '選んだ言語を再読み込み後も保持',
    label: 'WhatsApp Web の言語',
    phone: 'スマートフォンの言語（既定）',
    stateSet: (name) => `WhatsApp Web の言語: ${name}`,
    statePhone: 'WhatsApp Web はスマートフォンに合わせています',
    note: 'ページを再読み込みしても保持されます。適用のため WhatsApp Web が再読み込みされます。',
    open: 'WhatsApp Web を開く',
  },
  ko: {
    title: 'WhatsApp Web 언어',
    purpose: '선택한 언어를 새로고침 후에도 유지',
    label: 'WhatsApp Web 언어',
    phone: '휴대폰 언어(기본값)',
    stateSet: (name) => `WhatsApp Web 언어: ${name}`,
    statePhone: 'WhatsApp Web이 휴대폰을 따릅니다',
    note: '페이지를 새로고침해도 유지됩니다. 적용하려고 WhatsApp Web이 다시 로드됩니다.',
    open: 'WhatsApp Web 열기',
  },
  fa: {
    title: 'زبان واتس‌اپ وب',
    purpose: 'زبانی که انتخاب کنید، حتی پس از تازه‌سازی',
    label: 'زبان واتس‌اپ وب',
    phone: 'زبان گوشی (پیش‌فرض)',
    stateSet: (name) => `واتس‌اپ وب به زبان ${name}`,
    statePhone: 'واتس‌اپ وب از گوشی شما پیروی می‌کند',
    note: 'پس از تازه‌سازی صفحه هم می‌ماند. واتس‌اپ وب برای اعمال آن دوباره بارگیری می‌شود.',
    open: 'باز کردن واتس‌اپ وب',
  },
  hi: {
    title: 'WhatsApp Web भाषा',
    purpose: 'आपकी चुनी भाषा, रीफ़्रेश के बाद भी',
    label: 'WhatsApp Web की भाषा',
    phone: 'फ़ोन की भाषा (डिफ़ॉल्ट)',
    stateSet: (name) => `WhatsApp Web की भाषा: ${name}`,
    statePhone: 'WhatsApp Web आपके फ़ोन के अनुसार है',
    note: 'पेज रीफ़्रेश करने पर भी बनी रहती है। लागू करने के लिए WhatsApp Web फिर से लोड होता है।',
    open: 'WhatsApp Web खोलें',
  },
  bn: {
    title: 'WhatsApp Web ভাষা',
    purpose: 'আপনার বাছাই করা ভাষা, রিফ্রেশের পরেও',
    label: 'WhatsApp Web-এর ভাষা',
    phone: 'ফোনের ভাষা (ডিফল্ট)',
    stateSet: (name) => `WhatsApp Web-এর ভাষা: ${name}`,
    statePhone: 'WhatsApp Web আপনার ফোন অনুসরণ করছে',
    note: 'পেজ রিফ্রেশ করলেও থাকে। প্রয়োগ করতে WhatsApp Web আবার লোড হয়।',
    open: 'WhatsApp Web খুলুন',
  },
  ur: {
    title: 'واٹس ایپ ویب کی زبان',
    purpose: 'آپ کی چنی ہوئی زبان، ریفریش کے بعد بھی',
    label: 'واٹس ایپ ویب کی زبان',
    phone: 'فون کی زبان (ڈیفالٹ)',
    stateSet: (name) => `واٹس ایپ ویب کی زبان: ${name}`,
    statePhone: 'واٹس ایپ ویب آپ کے فون کے مطابق ہے',
    note: 'صفحہ ریفریش کرنے پر بھی رہتی ہے۔ لاگو کرنے کے لیے واٹس ایپ ویب دوبارہ لوڈ ہوتا ہے۔',
    open: 'واٹس ایپ ویب کھولیں',
  },
};

const WHATSAPP = 'https://web.whatsapp.com/';

document.addEventListener('DOMContentLoaded', async () => {
  const $ = (id) => document.getElementById(id);
  const select = $('wa-lang');
  let current = '';

  // the phone's language first, then every language in its own name
  const phone = new Option('', '');
  select.replaceChildren(phone, ...WA_LANGUAGES.map(([code, name]) => new Option(name, code)));

  function render() {
    phone.textContent = UI.t('phone');
    select.value = current;
    const name = WA_LANGUAGES.find(([code]) => code === current)?.[1];
    $('state-text').textContent = name ? UI.t('stateSet', name) : UI.t('statePhone');
    $('state').dataset.state = name ? 'on' : 'idle';
  }

  select.addEventListener('change', async () => {
    current = select.value;
    await chrome.storage.local.set({ waLang: current });
    render();
    // open WhatsApp tabs apply it themselves; a tab opened before the extension needs a reload
    const tabs = await chrome.tabs.query({ url: `${WHATSAPP}*` });
    for (const tab of tabs) {
      const answer = await chrome.tabs.sendMessage(tab.id, { type: 'GET_STATE' }).catch(() => null);
      if (!answer) chrome.tabs.reload(tab.id);
    }
  });

  $('open').addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ url: `${WHATSAPP}*` });
    if (tab) {
      chrome.tabs.update(tab.id, { active: true });
      chrome.windows.update(tab.windowId, { focused: true });
    } else {
      chrome.tabs.create({ url: WHATSAPP });
    }
    window.close();
  });

  ({ waLang: current } = await chrome.storage.local.get({ waLang: '' }));
  UI.start(WORDS, render);
});
