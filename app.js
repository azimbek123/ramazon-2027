'use strict';
const ADMIN_ID = '7420313359';
// localStorage bloklangan bo'lsa ham sayt ishlayveradi
const store = (() => {
  try { window.localStorage.getItem('x'); return window.localStorage; } catch {
    const m = {};
    return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = String(v); }, removeItem: (k) => { delete m[k]; } };
  }
})();
const isAdmin = () => String(state.tgProfile?.id || '') === ADMIN_ID;

// ============================================================
// 1. EXACT 2027 TASHKENT RAMADAN SCHEDULE (1448 AH)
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

// ============================================================
// 2. CITIES & MINUTE OFFSETS
// ============================================================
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

const UZ_MONTHS = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'
];

const UZ_WEEKDAYS = [
  'Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'
];

const STORAGE_KEYS = {
  city: 'ramazon2027_city',
  alarm: 'ramazon2027_alarm',
  prayers: 'ramazon2027_prayers',
  fasting: 'ramazon2027_fasting',
  goals: 'ramazon2027_goals',
  tasbih: 'ramazon2027_tasbih',
  meals: 'ramazon2027_meals',
  settings: 'ramazon2027_settings',
  tgProfile: 'ramazon2027_tg_profile'
};

// ============================================================
// 3. STATE MANAGEMENT
// ============================================================
const state = {
  city: store.getItem(STORAGE_KEYS.city) || 'Toshkent',
  alarm: loadJSON(STORAGE_KEYS.alarm, { enabled: false, offset: '30', customTime: '05:00' }),
  prayers: loadJSON(STORAGE_KEYS.prayers, {
    bomdod: false,
    peshin: false,
    asr: false,
    shom: false,
    xufton: false
  }),
  fasting: loadJSON(STORAGE_KEYS.fasting, {}),
  goals: loadJSON(STORAGE_KEYS.goals, {}),
  tasbih: loadJSON(STORAGE_KEYS.tasbih, { count: 0, target: 33, laps: 0, total: 0 }),
  lastTriggeredAlarmKey: '',
  lastTriggeredPrayerKey: '',
  audioCtx: null,
  alarmInterval: null,
  mathAnswer: 0,
  wakeLock: null,
  compassActive: false,
  gpsCoords: null,
  meals: loadJSON(STORAGE_KEYS.meals, { people: 1, budget: 'standard', days: [] }),
  settings: loadJSON(STORAGE_KEYS.settings, { largeFont: false, soundEnabled: true, testFeb8: false }),
  tgProfile: (() => {
    try {
      const raw = store.getItem(STORAGE_KEYS.tgProfile);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })(),
  deferredInstallPrompt: null,
  pendingLoginCode: null
};

function loadJSON(key, fallback) {
  try {
    const raw = store.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : { ...fallback };
  } catch {
    return { ...fallback };
  }
}

function saveJSON(key, value) {
  try { store.setItem(key, JSON.stringify(value)); } catch { /* xotira to'la */ }
}

// ============================================================
// 4. TIME & SCHEDULE HELPERS
// ============================================================
function pad(n) {
  return String(n).padStart(2, '0');
}

function toLocalDateStr(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function formatMinutes(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${pad(h)}:${pad(m)}`;
}

function addMinutes(hhmm, delta) {
  return formatMinutes(parseMinutes(hhmm) + delta);
}

function getCityOffset() {
  const found = CITIES.find((c) => c.name === state.city);
  return found ? found.offset : 0;
}

function getAdjustedEntry(entry) {
  const offset = getCityOffset();
  return {
    ...entry,
    suhoor: addMinutes(entry.suhoor, offset),
    iftar: addMinutes(entry.iftar, offset)
  };
}

function getPrayerTimesForEntry(adjustedEntry) {
  const offset = getCityOffset();
  const bomdod = addMinutes(adjustedEntry.suhoor, 5);
  const peshin = addMinutes('12:35', offset);
  const asr = addMinutes('16:05', offset);
  const shom = adjustedEntry.iftar;
  const xufton = addMinutes(adjustedEntry.iftar, 80);

  return [
    { key: 'bomdod', name: 'Bomdod', sub: 'Saharlikdan 5 daq keyin', time: bomdod },
    { key: 'peshin', name: 'Peshin', sub: 'Taxminiy peshin vaqti', time: peshin },
    { key: 'asr', name: 'Asr', sub: 'Taxminiy asr vaqti', time: asr },
    { key: 'shom', name: 'Shom', sub: 'Iftorlik vaqti', time: shom },
    { key: 'xufton', name: 'Xufton', sub: 'Shomdan 1 soat 20 daq keyin', time: xufton }
  ];
}

function makeDateTime(dateStr, hhmm) {
  const [y, mo, d] = dateStr.split('-').map(Number);
  const [h, m] = hhmm.split(':').map(Number);
  return new Date(y, mo - 1, d, h, m, 0, 0);
}

function getActiveDisplayEntry(now) {
  const todayStr = toLocalDateStr(now);
  const exact = RAMADAN_SCHEDULE.find((e) => e.date === todayStr);
  if (exact) return { entry: getAdjustedEntry(exact), mode: 'current' };

  if (todayStr < RAMADAN_SCHEDULE[0].date) {
    return { entry: getAdjustedEntry(RAMADAN_SCHEDULE[0]), mode: 'upcoming' };
  }

  const last = RAMADAN_SCHEDULE[RAMADAN_SCHEDULE.length - 1];
  return { entry: getAdjustedEntry(last), mode: 'ended' };
}

function getNextCountdownTarget(now) {
  for (let i = 0; i < RAMADAN_SCHEDULE.length; i += 1) {
    const adj = getAdjustedEntry(RAMADAN_SCHEDULE[i]);
    const suhoorDt = makeDateTime(adj.date, adj.suhoor);
    if (now < suhoorDt) {
      return {
        type: 'Saharlik',
        targetDate: suhoorDt,
        entry: adj
      };
    }
    const iftarDt = makeDateTime(adj.date, adj.iftar);
    if (now < iftarDt) {
      return {
        type: 'Iftorlik',
        targetDate: iftarDt,
        entry: adj
      };
    }
  }
  return null;
}

function formatUzDate(date) {
  return `${date.getDate()} ${UZ_MONTHS[date.getMonth()]} ${date.getFullYear()}, ${UZ_WEEKDAYS[date.getDay()]}`;
}

function formatShortDate(dateStr) {
  const [, mo, d] = dateStr.split('-').map(Number);
  return `${pad(d)}.${pad(mo)}`;
}

// ============================================================
// 5. DOM REFERENCES
// ============================================================
const el = {
  citySelect: document.getElementById('citySelect'),
  gpsDetectBtn: document.getElementById('gpsDetectBtn'),
  gpsStatusBar: document.getElementById('gpsStatusBar'),
  ramadanDayBadge: document.getElementById('ramadanDayBadge'),
  liveDate: document.getElementById('liveDate'),
  liveClock: document.getElementById('liveClock'),
  countdownLabel: document.getElementById('countdownLabel'),
  countdownTimer: document.getElementById('countdownTimer'),
  countdownTargetInfo: document.getElementById('countdownTargetInfo'),
  todaySuhoor: document.getElementById('todaySuhoor'),
  todayIftar: document.getElementById('todayIftar'),
  shareBtn: document.getElementById('shareBtn'),
  shareHeroBtn: document.getElementById('shareHeroBtn'),
  nightModeBtn: document.getElementById('nightModeBtn'),
  nightModeOverlay: document.getElementById('nightModeOverlay'),
  exitNightModeBtn: document.getElementById('exitNightModeBtn'),
  nightDate: document.getElementById('nightDate'),
  nightClock: document.getElementById('nightClock'),
  nightAlarmInfo: document.getElementById('nightAlarmInfo'),
  nightCountdownInfo: document.getElementById('nightCountdownInfo'),
  wakeLockStatus: document.getElementById('wakeLockStatus'),
  suhoorAlarmToggle: document.getElementById('suhoorAlarmToggle'),
  alarmOffsetSelect: document.getElementById('alarmOffsetSelect'),
  customAlarmWrap: document.getElementById('customAlarmWrap'),
  customAlarmTime: document.getElementById('customAlarmTime'),
  calculatedAlarmTime: document.getElementById('calculatedAlarmTime'),
  testAlarmBtn: document.getElementById('testAlarmBtn'),
  prayerTimesList: document.getElementById('prayerTimesList'),
  goalsDateLabel: document.getElementById('goalsDateLabel'),
  goalsProgressText: document.getElementById('goalsProgressText'),
  goalsProgressBar: document.getElementById('goalsProgressBar'),
  goalsList: document.getElementById('goalsList'),
  fastingSummaryBadge: document.getElementById('fastingSummaryBadge'),
  scheduleTableBody: document.getElementById('scheduleTableBody'),
  homeFastingSummaryBadge: document.getElementById('homeFastingSummaryBadge'),
  homeScheduleTableBody: document.getElementById('homeScheduleTableBody'),
  compassRing: document.getElementById('compassRing'),
  compassDial: document.getElementById('compassDial'),
  qiblaArrowGroup: document.getElementById('qiblaArrowGroup'),
  qiblaTargetDeg: document.getElementById('qiblaTargetDeg'),
  deviceHeadingText: document.getElementById('deviceHeadingText'),
  manualHeadingSlider: document.getElementById('manualHeadingSlider'),
  resetCompassBtn: document.getElementById('resetCompassBtn'),
  qiblaStatusText: document.getElementById('qiblaStatusText'),
  compassPermBtn: document.getElementById('compassPermBtn'),
  tasbihTapBtn: document.getElementById('tasbihTapBtn'),
  tasbihResetBtn: document.getElementById('tasbihResetBtn'),
  tasbihCount: document.getElementById('tasbihCount'),
  tasbihTargetLabel: document.getElementById('tasbihTargetLabel'),
  tasbihLaps: document.getElementById('tasbihLaps'),
  tasbihTotal: document.getElementById('tasbihTotal'),
  tasbihProgressRing: document.getElementById('tasbihProgressRing'),
  alarmModal: document.getElementById('alarmModal'),
  mathQuestion: document.getElementById('mathQuestion'),
  mathForm: document.getElementById('mathForm'),
  mathAnswerInput: document.getElementById('mathAnswerInput'),
  mathError: document.getElementById('mathError'),
  toast: document.getElementById('toast'),
  regenMealsBtn: document.getElementById('regenMealsBtn'),
  mealPeopleSelect: document.getElementById('mealPeopleSelect'),
  mealBudgetSelect: document.getElementById('mealBudgetSelect'),
  mealsTotalCost: document.getElementById('mealsTotalCost'),
  mealsAvgCost: document.getElementById('mealsAvgCost'),
  mealsAvgKcal: document.getElementById('mealsAvgKcal'),
  mealsPlanList: document.getElementById('mealsPlanList'),
  topBannerText: document.getElementById('topBannerText'),
  topBannerBadge: document.getElementById('topBannerBadge'),
  installBanner: document.getElementById('installBanner'),
  installAppBtn: document.getElementById('installAppBtn'),
  installAppSettingsBtn: document.getElementById('installAppSettingsBtn'),
  profileStatusBadge: document.getElementById('profileStatusBadge'),
  loggedOutView: document.getElementById('loggedOutView'),
  loggedInView: document.getElementById('loggedInView'),
  tgLoginBtn: document.getElementById('tgLoginBtn'),
  tgCodeBox: document.getElementById('tgCodeBox'),
  tgManualCodeInput: document.getElementById('tgManualCodeInput'),
  tgVerifyCodeBtn: document.getElementById('tgVerifyCodeBtn'),
  profileName: document.getElementById('profileName'),
  profileUsername: document.getElementById('profileUsername'),
  tgLogoutBtn: document.getElementById('tgLogoutBtn'),
  largeFontToggle: document.getElementById('largeFontToggle'),
  soundEnabledToggle: document.getElementById('soundEnabledToggle'),
  playAzonPreviewBtn: document.getElementById('playAzonPreviewBtn'),
  testModeBadge: document.getElementById('testModeBadge'),
  testFeb8Btn: document.getElementById('testFeb8Btn'),
  testNotifSettingsBtn: document.getElementById('testNotifSettingsBtn'),
  widgetCity: document.getElementById('widgetCity'),
  widgetDay: document.getElementById('widgetDay'),
  widgetTargetLabel: document.getElementById('widgetTargetLabel'),
  widgetCountdown: document.getElementById('widgetCountdown'),
  widgetSuhoor: document.getElementById('widgetSuhoor'),
  widgetIftar: document.getElementById('widgetIftar'),
  widgetNextPrayer: document.getElementById('widgetNextPrayer')
};

// ============================================================
// 6. TOAST HELPER
// ============================================================
let toastTimer = null;
function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.classList.add('hidden');
  }, 2800);
}

// ============================================================
// 7. WEB AUDIO API ALARM & CHIME
// ============================================================
function ensureAudioContext() {
  if (!state.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) state.audioCtx = new AudioCtx();
  }
  if (state.audioCtx && state.audioCtx.state === 'suspended') {
    state.audioCtx.resume().catch(() => {});
  }
  return state.audioCtx;
}

function getEffectiveNow() {
  // Qurilma qaysi mintaqada bo'lmasin, Toshkent vaqti (UTC+5)
  const d = new Date();
  const now = new Date(d.getTime() + (d.getTimezoneOffset() + 300) * 60000);
  if (state.settings.testFeb8 && isAdmin()) now.setFullYear(2027, 1, 8);
  return now;
}

function playBeepSequence(freq = 880, pulses = 3, forcePlay = false) {
  if (!forcePlay && state.settings && state.settings.soundEnabled === false) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  for (let i = 0; i < pulses; i += 1) {
    const start = now + i * 0.24;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.28, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.19);
  }
}

function startRepeatingAlarm() {
  stopRepeatingAlarm();
  const ring = () => {
    if (state.settings.soundEnabled !== false) playMelody(state.alarm.melody);
    if (navigator.vibrate) navigator.vibrate([200, 200, 200]);
  };
  ring();
  const m = MELODIES[state.alarm.melody] || MELODIES.tong;
  state.alarmInterval = setInterval(ring, (m.notes.length * m.step + 1.5) * 1000);
}

function stopRepeatingAlarm() {
  stopMelody();
  if (state.alarmInterval) {
    clearInterval(state.alarmInterval);
    state.alarmInterval = null;
  }
}

function triggerSuhoorAlarmModal() {
  el.alarmModal.classList.remove('hidden');
  startRepeatingAlarm();
}

// ============================================================
// 8. CITY SELECTOR & ALARM CALCULATION
// ============================================================
function initCities() {
  el.citySelect.innerHTML = '';
  CITIES.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c.name;
    const sign = c.offset > 0 ? `+${c.offset}` : `${c.offset}`;
    opt.textContent = `${c.name} (${sign} daq)`;
    if (c.name === state.city) opt.selected = true;
    el.citySelect.appendChild(opt);
  });

  el.citySelect.addEventListener('change', (e) => {
    state.city = e.target.value;
    store.setItem(STORAGE_KEYS.city, state.city);
    renderAll();
    showToast(`${state.city} vaqtlari qo'llandi`);
  });
}

