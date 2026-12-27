'use strict';

const fs = require('fs');
const path = require('path');

// ============================================================
// 1. LOAD .env & CONFIG
// ============================================================
function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv();

const I18N = require('./i18n');
const ADMIN_ID = '7420313359';
const SITE = 'https://ramazon-2027.vercel.app/';

const BOT_TOKEN = process.env.BOT_TOKEN;
if (!BOT_TOKEN) {
  console.error('Xatolik: BOT_TOKEN topilmadi (.env faylini tekshiring).');
  process.exit(1);
}

const API_BASE = `https://api.telegram.org/bot${BOT_TOKEN}`;
const DATA_FILE = path.join(__dirname, 'bot-data.json');

// ============================================================
// 2. EXACT 2027 TASHKENT RAMADAN SCHEDULE (1448 AH)
// ============================================================
const RAMADAN_SCHEDULE = [
  { day: null, label: 'Tayyorgarlik', date: '2027-02-06', weekday: 'Shanba', suhoor: '05:59', iftar: '17:50' },
  { day: null, label: 'Tayyorgarlik', date: '2027-02-07', weekday: 'Yaksh', suhoor: '05:58', iftar: '17:51' },
  { day: 1, label: '1-kun', date: '2027-02-08', weekday: 'Dush', suhoor: '05:57', iftar: '17:53' },
  { day: 2, label: '2-kun', date: '2027-02-09', weekday: 'Sesh', suhoor: '05:56', iftar: '17:54' },
  { day: 3, label: '3-kun', date: '2027-02-10', weekday: 'Chor', suhoor: '05:55', iftar: '17:55' },
  { day: 4, label: '4-kun', date: '2027-02-11', weekday: 'Paysh', suhoor: '05:54', iftar: '17:56' },
  { day: 5, label: '5-kun', date: '2027-02-12', weekday: 'Juma', suhoor: '05:53', iftar: '17:57' },
  { day: 6, label: '6-kun', date: '2027-02-13', weekday: 'Shanba', suhoor: '05:52', iftar: '17:59' },
  { day: 7, label: '7-kun', date: '2027-02-14', weekday: 'Yaksh', suhoor: '05:51', iftar: '18:00' },
  { day: 8, label: '8-kun', date: '2027-02-15', weekday: 'Dush', suhoor: '05:50', iftar: '18:01' },
  { day: 9, label: '9-kun', date: '2027-02-16', weekday: 'Sesh', suhoor: '05:49', iftar: '18:02' },
  { day: 10, label: '10-kun', date: '2027-02-17', weekday: 'Chor', suhoor: '05:48', iftar: '18:03' },
  { day: 11, label: '11-kun', date: '2027-02-18', weekday: 'Paysh', suhoor: '05:46', iftar: '18:04' },
  { day: 12, label: '12-kun', date: '2027-02-19', weekday: 'Juma', suhoor: '05:45', iftar: '18:06' },
  { day: 13, label: '13-kun', date: '2027-02-20', weekday: 'Shanba', suhoor: '05:44', iftar: '18:07' },
  { day: 14, label: '14-kun', date: '2027-02-21', weekday: 'Yaksh', suhoor: '05:43', iftar: '18:08' },
  { day: 15, label: '15-kun', date: '2027-02-22', weekday: 'Dush', suhoor: '05:41', iftar: '18:09' },
  { day: 16, label: '16-kun', date: '2027-02-23', weekday: 'Sesh', suhoor: '05:40', iftar: '18:10' },
  { day: 17, label: '17-kun', date: '2027-02-24', weekday: 'Chor', suhoor: '05:39', iftar: '18:11' },
  { day: 18, label: '18-kun', date: '2027-02-25', weekday: 'Paysh', suhoor: '05:37', iftar: '18:13' },
  { day: 19, label: '19-kun', date: '2027-02-26', weekday: 'Juma', suhoor: '05:36', iftar: '18:14' },
  { day: 20, label: '20-kun', date: '2027-02-27', weekday: 'Shanba', suhoor: '05:35', iftar: '18:15' },
  { day: 21, label: '21-kun', date: '2027-02-28', weekday: 'Yaksh', suhoor: '05:33', iftar: '18:16' },
  { day: 22, label: '22-kun', date: '2027-03-01', weekday: 'Dush', suhoor: '05:32', iftar: '18:17' },
  { day: 23, label: '23-kun', date: '2027-03-02', weekday: 'Sesh', suhoor: '05:30', iftar: '18:18' },
  { day: 24, label: '24-kun', date: '2027-03-03', weekday: 'Chor', suhoor: '05:29', iftar: '18:19' },
  { day: 25, label: '25-kun', date: '2027-03-04', weekday: 'Paysh', suhoor: '05:27', iftar: '18:20' },
  { day: 26, label: '26-kun', date: '2027-03-05', weekday: 'Juma', suhoor: '05:26', iftar: '18:21' },
  { day: 27, label: '27-kun', date: '2027-03-06', weekday: 'Shanba', suhoor: '05:24', iftar: '18:23' },
  { day: 28, label: '28-kun', date: '2027-03-07', weekday: 'Yaksh', suhoor: '05:23', iftar: '18:24' },
  { day: 29, label: '29-kun', date: '2027-03-08', weekday: 'Dush', suhoor: '05:21', iftar: '18:25' }
];

const CITIES = [
  { name: 'Toshkent', offset: 0, lat: 41.2995, lon: 69.2401 },
  { name: 'Samarqand', offset: 9, lat: 39.6542, lon: 66.9597 },
  { name: 'Buxoro', offset: 21, lat: 39.7747, lon: 64.4286 },
  { name: 'Jizzax', offset: 6, lat: 40.1158, lon: 67.8422 },
  { name: 'Guliston', offset: 3, lat: 40.4897, lon: 68.7842 },
  { name: 'Qarshi', offset: 12, lat: 38.8606, lon: 65.7891 },
  { name: 'Termiz', offset: 9, lat: 37.2242, lon: 67.2783 },
  { name: 'Navoiy', offset: 19, lat: 40.0844, lon: 65.3792 },
  { name: 'Andijon', offset: -12, lat: 40.7821, lon: 72.3442 },
  { name: 'Namangan', offset: -9, lat: 40.9983, lon: 71.6726 },
  { name: "Farg'ona", offset: -10, lat: 40.3842, lon: 71.7843 },
  { name: 'Urganch', offset: 35, lat: 41.5500, lon: 60.6333 },
  { name: 'Nukus', offset: 38, lat: 42.4619, lon: 59.6166 }
];

const DAILY_GOALS = [
  { id: 'quran', label: "Qur'on o'qish" },
  { id: 'taroveh', label: 'Taroveh namozi' },
  { id: 'sadaqa', label: 'Sadaqa berish' },
  { id: 'zikr', label: 'Zikr va istigfor' },
  { id: 'family', label: 'Oilaga yordam' }
];

// ============================================================
// 3. PERSISTENT USER STORE
// ============================================================
let db = {
  users: {},
  settings: {
    adminId: process.env.ADMIN_ID || '',
    testFeb8: false,
    botEnabled: true,
    requiredChannel: ''
  }
};
try {
  if (fs.existsSync(DATA_FILE)) {
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    db.users = parsed.users || {};
    db.settings = { ...db.settings, ...(parsed.settings || {}) };
    if (process.env.ADMIN_ID) db.settings.adminId = String(process.env.ADMIN_ID);
  }
} catch {
  // fallback defaults
}

function saveDb() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.error('DB saqlashda xatolik:', err.message);
  }
}

function isAdmin(chatId) {
  return String(chatId) === ADMIN_ID;
}

const tashkentStamp = () => new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
const escapeHtml = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function saveFrom(user, from) {
  if (!from) return;
  user.firstName = from.first_name || '';
  user.lastName = from.last_name || '';
  user.name = escapeHtml([from.first_name, from.last_name].filter(Boolean).join(' '));
  user.username = from.username || '';
  user.languageCode = from.language_code || '';
  user.lang = user.lang || (/^(ru|en)/.exec(user.languageCode) || [])[1] || 'uz';
  user.registeredAt = user.registeredAt || tashkentStamp();
  user.lastSeen = tashkentStamp();
  saveDb();
}

async function askAge(user) {
  if (user.age) return;
  user.awaitAge = true;
  saveDb();
  await tg('sendMessage', { chat_id: user.chatId, text: 'Yoshingiz nechada? Faqat raqam yozing (masalan: 25).' });
}

