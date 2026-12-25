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
let db = { users: {} };
try {
  if (fs.existsSync(DATA_FILE)) {
    db = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (!db.users) db.users = {};
  }
} catch {
  db = { users: {} };
}

function saveDb() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.error('DB saqlashda xatolik:', err.message);
  }
}

function getUser(chatId) {
  const id = String(chatId);
  if (!db.users[id]) {
    db.users[id] = {
      chatId: id,
      city: 'Toshkent',
      alarm: { enabled: true, offset: 30 },
      prayers: { bomdod: true, peshin: false, asr: false, shom: true, xufton: false },
      fasting: {},
      goals: {},
      tasbih: { count: 0, target: 33, laps: 0, total: 0 },
      pendingMath: null,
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

function getTashkentNow() {
  // Uzbekistan is permanently UTC+5
  const nowUtcMs = Date.now();
  const tashkentMs = nowUtcMs + 5 * 3600 * 1000;
  const d = new Date(tashkentMs);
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
async function tg(method, body = {}) {
  const res = await fetch(`${API_BASE}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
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
    [{ text: '🧭 Qibla' }, { text: '📤 Ulashish' }]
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
  const now = getTashkentNow();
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

  return [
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
  const now = getTashkentNow();
  const { entry } = getDisplayEntry(now.dateStr, user.city);
  const alarmTime = addMinutes(entry.suhoor, -user.alarm.offset);
  const text = [
    `⏰ <b>Aqlli Saharlik Budilnigi</b>`,
    '',
    `Holati: ${user.alarm.enabled ? '🟢 <b>YOQILGAN</b>' : "🔴 <b>O'CHIRILGAN</b>"}`,
    `Oldindan uyg'otish: <b>${user.alarm.offset} daqiqa oldin</b>`,
    `Keyingi budilnik vaqti (${user.city}): <b>${alarmTime}</b>`,
    '',
    `<i>Budilnik chalinganda o'chirish uchun oddiy matematik misol yechiladi.</i>`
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
      [{ text: '🔔 Budilnikni sinash (Test)', callback_data: 'alarm:test' }]
    ]
  };
  return { text, keyboard };
}

function buildPrayersView(user) {
  const now = getTashkentNow();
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
  const todayStr = getTashkentNow().dateStr;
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
  const today = getTashkentNow().dateStr;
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
  const a = Math.floor(Math.random() * 14) + 5;
  const b = Math.floor(Math.random() * 12) + 3;
  user.pendingMath = a + b;
  saveDb();

  const header = isTest ? '🔔 <b>BUDILNIK TESTI!</b>' : '⏰ <b>SAHARLIK VAQTI BO‘LDI!</b>';
  const msg = [
    header,
    `📍 Shahar: <b>${user.city}</b>`,
    '',
    `Budilnikni o'chirish uchun quyidagi misol javobini yozib yuboring:`,
    `👉 <b>${a} + ${b} = ?</b>`
  ].join('\n');

  await tg('sendMessage', {
    chat_id: user.chatId,
    text: msg,
    parse_mode: 'HTML'
  });
}

// ============================================================
// 7. UPDATE HANDLERS
// ============================================================
async function handleMessage(msg) {
  const chatId = msg.chat.id;
  const user = getUser(chatId);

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

  const text = (msg.text || '').trim();

  // Check if user is answering a ringing alarm math problem
  if (user.pendingMath !== null && /^-?\d+$/.test(text)) {
    if (Number(text) === user.pendingMath) {
      user.pendingMath = null;
      saveDb();
      await tg('sendMessage', {
        chat_id: chatId,
        text: "✅ To'g'ri! Budilnik o'chirildi. Saharlik muborak bo'lsin!",
        reply_markup: MAIN_KEYBOARD
      });
    } else {
      await tg('sendMessage', {
        chat_id: chatId,
        text: "❌ Noto'g'ri javob! Qayta urinib ko'ring."
      });
    }
    return;
  }

  if (text === '/start' || text === '/menu') {
    await tg('sendMessage', {
      chat_id: chatId,
      text: `Assalomu alaykum! 🌙\n<b>Ramazon 2027 (1448 AH)</b> taqvim va saharlik budilnigi botiga xush kelibsiz!\n\nKerakli bo'limni tanlang:`,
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
    const todayStr = getTashkentNow().dateStr;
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
    const today = getTashkentNow().dateStr;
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
    '• Aqlli budilnik (matematik misol bilan o‘chiriladi) va tungi rejim',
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
    { command: 'city', description: 'Shahar tanlash' }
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

