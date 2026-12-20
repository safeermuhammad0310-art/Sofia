#!/usr/bin/env python3
"""Yopiq kanal uchun obuna boti: 3 kun bepul sinov, kartaga to'lov (chekni admin tasdiqlaydi),
eslatmalar va to'lamaganni avtomatik chiqarish. GitHub Actions har bir necha daqiqada ishga tushiradi.
Ma'lumotlar shifrlangan holda `bot-data` branchida saqlanadi (kalit = BOT_TOKEN)."""
import html, json, os, subprocess, sys, time, urllib.request, urllib.error
from datetime import datetime, timezone, timedelta

import re
_raw = re.sub(r"\s+", "", os.environ.get("BOT_TOKEN", ""))
_m = re.search(r"\d{6,}:[A-Za-z0-9_-]{30,}", _raw)
TOKEN = _m.group(0) if _m else _raw.strip()
os.environ["BOT_TOKEN"] = TOKEN
KARTA = os.environ.get("KARTA", "").strip() or "[karta raqami kiritilmagan]"
NARX = 200000
SINOV_KUN = 3
KUN = 30
ESLATMA_KUN = 3
IMKON_KUN = 2
DATA = "/tmp/botdata/data.enc"
CHANGED = "/tmp/botdata/changed"
TZ = timezone(timedelta(hours=5))
DAY = 86400

if not TOKEN:
    print("BOT_TOKEN yo'q - bot o'tkazib yuborildi.")
    sys.exit(0)

API = "https://api.telegram.org/bot" + TOKEN + "/"


