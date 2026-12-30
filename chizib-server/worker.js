// "Chizib ur!" serveri: ikki telefonni bog'laydigan xona + rasmni tanish.
// Obuna botiga aloqasi yo'q, alohida turadi. Shaxsiy ma'lumot saqlanmaydi.
import { DurableObject } from "cloudflare:workers";
import NAMES from "./names.txt";

const OK_ORIGIN = o => /^https:\/\/safeermuhammad0310-art\.github\.io$/.test(o || "") || /^http:\/\/127\.0\.0\.1(:\d+)?$/.test(o || "");
const cors = o => ({ "Access-Control-Allow-Origin": o, "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST", "Vary": "Origin" });

export class Xona extends DurableObject {
  async fetch(req) {
    const key = new URL(req.url).searchParams.get("k") || "";
    if (!/^[a-z0-9]{8,24}$/.test(key)) return new Response("k", { status: 400 });
    const egalar = (await this.ctx.storage.get("egalar")) || [];
    let i = egalar.indexOf(key);
    if (i < 0) {
      if (egalar.length >= 2) { // to'la: lekin eskisi ulanmagan bo'lsa ham joyini saqlaymiz
        const [a, b] = Object.values(new WebSocketPair()); b.accept(); b.send('{"t":"tola"}'); b.close(4001, "tola");
        return new Response(null, { status: 101, webSocket: a });
      }
      i = egalar.length; egalar.push(key); await this.ctx.storage.put("egalar", egalar);
    }
    await this.ctx.storage.setAlarm(Date.now() + 6 * 3600e3);
    for (const w of this.ctx.getWebSockets("" + i)) try { w.close(4002, "yangi ulanish"); } catch {}
    const [a, b] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(b, ["" + i]);
    const raqib = this.jonli(1 - i);
    b.send(JSON.stringify({ t: "sen", i, raqib: raqib.length > 0 }));
    for (const w of raqib) w.send('{"t":"raqib","bor":true}');
    return new Response(null, { status: 101, webSocket: a });
  }
  jonli(i) { return this.ctx.getWebSockets("" + i).filter(w => w.readyState === 1); }
  webSocketMessage(ws, m) {
    if (typeof m !== "string" || m.length > 120000) return;
    if (m === "p") return ws.send("p");
    const i = +this.ctx.getTags(ws)[0];
    for (const w of this.jonli(1 - i)) try { w.send(m); } catch {}
  }
  webSocketClose(ws, kod) {
    const i = +this.ctx.getTags(ws)[0]; if (kod === 4002) return;
    if (!this.jonli(i).filter(w => w !== ws).length) for (const w of this.jonli(1 - i)) try { w.send('{"t":"raqib","bor":false}'); } catch {}
  }
  webSocketError(ws) { this.webSocketClose(ws, 1006); }
  async alarm() { for (const w of this.ctx.getWebSockets()) try { w.close(4003, "vaqt"); } catch {} await this.ctx.storage.deleteAll(); }
}

const KUCH = ["throw", "boomerang", "shoot:self", "shoot:ink", "shoot:ball", "shoot:needle", "shoot:bullet", "shoot:bomb", "shoot:letter", "drop", "ride", "beast", "fly", "bolt", "freeze", "burn", "wind", "water", "sound", "shield", "heal", "spin", "love", "flash", "web", "slow", "grow", "hide"];
const LIST = NAMES.trim().split(/\r?\n/);
const PROMPT = `The image is a quick finger doodle drawn in a cartoon stickman duel game. Whatever it shows becomes the fighter's weapon. It can be anything: object, animal, food, vehicle, place, symbol, or a written word (then it is the thing the word names, in Uzbek, Russian or English).
Decide the single most likely thing. Be specific and sensible about crude lines.
Answer with ONLY one line of JSON, no other text:
{"known":"<exact entry from LIST if it is precisely that thing, otherwise null>","en":"<English name>","name":"<Uzbek name in Latin script, 1-3 words>","power":"<one of POWERS>","long":<true if it is a long thing held by one end>,"color":"<#rrggbb the lively typical colour of the real thing, white only if it is truly white>"}
power = what that thing would most naturally and funnily do to an opponent: throw=thrown; boomerang=thrown and flies back; shoot:self=fires small copies of itself; shoot:ink|ball|needle|bullet|bomb|letter; drop=giant one falls from the sky (big or heavy things); ride=ridden to ram; beast=runs and bites; fly=flies over and bombs; bolt=lightning; freeze=ice; burn=fire; wind; water=water jet; sound=sound waves; shield=protects; heal=eaten or heals; spin=whirl attack; love=dizzy with love; flash=blinds; web=entangles; slow=slows time; grow=makes fighter giant; hide=invisible. Hard round food is thrown, soft or sweet food heals.
Powers of common things: bomb=shoot:bomb, bow=shoot:needle, gun=shoot:bullet, rocket=fly, ghost=hide, heart=love.
Uzbek examples: samovar=Samovar, tandoor oven=Tandir, skullcap=Do‘ppi, dutar=Dutor, cauldron=Qozon, kettlebell=Tosh, bomb=Bomba, bow=Kamon, ghost=Arvoh, robot=Robot, heart=Yurak, rocket=Raketa.
A real person, a religious symbol, a flag or a rude drawing: answer with some harmless funny object instead.
POWERS: ${KUCH.join(", ")}
LIST: ${LIST.join(", ")}`;
const MOS = new Map(LIST.map(n => [n.toLowerCase().replace(/[_-]/g, " "), n]));
for (const [a, b] of [["teacup", "cup"], ["automobile", "car"], ["handbag", "purse"], ["bike", "bicycle"], ["motorcycle", "motorbike"], ["gun", "rifle"], ["television set", "television"], ["tv", "television"], ["sofa", "couch"], ["ice cream cone", "ice_cream"], ["lightning bolt", "lightning"], ["tee shirt", "t-shirt"], ["plane", "airplane"], ["electric guitar", "guitar"], ["ship", "cruise_ship"], ["cell phone", "cell_phone"], ["smartphone", "cell_phone"], ["phone", "cell_phone"], ["football", "soccer_ball"]]) if (LIST.includes(b)) MOS.set(a, b);
const MODEL = ["@cf/google/gemma-4-26b-a4b-it", "@cf/meta/llama-4-scout-17b-16e-instruct"];