function getScheduledAlarmTime(suhoorTime) {
  if (state.alarm.offset === 'custom') {
    return state.alarm.customTime || '05:00';
  }
  const minus = Number(state.alarm.offset) || 30;
  return addMinutes(suhoorTime, -minus);
}

function initAlarmControls() {
  el.suhoorAlarmToggle.checked = Boolean(state.alarm.enabled);
  el.alarmOffsetSelect.value = state.alarm.offset || '30';
  el.customAlarmTime.value = state.alarm.customTime || '05:00';
  el.customAlarmWrap.classList.toggle('hidden', state.alarm.offset !== 'custom');

  el.suhoorAlarmToggle.addEventListener('change', () => {
    ensureAudioContext();
    state.alarm.enabled = el.suhoorAlarmToggle.checked;
    saveJSON(STORAGE_KEYS.alarm, state.alarm);
    updateClockAndCountdown();
    showToast(state.alarm.enabled ? 'Saharlik budilnigi yoqildi' : "Saharlik budilnigi o'chirildi");
  });

  el.alarmOffsetSelect.addEventListener('change', () => {
    state.alarm.offset = el.alarmOffsetSelect.value;
    el.customAlarmWrap.classList.toggle('hidden', state.alarm.offset !== 'custom');
    saveJSON(STORAGE_KEYS.alarm, state.alarm);
    updateClockAndCountdown();
  });

  el.customAlarmTime.addEventListener('change', () => {
    state.alarm.customTime = el.customAlarmTime.value || '05:00';
    saveJSON(STORAGE_KEYS.alarm, state.alarm);
    updateClockAndCountdown();
  });

  el.testAlarmBtn.addEventListener('click', () => {
    ensureAudioContext();
    triggerSuhoorAlarmModal();
  });

}

