/* HUDUD JANGI: har hududning odamlari va o'ziga xos reklama turlari.
   ZR[i]: tartib JANG.ZN dagidek. a odamlar, L: [asosiy kanal (TIZIM.REK kaliti), nomi, moslik koeffitsienti, izoh]. CITY: butun shaharga chiqadigan kanallar. */
(function(){const J=window.JANG;
J.CITY=['sms','tv'];
J.ZR=[
{a:'Sotuvchilar va uy bekalari. Qo‘li band, telefonga kam qaraydi, tanishining gapiga ishonadi.',L:[
 ['radio','Bozor radiosi',1.3,'Rastalar orasida kun bo‘yi eshitiladi. Qo‘li band odamning ham qulog‘i bo‘sh.'],
 ['varaqa','Rastalarda varaqa',1.2,'Xaridorning sumkasiga qo‘lma-qo‘l solib beriladi.'],
 ['tadbir','Sinab ko‘rish rastasi',1.2,'Odam ushlab, sinab ko‘radi, keyin oladi. Bozorda shunga o‘rganishgan.'],
 ['mikro','Sotuvchilar tavsiyasi',1.1,'Beshta taniqli sotuvchi o‘z mijoziga sizni aytadi.'],
 ['bilbord','Darvozadagi bilbord',.95,'Hamma tagidan o‘tadi, lekin shoshib o‘tadi.'],
 ['target','Bozor atrofiga target',.55,'Telefon cho‘ntakda, qo‘l esa sumkada.']]},
{a:'Yo‘lovchilar va har kuni qatnaydiganlar. Shoshgan, lekin poyezd kutganda bekor o‘tiradi.',L:[
 ['bilbord','Kutish zali ekrani',1.3,'Poyezd kutgan odam baribir ekranga qaraydi.'],
 ['tg','Yo‘lovchilar kanali',1.2,'Yo‘lda hamma telefon o‘qiydi.'],
 ['radio','Taksilar radiosi',1.1,'Vokzaldan chiqqan har bir taksida eshitiladi.'],
 ['varaqa','Perronda varaqa',.9,'Ba’zilar o‘qiydi, ba’zilar darrov tashlaydi.'],
 ['target','Vokzal atrofiga target',.9,'Shu yerda turgan telefonlarga ko‘rinadi. Yarmi esa shahardan ketyapti.'],
 ['tadbir','Maydonda tadbir',.55,'Poyezdga kechikayotgan odam tadbirda to‘xtamaydi.']]},
{a:'Talabalar. Puli oz, guruh bo‘lib yuradi, telefondan chiqmaydi, yoqqanini darrov ulashadi.',L:[
 ['mikro','Talaba blogerlar',1.3,'O‘zi kabi talabaning gapi reklamaga o‘xshamaydi.'],
 ['tg','Guruh chatlari',1.2,'Bitta post butun kursga yetib boradi.'],
 ['smm','Hazil videolar sahifasi',1.2,'Yoqsa, do‘stiga o‘zi yuboradi. Sekin boshlanadi, uzoq ishlaydi.'],
 ['tadbir','Talabalar bayrami',1.15,'Tekin narsa bo‘lsa, butun guruh keladi.'],
 ['bilbord','Kirish oldidagi bilbord',.85,'Ko‘rishadi, lekin telefondan bosh ko‘targanda.'],
 ['pr','Gazetada maqola',.5,'Gazetani bu yerda faqat domla o‘qiydi.']]},
{a:'Yosh oilalar. Yangi ko‘chib kelgan, qo‘shnilar chatida o‘tiradi, bolasi uchun tanlaydi.',L:[
 ['tg','Qo‘shnilar chati',1.3,'Yangi ko‘chgan odam hamma narsani shu chatdan so‘raydi.'],
 ['target','Shu uylarga target',1.25,'Reklama faqat shu mahalladagi telefonlarga chiqadi.'],
 ['tadbir','Hovlida oila bayrami',1.2,'Bolasi kelsa, ota-onasi ham keladi.'],
 ['varaqa','Liftdagi e’lon',1.1,'Liftda 40 soniya qaraydigan boshqa narsa yo‘q.'],
 ['mikro','Onalar blogerlari',1.1,'Ona boshqa onaning tajribasiga ishonadi.'],
 ['radio','Shahar radiosi',.55,'Uyda bola uxlayapti, radio o‘chiq.']]},
{a:'Ofis xodimlari, sayr qiluvchilar va mehmonlar. Ko‘rgan narsasini suratga oladi, mashhurini tanlaydi.',L:[
 ['bilbord','Bosh ko‘cha bilbordi',1.3,'Svetofor 90 soniya qizil yonadi. Hamma o‘qiydi.'],
 ['bloger','Maydonda bloger videosi',1.2,'Tanish joy, tanish yuz. Video tez tarqaladi, janjal ham bo‘lishi mumkin.'],
 ['pr','Shahar nashrida maqola',1.2,'Ofisda ertalab shu nashr o‘qiladi.'],
 ['tadbir','Maydonda katta tadbir',1.1,'Sayrga chiqqanlar o‘zi kelib qo‘shiladi.'],
 ['target','Markazga target',.95,'Yetib boradi, lekin bu yerda hamma reklama beradi.'],
 ['varaqa','Ko‘chada varaqa',.55,'Qo‘liga oladi, keyingi chelakka tashlaydi.']]}];
})();
