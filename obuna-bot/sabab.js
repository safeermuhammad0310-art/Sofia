// "Nega qolmadingiz?" — sinovdan keyin qolmaganlardan aniq sababini so'rash. Har tugma keyingi aniq savolga olib boradi.
// r.sab = { t: so'ralgan vaqti, ok: yetib bordimi, j: birinchi tugma, a: [keyingi tugmalar], x: [o'z so'zlari], yoz: oxirgi suhbat vaqti,
//   kun: 2 kun berilganmi, kt: berilgan vaqti, kir: kanalga kirgan vaqti, tur: "kirmadingiz" turtkisi vaqti, yak: 2 kun tugagach so'ralganmi,
//   tv: "To'lab qaytaman" bosgan vaqti, ts: undan keyin so'ralganmi, va: o'zi aytgan to'lov kuni }
const J = {
  kirdi: "✅ Kirdim, postlarni o‘qidim",
  chala: "👀 Kirdim, o‘qishga ulgurmadim",
  kirmadim: "🚪 Kanalga kirmadim",
};
const ESKI = { ulgur: "🕐 Kirib ko‘rishga ulgurmadim", foyda: "🤷 Menga foydasi tegmadi", qimmat: "💸 Narxi qimmat", keyin: "⏳ Keyinroq to‘layman" }; // 24.12.2026 gacha yuborilgan xabarlardagi tugmalar
const T = {
  d_pul: "💸 200 ming menga qimmat", d_yangi: "📚 Yangi narsa topmadim", d_mos: "🧩 Biznesimga mos kelmadi", d_ishon: "🤔 Foyda berishiga ishonmadim", d_biz: "🙅 Hozir biznesim yo‘q", d_oyin: "🎮 Menga faqat o‘yin kerak edi",
  u_vaqt: "⏰ Vaqt topolmadim", u_kop: "📚 Qaysi postdan boshlashni bilmadim", u_unut: "🙈 Esimdan chiqibdi", u_qiziq: "😐 Ochig‘i, qiziq tuyulmadi",
  k_havola: "🔗 Havolani topolmadim yoki ochilmadi", k_unut: "🙈 Esimdan chiqibdi", k_oyin: "🎮 Menga faqat o‘yin kerak edi", k_kerak: "🙅 Kanal menga kerak emas",
  p_50: "50 ming", p_100: "100 ming", p_150: "150 ming", p_0: "Hech qancha to‘lamasdim",
  v_3: "3 kundan keyin", v_7: "1 haftadan keyin", v_14: "2 haftadan keyin", s_yoq: "🙅 Rosti, to‘lamoqchi emasman",
  t_karta: "💳 Pul o‘tkazolmadim", n_havola: "🔗 Havola ochilmadi", n_vaqt: "⏰ Hali vaqtim bo‘lmadi", n_yoq: "🙅 Endi kerak emas",
};
const OCHILADI = ["u_vaqt", "u_kop", "u_unut", "k_havola", "k_unut"]; // shu sababni aytsa, 2 kun ochiladi
const YOZ = { // shu tugmadan keyin bitta aniq savol, javobini o'zi yozadi
  d_yangi: "Nimani topaman deb kirgandingiz? Bir gapda yozing 👇",
  d_mos: "Biznesingiz nima? Bir gapda yozing, Safirning o‘zi o‘qiydi 👇",
  d_ishon: "Nimani ko‘rsangiz ishonardingiz? Bir gapda yozing 👇",
  d_biz: "Unda bu kanaldan nima kutgandingiz? Bir gapda yozing 👇",
  d_oyin: "O‘yinning nimasi yoqdi, kanalning nimasi yoqmadi? Bir gapda yozing 👇",
  u_qiziq: "Qaysi mavzu bo‘lsa, albatta o‘qirdingiz? Bir gapda yozing 👇",
  k_oyin: "Kanalda nima bo‘lsa kirardingiz? Bir gapda yozing 👇",
  k_kerak: "Hozir biznesingizda eng katta muammo nima? Bir gapda yozing 👇",
  s_yoq: "Kanalda nima bo‘lganida to‘lardingiz? Bir gapda yozing 👇",
  t_karta: "Nima xalaqit berdi: karta, summa yoki chekmi? Yozing, Safirning o‘zi yordam beradi 👇",
  n_yoq: "Nima fikringizni o‘zgartirdi? Bir gapda yozing 👇",
};
const QOSHIMCHA_KUN = 2, SUHBAT_KUN = 14, XABAR_MAX = 20, TURTKI = 3 * 3600;