// ============================================================
// 9. PRAYER TIMES LIST
// ============================================================
function renderPrayerTimes() {
  const now = getEffectiveNow();
  const { entry } = getActiveDisplayEntry(now);
  const prayers = getPrayerTimesForEntry(entry);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  let nextKey = prayers.find((p) => parseMinutes(p.time) > nowMinutes)?.key || prayers[0].key;

  el.prayerTimesList.innerHTML = '';
  prayers.forEach((p) => {
    const row = document.createElement('div');
    row.className = `prayer-item ${p.key === nextKey ? 'next-prayer' : ''}`;

    const checked = Boolean(state.prayers[p.key]);
    row.innerHTML = `
      <div class="prayer-left">
        <span class="prayer-name">${p.name}</span>
        <span class="prayer-sub">${p.sub}</span>
      </div>
      <div class="prayer-right">
        <span class="prayer-time">${p.time}</span>
        <label class="switch" aria-label="${p.name} bildirishnomasi">
          <input type="checkbox" data-prayer="${p.key}" ${checked ? 'checked' : ''} />
          <span class="slider"></span>
        </label>
      </div>
    `;

    const input = row.querySelector('input');
    input.addEventListener('change', () => {
      ensureAudioContext();
      state.prayers[p.key] = input.checked;
      saveJSON(STORAGE_KEYS.prayers, state.prayers);
      if (input.checked && 'Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }
      showToast(`${p.name} eslatmasi ${input.checked ? 'yoqildi' : "o'chirildi"}`);
    });

    el.prayerTimesList.appendChild(row);
  });
}

// ============================================================
// 10. LIVE CLOCK, COUNTDOWN & ALARM CHECKER
// ============================================================
function updateTopRamadanBanner(now, entry) {
  if (!el.topBannerText || !el.topBannerBadge) return;
  const todayStr = toLocalDateStr(now);
  const ramadanStart = new Date(2027, 1, 8);
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysUntil = Math.ceil((ramadanStart - todayMidnight) / 86400000);

  if (todayStr === '2027-02-08') {
    el.topBannerText.textContent = "Bugun 08.02 (Dushanba) — Ramazon 1-kuni! • 28 kun qoldi";
    el.topBannerBadge.textContent = state.settings.testFeb8 ? 'TEST: 1-kun' : '1-kun';
  } else if (daysUntil > 0) {
    el.topBannerText.textContent = `Ramazon boshlanishiga ${daysUntil} kun qoldi • 08.02 (Dushanba)`;
    el.topBannerBadge.textContent = `${daysUntil} kun`;
  } else if (todayStr <= '2027-03-08' && entry.day) {
    const rem = 29 - entry.day;
    el.topBannerText.textContent = `Bugun ${formatShortDate(todayStr)} (${entry.weekday}) — Ramazon ${entry.day}-kuni • ${rem} kun qoldi`;
    el.topBannerBadge.textContent = `${entry.day}-kun`;
  } else {
    el.topBannerText.textContent = 'Ramazon 2027 yakunlandi — Hayit muborak!';
    el.topBannerBadge.textContent = 'Hayit';
  }
}

function updateClockAndCountdown() {
  const now = getEffectiveNow();
  const hhmmss = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const hhmm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const dateLabel = formatUzDate(now);

  el.liveClock.textContent = hhmmss;
  el.liveDate.textContent = dateLabel;
  el.nightClock.textContent = hhmm;
  el.nightDate.textContent = dateLabel;

  const { entry, mode } = getActiveDisplayEntry(now);
  updateTopRamadanBanner(now, entry);
  el.todaySuhoor.textContent = entry.suhoor;
  el.todayIftar.textContent = entry.iftar;

  if (mode === 'current') {
    el.ramadanDayBadge.textContent = entry.day ? `Ramazon • ${entry.day}-kun` : 'Tayyorgarlik kuni';
    el.ramadanDayBadge.classList.add('badge-gold');
  } else if (mode === 'upcoming') {
    el.ramadanDayBadge.textContent = 'Ramazon 2027 yaqinlashmoqda';
    el.ramadanDayBadge.classList.remove('badge-gold');
  } else {
    el.ramadanDayBadge.textContent = 'Ramazon 2027 yakunlandi';
    el.ramadanDayBadge.classList.remove('badge-gold');
  }

  const alarmTime = getScheduledAlarmTime(entry.suhoor);
  el.calculatedAlarmTime.textContent = alarmTime;
  el.nightAlarmInfo.textContent = state.alarm.enabled
    ? `Budilnik yoqilgan: ${alarmTime}`
    : "Budilnik o'chirilgan";

  const target = getNextCountdownTarget(now);
  if (target) {
    const diffSec = Math.max(0, Math.floor((target.targetDate - now) / 1000));
    const hrs = Math.floor(diffSec / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    const countdownStr = `${hrs >= 24 ? `${Math.floor(hrs / 24)} kun ` : ''}${pad(hrs % 24)}:${pad(mins)}:${pad(secs)}`;

    el.countdownLabel.textContent = `${target.type}gacha qoldi:`;
    el.countdownTimer.textContent = countdownStr;
    el.countdownTargetInfo.textContent = `${formatShortDate(target.entry.date)} (${target.entry.weekday}) • ${target.type}: ${target.type === 'Saharlik' ? target.entry.suhoor : target.entry.iftar}`;
    el.nightCountdownInfo.textContent = `${target.type}gacha: ${countdownStr}`;
  } else {
    el.countdownLabel.textContent = 'Ramazon 1448 yakunlandi';
    el.countdownTimer.textContent = '00:00:00';
    el.countdownTargetInfo.textContent = 'Hayit bayramingiz muborak bo‘lsin!';
    el.nightCountdownInfo.textContent = 'Ramazon yakunlandi';
  }

  checkScheduledAlarms(now, hhmm, alarmTime, entry);
}

function checkScheduledAlarms(now, hhmm, alarmTime, entry) {
  const todayStr = toLocalDateStr(now);

  // Smart Suhoor Alarm
  if (state.alarm.enabled && hhmm === alarmTime) {
    const key = `${todayStr}_${alarmTime}`;
    if (state.lastTriggeredAlarmKey !== key) {
      state.lastTriggeredAlarmKey = key;
      triggerSuhoorAlarmModal();
    }
  }

  // 5 Prayer Notifications
  const prayers = getPrayerTimesForEntry(entry);
  prayers.forEach((p) => {
    if (state.prayers[p.key] && hhmm === p.time) {
      const pKey = `${todayStr}_${p.key}_${p.time}`;
      if (state.lastTriggeredPrayerKey !== pKey) {
        state.lastTriggeredPrayerKey = pKey;
        playBeepSequence(660, 2);
        showToast(`${p.name} namozi vaqti kirdi (${p.time})`);
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(`${p.name} vaqti (${state.city})`, {
            body: `Soat ${p.time} — ${p.name} namozi vaqti kirdi.`
          });
        }
      }
    }
  });
}

// ============================================================
// 11. NIGHT MODE & SCREEN WAKE LOCK
// ============================================================
async function enterNightMode() {
  el.nightModeOverlay.classList.remove('hidden');
  if ('wakeLock' in navigator) {
    try {
      state.wakeLock = await navigator.wakeLock.request('screen');
      el.wakeLockStatus.textContent = "Ekran uyg'oq rejimi faol (Wake Lock)";
    } catch {
      el.wakeLockStatus.textContent = "Wake Lock ruxsati berilmadi";
    }
  } else {
    el.wakeLockStatus.textContent = 'Brauzer Wake Lock-ni qo‘llamaydi';
  }
}

async function exitNightMode() {
  el.nightModeOverlay.classList.add('hidden');
  if (state.wakeLock) {
    try {
      await state.wakeLock.release();
    } catch {
      // ignore
    }
    state.wakeLock = null;
  }
}

// ============================================================
// 12. RAMADAN JOURNAL & DAILY GOALS
// ============================================================
function renderGoals() {
  const now = getEffectiveNow();
  const todayStr = toLocalDateStr(now);
  const todayGoals = state.goals[todayStr] || {};
  el.goalsDateLabel.textContent = `Bugun: ${formatUzDate(now)}`;

  let doneCount = 0;
  el.goalsList.innerHTML = '';

  DAILY_GOALS.forEach((goal) => {
    const isDone = Boolean(todayGoals[goal.id]);
    if (isDone) doneCount += 1;

    const label = document.createElement('label');
    label.className = `goal-item ${isDone ? 'done' : ''}`;
    label.innerHTML = `
      <input type="checkbox" ${isDone ? 'checked' : ''} />
      <span>${goal.label}</span>
    `;

    label.querySelector('input').addEventListener('change', (e) => {
      if (!state.goals[todayStr]) state.goals[todayStr] = {};
      state.goals[todayStr][goal.id] = e.target.checked;
      saveJSON(STORAGE_KEYS.goals, state.goals);
      renderGoals();
    });

    el.goalsList.appendChild(label);
  });

  const pct = Math.round((doneCount / DAILY_GOALS.length) * 100);
  el.goalsProgressText.textContent = `${doneCount} / ${DAILY_GOALS.length}`;
  el.goalsProgressBar.style.width = `${pct}%`;
}

function populateScheduleTable(box, summaryBadgeEl) {
  if (!box || !summaryBadgeEl) return;
  const todayStr = toLocalDateStr(getEffectiveNow());
  box.innerHTML = '';

  // Har bir hafta Juma kuni bilan tugaydi
  const weeks = [[]];
  RAMADAN_SCHEDULE.forEach((raw, i) => {
    weeks[weeks.length - 1].push(getAdjustedEntry(raw));
    if (raw.weekday === 'Juma' && i < RAMADAN_SCHEDULE.length - 1) weeks.push([]);
  });

  let fastedTotal = 0;
  weeks.forEach((days, w) => {
    const card = document.createElement('section');
    card.className = 'week';
    card.style.setProperty('--i', w);
    const rows = days.map((d) => {
      const friday = d.weekday === 'Juma';
      let status = '<span class="prep-label">Tayyorgarlik</span>';
      if (d.day !== null && d.date > todayStr) status = '<span class="prep-label">Kutilmoqda</span>';
      else if (d.day !== null) {
        const fasted = Boolean(state.fasting[d.date]);
        if (fasted) fastedTotal += 1;
        status = `<button type="button" class="fast-toggle-btn ${fasted ? 'fasted' : ''}" data-date="${d.date}">${fasted ? 'Tutdim ✓' : "Qazo / Yo'q"}</button>`;
      }
      return `<li class="${friday ? 'friday' : ''} ${d.date === todayStr ? 'today' : ''}">
        <div><strong>${d.day !== null ? `${d.day}-kun` : '—'}</strong><small>${formatShortDate(d.date)} (${d.weekday})</small>${friday ? '<span class="juma">Juma</span>' : ''}</div>
        <div><small>Sahar</small><strong>${d.suhoor}</strong></div>
        <div><small>Iftor</small><strong>${d.iftar}</strong></div>
        <div>${status}</div>
      </li>`;
    }).join('');
    card.innerHTML = `<header><h3>${w + 1}-hafta</h3><span class="muted">${formatShortDate(days[0].date)} – ${formatShortDate(days[days.length - 1].date)}</span></header><ul>${rows}</ul>`;
    box.appendChild(card);
  });

  box.querySelectorAll('.fast-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fasting[btn.dataset.date] = !state.fasting[btn.dataset.date];
      saveJSON(STORAGE_KEYS.fasting, state.fasting);
      document.body.classList.add('still'); // belgilashda animatsiya qaytarilmaydi
      renderScheduleTable();
    });
  });

  summaryBadgeEl.textContent = `${fastedTotal} / 29 kun`;
}

