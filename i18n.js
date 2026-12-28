/* 5 til: sayt va bot uchun umumiy. kr/ar avtomatik transliteratsiya, ru/en lug'at. */
(function (g) {
const D = `Asosiy|Главная|Home
Taqvim|Календарь|Calendar
Qibla|Кибла|Qibla
Duolar|Дуа|Duas
Tasbeh|Тасбих|Tasbih
Ovqatlar|Еда|Meals
Sozlamalar|Настройки|Settings
Shahar|Город|City
Saharlikgacha qoldi|До сухура осталось|Time to suhoor
Iftorlikgacha qoldi|До ифтара осталось|Time to iftar
Keyingi vaqtgacha qoldi|До следующего времени|Time remaining
Saharlikgacha|До сухура|To suhoor
Iftorlikgacha|До ифтара|To iftar
Saharlik budilnigi yoqildi|Будильник включён|Alarm on
Saharlik budilnigi o'chirildi|Будильник выключен|Alarm off
Saharlik|Сухур|Suhoor
Iftorlik|Ифтар|Iftar
Og'iz yopish|начало поста|start of fast
Og'iz ochish|разговение|breaking fast
Ramazon|Рамадан|Ramadan
yaqinlashmoqda|приближается|is coming
kun qoldi|дн. осталось|days left
kun|дн.|day
Aqlli saharlik budilnigi|Будильник на сухур|Suhoor alarm
Bir tugma bilan o'chiriladi|Отключается одной кнопкой|One tap to stop
Budilnik vaqti|Время будильника|Alarm time
daqiqa oldin|мин. до|min before
Maxsus vaqt|Своё время|Custom time
Rejalashtirilgan vaqt|Запланировано|Scheduled
Budilnikni sinash|Проверить будильник|Test alarm
Budilnikni o'chirish|Выключить будильник|Stop alarm
Saharlik vaqti|Время сухура|Suhoor time
Ovoz|Мелодия|Sound
Tinglash|Слушать|Play
5 mahal namoz vaqtlari|Время 5 намазов|5 daily prayers
Bomdod|Фаджр|Fajr
Peshin|Зухр|Dhuhr
Asr|Аср|Asr
Shom|Магриб|Maghrib
Xufton|Иша|Isha
Kunlik reja|План на день|Daily plan
Yangi vazifa|Новая задача|New task
Qo'shish|Добавить|Add
Kunlik Ramazon maqsadlari|Цели Рамадана|Ramadan goals
Sana|Дата|Date
Sahar|Сухур|Suhoor
Iftor|Ифтар|Iftar
Holat|Статус|Status
Kun|День|Day
Kutilmoqda|Ожидается|Upcoming
Tayyorgarlik|Подготовка|Preparation
Do'stlarga ulashish|Поделиться|Share
Kompasga ruxsat berish|Разрешить компас|Allow compass
Qibla yo'nalishi|Направление киблы|Qibla direction
Nusxalash|Копировать|Copy
Elektron tasbeh|Электронный тасбих|Digital tasbih
Qayta boshlash|Сброс|Reset
Retseptlar|Рецепты|Recipes
Masalliqlar|Ингредиенты|Ingredients
daqiqa|мин|min
hafta|неделя|week
Profil|Профиль|Profile
Telegram orqali kirish|Войти через Telegram|Log in with Telegram
Yoshingiz|Ваш возраст|Your age
Saqlash|Сохранить|Save
Chiqish|Выйти|Log out
Mehmon|Гость|Guest
Tasdiqlangan|Подтверждён|Verified
APK yuklab olish|Скачать APK|Download APK
Yuklab olish|Скачать|Download
Android ilova|Приложение Android|Android app
Test rejimi|Тестовый режим|Test mode
Real vaqt|Реальное время|Real time
Toshkent|Ташкент|Tashkent
Yanvar|января|January
Fevral|февраля|February
Mart|марта|March
Dekabr|декабря|December
Dushanba|понедельник|Monday
Seshanba|вторник|Tuesday
Chorshanba|среда|Wednesday
Payshanba|четверг|Thursday
Juma|пятница|Friday
Shanba|суббота|Saturday
Yakshanba|воскресенье|Sunday
Bugungi vaqtlar|Время на сегодня|Today's times
5 mahal namoz|5 намазов|Prayers
Taqvim va kundalik|Календарь и дневник|Calendar & journal
Kunlik maqsadlar|Цели дня|Daily goals
Ovqatlar rejimi|Меню|Meal plan
Shahar tanlash|Выбрать город|Choose city
GPS bilan aniqlash|Определить по GPS|Detect by GPS
Ulashish|Поделиться|Share
Til|Язык|Language
Saharlik budilnigi|Будильник на сухур|Suhoor alarm
Yoshingiz nechada? Faqat raqam yozing (masalan: 25).|Сколько вам лет? Напишите только число (например: 25).|How old are you? Send a number only (e.g. 25).
Yosh saqlandi|Возраст сохранён|Age saved
Quyidagi tugmalardan birini tanlang yoki /start bosing|Выберите кнопку ниже или нажмите /start|Choose a button below or press /start
Hozirgi vaqt|Сейчас|Now
YOQILGAN|ВКЛЮЧЁН|ON
O'CHIRILGAN|ВЫКЛЮЧЕН|OFF
Holati|Статус|Status
namoz vaqtlari|время намазов|prayer times
vaqti|время|time
Budilnikni yoqish|Включить будильник|Turn alarm on
Profil|Профиль|Profile
Budilnik ohanglari|Мелодии будильника|Alarm sounds
Tinglab ko'rish|Прослушать|Preview
To'xtatish|Остановить|Stop
Mayin tonggi kuy|Нежная утренняя мелодия|Gentle morning tune
Sokin qo'ng'iroq|Тихий колокольчик|Calm bell
Sharqona ohista ohang|Восточный напев|Soft eastern tune
Klassik uyg'otkich|Классический будильник|Classic alarm`.split('\n').map((l) => l.split('|'));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const map = new Map(D.map((r) => [r[0].toLowerCase(), r]));
const re = new RegExp('(?<![\\p{L}\'])(' + D.map((r) => r[0]).sort((a, b) => b.length - a.length).map(esc).join('|') + ')(?![\\p{L}\'])', 'giu');
const KR = { "o'": 'ў', "g'": 'ғ', sh: 'ш', ch: 'ч', yo: 'ё', yu: 'ю', ya: 'я', ye: 'е', a: 'а', b: 'б', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', x: 'х', y: 'й', z: 'з', "'": 'ъ', c: 'с', w: 'в' };
const AR = { "o'": 'و', "g'": 'غ', sh: 'ش', ch: 'چ', ng: 'نگ', a: 'ە', b: 'ب', d: 'د', e: 'ې', f: 'ف', g: 'گ', h: 'ه', i: 'ی', j: 'ج', k: 'ک', l: 'ل', m: 'م', n: 'ن', o: 'ا', p: 'پ', q: 'ق', r: 'ر', s: 'س', t: 'ت', u: 'و', v: 'و', x: 'خ', y: 'ی', z: 'ز', "'": 'ع', c: 'س', w: 'و' };
const START = { a: 'ا', o: 'آ', "o'": 'او', u: 'او', i: 'ای', e: 'ای' };
function word(w, lang) {
  if (/^(GPS|AH|APK|Telegram|Android|PWA|AM|PM|ID)$/i.test(w)) return w;
  return w.replace(/o'|g'|sh|ch|ng|yo'|yo|yu|ya|ye|[a-z']/gi, (m, i) => {
    const k = m.toLowerCase();
    if (lang === 'ar') return (i === 0 && START[k]) || AR[k] || [...k].map((c) => AR[c]).join('');
    if (k === "yo'") return (m[0] === 'Y' ? 'Й' : 'й') + 'ў';
    const out = i === 0 && k === 'e' ? 'э' : KR[k] || [...k].map((c) => KR[c]).join('');
    return m[0] !== m[0].toLowerCase() ? out.toUpperCase() : out;
  });
}
function t(text, lang) {
  if (!lang || lang === 'uz' || !text) return text;
  const s = String(text).replace(/[‘’ʻʼ`]/g, "'");
  if (lang === 'ru' || lang === 'en') {
    const col = lang === 'ru' ? 1 : 2;
    return s.replace(/Ramazon boshlanishiga (\d+) kun qoldi/g, lang === 'ru' ? 'До Рамадана $1 дн.' : '$1 days until Ramadan')
      .replace(/(\d+)-kun(i)?(?![\p{L}])/gu, lang === 'ru' ? '$1-й день' : 'day $1')
      .replace(re, (m) => map.get(m.toLowerCase())[col]);
  }
  // HTML teglari, kod, havola, @username va buyruqlarga tegilmaydi
  return s.split(/(<code>[\s\S]*?<\/code>|<[^>]+>|https?:\/\/\S+|[@\/][A-Za-z_]\w*)/)
    .map((p, i) => (i % 2 ? p : p.replace(/[A-Za-z]+(?:'[A-Za-z]*)*/g, (w) => word(w, lang)))).join('');
}
const api = { t, LANGS: { uz: "O'zbekcha", kr: 'Ўзбекча', ar: 'اۉزبېکچه', ru: 'Русский', en: 'English' } };
if (typeof module !== 'undefined') module.exports = api; else g.I18N = api;
})(this);
