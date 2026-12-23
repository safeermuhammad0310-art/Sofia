"""O'yin botini (@Bozorsinovibot) sozlash: nomi, tavsifi, rasmi, menyu tugmasi. Deploy workflow ishga tushiradi, token OYIN_BOT sirida."""
import json, os, re, sys, time, unicodedata, urllib.request, urllib.error

# telefon klaviaturasi chiziqchani uzunrog'iga almashtirib qo'yadi: qaytaramiz
XOM = re.sub(r"\s+", "", re.sub("[\u2010-\u2015\u2212\ufe58\ufe63\uff0d]", "-", os.environ.get("OYIN_BOT", "")))
# rasmdan ko'chirilganda lotin harfi o'xshash kirill harfiga aylanib qoladi
XOM = XOM.translate(str.maketrans("АВЕКМНОРСТУХІЈЅаеорсухіјѕ", "ABEKMHOPCTYXIJSaeopcyxijs"))
m = re.search(r"\d{6,}:[A-Za-z0-9_-]{30,}", XOM)
if "--tozala" in sys.argv:  # workflow uchun: Telegram tan olgan token yoki "yoq" (shunda o'yindagi tugma yashirin turadi)
    try:
        u = json.loads(urllib.request.urlopen("https://api.telegram.org/bot" + m.group(0) + "/getMe", timeout=30).read())["result"]["username"]
    except Exception:
        u = ""
    sys.stdout.write(m.group(0) if u == "Bozorsinovibot" else "yoq"); raise SystemExit
if not m:
    x = XOM
    q = x.split(":")  # qiymatning o'zi emas, faqat shakli chiqadi
    print("Token shakli noto'g'ri: uzunligi", len(x), "| ikki nuqta:", len(q) - 1, "| bo'laklar uzunligi:", [len(i) for i in q][:4], "| boshi raqammi:", q[0].isdigit(), "| lotindan boshqa belgi:", [unicodedata.name(c, "?") for c in x if not re.match(r"[A-Za-z0-9_:-]", c)])
    raise SystemExit
API = "https://api.telegram.org/bot" + m.group(0) + "/"
GAME = "https://safeermuhammad0310-art.github.io/Sofia/bozor-sinovi/"


def call(method, data, ctype="application/json"):
    body = data if isinstance(data, bytes) else json.dumps(data).encode()
    for n in range(4):  # tarmoq uzilsa, qayta urinadi
        try:
            r = json.loads(urllib.request.urlopen(urllib.request.Request(API + method, body, {"Content-Type": ctype}), timeout=30).read())
            break
        except urllib.error.HTTPError as e:
            r = json.loads(e.read() or b"{}")
            break
        except Exception as e:  # xabarda token chiqib qolmasin
            r = {"ok": False, "description": type(e).__name__}
            time.sleep(4)
    print(method, "OK" if r.get("ok") else "XATO: " + str(r.get("description")))
    return r.get("result") or {}


me = call("getMe", {})
if me.get("username") != "Bozorsinovibot":
    raise SystemExit("Bu token @Bozorsinovibot niki emas: @" + str(me.get("username")))
print("asosiy ilova yoqilgan:", me.get("has_main_web_app"))
if call("getMyName", {}).get("name") != "Marketfather":
    call("setMyName", {"name": "Marketfather"})
call("setMyShortDescription", {"short_description": "Marketing o‘yini. Bozorni kim boshqaradi: siz yoki raqib? @safeeruz"})
call("setMyDescription", {"description": "Biznes oching, raqibni yenging va har yili kengaying. Boshlash uchun “O‘yin” tugmasini bosing."})
call("setChatMenuButton", {"menu_button": {"type": "web_app", "text": "O‘yin", "web_app": {"url": GAME}}})
b = "mfather7f3a"
img = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "logo.jpg"), "rb").read()
form = (f'--{b}\r\nContent-Disposition: form-data; name="photo"\r\n\r\n' + json.dumps({"type": "static", "photo": "attach://rasm"}) +
        f'\r\n--{b}\r\nContent-Disposition: form-data; name="rasm"; filename="logo.jpg"\r\nContent-Type: image/jpeg\r\n\r\n').encode() + img + f"\r\n--{b}--\r\n".encode()
call("setMyProfilePhoto", form, "multipart/form-data; boundary=" + b)
