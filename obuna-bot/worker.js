// Obuna boti — Cloudflare Worker versiyasi (darhol javob beradi).
// Kerakli sozlamalar: BOT_TOKEN va KARTA (Secret), DB (KV namespace), Cron: har soatda.
import { Savol } from "./savol.js";
import { Sabab } from "./sabab.js";
import { Chek, CH_NOM } from "./chek.js";
const TAKLIF_CHEGARA = 1798320513; // 24.12.2026 kechasi + 3 kun
const NARX = 200000, SINOV_KUN = 3, KUN = 30, ESLATMA_KUN = 3, IMKON_KUN = 2, DAY = 86400;
const GAME_URL = "https://safeermuhammad0310-art.github.io/Sofia/bozor-sinovi/";
// O‘yinning o‘z boti (telefon ekranidagi belgi uchun). OYIN_TOKEN (Secret) bo‘lmasa, bu qism o‘chiq turadi.
const GAME_BOT = "Bozorsinovibot";
const GAME_ORIGIN = "https://safeermuhammad0310-art.github.io";
const CORS = { "Access-Control-Allow-Origin": GAME_ORIGIN, "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "content-type", "content-type": "application/json; charset=utf-8" };

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const token = cleanToken(env.BOT_TOKEN);
    if (!token) return new Response("BOT_TOKEN sozlanmagan", { status: 500 });
    if (!env.DB) return new Response("DB (KV) ulanmagan", { status: 500 });
    const secret = await secretOf(token);
    if (url.pathname === "/setup") {
      const r = await tg(token, "setWebhook", {
        url: url.origin + "/tg", secret_token: secret, max_connections: 1,
        allowed_updates: ["message", "callback_query", "my_chat_member", "chat_member"],
      });
      return new Response(JSON.stringify(r), { headers: { "content-type": "application/json; charset=utf-8" } });
    }
    if (url.pathname === "/auth" || url.pathname === "/amal" || url.pathname === "/chek" || url.pathname === "/bot" || url.pathname === "/savol") {
      if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
      const st = (await env.DB.get("state", "json")) || { users: {} };
      let bot = await env.DB.get("botname");
      if (!bot) { const me = await tg(token, "getMe", {}); bot = me.ok ? me.result.username : ""; if (bot) await env.DB.put("botname", bot); }
      if (url.pathname === "/bot") return new Response(JSON.stringify({ bot, v: 2, oyin: !!cleanToken(env.OYIN_TOKEN) }), { headers: CORS });
      let body = {}, fayl = null, forma = null;
      try {
        if (url.pathname === "/chek") { const f = await req.formData(); fayl = f.get("rasm"); body = { initData: f.get("initData"), chipta: f.get("chipta") }; }
        else if (url.pathname === "/savol" && /multipart/.test(req.headers.get("content-type") || "")) { forma = await req.formData(); body = { initData: forma.get("initData"), chipta: forma.get("chipta"), act: forma.get("act") || "yubor" }; }
        else body = await req.json();
      } catch (e) {}
      const oyinToken = cleanToken(env.OYIN_TOKEN), init = String(body.initData || "");
      let via = "", user = await checkInitData(init, token);
      if (!user && oyinToken) { user = await checkInitData(init, oyinToken); if (user) via = "app"; }
      if (!user) return new Response(JSON.stringify({ ok: false, reason: "no_tg", bot }), { headers: CORS });
      const uid = String(user.id);
      let r = st.users && st.users[uid];
      if (!r || r.holat === "yangi") r = (await env.DB.get("t:" + uid, "json")) || (await chipta(secret, uid, body.chipta)) || r; // sinov o'yin ichida hozirgina boshlangan
      if (url.pathname === "/amal") {
        const b = await Bot(env, token);
        const j = await b.amal(user, String(body.act || ""), r).catch((e) => { console.log("Amal", e && e.stack); return { xato: 1 }; });
        await b.saveKan();
        return new Response(JSON.stringify(j), { headers: CORS });
      }
      if (url.pathname === "/chek") {
        const b = await Bot(env, token);
        const j = await b.chek(user, fayl, r).catch((e) => { console.log("Chek", e && e.stack); return { xato: 1 }; });
        return new Response(JSON.stringify(j), { headers: CORS });
      }
      let ok = user.id === st.admin || !!(r && (r.holat === "faol" || r.holat === "sinov")), reason = ok ? "" : "not_sub";
      // Sinovdagi ham, to'lagan ham kanalga kirgan bo'lishi shart: o'yin va kanal birga ochiladi (egasining qarori, 24.12.2026)
      if (ok && user.id !== st.admin && st.channel) {
        const x = await tg(token, "getChatMember", { chat_id: st.channel, user_id: user.id });
        if (x.ok ? !ichida(x.result) : /not found|PARTICIPANT_ID_INVALID/i.test(x.description || "")) { ok = false; reason = "kanal"; }
      }
      if (url.pathname === "/savol") {
        if (!ok) return new Response(JSON.stringify({ ok: 0, reason }), { headers: CORS });
        const q = (await Bot(env, token)).savol, adm = user.id === st.admin, act = String(body.act || "");
        try {
          if (act === "ovoz") {
            const o = await q.ovoz(user, body.i);
            return o ? new Response(o.body, { headers: Object.assign({}, CORS, { "content-type": o.type }) }) : new Response("{}", { status: 404, headers: CORS });
          }
          if (act === "e_ovoz") {
            const o = adm && (await q.savolOvoz(body.id, body.i));
            return o ? new Response(o.body, { headers: Object.assign({}, CORS, { "content-type": o.type }) }) : new Response("{}", { status: 404, headers: CORS });
          }
          if (act.startsWith("e_")) return new Response(JSON.stringify(adm ? await q.ega(act.slice(2), body, forma) : { xato: 1 }), { headers: CORS });
          const j = act === "yubor" && forma ? await q.yubor(user, adm, forma) : act === "qaytar" ? await q.qaytar(user, body.k) : await q.holat(user, adm, act === "och");
          return new Response(JSON.stringify(j), { headers: CORS });
        } catch (e) { console.log("Savol", e && e.stack); return new Response(JSON.stringify({ xato: 1 }), { headers: CORS }); }
      }
      const out = { ok, reason, bot, narx: som(NARX), kun: SINOV_KUN };
      if (reason === "kanal") { out.end = fmt(r.end); if (r.holat === "faol") out.tolagan = 1; }
      if (!ok) { const c = await env.DB.get("chek:" + uid, "json"); if (c) out.chek = c.rad ? "rad" : "kut"; }
      if (!ok && r && r.holat === "chiqarildi") out.eski = 1; // bepul sinovini ishlatib bo'lgan: o'yin "3 kun bepul" demaydi
      if (oyinToken) {
        out.app = GAME_BOT; out.via = via;
        // obuna botidagi biznesni o‘yin botiga ko‘chirish: tugma bosilganda bir marta yoziladi, 7 kun turadi
        const key = "car:" + user.id;
        try {
          if (ok && !via && typeof body.car === "string" && body.car.length < 30000) await env.DB.put(key, body.car, { expirationTtl: 7 * DAY });
          else if (via) { const c = await env.DB.get(key); if (c) out.car = c; }
        } catch (e) {}
      }
      return new Response(JSON.stringify(out), { headers: CORS });
    }
    // Joylashdan keyin a'zolikni to'liq tekshirish: har chaqiruvda 40 tadan (bepul rejada bitta so'rovda 50 ta chaqiruv). Faqat sonlar qaytadi.
    if (url.pathname === "/sync" && req.method === "POST") {
      if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== secret) return new Response("forbidden", { status: 403 });
      const b = await Bot(env, token);
      return new Response(JSON.stringify(await b.sync()), { headers: { "content-type": "application/json" } });
    }
    if (url.pathname === "/tg" && req.method === "POST") {
      if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== secret) return new Response("forbidden", { status: 403 });
      const upd = await req.json();
      const b = await Bot(env, token);
      try { await b.onUpdate(upd); } catch (e) { console.log("Xato", e && e.stack); }
      await b.save();
      return new Response("ok");
    }
    return new Response("Obuna bot ishlayapti ✅", { headers: { "content-type": "text/plain; charset=utf-8" } });
  },
  async scheduled(ev, env) {
    const token = cleanToken(env.BOT_TOKEN);
    if (!token || !env.DB) return;
    const b = await Bot(env, token);
    await b.check();
    await b.savolCheck().catch((e) => console.log("Savol tekshiruvi", e && e.stack));
    await b.save();
  },
};

