'use strict';
// Til, shrift, budilnik ohanglari, kunlik reja, retseptlar, profil (app.js dan keyin yuklanadi)
// Har bir qadam: bir vaqtda chalinadigan chastotalar (Hz); [] = pauza
const MELODIES = {
  tong: { name: 'Mayin tonggi kuy', wave: 'sine', step: 1.1, attack: 0.35, len: 2,
    notes: [[262, 330, 392], [220, 262, 330], [175, 262, 349], [196, 294, 392]] },
  qongiroq: { name: "Sokin qo'ng'iroq", wave: 'sine', step: 0.9, attack: 0.02, len: 2.2, rise: true, bell: true,
    notes: [[523], [659], [784], [1047], [784]] },
  sharq: { name: 'Sharqona ohista ohang', wave: 'triangle', step: 0.45, attack: 0.06, len: 1.8,
    notes: [[294], [311], [370], [392], [440], [466], [440], [392], [370], [311], [294]] },
  klassik: { name: "Klassik uyg'otkich", wave: 'square', step: 0.18, attack: 0.01, len: 0.8, vol: 0.09,
    notes: [[880], [880], [880], [880], [], [], [880], [880], [880], [880]] }
};
let melodyOut = null;
function stopMelody() {
  if (melodyOut) melodyOut.disconnect();
  melodyOut = null;
}
function playMelody(key) {
  stopMelody();
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const m = MELODIES[key] || MELODIES.tong;
  melodyOut = ctx.createGain();
  melodyOut.connect(ctx.destination);
  m.notes.forEach((chord, i) => {
    const s = ctx.currentTime + 0.05 + i * m.step;
    const end = s + m.step * m.len;
    const peak = ((m.vol || 0.22) * (m.rise ? (i + 1) / m.notes.length : 1)) / (chord.length || 1);
    chord.flatMap((f) => (m.bell ? [[f, 1], [f * 2.76, 0.25]] : [[f, 1]])).forEach(([f, k]) => {
      const o = ctx.createOscillator();
      const gn = ctx.createGain();
      o.type = m.wave;
      o.frequency.value = f;
      gn.gain.setValueAtTime(0.0001, s);
      gn.gain.exponentialRampToValueAtTime(peak * k, s + m.attack);
      gn.gain.exponentialRampToValueAtTime(0.0001, end);
      o.connect(gn).connect(melodyOut);
      o.start(s);
      o.stop(end + 0.05);
    });
  });
}

// Nomi | vaqti | masalliqlar | tayyorlanishi
const RECIPES = {
  s: `Sutli suli bo'tqasi|15|suli, sut, banan, asal, yong'oq|Sutni qaynatib, sulini soling va 7 daqiqa pishiring. Ustiga banan, asal va yong'oq qo'shing.
Sabzavotli omlet|12|3 tuxum, pomidor, bulg'or qalampiri, ko'kat|Sabzavotni ozgina yog'da yumshating. Ko'pirtirilgan tuxumni quyib, qopqoq ostida pishiring.
Tvorog va mevalar|5|tvorog, qatiq, xurmo, olma|Tvorogni qatiq bilan aralashtiring. To'g'ralgan xurmo va olma qo'shing.
Grechka va tovuq|30|grechka, tovuq filesi, bodring|Grechkani suvda 20 daqiqa pishiring. Tuzsizroq qaynatilgan tovuq va bodring bilan torting.
Sutli guruch|30|guruch, sut, suv, sariyog'|Guruchni suvda yumshating, sut quying. Quyulguncha past olovda pishirib, sariyog' soling.
Qatiqli ko'kat salat|10|qatiq, bodring, ukrop, qora non|Bodring va ko'katni mayda to'g'rang. Qatiqqa aralashtirib, non bilan yeng.`,
  i: `Mol go'shtli sho'rva|90|go'sht, kartoshka, sabzi, piyoz|Go'shtni past olovda 1 soat qaynating. Sabzavot qo'shib, yana 30 daqiqa pishiring.
Yasmiq sho'rva|35|yasmiq, sabzi, piyoz, limon|Piyoz va sabzini qovurib, yasmiq hamda suv soling. 25 daqiqadan keyin ezib, limon qo'shing.
Toshkent palovi|80|guruch, go'sht, sabzi, piyoz, zira|Go'sht, piyoz va sabzidan zirvak qiling. Guruch solib, suvi tortilgach 25 daqiqa dimlang.
Dimlama|60|go'sht, karam, kartoshka, pomidor|Masalliqlarni qozonga qatlam qilib tering. Qopqog'ini yopib, past olovda 50 daqiqa dimlang.
Uy lag'moni|60|lag'mon, go'sht, qalampir, sarimsoq|Go'sht va sabzavotdan qayla tayyorlang. Qaynatilgan lag'monga quyib torting.
Limonli baliq|30|baliq filesi, limon, ko'kat, guruch|Baliqqa tuz va limon surting. 200°C pechda 20 daqiqa pishirib, guruch bilan bering.`
};
function renderRecipes(k) {
  document.querySelectorAll('[data-meal]').forEach((b) => b.classList.toggle('active', b.dataset.meal === k));
  document.getElementById('recipeList').innerHTML = RECIPES[k].split('\n').map((l) => {
    const [n, m, ing, how] = l.split('|');
    return `<article class="recipe"><h3>${n}</h3><span class="muted">${m} daqiqa</span><p><b>Masalliqlar</b>: ${ing}</p><p>${how}</p></article>`;
  }).join('');
}

