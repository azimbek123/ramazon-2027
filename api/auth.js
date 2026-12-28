// Vercel funksiyasi: botga 8 xonali kod yuboradi va uni tekshiradi (bazasiz).
// Vercel → Settings → Environment Variables: BOT_TOKEN
const crypto = require('crypto');
const SLOT = 5 * 60 * 1000;

const codeFor = (id, slot) => String(
  crypto.createHmac('sha256', process.env.BOT_TOKEN).update(`${id}:${slot}`).digest().readUInt32BE(0) % 1e8
).padStart(8, '0');

async function tg(method, body) {
  const r = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  return r.json();
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  const fail = (status, error) => res.status(status).json({ error });
  if (req.method !== 'POST') return fail(405, 'POST kerak');
  if (!process.env.BOT_TOKEN) return fail(500, "Serverda BOT_TOKEN yo'q");

  const { id, code } = req.body || {};
  if (!/^\d{5,15}$/.test(String(id))) return fail(400, "ID noto'g'ri");
  const now = Math.floor(Date.now() / SLOT);

  if (!code) {
    const sent = await tg('sendMessage', {
      chat_id: id, parse_mode: 'HTML',
      text: `🔐 Ramazon 2027 saytiga kirish kodi:\n\n<code>${codeFor(id, now)}</code>\n\n5–10 daqiqa amal qiladi. Siz so'ramagan bo'lsangiz, e'tibor bermang.`
    });
    return sent.ok ? res.status(200).json({ ok: true }) : fail(400, 'Avval botga /start bosing');
  }

  const given = Buffer.from(String(code));
  const valid = [now, now - 1].some((s) => given.length === 8 && crypto.timingSafeEqual(given, Buffer.from(codeFor(id, s))));
  if (!valid) return fail(401, "Kod noto'g'ri yoki eskirgan");
  const u = (await tg('getChat', { chat_id: id })).result || {};
  return res.status(200).json({
    user: {
      id: String(id), first_name: u.first_name || '', last_name: u.last_name || '', username: u.username || '',
      name: [u.first_name, u.last_name].filter(Boolean).join(' ') || 'Foydalanuvchi'
    }
  });
};