function getUser(chatId) {
  const id = String(chatId);
  if (!db.users[id]) {
    db.users[id] = {
      chatId: id,
      name: '',
      username: '',
      phone: '',
      registered: false,
      lastActiveDate: '',
      city: 'Toshkent',
      alarm: { enabled: true, offset: 30 },
      prayers: { bomdod: true, peshin: false, asr: false, shom: true, xufton: false },
      fasting: {},
      goals: {},
      tasbih: { count: 0, target: 33, laps: 0, total: 0 },
      pendingMath: null,
      adminAction: null,
      lastNotified: {}
    };
    saveDb();
  }
  return db.users[id];
}

// ============================================================
// 4. UZBEKISTAN TIME (UTC+5) & SCHEDULE HELPERS
// ============================================================
function pad(n) {
  return String(n).padStart(2, '0');
}

function getTashkentNow(viewerId) {
  // Uzbekistan is permanently UTC+5
  const nowUtcMs = Date.now();
  const tashkentMs = nowUtcMs + 5 * 3600 * 1000;
  const d = new Date(tashkentMs);
  if (db.settings.testFeb8 && isAdmin(viewerId)) {
    return {
      year: 2027,
      month: 2,
      day: 8,
      hours: d.getUTCHours(),
      minutes: d.getUTCMinutes(),
      seconds: d.getUTCSeconds(),
      dateStr: '2027-02-08',
      hhmm: `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`,
      hhmmss: `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
    };
  }
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hours: d.getUTCHours(),
    minutes: d.getUTCMinutes(),
    seconds: d.getUTCSeconds(),
    dateStr: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`,
    hhmm: `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`,
    hhmmss: `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
  };
}

function getRamadanBannerLine(now, entry) {
  const startMs = Date.UTC(2027, 1, 8);
  const nowMs = Date.UTC(now.year, now.month - 1, now.day);
  const daysUntil = Math.ceil((startMs - nowMs) / 86400000);
  if (now.dateStr === '2027-02-08') {
    const tag = db.settings.testFeb8 ? ' [TEST REJIMI]' : '';
    return `✨ <b>Bugun 08.02 (Dushanba) — Ramazon 1-kuni! (28 kun qoldi)${tag}</b>`;
  }
  if (daysUntil > 0) {
    return `⏳ <b>Ramazon boshlanishiga ${daysUntil} kun qoldi • 08.02 (Dushanba)</b>`;
  }
  if (now.dateStr <= '2027-03-08' && entry.day) {
    return `🌙 <b>Bugun ${now.dateStr.slice(5)} (${entry.weekday}) — Ramazon ${entry.day}-kuni • ${29 - entry.day} kun qoldi</b>`;
  }
  return '🎉 <b>Ramazon 2027 yakunlandi — Hayit muborak!</b>';
}

function parseMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function formatMinutes(totalMinutes) {
  const norm = ((totalMinutes % 1440) + 1440) % 1440;
  return `${pad(Math.floor(norm / 60))}:${pad(norm % 60)}`;
}

function addMinutes(hhmm, delta) {
  return formatMinutes(parseMinutes(hhmm) + delta);
}

function getCityOffset(cityName) {
  const found = CITIES.find((c) => c.name === cityName);
  return found ? found.offset : 0;
}

function getAdjustedEntry(entry, cityName) {
  const offset = getCityOffset(cityName);
  return {
    ...entry,
    suhoor: addMinutes(entry.suhoor, offset),
    iftar: addMinutes(entry.iftar, offset)
  };
}

function getPrayerTimes(adjustedEntry, cityName) {
  const offset = getCityOffset(cityName);
  return [
    { key: 'bomdod', name: 'Bomdod', time: addMinutes(adjustedEntry.suhoor, 5) },
    { key: 'peshin', name: 'Peshin', time: addMinutes('12:35', offset) },
    { key: 'asr', name: 'Asr', time: addMinutes('16:05', offset) },
    { key: 'shom', name: 'Shom (Iftor)', time: adjustedEntry.iftar },
    { key: 'xufton', name: 'Xufton', time: addMinutes(adjustedEntry.iftar, 80) }
  ];
}

function getDisplayEntry(dateStr, cityName) {
  const exact = RAMADAN_SCHEDULE.find((e) => e.date === dateStr);
  if (exact) return { entry: getAdjustedEntry(exact, cityName), mode: 'current' };
  if (dateStr < RAMADAN_SCHEDULE[0].date) {
    return { entry: getAdjustedEntry(RAMADAN_SCHEDULE[0], cityName), mode: 'upcoming' };
  }
  return { entry: getAdjustedEntry(RAMADAN_SCHEDULE[RAMADAN_SCHEDULE.length - 1], cityName), mode: 'ended' };
}

function getNextTargetText(nowInfo, cityName) {
  const nowTotalSec =
    Date.UTC(nowInfo.year, nowInfo.month - 1, nowInfo.day, nowInfo.hours, nowInfo.minutes, nowInfo.seconds) / 1000;

  for (const raw of RAMADAN_SCHEDULE) {
    const adj = getAdjustedEntry(raw, cityName);
    const [y, mo, d] = adj.date.split('-').map(Number);

    const [sh, sm] = adj.suhoor.split(':').map(Number);
    const suhoorSec = Date.UTC(y, mo - 1, d, sh, sm, 0) / 1000;
    if (nowTotalSec < suhoorSec) {
      const diff = Math.floor(suhoorSec - nowTotalSec);
      return `Saharlikgacha: ${Math.floor(diff / 3600)} soat ${pad(Math.floor((diff % 3600) / 60))} daq`;
    }

    const [ih, im] = adj.iftar.split(':').map(Number);
    const iftarSec = Date.UTC(y, mo - 1, d, ih, im, 0) / 1000;
    if (nowTotalSec < iftarSec) {
      const diff = Math.floor(iftarSec - nowTotalSec);
      return `Iftorlikgacha: ${Math.floor(diff / 3600)} soat ${pad(Math.floor((diff % 3600) / 60))} daq`;
    }
  }
  return 'Ramazon 2027 yakunlandi — Hayit muborak!';
}

// ============================================================
// 5. TELEGRAM API HELPERS
// ============================================================
function localize(body) {
  const lang = db.users[String(body.chat_id)]?.lang;
  const adminView = /"callback_data":"admin:/.test(JSON.stringify(body.reply_markup || ''));
  if (!lang || lang === 'uz' || body.raw || adminView) return body;
  const out = { ...body };
  if (out.text) out.text = I18N.t(out.text, lang);
  if (out.reply_markup) {
    out.reply_markup = JSON.parse(JSON.stringify(out.reply_markup), (k, v) => (k === 'text' ? I18N.t(v, lang) : v));
  }
  return out;
}

async function tg(method, body = {}) {
  const res = await fetch(`${API_BASE}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(localize(body))
  });
  const data = await res.json();
  if (!data.ok) {
    throw new Error(`Telegram API error (${method}): ${data.description}`);
  }
  return data.result;
}

const MAIN_KEYBOARD = {
  keyboard: [
    [{ text: '📅 Bugungi vaqtlar' }, { text: '⏰ Saharlik budilnigi' }],
    [{ text: '🕌 5 mahal namoz' }, { text: '📆 Taqvim va kundalik' }],
    [{ text: '✅ Kunlik maqsadlar' }, { text: '📿 Tasbeh' }],
    [{ text: '🤲 Duolar' }, { text: '🍽️ Ovqatlar rejimi' }],
    [{ text: '📍 Shahar tanlash' }, { text: '📡 GPS bilan aniqlash', request_location: true }],
    [{ text: '🧭 Qibla' }, { text: '⚙️ Sozlamalar' }],
    [{ text: '📤 Ulashish' }, { text: '🌐 Til' }],
    [{ text: '📥 Yuklab olish' }]
  ],
  resize_keyboard: true
};

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getQiblaBearing(latDeg, lonDeg) {
  const kaabaLat = (21.4225 * Math.PI) / 180;
  const kaabaLon = (39.8262 * Math.PI) / 180;
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const dLon = kaabaLon - lon;
  const y = Math.sin(dLon) * Math.cos(kaabaLat);
  const x = Math.cos(lat) * Math.sin(kaabaLat) - Math.sin(lat) * Math.cos(kaabaLat) * Math.cos(dLon);
  return Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360);
}