function initPlanner() {
  const KEY = 'ramazon2027_tasks';
  let all = {};
  try { all = JSON.parse(store.getItem(KEY)) || {}; } catch { /* buzilgan ma'lumot */ }
  const list = document.getElementById('taskList');
  const input = document.getElementById('taskInput');
  const today = () => toLocalDateStr(getEffectiveNow());
  const save = () => store.setItem(KEY, JSON.stringify(all));
  const draw = () => {
    list.innerHTML = '';
    (all[today()] || []).forEach((task, i) => {
      const li = document.createElement('li');
      li.className = `task ${task.done ? 'done' : ''}`;
      li.innerHTML = '<input type="checkbox"><input class="task-text notr" maxlength="120"><button type="button" class="btn btn-outline btn-sm" aria-label="O\'chirish">✕</button>';
      const [check, text, del] = li.children;
      check.checked = task.done;
      text.value = task.text;
      check.onchange = () => { task.done = check.checked; save(); draw(); };
      text.onchange = () => { task.text = text.value.trim() || task.text; save(); draw(); };
      del.onclick = () => { all[today()].splice(i, 1); save(); draw(); };
      list.appendChild(li);
    });
  };
  const add = () => {
    const text = input.value.trim();
    if (!text) return;
    (all[today()] = all[today()] || []).push({ text, done: false });
    input.value = '';
    save();
    draw();
  };
  document.getElementById('taskAdd').onclick = add;
  input.onkeydown = (e) => { if (e.key === 'Enter') add(); };
  draw();
}

function initLanguage() {
  const sel = document.getElementById('langSelect');
  Object.entries(I18N.LANGS).forEach(([k, v]) => sel.add(new Option(v, k)));
  let lang = store.getItem('ramazon2027_lang') || (state.tgProfile && state.tgProfile.lang) || 'uz';
  if (!I18N.LANGS[lang]) lang = 'uz';
  const skip = (n) => !n.parentElement || n.parentElement.closest('script,style,[lang="ar"],.notr,#langSelect');
  const one = (n) => {
    if (skip(n)) return;
    if (n.nodeValue !== n._t) n._o = n.nodeValue;
    n._t = I18N.t(n._o, lang);
    if (n.nodeValue !== n._t) n.nodeValue = n._t;
  };
  const walk = (root) => {
    if (root.nodeType === 3) return one(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) one(w.currentNode);
  };
  const apply = () => {
    document.documentElement.lang = lang === 'kr' || lang === 'ar' ? 'uz' : lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    walk(document.body);
    document.querySelectorAll('[placeholder]').forEach((e) => {
      e.dataset.ph = e.dataset.ph || e.placeholder;
      e.placeholder = I18N.t(e.dataset.ph, lang);
    });
  };
  sel.value = lang;
  sel.onchange = () => { lang = sel.value; store.setItem('ramazon2027_lang', lang); apply(); };
  new MutationObserver((ms) => ms.forEach((m) => (m.type === 'characterData' ? one(m.target) : m.addedNodes.forEach(walk))))
    .observe(document.body, { subtree: true, childList: true, characterData: true });
  apply();
}

function initFontSize() {
  const sizes = [0.9, 1, 1.15, 1.3];
  let i = Number(store.getItem('ramazon2027_font') ?? (state.settings.largeFont ? 2 : 1));
  const apply = () => {
    i = Math.max(0, Math.min(3, i));
    document.querySelectorAll('.app-header,.toolbar,.city-bar,.ramadan-banner,.main-content,.modal-card').forEach((e) => { e.style.zoom = sizes[i]; });
    store.setItem('ramazon2027_font', i);
  };
  document.querySelectorAll('[data-font]').forEach((b) => {
    b.onclick = () => { i = b.dataset.font === '0' ? 1 : i + Number(b.dataset.font); apply(); };
  });
  apply();
}

function initExtras() {
  const sel = document.getElementById('melodySelect');
  Object.entries(MELODIES).forEach(([k, m]) => sel.add(new Option(m.name, k)));
  const box = document.getElementById('melodyList');
  const choose = (k) => {
    state.alarm.melody = k;
    saveJSON(STORAGE_KEYS.alarm, state.alarm);
    sel.value = k;
    box.querySelector(`input[value="${k}"]`).checked = true;
  };
  Object.entries(MELODIES).forEach(([k, m]) => {
    const row = document.createElement('div');
    row.className = 'melody';
    row.innerHTML = `<label><input type="radio" name="melody" value="${k}"><span>${m.name}</span></label><button type="button" class="btn btn-gold btn-sm">Tinglab ko'rish</button><button type="button" class="btn btn-outline btn-sm">To'xtatish</button>`;
    const [play, stop] = row.querySelectorAll('button');
    play.onclick = () => playMelody(k);
    stop.onclick = stopMelody;
    row.querySelector('input').onchange = () => choose(k);
    box.appendChild(row);
  });
  choose(MELODIES[state.alarm.melody] ? state.alarm.melody : 'tong');
  sel.onchange = () => { choose(sel.value); playMelody(sel.value); };
  document.getElementById('melodyPlay').onclick = () => playMelody(sel.value);
  document.getElementById('alarmStopBtn').onclick = () => {
    stopRepeatingAlarm();
    el.alarmModal.classList.add('hidden');
  };
  document.querySelectorAll('[data-meal]').forEach((b) => { b.onclick = () => renderRecipes(b.dataset.meal); });
  renderRecipes('s');
  initPlanner();
  initFontSize();
  initLanguage();
}