async function tani(env, img, taxmin) {
  const matn = PROMPT + (taxmin.length ? `\nHINT: a small stroke classifier that only knows LIST guesses: ${taxmin.map(([n, p]) => n + " " + Math.round(p * 100) + "%").join(", ")}. If its first guess is above 50% and plausible for the picture, prefer it. If the picture clearly shows something else or a written word, ignore the hint.` : "");
  let xato = "";
  for (const m of MODEL) try {
    const r = await env.AI.run(m, { messages: [{ role: "user", content: [{ type: "text", text: matn }, { type: "image_url", image_url: { url: img } }] }], max_tokens: 400, temperature: 0.1, chat_template_kwargs: { enable_thinking: false } });
    let s = r?.response ?? r?.choices?.[0]?.message?.content ?? ""; if (typeof s !== "string") s = JSON.stringify(s);
    const j = JSON.parse(s.slice(s.indexOf("{"), s.lastIndexOf("}") + 1));
    const qisqa = (v, n) => typeof v === "string" ? v.replace(/[<>"&]/g, "").trim().slice(0, n) : "";
    const en = qisqa(j.en, 40).toLowerCase(), known = LIST.includes(j.known) ? j.known : MOS.get(en) || null, power = KUCH.includes(j.power) ? j.power : "throw";
    return { known, en, name: qisqa(j.name, 26), power: power === "boomerang" ? "boom" : power, long: j.long === true, color: /^#[0-9a-f]{6}$/i.test(j.color) ? j.color : null, model: m };
  } catch (e) { xato += m + ": " + String(e?.message || e).slice(0, 160) + " | "; }
  throw new Error(xato);
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), o = req.headers.get("Origin");
    if (u.pathname === "/") return new Response("Chizib ur!");
    if (!OK_ORIGIN(o)) return new Response("yo'q", { status: 403 });
    if (u.pathname === "/ws") {
      const x = (u.searchParams.get("x") || "").toUpperCase();
      if (!/^[A-Z0-9]{4,8}$/.test(x) || req.headers.get("Upgrade") !== "websocket") return new Response("xona", { status: 400 });
      return env.XONA.get(env.XONA.idFromName(x)).fetch(req);
    }
    if (u.pathname === "/see") {
      if (req.method === "OPTIONS") return new Response(null, { headers: cors(o) });
      if (req.method !== "POST") return new Response("post", { status: 405 });
      const j = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { ...cors(o), "content-type": "application/json" } });
      const ip = req.headers.get("CF-Connecting-IP") || "0";
      if (env.CHEK && !(await env.CHEK.limit({ key: ip })).success) return j({ xato: "sekinroq" }, 429);
      const t = await req.text(); if (t.length > 90000) return j({ xato: "katta" }, 413);
      let img, tx = []; try { const q = JSON.parse(t); img = q.img; if (Array.isArray(q.tx)) tx = q.tx.slice(0, 5).filter(a => Array.isArray(a) && LIST.includes(a[0]) && typeof a[1] === "number"); } catch {} if (typeof img !== "string" || !/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(img)) return j({ xato: "rasm" }, 400);
      try { return j(await tani(env, img, tx)); } catch (e) { console.log("tani", e.message); return j({ xato: "ai", izoh: e.message.slice(0, 400) }, 502); }
    }
    return new Response("?", { status: 404 });
  },
};