function renderScheduleTable() {
  populateScheduleTable(el.scheduleTableBody, el.fastingSummaryBadge);
  populateScheduleTable(el.homeScheduleTableBody, el.homeFastingSummaryBadge);
}

// ============================================================
// 13. QIBLA COMPASS (Auto-Start + Absolute Sensor + Manual)
// ============================================================
let currentHeading = 0;
let dialRotation = 0;
let hasAbsoluteReading = false;
let sensorReceivedData = false;
let wasAligned = false;

function getCityQiblaBearing(cityName) {
  let latDeg;
  let lonDeg;
  if (state.gpsCoords) {
    latDeg = state.gpsCoords.lat;
    lonDeg = state.gpsCoords.lon;
  } else {
    const city = CITIES.find((c) => c.name === cityName) || CITIES[0];
    latDeg = city.lat;
    lonDeg = city.lon;
  }
  const kaabaLat = (21.4225 * Math.PI) / 180;
  const kaabaLon = (39.8262 * Math.PI) / 180;
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const dLon = kaabaLon - lon;

  const y = Math.sin(dLon) * Math.cos(kaabaLat);
  const x = Math.cos(lat) * Math.sin(kaabaLat) - Math.sin(lat) * Math.cos(kaabaLat) * Math.cos(dLon);
  const brng = (Math.atan2(y, x) * 180) / Math.PI;
  return Math.round((brng + 360) % 360);
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestCity(lat, lon) {
  let best = CITIES[0];
  let bestDist = Infinity;
  for (const c of CITIES) {
    const d = haversineKm(lat, lon, c.lat, c.lon);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best;
}

function setGpsStatus(text, statusClass) {
  if (!el.gpsStatusBar) return;
  el.gpsStatusBar.textContent = text;
  el.gpsStatusBar.classList.remove('gps-ok', 'gps-no');
  if (statusClass) el.gpsStatusBar.classList.add(statusClass);
}

function detectGpsLocation(isAuto = false) {
  if (!('geolocation' in navigator)) {
    setGpsStatus("GPS: Yo'q (qurilma qo'llamaydi)", 'gps-no');
    if (!isAuto) showToast("GPS: Yo'q");
    return;
  }

  setGpsStatus('GPS: Aniqlanmoqda...', '');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      state.gpsCoords = { lat: latitude, lon: longitude };
      const nearest = findNearestCity(latitude, longitude);
      state.city = nearest.name;
      store.setItem(STORAGE_KEYS.city, state.city);
      if (el.citySelect) el.citySelect.value = state.city;

      setGpsStatus(
        `📍 GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)} (${nearest.name} yaqinida)`,
        'gps-ok'
      );
      renderAll();
      if (!isAuto) showToast(`GPS aniqlandi: ${nearest.name}`);
    },
    (err) => {
      state.gpsCoords = null;
      if (err && err.code === 1) {
        state.city = 'Toshkent';
        if (el.citySelect) el.citySelect.value = state.city;
        renderAll();
      }
      let reason = "signal topilmadi";
      if (err && err.code === 1) reason = "ruxsat berilmadi";
      setGpsStatus(`GPS: Yo'q (${reason})`, 'gps-no');
      if (!isAuto) showToast(`GPS: Yo'q (${reason})`);
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
  );
}

function getCardinalUz(deg) {
  const dirs = ['Shimol', 'Sh-Sharq', 'Sharq', 'J-Sharq', 'Janub', "J-G'arb", "G'arb", "Sh-G'arb"];
  return dirs[Math.round(((deg % 360) / 45)) % 8];
}

function updateQiblaTargetDisplay() {
  const qiblaDeg = getCityQiblaBearing(state.city);
  if (el.qiblaArrowGroup) {
    el.qiblaArrowGroup.setAttribute('transform', `rotate(${qiblaDeg} 100 100)`);
  }
  if (el.qiblaTargetDeg) {
    el.qiblaTargetDeg.textContent = `${qiblaDeg}° (${getCardinalUz(qiblaDeg)})`;
  }
  updateCompassUI(currentHeading, false);
}

function updateCompassUI(heading, fromSensor = true) {
  const normalized = ((heading % 360) + 360) % 360;
  // Shortest-angle continuous rotation to avoid 359->0 spin
  const targetDial = -normalized;
  let delta = ((targetDial - dialRotation + 540) % 360) - 180;
  dialRotation += delta;

  currentHeading = normalized;
  const rounded = Math.round(normalized) % 360;
  const qiblaDeg = getCityQiblaBearing(state.city);

  el.deviceHeadingText.textContent = `${rounded}° (${getCardinalUz(rounded)})`;
  el.compassDial.style.transform = `rotate(${dialRotation}deg)`;
  if (el.manualHeadingSlider && fromSensor) {
    el.manualHeadingSlider.value = String(rounded);
  }

  const diff = Math.abs(((qiblaDeg - rounded + 540) % 360) - 180);
  const aligned = diff <= 8;
  if (el.compassRing) {
    el.compassRing.classList.toggle('qibla-aligned', aligned);
  }

  if (aligned) {
    el.qiblaStatusText.textContent = "✅ Qibla yo'nalishiga to'g'ri yuzlandingiz!";
    if (!wasAligned && fromSensor && navigator.vibrate) navigator.vibrate(40);
  } else {
    el.qiblaStatusText.textContent = `Oltin strelkani tepaga (▼) keltiring — Qibla ${qiblaDeg}° (${getCardinalUz(qiblaDeg)}) tomonda.`;
  }
  wasAligned = aligned;
}

function getScreenAngle() {
  if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
    return window.screen.orientation.angle;
  }
  if (typeof window.orientation === 'number') return window.orientation;
  return 0;
}