const hex = (a) => [...a].map((x) => x.toString(16).padStart(2, "0")).join("");
// Sinov chiptasi: KV yozuvi hamma joyga yetib borguncha (1 daqiqagacha) o'yin shu imzo bilan taniydi
const chiptaYasa = async (secret, uid, end) => end + "." + hex(await hmac(secret, "sinov:" + uid + ":" + end)).slice(0, 40);
async function chipta(secret, uid, c) {
  const end = Number(String(c || "").split(".")[0]);
  return end > Date.now() / 1000 && c === (await chiptaYasa(secret, uid, end)) ? { holat: "sinov", end } : null;
}
const ichida = (m) => ["creator", "administrator", "member"].includes(m.status) || (m.status === "restricted" && m.is_member) ? 1 : 0;
async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", typeof key === "string" ? new TextEncoder().encode(key) : key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg)));
}
// Telegram Mini App initData ni tekshirish (faqat shu bot tugmasi orqali ochilganda o'tadi)
async function checkInitData(initData, token) {
  if (!initData) return null;
  const p = new URLSearchParams(initData);
  const hash = p.get("hash"); if (!hash) return null;
  p.delete("hash");
  const dcs = [...p.entries()].map(([k, v]) => k + "=" + v).sort().join("\n");
  const secret = await hmac("WebAppData", token);
  const calc = [...(await hmac(secret, dcs))].map((x) => x.toString(16).padStart(2, "0")).join("");
  if (calc !== hash) return null;
  if (Date.now() / 1000 - Number(p.get("auth_date") || 0) > 7 * DAY) return null;
  try { return JSON.parse(p.get("user")); } catch (e) { return null; }
}
function cleanToken(raw) {
  const s = String(raw || "").replace(/\s+/g, "");
  const m = s.match(/\d{6,}:[A-Za-z0-9_-]{30,}/);
  return m ? m[0] : "";
}
async function secretOf(token) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("obuna:" + token));
  return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 48);
}
async function tg(token, method, data) {
  try {
    const r = await fetch("https://api.telegram.org/bot" + token + "/" + method, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data),
    });
    return await r.json();
  } catch (e) { return { ok: false, description: String(e) }; }
}
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const now = () => Math.floor(Date.now() / 1000);
const som = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0so‘m";
function fmt(ts) {
  const d = new Date((ts + 5 * 3600) * 1000);
  const p = (x) => String(x).padStart(2, "0");
  return p(d.getUTCDate()) + "." + p(d.getUTCMonth() + 1) + "." + d.getUTCFullYear();
}
const ym = (ts) => { const d = new Date((ts + 5 * 3600) * 1000); return d.getUTCFullYear() + "-" + (d.getUTCMonth() + 1); };

