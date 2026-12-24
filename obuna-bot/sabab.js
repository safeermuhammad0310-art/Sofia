// "Nega qolmadingiz?" — sinovdan keyin qolmaganlardan sababini so'rash.
// r.sab = { t: so'ralgan vaqti, ok: yetib bordimi, j: tugma, x: [o'z so'zlari], kun: 2 kun berilganmi, yoz: oxirgi suhbat vaqti }
const J = {
  ulgur: "🕐 Kirib ko‘rishga ulgurmadim",
  foyda: "🤷 Menga foydasi tegmadi",
  qimmat: "💸 Narxi qimmat",
  keyin: "⏳ Keyinroq to‘layman",
};
const QOSHIMCHA_KUN = 2, SUHBAT_KUN = 14, XABAR_MAX = 20;

export function Sabab(b) {
  const { st, send, call, esc, now, DAY } = b;
  const SAVOL = "Safir bilmoqchi: bepul sinovdan keyin <b>nega kanalda qolmadingiz?</b>\n\nRostini ayting, xafa bo‘lmaydi. Tugmani bosing yoki o‘z so‘zingiz bilan shu yerga yozib yuboring, ovozli xabar ham bo‘ladi 👇";
  const MATN = (bosh) => (bosh ? bosh : "👋 Assalomu alaykum!") + "\n\n" + SAVOL;
  // "k" — egasiga namuna: tugmalar hech narsa qilmaydi
  const TUGMALAR = (k) => ({ inline_keyboard: Object.entries(J).map(([a, t]) => [{ text: t, callback_data: "sb:" + (k || a) }])
    .concat([[{ text: "✍️ O‘zim yozaman", callback_data: "sb:" + (k || "oz") }], [{ text: "💳 To‘lab qaytaman", callback_data: "sb:" + (k || "tolov") }]]) });
  const kim = (id, r) => "<b>" + esc(r.name || "—") + "</b>" + (r.username ? " @" + esc(r.username) : "") + "\nID: <code>" + id + "</code>";
  const xabarBer = (id, r, t) => send(b.admin, "🗣 " + kim(id, r) + "\n\n" + t + "\n\n<i>Javob berish uchun shu xabarga “Ответить” qilib yozing, bot unga yetkazadi.</i>");

  async function sora(uid, r, bosh) {
    const y = await send(uid, MATN(bosh), { reply_markup: TUGMALAR() });
    if (y && !y.ok && ![400, 403].includes(y.error_code)) return y; // vaqtinchalik xato: navbat keyin qayta yuboradi
    r.sab = { t: now(), ok: y && y.ok ? 1 : 0 };
    return y;
  }
  const kerak = (id, r) => r.holat === "chiqarildi" && !r.sab && !r.last_pay && !b.ozi(id);
  async function navbat(joy) {
    let n = 0;
    for (const [uid, r] of Object.entries(st.users)) {
      if (joy() <= 0) break;
      if (!kerak(uid, r)) continue;
      const y = await sora(uid, r);
      if (y && y.error_code === 429) break;
      if (y && y.ok) n++;
    }
    return n;
  }
  async function tugma(u, k) {
    const id = String(u.id), r = st.users[id];
    if (k === "k" || !r || !r.sab) return;
    if (r.holat !== "chiqarildi") return send(id, "Sizda kanal hozir ochiq ✅");
    if (k === "tolov") { await send(id, b.tolov()); return xabarBer(id, r, "💳 To‘lab qaytmoqchi, karta raqami yuborildi."); }
    r.sab.yoz = now();
    if (k === "oz") return send(id, "✍️ Yozing, Safirning o‘zi o‘qiydi. Ovozli xabar ham yuborsangiz bo‘ladi 👇");
    if (!J[k]) return;
    r.sab.j = k;
    if (k === "ulgur") {
      if (r.sab.kun) return send(id, "Qo‘shimcha kunlar bir marta beriladi.\n\n" + b.tolov());
      const link = await b.havola(id, "Qo'shimcha " + id);
      if (!link) return send(id, "Hozir havola yaratib bo‘lmadi. Safirga xabar berildi, birozdan keyin yozadi.");
      const end = now() + QOSHIMCHA_KUN * DAY;
      Object.assign(r, { holat: "sinov", end, reminded: false, taklif: now() }); delete r.qayt;
      r.sab.kun = 1;
      await send(id, "Tushunarli, unda yana <b>" + QOSHIMCHA_KUN + " kun bepul</b> ochib berdim: <b>" + b.fmt(end) + "</b> gacha.\n\nKirib, bitta materialni oching va biznesingizda sinab ko‘ring 👇",
        { reply_markup: { inline_keyboard: [[{ text: "📢 Kanalga kirish", url: link }]] } });
      return xabarBer(id, r, "Javobi: " + J[k] + "\n🎁 Yana " + QOSHIMCHA_KUN + " kun ochildi (" + b.fmt(end) + " gacha).");
    }
    if (k === "foyda") await send(id, "Rostini aytganingiz uchun rahmat 🙏\n\nSizga aynan nima kerak edi? Bir gapda yozib yuboring, Safirning o‘zi o‘qiydi 👇");
    if (k === "qimmat") await send(id, "Rostini aytganingiz uchun rahmat 🙏\n\nSizga qancha bo‘lsa to‘g‘ri kelardi? Yozib yuboring, Safirning o‘zi o‘qiydi 👇");
    if (k === "keyin") await send(id, "Xo‘p, shoshilmang 🙏 Tayyor bo‘lganingizda chekni shu yerga yuborasiz.\n\n" + b.tolov());
    return xabarBer(id, r, "Javobi: " + J[k]);
  }
  // true: odam savolga o'z so'zi bilan javob berdi
  async function odamXabar(m) {
    const id = String(m.from.id), r = st.users[id], t = (m.text || "").trim();
    if (!r || !r.sab || !b.admin || (!t && !m.voice) || t.startsWith("/")) return false;
    const s = r.sab, ochiq = s.yoz && now() - s.yoz < SUHBAT_KUN * DAY;
    if (!ochiq && !(r.holat === "chiqarildi" && now() - s.t < SUHBAT_KUN * DAY)) return false;
    s.x = s.x || [];
    if (s.x.length >= XABAR_MAX) return false;
    const birinchi = !s.x.length;
    s.x.push(t ? t.slice(0, 300) : "🎤 ovozli xabar"); s.yoz = now();
    const bosh = s.j ? "Oldingi javobi: " + J[s.j] + "\n\n" : "";
    if (t) await xabarBer(id, r, bosh + "✍️ O‘zi yozdi:\n" + esc(t.slice(0, 3000)));
    else { await xabarBer(id, r, bosh + "🎤 Ovozli javob yubordi 👇"); await call("copyMessage", { chat_id: b.admin, from_chat_id: m.chat.id, message_id: m.message_id }); }
    if (birinchi) await send(id, "Rahmat! Xabaringiz Safirning o‘ziga yetib bordi 🙏");
    return true;
  }
  // Egasi "🗣" xabariga javob qilib yozsa, o'sha odamga boradi
  async function adminXabar(m) {
    const q = m.reply_to_message, mt = q && q.from && q.from.is_bot && (q.text || "");
    const id = mt && mt.startsWith("🗣") && (mt.match(/\nID: (\d+)/) || [])[1];
    if (!id) return false;
    if (!m.text && !m.voice) { await send(m.chat.id, "Javobni matn yoki ovozli xabar qilib yuboring."); return true; }
    let y;
    if (m.text) y = await send(id, "💬 <b>Safirdan javob:</b>\n\n" + esc(m.text));
    else { y = await send(id, "💬 <b>Safirdan ovozli javob</b> 👇"); if (y && y.ok) y = await call("copyMessage", { chat_id: id, from_chat_id: m.chat.id, message_id: m.message_id }); }
    const r = st.users[id];
    if (y && y.ok && r && r.sab) r.sab.yoz = now();
    await send(m.chat.id, y && y.ok ? "✅ Yetkazildi: " + esc(r ? r.name : id) : "🚫 Yetib bormadi (botni to‘xtatgan bo‘lishi mumkin).");
    return true;
  }
  const hammasi = () => Object.entries(st.users).filter(([, r]) => r.sab);
  const javobli = (r) => !!(r.sab.j || (r.sab.x && r.sab.x.length));
  const belgi = () => { const a = hammasi(); return "🗣 Nega qolmadi (" + a.filter(([, r]) => javobli(r)).length + " / " + a.length + ")"; };
  function hisobot() {
    const a = hammasi(), n = (f) => a.filter(([, r]) => f(r.sab)).length, kut = Object.entries(st.users).filter(([id, r]) => kerak(id, r)).length;
    const yozgan = a.filter(([, r]) => r.sab.x && r.sab.x.length).slice(-25);
    return send(b.admin, "🗣 <b>Nega qolmadi?</b>\n\nSo‘raldi: <b>" + a.length + "</b>\nJavob berdi: <b>" + a.filter(([, r]) => javobli(r)).length + "</b>\nYetib bormadi: <b>" + n((s) => !s.ok) + "</b>\nNavbatda: <b>" + kut + "</b>\n\n" +
      Object.entries(J).map(([k, t]) => t + ": <b>" + n((s) => s.j === k) + "</b>").join("\n") + "\n✍️ O‘zi yozgan: <b>" + n((s) => s.x && s.x.length) + "</b>" +
      (yozgan.length ? "\n\n<b>O‘z so‘zlari:</b>\n" + yozgan.map(([, r]) => "• " + esc(r.name || "—") + ": " + esc(r.sab.x.join(" / ").slice(0, 300))).join("\n") : ""));
  }
  return { sora, navbat, tugma, odamXabar, adminXabar, hisobot, belgi, MATN, TUGMALAR };
}
