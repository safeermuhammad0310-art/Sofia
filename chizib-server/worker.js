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

const KUCH = ["throw", "boomerang", "shoot:self", "shoot:ink", "shoot:ball", "shoot:needle", "shoot:bullet", "shoot:bomb", "shoot:letter", "shoot:arrow", "shoot:rocket", "throw:dart", "pull", "drop", "ride", "beast", "fly", "bolt", "freeze", "burn", "wind", "water", "sound", "shield", "heal", "spin", "love", "flash", "web", "slow", "grow", "hide"];
const LIST = NAMES.trim().split(/\r?\n/);
const PROMPT = `The image is a quick finger doodle drawn in a cartoon stickman duel game. Whatever it shows becomes the fighter's weapon. Players draw weapons and gear most often: before anything else ask which weapon in LIST it could be. It can also be anything else: object, animal, food, vehicle, place, symbol, or a written word (then it is the thing the word names, in Uzbek, Russian or English).
Decide the single most likely thing. Be specific and sensible about crude lines.
How crude weapons look: a long straight shaft with a small triangle or diamond at one end = spear; the same with feathers at the other end = arrow; an arc closed by a string, with or without an arrow = bow; such an arc across a stock = crossbow; shaft with three prongs = trident; shaft with a spiked ball = mace; spiked ball on a chain = flail; shaft with a big curved blade across the top = scythe; short curved blade on a handle = sickle; Y shape with a band = slingshot; flat star with a hole = shuriken; two sticks joined by a chain = nunchaku; long slightly curved blade = katana; wide curved blade = sabre; L shape with a long barrel = pistol; crest or round disc with a cross or rim = shield; block on a shaft = warhammer; oval with a grid and a lever = grenade.
Answer with ONLY one line of JSON, no other text:
{"known":"<exact entry from LIST if it is precisely that thing, otherwise null>","en":"<English name>","name":"<Uzbek name in Latin script, 1-3 words>","power":"<one of POWERS>","long":<true if it is a long thing held by one end>,"color":"<#rrggbb the lively typical colour of the real thing, white only if it is truly white>"}
power = what that thing would most naturally and funnily do to an opponent: throw=thrown; boomerang=thrown and flies back; throw:dart=pointed long thing flies tip first; pull=lashes out and drags the enemy closer; shoot:self=fires small copies of itself; shoot:ink|ball|needle|bullet|bomb|letter|arrow|rocket; drop=giant one falls from the sky (big or heavy things); ride=ridden to ram; beast=runs and bites; fly=flies over and bombs; bolt=lightning; freeze=ice; burn=fire; wind; water=water jet; sound=sound waves; shield=protects; heal=eaten or heals; spin=whirl attack; love=dizzy with love; flash=blinds; web=entangles; slow=slows time; grow=makes fighter giant; hide=invisible. Hard round food is thrown, soft or sweet food heals.
Powers of common things: bomb=shoot:bomb, gun=shoot:bullet, rocket=fly, ghost=hide, heart=love.
Uzbek examples: samovar=Samovar, tandoor oven=Tandir, skullcap=Do‘ppi, dutar=Dutor, cauldron=Qozon, kettlebell=Tosh, bomb=Bomba, bow=Kamon, ghost=Arvoh, robot=Robot, heart=Yurak, rocket=Raketa.
A real person, a religious symbol, a flag or a rude drawing: answer with some harmless funny object instead.
POWERS: ${KUCH.join(", ")}
LIST: ${LIST.slice(345).join(", ")}`;
const SYN = "bricks=brick,minigun=heavy_machine_gun,gatling gun=heavy_machine_gun,sea horse=seahorse,clay oven=tandoor,kippah=skullcap,taqiyah=skullcap,lute=dutar,sitar=dutar,land mine=landmine,naval mine=landmine,missiles=missile,ironing=iron,clothes iron=iron,vacuum=vacuum_cleaner,gas tank=gas_cylinder,propane=gas_cylinder,gas canister=gas_cylinder,hairdryer=hair_dryer,hair blower=hair_dryer,stone=rock,stone block=rock,ghost smile=ghost,red heart=heart,rocket launch=rocket,robot face=robot,bot=robot,alien stare=alien,shambling zombie=zombie,dracula=vampire,djinn=genie,djinni=genie,wolf head=wolf,fox head=fox,ram profile=ram,bull=bison,ox=bison,buffalo=bison,hippopotamus=hippo,hippo head=hippo,alpaca=llama,chicken=rooster,newborn chick=chick,baby chick=chick,turkey=turkey_bird,eagle head=eagle,hawk=eagle,t rex=dinosaur,dinosaur rex=dinosaur,t rex skull=dinosaur,tyrannosaurus rex=dinosaur,diplodocus=sauropod,brontosaurus=sauropod,gecko=lizard,sea lion=seal,pufferfish=blowfish,puffer fish=blowfish,fugu=blowfish,sea star=starfish,prawn=shrimp,giant squid=squid,seashell=shell,sea shell=shell,spiral shell=shell,conch=shell,beetle shell=beetle,bug=beetle,ladybird=ladybug,lady bug=ladybug,lady beetle=ladybug,roach=cockroach,housefly=fly,fly insect=fly,earth worm=worm,earthworm=worm,spiderweb=spider_web,web spider=spider_web,cobweb=spider_web,paw print=paw,pawprint=paw,paw prints=paw,dragon face=dragon_head,tulips=tulip,xmas tree=christmas_tree,tree christmas=christmas_tree,four leaf clover=clover,maize=corn,ear of corn=corn,pepper=chili,chili pepper=chili,pepper hot=chili,hot pepper=chili,aubergine=eggplant,tangerine=orange,orange slice=orange,cherries=cherry,kiwi fruit=kiwi,coconuts=coconut,pumpkin lantern=pumpkin,jack o lantern=pumpkin,halloween pumpkin=pumpkin,naan=flatbread,pita=flatbread,cheese wedge=cheese,meat on bone=meat,ham shank=meat,meat bone=meat,chicken leg=drumstick,chicken drumstick=drumstick,poultry leg=drumstick,chicken thighs=drumstick,easter egg=egg,french fries=fries,doner=burrito,shawarma=burrito,doner kebab=burrito,kebab spit=kebab,skewer=kebab,kebabs=kebab,shish kebab=kebab,barbecue=kebab,sausages ribbon=sausage,ramen=noodles,ramen dining=noodles,steaming bowl=noodles,chocolate bar=chocolate,wrapped sweet=candy,honey pot=honey,honeypot=honey,honey jar=honey,ice cubes=ice_cube,ice=ice_cube,crossed bones=bone,beer bottle=bottle,glass bottle=bottle,water bottle=bottle,bottle water=bottle,beer stein=beer,beer mug=beer,milk carton=milk,glass of milk=milk,soda=cola,soda can=cola,drink soda=cola,cup soda=cola,cup straw=cola,cup with straw=cola,poo=poop,turd=poop,pile of poo=poop,flame=fire,drop=water_drop,droplet=water_drop,water=water_drop,waves=wave,big wave=wave,tsunami=wave,water wave=wave,saturn=planet,ringed planet=planet,planet ringed=planet,globe=earth,planet earth=earth,globe with meridians=earth,meteor=comet,asteroid=comet,boom=explosion,bang=explosion,blast=explosion,explosion rays=explosion,collision=explosion,delivery drone=drone,jet fighter=fighter_jet,airplane jet=fighter_jet,jet=fighter_jet,battleship=warship,destroyer=warship,race car=racing_car,moped=scooter,vespa=scooter,motor scooter=scooter,scooter kick=kick_scooter,manual wheelchair=wheelchair,sleigh=sled,sledge=sled,gas pump=fuel_pump,fuel=fuel_pump,gas station=fuel_pump,gasoline=fuel_pump,oil drum=barrel,oil barrel=barrel,life ring=buoy,lifebuoy=buoy,lifebelt=buoy,life buoy=buoy,ring buoy=buoy,present=gift,gift box=gift,wrapped gift=gift,party balloon=balloon,balloons=balloon,firework=fireworks,firework rocket=fireworks,trophy cup=trophy,sports medal=medal,flag triangle=flag,die=dice,dice five=dice,game die=dice,gamepad=game_controller,joystick=game_controller,controller=game_controller,xbox controller=game_controller,video game=game_controller,yo yo=yoyo,bowling pin=bowling,bowling strike=bowling,flying disc=frisbee,ice skates=ice_skate,ice skating=ice_skate,skis=ski,skiing=ski,fishing pole=fishing_rod,fishing=fishing_rod,fishing hook=fishing_rod,fish hook=hook,bullseye=target,knight=chess_knight,horse chess=chess_knight,playing cards=playing_card,cards=playing_card,card joker=playing_card,poker hand=playing_card,joker=playing_card,puzzle piece=puzzle,jigsaw piece=puzzle,sunglasses=glasses_sun,high heels=high_heel,high heel shoe=high_heel,heels=high_heel,high heeled shoe=high_heel,sandal=slipper,slippers=slipper,thong sandal=slipper,boots=boot,hiking boot=boot,leather boot=boot,gloves=glove,hand glove=glove,mitten=glove,large dress=dress,necktie=tie,diamond ring=ring,wedding ring=ring,big diamond ring=ring,witch hat=magic_hat,wizard hat=magic_hat,pointy hat=magic_hat,hand fan=fan_hand,folding fan=fan_hand,folding hand fan=fan_hand,ringing bell=bell,ukulele=banjo,tambourine=doira,tamborine=doira,musical note=music_note,music=music_note,musical notes=music_note,music notes=music_note,battery full=battery,electric plug=plug,cog=gear,settings=gear,gears=gear,spanner=wrench,bolt=nut_bolt,nut=nut_bolt,screw=nut_bolt,bolt screw=nut_bolt,nut and bolt=nut_bolt,tool box=toolbox,extinguisher=fire_extinguisher,tissue roll=toilet_paper,toilet roll=toilet_paper,roll of paper=toilet_paper,soap bar=soap,mousetrap=mouse_trap,wolf trap=mouse_trap,bear trap=mouse_trap,butterfly net=net,fishing net=net,birdcage=cage,bird cage=cage,padlock=lock,lock closed=lock,locked=lock,handcuffed=handcuffs,timer=hourglass_trap,stopwatch=hourglass_trap,timer clock=hourglass_trap,money bags=money_bag,moneybag=money_bag,coins=coin,dollar coin=coin,two coins=coin,money=banknote,cash=banknote,dollar bill=banknote,bill=banknote,dollar banknote=banknote,treasure=treasure_chest,open treasure chest=treasure_chest,chest=treasure_chest,news=newspaper,scroll unfurled=scroll,script=scroll,poison=dynamo_bulb_poison,poison bottle=dynamo_bulb_poison,flask=potion,round flask=potion,potion ball=potion,flask round=potion,magic potion=potion,pills=pill,capsule=pill,log=stick_wood,wood=stick_wood,wood log=stick_wood,wood pile=stick_wood,wheel barrow=wheelbarrow,ladle=well_bucket_ladle,soup ladle=well_bucket_ladle,kitchen ladle=well_bucket_ladle,electric kettle=kettle,grave=tombstone,gravestone=tombstone,headstone=tombstone,moai=pickle_statue,stone statue=pickle_statue,watchtower=tower,white tower=tower,tokyo tower=tower,yurt=hut,cart=shopping_cart".split(",").map(x => x.split("="));
const MOS = new Map(LIST.map(n => [n.toLowerCase().replace(/[_-]/g, " "), n]));
for (const [a, b] of [...SYN, ["teacup", "cup"], ["automobile", "car"], ["handbag", "purse"], ["bike", "bicycle"], ["motorcycle", "motorbike"], ["gun", "pistol"], ["handgun", "pistol"], ["revolver", "pistol"], ["water pistol", "pistol"], ["assault rifle", "machine_gun"], ["submachine gun", "machine_gun"], ["ak-47", "machine_gun"], ["shotgun", "rifle"], ["sniper rifle", "rifle"], ["javelin", "spear"], ["lance", "spear"], ["pike", "spear"], ["harpoon", "spear"], ["bow and arrow", "bow"], ["archery bow", "bow"], ["longbow", "bow"], ["pitchfork", "trident"], ["morning star", "mace"], ["ball and chain", "flail"], ["war hammer", "warhammer"], ["sledgehammer", "warhammer"], ["mallet", "warhammer"], ["poleaxe", "halberd"], ["double axe", "battle_axe"], ["double-bladed axe", "battle_axe"], ["double-headed axe", "battle_axe"], ["battle axe", "battle_axe"], ["ninja star", "shuriken"], ["throwing star", "shuriken"], ["nunchucks", "nunchaku"], ["hand grenade", "grenade"], ["tnt", "dynamite"], ["firecracker", "dynamite"], ["scimitar", "sabre"], ["saber", "sabre"], ["cutlass", "sabre"], ["samurai sword", "katana"], ["bazooka", "rocket_launcher"], ["rpg", "rocket_launcher"], ["pick", "pickaxe"], ["wooden club", "club"], ["spiked club", "club"], ["wand", "magic_wand"], ["wizard staff", "staff"], ["magic staff", "staff"], ["chains", "chain"], ["knuckle duster", "brass_knuckles"], ["breastplate", "armor"], ["body armor", "armor"], ["armour", "armor"], ["chestplate", "armor"], ["horseshoe magnet", "magnet"], ["boxing gloves", "boxing_glove"], ["dumbbell", "kettlebell"], ["bugle", "war_horn"], ["laser gun", "ray_gun"], ["blaster", "ray_gun"], ["bullwhip", "whip"], ["trebuchet", "catapult"], ["television set", "television"], ["tv", "television"], ["sofa", "couch"], ["ice cream cone", "ice_cream"], ["lightning bolt", "lightning"], ["tee shirt", "t-shirt"], ["plane", "airplane"], ["electric guitar", "guitar"], ["ship", "cruise_ship"], ["cell phone", "cell_phone"], ["smartphone", "cell_phone"], ["phone", "cell_phone"], ["football", "soccer_ball"]]) if (LIST.includes(b)) MOS.set(a, b);
const MODEL = ["@cf/google/gemma-4-26b-a4b-it", "@cf/meta/llama-4-scout-17b-16e-instruct"];

async function tani(env, img, taxmin) {
  const matn = PROMPT + (taxmin.length ? `\nHINT: a small stroke classifier that only knows LIST guesses: ${taxmin.map(([n, p]) => n + " " + Math.round(p * 100) + "%").join(", ")}. It knows 600 things. If its first guess is above 50% and plausible for the picture, answer with it. If the picture clearly shows something else or a written word, ignore the hint.` : "");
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