async function Bot(env, token) {
  const st = (await env.DB.get("state", "json")) || { admin: null, channel: null, users: {}, payments: [] };
  const before = JSON.stringify(st);
  // Kim haqiqatan kanalda: { id: [1 yoki 0, tekshirilgan vaqti] }. Alohida kalitda turadi, asosiy ma'lumotga tegmaydi.
  const kan = (await env.DB.get("kanal", "json")) || {}, kanOldin = JSON.stringify(kan);
  const tekshirilmagan = (eski) => Object.keys(st.users).filter((id) => !kan[id] || now() - kan[id][1] > eski);
  async function kanalTekshir(nechta, eski) {
    if (!st.channel) return;
    await Promise.all(tekshirilmagan(eski).sort((a, b) => (kan[a] ? kan[a][1] : 0) - (kan[b] ? kan[b][1] : 0)).slice(0, nechta).map(async (id) => {
      const x = await tg(token, "getChatMember", { chat_id: st.channel, user_id: Number(id) });
      if (x.ok) kan[id] = [ichida(x.result), now()];
      else if (/not found|PARTICIPANT_ID_INVALID/i.test(x.description || "")) kan[id] = [0, now()]; // boshqa xatoda (masalan, limit) keyin qayta so'raladi
    }));
  }
  const KARTA = String(env.KARTA || "").trim() || "[karta raqami kiritilmagan]";
  let chaq = 0; // bitta ishga tushishda Telegram'ga 50 tagacha so'rov mumkin (bepul reja)
  const call = (m, d) => (chaq++, tg(token, m, d));
  async function send(chat, text, extra) {
    if (chat == null) return null;
    let res = null, rest = String(text);
    while (rest.length > 3900) {
      const cut = rest.lastIndexOf("\n", 3900) > 0 ? rest.lastIndexOf("\n", 3900) : 3900;
      await call("sendMessage", { chat_id: chat, text: rest.slice(0, cut), parse_mode: "HTML" });
      rest = rest.slice(cut);
    }
    res = await call("sendMessage", Object.assign({ chat_id: chat, text: rest, parse_mode: "HTML" }, extra || {}));
    return res;
  }
  const ADMIN = () => st.admin, CH = () => st.channel;

  const YORDAM = "🛠 <b>Admin buyruqlari</b>\n\n" +
    "/rahmat — obuna olganlarga boradigan rahmat videosi\n" +
    "/hisobot — qisqa hisobot: sonlar, muddati yaqinlar, to‘lamaganlar, tushum\n" +
    "/cheklar — kelgan cheklar: ko‘rish, tasdiqlash, rad etish\n" +
    "/savollar — o‘yindan kelgan savollar va javob berish\n" +
    "/royxat — faollar, sinovdagilar, to‘lamaganlar ro‘yxatlari\n" +
    "/eslatma — kimga nima eslatilgani va natijasi\n" +
    "/korish — obunachi ko‘radigan xabarlar va karta raqami\n" +
    "/qosh ID 2027-01-15 — eski obunachini qo‘shish (shu sanagacha to‘lagan)\n" +
    "/chiqar ID — obunachini kanaldan chiqarish\n\n" +
    "Yangi odamlar botda o‘zi 3 kunlik bepul sinovni boshlaydi. Chek kelganda tagidagi ✅ yoki ❌ ni bosasiz.";

  const who = (u) => esc([u.first_name, u.last_name].filter(Boolean).join(" ")) + (u.username ? " @" + esc(u.username) : "");
  function user(u) {
    const k = String(u.id);
    const rec = st.users[k] || { holat: "yangi", end: null, last_pay: null, reminded: false };
    rec.name = [u.first_name, u.last_name].filter(Boolean).join(" ");
    rec.username = u.username || "";
    st.users[k] = rec;
    return rec;
  }
  async function kick(uid) {
    await call("banChatMember", { chat_id: CH(), user_id: Number(uid) });
    await call("unbanChatMember", { chat_id: CH(), user_id: Number(uid), only_if_banned: true });
  }
  async function invite(uid, label) {
    await call("unbanChatMember", { chat_id: CH(), user_id: Number(uid), only_if_banned: true });
    return call("createChatInviteLink", { chat_id: CH(), member_limit: 1, name: label, expire_date: now() + 2 * DAY });
  }
  const km = KARTA.match(/^([\d\s-]{12,}?)\s+(\D.*)$/);
  const kartaHtml = km ? "<code>" + esc(km[1].trim()) + "</code>\n" + esc(km[2].trim()) : "<code>" + esc(KARTA) + "</code>";
  const tolov = (nega) => (nega || "Kanalda qolish") + " uchun " + som(NARX) + "ni shu kartaga o‘tkazing:\n\n💳 " + kartaHtml +
    "\n\n<i>(Karta raqami ustiga bossangiz, nusxalanadi)</i>\n\nSo‘ng to‘lov chekini (skrinshot) shu botga yuboring.";
  const SINOV_ESL = (kun) => "⏰ Bepul sinovingiz <b>" + kun + "</b> da tugaydi.\n\nShundan keyin sizda yopiladi:\n\n" +
    "🔒 <b>Yopiq kanal</b>: biznesda ishlatsa bo‘ladigan marketing usullari\n🎮 <b>Marketfather</b>: biznesingiz to‘xtab qoladi, davom ettira olmaysiz\n💬 <b>Safirga savol</b>: real biznesingiz haqida so‘raysiz, o‘zim javob beraman\n\n" +
    "🔒 Pul o‘zidan o‘zi yechilmaydi. Qolmoqchi bo‘lsangiz, o‘zingiz to‘laysiz. To‘lamasangiz, shunchaki kanaldan chiqarilasiz.\n\n" + tolov("Qolish");
  function welcome(r, uid) {
    let s;
    if ((r.holat === "faol" || r.holat === "sinov") && r.end)
      s = (r.holat === "faol" ? "✅ Obunangiz" : "🎁 Bepul sinovingiz") + " <b>" + fmt(r.end) + "</b> gacha.\n\nUzaytirish uchun:\n";
    else s = "Yopiq kanalga obuna: <b>" + som(NARX) + " / oy</b>\nPul avtomatik yechilmaydi, har oy o‘zingiz to‘laysiz.\n\n";
    if (r.holat === "chiqarildi") s = (uid && ozi(uid) ? "Obuna muddatingiz tugagan." : "Muddatingiz tugagan va to‘lov bo‘lmagani uchun yopiq kanaldan chiqarilgansiz.") + " To‘lov qilsangiz, kanalga qaytasiz va o‘yin ham to‘liq ochiladi.\n\n";
    return "👋 Assalomu alaykum!\n\n" + s + tolov(r.holat === "chiqarildi" ? "Kanalga qaytish" : r.end ? "" : "Kanalga kirish");
  }
  const OYIN = { inline_keyboard: [[{ text: "🎮 Marketfather o‘yini", web_app: { url: GAME_URL } }]] };
  // Obunasi yo'q odam: o'yin o'zi 3 vaziyatlik sinovni ochadi (/auth ok:false qaytaradi)
  const SINAB = [{ text: "🎮 O‘yinni bepul sinab ko‘rish", web_app: { url: GAME_URL } }];
  const SINOV_T = (d) => [{ text: "🎁 Kanalni " + SINOV_KUN + " kun bepul sinash", callback_data: d }];
  const oyinSinab = (uid) => send(uid, "🎮 <b>Marketfather</b> — biznesni boshqarib ko‘ring. Birinchi 3 ta vaziyat bepul." + ((st.users[String(uid)] || {}).holat === "yangi" ? "\n\nKanalni ham " + SINOV_KUN + " kun bepul sinashingiz mumkin. " + PULSIZ : ""), { reply_markup: { inline_keyboard: (st.users[String(uid)] || {}).holat === "yangi" ? [SINOV_T("sinov:" + uid), SINAB] : [SINAB] } });
  const oyinYubor = (uid) => send(uid, "🎮 <b>Marketfather</b> — biznesni boshqarib ko‘ring. O‘yin faqat obunachilar uchun ochiq:", { reply_markup: OYIN });
  async function menyuTugma() {
    if (st.oyinMenyu === GAME_URL) return;
    await call("setChatMenuButton", { menu_button: { type: "web_app", text: "🎮 O‘yin", web_app: { url: GAME_URL } } });
    await call("setMyCommands", { commands: [{ command: "start", description: "Boshlash / obuna holati" }, { command: "oyin", description: "Marketfather o‘yini" }] });
    st.oyinMenyu = GAME_URL;
  }
  // Odamlar "3 kundan keyin kartamdan yechib oladi" deb qo'rqmasin
  const PULSIZ = "🔒 <b>Hech qanday pul yechib olinmaydi</b>, karta raqamingiz ham so‘ralmaydi. 3 kundan keyin yoqsa, o‘zingiz to‘laysiz. To‘lamasangiz, shunchaki kanaldan chiqarilasiz, qarz bo‘lib qolmaysiz.".replace("3 kun", SINOV_KUN + " kun");
  const TAKLIF = "👋 Assalomu alaykum!\n\nYopiq kanalni <b>" + SINOV_KUN + " kun bepul</b> sinab ko‘ring. Keyin obuna: <b>" + som(NARX) + " / oy</b>.\n\n" + PULSIZ + "\n\nAvval o‘yinimizni bepul sinab ko‘rishingiz ham mumkin 👇";
  const trialOffer = (uid) => send(uid, TAKLIF,
    { reply_markup: { inline_keyboard: [SINOV_T("sinov:" + uid), SINAB] } });

  async function startTrial(u) {
    if (!CH()) return send(u.id, "Bot hali sozlanmagan, birozdan keyin urinib ko‘ring.");
    const r = user(u);
    if (r.holat !== "yangi") return send(u.id, "Bepul sinov faqat bir marta beriladi.\n\n" + welcome(r, String(u.id)));
    const x = await sinovBosh(u);
    if (!x) return;
    Object.assign(r, { holat: "sinov", end: x.end, reminded: false });
    await oyinYubor(u.id);
  }
  // Havola beradi va xabarlarni yuboradi. Holatni chaqirgan joy yozadi.
  async function sinovBosh(u) {
    const link = await havola(u.id, "Sinov " + u.id);
    if (!link) return null;
    const end = now() + SINOV_KUN * DAY;
    const y = await send(u.id, "🎁 Bepul sinov boshlandi!\n\nKanalga kirish havolangiz (faqat siz uchun):\n" + link +
      "\n\nSinov <b>" + fmt(end) + "</b> gacha. Tugashidan oldin eslataman.\n\n🔒 <b>Hech qanday pul yechib olinmaydi.</b> To‘lamasangiz, shunchaki kanaldan chiqarilasiz.");
    await send(ADMIN(), "🎁 Sinov boshladi: " + who(u) + " — " + fmt(end) + " gacha");
    return { link, end, yubor: !!(y && y.ok) };
  }
  // Bitta odamda bir vaqtda bitta ishlaydigan havola: yangisi berilsa, eskisi bekor bo'ladi
  async function havola(uid, label, tez) {
    const key = "lnk:" + uid, old = await env.DB.get(key, "json");
    if (old && now() - old.t < 900) return old.l;
    const l = tez ? await call("createChatInviteLink", { chat_id: CH(), member_limit: 1, name: label, expire_date: now() + 2 * DAY }) : await invite(uid, label);
    if (!l.ok) { await send(ADMIN(), "⚠️ Kanal havolasi yaratilmadi: " + esc(l.description) + "\nBot kanalda admin ekanini tekshiring."); return ""; }
    if (old) await call("revokeChatInviteLink", { chat_id: CH(), invite_link: old.l });
    await env.DB.put(key, JSON.stringify({ l: l.result.invite_link, t: now() }), { expirationTtl: 2 * DAY });
    return l.result.invite_link;
  }
  async function kanalda(uid) { // xatoda "bor" deb hisoblaymiz: odamni bekorga to'xtatmasin
    const x = await call("getChatMember", { chat_id: CH(), user_id: Number(uid) });
    if (x.ok) kan[uid] = [ichida(x.result), now()];
    else if (/not found|PARTICIPANT_ID_INVALID/i.test(x.description || "")) kan[uid] = [0, now()];
    else return true;
    return !!kan[uid][0];
  }
  // O'yin ichida boshlangan sinov alohida "t:ID" kalitida turadi; asosiy ro'yxatga shu yerda qo'shiladi
  function sinovQosh(id, x) {
    const r = st.users[id];
    if (x && (!r || r.holat === "yangi")) st.users[id] = Object.assign(r || { last_pay: null, name: "", username: "" }, x);
  }
  async function sinovOl(id) { const r = st.users[id]; if (!r || r.holat === "yangi") sinovQosh(id, await env.DB.get("t:" + id, "json")); }
  async function sinovHammasi() {
    const l = await env.DB.list({ prefix: "t:" });
    for (const k of l.keys) { const id = k.name.slice(2), r = st.users[id]; if (!r || r.holat === "yangi") sinovQosh(id, await env.DB.get(k.name, "json")); }
  }
  // O'yindagi qulf tugmalari. Asosiy ro'yxatga yozmaydi (webhook bilan to'qnashmasin).
  async function amal(u, act, r) {
    if (!CH()) return { xato: 1 };
    const uid = String(u.id), h = r ? r.holat : "yangi";
    if (act !== "tolov" && (h === "sinov" || h === "faol")) { const link = await havola(uid, "ID " + uid); return link ? { link, end: fmt(r.end) } : { xato: 1 }; }
    if (act === "sinov" && h === "yangi") {
      const x = await sinovBosh(u);
      if (!x) return { xato: 1 };
      await env.DB.put("t:" + uid, JSON.stringify({ holat: "sinov", end: x.end, reminded: false, name: [u.first_name, u.last_name].filter(Boolean).join(" "), username: u.username || "" }), { expirationTtl: (SINOV_KUN + 4) * DAY });
      return { link: x.link, end: fmt(x.end), chipta: await chiptaYasa(await secretOf(token), uid, x.end) };
    }
    return { tolov: 1, narx: som(NARX), karta: km ? km[1].trim() : KARTA, ega: km ? km[2].trim() : "" }; // o'yin ichida ko'rsatiladi, odam chiqib ketmaydi
  }
  // O'yin ichidan yuklangan chek: saqlanmaydi, to'g'ridan-to'g'ri adminga boradi
  async function chek(u, f, r) {
    if (!ADMIN() || !f || typeof f === "string" || !f.size) return { xato: 1 };
    if (f.size > 9e6) return { xato: "katta" };
    const rasm = /^image\/(jpeg|png|webp)$/.test(f.type);
    if (!rasm && !/^(application\/pdf|image\/hei[cf])$/.test(f.type)) return { xato: "tur" };
    const uid = String(u.id), key = "chek:" + uid, old = await env.DB.get(key, "json");
    if (old && !old.rad && now() - old.t < 30) return { ok: 1 };
    const cid = cheklar.yangiId(uid), d = new FormData();
    d.append("chat_id", String(ADMIN())); d.append("parse_mode", "HTML");
    d.append("caption", "🧾 <b>Chek</b> (o‘yindan): " + who(u) + "\nID: <code>" + uid + "</code>\nHolat: " + (r ? r.holat : "yangi") + (r && r.end ? "\nHozirgi tugash: " + fmt(r.end) : ""));
    d.append("reply_markup", JSON.stringify(cheklar.tugma(uid, cid)));
    d.append(rasm ? "photo" : "document", f, rasm ? "chek.jpg" : f.type === "application/pdf" ? "chek.pdf" : "chek.heic");
    const x = await (await fetch("https://api.telegram.org/bot" + token + "/" + (rasm ? "sendPhoto" : "sendDocument"), { method: "POST", body: d })).json();
    if (!x.ok) { console.log("Chek ketmadi", x.description); return { xato: 1 }; }
    await cheklar.saqla(cid, u, cheklar.fayl(x.result), 1);
    await env.DB.put(key, JSON.stringify({ t: now(), name: [u.first_name, u.last_name].filter(Boolean).join(" "), username: u.username || "" }), { expirationTtl: 14 * DAY });
    return { ok: 1 };
  }
  // To'lov tasdiqlanganda boradigan rahmat videosi: admin botga yuboradi, bu yerda faqat Telegram file_id saqlanadi
  const VIDEO = { v: ["sendVideo", "video"], a: ["sendAnimation", "animation"], d: ["sendDocument", "document"] };
  async function rahmat(uid, x, name) {
    if (!x) return;
    const [m, k] = VIDEO[x.k], y = await call(m, { chat_id: uid, [k]: x.id, caption: "🎉 " + (name && name !== "—" ? name + ", o" : "O") + "buna bo‘lganingiz uchun rahmat!" });
    if (!y.ok) console.log("Rahmat videosi ketmadi", y.description);
    return y;
  }
  async function approve(uid) {
    await sinovOl(String(uid));
    const ck = await env.DB.get("chek:" + uid, "json");
    if (!st.users[String(uid)] && ck) st.users[String(uid)] = { holat: "yangi", end: null, last_pay: null, name: ck.name, username: ck.username }; // botga /start bosmasdan o'yindan to'lagan
    const r = st.users[String(uid)];
    if (!r) return send(ADMIN(), "Bu ID topilmadi: " + uid);
    if (ck) await env.DB.delete("chek:" + uid);
    const t = now(), inCh = r.holat === "faol" || r.holat === "sinov";
    eslBelgi(uid, "tol");
    const base = inCh && r.end && r.end > t ? r.end : t;
    Object.assign(r, { holat: "faol", last_pay: t, end: base + KUN * DAY, reminded: false });
    delete r.qayt;
    const e2 = (st.esl2 || []).findLast((x) => x.id === String(uid) && x.k === "chiq"); if (e2) e2.tol = t;
    st.payments.push({ t, id: String(uid), name: r.name, sum: NARX });
    st.payments = st.payments.slice(-500);
    await rahmat(uid, st.rahmat, r.name);
    if (inCh) await send(uid, "✅ To‘lov qabul qilindi! Obunangiz <b>" + fmt(r.end) + "</b> gacha uzaytirildi.");
    else {
      const l = await havola(uid, "ID " + uid);
      if (!l) return;
      await send(uid, "✅ To‘lov qabul qilindi!\n\nKanalga kirish havolangiz (faqat siz uchun):\n" + l + "\n\nObuna <b>" + fmt(r.end) + "</b> gacha. Kanalga kirsangiz, o‘yin ham to‘liq ochiladi.");
    }
    await oyinYubor(uid);
    await send(ADMIN(), "✅ Tasdiqlandi: " + esc(r.name) + " — " + fmt(r.end) + " gacha");
  }
  // Eslatmalar jurnali: { t, id, tol: to'lagan vaqti, chiq: chiqarilgan vaqti }. Eski eslatilganlar birinchi ochilishda ko'chiriladi.
  function eslJurnal() {
    if (!st.esl) st.esl = Object.entries(st.users).filter(([, r]) => r.reminded).map(([id, r]) => ({ t: Math.min(now(), Math.max(0, (r.end || now()) - (r.last_pay ? ESLATMA_KUN * DAY : DAY))), id, ...(r.holat === "chiqarildi" ? { chiq: r.end || now() } : {}) }));
    return st.esl;
  }
  function eslBelgi(uid, k) { const e = eslJurnal().findLast((x) => x.id === String(uid)); if (e && !e.tol) { e[k] = now(); if (k === "tol") delete e.chiq; } }
  function jurnal(k, uid, y) { (st.esl2 = st.esl2 || []).push({ t: now(), id: String(uid), k, ok: y && y.ok ? 1 : 0 }); st.esl2 = st.esl2.slice(-1000); }
  function eslatmalar() {
    const dan = now() - 30 * DAY, o = { m1: [], m1t: 0, m1k: 0, m1c: 0, m2: [], m2t: 0, m2b: 0, m2n: 0, m3: [], m3i: 0, m3b: 0, m3n: 0 };
    const ism = (id, belgi) => { const r = st.users[id] || {}; return belgi + " " + esc(r.name || "—") + (r.username ? " @" + esc(r.username) : "") + " — ID <code>" + id + "</code>"; };
    for (const e of eslJurnal()) if (e.t > dan) { e.tol ? o.m1t++ : e.chiq ? o.m1c++ : o.m1k++; o.m1.push(ism(e.id, e.tol ? "✅" : e.chiq ? "🚪" : "⏳")); }
    for (const e of st.esl2 || []) if (e.t > dan) {
      if (e.k === "chiq") { e.tol ? o.m2t++ : e.ok || o.m2b++; o.m2.push(ism(e.id, e.tol ? "✅" : e.ok ? "⏳" : "🚫")); }
      else { const i = kan[e.id] && kan[e.id][0]; i ? o.m3i++ : e.ok || o.m3b++; o.m3.push(ism(e.id, i ? "✅" : e.ok ? "⏳" : "🚫")); }
    }
    for (const [id, r] of Object.entries(st.users)) { if (qaytKerak(id, r)) o.m2n++; if (taklifKerak(id, r)) o.m3n++; }
    return o;
  }
  const qaytKerak = (id, r) => ozi(id) !== "qol" && r.holat === "chiqarildi" && !r.qayt && r.end && now() - r.end >= DAY && kan[id] && !kan[id][0];
  const taklifKerak = (id, r) => ozi(id) !== "qol" && r.holat === "sinov" && !r.taklif && r.end < TAKLIF_CHEGARA && r.end - now() > 2 * 3600 && kan[id] && !kan[id][0];
  function eslHisobot() {
    const o = eslatmalar(), n = (x) => "<b>" + x + "</b>";
    return send(ADMIN(), "🔔 <b>Eslatmalar</b> (oxirgi 30 kun)\n\n" +
      "⏰ <b>To‘lovga oz qolgani eslatildi: " + o.m1.length + "</b>\n   ✅ to‘ladi: " + n(o.m1t) + "\n   ⏳ kutilmoqda: " + n(o.m1k) + "\n   🚪 to‘lamay chiqdi: " + n(o.m1c) + "\n\n" +
      "🚪 <b>Chiqarilgani eslatildi: " + o.m2.length + "</b>\n   ✅ to‘lab qaytdi: " + n(o.m2t) + "\n   ⏳ hali to‘lamagan: " + n(o.m2.length - o.m2t - o.m2b) + "\n   🚫 yetib bormadi: " + n(o.m2b) + "\n   🕙 navbatda: " + n(o.m2n) + "\n\n" +
      "📢 <b>Kanalga kirish havolasi yuborildi: " + o.m3.length + "</b>\n   ✅ kanalga kirdi: " + n(o.m3i) + "\n   ⏳ hali kirmagan: " + n(o.m3.length - o.m3i - o.m3b) + "\n   🚫 yetib bormadi: " + n(o.m3b) + "\n   🕙 navbatda: " + n(o.m3n) +
      (o.m2n || o.m3n ? "\n\n<i>Navbatdagilarga 10:00–20:00 orasida yuboriladi.</i>" : "") + "\n\nIsmlarni ko‘rish 👇",
      { reply_markup: { inline_keyboard: [[{ text: "⏰ Oz qolganlar (" + o.m1.length + ")", callback_data: "r:m1" }], [{ text: "🚪 Chiqarilganlar (" + o.m2.length + ")", callback_data: "r:m2" }], [{ text: "📢 Havola olganlar (" + o.m3.length + ")", callback_data: "r:m3" }]] } });
  }
  function guruhlar() {
    const t = now(), g = { faol: [], yaqin: [], esl: [], qarz: [], sinov: [], chiq: [] };
    for (const [id, r] of Object.entries(st.users)) {
      if (r.holat === "chiqarildi") { if (ozi(id)) continue; g.chiq.push("• " + esc(r.name) + (r.username ? " @" + esc(r.username) : "") + " — ID <code>" + id + "</code>"); continue; }
      if (!r.end) continue;
      const line = "• " + esc(r.name) + (r.username ? " @" + esc(r.username) : "") + " — " + fmt(r.end);
      if (r.reminded) g.esl.push(line + (r.holat === "sinov" ? " (sinov)" : ""));
      if (r.holat === "sinov") g.sinov.push(line);
      else if (r.holat === "faol") {
        if (r.end < t) g.qarz.push(line);
        else { g.faol.push(line); if (r.end - t <= ESLATMA_KUN * DAY) g.yaqin.push(line); }
      }
    }
    return g;
  }
  const qator = (id, r) => "• " + esc(r.name) + (r.username ? " @" + esc(r.username) : "") + " — " + (r.end ? fmt(r.end) : "sanasiz") + " — ID <code>" + id + "</code>";
  // Bot ro'yxatini kanaldagi haqiqiy odamlar bilan solishtiradi
  const ozi = (id) => { const o = st.oz && st.oz[id]; return o && !(kan[id] && kan[id][0]) ? o.k : ""; }; // "oz" | "qol" | ""
  function ketganlar(k) {
    return Object.entries(st.oz || {}).filter(([id]) => ozi(id) === k).sort((a, b) => b[1].t - a[1].t).map(([id, o]) =>
      "• " + esc(o.name || "—") + (o.username ? " @" + esc(o.username) : "") + " — " + fmt(o.t) + " da chiqqan" + (o.h === "faol" ? ", ✅ to‘lagan edi" : o.h === "sinov" ? ", 🎁 sinovda edi" : "") + " — ID <code>" + id + "</code>");
  }
  function solishtir() {
    const z = { faol: 0, sinov: 0, yoq: [], ortiqcha: [], ichki: 0 };
    for (const [id, r] of Object.entries(st.users)) {
      const k = kan[id]; if (!k) continue;
      const amalda = r.holat === "faol" || r.holat === "sinov";
      if (k[0]) { z.ichki++; if (amalda) z[r.holat]++; else z.ortiqcha.push(qator(id, r)); }
      else if (amalda && !ozi(id)) z.yoq.push(qator(id, r) + (r.holat === "sinov" ? " (sinov)" : " (faol)"));
    }
    return z;
  }
  async function kanalSoni() {
    const [c, ad] = await Promise.all([call("getChatMemberCount", { chat_id: CH() }), call("getChatAdministrators", { chat_id: CH() })]);
    return { jami: c.ok ? c.result : null, admin: ad.ok ? ad.result.filter((x) => !st.users[String(x.user.id)]).length : 0 };
  }
  async function hisobot() {
    await kanalTekshir(35, DAY);
    const t = now(), g = guruhlar(), z = solishtir(), n = await kanalSoni(), qoldi = tekshirilmagan(DAY).length;
    const begona = n.jami == null || qoldi ? 0 : Math.max(0, n.jami - n.admin - z.ichki);
    const oy = st.payments.filter((p) => ym(p.t) === ym(t));
    const eo = eslJurnal().filter((e) => ym(e.t) === ym(t)), et = eo.filter((e) => e.tol).length, ec = eo.filter((e) => e.chiq && !e.tol).length;
    return "📊 <b>Hisobot</b>\n\n" +
      "👥 <b>Kanalda jami: " + (n.jami == null ? "aniqlanmadi" : n.jami) + "</b>\n" +
      "   ✅ obunachi: <b>" + z.faol + "</b>\n" +
      "   🎁 bepul sinovda: <b>" + z.sinov + "</b>\n" +
      (z.ortiqcha.length ? "   ❗ muddati yo‘q, lekin kanalda: <b>" + z.ortiqcha.length + "</b>\n" : "") +
      (begona ? "   ❔ botda ro‘yxatdan o‘tmagan: <b>" + begona + "</b>\n" : "") +
      "   🛡 siz va botlar: <b>" + n.admin + "</b>\n\n" +
      "🚶 O‘zi chiqib ketgan: <b>" + ketganlar("oz").length + "</b>\n" +
      "❔ Havola olgan, kanalga kirmagan: <b>" + z.yoq.length + "</b>\n\n" +
      "⏰ Muddati yaqin: <b>" + g.yaqin.length + "</b>\n" +
      "🔴 To‘lamagan: <b>" + g.qarz.length + "</b>\n" +
      "🚪 Bot chiqargan: <b>" + g.chiq.length + "</b>\n\n" +
      "💰 Shu oy: " + oy.length + " ta to‘lov = <b>" + som(oy.reduce((a, p) => a + p.sum, 0)) + "</b>\n\n" +
      "🔔 <b>Shu oy eslatildi: " + eo.length + "</b>\n" +
      "   ✅ to‘ladi: <b>" + et + "</b>\n" +
      "   ⏳ kutilmoqda: <b>" + (eo.length - et - ec) + "</b>\n" +
      "   🚪 to‘lamay chiqdi: <b>" + ec + "</b>\n\n" +
      (qoldi ? "⏳ Yana " + qoldi + " kishi tekshirilmagan. Hisobotni qayta bosing.\n\n" : "") +
      "Ismlarni ko‘rish uchun 📋 Ro‘yxatlar tugmasini bosing.";
  }
  // Faqat sonlar: joylash jurnali ochiq, ism va ID chiqmasin
  async function sync() {
    await kanalTekshir(40, 600); await saveKan();
    const g = guruhlar(), z = solishtir(), n = CH() ? await kanalSoni() : {};
    return { qoldi: tekshirilmagan(600).length, kanalda: n.jami, admin: n.admin, botda: { faol: g.faol.length, sinov: g.sinov.length }, amalda: { faol: z.faol, sinov: z.sinov }, kanaldaYoq: z.yoq.length, ortiqcha: z.ortiqcha.length, savollar: await savol.sonlar() };
  }
  const ROYXAT_NOMI = { faol: "✅ Faollar", sinov: "🎁 Sinovdagilar", yaqin: "⏰ Muddati yaqinlar", esl: "🔔 Eslatilganlar", qarz: "🔴 To‘lamaganlar", chiq: "🚪 Bot chiqarganlar", m1: "⏰ To‘lovga oz qolgani eslatilgan", m2: "🚪 Chiqarilgani eslatilgan", m3: "📢 Kanalga havola yuborilgan", yoq: "❔ Kanalga kirmaganlar", oz: "🚶 O‘zi chiqib ketganlar", qol: "✋ Siz chiqarganlar", ort: "❗ Muddatsiz, kanalda" };
  const hammasi = () => { const z = solishtir(); return Object.assign(guruhlar(), { yoq: z.yoq, ort: z.ortiqcha, oz: ketganlar("oz"), qol: ketganlar("qol") }); };
  function royxatMenyu() {
    const g = hammasi();
    const b = (k) => ({ text: ROYXAT_NOMI[k] + " (" + g[k].length + ")", callback_data: "r:" + k });
    return send(ADMIN(), "📋 Qaysi ro‘yxatni ko‘rsatay?", { reply_markup: { inline_keyboard: [[b("faol"), b("sinov")], [b("yaqin"), b("esl")], [b("qarz"), b("chiq")], [b("oz"), b("qol")], [b("yoq"), b("ort")]] } });
  }
  function royxat(k) {
    const g = /^m\d$/.test(k) ? eslatmalar() : hammasi();
    if (!g[k]) return;
    return send(ADMIN(), "<b>" + ROYXAT_NOMI[k] + " (" + g[k].length + "):</b>\n\n" + (g[k].join("\n") || "Hozircha hech kim yo‘q."));
  }
  const TUGMALAR = { "📊 Hisobot": "/hisobot", "📋 Ro‘yxatlar": "/royxat", "🧾 Cheklar": "/cheklar", "🔔 Eslatmalar": "/eslatma", "❓ Savollar": "/savollar", "👀 Obunachi nima ko‘radi": "/korish", "🤝 To‘layman deganlar": "/vada", "❓ Yordam": "/yordam", "🛠 Yordam": "/yordam" };
  const KLAVIATURA = { keyboard: [[{ text: "📊 Hisobot" }, { text: "🧾 Cheklar" }], [{ text: "❓ Savollar" }, { text: "🔔 Eslatmalar" }], [{ text: "📋 Ro‘yxatlar" }, { text: "👀 Obunachi nima ko‘radi" }], [{ text: "🤝 To‘layman deganlar" }, { text: "🛠 Yordam" }]], resize_keyboard: true, is_persistent: true };
  async function adminMenyu() {
    if (st.menyu === 7) return;
    await call("setMyCommands", { scope: { type: "chat", chat_id: ADMIN() }, commands: [
      { command: "hisobot", description: "Qisqa hisobot" }, { command: "cheklar", description: "Kelgan cheklar" }, { command: "vada", description: "To‘layman deganlar" }, { command: "savollar", description: "O‘yindan kelgan savollar" }, { command: "royxat", description: "Ro‘yxatlar" }, { command: "eslatma", description: "Eslatmalar hisoboti" }, { command: "korish", description: "Obunachi nima ko‘radi" },
      { command: "qosh", description: "Eski obunachini qo‘shish: /qosh ID 2027-01-15" }, { command: "chiqar", description: "Chiqarish: /chiqar ID" } ] });
    st.menyu = 7;
    await send(ADMIN(), "👇 Pastdagi tugmalar yangilandi: 🤝 To‘layman deganlar qo‘shildi. Kim to‘layman degani va aslida nima sababdan to‘lamagani shu yerda turadi.", { reply_markup: KLAVIATURA });
  }
  async function onAdmin(m, t0) {
    await adminMenyu();
    await sinovHammasi();
    const t = TUGMALAR[t0] || t0;
    const a = t.split(/\s+/).filter(Boolean), chat = m.chat.id;
    if (await savol.adminXabar(m)) return;
    if (await sabab.adminXabar(m)) return;
    if (sabab.sinovda(chat) && !t.startsWith("/") && (await sabab.odamXabar(m))) return; // egasi obunachi bo'lib sinayapti
    const vd = m.video ? { k: "v", id: m.video.file_id } : m.animation ? { k: "a", id: m.animation.file_id } : m.document && /^video\//.test(m.document.mime_type || "") ? { k: "d", id: m.document.file_id } : null;
    if (vd) {
      st.rahmat2 = vd;
      return send(chat, "🎬 Video keldi. Uni rahmat videosi qilaymi?\n\nTo‘lovini tasdiqlagan har bir obunachiga shu video avtomatik boradi.", { reply_markup: { inline_keyboard: [[{ text: "🎉 Ha, shu bo‘lsin", callback_data: "rv:ha" }], [{ text: "Yo‘q", callback_data: "rv:yoq" }]] } });
    }
    if (a[0] === "/rahmat") {
      if (!st.rahmat) return send(chat, "Rahmat videosi hali yo‘q. Videoni shu yerga yuboring.");
      await rahmat(chat, st.rahmat, m.from.first_name);
      return send(chat, "Obunachi shuni ko‘radi 👆\nAlmashtirish uchun yangi video yuboring.", { reply_markup: { inline_keyboard: [[{ text: "🗑 O‘chirish", callback_data: "rv:ochir" }]] } });
    }
    if (a[0] === "/hisobot") return send(chat, await hisobot(), { reply_markup: { inline_keyboard: [[{ text: "❓ Bu oy kelgan savollar (" + (await savol.oySoni()) + ")", callback_data: "sv:oy" }], [{ text: sabab.belgi(), callback_data: "r:sab" }], [{ text: sabab.vadaBelgi(), callback_data: "r:vada" }]] } });
    if (a[0] === "/savollar") return savol.royxat();
    if (a[0] === "/cheklar") return cheklar.royxat();
    if (a[0] === "/vada") return sabab.vadalar(() => 44 - chaq);
    if (a[0] === "/royxat") return royxatMenyu();
    if (a[0] === "/eslatma") { await kanalTekshir(30, 3600); return eslHisobot(); }
    if (a[0] === "/oyin") return oyinYubor(chat);
    if (a[0] === "/faol") { const g = guruhlar(); return send(chat, "✅ <b>Faol obunachilar (" + g.faol.length + "):</b>\n" + (g.faol.join("\n") || "—")); }
    if (a[0] === "/sinov") { const g = guruhlar(); return send(chat, "🎁 <b>Bepul sinovda (" + g.sinov.length + "):</b>\n" + (g.sinov.join("\n") || "—")); }
    if (a[0] === "/korish") {
      await send(chat, "👀 Obunachi botga kirganda shuni ko‘radi:");
      await send(chat, TAKLIF, { reply_markup: { inline_keyboard: [SINOV_T("r:_"), SINAB] } }); // namuna: tugma hech narsa qilmaydi
      await send(chat, "Sinov tugashidan 1 kun oldin esa shu xabar boradi:\n\n" + SINOV_ESL(fmt(now() + DAY)));
      return sabab.sinabMenyu();
    }
    if (a[0] === "/qosh") {
      // Bemalol yozilgan bo'lsa ham tushunadi: "/qosh ID: 123456789 (2027-01-10)" yoki "10.01.2027"
      const rest = t.slice(5);
      const idm = rest.match(/\d{5,}/);
      let y, mo, d;
      const d1 = rest.match(/(\d{4})[-./](\d{1,2})[-./](\d{1,2})/), d2 = rest.match(/(\d{1,2})[-./](\d{1,2})[-./](\d{4})/);
      if (d1) [y, mo, d] = [+d1[1], +d1[2], +d1[3]]; else if (d2) [y, mo, d] = [+d2[3], +d2[2], +d2[1]];
      if (!idm || !y) return send(chat, "Shunday yozing:\n<code>/qosh 123456789 2027-01-15</code>\n\n(ID raqami va qachongacha to‘laganining sanasi)");
      const id = idm[0], end = Math.floor(Date.UTC(y, mo - 1, d, 18, 59) / 1000);
      const r = st.users[id] || { name: "—", username: "" };
      Object.assign(r, { holat: "faol", end, reminded: false });
      st.users[id] = r;
      return send(chat, "✅ Qo‘shildi: " + esc(r.name) + " (ID " + id + "), obunasi <b>" + fmt(end) + "</b> gacha");
    }
    if (a[0] === "/chiqar") {
      const idm = t.match(/\d{5,}/);
      if (!idm) return send(chat, "Shunday yozing:\n<code>/chiqar 123456789</code>");
      await kick(idm[0]);
      const cr = st.users[idm[0]];
      if (cr) cr.holat = "chiqarildi";
      (st.oz = st.oz || {})[idm[0]] = { t: now(), k: "qol", name: cr ? cr.name : "", username: cr ? cr.username : "", h: cr ? cr.holat : "", end: cr ? cr.end : null };
      return send(chat, "🚪 Chiqarildi: ID " + idm[0]);
    }
    return send(chat, YORDAM, { reply_markup: KLAVIATURA });
  }

  const cheklar = Chek({ DB: env.DB, st, admin: ADMIN, send, call, esc, now, som, fmt, ym });
  const savol = Savol({ env, token, oyinToken: cleanToken(env.OYIN_TOKEN), admin: st.admin, send, call, tg, esc, now, who, OYIN, KLAV: KLAVIATURA, ism: (u) => [u.first_name, u.last_name].filter(Boolean).join(" ") });
  const sabab = Sabab({ st, admin: st.admin, send, call, esc, now, DAY, ozi, havola, eslBelgi, tolov: () => tolov("Kanalga qaytish"), OYIN, fmt, kan, kanalda, chekBor: (id) => env.DB.get("chek:" + id) });
  const savolCheck = () => savol.tekshir(() => 44 - chaq); // bitta ishga tushishda 50 so'rovdan oshmasin

  async function onUpdate(u) {
    if (u.my_chat_member) {
      const m = u.my_chat_member;
      if (m.chat.type === "channel" && m.new_chat_member.status === "administrator") {
        st.channel = m.chat.id;
        if (!st.admin) st.admin = m.from.id;
        await send(ADMIN(), "✅ Kanal ulandi: <b>" + esc(m.chat.title) + "</b>\nSiz bot egasisiz.\n\n" + YORDAM, { reply_markup: KLAVIATURA });
      }
      return;
    }
    if (u.chat_member) { // kimdir kanalga kirdi yoki chiqdi
      const m = u.chat_member;
      if (m.chat.id !== CH()) return;
      const x = m.new_chat_member.user, id = String(x.id), endi = ichida(m.new_chat_member), oldin = m.old_chat_member ? ichida(m.old_chat_member) : 0;
      kan[id] = [endi, now()];
      await sinovOl(id);
      st.oz = st.oz || {};
      if (endi) { if (st.users[id]) st.users[id].kg = now(); delete st.oz[id]; if (!oldin) await sabab.kirdi(id); } // qaytib kirdi
      else if (oldin && !x.is_bot && m.from && !m.from.is_bot) { // k: "oz" — o'zi chiqdi, "qol" — admin qo'lda chiqardi (bot chiqarsa yozilmaydi)
        const r = st.users[id];
        st.oz[id] = { t: now(), k: m.from.id === x.id ? "oz" : "qol", name: [x.first_name, x.last_name].filter(Boolean).join(" "), username: x.username || "", h: r ? r.holat : "", end: r ? r.end : null };
      }
      // o'zi chiqib ketdi (bot yoki admin chiqargan bo'lsa, from boshqa odam bo'ladi va xabar kerak emas)
      if (oldin && !endi && m.from && m.from.id === x.id && !x.is_bot) {
        const r = st.users[id];
        const holat = !r ? "botda ro‘yxatdan o‘tmagan" : r.holat === "faol" ? "✅ obunachi, " + fmt(r.end) + " gacha to‘lagan" : r.holat === "sinov" ? "🎁 bepul sinovda, " + fmt(r.end) + " gacha" : "obunasi yo‘q";
        const n = await call("getChatMemberCount", { chat_id: CH() });
        await send(ADMIN(), "🚶 <b>Kanaldan chiqib ketdi:</b> " + who(x) + "\nHolati: " + holat + "\nID: <code>" + id + "</code>" + (n.ok ? "\n\nKanalda qoldi: <b>" + n.result + "</b>" : ""));
      }
      return;
    }
    if (u.callback_query) {
      const q = u.callback_query, data = q.data || "";
      await call("answerCallbackQuery", { callback_query_id: q.id });
      if (data === "r:sab") { if (q.from.id === ADMIN()) await sabab.hisobot(() => 44 - chaq); return; }
      if (data === "r:vada") { if (q.from.id === ADMIN()) await sabab.vadalar(() => 44 - chaq); return; }
      if (data.startsWith("r:")) { if (q.from.id === ADMIN()) await royxat(data.slice(2)); return; }
      if (data.startsWith("ch:")) { if (q.from.id === ADMIN()) await cheklar.bosildi(data); return; }
      if (data.startsWith("sv:")) { if (q.from.id === ADMIN()) await savol.tugmaBosildi(data); return; }
      if (q.message) await call("editMessageReplyMarkup", { chat_id: q.message.chat.id, message_id: q.message.message_id, reply_markup: { inline_keyboard: [] } });
      if (data.startsWith("sb:")) { if (q.from.id !== ADMIN()) await sinovOl(String(q.from.id)); return sabab.tugma(q.from, data.slice(3)); }
      if (data.startsWith("sinov:")) { await sinovOl(String(q.from.id)); return startTrial(q.from); }
      if (q.from.id !== ADMIN()) return;
      const [act, uid, cid] = data.split(":");
      if (act === "rv") {
        if (uid === "ochir") { delete st.rahmat; return send(ADMIN(), "🗑 Rahmat videosi o‘chirildi."); }
        const y = st.rahmat2; delete st.rahmat2;
        if (uid !== "ha" || !y) return send(ADMIN(), "Mayli, hech narsa o‘zgarmadi.");
        st.rahmat = y;
        return send(ADMIN(), "✅ Tayyor! Endi to‘lovini tasdiqlagan har bir odamga shu video boradi.\n\nQanday ko‘rinishini tekshirish: /rahmat");
      }
      const ck = act === "ok" || act === "no" ? await cheklar.top(uid, cid) : null;
      if (ck && ck.h !== "kut") return send(ADMIN(), "Bu chek allaqachon ko‘rilgan: " + CH_NOM[ck.h] + ". Qayta hisoblanmadi."); // ikki joydan bosilsa, obuna ikki marta uzaymasin
      if (act === "ok") { await cheklar.belgila(ck, "ok"); return approve(uid); }
      if (act === "no") {
        await cheklar.belgila(ck, "rad");
        if (await env.DB.get("chek:" + uid)) await env.DB.put("chek:" + uid, JSON.stringify({ t: now(), rad: 1 }), { expirationTtl: 3 * DAY });
        await send(uid, "❌ Chekingiz tasdiqlanmadi. Savolingiz bo‘lsa, admin bilan bog‘laning.");
        return send(ADMIN(), "❌ Rad etildi: ID " + uid);
      }
      return;
    }
    const m = u.message;
    if (!m || m.chat.type !== "private") return;
    await menyuTugma();
    const uid = m.from.id, t = (m.text || "").trim();
    if (uid === ADMIN()) return onAdmin(m, t);
    await sinovOl(String(uid));
    if (m.photo || m.document) {
      if (!ADMIN()) return send(uid, "Bot hali sozlanmagan.");
      const r = user(m.from);
      if (r.sab) { r.sab.ts = now(); delete r.sab.va; } // chek keldi: "nega to'lamadingiz" so'ralmaydi
      const cid = cheklar.yangiId(uid);
      await cheklar.saqla(cid, m.from, cheklar.fayl(m));
      await call("copyMessage", {
        chat_id: ADMIN(), from_chat_id: uid, message_id: m.message_id, parse_mode: "HTML",
        caption: "🧾 <b>Chek</b>: " + who(m.from) + "\nID: <code>" + uid + "</code>\nHolat: " + r.holat + (r.end ? "\nHozirgi tugash: " + fmt(r.end) : ""),
        reply_markup: cheklar.tugma(uid, cid),
      });
      return send(uid, "🕐 Chekingiz qabul qilindi, tez orada tekshiriladi.");
    }
    if (await sabab.odamXabar(m)) return;
    const isNew = !st.users[String(uid)];
    const r = user(m.from);
    const azo = r.holat === "faol" || r.holat === "sinov";
    if (azo && CH() && !(await kanalda(String(uid)))) {
      const link = await havola(uid, "ID " + uid);
      if (link) return send(uid, "📢 " + (r.holat === "faol" ? "Obunangiz" : "Bepul sinovingiz") + " <b>" + fmt(r.end) + "</b> gacha ochiq, lekin kanalga hali kirmagansiz.\n\nKanalga kiring" + ", shunda o‘yin ham to‘liq ochiladi" + " 👇",
        { reply_markup: { inline_keyboard: [[{ text: "📢 Kanalga kirish", url: link }], OYIN.inline_keyboard[0]] } });
    }
    if ((t === "/oyin" || t === "/start oyin") && azo) return oyinYubor(uid);
    if (t === "/oyin" && !isNew) return oyinSinab(uid);
    if (r.holat === "yangi") await trialOffer(uid);
    else await send(uid, welcome(r, String(uid)), { reply_markup: azo ? OYIN : { inline_keyboard: [SINAB] } });
    if (isNew) await send(ADMIN(), "👤 Botga yangi odam kirdi: " + who(m.from) + "\nID: <code>" + uid + "</code>");
  }

  const QAYT = (uid) => "👋 Assalomu alaykum!\n\n" + (ozi(uid) ? "Yopiq kanaldagi muddatingiz tugagan." : "Obuna muddatingiz tugagani va to‘lov qilinmagani uchun yopiq kanaldan chiqarilgansiz.") + "\n\nTo‘lov qilsangiz, sizni kanalga qaytaramiz, o‘yin ham to‘liq ochiladi.\n\n" + tolov("Kanalga qaytish");
  async function check() {
    if (!CH()) return;
    if (ADMIN()) await adminMenyu(); // yangi tugma qo'shilsa, egasiga o'zi chiqadi
    await sinovHammasi();
    eslJurnal();
    const t = now(), rep = [];
    let ish = 0;
    for (const [uid, r] of Object.entries(st.users)) {
      if (ish >= 10) break; // qolganlari keyingi soatda (bepul rejadagi cheklov)
      if (!r.end || (r.holat !== "sinov" && r.holat !== "faol")) continue;
      const remindAt = r.holat === "sinov" ? DAY : ESLATMA_KUN * DAY;
      const grace = r.holat === "sinov" ? 0 : IMKON_KUN * DAY;
      if (r.end - t <= remindAt && r.end > t && !r.reminded && !(r.sab && r.sab.kun && kan[uid] && !kan[uid][0])) { // qo'shimcha kun olib kirmaganga to'lov emas, "kirmadingiz" turtkisi boradi
        await send(uid, r.holat === "sinov" ? SINOV_ESL(fmt(r.end)) : "⏰ Obunangiz <b>" + fmt(r.end) + "</b> da tugaydi.\n\n" + tolov());
        r.reminded = true; ish++;
        eslJurnal().push({ t, id: String(uid) }); st.esl = st.esl.slice(-1000);
        rep.push("⏰ Eslatildi: " + esc(r.name));
      }
      if (t - r.end > grace) {
        const was = r.holat, yoq = ozi(uid) || (kan[uid] && !kan[uid][0]); // muddati tugaganda kanalda yo'q edi
        if (!r.kg && kan[uid]) r.kg = ozi(uid) || kan[uid][0] ? t : 0; // kanalga kirgan-kirmagani hisobot uchun saqlanadi
        await kick(uid);
        r.holat = "chiqarildi"; ish++;
        eslBelgi(uid, "chiq");
        r.qayt = t; // quyidagi xabarning o'zi bir martalik eslatma
        const sq = was === "sinov" && !r.sab; // birinchi marta sinovdan chiqqan: avval sababini so'raymiz, to'lov tugma ortida
        const kx = was === "sinov" && r.sab && r.sab.kun && !r.sab.yak ? await sabab.yakun(uid, r) : sq ? await sabab.sora(uid, r, "Bepul sinov tugadi" + (yoq ? "." : " va kanaldan chiqarildingiz.")) : await send(uid, (was === "sinov" ? "Bepul sinov tugadi" : "Obunangiz muddati tugadi") +
          (yoq ? "." : " va kanaldan chiqarildingiz.") + " To‘lov qilsangiz, sizni kanalga qaytaramiz.\n\n" + tolov("Kanalga qaytish"));
        jurnal("chiq", uid, kx);
        rep.push((yoq ? "⌛ Muddati tugadi (kanalda yo‘q edi): " : "🚪 Chiqarildi: ") + esc(r.name));
      }
    }
    // Chiqarilganlarga BIR MARTA eslatma: faqat kunduzi (10:00–20:00), kanalda yo'qligi aniq bo'lsa, chiqarilganidan kamida 1 kun keyin
    const soat = Math.floor((t + 5 * 3600) / 3600) % 24;
    let qayt = 0, taklif = 0;
    const so = soat >= 10 && soat < 22 ? await sabab.navbat(() => 40 - chaq) : 0; // oldin chiqarilganlarga bir martalik savol (egasi 24.12.2026 da so'ragan)
    if (so) rep.push("🗣 \"Nega qolmadingiz?\" savoli yuborildi: " + so + " ta");
    const dv = soat >= 10 && soat < 22 ? await sabab.davom(() => 40 - chaq) : 0;
    if (dv) rep.push("🗣 Aniq sababini so‘rab, qayta yozildi: " + dv + " ta");
    // Bir martalik taklif: 24.12.2026 gacha sinov boshlab, kanalga kirmay qolganlar (egasi 24.12.2026 da so'ragan). Muddati yaqinlar birinchi.
    if (soat >= 10 && soat < 20) {
      const navbat = Object.entries(st.users).filter(([id, r]) => taklifKerak(id, r)).sort((a, b) => a[1].end - b[1].end);
      for (const [uid, r] of navbat) {
        if (chaq > 40) break;
        if (await kanalda(uid)) continue;
        const link = await havola(uid, "ID " + uid, 1);
        if (!link) break;
        const y = await send(uid, "👋 Assalomu alaykum!\n\nBepul sinovingiz hali ochiq: <b>" + fmt(r.end) + "</b> gacha. Lekin hozir kanalda emassiz.\n\nMana kanalga kirish havolangiz (faqat siz uchun). Kirsangiz, o‘yin ham to‘liq ochiladi 👇",
          { reply_markup: { inline_keyboard: [[{ text: "📢 Kanalga kirish", url: link }]] } });
        if (y && !y.ok && ![400, 403].includes(y.error_code)) break;
        r.taklif = t; jurnal("kanal", uid, y);
        if (y && y.ok) taklif++;
      }
    }
    if (taklif) rep.push("📢 Kanalga kirmaganlarga havola yuborildi: " + taklif + " ta");
    if (soat >= 10 && soat < 20) for (const [uid, r] of Object.entries(st.users)) {
      if (ish >= 10 || chaq > 42) break;
      if (!qaytKerak(uid, r)) continue;
      const y = await send(uid, QAYT(uid));
      ish++;
      if (y && !y.ok && ![400, 403].includes(y.error_code)) continue; // vaqtinchalik xato: keyin qayta urinadi
      r.qayt = t; jurnal("chiq", uid, y);
      if (y && y.ok) qayt++;
    }
    if (qayt) rep.push("🔔 Chiqarilganlarga to‘lov eslatildi: " + qayt + " ta");
    await kanalTekshir(Math.max(0, Math.min(30, 46 - chaq)), DAY);
    if (rep.length) await send(ADMIN(), "📋 <b>Bot xabari</b>\n" + rep.join("\n"));
  }

  async function saveKan() { const s = JSON.stringify(kan); if (s !== kanOldin) await env.DB.put("kanal", s); }
  async function save() {
    await saveKan();
    const s = JSON.stringify(st);
    if (s !== before) await env.DB.put("state", s);
  }
  return { onUpdate, check, savol, savolCheck, save, saveKan, sync, amal, chek };
}