function handleOrientation(event, isAbsolute = false) {
  let heading = null;
  if (typeof event.webkitCompassHeading === 'number' && !Number.isNaN(event.webkitCompassHeading)) {
    heading = event.webkitCompassHeading;
  } else if (typeof event.alpha === 'number') {
    if (!isAbsolute && hasAbsoluteReading) return;
    heading = (360 - event.alpha + getScreenAngle()) % 360;
  }

  if (heading === null || Number.isNaN(heading)) return;
  if (isAbsolute || event.absolute === true) hasAbsoluteReading = true;
  sensorReceivedData = true;
  if (el.compassPermBtn) {
    el.compassPermBtn.textContent = 'Kompas faol ✅';
    el.compassPermBtn.disabled = true;
  }
  updateCompassUI(heading, true);
}

function startAbsoluteOrientationSensor() {
  if (typeof window.AbsoluteOrientationSensor === 'undefined') return false;
  try {
    const sensor = new window.AbsoluteOrientationSensor({ frequency: 30, referenceFrame: 'device' });
    sensor.addEventListener('reading', () => {
      const [x, y, z, w] = sensor.quaternion;
      const siny = 2 * (w * z + x * y);
      const cosy = 1 - 2 * (y * y + z * z);
      const yawDeg = (Math.atan2(siny, cosy) * 180) / Math.PI;
      const heading = (360 - yawDeg + getScreenAngle()) % 360;
      hasAbsoluteReading = true;
      sensorReceivedData = true;
      if (el.compassPermBtn) {
        el.compassPermBtn.textContent = 'Kompas faol ✅';
        el.compassPermBtn.disabled = true;
      }
      updateCompassUI(heading, true);
    });
    sensor.addEventListener('error', () => {});
    sensor.start();
    return true;
  } catch {
    return false;
  }
}