// ============================================================
// 6. VIEW BUILDERS
// ============================================================
function buildTodayMessage(user) {
  const now = getTashkentNow(user.chatId);
  const { entry, mode } = getDisplayEntry(now.dateStr, user.city);
  const prayers = getPrayerTimes(entry, user.city);
  const alarmTime = addMinutes(entry.suhoor, -user.alarm.offset);
  const countdown = getNextTargetText(now, user.city);

  const dayTitle =
    mode === 'current'
      ? entry.day
        ? `Ramazon 2027 • ${entry.day}-kun`
        : 'Ramazon 2027 • Tayyorgarlik'
      : mode === 'upcoming'
      ? 'Ramazon 2027 (yaqinlashmoqda)'
      : 'Ramazon 2027 yakunlandi';

  const prayerLines = prayers
    .map((p) => `${user.prayers[p.key] ? '🔔' : '🔕'} ${p.name}: <b>${p.time}</b>`)
    .join('\n');

  const bannerLine = getRamadanBannerLine(now, entry);

  return [
    bannerLine,
    `🌙 <b>${dayTitle}</b>`,
    `📍 Shahar: <b>${user.city}</b> | 🗓 ${entry.date} (${entry.weekday})`,
    `🕒 Hozirgi vaqt: <b>${now.hhmm}</b>`,
    '',
    `🌅 Saharlik (og'iz yopish): <b>${entry.suhoor}</b>`,
    `🌇 Iftorlik (og'iz ochish): <b>${entry.iftar}</b>`,
    `⏳ ${countdown}`,
    '',
    `⏰ Saharlik budilnigi: ${user.alarm.enabled ? `<b>YOQILGAN (${alarmTime})</b>` : "<b>O'CHIRILGAN</b>"}`,
    '',
    `🕌 <b>5 mahal namoz vaqtlari:</b>`,
    prayerLines
  ].join('\n');
}

function buildCityKeyboard(currentCity) {
  const rows = [];
  for (let i = 0; i < CITIES.length; i += 2) {
    const row = CITIES.slice(i, i + 2).map((c) => {
      const sign = c.offset > 0 ? `+${c.offset}` : `${c.offset}`;
      const mark = c.name === currentCity ? '✅ ' : '';
      return { text: `${mark}${c.name} (${sign}m)`, callback_data: `city:${c.name}` };
    });
    rows.push(row);
  }
  return { inline_keyboard: rows };
}

function buildAlarmView(user) {
  const now = getTashkentNow(user.chatId);
  const { entry } = getDisplayEntry(now.dateStr, user.city);
  const alarmTime = addMinutes(entry.suhoor, -user.alarm.offset);
  const text = [
    `⏰ <b>Aqlli Saharlik Budilnigi</b>`,
    '',
    `Holati: ${user.alarm.enabled ? '🟢 <b>YOQILGAN</b>' : "🔴 <b>O'CHIRILGAN</b>"}`,
    `Oldindan uyg'otish: <b>${user.alarm.offset} daqiqa oldin</b>`,
    `Keyingi budilnik vaqti (${user.city}): <b>${alarmTime}</b>`,
    '',
    `<i>Budilnik bitta tugma bilan o'chiriladi.</i>`
  ].join('\n');

  const keyboard = {
    inline_keyboard: [
      [
        {
          text: user.alarm.enabled ? "🔴 Budilnikni o'chirish" : '🟢 Budilnikni yoqish',
          callback_data: 'alarm:toggle'
        }
      ],
      [
        { text: `${user.alarm.offset === 15 ? '✅ ' : ''}15 daq`, callback_data: 'alarm:offset:15' },
        { text: `${user.alarm.offset === 30 ? '✅ ' : ''}30 daq`, callback_data: 'alarm:offset:30' },
        { text: `${user.alarm.offset === 45 ? '✅ ' : ''}45 daq`, callback_data: 'alarm:offset:45' },
        { text: `${user.alarm.offset === 60 ? '✅ ' : ''}60 daq`, callback_data: 'alarm:offset:60' }
      ],
      ...Object.entries(MELODIES).map(([k, [name]]) => [{ text: `${(user.melody || 'tong') === k ? '✅ ' : ''}${name}`, callback_data: `melody:${k}` }]),
      [{ text: '🔔 Budilnikni sinash (Test)', callback_data: 'alarm:test' }]
    ]
  };
  return { text, keyboard };
}

function buildPrayersView(user) {
  const now = getTashkentNow(user.chatId);
  const { entry } = getDisplayEntry(now.dateStr, user.city);
  const prayers = getPrayerTimes(entry, user.city);

  const lines = prayers.map(
    (p) => `${user.prayers[p.key] ? '🔔' : '🔕'} <b>${p.name}</b> — ${p.time}`
  );
  const text = [
    `🕌 <b>5 mahal namoz eslatmalari (${user.city})</b>`,
    '',
    ...lines,
    '',
    'Yoqish yoki o‘chirish uchun tugmani bosing:'
  ].join('\n');

  const keyboard = {
    inline_keyboard: prayers.map((p) => [
      {
        text: `${user.prayers[p.key] ? '🔔' : '🔕'} ${p.name} (${p.time})`,
        callback_data: `prayer:${p.key}`
      }
    ])
  };
  return { text, keyboard };
}

function buildCalendarView(user, page = 0) {
  const pageSize = 10;
  const start = page * pageSize;
  const slice = RAMADAN_SCHEDULE.slice(start, start + pageSize);
  const todayStr = getTashkentNow(user.chatId).dateStr;
  let fastedTotal = 0;
  RAMADAN_SCHEDULE.forEach((r) => {
    if (r.day !== null && r.date <= todayStr && user.fasting[r.date]) fastedTotal += 1;
  });

  const rowsText = slice
    .map((raw) => {
      const adj = getAdjustedEntry(raw, user.city);
      const isFri = adj.weekday === 'Juma';
      const friMark = isFri ? '🌟 ' : '';
      const dayLbl = adj.day !== null ? `${adj.day}-kun` : 'Tayyor.';
      let status = '—';
      if (adj.day !== null) {
        if (adj.date > todayStr) {
          status = '⏳ Kutilmoqda';
        } else {
          status = user.fasting[adj.date] ? '✅ Tutdim' : '⬜ Qazo/Yo‘q';
        }
      }
      return `${friMark}<b>${dayLbl}</b> (${adj.date.slice(5)}, ${adj.weekday}) | 🌅 ${adj.suhoor} | 🌇 ${adj.iftar} | ${status}`;
    })
    .join('\n');

  const text = [
    `📆 <b>Ramazon 2027 taqvimi va kundalik (${user.city})</b>`,
    `🌟 <i>Juma kunlari yulduzcha bilan ajratilgan</i>`,
    `📊 Jami tutilgan ro'za: <b>${fastedTotal} / 29 kun</b>`,
    '',
    rowsText
  ].join('\n');

  const inlineRows = [];
  // Toggle buttons only for today or past Ramadan days
  const dayBtns = slice
    .filter((r) => r.day !== null && r.date <= todayStr)
    .map((r) => ({
      text: `${user.fasting[r.date] ? '✅' : '⬜'} ${r.day}-kun`,
      callback_data: `fast:${r.date}:${page}`
    }));

  for (let i = 0; i < dayBtns.length; i += 5) {
    inlineRows.push(dayBtns.slice(i, i + 5));
  }

  const navRow = [];
  if (page > 0) navRow.push({ text: '⬅️ Oldingi', callback_data: `cal:${page - 1}` });
  if (start + pageSize < RAMADAN_SCHEDULE.length) {
    navRow.push({ text: 'Keyingi ➡️', callback_data: `cal:${page + 1}` });
  }
  if (navRow.length) inlineRows.push(navRow);

  return { text, keyboard: { inline_keyboard: inlineRows } };
}

function buildGoalsView(user) {
  const today = getTashkentNow(user.chatId).dateStr;
  const todayGoals = user.goals[today] || {};
  let done = 0;
  DAILY_GOALS.forEach((g) => {
    if (todayGoals[g.id]) done += 1;
  });

  const bar = '🟩'.repeat(done) + '⬜'.repeat(DAILY_GOALS.length - done);
  const text = [
    `✅ <b>Kunlik Ramazon maqsadlari (${today})</b>`,
    `Bajarildi: <b>${done} / ${DAILY_GOALS.length}</b>`,
    bar
  ].join('\n');

  const keyboard = {
    inline_keyboard: DAILY_GOALS.map((g) => [
      {
        text: `${todayGoals[g.id] ? '✅' : '⬜'} ${g.label}`,
        callback_data: `goal:${g.id}`
      }
    ])
  };
  return { text, keyboard };
}

function buildTasbihView(user) {
  const t = user.tasbih;
  const targetStr = t.target === 0 ? '∞ cheksiz' : `${t.target}`;
  const text = [
    `📿 <b>Elektron Tasbeh</b>`,
    '',
    `Hisob: <b>${t.count}</b> / ${targetStr}`,
    `Aylana (sikl): <b>${t.laps}</b>`,
    `Jami zikr: <b>${t.total}</b>`
  ].join('\n');

  const keyboard = {
    inline_keyboard: [
      [{ text: '📿 +1 ZIKR BOSISH', callback_data: 'tasbih:tap' }],
      [
        { text: `${t.target === 33 ? '✅ ' : ''}33`, callback_data: 'tasbih:mode:33' },
        { text: `${t.target === 99 ? '✅ ' : ''}99`, callback_data: 'tasbih:mode:99' },
        { text: `${t.target === 0 ? '✅ ' : ''}∞ Cheksiz`, callback_data: 'tasbih:mode:0' }
      ],
      [{ text: '🔄 Qayta boshlash', callback_data: 'tasbih:reset' }]
    ]
  };
  return { text, keyboard };
}

