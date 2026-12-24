// "Safirga savol": o'yinchi 1 mlrd o'yin puliga o'yin ichida haqiqiy biznesi haqida savol beradi, egasi botda yozma yoki ovozli javob beradi.
// KV: "sv:ID" savolning o'zi (qisqa ma'lumoti metadata'da, ro'yxat uchun), "svu:ODAM" uning oxirgi savoli, "svm:XABAR" adminga borgan xabar qaysi savolniki.
export const SQ = { NARX: 1000, HAFTA: 5, KUN: 3, MATN: 700, JAVOB: 5 };
const DAY = 86400, SAQLA = 120 * DAY, OYLAR = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const mah = (t) => new Date((t + 5 * 3600) * 1000);
export const oyi = (t) => mah(t).getUTCFullYear() + "-" + (mah(t).getUTCMonth() + 1);
export const haftaBoshi = (t) => { const d = Math.floor((t + 5 * 3600) / DAY); return (d - ((d + 3) % 7)) * DAY - 5 * 3600; };

// b: { env, token, oyinToken, admin, send, call, esc, now, ism(u), OYIN }
export function Savol(b) {
  const { env, token, esc, now, send, call } = b, DB = env.DB;
  const ol = (id) => DB.get("sv:" + id, "json");
  const meta = (s) => ({ t: s.t, h: s.h, n: s.ism.slice(0, 40), b: s.biz.slice(0, 40), a: s.adm ? 1 : 0, e: s.esl || 0 });
  const yoz = (s) => DB.put("sv:" + s.id, JSON.stringify(s), { expirationTtl: SAQLA, metadata: meta(s) });
  const xabarBelgi = (m, id) => DB.put("svm:" + m, id, { expirationTtl: 60 * DAY });
  const end = (s) => s.t + SQ.KUN * DAY;
  const holati = (s) => (s.h === "kut" && now() > end(s) ? "qaytdi" : s.h); // soatlik tekshiruv kechiksa ham muddat aniq
  async function hammasi() {
    const L = []; let cursor;
    do { const r = await DB.list({ prefix: "sv:", cursor }); for (const k of r.keys) L.push(Object.assign({ id: k.name.slice(3) }, k.metadata)); cursor = r.list_complete ? null : r.cursor; } while (cursor);
    return L.sort((x, y) => y.t - x.t);
  }
  const haftada = (L) => L.filter((x) => !x.a && x.h !== "qaytdi" && x.t >= haftaBoshi(now())).length;
  const korin = (s) => s && { id: s.id, n: s.n, h: holati(s), t: s.t, end: end(s), biz: s.biz, gap: s.gap, ovoz: s.ovoz ? 1 : 0, olindi: s.olindi ? 1 : 0, j: (s.j || []).map((x) => (x.k === "t" ? { k: "t", m: x.m } : { k: "o", d: x.d })) };
  const oxirgi = async (uid) => { const p = await DB.get("svu:" + uid, "json"); return p ? ol(p.id) : null; };
  // shu oyda javob olgan yoki kutayotgan bo'lsa, yangi savol keyingi oyda. Puli qaytgan savol hisobga kirmaydi
  const band = (s, adm) => !!s && (holati(s) === "kut" || (!adm && holati(s) !== "qaytdi" && oyi(s.t) === oyi(now())));

  const tugma = (id, kut) => ({ inline_keyboard: [[{ text: "✍️ Javob berish", callback_data: "sv:yoz:" + id }]].concat(kut ? [[{ text: "↩️ Javobsiz qoldirib, pulini qaytarish", callback_data: "sv:rad:" + id }]] : []) });
  function matn(s, sar) {
    const h = holati(s), q = Math.max(0, Math.ceil((end(s) - now()) / 3600));
    return (sar || "❓ <b>Savol</b>") + "\n" + s.kim + "\n\n🏪 <b>" + esc(s.biz) + "</b>\n" + (s.gap ? "\n❗ " + esc(s.gap) + "\n" : "") + (s.sina ? "\n🔁 <i>Sinab ko‘rgani:</i> " + esc(s.sina) + "\n" : "") + (s.ovoz ? "\n🎙 Savol ovozli xabarda.\n" : "") +
      "\n" + (s.ruxsat ? "✅ Ismini aytmay kontentga ishlatsangiz bo‘ladi" : "🚫 Kontentga ishlatishga rozi emas") +
      "\n" + (h === "kut" ? "⏳ Javobga " + (q > 24 ? Math.floor(q / 24) + " kun " + (q % 24) + " soat" : q + " soat") + " qoldi" : h === "javob" ? "✅ Javob berilgan" : "↩️ Puli qaytarilgan");
  }
  async function ovozYubor(chat, s) {
    const x = await call(s.ovoz.k === "v" ? "sendVoice" : "sendDocument", { chat_id: chat, [s.ovoz.k === "v" ? "voice" : "document"]: s.ovoz.id });
    if (x.ok) await xabarBelgi(x.result.message_id, s.id);
  }
  async function korsat(s, sar) {
    const x = await send(b.admin, matn(s, sar), { reply_markup: tugma(s.id, holati(s) === "kut") });
    if (x && x.ok) await xabarBelgi(x.result.message_id, s.id);
    return x;
  }
  // O'yinchiga qisqa xabar: obuna botidan, u yerda /start bosmagan bo'lsa o'yin botidan
  async function xabar(uid, t) {
    const d = { reply_markup: b.OYIN }, x = await send(uid, t, d);
    if (x && x.ok) return true;
    if (!b.oyinToken) return false;
    const y = await b.tg(b.oyinToken, "sendMessage", Object.assign({ chat_id: uid, text: t, parse_mode: "HTML" }, d));
    return !!y.ok;
  }

  /* ---------- O'YINDAN ---------- */
  async function holat(u, adm, toliq) {
    const s = await oxirgi(u.id), o = { ok: 1, narx: SQ.NARX, savol: korin(s) || 0, band: band(s, adm) ? 1 : 0, admin: adm ? 1 : 0 };
    if (adm) o.kut = (await hammasi()).filter((x) => hol(x) === "kut").length;
    if (toliq) o.joy = adm ? SQ.HAFTA : Math.max(0, SQ.HAFTA - haftada(await hammasi()));
    return o;
  }
  const toza = (x) => String(x || "").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, SQ.MATN);
  async function yubor(u, adm, f) {
    const nonce = String(f.get("nonce") || "").slice(0, 40), biz = toza(f.get("biz")).slice(0, 120), gap = toza(f.get("gap")), sina = toza(f.get("sina")), ov = f.get("ovoz");
    const p = await DB.get("svu:" + u.id, "json");
    if (p && nonce && p.n === nonce) return { ok: 1, savol: korin(await ol(p.id)) }; // internet uzilib qayta yuborilgan: ikkinchi savol ochilmaydi
    const bor = ov && typeof ov !== "string" && ov.size > 0;
    if (!b.admin || !nonce) return { xato: 1 };
    if (biz.length < 2 || (!bor && gap.length < 10)) return { xato: "qisqa" };
    if (bor && (ov.size > 3e6 || !/^audio\/mpeg/.test(ov.type))) return { xato: "ovoz" };
    if (band(p ? await ol(p.id) : null, adm)) return { xato: "oy" };
    if (!adm && haftada(await hammasi()) >= SQ.HAFTA) return { xato: "hafta" };
    const t = now(), s = { id: u.id + "-" + t.toString(36), uid: u.id, t, n: nonce, h: "kut", ism: b.ism(u) || "Ismsiz", kim: b.who(u), biz, gap, sina, ruxsat: f.get("ruxsat") === "1" ? 1 : 0, adm: adm ? 1 : 0, j: [] };
    if (bor) {
      let x;
      for (const [k, m] of [["voice", "sendVoice"], ["document", "sendDocument"]]) {
        const d = new FormData(); d.append("chat_id", String(b.admin)); d.append(k, ov, "savol.mp3");
        x = await (await fetch("https://api.telegram.org/bot" + token + "/" + m, { method: "POST", body: d })).json();
        if (x.ok) { const r = x.result; s.ovoz = r.voice ? { k: "v", id: r.voice.file_id } : { k: "d", id: (r.document || r.audio).file_id }; await xabarBelgi(r.message_id, s.id); break; }
      }
      if (!s.ovoz) { console.log("Savol ovozi ketmadi", x && x.description); return { xato: 1 }; }
    }
    const y = await korsat(s, "❓ <b>O‘yindan yangi savol</b>" + (adm ? " (sizning sinovingiz)" : ""));
    if (!y || !y.ok) return { xato: 1 };
    await yoz(s);
    await DB.put("svu:" + u.id, JSON.stringify({ id: s.id, n: nonce }), { expirationTtl: SAQLA });
    return { ok: 1, savol: korin(s) };
  }
  // Puli qaytgan savol: bir marta va faqat bitta telefonga. Javob yo'lda yo'qolsa, o'sha telefon qayta so'rasa bo'ladi
  async function qaytar(u, k) {
    const s = await oxirgi(u.id); k = String(k || "").slice(0, 40);
    if (!s || !k || holati(s) !== "qaytdi" || (s.olindi && s.olindi !== k)) return { xato: 1 };
    if (!s.olindi) { s.h = "qaytdi"; s.olindi = k; await yoz(s); }
    return { ok: 1, id: s.id, narx: s.adm ? 0 : SQ.NARX };
  }
  async function ovoz(u, i) {
    const s = await oxirgi(u.id), x = s && s.j && s.j[Number(i)];
    return x && x.k === "o" ? fayl(x) : null;
  }
  async function fayl(x) {
    const f = await call("getFile", { file_id: x.id });
    if (!f.ok) return null;
    const r = await fetch("https://api.telegram.org/file/bot" + token + "/" + f.result.file_path);
    return r.ok ? { body: r.body, type: x.m || "audio/ogg" } : null;
  }

  /* ---------- BOTDA (faqat admin) ---------- */
  const OYDA = (L) => L.filter((x) => oyi(x.t) === oyi(now()));
  const hol = (x) => (x.h === "kut" && now() > x.t + SQ.KUN * DAY ? "qaytdi" : x.h);
  async function sonlar() { const L = await hammasi(), n = (k, a) => L.filter((x) => hol(x) === k && !x.a === !a).length; return { kut: n("kut"), javob: n("javob"), qaytdi: n("qaytdi"), sinov: L.filter((x) => x.a).length }; }
  async function oySoni() { return OYDA(await hammasi()).length; }
  async function royxat() {
    const L = await hammasi(), O = OYDA(L), n = (k) => O.filter((x) => hol(x) === k).length;
    const K = L.filter((x) => hol(x) === "kut").reverse(), R = K.concat(O.filter((x) => hol(x) !== "kut")).slice(0, 40);
    const B = { kut: "⏳", javob: "✅", qaytdi: "↩️" };
    return send(b.admin, "❓ <b>Bu oy kelgan savollar: " + O.length + "</b> (" + OYLAR[mah(now()).getUTCMonth()] + ")\n\n⏳ javob kutmoqda: <b>" + K.length + "</b>\n✅ javob berilgan: <b>" + n("javob") + "</b>\n↩️ puli qaytarilgan: <b>" + n("qaytdi") + "</b>\n\nShu hafta: <b>" + haftada(L) + "/" + SQ.HAFTA + "</b> savol" + (R.length ? "\n\nO‘qish va javob berish uchun ismni bosing 👇" : "\n\nHozircha savol yo‘q."),
      R.length ? { reply_markup: { inline_keyboard: R.map((x) => [{ text: B[hol(x)] + " " + x.n + " · " + x.b, callback_data: "sv:och:" + x.id }]) } } : {});
  }
  async function tugmaBosildi(data) {
    const [, act, id] = data.split(":");
    if (act === "oy") return royxat();
    const s = await ol(id);
    if (!s) return send(b.admin, "Bu savol topilmadi.");
    if (act === "och") {
      await korsat(s);
      if (s.ovoz) await ovozYubor(b.admin, s);
      for (const x of s.j) if (x.k === "t") await send(b.admin, "💬 <b>Javobingiz:</b>\n" + esc(x.m)); else await call("sendVoice", { chat_id: b.admin, voice: x.id, caption: "💬 Javobingiz" });
      return;
    }
    if (act === "yoz") {
      const x = await send(b.admin, "✍️ <b>" + esc(s.ism) + "</b> (" + esc(s.biz) + ") uchun javob.\n\nShu xabarga javob qilib yozing yoki ovozli xabar yuboring:", { reply_markup: { force_reply: true, input_field_placeholder: "Javobingiz…" } });
      if (x && x.ok) await xabarBelgi(x.result.message_id, id);
      return;
    }
    if (act === "rad") {
      if (holati(s) !== "kut") return send(b.admin, "Bu savol allaqachon yopilgan.");
      await rad(s);
      return send(b.admin, "↩️ Savol yopildi, o‘yin puli o‘yinchiga qaytadi.");
    }
  }
  async function javobBer(s, j) {
    const birinchi = !s.j.length;
    s.j.push(j);
    if (!s.olindi) s.h = "javob"; // muddati o'tgan bo'lsa ham, puli hali olinmagan bo'lsa, javob hisobga o'tadi
    await yoz(s);
    return xabar(s.uid, birinchi ? "💬 <b>Safir savolingizga javob berdi!</b>\n\nJavobni o‘yin ichida " + (j.k === "o" ? "eshitasiz" : "o‘qiysiz") + " 👇" : "💬 Safir javobiga yana qo‘shimcha qildi 👇");
  }
  async function rad(s) {
    s.h = "qaytdi"; await yoz(s);
    await xabar(s.uid, "↩️ Safir bu savolingizga javob bera olmadi. 1 mlrd o‘yin pulingiz qaytadi: o‘yinni oching.");
  }
  /* ---------- EGASI O'YIN ICHIDA ---------- */
  const toliqKorin = (s) => Object.assign(korin(s), { ism: s.ism, gap: s.gap, sina: s.sina, ruxsat: s.ruxsat, a: s.adm });
  async function ega(act, body, f) {
    if (act === "royxat") return { ok: 1, L: (await hammasi()).slice(0, 60).map((x) => ({ id: x.id, n: x.n, b: x.b, t: x.t, h: hol(x), a: x.a })) };
    const id = String((f ? f.get("id") : body.id) || "").slice(0, 60), s = id && (await ol(id));
    if (!s) return { xato: "yoq" };
    if (act === "bitta") return { ok: 1, s: toliqKorin(s) };
    if (act === "rad") { if (holati(s) !== "kut") return { xato: "yopiq" }; await rad(s); return { ok: 1, s: toliqKorin(s) }; }
    if (act !== "javob") return { xato: 1 };
    if (s.j.length >= SQ.JAVOB) return { xato: "kop" };
    const ov = f && f.get("ovoz"), m = String((f ? f.get("m") : body.m) || "").trim().slice(0, 4000);
    let j;
    if (ov && typeof ov !== "string" && ov.size) {
      if (ov.size > 3e6 || !/^audio\/mpeg/.test(ov.type)) return { xato: "ovoz" };
      const d = new FormData(); d.append("chat_id", String(b.admin)); d.append("caption", ("💬 O‘yindan bergan javobingiz: " + s.ism).slice(0, 900)); d.append("voice", ov, "javob.mp3");
      const x = await (await fetch("https://api.telegram.org/bot" + token + "/sendVoice", { method: "POST", body: d })).json(), v = x.ok && (x.result.voice || x.result.audio || x.result.document);
      if (!v) { console.log("Javob ovozi ketmadi", x.description); return { xato: 1 }; }
      j = { k: "o", id: v.file_id, d: v.duration || Number(f.get("d")) || 0, m: "audio/mpeg" };
    } else if (m) j = { k: "t", m };
    else return { xato: "bosh" };
    const y = await javobBer(s, j);
    return { ok: 1, bordi: y ? 1 : 0, s: toliqKorin(s) };
  }
  async function savolOvoz(id, i) { // i yo'q: savolning o'zi, bor: egasining javobi
    const s = await ol(String(id || "").slice(0, 60)), x = s && (i == null ? s.ovoz && { id: s.ovoz.id, m: "audio/mpeg" } : s.j[Number(i)]);
    return x && x.id ? fayl(x) : null;
  }
  // true: xabar savolga javob edi va shu yerda ishlandi
  async function adminXabar(m) {
    const r = m.reply_to_message && (await DB.get("svm:" + m.reply_to_message.message_id));
    if (!r) return false;
    const s = await ol(r), chat = m.chat.id;
    if (!s) { await send(chat, "Bu savol topilmadi."); return true; }
    const j = m.voice ? { k: "o", id: m.voice.file_id, d: m.voice.duration, m: m.voice.mime_type } : m.text ? { k: "t", m: m.text.slice(0, 4000) } : null;
    if (!j) { await send(chat, "Javobni matn yoki ovozli xabar qilib yuboring."); return true; }
    if (s.j.length >= SQ.JAVOB) { await send(chat, "Bu savolga " + SQ.JAVOB + " ta javob yuborilgan, boshqa qo‘shib bo‘lmaydi."); return true; }
    const y = await javobBer(s, j);
    await send(chat, "✅ Javob yuborildi: " + esc(s.ism) + (y ? "" : "\n(Botda unga xabar bormadi, lekin javobni o‘yinga kirganda ko‘radi.)"), { reply_markup: b.KLAV });
    return true;
  }
  // Har soatda: 1 kun qolganda egasiga eslatadi, 3 kun o'tsa pulni qaytaradi
  async function tekshir(chegara) {
    const L = (await hammasi()).filter((x) => x.h === "kut"), t = now(), yaqin = [];
    for (const x of L) {
      if (chegara() <= 0) break;
      const q = x.t + SQ.KUN * DAY - t;
      if (q > DAY || (q > 0 && x.e)) continue;
      const s = await ol(x.id);
      if (!s || s.h !== "kut") continue;
      if (q > 0) { s.esl = 1; await yoz(s); yaqin.push(s); continue; }
      s.h = "qaytdi"; await yoz(s);
      await xabar(s.uid, "↩️ Safir savolingizga 3 kun ichida javob bera olmadi. 1 mlrd o‘yin pulingiz qaytadi: o‘yinni oching.");
      await send(b.admin, "⌛ Javob muddati o‘tdi: " + esc(s.ism) + " · " + esc(s.biz) + ". O‘yin puli qaytarildi.", { reply_markup: tugma(s.id) });
    }
    if (yaqin.length) await send(b.admin, "⏰ <b>" + yaqin.length + " ta savolga javob berishga 1 kundan kam qoldi</b>", { reply_markup: { inline_keyboard: yaqin.map((s) => [{ text: "⏳ " + s.ism.slice(0, 40) + " · " + s.biz.slice(0, 40), callback_data: "sv:och:" + s.id }]) } });
  }
  return { sonlar, ega, savolOvoz, holat, yubor, qaytar, ovoz, royxat, oySoni, tugmaBosildi, adminXabar, tekshir };
}