async function enableCompass(isAuto = false) {
  if (typeof DeviceOrientationEvent === 'undefined' && typeof window.AbsoluteOrientationSensor === 'undefined') {
    el.qiblaStatusText.textContent = "Qurilmada kompas sensori topilmadi. Yuqoridagi slayderdan foydalaning.";
    return;
  }

  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    if (isAuto) {
      el.qiblaStatusText.textContent = "iPhone/iOS da kompasni yoqish uchun tugmani bosing.";
      return;
    }
    try {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm !== 'granted') {
        showToast('Kompasga ruxsat berilmadi');
        return;
      }
    } catch {
      showToast('Kompas ruxsatida xatolik');
      return;
    }
  }

  if (!state.compassActive) {
    startAbsoluteOrientationSensor();
    window.addEventListener('deviceorientationabsolute', (e) => handleOrientation(e, true), true);
    window.addEventListener('deviceorientation', (e) => handleOrientation(e, false), true);
    state.compassActive = true;
    el.compassPermBtn.textContent = 'Kompas sensori tekshirilmoqda...';

    setTimeout(() => {
      if (sensorReceivedData) {
        el.compassPermBtn.textContent = 'Kompas faol ✅';
        el.compassPermBtn.disabled = true;
      } else {
        el.compassPermBtn.textContent = "Sensor topilmadi (slayderdan foydalaning)";
        el.qiblaStatusText.textContent =
          "Kompyuter yoki bu brauzerda magnit sensor mavjud emas. Yuqoridagi slayderni burib Qibla yo'nalishini ko'rishingiz mumkin.";
      }
    }, 1500);
  }
}

function initQiblaControls() {
  updateQiblaTargetDisplay();

  if (el.manualHeadingSlider) {
    el.manualHeadingSlider.addEventListener('input', (e) => {
      updateCompassUI(Number(e.target.value), false);
    });
  }

  if (el.resetCompassBtn) {
    el.resetCompassBtn.addEventListener('click', () => {
      if (el.manualHeadingSlider) el.manualHeadingSlider.value = '0';
      updateCompassUI(0, false);
    });
  }

  // Auto-start compass on devices that don't require an explicit iOS gesture
  enableCompass(true);
}

// ============================================================
// 14. DIGITAL TASBIH
// ============================================================
const RING_CIRCUMFERENCE = 502.65;

function renderTasbih() {
  const { count, target, laps, total } = state.tasbih;
  el.tasbihCount.textContent = count;
  el.tasbihTargetLabel.textContent = target === 0 ? '∞ cheksiz' : `/ ${target}`;
  el.tasbihLaps.textContent = laps;
  el.tasbihTotal.textContent = total;

  let ratio = 0;
  if (target > 0) {
    ratio = Math.min(1, count / target);
  } else {
    ratio = (count % 33) / 33;
  }
  el.tasbihProgressRing.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.target) === target);
  });
}

function initTasbih() {
  renderTasbih();

  el.tasbihTapBtn.addEventListener('click', () => {
    el.tasbihTapBtn.classList.remove('pulse-pop');
    void el.tasbihTapBtn.offsetWidth;
    el.tasbihTapBtn.classList.add('pulse-pop');

    state.tasbih.count += 1;
    state.tasbih.total += 1;

    if (state.tasbih.target > 0 && state.tasbih.count >= state.tasbih.target) {
      state.tasbih.count = 0;
      state.tasbih.laps += 1;
      if (navigator.vibrate) navigator.vibrate([80, 50, 80]);
      showToast(`${state.tasbih.target} talik aylana yakunlandi!`);
    } else if (navigator.vibrate) {
      navigator.vibrate(25);
    }

    saveJSON(STORAGE_KEYS.tasbih, state.tasbih);
    renderTasbih();
  });

  el.tasbihResetBtn.addEventListener('click', () => {
    state.tasbih.count = 0;
    state.tasbih.laps = 0;
    saveJSON(STORAGE_KEYS.tasbih, state.tasbih);
    renderTasbih();
    showToast('Tasbeh nolga tushirildi');
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tasbih.target = Number(btn.dataset.target);
      state.tasbih.count = 0;
      saveJSON(STORAGE_KEYS.tasbih, state.tasbih);
      renderTasbih();
    });
  });
}

// ============================================================
// 15. SHARE & COPY DUAS
// ============================================================
async function shareTodayTimes() {
  const now = getEffectiveNow();
  const { entry } = getActiveDisplayEntry(now);
  const dayText = entry.day ? `Ramazon ${entry.day}-kun` : 'Ramazon 2027 tayyorgarlik';
  const text = [
    `🌙 ${dayText} (${entry.date}, ${entry.weekday})`,
    `📍 Shahar: ${state.city}`,
    `🌅 Saharlik (og'iz yopish): ${entry.suhoor}`,
    `🌇 Iftorlik (og'iz ochish): ${entry.iftar}`,
    `🤲 Ro'za va ibodatlaringiz qabul bo'lsin!`
  ].join('\n');

  if (navigator.share) {
    try {
      await navigator.share({
        title: `Ramazon 2027 — ${state.city}`,
        text
      });
      return;
    } catch {
      // Fallback to clipboard if user cancelled or share failed
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    showToast('Matn nusxalandi! Telegram yoki WhatsApp-ga yuboring');
  } catch {
    showToast('Ulashish imkoni bo‘lmadi');
  }
}

function initDuasCopy() {
  const duas = {
    suhoor: "Saharlik duosi: Navaytu an asuma sovma shahri ramazona minal fajri ilal mag'ribi, xolisan lillahi ta'ala. Allohu akbar.",
    iftar: "Iftorlik duosi: Allohumma laka sumtu va bika amantu va a'layka tavakkaltu va a'la rizqika aftartu, fag'firli ma qoddamtu va ma axxortu."
  };

  document.querySelectorAll('.copy-dua-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const key = btn.dataset.dua;
      try {
        await navigator.clipboard.writeText(duas[key]);
        showToast('Duo nusxalandi');
      } catch {
        showToast('Nusxalab bo‘lmadi');
      }
    });
  });
}