const SUHOOR_MEALS = [
  { name: '2 ta tuxum, pishloq, qora non va choy', kcal: 460, cost: 18000 },
  { name: "Suli bo'tqasi (ovsyanka), asal va yong'oq", kcal: 510, cost: 22000 },
  { name: 'Tvorog, smetana, mayiz va 3 ta xurmo', kcal: 440, cost: 24000 },
  { name: 'Grechka, tovuq filesi va bodring salati', kcal: 540, cost: 28000 },
  { name: 'Sutli guruch bo‘tqasi, sariyog‘ va olma', kcal: 490, cost: 19000 },
  { name: 'Sabzavotli omlet, zaytun va non', kcal: 470, cost: 21000 },
  { name: 'Yengil mastava va bir kosa qatiq', kcal: 520, cost: 25000 }
];

const IFTAR_MEALS = [
  { name: 'Osh (palov) va achichuk salat', kcal: 820, cost: 42000 },
  { name: "Mol go'shtli sho'rva va ko'katlar", kcal: 640, cost: 38000 },
  { name: 'Manti va qatiq', kcal: 760, cost: 36000 },
  { name: 'Sabzavotli dimlama va barra salat', kcal: 690, cost: 39000 },
  { name: 'Tovuq shashlik, grechka va salat', kcal: 650, cost: 40000 },
  { name: "Uyg'ur lag'mon va qatiq", kcal: 730, cost: 37000 },
  { name: 'Chuchvara sho‘rva va smetana', kcal: 620, cost: 32000 },
  { name: 'Tandir somsa (2 ta) va pomidor sho‘rva', kcal: 710, cost: 30000 },
  { name: 'Dimlangan baliq, guruch va salat', kcal: 610, cost: 46000 }
];

function formatUzs(n) {
  return `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}

function ensureUserMealPlan(user, forceRegen = false) {
  if (!forceRegen && Array.isArray(user.mealPlan) && user.mealPlan.length === 30) return;
  user.mealPlan = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    sIdx: Math.floor(Math.random() * SUHOOR_MEALS.length),
    iIdx: Math.floor(Math.random() * IFTAR_MEALS.length)
  }));
  saveDb();
}

function buildMealsView(user, page = 0) {
  ensureUserMealPlan(user, false);
  const pageSize = 5;
  const start = page * pageSize;
  const slice = user.mealPlan.slice(start, start + pageSize);

  let totalCost30 = 0;
  let totalKcal30 = 0;
  user.mealPlan.forEach((m) => {
    const s = SUHOOR_MEALS[m.sIdx % SUHOOR_MEALS.length];
    const i = IFTAR_MEALS[m.iIdx % IFTAR_MEALS.length];
    totalCost30 += s.cost + i.cost;
    totalKcal30 += s.kcal + i.kcal;
  });

  const lines = slice
    .map((m) => {
      const s = SUHOOR_MEALS[m.sIdx % SUHOOR_MEALS.length];
      const i = IFTAR_MEALS[m.iIdx % IFTAR_MEALS.length];
      return [
        `<b>${m.day}-kun</b> (🔥 ${s.kcal + i.kcal} kcal | 💰 ${formatUzs(s.cost + i.cost)})`,
        `  🌅 Saharlik: ${s.name}`,
        `  🌇 Iftorlik: ${i.name}`
      ].join('\n');
    })
    .join('\n\n');

  const text = [
    `🍽️ <b>30 kunlik Ramazon ovqatlar rejimi (1 kishi)</b>`,
    `💰 30 kunlik jami xarajat: <b>${formatUzs(totalCost30)}</b>`,
    `🔥 Kunlik o'rtacha: <b>${Math.round(totalKcal30 / 30)} kcal</b> | 💧 Suv: <b>2.2 litr</b>`,
    '',
    lines
  ].join('\n');

  const navRow = [];
  if (page > 0) navRow.push({ text: '⬅️ Oldingi', callback_data: `meals:page:${page - 1}` });
  if (start + pageSize < 30) navRow.push({ text: 'Keyingi ➡️', callback_data: `meals:page:${page + 1}` });

  const inline_keyboard = [];
  if (navRow.length) inline_keyboard.push(navRow);
  inline_keyboard.push([{ text: '🎲 Yangi random reja tuzish', callback_data: 'meals:regen' }]);

  return { text, keyboard: { inline_keyboard } };
}

function buildDuasText() {
  return [
    `🤲 <b>Saharlik (Og'iz yopish) duosi:</b>`,
    `نَوَيْتُ أَنْ أَصُومَ صَوْمَ شَهْرِ رَمَضَانَ مِنَ الْفَجْرِ إِلَى الْمَغْرِبِ، خَالِصًا لِلَّهِ تَعَالَى، اللَّهُ أَكْبَرُ`,
    `<i>O'qilishi:</i> Navaytu an asuma sovma shahri ramazona minal fajri ilal mag'ribi, xolisan lillahi ta'ala. Allohu akbar.`,
    `<i>Ma'nosi:</i> Ramazon oyining ro'zasini subhdan to kun botguncha xolis Alloh taolo uchun tutishni niyat qildim.`,
    '',
    `🤲 <b>Iftorlik (Og'iz ochish) duosi:</b>`,
    `اَللَّهُمَّ لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ`,
    `<i>O'qilishi:</i> Allohumma laka sumtu va bika amantu va a'layka tavakkaltu va a'la rizqika aftartu, fag'firli ma qoddamtu va ma axxortu.`,
    `<i>Ma'nosi:</i> Ey Alloh! Sen uchun ro'za tutdim, Senga iymon keltirdim, Senga tavakkal qildim va Sen bergan rizq bilan iftor qildim.`
  ].join('\n');
}

async function sendSuhoorAlarm(user, isTest = false) {
  const header = isTest ? '🔔 <b>BUDILNIK TESTI!</b>' : '⏰ <b>SAHARLIK VAQTI BO‘LDI!</b>';
  await sendTestAudio(user.chatId).catch(() => {});
  await tg('sendMessage', {
    chat_id: user.chatId,
    text: `${header}\n📍 Shahar: <b>${user.city}</b>`,
    parse_mode: 'HTML',
    reply_markup: { inline_keyboard: [[{ text: "✅ Budilnikni o'chirish", callback_data: 'alarm:stop' }]] }
  });
}

// ============================================================
// 7. UPDATE HANDLERS
// ============================================================
const MELODIES = {
  tong: ['Mayin tonggi kuy', [262, 330, 392, 349, 392]],
  qongiroq: ["Sokin qo'ng'iroq", [523, 659, 784, 1047]],
  sharq: ['Sharqona ohang', [294, 311, 370, 392, 440, 466, 440, 370, 294]],
  klassik: ["Klassik uyg'otkich", [880, 880, 880, 880]]
};