def tg(method, **data):
    req = urllib.request.Request(API + method, data=json.dumps(data).encode(),
                                 headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        try:
            return json.loads(e.read())
        except Exception:
            return {"ok": False, "description": str(e)}
    except Exception as e:
        return {"ok": False, "description": str(e)}


def send(chat, text, **extra):
    if chat is None:
        return {"ok": False}
    return tg("sendMessage", chat_id=chat, text=text, parse_mode="HTML", **extra)


def esc(s):
    return html.escape(str(s or ""), quote=False)


def fmt(ts):
    return datetime.fromtimestamp(ts, TZ).strftime("%d.%m.%Y")


def som(n):
    return f"{n:,}".replace(",", " ") + " so‘m"


# ---------- Ma'lumotlarni yuklash / saqlash ----------
def load():
    if os.path.exists(DATA):
        p = subprocess.run(["openssl", "enc", "-d", "-aes-256-cbc", "-pbkdf2", "-pass", "env:BOT_TOKEN", "-in", DATA],
                           capture_output=True)
        if p.returncode == 0:
            return json.loads(p.stdout)
        print("Ma'lumotni ochib bo'lmadi (token o'zgarganmi?) - yangidan boshlanadi.")
    return {"offset": 0, "admin": None, "channel": None, "users": {}, "payments": []}


def save(st):
    os.makedirs(os.path.dirname(DATA), exist_ok=True)
    subprocess.run(["openssl", "enc", "-aes-256-cbc", "-pbkdf2", "-salt", "-pass", "env:BOT_TOKEN", "-out", DATA],
                   input=json.dumps(st, ensure_ascii=False).encode(), check=True)
    open(CHANGED, "w").close()


st = load()
before = json.dumps(st, sort_keys=True)
ADMIN = lambda: st.get("admin")
CH = lambda: st.get("channel")

YORDAM = ("🛠 <b>Admin buyruqlari</b>\n\n"
          "/hisobot — kim to‘ladi, kim sinovda, kim qarzdor, shu oylik tushum\n"
          "/korish — obunachi ko‘radigan xabarlar va karta raqami\n"
          "/qosh ID 2027-01-15 — eski obunachini qo‘shish (shu sanagacha to‘lagan)\n"
          "/chiqar ID — obunachini kanaldan chiqarish\n\n"
          "Yangi odamlar botda o‘zi 3 kunlik bepul sinovni boshlaydi. Chek kelganda tagidagi ✅ yoki ❌ ni bosasiz.\n"
          "Bot har bir necha daqiqada javob beradi, darhol emas.")


def who(u):
    name = " ".join(x for x in [u.get("first_name"), u.get("last_name")] if x)
    return esc(name) + (" @" + esc(u["username"]) if u.get("username") else "")


def user(u):
    k = str(u["id"])
    rec = st["users"].get(k) or {"holat": "yangi", "end": None, "last_pay": None, "reminded": False}
    rec["name"] = " ".join(x for x in [u.get("first_name"), u.get("last_name")] if x)
    rec["username"] = u.get("username") or ""
    st["users"][k] = rec
    return rec


def kick(uid):
    tg("banChatMember", chat_id=CH(), user_id=int(uid))
    tg("unbanChatMember", chat_id=CH(), user_id=int(uid), only_if_banned=True)


def invite(uid, label):
    tg("unbanChatMember", chat_id=CH(), user_id=int(uid), only_if_banned=True)
    return tg("createChatInviteLink", chat_id=CH(), member_limit=1, name=label,
              expire_date=int(time.time()) + 2 * DAY)


def tolov_matni():
    return ("Kanalda qolish uchun " + som(NARX) + " ni shu kartaga o‘tkazing:\n<code>" + esc(KARTA) +
            "</code>\n\nSo‘ng to‘lov chekini (skrinshot) shu botga yuboring.")


def welcome(rec):
    if rec["holat"] in ("faol", "sinov") and rec.get("end"):
        s = ("✅ Obunangiz" if rec["holat"] == "faol" else "🎁 Bepul sinovingiz") + " <b>" + fmt(rec["end"]) + "</b> gacha.\n\nUzaytirish uchun:\n"
    else:
        s = "Yopiq kanalga obuna: <b>" + som(NARX) + " / oy</b>\n\n"
    return "👋 Assalomu alaykum!\n\n" + s + tolov_matni()


# ---------- Harakatlar ----------
def start_trial(u):
    uid = u["id"]
    if not CH():
        return send(uid, "Bot hali sozlanmagan, birozdan keyin urinib ko‘ring.")
    rec = user(u)
    if rec["holat"] != "yangi":
        return send(uid, "Bepul sinov faqat bir marta beriladi.\n\n" + welcome(rec))
    l = invite(uid, "Sinov " + str(uid))
    if not l.get("ok"):
        return send(ADMIN(), "⚠️ Sinov havolasi yaratilmadi: " + esc(l.get("description")) + "\nBot kanalda admin ekanini tekshiring.")
    rec.update(holat="sinov", end=int(time.time()) + SINOV_KUN * DAY, reminded=False)
    send(uid, "🎁 Bepul sinov boshlandi!\n\nKanalga kirish havolangiz (faqat siz uchun):\n" + l["result"]["invite_link"] +
         "\n\nSinov <b>" + fmt(rec["end"]) + "</b> gacha. Tugashidan oldin eslataman.")
    send(ADMIN(), "🎁 Sinov boshladi: " + who(u) + " — " + fmt(rec["end"]) + " gacha")


def approve(uid):
    rec = st["users"].get(str(uid))
    if not rec:
        return send(ADMIN(), "Bu ID topilmadi: " + str(uid))
    now = int(time.time())
    in_channel = rec["holat"] in ("faol", "sinov")
    base = rec["end"] if (in_channel and rec.get("end") and rec["end"] > now) else now
    rec.update(holat="faol", last_pay=now, end=base + KUN * DAY, reminded=False)
    st["payments"].append({"t": now, "id": str(uid), "name": rec["name"], "sum": NARX})
    st["payments"] = st["payments"][-500:]
    if in_channel:
        send(uid, "✅ To‘lov qabul qilindi! Obunangiz <b>" + fmt(rec["end"]) + "</b> gacha uzaytirildi.")
    else:
        l = invite(uid, "ID " + str(uid))
        if not l.get("ok"):
            return send(ADMIN(), "⚠️ Havola yaratilmadi: " + esc(l.get("description")))
        send(uid, "✅ To‘lov qabul qilindi!\n\nKanalga kirish havolangiz (faqat siz uchun):\n" + l["result"]["invite_link"] +
             "\n\nObuna <b>" + fmt(rec["end"]) + "</b> gacha.")
    send(ADMIN(), "✅ Tasdiqlandi: " + esc(rec["name"]) + " — " + fmt(rec["end"]) + " gacha")


def hisobot():
    now = int(time.time())
    faol, yaqin, qarz, sinov = [], [], [], []
    for r in st["users"].values():
        if not r.get("end"):
            continue
        line = "• " + esc(r["name"]) + (" @" + esc(r["username"]) if r.get("username") else "") + " — " + fmt(r["end"])
        if r["holat"] == "sinov":
            sinov.append(line)
        elif r["holat"] == "faol":
            if r["end"] < now:
                qarz.append(line)
            else:
                faol.append(line)
                if r["end"] - now <= ESLATMA_KUN * DAY:
                    yaqin.append(line)
    ym = datetime.now(TZ).strftime("%Y-%m")
    oy = [p for p in st["payments"] if datetime.fromtimestamp(p["t"], TZ).strftime("%Y-%m") == ym]
    j = lambda xs: "\n".join(xs) or "—"
    return ("📊 <b>Hisobot</b>\n\n✅ Faol (" + str(len(faol)) + "):\n" + j(faol) +
            "\n\n🎁 Bepul sinovda (" + str(len(sinov)) + "):\n" + j(sinov) +
            "\n\n⏰ Muddati yaqin (" + str(len(yaqin)) + "):\n" + j(yaqin) +
            "\n\n🔴 To‘lamagan (" + str(len(qarz)) + "):\n" + j(qarz) +
            "\n\n💰 Shu oy: " + str(len(oy)) + " ta to‘lov = <b>" + som(sum(p["sum"] for p in oy)) + "</b>")


def on_admin(m, t):
    a = t.split()
    chat = m["chat"]["id"]
    if not a:
        return send(chat, YORDAM)
    if a[0] == "/hisobot":
        return send(chat, hisobot())
    if a[0] == "/korish":
        send(chat, "👀 Obunachi botga kirganda shuni ko‘radi:")
        send(chat, "👋 Assalomu alaykum!\n\nYopiq kanalni <b>" + str(SINOV_KUN) + " kun bepul</b> sinab ko‘ring. Keyin obuna: <b>" + som(NARX) + " / oy</b>.")
        return send(chat, "Sinov tugashidan oldin esa shu xabar boradi:\n\n⏰ Bepul sinovingiz tugaydi.\n\n" + tolov_matni())
    if a[0] == "/qosh" and len(a) >= 3:
        try:
            d = datetime.strptime(a[2], "%Y-%m-%d").replace(hour=23, minute=59, tzinfo=TZ)
        except ValueError:
            return send(chat, "Sana shunday yoziladi: 2027-01-15")
        rec = st["users"].get(a[1]) or {"name": " ".join(a[3:]) or "—", "username": ""}
        rec.update(holat="faol", end=int(d.timestamp()), reminded=False, last_pay=rec.get("last_pay"))
        st["users"][a[1]] = rec
        return send(chat, "✅ Qo‘shildi: ID " + a[1] + ", " + fmt(rec["end"]) + " gacha")
    if a[0] == "/chiqar" and len(a) >= 2:
        kick(a[1])
        if a[1] in st["users"]:
            st["users"][a[1]]["holat"] = "chiqarildi"
        return send(chat, "🚪 Chiqarildi: ID " + a[1])
    send(chat, YORDAM)


def on_update(u):
    if "my_chat_member" in u:
        m = u["my_chat_member"]
        if m["chat"]["type"] == "channel" and m["new_chat_member"]["status"] == "administrator":
            st["channel"] = m["chat"]["id"]
            if not ADMIN():
                st["admin"] = m["from"]["id"]
            send(ADMIN(), "✅ Kanal ulandi: <b>" + esc(m["chat"].get("title")) + "</b>\nSiz bot egasisiz.\n\n" + YORDAM)
        return
    if "callback_query" in u:
        q = u["callback_query"]
        tg("answerCallbackQuery", callback_query_id=q["id"])
        data = q.get("data", "")
        msg = q.get("message") or {}
        if msg:
            tg("editMessageReplyMarkup", chat_id=msg["chat"]["id"], message_id=msg["message_id"],
               reply_markup={"inline_keyboard": []})
        if data.startswith("sinov:"):
            return start_trial(q["from"])
        if q["from"]["id"] != ADMIN():
            return
        act, _, uid = data.partition(":")
        if act == "ok":
            approve(uid)
        elif act == "no":
            send(uid, "❌ Chekingiz tasdiqlanmadi. Savolingiz bo‘lsa, admin bilan bog‘laning.")
            send(ADMIN(), "❌ Rad etildi: ID " + uid)
        return
    m = u.get("message")
    if not m or m["chat"]["type"] != "private":
        return
    uid = m["from"]["id"]
    t = (m.get("text") or "").strip()
    if uid == ADMIN():
        return on_admin(m, t)
    if "photo" in m or "document" in m:
        if not ADMIN():
            return send(uid, "Bot hali sozlanmagan.")
        rec = user(m["from"])
        tg("copyMessage", chat_id=ADMIN(), from_chat_id=uid, message_id=m["message_id"], parse_mode="HTML",
           caption="🧾 <b>Chek</b>: " + who(m["from"]) + "\nID: <code>" + str(uid) + "</code>\nHolat: " + rec["holat"] +
                   ("\nHozirgi tugash: " + fmt(rec["end"]) if rec.get("end") else ""),
           reply_markup={"inline_keyboard": [[{"text": "✅ Tasdiqlash", "callback_data": "ok:" + str(uid)},
                                              {"text": "❌ Rad etish", "callback_data": "no:" + str(uid)}]]})
        return send(uid, "🕐 Chekingiz qabul qilindi, tez orada tekshiriladi.")
    is_new = str(uid) not in st["users"]
    rec = user(m["from"])
    if rec["holat"] == "yangi":
        send(uid, "👋 Assalomu alaykum!\n\nYopiq kanalni <b>" + str(SINOV_KUN) + " kun bepul</b> sinab ko‘ring. "
                  "Keyin obuna: <b>" + som(NARX) + " / oy</b>.",
             reply_markup={"inline_keyboard": [[{"text": "🎁 " + str(SINOV_KUN) + " kun bepul boshlash",
                                                 "callback_data": "sinov:" + str(uid)}]]})
    else:
        send(uid, welcome(rec))
    if is_new:
        send(ADMIN(), "👤 Botga yangi odam kirdi: " + who(m["from"]) + "\nID: <code>" + str(uid) + "</code>")


def check():
    now = int(time.time())
    rep = []
    for uid, r in st["users"].items():
        end = r.get("end")
        if not end or r["holat"] not in ("sinov", "faol"):
            continue
        if r["holat"] == "sinov":
            if end - now <= DAY and end > now and not r.get("reminded"):
                send(uid, "⏰ Bepul sinovingiz <b>" + fmt(end) + "</b> da tugaydi.\n\n" + tolov_matni())
                r["reminded"] = True
                rep.append("⏰ Sinov eslatildi: " + esc(r["name"]))
            if now > end:
                kick(uid)
                r["holat"] = "chiqarildi"
                send(uid, "Bepul sinov tugadi va kanaldan chiqarildingiz. Qaytish uchun to‘lov qilib, chekni shu botga yuboring.\n\n" + tolov_matni())
                rep.append("🚪 Sinovdan keyin chiqarildi: " + esc(r["name"]))
        else:
            if end - now <= ESLATMA_KUN * DAY and end > now and not r.get("reminded"):
                send(uid, "⏰ Obunangiz <b>" + fmt(end) + "</b> da tugaydi.\n\n" + tolov_matni())
                r["reminded"] = True
                rep.append("⏰ Eslatildi: " + esc(r["name"]))
            if now - end > IMKON_KUN * DAY:
                kick(uid)
                r["holat"] = "chiqarildi"
                send(uid, "Obunangiz muddati tugagani uchun kanaldan chiqarildingiz. Qaytish uchun to‘lov qilib, chekni shu botga yuboring.\n\n" + tolov_matni())
                rep.append("🚪 Chiqarildi: " + esc(r["name"]))
    if rep:
        send(ADMIN(), "📋 <b>Bot xabari</b>\n" + "\n".join(rep))


# ---------- Ishga tushirish ----------
res = tg("getUpdates", offset=st["offset"], timeout=0, allowed_updates=["message", "callback_query", "my_chat_member"])
if not res.get("ok"):
    print("getUpdates xatosi:", res.get("description"))
    sys.exit(1)
for upd in res["result"]:
    st["offset"] = upd["update_id"] + 1
    try:
        on_update(upd)
    except Exception as e:
        print("Xato:", e)
if CH():
    check()

if json.dumps(st, sort_keys=True) != before:
    save(st)
print("OK:", len(res["result"]), "ta yangilanish")
