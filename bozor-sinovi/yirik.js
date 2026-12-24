/* KATTA BIZNES VAZIYATLARI: uzoq o'ynaydiganlar uchun. Y(nechanchi yildan, savol, vaziyat, ...javoblar). Har qanday biznesga mos.
   To'g'ri javob eng uzuni bo'lib qolmasin: node len.js bilan tekshirilgan. */
(function(){const O=(z,t,f,k,w)=>{const o=[t,f,z,k,w];o.dressed=1;o.rw=1;return o},g=(...x)=>O('good',...x),m=(...x)=>O('mid',...x),b=(...x)=>O('bad',...x);
const L=window.YIRIK=[],Y=(yl,q,s,...o)=>L.push({yl,q,s,rot:1,hard:1,mk:1,o});
/* ---------- 5-YILDAN ---------- */
Y(5,"Endi reklamani kimga qaratasiz?","Shaharda sizni 100 kishidan 91 tasi biladi. Reklama byudjeti esa hali ham “bizni taniting” degan maqsadga ketyapti.",
 g("Bilganlarga bugun kelish uchun sabab beraman",[4,13,5],"Tanishdan harakatga","Taniydigan odam ko‘p edi. Faqat “nega aynan bugun?” degan savolga javob yo‘q ekan."),
 b("Qolgan 9 kishiga ham yetkazaman: 100% tanilgan brend bo‘lish kamdan kam biznesga nasib qiladi",[-9,3,1],"Tanilish poygasi","O‘sha 9 kishidan to‘rttasi boshqa shaharga ko‘chib ketgan ekan."),
 m("Reklamani butunlay to‘xtatib, pulini tejayman, baribir hamma biladi",[7,-9,-2],"Jim qolish","Olti oydan keyin so‘rovda 91 emas, 74 chiqdi."),
 m("Reklamani o‘zgartirmayman, ishlab turgan narsaga tegish kerak emas",[-2,3,1],"Odat","Ishlayapti. Faqat allaqachon bajarilgan ishni."));
Y(5,"Shu yilgi g‘oyalardan qaysi birini boshlaysiz?","Jamoa 14 ta yangi g‘oya olib keldi: hammasi zo‘r. Pul va odam esa bittasiga yetadi. Hamma o‘zinikini himoya qilyapti.",
 g("Har birini bir haftalik arzon sinovdan o‘tkazaman",[1,11,6],"Arzon sinov","14 tadan 11 tasi bir haftada o‘zi “yo‘q” dedi. Hech kim xafa bo‘lmadi: raqam aytdi."),
 b("Eng tajribali xodim g‘oyasini tanlayman, uning sezgisi yillar davomida bizni aldamagan",[-7,2,-4],"Obro‘ga qarab tanlash","Tajribasi eski bozordan edi. Yoshlar esa keyingi yil g‘oya olib kelmadi."),
 m("Hammasini ozgina-ozgina boshlab yuboraman, birortasi albatta ishlaydi",[-8,6,0],"Sochilish","14 ta ish boshlandi. Bittasi ham oxiriga yetmadi."),
 m("Ovozga qo‘yaman: ko‘pchilik nima desa, shu",[-2,4,3],"Ovoz berish","Eng yoqimlisi yutdi. Eng foydalisi beshinchi bo‘ldi."));
Y(5,"Doimiy mijozlarga nima qilasiz?","So‘nggi yilda yangi mijozlar 40% ko‘paydi, lekin umumiy son joyida turibdi. Hisobladingiz: eskilar xuddi shu tezlikda ketyapti.",
 g("Bir oy yangi mijoz reklamasini to‘xtatib, ketish sababini topaman",[2,9,11],"Teshik chelak","Chelakka suv quyishni to‘xtatdingiz va teshigini ko‘rdingiz: uchinchi xariddan keyin hech kim yozmas ekan."),
 b("Yangi mijoz reklamasini ikki barobar oshiraman: kelgan ketgandan ko‘p bo‘lsa, biznes o‘saveradi",[-12,9,-4],"Tezroq quyish","Chelak teshigi ham ikki barobar tez oqdi."),
 m("Ketganlarga katta chegirma bilan xat yozaman, qaytib kelishsin",[-5,8,0],"Qaytarish chegirmasi","Qaytishdi, chegirma tugagach, yana ketishdi."),
 m("Sodiqlik kartasi chiqaraman, ball yig‘ishsin",[-4,5,4],"Ball kartasi","Karta yoqdi. Ketish sababi esa ball emas edi."));
Y(5,"Ikkinchi joyga qanday chiqasiz?","Birinchi joyingizda navbat. Ikkinchisini ochsangiz, navbat bo‘linadi. Lekin bilasiz: birinchi joy sizning o‘zingiz tufayli zo‘r, siz esa ikkita joyda tura olmaysiz.",
 g("Avval o‘zimsiz ikki hafta ishlatib ko‘raman",[1,6,9],"O‘zisiz ishlaydigan biznes","Ikki haftada 23 ta savol chiqdi. Endi hammasining javobi yozilgan va ikkinchi joy tayyor."),
 b("Tez ochaman, ertalab birida, kechqurun ikkinchisida bo‘laman: tanish chehra mijozga muhim",[-10,8,-7],"O‘zini bo‘lib tashlash","Ikkala joyda ham “hozirgina ketdi” degan gap eshitildi."),
 m("Ochmayman, navbat esa yaxshi reklama bo‘lib turaveradi",[3,-3,2],"Kichik qolish","Tinch va foydali. Navbatda kutolmaganlar esa boshqasini topdi."),
 m("Tajribali menejerni raqibdan qimmatga olib kelaman",[-8,7,2],"Tayyor odam","Yaxshi ishladi, lekin o‘z eski joyi qoidasi bilan."));
Y(5,"Bu taklifga nima deysiz?","Yirik savdo tarmog‘i mahsulot yoki xizmatingizni o‘z nomi ostida sotmoqchi: hajm uch barobar, lekin mijoz sizning nomingizni hech qachon ko‘rmaydi.",
 g("Kichik qismini beraman, asosiysi o‘z nomim ostida qoladi",[8,5,5],"Ikki yo‘lak","Tarmoq kassani to‘ldirdi, nomingiz esa o‘z ko‘chasida qoldi."),
 b("Hammasini beraman: uch barobar hajm bir yilda hamma qarz va xarajatni yopadi",[14,-15,-8],"O‘z nomidan voz kechish","Ikkinchi yili tarmoq narxni 20% tushirishni so‘radi. Boradigan boshqa mijoz qolmagan edi."),
 m("Rad etaman, o‘z nomimni hech kimga berkitmayman",[0,0,6],"G‘urur","Nom saqlandi. Tarmoq esa raqibingiz bilan gaplashyapti."),
 m("Rozi bo‘lib, qadoq ichiga yashirincha o‘z kanalimizni yozaman",[7,8,-10],"Yashirin belgi","600 kishi obuna bo‘ldi. Bittasi tarmoq direktori edi."));
Y(5,"Eskirib qolgan mashhur mahsulot bilan nima qilasiz?","Sizni mashhur qilgan birinchi taklifingiz endi savdoning 9% i. Jamoa olib tashlashni so‘rayapti: “joy egallaydi”. Eski mijozlar esa aynan shu uchun keladi.",
 g("Yiliga ikki marta, bir haftaga “qaytib keldi” deb chiqaraman",[5,12,9],"Qaytish hodisasi","Har kuni borida hech kim ko‘rmas edi. Endi uni kutib, eslatma qo‘yishyapti."),
 b("Olib tashlayman: 9% uchun jamoaning vaqti ketmasin, sog‘inganlar yangisini sinab ko‘radi",[3,-8,-9],"Ildizni kesish","Sog‘inganlar yangisini sinamadi. Ular boshqa joydan eskisini topdi."),
 m("Shunday qoldiraveraman, eski mijoz xafa bo‘lmasin",[-1,1,4],"Tegmaslik","Xafa bo‘lishmadi. Xursand ham bo‘lishmadi."),
 m("Narxini ikki barobar qilib, “afsona” deb nomlayman",[4,2,-3],"Afsona narxi","Ba’zilar oldi. Ko‘pchilik esa “afsona ham qimmatlabdi” dedi."));
Y(5,"Jamoaga qaysi raqamni berasiz?","Sotuv, marketing va xizmat bo‘limlari har kuni bahslashadi: biri mijoz sonini, biri layklarni, biri shikoyat kamligini maqtaydi. Uchalasi ham “biz zo‘rmiz” deydi, foyda esa o‘smayapti.",
 g("Uchalasiga bitta umumiy raqam beraman: ikkinchi marta kelganlar",[3,10,9],"Yagona yo‘l ko‘rsatkich","Birinchi marta uch bo‘lim bitta savol ustida gaplashdi: “nega qaytmadi?”"),
 b("Har bo‘limga o‘z rejasini beraman va eng yaxshisiga mukofot: ichki raqobat hammani tezlashtiradi",[-6,5,-7],"Bo‘limlar poygasi","Har bo‘lim yutdi. Biznes yutqazdi."),
 m("Haftada uch marta umumiy yig‘ilish o‘tkazaman",[-2,0,2],"Yig‘ilish","Endi bahs jadval bo‘yicha bo‘lyapti."),
 m("Bitta umumiy direktor olaman, o‘zi kelishtirsin",[-7,4,3],"Yangi rahbar","U ham birinchi kuni so‘radi: “Qaysi raqam muhim?”"));
Y(5,"Bu mijozlar guruhi bilan nima qilasiz?","Mijozlaringizning 6% i eng ko‘p shikoyat qiladi, eng ko‘p qaytaradi va har birida zarar ko‘rasiz. Jamoa ulardan qo‘rqadi.",
 g("Qoidani hammaga ochiq yozib, ularga to‘g‘ri keladigan boshqa joyni aytaman",[6,-2,9],"Mijozdan chiroyli voz kechish","6% ketdi. Jamoa bir haftada qolgan 94% ga ikki barobar yaxshi xizmat qila boshladi."),
 b("Ularga alohida menejer beraman: eng qiyin mijozni xursand qilsak, hamma bizni maqtaydi",[-9,1,-3],"Zararni boqish","Ular xursand bo‘ldi va tanishlarini ham olib keldi. Ular ham xuddi shunday."),
 m("Telefonlarini ko‘tarmayman, o‘zi tushunib oladi",[2,-4,-11],"Qochish","Tushunishdi. Va hamma guruhga yozib chiqishdi."),
 m("Faqat ular uchun narxni 30% oshiraman",[4,-4,-5],"Jarima narxi","Bittasi eski chekni topib, solishtirib qo‘ydi."));
Y(5,"Yillik byudjetni qanday bo‘lasiz?","Yangi yil uchun reklama byudjeti 60 mln. Marketolog hammasini ishlab turgan bitta kanalga bermoqchi: undan mijozlarning 80% i keladi.",
 g("70% ni ishlaganiga, 20% ni yaqiniga, 10% ni tajribaga beraman",[2,12,5],"70-20-10","10 foizlik tajribalardan bittasi yil oxirida ikkinchi katta kanalga aylandi."),
 b("Hammasini o‘sha kanalga beraman: raqam aniq, ishlayotgan otni almashtirish yaxshi emas",[-4,7,-1],"Bitta savat","Avgustda kanal qoidasini o‘zgartirdi. Mijozlar ham o‘sha kuni to‘xtadi."),
 m("O‘n ikki kanalga teng bo‘laman, xavf kamayadi",[-6,5,0],"Teng bo‘lish","Har birida bir oz bor edi. Hech birida sezilmadi."),
 m("Yarmini saqlab, yil oxirida qarab ko‘raman",[3,-1,0],"Kutib turish","Pul saqlandi. Mavsum esa o‘tib ketdi."));
Y(5,"Bu mashhurlikdan qanday foydalanasiz?","O‘zingiz shaharda taniqli bo‘lib qoldingiz: podkastlarga chaqirishadi. Mijozlarning yarmi brendga emas, shaxsan sizga ishonadi.",
 g("Har chiqishda jamoamdan bitta odamni tanitaman",[2,9,10],"Ishonchni bo‘lishish","Bir yildan keyin mijozlar beshta ismni biladi. Siz esa birinchi marta ta’tilga chiqdingiz."),
 b("Hamma reklamaga o‘zim chiqaman: odamlar kimga ishonsa, o‘shani ko‘rsatish kerak",[4,10,-9],"Bitta yuzga qaramlik","Zo‘r ishladi. Bir marta betob bo‘ldingiz, savdo ham betob bo‘ldi."),
 m("Podkastlarni rad etib, faqat brendni ko‘rsataman",[0,-5,-1],"Yuzni yashirish","Logotip hech kimga hech narsa aytib berolmadi."),
 m("Shaxsiy sahifamda kurs sotaman, bu ham daromad",[7,-3,-5],"Diqqatni bo‘lish","Kurs sotildi. Mijozlar esa “biznesini tashlabdi” deb o‘yladi."));
Y(5,"Reklamadagi va’dani qanday tanlaysiz?","Uchta so‘rov: mijozlar sizni “ishonchli” deydi, siz “yangilikchi” bo‘lishni xohlaysiz, raqib esa “arzon”. Yangi shior kerak.",
 g("Mijozlar gapini olaman va uni isbotlaydigan bitta raqam topaman",[1,10,12],"Boshingizdagi o‘rinni egallash","“11 yilda 4 marta kechikdik. Sanab yuramiz.” Hamma shu 4 martani so‘raydi."),
 b("“Yangilikchi” deb yozaman: brend bugun kimligini emas, ertaga kim bo‘lishini aytishi kerak",[-6,-2,-8],"Orzudagi o‘rin","Mijozlar shiorni o‘qib, adashdik deb o‘yladi."),
 m("“Ishonchli, yangilikchi va hamyonbop” deb uchalasini birlashtiraman",[-2,2,0],"Uchalasi birdan","Uchta so‘zdan birortasi ham esda qolmadi."),
 m("Shiorni agentlikka topshiraman, ular bilishadi",[-7,4,2],"Agentlik","Chiroyli chiqdi. Xuddi shuni dorixonaga ham sotishgan ekan."));
Y(5,"Yangi narsani qaysi nom bilan chiqarasiz?","Butunlay boshqa turdagi, juda arzon yo‘nalish ochmoqchisiz. Hozirgi nomingiz shaharda “qimmat, lekin yaxshi” degan ma’noni beradi.",
 g("Alohida nom ochaman, orqasida biz ekanimizni faqat so‘raganga aytaman",[3,11,6],"Alohida brend","Arzonini olganlar xursand, qimmatini olganlar esa xotirjam."),
 b("Hozirgi nom bilan chiqaraman: tanilgan nom reklama pulini tejaydi, ishonch ham tayyor",[5,10,-13],"Nomni suyultirish","Ikki oydan keyin “qimmat, lekin yaxshi” dan faqat “qimmat” qoldi."),
 m("Hozirgi nomga “Mini” so‘zini qo‘shaman",[2,7,-3],"Yarim yo‘l","Adashganlar bo‘ldi: “Bu ham o‘shalarmi yoki kichkinasimi?”"),
 m("Arzon yo‘nalishdan voz kechaman",[-1,-3,4],"O‘rnida qolish","Nom toza qoldi. Arzon joyni esa raqib egalladi."));
Y(5,"Bu bayonot oldidan nima qilasiz?","Narxni 18% oshirasiz, boshqa yo‘l yo‘q. Marketolog buni juma kuni kechqurun, hech kim o‘qimaydigan paytda e’lon qilishni taklif qildi.",
 g("Dushanba ertalab, sababi bilan, eng avval doimiylarga aytaman",[6,-3,11],"Yomon xabarni birinchi aytish","Sababini o‘qib, 100 kishidan 93 tasi qoldi. Ko‘pi “to‘g‘ri aytibsiz” deb yozdi."),
 b("Juma kechqurun qo‘yaman: hafta oxirida shovqin bo‘lmaydi, dushanbagacha odamlar ko‘nikadi",[5,-9,-13],"Yashirin e’lon","Dushanba kuni hamma bir gapni aytdi: “Yashirib qo‘yishibdi”."),
 m("Har oyda 3% dan, oltita bo‘lakka bo‘lib oshiraman",[3,-6,-6],"Bo‘lib oshirish","Uchinchi oyda “yana oshdimi?” degan savol brend nomiga aylandi."),
 m("Narxni qoldirib, miqdorini kamaytiraman",[5,-2,-10],"Yashirin kichrayish","Bir mijoz eskisi bilan yangisini tarozida tortib, suratga oldi."));
Y(5,"Bu jamoa haqida nima qilasiz?","Eng ko‘p sotadigan xodimingiz oyiga 200 ta mijoz qiladi. Lekin tekshirdingiz: uning mijozlari ikkinchi marta deyarli kelmaydi, va’dalari oshirilgan.",
 g("Mukofotni sotuvdan emas, qaytgan mijozdan hisoblayman",[2,4,12],"To‘g‘ri narsani mukofotlash","Birinchi oy 200 dan 120 ga tushdi. Uchinchi oy o‘sha 120 tasi yana keldi."),
 b("Uni boshqalarga namuna qilib ko‘rsataman: 200 ta natija bu, qolgani mayda gap",[9,7,-14],"Natijaga ko‘r bo‘lish","Endi hamma shunday sotadi. Shikoyat bo‘limiga ham odam kerak bo‘ldi."),
 m("Uni ishdan bo‘shataman, boshqalarga ham saboq",[-6,-7,4],"Qattiq qaror","Va’dalar tugadi. U esa raqibda xuddi shunday sotyapti."),
 m("U bilan suhbatlashib, va’dani kamaytirishni so‘rayman",[0,1,3],"Suhbat","Bir hafta rioya qildi. Mukofot esa eskicha hisoblanardi."));
Y(5,"Eng ko‘p maqtaladigan xizmatingizni nima qilasiz?","Mijozlar tekin beradigan maslahatingizni mahsulotdan ham ko‘p maqtaydi. Kuniga 3 soat vaqtingiz ketadi. Yarmi maslahatni olib, raqibdan xarid qiladi.",
 g("Umumiy javobni hammaga ochaman, shaxsiysini pulli qilaman",[6,9,8],"Tekin va pullikni ajratish","Tekini tanitdi, pullisi sotdi. Pul to‘lagan odam maslahatga ham amal qildi."),
 b("Maslahatni butunlay to‘xtataman: raqib uchun ishlayotgan ekanman, vaqtimni o‘z mijozimga beraman",[2,-11,-9],"Eng kuchli narsani o‘chirish","Mijozlar kelmay qo‘ydi. Ular aslida maslahat uchun kelgan ekan."),
 m("Avval xarid, keyin maslahat degan qoida qo‘yaman",[3,-5,-4],"Shart qo‘yish","Nima olishni bilmagan odam maslahatsiz qanday oladi?"),
 m("Maslahatga alohida xodim olaman",[-5,4,2],"Yordamchi","Vaqtingiz bo‘shadi. Mijozlar esa hali ham “o‘zi yo‘qmi?” deydi."));
Y(5,"Bu raqamlardan qanday xulosa chiqarasiz?","Yangi reklama chiqqan haftada savdo 35% oshdi. Marketolog mukofot so‘rayapti. O‘sha haftada maosh kuni va birinchi sovuq ham bo‘lgan.",
 g("Keyingi oy reklamani faqat yarim hududda berib ko‘raman",[3,7,6],"Nazorat guruhi","Reklama bor joyda 9%, yo‘g‘ida 27% o‘sibdi. Demak, katta qismini sovuq qilgan ekan."),
 b("Reklama byudjetini uch barobar oshiraman: 35% o‘sish bunday imkoniyatni kutib turmaydi",[-13,5,-1],"Tasodifga ishonish","Keyingi oy maosh kuni ham, sovuq ham yo‘q edi."),
 m("Mukofotni beraman, jamoa ruhi muhimroq",[-3,1,3],"Mukofot","Marketolog xursand. Nima ishlaganini esa hech kim bilmaydi."),
 m("Bir yillik raqamni yig‘ib, keyin qaror qilaman",[0,-1,2],"Uzoq kutish","Bir yildan keyin bozor ham, reklama ham boshqa edi."));
Y(5,"Bu janrda nima chiqarasiz?","Yoshlar endi uzun postni o‘qimaydi, 40 dan kattalar esa qisqa videongizni “jiddiy emas” deydi. Ikkala guruh ham sizga teng foyda keltiradi.",
 g("Bitta fikrni ikki xil idishda beraman: yoshlarga video, kattalarga maqola",[1,12,8],"Bir fikr, ikki shakl","Fikr bitta edi. Endi uni ota ham, o‘g‘il ham bir-biriga yuboryapti."),
 b("Faqat yoshlarga o‘taman: kelajak ularda, kattalar baribir ko‘nikib ketadi",[0,3,-9],"Yarmidan voz kechish","Kelajak keladi. Kattalar esa bugun, hamyoni bilan ketdi."),
 m("O‘rtacha uzunlikda video qilaman, ikkalasiga ham to‘g‘ri kelsin",[-1,2,-1],"O‘rtacha yechim","Yoshlarga uzun, kattalarga qisqa bo‘ldi."),
 m("So‘rovnoma o‘tkazib, ko‘pchilik tanlaganini qilaman",[0,4,3],"So‘rov","Ko‘pchilik “ikkalasi ham” dedi."));
Y(5,"Mijozlaringizdan kelgan daromadni qanday o‘stirasiz?","Bitta mijoz sizda yiliga o‘rtacha 3 marta xarid qiladi. Shu ehtiyoj unda yiliga 10 marta paydo bo‘ladi, qolgan 7 tasini boshqalar oladi.",
 g("Qolgan 7 marta nima uchun boshqaga borishini 20 kishidan so‘rayman",[2,12,9],"Hamyondagi ulush","15 tasi bir xil javob berdi: “O‘sha payt yopiq bo‘lasiz”. Bir soat uzaytirdingiz."),
 b("Yangi mijoz jalb qilishga kuch beraman: 3 marta kelish ham yomon ko‘rsatkich emas",[-7,7,-2],"Yonidagi pulni ko‘rmaslik","Yangisi 90 mingga tushdi. Yoningizdagi 7 ta xarid esa tekin turgan edi."),
 m("Har xariddan keyin keyingisiga 10% chegirma beraman",[-3,8,1],"Kupon","3 marta 4 bo‘ldi. Yopiq soatda kupon ham ishlamadi."),
 m("Har hafta eslatma xabar yuboraman",[1,3,-4],"Eslatma","Eslashdi. Va bildirishnomani o‘chirishdi."));
/* ---------- 9-YILDAN ---------- */
Y(9,"Franchayzini kimga berasiz?","Boshqa shahardan 11 kishi nomingiz ostida ochmoqchi. Eng ko‘p pul taklif qilgani bir yilda uchta biznesini almashtirgan, eng kam taklif qilgani esa 6 yildan beri bitta do‘konda o‘zi turadi.",
 g("O‘zi turadiganini tanlayman, pulni esa foydadan olaman",[5,9,12],"To‘g‘ri sherik","U birinchi kuni polni o‘zi yuvdi. Yil oxirida ikkinchisini ham so‘radi."),
 b("Eng ko‘p to‘laganini tanlayman: katta puli bor odam xatoni ham pul bilan tuzata oladi",[15,3,-14],"Pulga qarab tanlash","Sakkiz oydan keyin u to‘rtinchi biznesiga o‘tdi. Yopiq eshikda esa sizning nomingiz qoldi."),
 m("11 tasiga ham beraman, tez tarqalamiz",[13,8,-12],"Hammaga berish","11 ta joy, 11 xil xizmat, bitta nom."),
 m("Hech kimga bermay, o‘zim ochaman",[-12,8,5],"Hammasi o‘zimda","Sifat joyida. Uch yilda ikkita shahar."));
Y(9,"Bu yosh raqibga qanday qaraysiz?","22 yoshli yigit garajda sizning ishingizni qila boshladi. Sifati past, mijozlari oz, lekin narxi uch barobar arzon va har oy yaxshilanyapti.",
 g("O‘zimning arzon va sodda variantimni undan oldin chiqaraman",[-3,11,6],"O‘zini o‘zi yangilash","Eng qimmat mahsulotingizdan ozroq olishdi. Olinganini esa u emas, siz oldingiz."),
 b("E’tibor bermayman: bizning mijozlar bunday sifatga hech qachon rozi bo‘lmaydi",[3,-14,-3],"Kattalar kasali","Ikki yildan keyin sifati ham yetdi. Mijozlar esa rozi bo‘ldi."),
 m("Uni ishga chaqiraman, katta maosh bilan",[-6,3,2],"Ishga olish","Rahmat aytdi. Rad javobini esa kanalida chiqardi."),
 m("Undan sifatimiz qanchalik yaxshiligini reklama qilaman",[-5,4,3],"Sifat reklamasi","Endi uni ilgari bilmaganlar ham bilib oldi."));
Y(9,"Bu mukofotdan qanday foydalanasiz?","“Yil brendi” mukofotini oldingiz. Marketolog hamma joyga “Yil brendi” deb yozmoqchi. Mijozlarning yarmi esa bu mukofotni eshitmagan.",
 g("Mukofotni kim va nima uchun berganini bitta mijoz tilida aytaman",[0,8,10],"Isbotni tushunarli qilish","“1 200 xaridor ovoz berdi” degan gap kubokdan og‘irroq chiqdi."),
 b("Hamma reklama, qadoq va eshikka kubok rasmini qo‘yaman: rasmiy mukofot o‘zi gapiradi",[-4,2,-4],"Maqtanish","Yoningizdagi uch do‘konda ham kubok bor ekan. Boshqa mukofotniki."),
 m("Javonga qo‘yaman, jim turaman",[0,0,3],"Kamtarlik","Changini haftada bir artishadi."),
 m("Shu bahona hammaga 20% bayram chegirmasi",[-5,9,1],"Bayram","Chegirmani eslab qolishdi. Nima uchunligini esa yo‘q."));
Y(9,"Jahon brendi kirib kelganda nima qilasiz?","Shaharga dunyodagi eng mashhur tarmoq kiryapti. Byudjeti sizning o‘n yillik savdongizdan katta. Birinchi oy hamma o‘shani ko‘rgani boradi.",
 g("Ular qila olmaydigan narsani kuchaytiraman: ismi bilan tanish, shu shaharga xos taklif",[1,8,13],"Mahalliy ustunlik","Ikkinchi oy odamlar qaytdi: “U yerda chiroyli, bu yerda esa meni taniydi”."),
 b("Ularga o‘xshab qayta bezataman: mijoz jahon darajasini ko‘rdi, endi pastiga rozi bo‘lmaydi",[-16,-3,-9],"Nusxaga aylanish","Asli yonginasida turganda, hech kim nusxasiga kirmadi."),
 m("Ochilish oyida narxni 30% tushiraman",[-10,2,-2],"Ochilish oyida jang","Hamma baribir ko‘rgani bordi. Siz esa arzonga kutib turdingiz."),
 m("Birinchi oyni xotirjam o‘tkazib, xodimlarni o‘qitaman",[-3,-4,5],"Bo‘rondan keyin","Yaxshi tayyorlandingiz. Qaytganlar buni sezdi, qaytmaganlar esa bilmadi."));
Y(9,"Bu hujjatni reklamada qanday ko‘rsatasiz?","Mijozlaringizdan 40 mingtasining xarid tarixi bor. Ma’lumot kompaniyasi uni 80 mln ga sotib olmoqchi: “hech kim bilmaydi”.",
 g("Sotmayman va “ma’lumotingiz sotilmaydi” degan va’dani ochiq yozaman",[1,7,15],"Maxfiylik va’dasi","Uch oydan keyin boshqa kompaniyaning bazasi tarqaldi. Sizning yozuvingizni hamma o‘shanda o‘qidi."),
 b("Ismlarni olib tashlab sotaman: ismsiz ma’lumot hech kimga zarar qilmaydi, pul esa kerak",[18,-9,-15],"Ma’lumot sotish","Ism yo‘q edi, telefon raqami esa qolib ketgan ekan."),
 m("Sotmayman, bu haqda hech kimga aytmayman ham",[0,0,2],"Jim to‘g‘ri ish","To‘g‘ri qildingiz. Buni esa faqat siz bilasiz."),
 m("Avval har mijozdan ruxsat so‘rab xat yuboraman",[2,-5,-3],"Ruxsat so‘rash","“Bular ma’lumotimni sotmoqchi ekan” degan gap ruxsatdan oldin tarqaldi."));
Y(9,"Qaysi mahsulotlar qoladi?","Taklifingiz yillar davomida 140 xilga yetdi. Hisobot: 22 tasi foydaning 88% ini beradi, 61 tasi esa zararga ishlaydi.",
 g("61 tasini olib tashlab, qolganini yaxshiroq ko‘rsataman",[9,6,5],"Pareto tozalash","Mijozlar “yangi mahsulot chiqaribsizlar” deb maqtadi. Eskilari endi ko‘ringan edi, xolos."),
 b("Hech narsani olib tashlamayman: tanlovimiz keng ekani raqibdan asosiy farqimiz",[-7,-3,-2],"Keng tanlov tuzog‘i","140 xil ichida 22 tasini mijoz ham, sotuvchi ham topa olmadi."),
 m("61 tasining narxini oshirib, foydali qilishga urinaman",[2,-5,-3],"Narx bilan qutqarish","Zarar kamaydi. Sotuv ham."),
 m("Faqat 22 tasini qoldiraman, qolgan hammasi ketadi",[7,-8,-4],"Haddan oshgan tozalash","O‘rtadagi 57 tasi uchun keladiganlar ham bor ekan."));
Y(9,"Reklama to‘xtagan yil nima bo‘ladi?","Iqtisodiy qiyin yil. Hamma raqiblar reklamani to‘xtatdi. Moliyachi “biz ham to‘xtatamiz, 40 mln tejaladi” deyapti. Reklama narxi esa ikki barobar arzonladi.",
 g("Reklamani saqlayman, lekin tejash va ishonch haqida gapiraman",[-3,15,9],"Inqirozda ovoz ulushi","Hamma jim edi. Yagona ovoz uzoqqa eshitildi."),
 b("To‘xtataman: hamma tejayotganda reklama ko‘rgan odam ham pul sarflamaydi",[9,-14,-4],"Hamma bilan jim qolish","Bozor tiklanganda sizni boshidan tanitish kerak bo‘ldi. Endi narxi uch barobar."),
 m("Eski reklamani yarim byudjet bilan davom ettiraman",[1,5,1],"Yarim gaz","Ko‘rishdi. Lekin “hashamatli tanlov” degan gap shu yilga yarashmadi."),
 m("Hamma pulni eng katta chegirmaga beraman",[-9,11,-3],"Inqiroz chegirmasi","Oldi. Keyingi yil ham shu narxni kutdi."));
Y(9,"Jamoa ichidagi bu tortishuvni qanday hal qilasiz?","Yosh marketologlar butunlay yangi, dadil reklama olib keldi. O‘n yillik jamoa qarshi: “Bu biz emas”. Ikkalasi ham haqdek ko‘rinadi.",
 g("Eskirmaydigan uch narsani belgilab, qolganida erkinlik beraman",[0,12,8],"Brend chegarasi","Rang, ohang va va’da joyida. Qolgan hammasi yangi va baribir sizniki."),
 b("Eskilar fikrini olaman: brendni ular qurgan, mijozlarni ham ular yaxshiroq his qiladi",[1,-6,-3],"Muzeyga aylanish","Ikki yosh marketolog ketdi. O‘sha reklama esa raqibda chiqdi."),
 m("Yoshlarga to‘liq erkinlik beraman, yangicha bo‘lsin",[-3,9,-8],"To‘liq yangilanish","Dadil chiqdi. Mijozlar esa bu siz ekaningizni oxirida bildi."),
 m("Ikkalasini aralashtirib, o‘rtachasini chiqaraman",[-3,1,0],"Murosa","Hech kim qarshi bo‘lmadi. Hech kim eslab ham qolmadi."));
Y(9,"Bu sifat muammosini qanday e’lon qilasiz?","Nuqson topdingiz: 3 000 mijozdan taxminan 20 tasida muammo chiqishi mumkin. Hali hech kim shikoyat qilmagan. Almashtirish 35 mln turadi.",
 g("Hammaga o‘zim xabar berib, tekshirib almashtiraman",[-9,4,17],"Oldindan chaqirib olish","Birinchi marta biznes shikoyatdan oldin qo‘ng‘iroq qildi. Buni odamlar yillab gapirib yuradi."),
 b("Shikoyat kelsa, darrov almashtiraman: 20 kishi uchun 3 000 kishini vahimaga solish to‘g‘ri emas",[3,-8,-15],"Kutib turish","Birinchi shikoyat jurnalistdan keldi. U sizning eski hisobotingizni ham topibdi."),
 m("Umumiy “bepul tekshiruv haftaligi” e’lon qilaman",[-5,3,1],"Yumshoq e’lon","Ko‘pi keldi. Sababini keyin bilganlar esa “nega aytmadingiz?” dedi."),
 m("Faqat o‘sha partiyani olganlarga xat yozaman",[-4,1,8],"Aniq manzilli xat","Yarmi xatni o‘qimadi. O‘qiganlar rahmat aytdi."));
Y(9,"Sizsiz ham yashaydigan reklama qanday bo‘ladi?","Mijozlaringiz tilida bitta odat paydo bo‘libdi: har juma do‘stlari bilan sizda uchrashishadi. Buni siz o‘ylab topmagansiz, 300 kishi o‘zi boshlagan.",
 g("Odatga nom qo‘ymay, faqat qulay joy va vaqt ajrataman",[1,13,12],"Odatni himoya qilish","Ular o‘zi nom qo‘ydi, o‘zi yangi odam olib keldi. Siz faqat stul qo‘shdingiz."),
 b("Rasmiy “Juma klubi” ochaman: ro‘yxat, a’zolik badali va homiylar bilan",[6,-10,-11],"Odatni egallab olish","Uchinchi jumada ular boshqa joyda uchrashdi."),
 m("Juma kuni hammaga chegirma e’lon qilaman",[-3,9,-5],"Juma chegirmasi","Begonalar to‘ldi. O‘sha 300 kishiga esa joy qolmadi."),
 m("Bu haqda chiroyli video olib, tarqataman",[-2,8,1],"Video","Ko‘rganlar keldi. Ba’zi eskilar kameradan qochdi."));
Y(9,"Kim uchun yangi xizmat ochasiz?","Mijozlaringiz siz bilan birga o‘n yil o‘tkazdi: o‘shanda 25 yoshda edi, hozir 35 da, bolalari bor. Taklifingiz esa hali ham 25 yoshlilarga mo‘ljallangan.",
 g("Eskilar bilan birga ulg‘ayadigan yo‘nalish ochaman, birinchisini yoshlarga qoldiraman",[1,12,10],"Mijoz bilan ulg‘ayish","Dadasi yangi eshikdan, jiyani eskisidan kirdi."),
 b("Hech narsani o‘zgartirmayman: 25 yoshlilar har yili yangidan paydo bo‘ladi, bozor tugamaydi",[1,-7,-2],"O‘rnida turish","Yangi 25 yoshlilar uchun siz allaqachon “akamlar boradigan joy” edingiz."),
 m("Butunlay 35 yoshlilarga o‘taman",[-4,2,3],"To‘liq burilish","Eskilar rahmat aytdi. Yoshlar eshikdan qaytib ketdi."),
 m("Hamma yosh uchun oilaviy brend deb e’lon qilaman",[-3,3,-3],"Hamma uchun","Hamma uchun degani hech kimga “bu menga” degan hisni bermadi."));
Y(9,"Reklamani kimga ishonasiz?","Sun’iy intellekt bir soatda 200 ta reklama matni yozdi. O‘rtachasi yaxshi, xatosiz. Marketologlarga endi kerak emassizlar degan gap tarqalib, ikkitasi ariza yozdi.",
 g("Mashina ko‘p variant yozadi, odam mijoz bilan gaplashib, bittasini tanlaydi",[5,10,8],"Mashina va odam","200 ta matn ichidan eng zo‘ri bittasi edi. Uni faqat mijoz ovozini eshitgan odam tanidi."),
 b("Bo‘limni qisqartirib, hammasini mashinaga topshiraman: tez, arzon va hech qachon charchamaydi",[9,-8,-9],"Hammasi mashinada","Ikki oydan keyin reklamangiz ham, raqibniki ham bir xil gapirdi. Ikkalangizda bir xil mashina."),
 m("Butunlay taqiqlayman, brend ovozi tirik bo‘lsin",[-3,1,4],"Taqiq","Ovoz tirik. Raqib esa bir kunda 40 ta sinov o‘tkazyapti."),
 m("Har kim o‘zi xohlaganicha ishlataversin",[2,2,-5],"Qoidasizlik","Bitta matnda mashina “sizga yordam bera olaman” degan gapini ham qoldiribdi."));
Y(9,"Bu eksport taklifiga nima deysiz?","Qo‘shni davlatdan talab bor: oyiga 400 kishi yozyapti. U yerda sizning nomingiz mahalliy tilda kulgili ma’no bildiradi.",
 g("U yerga boshqa nom bilan chiqaman, nomni 20 mahalliy odamda sinab",[-2,14,6],"Nomni moslashtirish","20 kishidan ikkitasi yangi nomga ham kulib yubordi. Uchinchisi qoldi."),
 b("Nomni o‘zgartirmayman: kulishsa ham eslab qolishadi, tanilgan nomdan voz kechib bo‘lmaydi",[-8,3,-8],"Kulgili nom","Eslab qolishdi. Xarid qilganini esa uyalib, hech kimga aytishmadi."),
 m("U yoqqa chiqmayman, o‘zimizda ham ish yetarli",[1,-1,1],"Rad","Tinch. 400 kishi esa boshqa savol bermadi."),
 m("O‘sha tilda nomni tushuntiradigan reklama qilaman",[-6,5,-2],"Tushuntirish","Endi hamma hazilni to‘liq tushundi."));
Y(9,"Ayni shu odamni qanday ishlatasiz?","Bir mijoz 9 yildan beri har hafta keladi. Hisobladingiz: u 412 marta kelgan. Bu haqda na siz, na u hech qachon gaplashgan.",
 g("413-kelishini jamoa bilan kutib olaman, reklama qilmasdan",[-1,7,14],"Kutilmagan e’tibor","U yig‘lab yubordi. Videoni siz emas, navbatdagi begona odam oldi."),
 b("U haqida katta reklama chiqaraman, yuzi va raqami bilan: bundan kuchli isbot bo‘lmaydi",[-3,7,-11],"Ruxsatsiz qahramon","U sizga har hafta kelishini xotiniga aytmagan ekan."),
 m("Unga bir umrlik 10% chegirma beraman",[-1,1,6],"Chegirma","Rahmat aytdi. U narx uchun kelmas edi."),
 m("Hamma eski mijozlarga bir xil tabrik xati yuboraman",[0,2,2],"Umumiy tabrik","Chiroyli xat. “Hurmatli mijoz” deb boshlangan."));
Y(9,"Ikki yo‘ldan qaysi birini tanlaysiz?","Savdoning yarmi reklamaga, yarmi tavsiyaga to‘g‘ri keladi. Reklamadan kelgan mijoz 110 mingga tushadi va 2 marta xarid qiladi, tavsiyadan kelgani esa tekin va 7 marta.",
 g("Tavsiya qiladiganlarga do‘stiga ulashadigan narsa beraman",[5,13,10],"Tavsiya dvigateli","Ular pul so‘ramagan edi. Ularga bahona kerak ekan."),
 b("Reklamani oshiraman: tavsiyani boshqarib bo‘lmaydi, reklama esa aniq hisoblanadi",[-9,7,-1],"Boshqariladiganini tanlash","Aniq hisoblandi: har mijoz endi 140 ming."),
 m("Tavsiya qilganga 50 ming pul beraman",[-5,6,-5],"Pulli tavsiya","“Menga pul bergani uchun aytyapsanmi?” degan savol paydo bo‘ldi."),
 m("Reklamani to‘xtatib, faqat tavsiyaga ishonaman",[6,-8,2],"Bitta manba","Tavsiya qiladiganlar ham bir paytlar reklamadan kelgan ekan."));
/* ---------- 13-YILDAN ---------- */
Y(13,"Biznesni kimga topshirasiz?","O‘n yildan oshdi, charchadingiz. Uch nomzod: eng sodiq xodim, chet elda o‘qigan jiyaningiz va tashqaridan kelgan tajribali direktor.",
 g("Uchalasiga uch oydan bitta yo‘nalish beraman, keyin tanlayman",[3,6,9],"Ishda sinash","Eng jim o‘tirgani eng ko‘p narsani o‘zgartirib qo‘yibdi."),
 b("Jiyanimni qo‘yaman: qon-qarindosh aldamaydi, bilimi ham bor, qolganini o‘rgatib boraman",[-6,-5,-11],"Oilaviy taxt","U ham, jamoa ham bir oyda sizga yashirincha qo‘ng‘iroq qila boshladi."),
 m("Tashqaridagi direktorni olaman, xatolari kam bo‘ladi",[-9,6,2],"Tayyor direktor","Raqamlar yaxshilandi. Eski mijozlar esa “sovuq bo‘lib qoldi” dedi."),
 m("Hech kimga bermayman, yana bir yil o‘zim ishlayman",[2,-2,-1],"Yana bir yil","Bu gapni o‘tgan yili ham aytgan edingiz."));
Y(13,"Tarixingizni reklamada qanday ishlatasiz?","15 yillik tajribangiz bor. Yoshlar uchun esa bu “eskirgan” degani. So‘rovda 20 yoshlilar sizni “onamning brendi” deb atadi.",
 g("“Onangiz bilmagan yangisi” deb yoshlarga alohida chiqaman",[0,14,8],"Laqabni burish","Hazil onalarga ham yoqdi. Ikkalasi birga keldi."),
 b("15 yilligimizni katta nishonlab, tajribamizni ko‘rsataman: yoshlar ham bir kun qadrlaydi",[-8,0,-5],"Yubiley devori","Yoshlar taklifnomani onasiga uzatdi."),
 m("Logotip va rangni yosh ko‘rinishda almashtiraman",[-9,5,-5],"Kiyim almashtirish","20 yoshlilar sezdi: onasining brendi ularga o‘xshab kiyinibdi."),
 m("Yoshlarni qo‘yib, onalarga xizmat qilaveraman",[4,-3,5],"O‘z odamlari","Foydali va xotirjam. Har yili biroz kamroq."));
Y(13,"Bu taklifga qanday javob berasiz?","Yirik xolding butun biznesingizni 5 yillik foyda narxida sotib olmoqchi. Shart: nom, jamoa va narxni keyin o‘zi hal qiladi.",
 g("Narxni emas, nom va jamoa bo‘yicha shartni muhokama qilaman",[8,2,11],"Narxdan tashqari shartlar","Ular nom uchun kelgan ekan. Shartlaringiz esa nomning narxini oshirdi."),
 b("Darrov rozi bo‘laman: besh yillik foyda bir kunda, bunday imkoniyat ikkinchi marta kelmaydi",[20,-14,-13],"Shoshilinch sotuv","Olti oydan keyin eshikdagi yozuv ham, ichidagi odamlar ham boshqa edi."),
 m("Rad etaman va bu haqda hammaga aytib maqtanaman",[-2,5,4],"Maqtanchoq rad","Mijozlar faxrlandi. Xolding esa raqibingiz oldiga bordi."),
 m("Faqat 30% ni sotishni taklif qilaman",[10,1,1],"Qisman sotish","Pul keldi. Har oy hisobot so‘raydigan odam ham."));
Y(13,"Bozor kichraysa, nima qilasiz?","Siz ishlaydigan butun bozor har yili 8% kichrayyapti: odamlar bu ishni o‘zi, telefon orqali qilishga o‘tyapti. Siz esa shu bozorda birinchisiz.",
 g("O‘sha “telefon orqali”ni o‘zim qilib beraman, eski mijozlarim bilan",[-5,14,6],"O‘zini almashtirish","Sizdan ketayotgan odam ko‘cha bo‘ylab emas, sizning ikkinchi eshigingizga o‘tdi."),
 b("Kuchimizni birinchilikni saqlashga beraman: bozor kichraysa ham, birinchi eng oxirida ketadi",[4,-11,-1],"Cho‘kayotgan kemada kapitan","Haqiqatan ham birinchisiz. Ro‘yxatda uchta nom qoldi."),
 m("Kichik raqiblarni arzonga sotib olaman",[-10,9,0],"Qoldiqni yig‘ish","Ulush katta bo‘ldi. Pirog esa kichrayishda davom etdi."),
 m("Butunlay boshqa sohaga o‘taman",[-13,-5,0],"Noldan boshlash","U yerda ham birinchilar bor ekan. Ular sizni tanimaydi."));
Y(13,"Bu ta’sirdan qanday foydalanasiz?","Shaharda yangi ochilayotgan bizneslar sizning uslubingizni ko‘chiradi: rang, gap, hatto kulgingizni. Endi siz ham boshqalarga o‘xshab qoldingiz.",
 g("Ko‘chirib bo‘lmaydigan narsaga o‘taman: jamoa va mijozlar tarixiga",[0,10,12],"Nusxa olinmaydigan ustunlik","Rangni bir kunda ko‘chirishadi. 13 yillik tanishlikni esa yo‘q."),
 b("Hammasiga da’vo xati yuboraman: ruxsatsiz ko‘chirish yo‘lini boshidan to‘sish kerak",[-10,-3,-8],"Hammani sudga berish","Yosh tadbirkorlar xatni kanalida o‘qib berdi. Ovozi titrayotgan edi."),
 m("Uslubni butunlay o‘zgartiraman, yana noyob bo‘laman",[-9,-4,-2],"Qochish","Bir yildan keyin yangisini ham ko‘chirishdi."),
 m("“Asli bizdan boshlangan” deb reklama qilaman",[-3,5,2],"Asoschi","Bilganlar bosh irg‘adi. Yoshlar esa “kim birinchi?” deb tekshirmaydi."));
Y(13,"Yosh tadbirkorlarga nima berasiz?","Shahardagi yosh tadbirkorlar sizdan o‘rganmoqchi: har hafta 30 ta xat keladi. Ularning ba’zilari ertaga raqib bo‘ladi.",
 g("Oyda bir marta ochiq dars o‘taman, bor xatolarim bilan",[-1,8,14],"Ustozlik obro‘si","Ulardan ikkitasi raqib bo‘ldi. Yigirmatasi esa sizga mijoz yuboradi."),
 b("Javob bermayman: bilim yillab yig‘ilgan boylik, uni raqibga tekin tarqatib bo‘lmaydi",[0,-2,-8],"Sirni qulflash","Ular baribir o‘rgandi. Boshqa odamdan, va o‘shani maqtab yuribdi."),
 m("Qimmat yopiq kurs ochaman, vaqtim pulli bo‘lsin",[8,1,-3],"Pulli kurs","Daromad bor. Puli yo‘q eng iqtidorlisi esa kelolmadi."),
 m("Hammasiga bir xil maslahatlar faylini yuboraman",[0,3,3],"Fayl","Foydali fayl. Ko‘pi yuklab olib, ochmagan."));
Y(13,"Bu an’ana bilan nima qilasiz?","O‘n yildan beri har yangi yilda mijozlarga qo‘lda yozilgan otkritka yuborasiz. Endi mijozlar 12 ming. Moliyachi “SMS yuboramiz, 30 mln tejaymiz” deyapti.",
 g("Qo‘lda yozilganini eng eski 1 000 kishiga, qolganiga ovozli tabrik yuboraman",[1,5,12],"An’anani saqlab o‘stirish","1 000 kishi otkritkani suratga olib qo‘ydi. Qolganlar ham kelasi yil ro‘yxatga kirmoqchi."),
 b("Hammaga SMS yuboraman: muhimi esda tutish, qanday yetib borishi esa ikkinchi darajali",[4,-4,-12],"Jonini olib tashlash","“Hurmatli mijoz” degan SMS bankniki bilan ketma-ket keldi."),
 m("12 mingtasini ham qo‘lda yozdiraman, an’ana an’ana",[-13,3,9],"Har qanday narxda","Yozildi. Oxirgilari mart oyida yetib bordi."),
 m("An’anani to‘xtatib, pulini xayriyaga beraman",[-3,-1,3],"Almashtirish","Yaxshi ish. 400 kishi esa “otkritka kelmadi, tinchmisiz?” deb yozdi."));
Y(13,"Bitta mijozga bog‘liqlikni qanday kamaytirasiz?","Savdoning 46% i endi bitta davlat tashkilotidan. Ishonchli to‘laydi. Yangi rahbar keldi va “hamma shartnomalarni ko‘rib chiqamiz” dedi.",
 g("Undan kelgan foydaning bir qismini boshqa 10 ta mijoz topishga sarflayman",[-2,12,7],"Bitta ustunga suyanmaslik","Shartnoma uzaytirildi. Lekin bu safar siz qo‘rqmasdan narx aytdingiz."),
 b("Rahbar bilan yaqin munosabat o‘rnataman: 46% ni saqlash 10 ta kichigini topishdan osonroq",[-6,-4,-9],"Tanish-bilishga tayanish","Rahbar yana almashdi."),
 m("Unga 15% chegirma taklif qilaman",[-7,2,0],"Oldindan yon berish","U chegirma so‘ramagan edi. Endi har yili so‘raydi."),
 m("Shartnomani 3 yilga uzaytirishni so‘rayman",[3,1,3],"Uzoq shartnoma","Bir yilga rozi bo‘ldi. Savol bir yilga kechikdi."));
Y(13,"Reklamangiz haqidagi bu haqiqatni nima qilasiz?","Tahlilchi 13 yillik hisobotni ko‘rib, aytdi: eng katta byudjetli 5 ta kampaniyaning 4 tasi zararga ishlagan. Eng foydalisi esa 900 mingga qilingan bitta video ekan.",
 g("Endi avval kichigini sinab, faqat ishlaganiga katta pul qo‘yaman",[7,11,5],"Kichik sinov, katta tikish","Byudjet kamaydi, natija oshdi. 900 minglik video esa ofis devorida osig‘liq."),
 b("Yangi videoni o‘sha 900 minglik uslubda qilamiz: ishlagan formula takrorlansa, yana ishlaydi",[-3,2,-1],"Omadni nusxalash","Uslub o‘sha edi. Paytida aytilgan gap esa boshqa."),
 m("Tahlilchini almashtiraman, raqamlarga boshqacha qarasin",[-3,0,-4],"Xabarchini jazolash","Yangi tahlilchi ham xuddi shuni aytdi. Qimmatroqqa."),
 m("Katta kampaniyalarni butunlay to‘xtataman",[8,-7,-1],"Haddan oshish","Beshtadan bittasi ishlagan edi. U ham to‘xtadi."));
Y(13,"Brend nomi so‘zga aylanib qolsa, nima qilasiz?","Shaharda hamma shu turdagi narsani sizning nomingiz bilan ataydi, hatto raqibdan olsa ham: “{nom} oldim” deydi, chekda esa boshqa nom.",
 g("“Asli kimniki ekanini chekidan biling” deb nomimga ega chiqaman",[-1,12,8],"So‘zni qaytarib olish","Odamlar endi chekni tekshiradi. Raqib esa birinchi marta o‘z nomini tushuntirishga majbur."),
 b("Hech narsa qilmayman: nomimiz so‘zga aylandi, bu har brendning orzusi",[1,-10,-3],"Egasiz nom","So‘z hammaniki bo‘ldi. Mijoz ham."),
 m("Raqiblarga nomimizni ishlatmaslik haqida rasmiy xat yozaman",[-4,1,1],"Rasmiy xat","Ular ishlatmagan edi. Mijozlar ishlatgan."),
 m("Yangi, boshqacharoq nomga o‘taman",[-11,-9,-6],"Nomni tashlab ketish","Eski nom raqiblarga tekin meros bo‘lib qoldi."));
Y(13,"Eng katta raqibingiz ketsa, nima qilasiz?","O‘n yillik raqibingiz biznesini yopyapti. 5 000 mijozi va 20 xodimi bo‘sh qoldi. Jamoangiz bayram qilmoqchi.",
 g("Uni hurmat bilan kuzatib, mijozlariga “sizni kutamiz” deb yozaman",[2,16,12],"Yaxshi g‘olib","U o‘z mijozlariga oxirgi xatini yozdi. Unda sizning manzilingiz bor edi."),
 b("“G‘alaba! Endi yagona tanlov bizmiz” deb bayram chegirmasi e’lon qilaman",[-3,3,-14],"Yiqilganga raqs","5 000 kishi xafa edi. Siz esa mushak otdingiz."),
 m("Uning eng yaxshi 8 xodimini ishga olaman",[-6,8,3],"Jamoani olish","Ular mijozlarining bir qismini ham olib keldi. Jamoa esa birdan 8 kishiga tanish bo‘lmay qoldi."),
 m("Narxni sekin oshiraman, endi solishtiradigan odam yo‘q",[9,-7,-9],"Yolg‘iz o‘zi","Bir yildan keyin yangi raqib keldi. Uning shiori: “Yana tanlov bor”."));
})();