function generateChimeWavBuffer(key) {
  const rate = 16000;
  const notes = (MELODIES[key] || MELODIES.tong)[1];
  const total = Math.floor(rate * (notes.length * 0.5 + 0.5));
  const b = Buffer.alloc(44 + total * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + total * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(total * 2, 40);
  for (let i = 0; i < total; i += 1) {
    const t = i / rate;
    const n = Math.min(notes.length - 1, Math.floor(t / 0.5));
    const local = t - n * 0.5;
    const env = Math.exp(-local * 3) * Math.min(1, local * 15);
    b.writeInt16LE(Math.round(Math.sin(2 * Math.PI * notes[n] * t) * env * 12000), 44 + i * 2);
  }
  return b;
}

async function sendTestAudio(chatId) {
  const wav = generateChimeWavBuffer(db.users[String(chatId)]?.melody);
  const form = new FormData();
  form.append('chat_id', String(chatId));
  form.append('title', 'Ramazon 2027 Eslatma Signali');
  form.append('performer', 'Ramazon 2027 Bot');
  form.append('caption', '🔊 Ovozli signal muvaffaqiyatli tekshirildi!');
  form.append('audio', new Blob([wav], { type: 'audio/wav' }), 'ramazon-signal.wav');

  const res = await fetch(`${API_BASE}/sendAudio`, { method: 'POST', body: form });
  const data = await res.json();
  if (!data.ok) throw new Error(data.description);
}

function buildUserSettingsView(user) {
  const soundOn = user.soundEnabled !== false;
  const webUrl = `${SITE}?tg_login=${encodeURIComponent(buildWebLoginToken(user))}`;
  const text = [
    `⚙️ <b>Bot va Ilova sozlamalari</b>`,
    '',
    `👤 Profil: <b>${user.name || 'Foydalanuvchi'}</b>`,
    `📍 Shahar: <b>${user.city}</b>`,
    `🔊 Ovozli eslatma: ${soundOn ? '🟢 <b>YOQILGAN</b>' : '🔴 <b>O‘CHIRILGAN</b>'}`,
    '',
    `Quyidagi tugmalar orqali ovozni tekshiring yoki ilovani yuklab oling:`
  ].join('\n');

  const keyboard = {
    inline_keyboard: [
      [
        { text: '🔊 Ovozni tekshirish', callback_data: 'uset:sound_test' },
        { text: soundOn ? '🔕 Ovozni o‘chirish' : '🔔 Ovozni yoqish', callback_data: 'uset:sound_toggle' }
      ],
      [{ text: '📱 Mini App (to‘liq profil)', web_app: { url: webUrl } }],
      [{ text: '🌐 Saytga kirish', url: webUrl }],
      [{ text: '📥 APK yuklab olish', url: `${SITE}download.html` }]
    ]
  };
  return { text, keyboard };
}

// ============================================================
// 6b. ADMIN PANEL (GAME STORE STYLE) & LOGIN HELPERS
// ============================================================
function buildWebLoginToken(user) {
  const payload = {
    id: user.chatId,
    name: [user.firstName, user.lastName].filter(Boolean).join(' ') || user.name || 'Telegram foydalanuvchisi',
    first_name: user.firstName || '',
    last_name: user.lastName || '',
    username: user.username || '',
    language_code: user.languageCode || '',
    lang: user.lang || 'uz',
    age: user.age || ''
  };
  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64');
}

function buildAdminMenuView() {
  const s = db.settings;
  const totalUsers = Object.keys(db.users).length;
  const text = [
    `🎮 <b>ADMIN BOSHQARUV PANELI (Store Style)</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `👥 Jami foydalanuvchilar: <b>${totalUsers}</b>`,
    `🤖 Bot holati: ${s.botEnabled ? '🟢 <b>FAOL</b>' : '🔴 <b>TO‘XTATILGAN</b>'}`,
    `🗓️ 08.02 Test rejimi: ${s.testFeb8 ? '🟡 <b>YOQILGAN</b>' : '⚪ Real vaqt'}`,
    `📢 Majburiy kanal: ${s.requiredChannel ? `<b>${s.requiredChannel}</b>` : "Yo'q"}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `Kerakli bo‘limni tanlang:`
  ].join('\n');

  const keyboard = {
    inline_keyboard: [
      [
        { text: '📊 Statistika', callback_data: 'admin:stats' },
        { text: '👥 Foydalanuvchilar', callback_data: 'admin:users:0' }
      ],
      [
        { text: '📢 Xabar tarqatish (Broadcast)', callback_data: 'admin:broadcast' }
      ],
      [
        { text: '🗓️ Sana & Test rejimi', callback_data: 'admin:testmode' },
        { text: '⚙️ Sozlamalar', callback_data: 'admin:settings' }
      ]
    ]
  };
  return { text, keyboard };
}

function buildAdminStatsView() {
  const all = Object.values(db.users);
  const today = getTashkentNow().dateStr;
  const activeToday = all.filter((u) => u.lastActiveDate === today).length;
  const registered = all.filter((u) => u.registered).length;
  const activeAlarms = all.filter((u) => u.alarm && u.alarm.enabled).length;

  const text = [
    `📊 <b>BOT STATISTIKASI</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `👥 Jami foydalanuvchilar: <b>${all.length}</b>`,
    `✅ Ro‘yxatdan o‘tganlar: <b>${registered}</b>`,
    `⚡ Bugun faol bo‘lganlar: <b>${activeToday}</b>`,
    `⏰ Faol saharlik budilniklari: <b>${activeAlarms}</b>`
  ].join('\n');

  return {
    text,
    keyboard: { inline_keyboard: [[{ text: '🔙 Bosh menyu', callback_data: 'admin:menu' }]] }
  };
}

function buildAdminUsersView(page = 0, query = '') {
  const all = Object.values(db.users).filter((u) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      (u.name || '').toLowerCase().includes(q) ||
      (u.username || '').toLowerCase().includes(q) ||
      (u.phone || '').toLowerCase().includes(q) ||
      String(u.chatId).includes(q)
    );
  });

  const pageSize = 6;
  const start = page * pageSize;
  const slice = all.slice(start, start + pageSize);
  const v = (x) => (x ? escapeHtml(x) : '—');

  const lines = slice.length
    ? slice.map((u, i) => [
      `${start + i + 1}. <b>${u.name || 'Nomsiz'}</b> ${u.registered ? '✅' : '⏳'}`,
      `Ism: ${v(u.firstName)} | Familiya: ${v(u.lastName)}`,
      `Username: ${u.username ? `@${u.username}` : '—'} | ID: <code>${u.chatId}</code>`,
      `Yosh: ${v(u.age)} | Shahar: ${v(u.city)} | Til: ${v(u.lang)} (${v(u.languageCode)})`,
      `Telefon: ${v(u.phone)}`,
      `Qo‘shilgan: ${v(u.registeredAt)} | Oxirgi: ${v(u.lastSeen)}`
    ].join('\n')).join('\n\n')
    : 'Foydalanuvchi topilmadi.';

  const text = [
    `👥 <b>FOYDALANUVCHILAR RO‘YXATI (${all.length} ta)</b>`,
    query ? `🔍 Qidiruv: <b>${query}</b>` : '',
    '━━━━━━━━━━━━━━━━━━━━',
    lines
  ]
    .filter(Boolean)
    .join('\n');

  const nav = [];
  if (page > 0) nav.push({ text: '⬅️ Oldingi', callback_data: `admin:users:${page - 1}` });
  if (start + pageSize < all.length) nav.push({ text: 'Keyingi ➡️', callback_data: `admin:users:${page + 1}` });

  const inline_keyboard = [];
  if (nav.length) inline_keyboard.push(nav);
  inline_keyboard.push([
    { text: '🔍 Qidirish', callback_data: 'admin:search' },
    { text: '🔙 Bosh menyu', callback_data: 'admin:menu' }
  ]);
  return { text, keyboard: { inline_keyboard } };
}

function buildAdminTestView() {
  const s = db.settings;
  const text = [
    `🗓️ <b>SANA & TEST REJIMI</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `08.02 (Dushanba — Ramazon 1-kun) rejimi: ${s.testFeb8 ? '🟢 <b>YOQILGAN</b>' : '🔴 <b>O‘CHIRILGAN</b>'}`,
    '',
    `Yoqilganda botdagi barcha vaqtlar va banner darhol <b>08.02.2027 (Dushanba)</b> holatiga o‘tadi.`
  ].join('\n');

  return {
    text,
    keyboard: {
      inline_keyboard: [
        [
          {
            text: s.testFeb8 ? '🔴 08.02 Test rejimini o‘chirish' : '🟢 08.02 (Dushanba) rejimini yoqish',
            callback_data: 'admin:toggle_feb8'
          }
        ],
        [{ text: '🔔 Barchaga test xabarnoma yuborish', callback_data: 'admin:test_notif' }],
        [{ text: '🔙 Bosh menyu', callback_data: 'admin:menu' }]
      ]
    }
  };
}

function buildAdminSettingsView() {
  const s = db.settings;
  const text = [
    `⚙️ <b>BOT SOZLAMALARI</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🤖 Bot holati: ${s.botEnabled ? '🟢 <b>FAOL</b>' : '🔴 <b>O‘CHIRILGAN</b>'}`,
    `📢 Majburiy kanal: ${s.requiredChannel ? `<b>${s.requiredChannel}</b>` : "O'rnatilmagan"}`
  ].join('\n');

  return {
    text,
    keyboard: {
      inline_keyboard: [
        [
          {
            text: s.botEnabled ? '🔴 Botni vaqtincha to‘xtatish' : '🟢 Botni yoqish',
            callback_data: 'admin:toggle_bot'
          }
        ],
        [{ text: '📢 Majburiy kanalni sozlash', callback_data: 'admin:set_channel' }],
        [{ text: '🔙 Bosh menyu', callback_data: 'admin:menu' }]
      ]
    }
  };
}

async function checkChannelMembership(userId) {
  const ch = db.settings.requiredChannel;
  if (!ch || isAdmin(userId)) return true;
  try {
    const member = await tg('getChatMember', { chat_id: ch, user_id: userId });
    return ['member', 'administrator', 'creator'].includes(member.status);
  } catch {
    return true; // Do not lock out if bot isn't admin in channel
  }
}

async function handleMessage(msg) {
  const chatId = msg.chat.id;
  const user = getUser(chatId);
  const nowInfo = getTashkentNow();
  user.lastActiveDate = nowInfo.dateStr;
  saveFrom(user, msg.from);
  saveDb();

  if (msg.contact) {
    user.phone = msg.contact.phone_number || '';
    user.registered = true;
    saveDb();
    await tg('sendMessage', {
      chat_id: chatId,
      text: `✅ Ro'yxatdan o'tish yakunlandi, <b>${user.name || 'foydalanuvchi'}</b>!\n\n${buildTodayMessage(user)}`,
      parse_mode: 'HTML',
      reply_markup: MAIN_KEYBOARD
    });
    await askAge(user);
    return;
  }

  if (msg.location) {
    const { latitude, longitude } = msg.location;
    let nearest = CITIES[0];
    let bestDist = Infinity;
    for (const c of CITIES) {
      const d = haversineKm(latitude, longitude, c.lat, c.lon);
      if (d < bestDist) {
        bestDist = d;
        nearest = c;
      }
    }
    user.city = nearest.name;
    user.gps = { lat: latitude, lon: longitude };
    saveDb();

    const qiblaDeg = getQiblaBearing(latitude, longitude);
    await tg('sendMessage', {
      chat_id: chatId,
      text: `📡 <b>GPS orqali joylashuv aniqlandi!</b>\n📍 Eng yaqin shahar: <b>${nearest.name}</b>\n🧭 Qibla yo'nalishi: <b>${qiblaDeg}°</b>\n\n${buildTodayMessage(user)}`,
      parse_mode: 'HTML',
      reply_markup: MAIN_KEYBOARD
    });
    return;
  }

  let text = (msg.text || '').trim();
  // Tarjima qilingan menyu tugmasini asl matnga qaytarish
  const original = MAIN_KEYBOARD.keyboard.flat().find((b) => I18N.t(b.text, user.lang) === text);
  if (original) text = original.text;

  if (user.awaitAge && /^\d{1,3}$/.test(text) && +text >= 5 && +text <= 110) {
    user.age = +text;
    user.awaitAge = false;
    saveDb();
    await tg('sendMessage', { chat_id: chatId, text: '✅ Yosh saqlandi.', reply_markup: MAIN_KEYBOARD });
    return;
  }

  if (text === '🌐 Til' || text === '/lang') {
    await tg('sendMessage', {
      chat_id: chatId, raw: true, text: '🌐 Tilni tanlang / Выберите язык / Choose language',
      reply_markup: { inline_keyboard: Object.entries(I18N.LANGS).map(([k, v]) => [{ text: v, callback_data: `lang:${k}` }]) }
    });
    return;
  }

  if (text === '📥 Yuklab olish') {
    await tg('sendMessage', {
      chat_id: chatId, text: '📥 Android ilova',
      reply_markup: { inline_keyboard: [[{ text: '📥 APK yuklab olish', url: `${SITE}download.html` }]] }
    });
    return;
  }

  // Admin interactive input states (Broadcast / Search / Channel)
  if (isAdmin(chatId) && user.adminAction) {
    const action = user.adminAction;
    if (text === '/cancel' || text === 'Bekor qilish') {
      user.adminAction = null;
      saveDb();
      const v = buildAdminMenuView();
      await tg('sendMessage', { chat_id: chatId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
      return;
    }

    if (action === 'broadcast') {
      user.adminAction = null;
      saveDb();
      const ids = Object.keys(db.users);
      let sent = 0;
      for (const uid of ids) {
        try {
          if (msg.photo && msg.photo.length) {
            const fileId = msg.photo[msg.photo.length - 1].file_id;
            await tg('sendPhoto', { chat_id: uid, photo: fileId, caption: msg.caption || '' });
          } else {
            await tg('sendMessage', { chat_id: uid, text });
          }
          sent += 1;
        } catch {
          // ignore blocked users
        }
      }
      await tg('sendMessage', {
        chat_id: chatId,
        text: `✅ Xabar <b>${sent} / ${ids.length}</b> ta foydalanuvchiga yuborildi.`,
        parse_mode: 'HTML'
      });
      return;
    }

    if (action === 'search') {
      user.adminAction = null;
      saveDb();
      const v = buildAdminUsersView(0, text);
      await tg('sendMessage', { chat_id: chatId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
      return;
    }

    if (action === 'channel') {
      user.adminAction = null;
      db.settings.requiredChannel = text === '-' ? '' : text.startsWith('@') ? text : `@${text}`;
      saveDb();
      const v = buildAdminSettingsView();
      await tg('sendMessage', { chat_id: chatId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
      return;
    }
  }

  // Maintenance mode check for non-admins
  if (!db.settings.botEnabled && !isAdmin(chatId)) {
    await tg('sendMessage', {
      chat_id: chatId,
      text: '🛠️ Botda texnik ishlar olib borilmoqda. Tez orada qayta ishga tushadi!'
    });
    return;
  }

  // Required channel check
  if (!(await checkChannelMembership(chatId))) {
    const ch = db.settings.requiredChannel;
    await tg('sendMessage', {
      chat_id: chatId,
      text: `📢 Botdan foydalanish uchun avval kanalimizga obuna bo'ling: ${ch}`,
      reply_markup: {
        inline_keyboard: [
          [{ text: '📢 Kanalga o‘tish', url: `https://t.me/${ch.replace('@', '')}` }],
          [{ text: '✅ Tekshirish', callback_data: 'check_sub' }]
        ]
      }
    });
    return;
  }

  if (text === '/admin') {
    if (!isAdmin(chatId)) {
      await tg('sendMessage', { chat_id: chatId, text: '⛔ Bu bo‘lim faqat admin uchun.' });
      return;
    }
    const v = buildAdminMenuView();
    await tg('sendMessage', { chat_id: chatId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
    return;
  }

  if (text.startsWith('/start login_')) {
    user.registered = true;
    saveDb();
    const webUrl = `${SITE}?tg_login=${encodeURIComponent(buildWebLoginToken(user))}`;
    await tg('sendMessage', {
      chat_id: chatId,
      text: `🔐 <b>Saytga kirish tasdiqlandi!</b>\n\n👤 Profil: <b>${user.name || 'Foydalanuvchi'}</b>\n\nSaytga avtomatik kirish uchun pastdagi tugmani bosing:`,
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [{ text: '📱 Mini App orqali kirish', web_app: { url: webUrl } }],
          [{ text: '🌐 Saytga kirish (Avto-Login)', url: webUrl }]
        ]
      }
    });
    await askAge(user);
    return;
  }

  if (text === '/start' || text === '/menu') {
    if (!user.registered) {
      await tg('sendMessage', {
        chat_id: chatId,
        text: `Assalomu alaykum! 🌙\n<b>Ramazon 2027 (1448 AH)</b> botiga xush kelibsiz!\n\nShaxsiy kabinet va bildirishnomalardan foydalanish uchun ro'yxatdan o'ting:`,
        parse_mode: 'HTML',
        reply_markup: {
          keyboard: [[{ text: '📱 Telefon raqam bilan kirish', request_contact: true }]],
          resize_keyboard: true,
          one_time_keyboard: true
        }
      });
      await tg('sendMessage', {
        chat_id: chatId,
        text: 'Yoki telefon raqamsiz tezkor kirish:',
        reply_markup: {
          inline_keyboard: [[{ text: '✅ Ism bilan davom etish', callback_data: 'reg:quick' }]]
        }
      });
      return;
    }

    await tg('sendMessage', {
      chat_id: chatId,
      text: `Xush kelibsiz, <b>${user.name || 'foydalanuvchi'}</b>! 🌙\nKerakli bo'limni tanlang:`,
      parse_mode: 'HTML',
      reply_markup: MAIN_KEYBOARD
    });
    await tg('sendMessage', {
      chat_id: chatId,
      text: buildTodayMessage(user),
      parse_mode: 'HTML'
    });
    return;
  }

  if (text === '📅 Bugungi vaqtlar' || text === '/today') {
    await tg('sendMessage', {
      chat_id: chatId,
      text: buildTodayMessage(user),
      parse_mode: 'HTML'
    });
  } else if (text === '📍 Shahar tanlash' || text === '/city') {
    await tg('sendMessage', {
      chat_id: chatId,
      text: `📍 Shahringizni tanlang (hozir: <b>${user.city}</b>):`,
      parse_mode: 'HTML',
      reply_markup: buildCityKeyboard(user.city)
    });
  } else if (text === '⏰ Saharlik budilnigi' || text === '/alarm') {
    const view = buildAlarmView(user);
    await tg('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
  } else if (text === '🕌 5 mahal namoz' || text === '/prayers') {
    const view = buildPrayersView(user);
    await tg('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
  } else if (text === '📆 Taqvim va kundalik' || text === '/calendar') {
    const view = buildCalendarView(user, 0);
    await tg('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
  } else if (text === '✅ Kunlik maqsadlar' || text === '/goals') {
    const view = buildGoalsView(user);
    await tg('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
  } else if (text === '📿 Tasbeh' || text === '/tasbih') {
    const view = buildTasbihView(user);
    await tg('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
  } else if (text === '🍽️ Ovqatlar rejimi' || text === '/meals') {
    const view = buildMealsView(user, 0);
    await tg('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
  } else if (text === '🤲 Duolar' || text === '/duas') {
    await tg('sendMessage', {
      chat_id: chatId,
      text: buildDuasText(),
      parse_mode: 'HTML'
    });
  } else if (text === '⚙️ Sozlamalar' || text === '/settings') {
    const view = buildUserSettingsView(user);
    await tg('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
  } else if (text === '🧭 Qibla' || text === '/qibla') {
    await tg('sendMessage', {
      chat_id: chatId,
      text: "🧭 <b>Qibla yo'nalishi</b>\n\nO'zbekistondan Makka tomon yo'nalish: <b>~240° Janubi-G'arb (SW)</b>.\nQuyosh botish tomonidan biroz chaproqqa (janubga) yuzlaning.",
      parse_mode: 'HTML'
    });
  } else if (text === '📤 Ulashish') {
    const now = getTashkentNow();
    const { entry } = getDisplayEntry(now.dateStr, user.city);
    const dayText = entry.day ? `Ramazon ${entry.day}-kun` : 'Ramazon 2027 tayyorgarlik';
    const shareText = [
      `🌙 ${dayText} (${entry.date}, ${entry.weekday})`,
      `📍 Shahar: ${user.city}`,
      `🌅 Saharlik (og'iz yopish): ${entry.suhoor}`,
      `🌇 Iftorlik (og'iz ochish): ${entry.iftar}`,
      `🤲 Ro'za va ibodatlaringiz qabul bo'lsin!`
    ].join('\n');
    await tg('sendMessage', { chat_id: chatId, text: shareText });
  } else {
    await tg('sendMessage', {
      chat_id: chatId,
      text: "Quyidagi tugmalardan birini tanlang yoki /start bosing:",
      reply_markup: MAIN_KEYBOARD
    });
  }
}

async function handleCallback(cb) {
  const chatId = cb.message.chat.id;
  const messageId = cb.message.message_id;
  const data = cb.data || '';
  const user = getUser(chatId);
  saveFrom(user, cb.from);

  if (data.startsWith('lang:')) {
    user.lang = data.slice(5);
    saveDb();
    await tg('answerCallbackQuery', { callback_query_id: cb.id });
    await tg('sendMessage', { chat_id: chatId, text: '✅ Til', reply_markup: MAIN_KEYBOARD });
    return;
  }

  if (data.startsWith('melody:')) {
    user.melody = data.slice(7);
    saveDb();
    await tg('answerCallbackQuery', { callback_query_id: cb.id });
    const view = buildAlarmView(user);
    await tg('editMessageText', { chat_id: chatId, message_id: messageId, text: view.text, parse_mode: 'HTML', reply_markup: view.keyboard });
    await sendTestAudio(chatId);
    return;
  }

  if (data === 'alarm:stop') {
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: "Budilnik o'chirildi" });
    await tg('editMessageReplyMarkup', { chat_id: chatId, message_id: messageId });
    return;
  }

  if (data === 'uset:sound_test') {
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Ovozli signal yuborilmoqda...' });
    await sendTestAudio(chatId).catch(async () => {
      await tg('sendMessage', { chat_id: chatId, text: '🔊 Ovozli signal tekshirildi!' });
    });
    return;
  }

  if (data === 'uset:sound_toggle') {
    user.soundEnabled = user.soundEnabled === false;
    saveDb();
    const view = buildUserSettingsView(user);
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: user.soundEnabled ? 'Ovoz yoqildi' : "Ovoz o'chirildi" });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data === 'reg:quick') {
    user.registered = true;
    saveDb();
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Muvaffaqiyatli kirdingiz!' });
    await tg('sendMessage', {
      chat_id: chatId,
      text: `✅ Shaxsiy kabinet ochildi, <b>${user.name || 'foydalanuvchi'}</b>!`,
      parse_mode: 'HTML',
      reply_markup: MAIN_KEYBOARD
    });
    await askAge(user);
    await tg('sendMessage', {
      chat_id: chatId,
      text: buildTodayMessage(user),
      parse_mode: 'HTML'
    });
    return;
  }

  if (data === 'check_sub') {
    if (await checkChannelMembership(chatId)) {
      await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Obuna tasdiqlandi!' });
      await tg('sendMessage', { chat_id: chatId, text: buildTodayMessage(user), parse_mode: 'HTML', reply_markup: MAIN_KEYBOARD });
    } else {
      await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Hali obuna bo‘lmadingiz!', show_alert: true });
    }
    return;
  }

  if (data.startsWith('admin:')) {
    if (!isAdmin(chatId)) {
      await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Faqat admin uchun!', show_alert: true });
      return;
    }
    const parts = data.split(':');
    const action = parts[1];

    if (action === 'menu') {
      const v = buildAdminMenuView();
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
      await tg('editMessageText', { chat_id: chatId, message_id: messageId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
    } else if (action === 'stats') {
      const v = buildAdminStatsView();
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
      await tg('editMessageText', { chat_id: chatId, message_id: messageId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
    } else if (action === 'users') {
      const v = buildAdminUsersView(Number(parts[2]) || 0);
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
      await tg('editMessageText', { chat_id: chatId, message_id: messageId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
    } else if (action === 'search') {
      user.adminAction = 'search';
      saveDb();
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
      await tg('sendMessage', { chat_id: chatId, text: '🔍 Qidirish uchun ism, @username yoki ID yuboring (bekor qilish: /cancel):' });
    } else if (action === 'broadcast') {
      user.adminAction = 'broadcast';
      saveDb();
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
      await tg('sendMessage', { chat_id: chatId, text: '📢 Barcha foydalanuvchilarga yuboriladigan matn yoki rasmni yuboring (bekor qilish: /cancel):' });
    } else if (action === 'testmode') {
      const v = buildAdminTestView();
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
      await tg('editMessageText', { chat_id: chatId, message_id: messageId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
    } else if (action === 'toggle_feb8') {
      db.settings.testFeb8 = !db.settings.testFeb8;
      saveDb();
      const v = buildAdminTestView();
      await tg('answerCallbackQuery', { callback_query_id: cb.id, text: db.settings.testFeb8 ? '08.02 Test yoqildi!' : 'Real vaqtga qaytdi' });
      await tg('editMessageText', { chat_id: chatId, message_id: messageId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
    } else if (action === 'test_notif') {
      await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Test xabarnoma yuborilmoqda...' });
      for (const uid of Object.keys(db.users)) {
        await tg('sendMessage', {
          chat_id: uid,
          text: `🔔 <b>Test xabarnoma!</b>\n${getRamadanBannerLine(getTashkentNow(user.chatId), getDisplayEntry(getTashkentNow(user.chatId).dateStr, db.users[uid].city).entry)}`,
          parse_mode: 'HTML'
        }).catch(() => {});
      }
    } else if (action === 'settings') {
      const v = buildAdminSettingsView();
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
      await tg('editMessageText', { chat_id: chatId, message_id: messageId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
    } else if (action === 'toggle_bot') {
      db.settings.botEnabled = !db.settings.botEnabled;
      saveDb();
      const v = buildAdminSettingsView();
      await tg('answerCallbackQuery', { callback_query_id: cb.id, text: db.settings.botEnabled ? 'Bot yoqildi' : 'Bot to‘xtatildi' });
      await tg('editMessageText', { chat_id: chatId, message_id: messageId, text: v.text, parse_mode: 'HTML', reply_markup: v.keyboard });
    } else if (action === 'set_channel') {
      user.adminAction = 'channel';
      saveDb();
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
      await tg('sendMessage', { chat_id: chatId, text: "📢 Kanal @username ni yuboring (o'chirish uchun `-` yuboring, bekor qilish: /cancel):" });
    }
    return;
  }

  if (data.startsWith('city:')) {
    user.city = data.slice(5);
    saveDb();
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: `${user.city} tanlandi` });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: `📍 Shahringizni tanlang (hozir: <b>${user.city}</b>):`,
      parse_mode: 'HTML',
      reply_markup: buildCityKeyboard(user.city)
    });
    return;
  }

  if (data === 'alarm:toggle') {
    user.alarm.enabled = !user.alarm.enabled;
    saveDb();
    const view = buildAlarmView(user);
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: user.alarm.enabled ? 'Yoqildi' : "O'chirildi" });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data.startsWith('alarm:offset:')) {
    user.alarm.offset = Number(data.split(':')[2]) || 30;
    saveDb();
    const view = buildAlarmView(user);
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: `${user.alarm.offset} daq oldin` });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data === 'alarm:test') {
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Test budilnik yuborildi!' });
    await sendSuhoorAlarm(user, true);
    return;
  }

  if (data.startsWith('prayer:')) {
    const key = data.split(':')[1];
    user.prayers[key] = !user.prayers[key];
    saveDb();
    const view = buildPrayersView(user);
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: user.prayers[key] ? 'Yoqildi' : "O'chirildi" });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data.startsWith('cal:')) {
    const page = Number(data.split(':')[1]) || 0;
    const view = buildCalendarView(user, page);
    await tg('answerCallbackQuery', { callback_query_id: cb.id });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data.startsWith('fast:')) {
    const [, dateStr, pageStr] = data.split(':');
    const todayStr = getTashkentNow(user.chatId).dateStr;
    if (dateStr > todayStr) {
      await tg('answerCallbackQuery', {
        callback_query_id: cb.id,
        text: "Hali bu kun kelmadi! Oldindan belgilash mumkin emas.",
        show_alert: true
      });
      return;
    }
    user.fasting[dateStr] = !user.fasting[dateStr];
    saveDb();
    const view = buildCalendarView(user, Number(pageStr) || 0);
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: user.fasting[dateStr] ? 'Tutdim ✅' : "Qazo / Yo'q" });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data.startsWith('goal:')) {
    const gId = data.split(':')[1];
    const today = getTashkentNow(user.chatId).dateStr;
    if (!user.goals[today]) user.goals[today] = {};
    user.goals[today][gId] = !user.goals[today][gId];
    saveDb();
    const view = buildGoalsView(user);
    await tg('answerCallbackQuery', { callback_query_id: cb.id });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data === 'tasbih:tap') {
    user.tasbih.count += 1;
    user.tasbih.total += 1;
    let alertText = '';
    if (user.tasbih.target > 0 && user.tasbih.count >= user.tasbih.target) {
      user.tasbih.count = 0;
      user.tasbih.laps += 1;
      alertText = `${user.tasbih.target} talik aylana yakunlandi!`;
    }
    saveDb();
    const view = buildTasbihView(user);
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: alertText });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data.startsWith('tasbih:mode:')) {
    user.tasbih.target = Number(data.split(':')[2]);
    user.tasbih.count = 0;
    saveDb();
    const view = buildTasbihView(user);
    await tg('answerCallbackQuery', { callback_query_id: cb.id });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data.startsWith('meals:')) {
    const parts = data.split(':');
    let page = 0;
    if (parts[1] === 'regen') {
      ensureUserMealPlan(user, true);
      await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Yangi 30 kunlik reja tuzildi!' });
    } else {
      page = Number(parts[2]) || 0;
      await tg('answerCallbackQuery', { callback_query_id: cb.id });
    }
    const view = buildMealsView(user, page);
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
    return;
  }

  if (data === 'tasbih:reset') {
    user.tasbih.count = 0;
    user.tasbih.laps = 0;
    saveDb();
    const view = buildTasbihView(user);
    await tg('answerCallbackQuery', { callback_query_id: cb.id, text: 'Nolga tushirildi' });
    await tg('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: view.text,
      parse_mode: 'HTML',
      reply_markup: view.keyboard
    });
  }
}

// ============================================================
// 8. BACKGROUND SCHEDULER (ALARMS & PRAYER NOTIFICATIONS)
// ============================================================
async function runSchedulerTick() {
  const now = getTashkentNow();
  const userIds = Object.keys(db.users);

  for (const id of userIds) {
    const user = db.users[id];
    const exactEntry = RAMADAN_SCHEDULE.find((e) => e.date === now.dateStr);
    if (!exactEntry) continue; // Only notify during Ramadan schedule dates

    const adj = getAdjustedEntry(exactEntry, user.city);

    // 1. Smart Suhoor Alarm
    if (user.alarm.enabled) {
      const alarmTime = addMinutes(adj.suhoor, -user.alarm.offset);
      const alarmKey = `alarm_${now.dateStr}_${alarmTime}`;
      if (now.hhmm === alarmTime && !user.lastNotified[alarmKey]) {
        user.lastNotified[alarmKey] = true;
        saveDb();
        await sendSuhoorAlarm(user, false).catch(() => {});
      }
    }

    // 2. Exact Suhoor Closing Warning
    const suhoorKey = `suhoor_${now.dateStr}_${adj.suhoor}`;
    if (now.hhmm === adj.suhoor && !user.lastNotified[suhoorKey]) {
      user.lastNotified[suhoorKey] = true;
      saveDb();
      await tg('sendMessage', {
        chat_id: user.chatId,
        text: `🌅 <b>Saharlik (og'iz yopish) vaqti tugadi!</b> (${adj.suhoor}, ${user.city})\nAlloh tutgan ro'zangizni qabul qilsin!`,
        parse_mode: 'HTML'
      }).catch(() => {});
    }

    // 3. 5 Daily Prayers
    const prayers = getPrayerTimes(adj, user.city);
    for (const p of prayers) {
      if (user.prayers[p.key] && now.hhmm === p.time) {
        const pKey = `prayer_${p.key}_${now.dateStr}_${p.time}`;
        if (!user.lastNotified[pKey]) {
          user.lastNotified[pKey] = true;
          saveDb();
          await tg('sendMessage', {
            chat_id: user.chatId,
            text: `🕌 <b>${p.name} namozi vaqti kirdi!</b>\n📍 ${user.city} • 🕒 ${p.time}`,
            parse_mode: 'HTML'
          }).catch(() => {});
        }
      }
    }
  }
}

// ============================================================
// 9. BOT PROFILE METADATA & POLLING LOOP
// ============================================================
async function syncBotMetadata() {
  const shortDescription =
    'Ramazon 2027 (1448 hijriy) — saharlik budilnigi, jonli taymer, namoz vaqtlari, Qibla va duolar bitta botda.';
  const description = [
    '🌙 Ramazon 2027 — aqlli hamrohingiz',
    '',
    '• 13 ta viloyat uchun aniq saharlik va iftorlik vaqtlari',
    '• Aqlli budilnik (bitta tugma bilan o‘chiriladi) va tungi rejim',
    '• 5 mahal namoz vaqtlari (har birini alohida yoqish/o‘chirish)',
    '• Qibla kompasi, elektron tasbeh va og‘iz yopish/ochish duolari',
    '• Ramazon kundaligi va kunlik maqsadlar ro‘yxati',
    '',
    'Boshlash uchun START tugmasini bosing.'
  ].join('\n');

  const commands = [
    { command: 'start', description: 'Asosiy menyu' },
    { command: 'today', description: 'Bugungi saharlik, iftorlik va namoz vaqtlari' },
    { command: 'alarm', description: 'Aqlli saharlik budilnigi' },
    { command: 'prayers', description: '5 mahal namoz eslatmalari' },
    { command: 'calendar', description: 'Ramazon 2027 taqvimi va kundalik' },
    { command: 'goals', description: 'Kunlik Ramazon maqsadlari' },
    { command: 'tasbih', description: 'Elektron tasbeh' },
    { command: 'duas', description: "Og'iz yopish va ochish duolari" },
    { command: 'qibla', description: "Qibla yo'nalishi" },
    { command: 'city', description: 'Shahar tanlash' },
    { command: 'lang', description: 'Til / Язык / Language' }
  ];

  await tg('setMyShortDescription', { short_description: shortDescription }).catch(() => {});
  await tg('setMyDescription', { description }).catch(() => {});
  await tg('setMyCommands', { commands }).catch(() => {});
}

async function startBot() {
  const me = await tg('getMe');
  console.log(`Bot ishga tushdi: @${me.username} (${me.first_name})`);
  await syncBotMetadata();

  setInterval(() => {
    runSchedulerTick().catch((err) => console.error('Scheduler xatolik:', err.message));
  }, 20000);

  let offset = 0;
  while (true) {
    try {
      const updates = await tg('getUpdates', {
        offset,
        timeout: 25,
        allowed_updates: ['message', 'callback_query']
      });
      for (const u of updates) {
        offset = u.update_id + 1;
        if (u.message) {
          await handleMessage(u.message).catch((e) => console.error('Message err:', e.message));
        } else if (u.callback_query) {
          await handleCallback(u.callback_query).catch((e) => console.error('Callback err:', e.message));
        }
      }
    } catch (err) {
      console.error('Polling xatolik:', err.message);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

startBot().catch((err) => {
  console.error('Botni ishga tushirishda xatolik:', err.message);
  process.exit(1);
});