export function Sabab(b) {
  const { st, send, call, esc, now, DAY, kan } = b;
  // Egasining sinovi: st.sinab — yolg'on odam. Tugmalar haqiqiydek ishlaydi, lekin ro'yxat va hisobotga tushmaydi, 1 soatda o'chadi
  const sinov = (id) => (String(id) === String(b.admin) && st.sinab && now() - st.sinab.t0 < 3600 ? st.sinab : null);
  const odam = (id) => sinov(id) || st.users[id];
  const SAVOL = "Safir bilmoqchi: bepul sinovda <b>kanalga kirib ko‘rdingizmi?</b>\n\nRostini ayting, xafa bo‘lmaydi. O‘z so‘zingiz, taklif yoki shikoyatingizni ham yozsangiz bo‘ladi, ovozli xabar ham mumkin 👇";
  const MATN = (bosh) => (bosh ? bosh : "👋 Assalomu alaykum!") + "\n\n" + SAVOL;
  const tug = (L, k) => ({ inline_keyboard: L.map((a) => [{ text: J[a] || T[a], callback_data: "sb:" + (k || a) }]) });
  const TAKLIF = (k) => [{ text: "💬 Taklif yoki shikoyatim bor", callback_data: "sb:" + (k || "tk") }];
  const OZI = (k) => [{ text: "✍️ O‘zim yozaman", callback_data: "sb:" + (k || "oz") }], TOLOV = (k) => [{ text: "💳 Hozir to‘layman, karta raqamini bering", callback_data: "sb:" + (k || "tolov") }];
  // "k" — egasiga namuna: tugmalar hech narsa qilmaydi
  const TUGMALAR = (k) => ({ inline_keyboard: tug(Object.keys(J), k).inline_keyboard.concat([OZI(k), TAKLIF(k), TOLOV(k)]) });
  const variant = (L) => ({ reply_markup: { inline_keyboard: tug(L).inline_keyboard.concat([OZI(), TAKLIF()]) } });
  const S_TOXTATDI = ["Unda qolishingizga nima to‘xtatdi? <b>Eng asosiy sababni</b> tanlang 👇", ["d_pul", "d_yangi", "d_mos", "d_ishon", "d_biz", "d_oyin"]];
  const S_KEYIN = ["Rostini ayting: hozir to‘lashingizga <b>aynan nima</b> to‘xtatyapti? 👇", ["kirmadim", "t_karta", "d_pul", "d_yangi", "d_mos", "d_ishon", "s_yoq"]]; // "3 kundan keyin" kabi bahona tugmalar yo'q (egasi 24.12.2026)
  const S_NARX = "💸 Qancha bo‘lsa to‘lardingiz? O‘zingizga to‘g‘ri keladigan narxni yozib yuboring 👇\n\nTaklif yoki shikoyatingiz bo‘lsa, shu yerga qo‘shib yozing.\n\n<i>Narx hozircha o‘zgarmaydi, Safir shunchaki bilmoqchi.</i>";
  const narxSora = (id, s) => { s.nk = 1; return send(id, S_NARX); };
  const sovga = (s) => (s.kun ? "" : "Sababini aytsangiz, kanalni yana <b>" + QOSHIMCHA_KUN + " kun bepul</b> ochib beraman.\n\n");
  const kim = (id, r) => "<b>" + esc(r.name || "—") + "</b>" + (r.username ? " @" + esc(r.username) : "") + "\nID: <code>" + id + "</code>";
  const nomi = (k) => J[k] || T[k] || ESKI[k] || k;
  const yol = (s) => [s.j].concat(s.a || []).filter(Boolean).map(nomi).join(" → ");
  // YO'L: odam bosgan hamma tugma tartibi bilan (s.yl). Avvalgi yozuvlarda faqat oxirgisi qolgan, shundan tiklanadi
  const eskiYol = (s) => { const L = []; if (s.ks && s.j !== "keyin") L.push("keyin"); if (s.j) L.push(s.j); const kn = s.tv && s.ts && (s.a || []).length; if (kn) L.push("tolov"); L.push(...(s.a || [])); if (s.tv && !kn) L.push("tolov"); return L; };
  const yozYol = (s, k) => { s.yl = s.yl || eskiYol(s); if (s.yl[s.yl.length - 1] !== k) s.yl.push(k); s.yl = s.yl.slice(-12); };
  const toliq = (s) => s.yl || eskiYol(s);
  const yolMatn = (s) => toliq(s).map((k) => k === "tolov" ? "💳 To‘layman, deb karta raqamini oldi" : nomi(k)).join("\n   ➜ ");
  const xabarBer = (id, r, t) => send(b.admin, "🗣 " + kim(id, r) + "\n\n" + t + "\n\n<i>Javob berish uchun shu xabarga “Ответить” qilib yozing, bot unga yetkazadi.</i>" + (sinov(id) ? "\n\n🧪 Bu sinov: odam javob berganda sizga shunday xabar keladi." : ""));
  const vaqtincha = (y) => y && !y.ok && ![400, 403].includes(y.error_code); // vaqtinchalik xato: keyin qayta yuboriladi

  async function sora(uid, r, bosh) {
    const y = await send(uid, MATN(bosh), { reply_markup: TUGMALAR() });
    if (vaqtincha(y)) return y;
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
  const kanalda = (id) => !!(kan[id] && kan[id][0]);
  const X = {
    kirmadi: (uid, r, link) => send(uid, "🚪 Kanalni <b>" + b.fmt(r.end) + "</b> gacha ochib bergandim, lekin hali kirmadingiz.\n\nKirish uchun bitta tugma yetadi. Kirmoqchi bo‘lmasangiz, sababini ayting 👇",
          { reply_markup: { inline_keyboard: [[{ text: "📢 Kanalga kirish", url: link }]].concat(tug(["n_havola", "n_vaqt", "n_yoq"]).inline_keyboard) } }),
    tolamadi: (uid) => send(uid, "To‘lov uchun karta raqamini olgandingiz, lekin chek kelmadi. Nima to‘xtatdi? 👇", variant(S_KEYIN[1])),
    keyin: (uid) => send(uid, "“Keyinroq to‘layman” degandingiz. " + S_KEYIN[0], variant(S_KEYIN[1])),
  };
  const Z = { bosh: "1. Bepul sinov tugadi", kir: "2. Yana 2 kun oldi, lekin kirmadi", tug0: "3. 2 kun tugadi, umuman kirmadi", tug1: "4. 2 kun tugadi, kirgan edi", tol: "5. Karta raqamini oldi, to‘lamadi", key: "6. “Keyinroq to‘layman” degan edi" };
  const sinabMenyu = () => send(b.admin, "🧪 <b>O‘zingiz bosib ko‘ring</b>\n\nQaysi holatdagi obunachi bo‘lib ko‘rasiz? Tugmalarni bosing, javob yozing: hammasi haqiqiydek ishlaydi. Obunachilarga hech narsa bormaydi, hisobotga ham qo‘shilmaydi.",
    { reply_markup: { inline_keyboard: Object.entries(Z).map(([k, t]) => [{ text: t, callback_data: "sb:z_" + k }]).concat([[{ text: "✖️ Sinovni tugatish", callback_data: "sb:z_yop" }]]) } });
  async function sinabBosh(id, k, ism) {
    if (k === "menyu") return sinabMenyu();
    if (k === "yop") { delete st.sinab; return send(id, "✅ Sinov tugadi."); }
    if (!Z[k]) return;
    const t = now(), s = { t, ok: 1, yoz: t }, r = (st.sinab = { t0: t, holat: "chiqarildi", end: t, name: ism || "Sinov", username: "", sab: s });
    await send(id, "🧪 <b>" + Z[k] + "</b>\nOdam shuni ko‘radi 👇", { reply_markup: { inline_keyboard: [[{ text: "↩️ Boshqa holat", callback_data: "sb:z_menyu" }]] } });
    if (k === "bosh") return send(id, MATN("Bepul sinov tugadi va kanaldan chiqarildingiz."), { reply_markup: TUGMALAR() });
    if (k === "kir") { Object.assign(r, { holat: "sinov", end: t + QOSHIMCHA_KUN * DAY }); s.kun = 1; const link = await b.havola(id, "Sinov", 1); return link && X.kirmadi(id, r, link); }
    if (k === "tug0" || k === "tug1") { s.kun = 1; if (k === "tug1") s.kir = t; return yakun(id, r, 1); }
    return k === "tol" ? X.tolamadi(id) : X.keyin(id);
  }
  const sinovda = (id) => !!sinov(id);
  // Suhbatni oxiriga yetkazish (soatlik): 2 kun olib kirmaganlar, "to'layman" deb to'lamaganlar, kunini aytganlar. Har biri bir martadan.
  async function davom(joy) {
    const t = now(); let n = 0;
    for (const [uid, r] of Object.entries(st.users)) {
      if (joy() <= 2) break;
      const s = r.sab; if (!s || !s.ok) continue;
      let y = null;
      if (r.holat === "sinov" && s.kun && !s.kir && !s.tur && t - (s.kt || s.yoz || s.t) >= TURTKI && r.end - t > 3 * 3600) {
        if (await b.kanalda(uid)) { s.kir = t; continue; }
        const link = await b.havola(uid, "Qo'shimcha " + uid, 1); if (!link) break;
        y = await X.kirmadi(uid, r, link);
        if (vaqtincha(y)) break; s.tur = t;
      } else if (r.holat !== "chiqarildi") continue;
      else if (s.va && t >= s.va) {
        y = await send(uid, "📅 Shu kuni to‘layman degandingiz, eslataman.\n\n" + b.tolov());
        if (vaqtincha(y)) break; delete s.va; s.tv = t; delete s.ts;
      } else if (s.tv && !s.ts && t - s.tv >= DAY) {
        if (await b.chekBor(uid)) { s.ts = t; continue; }
        y = await X.tolamadi(uid);
        if (vaqtincha(y)) break; s.ts = t;
      } else if (s.j === "keyin" && !(s.a && s.a.length) && !(s.x && s.x.length) && !s.ks && !s.tv) { // eski tugma: aniq javob emas edi
        y = await X.keyin(uid);
        if (vaqtincha(y)) break; s.ks = t;
      } else continue;
      if (y && y.ok) { n++; s.yoz = t; }
    }
    return n;
  }
  // Qo'shimcha 2 kun ham tugadi: kirgan odamdan nega qolmagani, kirmagandan nega kirmagani so'raladi
  async function yakun(uid, r, z) {
    if (!z && kanalda(uid) && !r.sab.kir) r.sab.kir = now();
    const s = r.sab, y = await send(uid, s.kir ? "Qo‘shimcha " + QOSHIMCHA_KUN + " kun tugadi va kanal yopildi.\n\n" + S_TOXTATDI[0] : "Qo‘shimcha " + QOSHIMCHA_KUN + " kun tugadi, siz esa kanalga kirmadingiz. Rostini ayting, nega? 👇",
      variant(s.kir ? S_TOXTATDI[1] : ["u_vaqt", "k_havola", "k_oyin", "k_kerak"]));
    s.yak = 1; s.yoz = now();
    return y;
  }
  // Kanalga kirdi: qo'shimcha kun olgan odam bo'lsa, egasiga darhol xabar
  async function kirdi(id) {
    const r = st.users[id], s = r && r.sab;
    if (!s || !s.kun || s.kir || r.holat !== "sinov") return;
    s.kir = now();
    await send(b.admin, "✅ <b>Kanalga kirdi</b> (qo‘shimcha " + QOSHIMCHA_KUN + " kun olgan edi)\n" + kim(id, r) + "\n" + b.fmt(r.end) + " gacha ochiq.");
  }
  async function och(id, r) {
    const link = await b.havola(id, "Qo'shimcha " + id);
    if (!link) return send(id, "Hozir havola yaratib bo‘lmadi. Safirga xabar berildi, birozdan keyin yozadi.");
    const end = now() + QOSHIMCHA_KUN * DAY;
    Object.assign(r, { holat: "sinov", end, reminded: false, taklif: now() }); delete r.qayt;
    r.sab.kun = 1; r.sab.kt = now();
    await send(id, "Rahmat, tushunarli 🙏 Kanal yana <b>" + QOSHIMCHA_KUN + " kun</b> ochiq: <b>" + b.fmt(end) + "</b> gacha.\n\nHozir kirib, bitta postni o‘qing. Qaysidan boshlashni bilmasangiz, eng oxirgisidan boshlang 👇",
      { reply_markup: { inline_keyboard: [[{ text: "📢 Kanalga kirish", url: link }]] } });
    return xabarBer(id, r, "Javoblari:\n   " + yolMatn(r.sab) + "\n🎁 Yana " + QOSHIMCHA_KUN + " kun ochildi (" + b.fmt(end) + " gacha). Kanalga kirsa, xabar beraman.");
  }
  async function tugma(u, k) {
    const id = String(u.id), r = odam(id);
    if (k.startsWith("z_")) return id === String(b.admin) && sinabBosh(id, k.slice(2), u.first_name);
    if (k === "k" || !r || !r.sab) return;
    const s = r.sab;
    if (r.holat !== "chiqarildi" && !(r.holat === "sinov" && k.startsWith("n_"))) return send(id, "Sizda kanal hozir ochiq ✅");
    if (k !== "oz" && k !== "tk") yozYol(s, k);
    if (k === "tolov") { s.tv = now(); s.tb = s.tb || s.tv; delete s.ts; await send(id, b.tolov()); return xabarBer(id, r, "💳 Hozir to‘layman dedi, karta raqami yuborildi. Bir kunda chek kelmasa, sababini so‘rayman."); }
    s.yoz = now();
    delete s.nk;
    if (k === "tk") { s.tk = 1; return send(id, "💬 Taklif yoki shikoyatingizni yozing, Safirning o‘zi o‘qiydi. Ovozli xabar ham bo‘ladi 👇"); }
    if (k === "oz") return send(id, "✍️ Yozing, Safirning o‘zi o‘qiydi. Ovozli xabar ham yuborsangiz bo‘ladi 👇");
    if (J[k] || ESKI[k]) { // birinchi javob: aniq sababi keyingi savolda
      s.j = k; s.a = []; if (k === "keyin") s.kq = s.kq || now();
      if (k === "kirdi" || k === "foyda") return send(id, "Rahmat 🙏\n\n" + S_TOXTATDI[0], variant(S_TOXTATDI[1]));
      if (k === "chala" || k === "ulgur") return send(id, sovga(s) + "Nima xalaqit berdi? 👇", variant(["u_vaqt", "u_kop", "u_unut", "u_qiziq"]));
      if (k === "kirmadim") return send(id, sovga(s) + "Nega kirmadingiz? 👇", variant(["k_havola", "k_unut", "k_oyin", "k_kerak"]));
      if (k === "keyin") return send(id, S_KEYIN[0], variant(S_KEYIN[1]));
      return narxSora(id, s);
    }
    if (k.startsWith("v_")) { s.kq = s.kq || now(); }
    if (k.startsWith("v_")) return send(id, S_KEYIN[0], variant(S_KEYIN[1])); // eski xabardagi "3 kundan keyin" tugmasi
    if (!T[k]) return;
    s.a = (s.a || []).concat(k).slice(-8);
    if (OCHILADI.includes(k)) {
      if (!s.kun) return och(id, r);
      await send(id, "Rostini aytganingiz uchun rahmat 🙏 Qo‘shimcha kunlar bir marta beriladi.\n\n" + b.tolov());
    } else if (k === "d_pul") await narxSora(id, s);
    else if (k.startsWith("p_")) await send(id, "Rahmat, Safirga yetkazdim 🙏" + (k === "p_0" ? "\n\nNima bo‘lganida to‘lashga arzirdi? Bir gapda yozing 👇" : ""));
    else if (k === "n_havola") {
      const link = await b.havola(id, "Qo'shimcha " + id);
      if (link) await send(id, "Mana havola 👇 Ochilmasa, nima yozayotganini shu yerga yozib yuboring.", { reply_markup: { inline_keyboard: [[{ text: "📢 Kanalga kirish", url: link }]] } });
    } else if (k === "n_vaqt") await send(id, "Tushunarli. Kanal <b>" + b.fmt(r.end) + "</b> gacha ochiq, yuqoridagi havola ishlaydi.");
    else await send(id, "Rostini aytganingiz uchun rahmat 🙏\n\n" + YOZ[k]);
    return xabarBer(id, r, "Javoblari:\n   " + yolMatn(s) + "\nKanal: " + kirgani(id, r));
  }
  // true: odam savolga o'z so'zi bilan javob berdi
  async function odamXabar(m) {
    const id = String(m.from.id), r = odam(id), t = (m.text || "").trim();
    if (!r || !r.sab || !b.admin || (!t && !m.voice) || t.startsWith("/")) return false;
    const s = r.sab, ochiq = s.yoz && now() - s.yoz < SUHBAT_KUN * DAY;
    if (!ochiq && !(r.holat === "chiqarildi" && now() - s.t < SUHBAT_KUN * DAY)) return false;
    s.x = s.x || [];
    if (s.x.length >= XABAR_MAX) return false;
    const birinchi = !s.x.length;
    if (s.nk) { // "qancha bo'lsa to'lardingiz?" savoliga o'z javobi
      delete s.nk; s.narx = t ? t.slice(0, 200) : "🎤 ovozli javob"; s.yoz = now();
      await xabarBer(id, r, "💸 <b>Qancha bo‘lsa to‘lardi:</b>\n" + (t ? esc(t.slice(0, 3000)) : "🎤 Ovozli javob yubordi 👇"));
      if (!t) await call("copyMessage", { chat_id: b.admin, from_chat_id: m.chat.id, message_id: m.message_id });
      await send(id, "Rahmat, Safirga yetkazdim 🙏\n\nYana taklif yoki shikoyatingiz bo‘lsa, bemalol yozing.");
      return true;
    }
    const tk = s.tk; delete s.tk;
    s.x.push(t ? t.slice(0, 300) : "🎤 ovozli xabar"); s.yoz = now();
    const bosh = (tk ? "💬 <b>Taklif yoki shikoyat</b>\n" : "") + (yol(s) ? "Tanlagani: " + yol(s) + "\n\n" : "");
    if (t) await xabarBer(id, r, bosh + "✍️ O‘zi yozdi:\n" + esc(t.slice(0, 3000)));
    else { await xabarBer(id, r, bosh + "🎤 Ovozli javob yubordi 👇"); await call("copyMessage", { chat_id: b.admin, from_chat_id: m.chat.id, message_id: m.message_id }); }
    if (birinchi || tk) await send(id, "Rahmat! Xabaringiz Safirning o‘ziga yetib bordi 🙏");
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
    const r = odam(id);
    if (y && y.ok && r && r.sab) r.sab.yoz = now();
    await send(m.chat.id, y && y.ok ? "✅ Yetkazildi: " + esc(r ? r.name : id) : "🚫 Yetib bormadi (botni to‘xtatgan bo‘lishi mumkin).");
    return true;
  }
  const hammasi = () => Object.entries(st.users).filter(([, r]) => r.sab);
  const javobli = (r) => !!(r.sab.j || r.sab.tv || r.sab.narx || (r.sab.a && r.sab.a.length) || (r.sab.x && r.sab.x.length));
  const vTol = (s) => s.tb || s.tv || 0;
  const vKey = (s) => s.kq || (s.j === "keyin" || s.ks || s.va || (s.a || []).some((k) => k.startsWith("v_")) ? s.t : 0);
  // Kanalga kirganmi: avval botning o'zi ko'rgani, bo'lmasa odamning o'z gapi
  function kirgani(id, r) {
    const s = r.sab, L = toliq(s), bor = (a) => a.some((k) => L.includes(k));
    if (kanalda(id)) return "✅ hozir kanalda";
    if (b.ozi(id)) return "🚶 kirgan, keyin chiqib ketgan";
    if (s.kir || r.kg) return "✅ kirgan";
    if (r.kg === 0) return "🚪 umuman kirmagan";
    if (bor(["kirmadim", "ulgur", "k_havola", "k_unut", "k_oyin", "k_kerak"])) return "🚪 kirmagan (o‘zi aytdi)";
    if (s.kun) return r.holat === "sinov" ? "❌ qo‘shimcha 2 kunda hali kirmagan" : "🚪 qo‘shimcha 2 kunda kirmagan";
    return bor(["kirdi", "chala"]) ? "👀 kirganman deydi" : "❔ noma’lum";
  }
  const G = { chek: "🧾 Cheki tekshiruvda", karta: "💳 Karta raqamini oldi, lekin to‘lamadi", texnik: "🔧 Pul o‘tkazolmagan", narx: "💸 Narxi to‘xtatgan", vaqt: "⏰ Vaqt topmagan yoki kirmagan", kontent: "📚 Kanal unga mos kelmagan", keyin: "🙄 “Keyinroq” dedi, sababini aytmadi", yoq: "🙅 To‘lamoqchi emas", yozgan: "✍️ Faqat o‘zi yozgan", tol: "✅ To‘ladi" };
  const OXIR = { t_karta: "texnik", d_pul: "narx", qimmat: "narx", p_50: "narx", p_100: "narx", p_150: "narx", p_0: "yoq", s_yoq: "yoq", k_kerak: "yoq", n_yoq: "yoq", k_oyin: "yoq", d_oyin: "yoq",
    u_vaqt: "vaqt", u_kop: "vaqt", u_unut: "vaqt", k_havola: "vaqt", k_unut: "vaqt", n_havola: "vaqt", n_vaqt: "vaqt", chala: "vaqt", ulgur: "vaqt", kirmadim: "vaqt",
    d_yangi: "kontent", d_mos: "kontent", d_ishon: "kontent", d_biz: "kontent", u_qiziq: "kontent", foyda: "kontent", kirdi: "kontent", tolov: "karta", keyin: "keyin" };
  // Guruh oxirgi aniq javobga qarab: "keyinroq" dan keyin "qimmat" desa, narx guruhiga tushadi
  async function guruh(id, r, joy) {
    const s = r.sab, t = vTol(s) || vKey(s) || s.t;
    if (r.holat === "faol" || (r.last_pay && r.last_pay >= t)) return "tol";
    if (joy() > 4 && await b.chekBor(id)) return "chek";
    const L = toliq(s).filter((k) => OXIR[k]), aniq = L.filter((k) => T[k] || k === "tolov" || k === "qimmat" || k === "foyda");
    return OXIR[aniq.pop() || L.pop()] || (s.narx ? "narx" : vKey(s) ? "keyin" : "yozgan");
  }
  const karta = (id, r, i) => {
    const s = r.sab, y = yolMatn(s), kun = Math.floor((now() - (s.tv || s.yoz || s.t)) / DAY);
    return i + ". <a href=\"tg://user?id=" + id + "\"><b>" + esc(r.name || "Ismsiz") + "</b></a>" + (r.username ? " @" + esc(r.username) : "") + (y ? "\n   " + y : "") +
      (s.narx ? "\n   💸 Qancha bo‘lsa to‘lardi: " + esc(s.narx.slice(0, 80)) : "") + (s.x && s.x.length ? "\n   ✍️ " + esc(s.x.join(" / ").slice(0, 250)) : "") +
      "\n   Kanal: " + kirgani(id, r) + (r.last_pay ? "\n   To‘lagan: " + b.fmt(r.last_pay) : "") + "\n   " + (kun < 1 ? "Bugun" : kun + " kun oldin") + " javob bergan";
  };
  // Uzun ro'yxat bir nechta xabarga bo'linadi, odam kartasi o'rtasidan kesilmaydi
  async function chiqar(bosh, bloklar) {
    let m = bosh;
    for (const x of bloklar) { if (m.length + x.length > 3700) { await send(b.admin, m); m = x.trim(); } else m += x; }
    return send(b.admin, m);
  }
  async function odamlar(bosh, A, joy) {
    const Q = {}, bl = [];
    for (const [id, r] of A) { const g = await guruh(id, r, joy); (Q[g] = Q[g] || []).push([id, r]); }
    const K = Object.keys(G).filter((g) => Q[g]);
    for (const g of K) Q[g].sort((x, y) => (y[1].sab.yoz || y[1].sab.t) - (x[1].sab.yoz || x[1].sab.t)).forEach(([id, r], i) => bl.push((i ? "" : "\n\n<b>━ " + G[g] + " (" + Q[g].length + ")</b>") + "\n\n" + karta(id, r, i + 1)));
    return chiqar(bosh + (K.length ? "\n\n" + K.map((g) => G[g] + ": <b>" + Q[g].length + "</b>").join("\n") : "\n\nHozircha hech kim yo‘q."), bl);
  }
  const vadalilar = () => hammasi().filter(([, r]) => vTol(r.sab) || vKey(r.sab));
  const vadaBelgi = () => "🤝 To‘layman deganlar (" + vadalilar().length + ")";
  const vadalar = (joy) => odamlar("🤝 <b>To‘layman deganlar: aslida nima bo‘ldi?</b>", vadalilar(), joy);
  const belgi = () => { const a = hammasi(); return "🗣 Nega qolmadi (" + a.filter(([, r]) => javobli(r)).length + " / " + a.length + ")"; };
  async function hisobot(joy) {
    const a = hammasi(), J2 = a.filter(([, r]) => javobli(r)), kut = Object.entries(st.users).filter(([id, r]) => kerak(id, r)).length;
    for (const [id, r] of a) if (r.sab.kun && r.holat === "sinov" && !r.sab.kir && joy() > 12 && await b.kanalda(id)) r.sab.kir = now();
    const jim = a.filter(([, r]) => r.sab.kun && !javobli(r)).length;
    return odamlar("🗣 <b>Nega qolmadi?</b>\n\nSo‘raldi: <b>" + a.length + "</b> · Javob berdi: <b>" + J2.length + "</b>\nYetib bormadi: <b>" + a.filter(([, r]) => !r.sab.ok).length + "</b> · Navbatda: <b>" + kut + "</b>" + (jim ? "\n2 kun olib jim qolgan: <b>" + jim + "</b>" : "") + "\n\n<i>Har kim oxirgi aniq javobiga qarab bitta guruhda turadi. Ismini bossangiz, profili ochiladi.</i>", J2, joy);
  }
  return { sinabMenyu, sinovda, sora, navbat, davom, yakun, kirdi, tugma, odamXabar, adminXabar, hisobot, belgi, vadalar, vadaBelgi, MATN, TUGMALAR };
}