// ============================================================
// 16. BOTTOM TAB NAVIGATION
// ============================================================
function initNavigation() {
  const navButtons = document.querySelectorAll('.nav-item');
  const panels = document.querySelectorAll('.tab-panel');

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      document.body.classList.remove('still');
      navButtons.forEach((b) => b.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(targetId).classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// ============================================================
// 16b. 30-DAY RANDOM MEAL PLANNER (COST, CALORIES & TIPS)
// ============================================================
const SUHOOR_MEALS = [
  { name: '2 ta qaynatilgan tuxum, pishloq, qora non va choy', kcal: 460, cost: 18000, tip: 'Oqsilga boy, uzoq to‘q tutadi' },
  { name: "Suli bo'tqasi (ovsyanka), asal, yong'oq va banan", kcal: 510, cost: 22000, tip: 'Sekin hazm bo‘ladi, energiya beradi' },
  { name: 'Tvorog, smetana, mayiz va 3 dona xurmo', kcal: 440, cost: 24000, tip: 'Kalsiy va foydali yog‘lar manbai' },
  { name: "Grechka, qaynatilgan tovuq filesi va bodring salati", kcal: 540, cost: 28000, tip: 'Kuchli oqsil va temir moddasi' },
  { name: 'Sutli guruch bo‘tqasi, sariyog‘ va olma', kcal: 490, cost: 19000, tip: 'Yengil va oshqozonga qulay' },
  { name: "Sabzavotli omlet, zaytun va ko'katli non", kcal: 470, cost: 21000, tip: 'Vitamin va oqsil muvozanati' },
  { name: "Yengil mastava va bir kosa qatiq", kcal: 520, cost: 25000, tip: 'Suv va tuz balansini saqlaydi' },
  { name: 'Bodom, xurmo, qatiq va bug‘doy non', kcal: 430, cost: 23000, tip: 'Tez tayyorlanadigan foydali saharlik' }
];

const IFTAR_MEALS = [
  { name: "Osh (palov) va achichuk salat (xurmo + suv bilan)", kcal: 820, cost: 42000, tip: 'Me’yorda yeyish tavsiya etiladi' },
  { name: "Mol go'shtli sho'rva, ko'katlar va non", kcal: 640, cost: 38000, tip: 'Iftorlik uchun eng yengil va foydali taom' },
  { name: 'Manti (qovoq/go‘sht) va qatiq', kcal: 760, cost: 36000, tip: 'Bug‘da pishgan, oshqozonga yengil' },
  { name: 'Sabzavotli dimlama va barra salat', kcal: 690, cost: 39000, tip: 'Vitaminlarga boy to‘yimli taom' },
  { name: "Tovuq shashlik, grechka va pomidor-bodring", kcal: 650, cost: 40000, tip: 'Yog‘siz oqsil va sabzavotlar' },
  { name: "Uyg'ur lag'mon (suyuq) va qatiq", kcal: 730, cost: 37000, tip: 'Suyuqlik va quvvatni tiklaydi' },
  { name: 'Chuchvara sho‘rva va smetana', kcal: 620, cost: 32000, tip: 'Issiq va yengil hazm bo‘ladi' },
  { name: 'Tandir somsa (2 dona) va pomidor sho‘rva', kcal: 710, cost: 30000, tip: 'Tejamkor va to‘yimli iftorlik' },
  { name: 'Dimlangan baliq, guruch va limonli salat', kcal: 610, cost: 46000, tip: 'Omega-3 va yengil oqsil' },
  { name: 'Qozon kabob (yengil porsiya) va sabzavot', kcal: 840, cost: 48000, tip: 'To‘kin dasturxon uchun' }
];

function formatUzs(amount) {
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}

function getBudgetMultiplier(budget) {
  if (budget === 'economy') return 0.78;
  if (budget === 'rich') return 1.35;
  return 1;
}

function generate30DayMeals() {
  const days = [];
  for (let d = 1; d <= 30; d += 1) {
    const sIdx = Math.floor(Math.random() * SUHOOR_MEALS.length);
    const iIdx = Math.floor(Math.random() * IFTAR_MEALS.length);
    days.push({ day: d, sIdx, iIdx });
  }
  state.meals.days = days;
  saveJSON(STORAGE_KEYS.meals, state.meals);
}

function renderMealsPlan() {
  if (!el.mealsPlanList) return;
  if (!Array.isArray(state.meals.days) || state.meals.days.length !== 30) {
    generate30DayMeals();
  }

  const people = Number(state.meals.people) || 1;
  const budget = state.meals.budget || 'standard';
  const mult = getBudgetMultiplier(budget);

  if (el.mealPeopleSelect) el.mealPeopleSelect.value = String(people);
  if (el.mealBudgetSelect) el.mealBudgetSelect.value = budget;

  let totalCost30 = 0;
  let totalKcal30 = 0;
  el.mealsPlanList.innerHTML = '';

  state.meals.days.forEach((item) => {
    const suhoor = SUHOOR_MEALS[item.sIdx % SUHOOR_MEALS.length];
    const iftar = IFTAR_MEALS[item.iIdx % IFTAR_MEALS.length];

    const sCost = suhoor.cost * people * mult;
    const iCost = iftar.cost * people * mult;
    const dayCost = sCost + iCost;
    const dayKcal = suhoor.kcal + iftar.kcal;

    totalCost30 += dayCost;
    totalKcal30 += dayKcal;

    const card = document.createElement('div');
    card.className = 'meal-day-card';
    card.innerHTML = `
      <div class="meal-day-head">
        <span class="meal-day-title">${item.day}-kun</span>
        <span class="meal-day-totals">🔥 ${dayKcal} kcal • 💰 ${formatUzs(dayCost)}</span>
      </div>
      <div class="meal-row">
        <div class="meal-row-left">
          <span>🌅 <strong>Saharlik:</strong> ${suhoor.name}</span>
          <span class="meal-row-meta">${suhoor.kcal} kcal/kishi • ${suhoor.tip}</span>
        </div>
        <span class="meal-row-price">${formatUzs(sCost)}</span>
      </div>
      <div class="meal-row">
        <div class="meal-row-left">
          <span>🌇 <strong>Iftorlik:</strong> ${iftar.name}</span>
          <span class="meal-row-meta">${iftar.kcal} kcal/kishi • ${iftar.tip}</span>
        </div>
        <span class="meal-row-price">${formatUzs(iCost)}</span>
      </div>
    `;
    el.mealsPlanList.appendChild(card);
  });

  el.mealsTotalCost.textContent = formatUzs(totalCost30);
  el.mealsAvgCost.textContent = formatUzs(totalCost30 / 30);
  el.mealsAvgKcal.textContent = `${Math.round(totalKcal30 / 30)} kcal`;
}

function initMealsPlanner() {
  renderMealsPlan();

  if (el.regenMealsBtn) {
    el.regenMealsBtn.addEventListener('click', () => {
      generate30DayMeals();
      renderMealsPlan();
      showToast('30 kunlik yangi random ovqatlar rejasi tuzildi!');
    });
  }

  if (el.mealPeopleSelect) {
    el.mealPeopleSelect.addEventListener('change', (e) => {
      state.meals.people = Number(e.target.value) || 1;
      saveJSON(STORAGE_KEYS.meals, state.meals);
      renderMealsPlan();
    });
  }

  if (el.mealBudgetSelect) {
    el.mealBudgetSelect.addEventListener('change', (e) => {
      state.meals.budget = e.target.value || 'standard';
      saveJSON(STORAGE_KEYS.meals, state.meals);
      renderMealsPlan();
    });
  }
}

// ============================================================
// 16c. SETTINGS, PWA INSTALL, 08.02 TEST & TELEGRAM LOGIN
// ============================================================
const BOT_USERNAME = 'ramazon_2027_bot';

function renderProfileView() {
  const p = state.tgProfile;
  const ok = Boolean(p && p.name);
  const open = document.getElementById('loginOpen');
  open.textContent = ok ? p.name.split(' ')[0].slice(0, 10) : 'Kirish';
  open.classList.toggle('notr', ok);
  el.loggedOutView.classList.toggle('hidden', ok);
  el.loggedInView.classList.toggle('hidden', !ok);
  el.profileStatusBadge.textContent = ok ? 'Tasdiqlangan' : 'Mehmon';
  document.getElementById('adminCard').classList.toggle('hidden', !isAdmin());
  if (!ok) return;
  el.profileName.textContent = p.name;
  el.profileUsername.textContent = [p.username && `@${p.username}`, p.id && `ID ${p.id}`, p.lang].filter(Boolean).join(', ');
  const img = document.getElementById('profilePhoto');
  img.classList.toggle('hidden', !p.photo_url);
  if (p.photo_url) img.src = p.photo_url;
  document.getElementById('ageInput').value = p.age || '';
}

function saveProfile(p) {
  state.tgProfile = p;
  store.setItem(STORAGE_KEYS.tgProfile, JSON.stringify(p));
}

function checkUrlTelegramLogin() {
  const old = state.tgProfile || {};
  try {
    const token = new URLSearchParams(window.location.search).get('tg_login');
    if (token) {
      const p = JSON.parse(decodeURIComponent(escape(atob(token))));
      if (p && p.name) saveProfile({ ...p, age: p.age || (p.id === old.id ? old.age : '') });
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
    }
    // Telegram Mini App: photo_url va language_code shu yerda keladi
    const init = new URLSearchParams(window.location.hash.slice(1)).get('tgWebAppData');
    const u = init && JSON.parse(new URLSearchParams(init).get('user'));
    if (u) {
      saveProfile({
        ...(state.tgProfile || {}), id: String(u.id), first_name: u.first_name, last_name: u.last_name || '',
        name: [u.first_name, u.last_name].filter(Boolean).join(' '), username: u.username || '',
        photo_url: u.photo_url || '', language_code: u.language_code || ''
      });
    }
  } catch {
    // noto'g'ri token
  }
}

function syncTestModeUI() {
  if (el.testModeBadge) {
    el.testModeBadge.textContent = state.settings.testFeb8 ? '08.02 TEST REJIMI' : 'Real vaqt';
    el.testModeBadge.classList.toggle('badge-gold', Boolean(state.settings.testFeb8));
  }
  if (el.testFeb8Btn) {
    el.testFeb8Btn.textContent = state.settings.testFeb8
      ? "🔄 Real vaqtga qaytish"
      : "🗓️ Vaqt va 08.02 (Dushanba) holatini tekshirish";
  }
}

const AUTH_URL = location.protocol === 'https:' && location.hostname !== 'localhost'
  ? '/api/auth' : 'https://ramazon-2027.vercel.app/api/auth';

function initLogin() {
  const $ = (id) => document.getElementById(id);
  const show = (on) => $('loginModal').classList.toggle('hidden', !on);
  $('loginOpen').onclick = () => show(true);
  $('loginClose').onclick = () => show(false);
  $('loginModal').onclick = (e) => { if (e.target === $('loginModal')) show(false); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') show(false); });
  const [idIn, codeIn, btn, msg, step] = ['idInput', 'codeInput', 'codeBtn', 'loginMsg', 'codeStep'].map($);
  el.tgLoginBtn.href = `https://t.me/${BOT_USERNAME}?start=login_web`;
  const reset = () => { step.classList.add('hidden'); codeIn.value = ''; btn.textContent = 'Kod yuborish'; };
  const say = (text, bad) => {
    msg.textContent = text;
    msg.className = bad ? 'bad' : '';
    if (!bad) return;
    $('loginBox').classList.remove('shake');
    void $('loginBox').offsetWidth; // animatsiyani qayta boshlash
    $('loginBox').classList.add('shake');
  };
  const submit = async () => {
    const id = idIn.value.trim();
    const verifying = !step.classList.contains('hidden');
    const code = codeIn.value.trim();
    if (!/^\d{5,15}$/.test(id)) return say("ID faqat raqamlardan iborat bo'ladi", true);
    if (verifying && code.length !== 8) return say("8 ta raqamni to'liq kiriting", true);
    btn.disabled = true;
    btn.classList.add('loading');
    try {
      const r = await fetch(AUTH_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(verifying ? { id, code } : { id })
      });
      const data = await r.json();
      if (!r.ok) return say(data.error, true);
      if (!verifying) {
        step.classList.remove('hidden');
        btn.textContent = 'Kirish';
        say('Kod botga yuborildi');
        codeIn.focus();
        return;
      }
      $('loginBox').classList.add('hidden');
      $('loginDone').classList.remove('hidden');
      setTimeout(() => {
        $('loginDone').classList.add('hidden');
        $('loginBox').classList.remove('hidden');
        reset();
        idIn.value = '';
        say('');
        saveProfile(data.user);
        renderProfileView();
        renderAll();
      }, 1600);
    } catch {
      say("Serverga ulanib bo'lmadi. Internetni tekshiring.", true);
    } finally {
      btn.disabled = false;
      btn.classList.remove('loading');
    }
  };
  btn.onclick = submit;
  idIn.oninput = () => { reset(); say(''); };
  [idIn, codeIn].forEach((i) => { i.onkeydown = (e) => { if (e.key === 'Enter') submit(); }; });
  codeIn.oninput = () => { codeIn.value = codeIn.value.replace(/\D/g, ''); if (codeIn.value.length === 8) submit(); };
}

function initSettingsAndLogin() {
  checkUrlTelegramLogin();
  renderProfileView();

  if (el.soundEnabledToggle) {
    el.soundEnabledToggle.checked = state.settings.soundEnabled !== false;
    el.soundEnabledToggle.addEventListener('change', (e) => {
      state.settings.soundEnabled = e.target.checked;
      saveJSON(STORAGE_KEYS.settings, state.settings);
    });
  }

  if (el.playAzonPreviewBtn) {
    el.playAzonPreviewBtn.addEventListener('click', () => {
      ensureAudioContext();
      playBeepSequence(784, 3, true);
      showToast('Ovozli signal tekshirildi');
    });
  }

  syncTestModeUI();
  if (el.testFeb8Btn) {
    el.testFeb8Btn.addEventListener('click', () => {
      if (!isAdmin()) return;
      state.settings.testFeb8 = !state.settings.testFeb8;
      saveJSON(STORAGE_KEYS.settings, state.settings);
      syncTestModeUI();
      renderAll();
      showToast(state.settings.testFeb8 ? '08.02.2027 (Dushanba) test rejimi yoqildi!' : 'Real vaqtga qaytarildi');
    });
  }

  if (el.testNotifSettingsBtn) {
    el.testNotifSettingsBtn.addEventListener('click', () => {
      ensureAudioContext();
      triggerSuhoorAlarmModal();
    });
  }

  initLogin();
  document.getElementById('ageSave').onclick = () => {
    const age = Number(document.getElementById('ageInput').value);
    if (age < 5 || age > 110) return showToast("Yoshni 5–110 oralig'ida kiriting");
    saveProfile({ ...state.tgProfile, age });
    showToast('Yosh saqlandi');
  };

  if (el.tgLogoutBtn) {
    el.tgLogoutBtn.addEventListener('click', () => {
      state.tgProfile = null;
      store.removeItem(STORAGE_KEYS.tgProfile);
      renderProfileView();
      renderAll();
      showToast('Profildan chiqildi');
    });
  }

}

// ============================================================
// 17. RENDER ALL & INIT
// ============================================================
function renderAll() {
  updateClockAndCountdown();
  renderPrayerTimes();
  renderGoals();
  renderScheduleTable();
  updateQiblaTargetDisplay();
}

function init() {
  // Har bir bo'lim alohida: bittasidagi xato taymerni to'xtatmaydi
  const safe = (fn) => { try { fn(); } catch (e) { console.error(e); } };
  safe(initCities);
  safe(updateClockAndCountdown);
  setInterval(updateClockAndCountdown, 1000);
  [initAlarmControls, initNavigation, initTasbih, initDuasCopy, initSettingsAndLogin, initQiblaControls,
    initMealsPlanner, renderAll, initExtras].forEach(safe);

  el.shareBtn.addEventListener('click', shareTodayTimes);
  el.shareHeroBtn.addEventListener('click', shareTodayTimes);
  el.nightModeBtn.addEventListener('click', enterNightMode);
  el.exitNightModeBtn.addEventListener('click', exitNightMode);
  el.compassPermBtn.addEventListener('click', () => enableCompass(false));
  el.gpsDetectBtn.addEventListener('click', () => detectGpsLocation(false));
  safe(() => detectGpsLocation(true));

  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

