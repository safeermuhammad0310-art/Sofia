// "🧾 Cheklar": har bir chek alohida saqlanadi, egasi istalgan payt ochib ko'radi, tasdiqlaydi yoki rad etadi.
// KV: "ckl:ID" = { id, uid, t, n, u, k: "p" rasm | "d" fayl | "", f: file_id, h: kut|ok|rad|yop, y: o'yindan, ht }. Qisqa ma'lumoti metadata'da.
const DAY = 86400, SAQLA = 400 * DAY;
export const CH_BELGI = { kut: "⏳", ok: "✅", rad: "❌", yop: "🗑" }, CH_NOM = { kut: "tekshirish kutmoqda", ok: "tasdiqlangan", rad: "rad etilgan", yop: "xabarsiz yopilgan" };
export function Chek(b) {
  const { DB, st, send, call, esc, now, som, fmt, ym } = b;
  const ol = (id) => DB.get("ckl:" + id, "json");
  const yoz = (c) => DB.put("ckl:" + c.id, JSON.stringify(c), { expirationTtl: SAQLA, metadata: { uid: c.uid, t: c.t, n: c.n.slice(0, 40), h: c.h } });
  async function hammasi() {
    const L = []; let cursor;
    do { const r = await DB.list({ prefix: "ckl:", cursor }); for (const k of r.keys) L.push(Object.assign({ id: k.name.slice(4) }, k.metadata)); cursor = r.list_complete ? null : r.cursor; } while (cursor);
    return L.sort((x, y) => y.t - x.t);
  }
  const yangiId = (uid) => uid + "-" + Date.now().toString(36);
  const tugma = (uid, id) => ({ inline_keyboard: [[{ text: "✅ Tasdiqlash", callback_data: "ok:" + uid + ":" + id }, { text: "❌ Rad etish", callback_data: "no:" + uid + ":" + id }]] });
  const saqla = (id, u, f, y) => yoz({ id, uid: String(u.id), t: now(), n: [u.first_name, u.last_name].filter(Boolean).join(" ") || "Ismsiz", u: u.username || "", k: f ? f.k : "", f: f ? f.id : "", h: "kut", y: y ? 1 : 0 });
  const fayl = (m) => (m.photo ? { k: "p", id: m.photo[m.photo.length - 1].file_id } : m.document ? { k: "d", id: m.document.file_id } : null);
  // Tugma bosilganda: eski xabarlarda chek raqami yo'q, unda shu odamning oxirgi kutayotgan cheki
  async function top(uid, id) {
    if (id) return ol(id);
    const x = (await hammasi()).find((c) => c.uid === String(uid) && c.h === "kut");
    return x ? ol(x.id) : null;
  }
  async function belgila(c, h) { if (c) { c.h = h; c.ht = now(); await yoz(c); } }
  // Bo'lim ochilguncha kelgan, hali ko'rilmagan o'yin cheklari: rasmi saqlanmagan, lekin ro'yxatda tursin
  async function eskilar(L) {
    const r = await DB.list({ prefix: "chek:" });
    for (const k of r.keys) {
      const uid = k.name.slice(5), o = await DB.get(k.name, "json");
      if (!o || o.rad || L.some((c) => c.uid === uid && c.t >= o.t - 60)) continue;
      const c = { id: uid + "-e" + o.t.toString(36), uid, t: o.t, n: o.name || "Ismsiz", u: o.username || "", k: "", f: "", h: "kut", y: 1 };
      await yoz(c); L.push(c);
    }
    return L.sort((x, y) => y.t - x.t);
  }
  const vaqt = (t) => { const d = new Date((t + 5 * 3600) * 1000), p = (x) => String(x).padStart(2, "0"); return fmt(t).slice(0, 5) + " " + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()); };
  const SAHIFA = 20;
  async function royxat(sah) {
    const L = await eskilar(await hammasi()), oy = L.filter((c) => ym(c.t) === ym(now())), n = (A, h) => A.filter((c) => c.h === h).length;
    const P = st.payments.filter((p) => ym(p.t) === ym(now()));
    const T = L.filter((c) => c.h === "kut").reverse().concat(L.filter((c) => c.h !== "kut")), s = Math.max(0, Number(sah) || 0), Q = T.slice(s * SAHIFA, (s + 1) * SAHIFA);
    const eng = L.length ? Math.min(...L.map((c) => c.t)) : Infinity, eski = P.filter((p) => p.t < eng && !L.some((c) => c.uid === p.id && c.h === "ok" && Math.abs((c.ht || c.t) - p.t) < 60));
    const kn = [];
    if (s) kn.push({ text: "‹ Oldingilari", callback_data: "ch:r:" + (s - 1) });
    if ((s + 1) * SAHIFA < T.length) kn.push({ text: "Keyingilari ›", callback_data: "ch:r:" + (s + 1) });
    return send(b.admin(), "🧾 <b>Cheklar</b>\n\n⏳ Tekshirish kutmoqda: <b>" + n(L, "kut") + "</b>\n\n<b>Shu oy:</b>\n✅ tasdiqlangan: <b>" + n(oy, "ok") + "</b>\n❌ rad etilgan: <b>" + n(oy, "rad") + "</b>\n💰 Jami to‘lov: <b>" + P.length + " ta = " + som(P.reduce((a, p) => a + p.sum, 0)) + "</b>" +
      (eski.length ? "\n\n<b>Cheki saqlanmagan oldingi to‘lovlar:</b>\n" + eski.map((p) => "✅ " + esc(p.name || "—") + ", " + vaqt(p.t)).join("\n") : "") +
      (Q.length ? "\n\nChekni ko‘rish uchun ismni bosing 👇" : "\n\nHozircha chek yo‘q. Yangi kelgan har bir chek shu yerda saqlanadi."),
      Q.length ? { reply_markup: { inline_keyboard: Q.map((c) => [{ text: CH_BELGI[c.h] + " " + c.n + " · " + vaqt(c.t), callback_data: "ch:o:" + c.id }]).concat(kn.length ? [kn] : []) } } : {});
  }
  async function och(id) {
    const c = await ol(id);
    if (!c) return send(b.admin(), "Bu chek topilmadi.");
    const r = st.users[c.uid], t = "🧾 <b>Chek</b>" + (c.y ? " (o‘yindan)" : "") + "\n" + esc(c.n) + (c.u ? " @" + esc(c.u) : "") + "\nID: <code>" + c.uid + "</code>\nKelgan: " + vaqt(c.t) + "\n" + CH_BELGI[c.h] + " " + CH_NOM[c.h] + (c.ht ? " (" + vaqt(c.ht) + ")" : "") + (r && r.end ? "\nObuna: " + fmt(r.end) + (r.end < now() ? " da tugagan" : " gacha") : "");
    const km = c.h === "kut" ? { reply_markup: { inline_keyboard: tugma(c.uid, c.id).inline_keyboard.concat([[{ text: "🗑 Xabarsiz yopish (takror yoki chek emas)", callback_data: "ch:y:" + c.id }]]) } } : {};
    if (c.f) {
      const y = await call(c.k === "p" ? "sendPhoto" : "sendDocument", Object.assign({ chat_id: b.admin(), [c.k === "p" ? "photo" : "document"]: c.f, caption: t, parse_mode: "HTML" }, km));
      if (y.ok) return y;
    }
    return send(b.admin(), t + "\n\n<i>Rasmi bu bo‘limda saqlanmagan, yuqoridagi yozishmadan qarang.</i>", km);
  }
  async function bosildi(data) {
    const [, a, id] = data.split(":");
    if (a === "r") return royxat(id);
    if (a === "o") return och(id);
    if (a === "y") {
      const c = await ol(id);
      if (!c || c.h !== "kut") return send(b.admin(), "Bu chek allaqachon yopilgan.");
      await belgila(c, "yop");
      return send(b.admin(), "🗑 Yopildi: " + esc(c.n) + ". Unga xabar bormadi.");
    }
  }
  return { yangiId, tugma, saqla, fayl, top, belgila, royxat, bosildi };
}
