/* MARKETING, 3-to'plam: har sohaga 4 tadan (MKS[soha]) va hammaga mos yangi vaziyatlar (MKT), oqibatlar (CONS3).
   b: faqat shu bizneslarga. 4 javobdan ekranga 3 tasi chiqadi. */
(function(){const O=(z,t,f,k,w)=>{const o=[t,f,z,k,w];o.dressed=1;o.rw=1;return o},g=(...x)=>O('good',...x),m=(...x)=>O('mid',...x),b=(...x)=>O('bad',...x);
const S=window.MKS={},A=(k,s,...o)=>(S[k]=S[k]||[]).push({s,rot:1,hard:1,mk:1,o}),AB=(k,B,s,...o)=>(S[k]=S[k]||[]).push({s,b:B,rot:1,hard:1,mk:1,o});
const K=window.MKT=window.MKT||[],Q=(s,...o)=>K.push({s,rot:1,hard:1,o});
/* ---------- OVQATLANISH ---------- */
A('ovqat',"Oshxonangizdan chiqadigan hid ko‘chaga yetmaydi: kuchli tortgich uni tomga chiqarib yuboradi. Eshik oldidan kuniga 2 000 kishi o‘tadi.",
 g("Tortgichning bitta quvurini eshik tomonga buraman",[2,14,3],"Hid marketingi","Odam nega burilganini o‘zi ham bilmaydi. Burni esa biladi."),
 b("Eshik oldiga kuchli xushbo‘y atir purkagich qo‘yaman, hamma to‘xtab, bir hidlab o‘tsin",[-2,-4,-6],"Begona hid","Ovqat joyidan atir hidi keldi. Odamlar qadamini tezlatdi."),
 m("O‘tkinchilarga tushlik menyusi yozilgan varaqa tarqataman, och odam uni albatta o‘qiydi",[-2,6,0],"Varaqa","Varaqa 30 metr narida axlat qutisida yotibdi."),
 m("Eshik tepasiga yorug‘roq peshlavha osib, uni kechasi ham yoqib qo‘yaman",[-3,5,2],"Yorug‘ peshlavha","Kechasi ko‘rinadi. Odam esa kunduzi och."));
A('ovqat',"Menyuda narxlar bir ustunda, tekis terilgan. Mijoz ko‘zi bilan pastga yugurib, eng arzonini topadi va o‘shani buyuradi.",
 g("Narxni ustundan chiqarib, har taom tavsifining oxiriga kichik qilib yozaman",[6,2,2],"Menyu muhandisligi","Ko‘z endi raqamni emas, taomni o‘qiydi. O‘rtacha chek o‘zi ko‘tarildi."),
 b("Eng arzon taomlarni menyudan butunlay olib tashlayman, shunda mijoz o‘rtachasidan boshlab tanlaydi",[3,-11,-6],"Arzonini yo‘q qilish","Arzonini oladiganlar qimmatini olmadi. Ular ketdi."),
 m("Taomlarni qimmatidan arzoniga qarab teraman, birinchi ko‘rgani qimmati bo‘lsin",[4,-1,0],"Tartibni o‘zgartirish","Ishladi, lekin ustun turibdi: ko‘z baribir pastga yugurdi."),
 m("Qimmat taomlar yoniga yulduzcha qo‘yib, “tavsiya qilamiz” deb yozaman",[2,1,0],"Yulduzcha","O‘n ikkita yulduzcha chiqdi. Bu endi osmon."));
A('ovqat',"Yetkazib berishda siz uchun eng katta reklama: paket. Hozir u oq va yozuvsiz. Ofisda bitta odam ochsa, 11 kishi ko‘radi.",
 g("Paketga “Hidi keldimi? Ertaga siz ham ayting” deb yozib, QR qo‘yaman",[0,13,6],"Tashuvchi reklama","Endi har buyurtma o‘n bitta odamga reklama ko‘rsatadi, ustiga och paytida."),
 b("Paketdan voz kechaman: har buyurtmada 300 so‘m tejalsa, yiliga katta pul bo‘ladi",[2,-6,-8],"Mayda tejash","300 so‘m tejaldi. Sho‘rva esa buxgalterning stoliga to‘kildi."),
 m("Paketga logotipni iloji boricha katta qilib bosaman",[-2,6,2],"Katta logotip","Tanishdi. Keyin nima qilish kerakligini hech kim aytmadi."),
 m("Paket ichiga 8 betlik rangli menyu solib yuboraman",[-3,5,1],"Menyu solish","Birinchi bet o‘qildi. Qolganini stolga to‘shashdi."));
A('ovqat',"Yangi taom chiqardingiz va nomini “Maxsus 7” qo‘ydingiz. Mijozlar “anavi yangi narsa” deb so‘raydi, ofitsiant esa har safar tushuntiradi.",
 g("Nomini mijozlar o‘zi aytayotgan so‘zga almashtiraman",[2,11,7],"Xalq qo‘ygan nom","Nom tilga o‘tirsa, uni odamlar o‘zi tarqatadi."),
 b("Italyancha chiroyli nom topaman, qimmatroq ham sotsa bo‘ladi",[2,-5,-3],"Aytib bo‘lmaydigan nom","Hech kim uni aytolmadi, shuning uchun hech kim buyurmadi ham."),
 m("“Maxsus 7” qoladi, lekin menyuga katta surati va tarkibini batafsil qo‘yaman",[0,5,3],"Surat qo‘shish","Endi barmoq bilan ko‘rsatishadi. Do‘stiga esa ko‘rsatib bo‘lmaydi."),
 m("Mijozlar orasida nom tanlovi o‘tkazib, g‘olibga bir oy tekin beraman",[-3,9,5],"Nom tanlovi","240 ta nom keldi. Yarmi amakisining ismi."));
/* ---------- ONLAYN SAVDO ---------- */
A('onlayn',"Mijozlarning 45% i yetkazish narxini faqat oxirgi qadamda ko‘radi va aynan o‘sha yerda ketadi.",
 g("Yetkazish narxini birinchi sahifadayoq, mahsulot narxining yoniga yozaman",[4,10,10],"Kutilmagan xarajatni yo‘qotish","Odam narxdan emas, kech aytilgan narxdan xafa bo‘lar ekan."),
 b("Uni oxirgi qadamda kichik harflar bilan yozaman, ko‘pchilik sezmay to‘laydi",[4,-6,-13],"Yashirin to‘lov","Sezishdi. Pulini ham, sharhini ham qaytarib olishdi."),
 m("Yetkazishni hammaga bepul qilib, xarajatni o‘zim ko‘taraman, ketadiganlar qoladi-ku",[-7,14,4],"Bepul yetkazish","Savdo oshdi. Har mayda buyurtma esa sizga zarar bo‘ldi."),
 m("Oxirgi qadamda ketganlarga ertasiga qo‘ng‘iroq qilaman",[1,6,-1],"Qo‘ng‘iroq bilan qaytarish","Har beshinchisi qaytdi. Qolgani “kim bu?” dedi."));
A('onlayn',"Bir xil mahsulotning ikki xil surati bor: oq fonda yakka va odam qo‘lida, ishlatilayotgan paytda. Hozir hamma joyda oq fon.",
 g("Birinchi surat qo‘lda, ikkinchisi oq fonda bo‘ladi",[2,12,5],"Miyada egalik qilish","Odam mahsulotni emas, o‘z qo‘lini ko‘rdi. Qolgani osonroq bo‘ldi."),
 b("Suratlarni tahrirlab, rangini haqiqiysidan yorqinroq qilaman, lentada ajralib turadi",[2,8,-13],"Bezatilgan surat","Ajralib turdi. Qutidan chiqqani ham suratdan ajralib turdi."),
 m("Oq fonda yana sakkiz tomondan suratga olaman",[-2,5,4],"Ko‘proq surat","Hamma tomoni ko‘rindi. Hayotda qanday turishi esa yo‘q."),
 m("Suratga katta qilib narx va “HIT” yozuvini bosaman, odam lentada to‘xtab qaraydi",[1,4,-3],"Surat ustidagi yozuv","Lentada yana bitta “HIT”. Bugungi o‘ttizinchisi."));
A('onlayn',"Mijozlarning yarmi sotib olgach, bir hafta kutadi va shu paytda uch marta “qayerda?” deb yozadi. Siz faqat yo‘lga chiqqanda xabar berasiz.",
 g("Har bosqichda bitta qisqa xabar yuboraman: yig‘ildi, yo‘lda, shahringizda",[0,7,13],"Kutishni boshqarish","Yo‘l qisqarmadi. Kutish esa qisqardi, chunki u ko‘rinib turibdi."),
 b("“Bir hafta” o‘rniga “3 kun” deb yozaman, odam tezroq qaror qiladi",[3,8,-15],"Yolg‘on muddat","Tezroq qaror qildi. To‘rtinchi kuni tezroq yozdi ham."),
 m("“Savollarga 24 soatda javob beramiz” deb yozaman, odam qachon javob olishini bilib, xotirjam bo‘ladi",[0,0,-1],"Rasmiy muddat","“Qayerda?” degan savolga ertaga javob berish kechroq bo‘lib chiqdi."),
 m("Yetkazish xizmatini tezrog‘iga almashtiraman, qimmat bo‘lsa ham",[-6,6,7],"Tezroq yetkazish","Besh kunga tushdi. Bu besh kunda ham uch marta yozishdi."));
A('onlayn',"Quti ochish videolari zo‘r ko‘riladi. Sizning qutingiz esa skotchga o‘ralgan qora paket, uni pichoq bilan ochishadi.",
 g("Ichki qog‘oz, ism yozilgan kartochka va oson ochiladigan lenta qo‘shaman",[-2,13,12],"Quti ochish tajribasi","Bir buyurtmaga 3 ming so‘m ketdi. Har o‘ninchi mijoz videoga oldi."),
 b("Qutiga “videoga olmasangiz, qaytarib olinmaydi” degan shart qo‘yaman",[1,-7,-12],"Majburiy video","Videoga olishdi. Shartni ham, uni o‘qiyotgan yuzini ham."),
 m("Blogerlarga alohida chiroyli quti yuboraman, videoga baribir faqat ular oladi, oddiy mijozga eskisi yetadi",[-3,9,-3],"Faqat blogerga","Videoda chiroyli edi. Mijozga qora paket keldi va u solishtirdi."),
 m("Qora paket o‘rniga xuddi shunday, lekin oq paket olaman",[-1,2,1],"Rangini almashtirish","Endi uni oq paket deb pichoq bilan ochishadi."));
/* ---------- CHAKANA SAVDO ---------- */
A('chakana',"Do‘konga kirganlarning ko‘pi o‘ngga buriladi. O‘ng tomonda esa sizda omborga eshik va bo‘sh devor turibdi.",
 g("O‘ng devorga eng foydali va eng chiroyli tovarni qo‘yaman",[7,7,3],"Do‘kon yo‘nalishi","Hech kimni burish kerak bo‘lmadi. Ular shundoq ham o‘sha yerga burilayotgan edi."),
 b("Yerga strelka yopishtirib, hammani chapga, tovar tomonga yo‘naltiraman",[-1,-2,-4],"Odatga qarshi turish","Strelkaga ikki kun qarashdi. Oyoq esa o‘ngga ketaverdi."),
 m("O‘ng devorga eng yaxshi aksiyamiz haqida katta reklama afishasini osaman",[-2,3,1],"Devorda afisha","Ko‘rishdi va o‘tib ketishdi. Afishani savatga solib bo‘lmaydi."),
 m("O‘ngga chegirmadagi qoldiq tovarni yig‘aman, tezroq ketadi",[4,2,-4],"Qoldiqni oldinga qo‘yish","Qoldiq ketdi. Lekin do‘konning birinchi taassuroti “qoldiq” bo‘lib qoldi."));
A('chakana',"Do‘konda sokin musiqa bo‘lsa, odam o‘rtacha 19 daqiqa, tez musiqa bo‘lsa, 11 daqiqa yuradi. Hozir radio reklama bilan qo‘shilib yangraydi.",
 g("Kunduzi sokin, eng tig‘iz bir soatda esa tezroq musiqa qo‘yaman",[6,6,4],"Musiqa va xarid tezligi","Bo‘sh paytda uzoq yurishdi, tig‘iz paytda navbat tez siljidi."),
 b("Eng mashhur qo‘shiqlarni baland qo‘yaman, do‘kon ko‘chadan ham eshitilib tursin",[-1,2,-7],"Baland ovoz","Eshitilib turdi. Sotuvchini esa hech kim eshitmadi."),
 m("Musiqani butunlay o‘chiraman: tinch joyda odam o‘ylab, ko‘proq narsa tanlaydi",[-1,-2,1],"Jimlik","Jimlikda odam narx yorlig‘ini ham pichirlab o‘qidi va tez chiqib ketdi."),
 m("Radioga o‘zimizning reklamani beraman, baribir do‘konda yangraydi",[-5,7,1],"Radio reklama","Do‘konga allaqachon kirgan odamga “do‘konga keling” deyildi."));
A('chakana',"Vitrinangizda 60 ta mahsulot turibdi. Ko‘chadan o‘tgan 100 kishidan 4 tasi qaraydi.",
 g("Bittasini qoldirib, atrofida kulgili bir voqea yasayman va har hafta davomini qo‘yaman",[0,14,8],"Vitrina hikoyasi","Odamlar “bu hafta nima bo‘ldi?” deb ataylab o‘tadigan bo‘ldi."),
 b("Vitrinaga yana 20 ta qo‘shaman, tanlov ko‘pligi bir qarashda bilinsin",[-2,-1,-2],"To‘lib ketgan vitrina","Endi u vitrina emas, ombor. Omborga hech kim qaramaydi."),
 m("Yorug‘likni ikki barobar kuchaytiraman",[-2,5,1],"Yorug‘lik","60 ta mahsulot endi juda yaxshi yoritilgan."),
 m("Vitrinaning yarmini katta “−30%” yozuvi bilan qoplayman, chegirmaga hamma qaraydi, keyin ichkariga ham kiradi",[0,8,-4],"Chegirma yozuvi","Qarashdi. Bir oydan keyin esa foizsiz kunlari kirmay qo‘yishdi."));
A('chakana',"Mijoz do‘konda ko‘rib, telefonida narxni solishtirib, internetdan 8% arzonga olyapti. Kuniga shunday 15 kishi chiqib ketadi.",
 g("Yoniga “bugun olib ketasiz, almashtirish 5 daqiqa, o‘rnatib beramiz” deb yozaman",[4,9,7],"Narxdan tashqari qiymat","8% farq bor. Lekin internet bugun o‘rnatib bermaydi."),
 b("Do‘konda telefon ishlatishni va suratga olishni taqiqlayman",[0,-11,-10],"Taqiq","Telefonni cho‘ntakka soldi va o‘zini ham cho‘ntagi bilan olib chiqib ketdi."),
 m("Hamma narxni internet narxiga tushiraman: 8% yo‘qotsam ham, kuniga 15 ta mijozni saqlab qolaman",[-9,12,2],"Narxni tenglash","Olishdi. Ijara esa internetda emas, sizda."),
 m("Internetdagi narxni ko‘rsatganga o‘sha narxda beraman",[-2,8,4],"Narx kafolati","Adolatli. Lekin endi hamma telefonini kassada ochadi."));
/* ---------- GO'ZALLIK ---------- */
A('gozallik',"Mijozlar xizmatdan juda xursand chiqadi, ko‘zguda o‘zini suratga oladi. Lekin fonda chelak, sochiq va simlar ko‘rinadi.",
 g("Bitta burchakni surat uchun moslayman: yaxshi yorug‘lik, toza fon, chetda kichik nom",[-2,15,8],"Surat burchagi","Mijoz o‘zini joylaydi, siz fonda turasiz. Eng arzon reklama shu."),
 b("Har mijozdan surat olib, sahifamizga joylayman, chiroyli chiqqaniga qarshi bo‘lmaydi",[1,6,-14],"Roziliksiz surat","Bittasi buni eridan yashirgan ekan. Endi hamma biladi."),
 m("Ko‘zguga katta logotip yopishtiraman: har suratda chiqadi va hamma qayerda qilinganini ko‘radi",[-1,4,-2],"Ko‘zgudagi logotip","Har suratda chiqdi. Shuning uchun suratlar hech qayerga chiqmadi."),
 m("Sahifamizni belgilaganga 5% chegirma beraman",[-1,8,0],"Belgilash uchun chegirma","Belgilashdi. Chelak ham, simlar ham sahifangizga chiqdi."));
A('gozallik',"Xizmatlar ro‘yxatida 31 ta nom bor. Yangi mijoz uni 3 daqiqa o‘qib, oxirida “oddiysidan” deydi va eng arzonini oladi.",
 g("Ro‘yxat o‘rniga uchta savol qo‘yaman, javobiga qarab bitta xizmatni aytaman",[6,8,8],"Tanlovni osonlashtirish","Odam tanlashni emas, unga mosini aytishlarini xohlar ekan."),
 b("Har nomning yoniga batafsil tavsif va tarkibini yozaman, bilgan odam to‘g‘ri tanlaydi",[-1,-2,-2],"Ko‘proq ma'lumot","Ro‘yxat endi 6 daqiqa o‘qiladi. Oxirida baribir “oddiysidan”."),
 m("Eng arzonini ro‘yxatdan olib tashlayman",[3,-7,-3],"Arzonini yashirish","“Oddiysi yo‘qmi?” deb so‘rashdi va “o‘ylab ko‘radigan” bo‘lishdi."),
 m("31 tasini chiroyli kategoriyalarga bo‘laman",[0,3,2],"Kategoriya","Endi 5 ta kategoriya va ichida o‘sha 31 ta nom."));
A('gozallik',"Mijoz natijani ko‘rib xursand bo‘ladi, lekin 6 haftadan keyin yana kelishi kerakligini unutadi. O‘rtacha 11 haftada qaytadi.",
 g("Chiqishdan oldin keyingi sanani birga belgilab, kartochkaga yozib beraman",[5,9,6],"Keyingi qadamni belgilash","11 hafta 7 haftaga tushdi. Yangi mijoz izlamasdan savdo oshdi."),
 b("6 haftadan keyin har kuni “sizni sog‘indik” deb yozaman",[1,1,-10],"Haddan ortiq eslatma","To‘rtinchi kuni ular sizni sog‘inmasligini aniq bildi."),
 m("4 hafta ichida qaytganga 15% chegirma e'lon qilaman",[-1,8,1],"Tez qaytganga chegirma","Qaytishdi. 6 hafta kutadiganlar ham 4 haftada arzonroq keldi."),
 m("Devorga “Natija 6 hafta turadi” degan chiroyli plakat osaman, kutib o‘tirganda hamma o‘qiydi",[-1,3,2],"Plakat","O‘qishdi. Eshikdan chiqqach, unutishdi."));
A('gozallik',"Mijozlar birinchi marta kelganda uyaladi: “Buni qilsa bo‘ladimi?”, “Kulishmaydimi?” deb yozishadi, lekin ko‘pi yozganicha yo‘qoladi.",
 g("Sahifaga “So‘rashga uyaladigan 9 ta savol” degan kulgili turkum qo‘yaman",[1,13,13],"Yashirin to‘siqni ochish","Hech kim ovoz chiqarib so‘ramagan savollar eng ko‘p saqlangan postlar bo‘ldi."),
 b("Uyalmaydigan, o‘ziga ishongan mijozlarga qaratilgan reklama qilaman, ular tezroq qaror qiladi",[-3,3,-4],"Qo‘rqqanni chetlash","Ishonganlar allaqachon boshqa joyga qatnaydi. Uyalganlar esa bozorning yarmi ekan."),
 m("Yozib yo‘qolganlarga “kelasizmi?” deb yana bir marta yozaman",[0,3,-1],"Qayta yozish","Javob berishdi: “O‘ylab ko‘raman”. Nimadan uyalishini aytishmadi."),
 m("Birinchi tashrifga 25% chegirma beraman, arzon bo‘lsa, uyalmay keladi",[-1,7,0],"Uyatga chegirma","Arzon bo‘ldi. Uyat esa narxga bog‘liq emas ekan."));
/* ---------- TA'LIM ---------- */
A('talim',"Reklamada “zamonaviy metodika, tajribali o‘qituvchilar” deb yozilgan. Ota-onalar esa qo‘ng‘iroqda bitta narsa so‘raydi: “Uch oyda bolam nima qila oladi?”",
 g("Reklamani natijadan boshlayman: “3 oydan keyin u mana buni o‘zi qiladi” va bola videosi",[3,14,10],"Natijani sotish","Metodikani hech kim sotib olmaydi. Uch oydan keyingi bolani esa hamma."),
 b("“100% natija kafolatlanadi” deb yozaman, ota-onaga aynan shu gap kerak",[4,10,-14],"Bo‘sh kafolat","Uch oydan keyin 100% ning yarmi keldi. Pulini so‘rab."),
 m("O‘qituvchilarning barcha sertifikatlari va natijalarini sahifaga joylayman, ota-ona kimga berayotganini ko‘radi",[0,4,5],"Sertifikatlar","Hurmat uyg‘otdi. Savol esa ochiq qoldi: bolam nima qila oladi?"),
 m("Qo‘ng‘iroqqa javob beradigan odamga batafsil metodika matnini yodlataman",[-1,1,-1],"Yodlangan matn","Ona 4 daqiqa tingladi va “eri bilan gaplashib ko‘radigan” bo‘ldi."));
A('talim',"Bepul sinov darsiga 40 kishi keladi, 6 tasi to‘laydi. Darsda siz kurs dasturini tushuntirasiz.",
 g("Sinov darsida kichik bitta narsani oxirigacha o‘rgatib, har kimga o‘z natijasini ko‘rsataman",[5,12,9],"Birinchi g‘alaba","Odam “men qila olarkanman” degan hisni sotib oldi. 6 ta 17 taga chiqdi."),
 b("Dars oxirida “faqat hozir, shu xonada 40% chegirma” deyman, uyga ketgan odam baribir qaytmaydi",[4,3,-13],"Bosim bilan sotish","9 kishi to‘ladi. 5 tasi ertasiga qaytarib oldi."),
 m("Sinov darsini pullik qilaman, faqat jiddiylari keladi",[2,-8,1],"Pullik sinov","Jiddiylari keldi: uchtasi."),
 m("Bitta o‘rniga uchta bepul dars beraman, ko‘proq ishonch uyg‘onadi",[-3,7,5],"Ko‘proq bepul","Yaxshi o‘rganishdi. Ba'zilari shu uchtasi bilan kifoyalandi."));
A('talim',"Sentabrda o‘rin yetmaydi, may oyida esa guruhlar yarim bo‘sh. Reklamani hamma kabi avgustda berasiz, u esa eng qimmat payt.",
 g("May oyida “sentabr o‘rnini hozirgi narxda band qilish” ro‘yxatini ochaman",[6,10,4],"Oldindan talab yig‘ish","Avgustda raqiblar reklamaga pul sochdi. Sizda esa ro‘yxat yopilgan edi."),
 b("Avgust reklamasini uch barobar oshiraman, hamma kurashayotganda chekinib bo‘lmaydi",[-10,13,0],"Eng qimmat paytda reklama","Guruhlar to‘ldi. Har o‘quvchi esa birinchi oyligidan qimmatga tushdi."),
 m("Yozgi guruhlarga 50% chegirma beraman, bo‘sh o‘tirgandan ko‘ra yarmiga bo‘lsa ham to‘lgani yaxshi",[0,9,-3],"Yozgi chegirma","To‘ldi. Sentabrda esa “yozgi narxda bo‘ladimi?” deb so‘rashdi."),
 m("Yozda yopib, o‘qituvchilarni ta'tilga chiqaraman",[2,-6,-1],"Mavsumiy yopilish","Xarajat kamaydi. Ikki o‘qituvchi ta'tildan raqibga qaytdi."));
A('talim',"Eng yaxshi o‘quvchingiz katta natija qildi. Siz uni maqtab post chiqardingiz: 90 layk. Onasi esa o‘z sahifasida yozdi: 4 000 layk.",
 g("Endi har natijada tayyor surat va ikki qator matnni ota-onaning o‘ziga yuboraman",[1,14,11],"G‘ururni ulashish","Ota-ona sizni emas, bolasini maqtaydi. Sizning nomingiz esa o‘sha suratda."),
 b("Onasining postini o‘chirib, bizning sahifadan ulashishini so‘rayman",[0,-4,-9],"Boshqaning quvonchini olib qo‘yish","O‘chirdi. Ulashmadi. Bolasini ham boshqa joyga berishni o‘ylayapti."),
 m("O‘sha o‘quvchini bir yil davomida hamma reklamaga qo‘yaman, bundan zo‘r isbot bo‘lmaydi",[2,7,0],"Bitta yulduz","Zo‘r bola. Boshqa ota-onalar esa “bizniki bunaqa emas” deb o‘yladi."),
 m("Har oy eng yaxshi o‘quvchi suratini devorga osaman",[-1,3,5],"Faxr devori","Devor chiroyli. Uni faqat allaqachon to‘lab bo‘lganlar ko‘radi."));
/* ---------- TIBBIYOT ---------- */
A('tibbiyot',"Odamlar sizga kelishni oylab orqaga suradi: sababi pul emas, qo‘rquv. Reklamangizda esa asbob-uskunalar surati turibdi.",
 g("Uskuna o‘rniga birinchi 10 daqiqada aynan nima bo‘lishini oddiy qilib ko‘rsataman",[2,13,14],"Noaniqlikni kamaytirish","Qo‘rqitadigan narsa muolaja emas, bilmaslik ekan."),
 b("“Kechiksangiz, kech bo‘ladi” deb qo‘rqitadigan video chiqaraman",[2,3,-12],"Qo‘rquvga qo‘rquv","Qo‘rqqan odam ko‘proq qo‘rqdi. Va yana orqaga surdi."),
 m("Yangi, zamonaviyroq uskuna olib, uni reklama qilaman: odam texnologiyaga ishonadi va qo‘rqmaydi",[-10,5,4],"Uskuna bilan maqtanish","Uskuna zo‘r. Suratda u yanada qo‘rqinchliroq chiqdi."),
 m("Birinchi kelganga 30% chegirma beraman",[-2,7,-1],"Chegirma","Pulidan qo‘rqqanlar keldi. Qo‘rqqanlar esa yo‘q."));
A('tibbiyot',"Ro‘yxatdagi mijozlarning yarmi yillik ko‘rikka kelishi kerakligini bilmaydi. Hozir hech kimga eslatmaysiz.",
 g("Oxirgi kelgan sanasi bilan shaxsiy eslatma yuborib, ikkita aniq vaqt taklif qilaman",[5,10,9],"Shaxsiy eslatma","“Keling” emas, “seshanba 10:00 mi yoki payshanba 16:00?” deyildi. Tanlash kelishdan oson."),
 b("Hammaga “sizda jiddiy kasallik bo‘lishi mumkin” deb yozaman, tezroq kelishadi",[3,2,-17],"Vahima bilan sotish","Uch kishi tunda tez yordam chaqirdi. Ertasiga sizga yurist qo‘ng‘iroq qildi."),
 m("Sahifaga ko‘rikning foydasi haqida batafsil maqola yozaman, tushungan odam o‘zi keladi",[0,4,7],"Foydali maqola","O‘qiganlar foydasini bildi. Ro‘yxatdagilar esa maqolani ko‘rmadi."),
 m("Eshikka “Yillik ko‘rikdan o‘ting” degan yozuv osaman",[0,2,2],"Yozuv","Uni kelganlar o‘qidi. Kerak bo‘lganlar esa kelmagan odamlar."));
A('tibbiyot',"Qabulxonada odam o‘rtacha 17 daqiqa kutadi. Devorda qonunlar, soat va yana bitta soat osilgan.",
 g("Kutish joyini foydali qilaman: 10 ta savolga qisqa javob va shifokor bilan tanishuv videosi",[-1,7,12],"Band vaqt tez o‘tadi","Kutish 17 daqiqaligicha qoldi. Odamlar uni 8 daqiqa deb eslaydi."),
 b("“Kuting, navbatingiz keladi” degan katta yozuv osaman, savol berishmaydi",[0,-3,-9],"Sovuq qabul","Savol berishmadi. Sharhda yozishdi."),
 m("Ikkala soatni ham olib tashlayman",[0,1,1],"Vaqtni yashirish","Endi hamma telefoniga qaraydi. Telefonda ham soat bor."),
 m("Katta televizor qo‘yib, qiziq serial ko‘rsataman, shunda 17 daqiqa sezilmay o‘tib ketadi",[-3,3,3],"Televizor","Vaqt tez o‘tdi. Ba'zilar navbati kelganda ham “hozir, qismi tugasin” dedi."));
A('tibbiyot',"Natijadan xursand mijozlar ko‘p, lekin sharh yozishmaydi: “Sog‘lig‘im haqida hammaga aytmayman”, deyishadi.",
 g("Sharhni kasallik haqida emas, munosabat haqida so‘rayman, ismsiz ham bo‘ladi",[0,8,14],"Nozik ijtimoiy isbot","“Mendan uch marta qo‘rqyapsizmi deb so‘rashdi” degan sharh hamma diplomdan kuchli chiqdi."),
 b("Oldin va keyin suratlarini ism-familiyasi bilan joylayman, isbot kuchli bo‘lsin",[2,7,-18],"Sirni oshkor qilish","Isbot kuchli edi. Sudda ham kuchli bo‘ldi."),
 m("Sharh o‘rniga diplom va litsenziyalarni ko‘proq ko‘rsataman, rasmiy hujjat har qanday gapdan kuchli",[0,2,5],"Diplomlar","Ishonch biroz oshdi. Lekin diplom qo‘l ushlab turmaydi."),
 m("Sharh yozganga keyingi safar 10% chegirma beraman",[-1,4,-3],"Chegirmali sharh","Yozishdi: “Chegirma uchun yozyapman, yaxshi joy”."));
/* ---------- AVTO ---------- */
A('avto',"Mijoz mashinasini tashlab ketadi va 5 soat ichida 4 marta qo‘ng‘iroq qiladi: “Tayyormi? Nima qilyapsizlar?” Unga ish ko‘rinmaydi.",
 g("Ish davomida uchta qisqa video yuboraman: oldin, o‘rtada, tayyor",[2,9,14],"Mehnatni ko‘rsatish","Bir xil ish, bir xil narx. Endi uni qimmat demayapti, chunki mehnatni ko‘rdi."),
 b("Telefonni o‘chirib qo‘yaman, tayyor bo‘lganda o‘zim qo‘ng‘iroq qilaman",[1,-7,-13],"Aloqani uzish","Beshinchi marta o‘zi keldi. Tanishlari bilan."),
 m("Kutish xonasiga choy va televizor qo‘yaman, qulay o‘tirgan odam kamroq asabiylashadi",[-3,4,5],"Kutish xonasi","Qulay. Lekin choy ichib ham “nima qilishyapti?” deb o‘ylaydi."),
 m("Tayyor bo‘lish vaqtini 2 soat ko‘proq aytaman, oldin tugatsak, xursand bo‘ladi",[0,-1,5],"Va'dadan oshirish","Xursand bo‘ldi. Shoshayotganlar esa eshitgan zahoti ketdi."));
A('avto',"Mashinasi muammosiz yurgan odam sizni eslamaydi. Muammo chiqqanda esa birinchi ko‘zga tushganiga boradi.",
 g("Oynaning burchagiga keyingi muddat va telefon yozilgan kichik, chiroyli stiker yopishtiraman",[2,11,6],"Kerakli lahzada ko‘rinish","Muammo chiqqan paytda reklama uning oldida, 30 santimetr narida turibdi."),
 b("Orqa oynaga katta reklama stikeri yopishtiraman: mashina har kuni shaharni aylanadi, bepul harakatlanuvchi afisha",[-1,1,-11],"Mashinani afishaga aylantirish","Mijoz uni moyka oldida uch kun tirnab oldi."),
 m("Har hafta “mashinangiz qalay?” deb xabar yuboraman",[0,2,-6],"Har haftalik xabar","Mashina yaxshi. Xabarlar esa bezor qildi."),
 m("Shaharning kirishiga bitta peshtaxta olaman",[-7,9,2],"Tashqi reklama","Hamma ko‘rdi. Kerak bo‘lganda esa peshtaxta 14 km narida edi."));
A('avto',"Narxni faqat ko‘rgandan keyin aytasiz: “Kelib ko‘rsatsangiz, aytamiz”. Yozganlarning 80% i kelmaydi.",
 g("Uchta tipik holat uchun oraliq narx va nimaga bog‘liqligini yozib qo‘yaman",[4,12,9],"Narx shaffofligi","“300 dan 500 gacha, mana shunga qarab” degan gap “kelib ko‘rsating”dan ishonchli chiqdi."),
 b("Juda past narx yozaman, kelgach, holatini ko‘rib oshiramiz",[4,9,-16],"Qarmoq narx","Kelishdi va ko‘rishdi. Keyin qolganlarga ham aytishdi."),
 m("“Kelib ko‘rsating, tashxis bepul” deb o‘zgartiraman, tekin narsaga kelish osonroq",[-1,7,3],"Bepul tashxis","Yaxshiroq. Lekin ko‘pi baribir “taxminan qancha?” deb yozdi va ketdi."),
 m("Narxni aytmaslik sababini batafsil tushuntirib, tayyor javob matni yozaman",[0,1,1],"Tushuntirish","Sababni tushunishdi. Narxni esa raqibdan bilishdi."));
A('avto',"Mijoz tilida “tarmoq”, “datchik”, “kompressiya” degan so‘zlar yo‘q. Ustangiz esa shunday tushuntiradi, mijoz bosh qimirlatadi va “aldashyapti” deb o‘ylaydi.",
 g("Har ishni uy tilida tushuntiradigan bitta varaq qilaman: “Bu yurakdagi klapandek narsa”",[2,7,14],"O‘xshatish bilan tushuntirish","Tushungan odam savdolashmaydi. Tushunmagan odam shubhalanadi."),
 b("Ustaga kamroq gapirishni buyuraman, chekda hammasi yozilgan",[0,-4,-11],"Jim xizmat","Chekda 14 qator va 3 ta notanish so‘z. Shubha endi yozma shaklda."),
 m("Almashtirilgan eski qismni qo‘liga beraman: ishonmasa, o‘z ko‘zi bilan ko‘rib, tekshirib olsin",[0,4,8],"Dalil ko‘rsatish","Halol. Lekin u qismning buzuqmi yoki sog‘mi ekanini baribir bilmadi."),
 m("Devorga dvigatelning katta chizmasini osaman",[-1,1,2],"Chizma","Chizma zo‘r. Mijoz unda faqat “1-rasm” degan joyini tushundi."));
A('avto',"Mijoz sizdan mashina olishdan oldin 6 ta joyni aylanadi. Hammasida bir xil gap: “holati ideal”. U hech kimga ishonmaydi.",
 g("Har mashinaning kamchiliklarini o‘zim ro‘yxat qilib, oynasiga yopishtiraman",[4,11,16],"Halol kamchilik","“Chap eshikda tirnalish bor” degan yozuv “holati ideal”dan ko‘proq sotdi."),
 b("“Holati ideal” yoniga “100% kafolat” deb qo‘shaman, ikki kuchli so‘z ishonch beradi",[1,3,-9],"Kuchli so‘zlar","Yettinchi joyda ham xuddi shunday yozilgan ekan."),
 m("Mashinalarni yaltiratib, professional suratga olaman",[-3,6,2],"Chiroyli surat","Chiroyli. Shubha esa yaltiragan mashinada ko‘proq bo‘ladi."),
 m("Narxni 5% tushiraman, eng arzoni bo‘lsak, tanlashga qiynalmaydi",[-5,7,-3],"Arzonlik","“Nega arzon?” degan yangi savol paydo bo‘ldi."));
A('avto',"Mijozlar qayta kelganda ham noldan boshlanadi: hujjat, tanlov, savollar, 25 daqiqa. Raqibda ham xuddi shunday.",
 g("Doimiy mijozga “odatdagidek” degan bitta tugma qilaman, qolganini biz eslaymiz",[4,10,11],"Ishqalanishni kamaytirish","25 daqiqa 2 daqiqa bo‘ldi. Raqibga o‘tish uchun endi yana 25 daqiqa kerak."),
 b("Har safar anketani to‘liqroq to‘ldirtiraman, baza yangilanib tursin",[0,-7,-7],"Ortiqcha anketa","Baza to‘liq. Mijozlar esa kamaydi."),
 m("Kutgan vaqti uchun bepul kofe beraman",[-1,3,4],"Kofe","Kofe yaxshi. 25 daqiqa esa 25 daqiqa."),
 m("Har beshinchi marta kelganga 20% chegirma beraman, sodiqlik shunda paydo bo‘ladi",[0,7,1],"Beshinchi marta chegirma","Ba'zilar beshinchisini kutdi. To‘rtinchisida esa raqib yaqinroq edi."));
/* ---------- QURILISH ---------- */
A('qurilish',"Mijozlarning eng katta qo‘rquvi: ish cho‘zilishi. Hamma raqib “tez va sifatli” deydi, hech kim aniq aytmaydi.",
 g("Shartnomaga “har kechikkan kun uchun biz to‘laymiz” deb yozib, reklamani shundan boshlayman",[2,14,14],"Qo‘rquvga teskari kafolat","Raqiblar bunday deyolmaydi. Siz ham endi kechikolmaysiz."),
 b("Muddatni raqibnikidan ikki barobar qisqa deb yozaman, qolganini keyin kelishamiz",[4,11,-17],"Yolg‘on muddat","Kelishilmadi. Mijoz oshxonasiz bayram qildi va hammaga ko‘rsatdi."),
 m("“Sifat shoshilmaydi” degan shior bilan kechikishni oldindan oqlayman",[0,-4,-3],"Oqlanish","Chiroyli shior. Qo‘rquvni esa tasdiqlab berdi."),
 m("Har kuni ish joyidan surat yuborib boraman",[0,6,10],"Kunlik hisobot","Mijoz tinch. Yangi mijoz esa buni hali bilmaydi."));
A('qurilish',"Odam sizdan 10 yilda bir marta xizmat oladi. Lekin har yili uning uch-to‘rt tanishi xuddi shu narsani qidiradi.",
 g("Ish tugagach, bir yildan keyin tekin ko‘rikka borib, tanishlariga berish uchun kafolat kartasi qoldiraman",[0,13,12],"Bir martalik mijozdan tavsiya","U o‘zi qaytmaydi. Lekin uning gapi uch kishini olib keldi."),
 b("Mijozdan 10 ta tanishining raqamini so‘rayman, qo‘ng‘iroqni o‘zimiz qilamiz",[1,3,-13],"Raqam yig‘ish","O‘n kishi qo‘ng‘iroqdan bezor bo‘ldi va kim berganini so‘radi."),
 m("Eski mijozlar bilan aloqani to‘xtatib, kuchni yangi reklamaga beraman: ular baribir 10 yildan keyin qaytadi",[-6,9,0],"Faqat yangi reklama","Keldi. Har biri tavsiya bilan kelganidan olti barobar qimmatga."),
 m("Eski mijozlarga bayram tabrigi yuborib turaman",[0,3,4],"Tabrik","Yoqimli. O‘sha kuni unga yana 40 ta tashkilot tabrik yubordi."));
A('qurilish',"Mijoz uchta narx taklifini yonma-yon qo‘ydi. Sizniki 15% qimmat. Hammasida bir xil: bitta umumiy raqam.",
 g("Taklifni bo‘laklab, arzonida nima yo‘qligini ko‘rsatadigan jadval qilib beraman",[7,8,10],"Solishtirish mezonini berish","Mijoz endi raqamni emas, qatorlarni solishtirdi. Arzonida to‘rtta bo‘sh katak chiqdi."),
 b("15% ni tushirib, keyin mayda ishlarni alohida hisobga qo‘shaman",[5,6,-15],"Keyin qo‘shiladigan narx","Oxirida 22% qimmat chiqdi. Endi u uch xil tilda sharh yozyapti."),
 m("Shunchaki 15% chegirma beraman, asosiysi, obyektni olish",[-7,9,-1],"Narxda taslim bo‘lish","Obyekt sizniki. Foyda esa yo‘q."),
 m("“Sifat arzon bo‘lmaydi” deb yozib, narxni o‘zgartirmayman, tushungan mijoz bizni tanlaydi",[1,-3,2],"Umumiy gap","Balki to‘g‘ridir. Boshqa ikkitasi ham shunday yozgan ekan."));
A('qurilish',"Sahifangizda faqat tayyor, yaltiragan ishlar bor. Eng ko‘p ko‘rilgani esa tasodifiy bir video: devor ichidan chiqqan eski xato.",
 g("“Devor ichida nima topdik” degan doimiy turkum ochaman",[1,15,12],"Turkum kontent","Odamlar keyingi qismini kutadi. Va o‘z devoriga shubha bilan qaraydi."),
 b("O‘sha videodagi ustani va avvalgi firmani ismi bilan sharmanda qilaman",[0,6,-12],"Raqibni yomonlash","Ko‘rildi. O‘sha firma ham sizning bitta ishingizni topdi."),
 m("Videoni o‘chiraman, sahifa toza va chiroyli turishi kerak",[0,-5,-1],"Faqat chiroylisi","Sahifa toza. Toza va jim."),
 m("Yaltiragan ishlarni dron bilan qaytadan suratga olaman, tepadan ko‘rinish hammani hayron qoldiradi",[-5,4,4],"Dron surati","Tomingiz juda chiroyli ekan. Odam esa tomda yashamaydi."));
/* ---------- XIZMATLAR ---------- */
A('xizmat',"Xizmatni ko‘rib, ushlab bo‘lmaydi: mijoz to‘laguncha nima olishini tasavvur qilolmaydi. Raqiblar “professional yondashuv” deb yozadi.",
 g("Xizmatni qutiga solingandek qilaman: nomi, ichida nima bor, necha kun, qancha",[5,11,8],"Xizmatni mahsulotga aylantirish","“Bir narsa qilib beramiz” yo‘qoldi, “3 kunlik to‘plam” paydo bo‘ldi. Uni savatga solsa bo‘ladi."),
 b("“Eng professional yondashuv” deb yozaman, raqiblarnikidan bir pog‘ona baland",[0,0,-3],"Eng so‘zi","Endi hammangiz professionalsiz, siz esa eng."),
 m("Narxni soatiga hisoblab yozib qo‘yaman: shaffof bo‘ladi va mijoz nimaga to‘layotganini biladi",[0,3,3],"Soatbay narx","Shaffof. Lekin mijoz endi soatga qarab o‘tiribdi."),
 m("Har mijozga alohida, noldan taklif yozaman",[-2,5,6],"Individual taklif","Mijozga yoqdi. Siz esa haftasiga ikki kun taklif yozyapsiz."));
A('xizmat',"Ishni tez qilsangiz, mijoz “20 daqiqaga shuncha pulmi?” deydi. Sekin qilsangiz, rozi. Aslida tezligingiz 12 yillik tajribadan.",
 g("Narxni vaqtga emas, natijaga bog‘lab aytaman: “Bugun kechqurun muammo yo‘q bo‘ladi”",[6,7,7],"Mehnat illyuziyasi","Odam 20 daqiqani emas, kechqurungi tinchlikni sotib oldi."),
 b("Ishni ataylab ikki soatga cho‘zaman: mijoz mehnatni ko‘rsa, narxga rozi bo‘lar ekan",[-3,-4,-6],"Soxta mashaqqat","Rozi bo‘ldi. Siz esa kuniga olti mijoz o‘rniga ikkitasini oldingiz."),
 m("20 daqiqalik ishga narxni tushiraman, janjal bo‘lmasin",[-6,6,-1],"Tezlik uchun jarima","Janjal yo‘q. Endi 12 yillik tajriba sizga zarar."),
 m("“Men 12 yil o‘qiganman” deb har safar tushuntiraman",[0,0,2],"Oqlanish","Tushundi. Baribir “lekin 20 daqiqa-ku” dedi."));
A('xizmat',"Kecha soat 23:40 da mijoz yozgan: “Zudlik bilan kerak!”. Shunday xabarlar haftasiga 9 ta. Raqiblar soat 18:00 da o‘chadi.",
 g("“Shoshilinch” degan alohida tarif ochaman: 1,5 barobar qimmat, 2 soatda javob",[8,9,7],"Shoshilinchlik narxi","Muammosi yonayotgan odam narxga emas, soatga qaraydi."),
 b("Hammaga tunu kun oddiy narxda xizmat qilaman: raqiblar uxlayotganda hamma mijoz bizga keladi",[-6,11,-4],"Chegarasiz xizmat","Ikki haftadan keyin kunduzgi ishda ham uxlab qoldingiz."),
 m("Tungi xabarlarga ertalab “kecha band edik” deb javob beraman",[0,-6,-4],"Kech javob","Ertalab unga allaqachon kimdir yordam bergan edi."),
 m("Avtojavobga ish vaqti va foydali yo‘riqnoma havolasini qo‘yaman",[0,2,4],"Foydali avtojavob","To‘qqiztadan ikkitasi muammoni o‘zi hal qildi va rahmat aytdi. Pul bermadi."));
A('xizmat',"Mijozlarning ko‘pi sizga boshqa bir usta muammoni battar qilib qo‘ygandan keyin keladi. Bu haqda ular hikoya qilib beradi.",
 g("“Bizgacha nima bo‘lgan edi” degan hikoyalarni ismlarsiz yozib, reklamani shundan boshlayman",[2,13,10],"Oldingi og‘riq hikoyasi","O‘qigan odam o‘zini tanidi. Ba'zilari xatoni qilmasdan oldin keldi."),
 b("Bunday mijozlardan ikki barobar olaman, boshqa iloji yo‘q ularning",[6,-7,-15],"Og‘riqdan foydalanish","Iloji yo‘q edi, to‘ladi. Hikoyasi esa endi ikki ustali bo‘ldi."),
 m("O‘sha ustalar bilan kelishib, ularning xatosini tuzatib turaman",[4,4,-1],"Jim hamkorlik","Oqim barqaror. Lekin mijoz sizning nomingizni bilmaydi."),
 m("“Arzonga aldanmang!” degan katta yozuv bilan reklama qilaman",[-2,4,1],"Ogohlantiruvchi shior","Hamma rozi bo‘ldi va arzoniga ketdi: “Menda bunaqa bo‘lmaydi”."));
/* ---------- TURIZM ---------- */
A('turizm',"Mehmonlar bir hafta oldin ko‘p savol beradi, bir kun oldin asabiylashadi, ertasiga esa hammasini unutadi. Siz faqat to‘lov kunida yozasiz.",
 g("Uch kun oldin “sizni nima kutyapti” degan qisqa, qiziq xabar yuboraman",[1,8,12],"Kutish zavqi","Dam olish uch kun oldin boshlandi. Pulini esa siz bitta kunga olgansiz."),
 b("Oldindan 4 betlik qoidalar va jarimalar ro‘yxatini yuboraman",[0,-4,-10],"Qoida bilan kutib olish","Kelishdi. Kirishda o‘zini imtihondagidek his qilishdi."),
 m("Savollarga javob beradigan chat-bot qo‘yaman",[-3,4,3],"Chat-bot","Savollarga javob berdi. Hayajonga esa yo‘q."),
 m("Kelgan kuni yana bir nechta pullik qo‘shimcha taklif qilaman",[4,0,-3],"Kelganda sotish","Biroz sotildi. “Hammasi kiradi degandingiz-ku” degan gap ham chiqdi."));
A('turizm',"Hafta oxiri joy yetmaydi, seshanba va chorshanba esa bo‘m-bo‘sh. Xarajat har kuni bir xil.",
 g("Seshanba uchun alohida sabab o‘ylab topaman: faqat shu kuni bo‘ladigan narsa",[6,11,5],"Bo‘sh kunga voqea","Odamlar chegirmaga emas, “faqat seshanba bo‘ladi”ga keldi."),
 b("Hafta oxiri narxini ikki barobar oshiraman, xarajat yopiladi",[6,-12,-9],"Eng band kunda siqish","Yopildi. Oilalar esa shanbani boshqa joyda o‘tkazishni o‘rgandi."),
 m("Ish kunlari hammaga 50% chegirma e'lon qilaman, bo‘sh joydan ko‘ra yarim narx ham foyda",[1,9,-2],"Ish kuni chegirmasi","To‘ldi. Lekin shanbalik mijozlar ham seshanbaga ko‘chdi."),
 m("Seshanba va chorshanba yopib qo‘yaman",[3,-3,-1],"Bo‘sh kunni yopish","Xarajat kamaydi. Ijara esa seshanba kuni ham ijara."));
A('turizm',"Mehmonlar eng ko‘p suratga oladigan joy siz ko‘p pul tikkan joy emas: hovlidagi eski arg‘imchoq.",
 g("Arg‘imchoqni tuzatib, yoniga yorug‘lik qo‘yaman va reklamani o‘shandan boshlayman",[0,15,9],"Mijoz tanlagan belgi","Endi sizni “arg‘imchoqli joy” deyishadi. Bunday nomni pulga olib bo‘lmaydi."),
 b("Eski arg‘imchoqni olib tashlab, o‘rniga yorug‘ va zamonaviy surat zonasi quraman, suratlar chiroyliroq chiqadi",[-9,-3,-5],"Jonli belgini yo‘qotish","Surat zonasi yangi va bo‘sh. “Arg‘imchoq qani?” degan savol esa har kuni."),
 m("Pul tikkan joyimni ko‘proq reklama qilaman, xarajat oqlanishi kerak",[-4,4,0],"Xarajatni oqlash","Ko‘rishdi, bosh qimirlatishdi va arg‘imchoqqa ketishdi."),
 m("Arg‘imchoqda suratga tushishni pullik qilaman",[2,-6,-9],"Pullik belgi","Bir kunda 40 ming tushdi va arg‘imchoq mashhurligi tugadi."));
A('turizm',"Chet ellik va boshqa viloyatlik mehmonlar ko‘paydi. Sahifangizda esa faqat narx bor: qanday kelish, nima olib kelish haqida gap yo‘q.",
 g("“Birinchi marta kelyapsizmi?” degan bitta sahifa qilaman: yo‘l, vaqt, nima olish, nimadan hayron bo‘lish",[2,13,11],"Yangi kelganga yo‘l ko‘rsatish","Savollar uch barobar kamaydi. Odam endi so‘ramasdan band qilyapti."),
 b("Ularga narxni yuqoriroq aytaman, mahalliy narxni baribir bilishmaydi",[5,-5,-17],"Ikki xil narx","Ikkinchi kuni bilishdi. Uchinchi kuni besh tilda yozishdi."),
 m("Sahifani avtomatik tarjimon bilan to‘rt tilga o‘giraman",[-1,5,-1],"Avtotarjima","Tushunishdi. “Issiq palov” esa bir tilda “qizigan tartibsizlik” bo‘lib chiqdi."),
 m("Savol berganlarga telefon orqali batafsil tushuntirib turaman, jonli gap har qanday sahifadan ko‘ra ko‘proq ishonch uyg‘otadi",[0,4,6],"Telefonda tushuntirish","Yaxshi suhbatlar. Lekin so‘ramasdan ketganlarni eshitmadingiz."));
/* ---------- HAMMAGA MOS ---------- */
Q("Reklamada mijozga savol beryapsiz: “Sifatli xizmat kerakmi?”. Hamma ichida “ha” deydi va o‘tib ketadi.",
 g("Savolni bitta aniq holatga almashtiraman: “Oxirgi marta qachon aldanib qolgansiz?”",[1,12,7],"Xotirani uyg‘otish","“Ha” degan odam o‘tib ketadi. Eslagan odam esa to‘xtaydi."),
 b("Savolni kattalashtirib, undovlar qo‘shaman: “SIFATLI XIZMAT KERAKMI???”, shunda albatta to‘xtashadi",[-2,1,-6],"Baland savol","Javob o‘sha: “ha”. Faqat endi qulog‘i og‘ridi."),
 m("Savolni olib tashlab, xizmatlar ro‘yxatini yozaman",[-1,3,1],"Ro‘yxat","Aniqroq bo‘ldi. Ro‘yxatni esa hech kim oxirigacha o‘qimadi."),
 m("Savol ostiga javobini ham yozaman: “Unda bizga keling!”",[0,3,0],"Savol-javob","Qofiya chiqdi. Sabab chiqmadi."));
Q("Mijozlaringiz orasida bitta g‘alati odat bor: ular mahsulotingizni siz o‘ylamagan ishga ishlatishyapti va guruhlarda bir-biriga o‘rgatishyapti.",
 g("Reklamada o‘sha g‘alati usulni o‘zim ko‘rsataman va yana usul bo‘lsa, yuborishlarini so‘rayman",[2,14,9],"Mijoz ochgan foydalanish","Marketing bo‘limi bir yil o‘ylab topolmagan g‘oyani mijozlar bir kechada topibdi."),
 b("“Mahsulot bunga mo‘ljallanmagan” degan rasmiy ogohlantirish chiqaraman, biror narsa bo‘lsa, bizni ayblashmasin",[0,-8,-8],"Qiziqishni o‘chirish","To‘g‘ri gap. Guruh esa jim bo‘lib qoldi."),
 m("Kuzatib turaman, o‘zi tarqalayotgan narsaga aralashmagan ma'qul",[0,5,1],"Kuzatish","Biroz tarqaldi. Raqib esa kuzatib turmadi."),
 m("Shu ish uchun alohida, qimmatroq versiyasini chiqaraman",[-3,7,1],"Yangi versiya","Tushunarli qadam. Lekin odamlarga aynan o‘zlari topgani yoqqan edi."));
Q("Reklamangizda mashhur ibora bor: “Biz bilan hayotingiz o‘zgaradi”. Yonidagi do‘konda ham xuddi shu gap. Dorixonada ham.",
 g("Iborani raqobatchi nomi bilan o‘qib ko‘raman: unga ham mos kelsa, o‘chirib, boshqasini yozaman",[1,10,10],"Almashtirish sinovi","Uch soatda 14 ta jumla o‘chdi. O‘n beshinchisi faqat sizniki edi."),
 b("Iborani kattaroq shrift bilan yozaman, birinchi bo‘lib o‘qishsin",[-2,1,-3],"Bo‘sh gapni kattalashtirish","Birinchi bo‘lib o‘qishdi va birinchi bo‘lib unutishdi."),
 m("“Bizda” so‘zini “{nom}da” ga almashtiraman, shunda biznikiligi bilinadi",[0,3,2],"Nom qo‘shish","Biroz yaxshi. Lekin bu gapga har qanday nom yopishaveradi."),
 m("Iborani inglizchaga o‘giraman: zamonaviyroq eshitiladi va yonidagi do‘konlardan ajralib turadi",[-1,1,-3],"Chet tili","Endi uni yarmi tushunmaydi, qolgani esa tushunib, unutadi."));
Q("Do‘stingiz “menga yoqmadi” degani uchun reklamani uch marta qayta yasadingiz. Do‘stingiz sizdan hech qachon hech narsa olmagan.",
 g("Reklamani oxirgi oyda pul to‘lagan 5 kishiga ko‘rsatib, faqat ularning gapiga qarab o‘zgartiraman",[2,10,7],"To‘g‘ri odamdan so‘rash","Mijozlarga birinchi varianti yoqqan ekan. Do‘stingiz haliyam rozi emas."),
 b("To‘rtinchi marta yasayman: do‘st chetdan qaraydi, bizga ko‘rinmagan xatoni u yaxshiroq ko‘radi va rostini aytadi",[-5,-2,0],"Noto‘g‘ri sinovchi","To‘rtinchisi do‘stingizga yoqdi. Faqat unga."),
 m("Sahifada so‘rovnoma o‘tkazaman: “Qaysi biri chiroyli?”",[0,5,3],"Ommaviy ovoz","Eng chiroylisini topdik. Eng ko‘p sotadigani boshqasi bo‘lib chiqdi."),
 m("Hech kimdan so‘ramay, o‘zimga yoqqanini chiqaraman",[0,4,0],"O‘z didi","Dadil. Siz ham o‘zingizdan hech qachon hech narsa olmagansiz."));
Q("Mijoz sotib olgandan bir soat keyin eng katta shubhani his qiladi: “To‘g‘ri qildimmi?” Aynan shu soatda siz jim bo‘lasiz.",
 g("Bir soat ichida “zo‘r tanlov, endi mana bundan boshlang” degan qisqa xabar yuboraman",[1,7,13],"Xariddan keyingi shubha","Qaytarishlar kamaydi. Odamga to‘g‘ri qilganini kimdir aytishi kerak ekan."),
 b("Bir soat ichida yana bitta mahsulotimizni taklif qilaman, hozir u xarid kayfiyatida",[4,-3,-9],"Shubhaga yana sotuv","Shubhasi tasdiqlandi: ular faqat pul haqida o‘ylaydi."),
 m("Bir hafta o‘tib, mamnunlik so‘rovnomasini yuboraman",[0,2,4],"Kechikkan savol","Bir haftada u shubhasini allaqachon hal qilgan. Ba'zilari qaytarib."),
 m("Chekka “Xaridingiz uchun rahmat” deb yozib qo‘yaman",[0,1,2],"Chekdagi rahmat","Xushmuomala. Shubhasiga esa javob emas."));
Q("Uch xil reklamangiz bor va uchalasi ham sotadi. Byudjet faqat bittasiga yetadi. Biri kulgili, biri hissiy, biri narx haqida.",
 g("Qaysi biridan kelgan mijoz ikkinchi marta ham olganini tekshirib, o‘shani tanlayman",[4,9,7],"Sifatli mijoz manbasi","Narx haqidagisi ko‘p olib keldi, lekin ular bir marta oldi. Hissiysidan kelganlar qoldi."),
 b("Eng ko‘p layk olgan reklamani tanlayman: odamlarga yoqqani aniq, yoqqan narsani esa sotib olishadi",[-4,5,0],"Layk bilan o‘lchash","Kulishdi, do‘stiga yuborishdi va boshqa joydan olishdi."),
 m("Eng arzon mijoz olib kelganini tanlayman",[2,10,-1],"Arzon mijoz","To‘g‘ri mantiq. Faqat arzon kelgan mijoz tez ketdi ham."),
 m("Uchalasini qisqartirib, bitta videoga joylayman",[-2,4,-1],"Hammasini aralashtirish","Kuldirdi, yig‘latdi va narxini aytdi. 15 soniyada bu ko‘p."));
Q("Instagram sahifangiz tepasida shunday yozilgan: “2016-yildan beri. Sifat. Ishonch. Yetkazish bor”. Kirganlarning 6% i obuna bo‘ladi.",
 g("Kimga va nima foyda berishimni bitta gapda yozib, pastiga bitta aniq harakat qo‘yaman",[2,12,6],"Sahifa sarlavhasi","Odam 3 soniyada “bu menga” dedi. 6% dan 14% ga chiqdi."),
 b("Yana 9 ta smaylik va “№1” qo‘shaman: sahifa jonliroq ko‘rinadi, jonli sahifaga ko‘proq obuna bo‘lishadi",[0,0,-5],"Smaylik bilan bezash","Jonlandi. O‘qib bo‘lmay ham qoldi."),
 m("2016 ni “10 yillik tajriba” deb almashtiraman, kattaroq eshitiladi",[0,3,3],"Tajriba yili","Hurmat bor. Lekin “menga nima foydasi?” degan savolga yil javob bermaydi."),
 m("Hammasini o‘chirib, faqat telefon raqamini qoldiraman",[0,-2,0],"Faqat raqam","Toza. Kimga va nega qo‘ng‘iroq qilish esa sir."));
Q("Raqib har kuni sizdan ikki barobar ko‘p post chiqaradi. Jamoa “orqada qolyapmiz” deb vahimada. Sizning postlaringizni esa odamlar saqlab qo‘yadi.",
 g("Sonini oshirmayman: eng ko‘p saqlangan postni 4 xil ko‘rinishda qayta chiqaraman",[2,12,7],"Bitta g‘oya, to‘rt shakl","Yangi g‘oya kerak bo‘lmadi. Eskisini hali ko‘pchilik ko‘rmagan ekan."),
 b("Uch barobar ko‘p chiqaramiz: algoritm faol sahifani yaxshi ko‘radi, raqib esa bizdan charchab qoladi",[-5,4,-8],"Son poygasi","Birinchi bo‘lib jamoangiz charchadi. Keyin obunachilar."),
 m("Raqibning eng yaxshi postlarini o‘zimizcha qayta yozib chiqaraman",[0,5,-5],"Raqibdan ko‘chirish","Tez va oson. Izohda esa havolasini tashlashdi."),
 m("Post sonini kamaytirib, bitta katta oylik video qilaman",[-4,5,4],"Kamroq, kattaroq","Zo‘r video. Qolgan 29 kun jim."));
Q("Mahsulotingizning bitta kichik kamchiligi bor: hamma biladi, siz yashirasiz. Sotuvchi har safar shu savolda terlaydi.",
 g("Kamchilikni reklamaning o‘zida birinchi bo‘lib aytib, nega shunday ekanini tushuntiraman",[2,9,15],"Kamchilikni tan olish effekti","Bitta kichik kamchilikni aytganingiz uchun qolgan yaxshi gaplaringizga ham ishonishdi."),
 b("Sotuvchiga “bunday muammo yo‘q” deb javob berishni buyuraman",[2,0,-15],"Inkor qilish","Mijoz uyida muammoni topdi va unga ism qo‘ydi: sizning ismingizni."),
 m("So‘ralsa aytamiz, so‘ralmasa jim turamiz",[1,1,-3],"Jim turish","So‘ramaganlar keyin so‘radi. Ohangi boshqacharoq edi."),
 m("Kamchilikni butunlay tuzatmaguncha sotuvni to‘xtataman, nomimizga dog‘ tushgandan ko‘ra kutgan yaxshi",[-8,-5,6],"Mukammallikni kutish","Tuzatildi. Bir oy savdosiz, hech kim sezmagan joyi uchun."));
Q("Bitta mijozingiz har oy 3 tadan do‘stini olib keladi. Pul so‘ramaydi. Siz uni ismini ham bilmaysiz.",
 g("U bilan 15 daqiqa gaplashib, do‘stlariga aynan nima deyishini yozib olaman",[1,12,10],"Tabiiy tarqatuvchi","U ishlatgan bitta jumla reklamangizdagi hamma gapdan kuchli ekan. Endi u reklamada."),
 b("Unga rasmiy shartnoma va oylik reja beraman: 10 ta do‘st",[-2,-3,-7],"Do‘stlikni rejaga aylantirish","Reja paydo bo‘ldi, xohish yo‘qoldi. Do‘stlari ham buni sezdi."),
 m("Har olib kelgan do‘sti uchun 30 ming so‘m to‘layman, rag‘bat bo‘lsa, uchtadan ko‘proq olib keladi",[-3,7,-2],"Tavsiyaga pul","Keyingi oy to‘rtta keldi. Ulardan biri “senga to‘lashadimi?” deb so‘radi."),
 m("Katta sovg‘a berib, u bilan suratga tushib, sahifaga qo‘yaman",[-2,5,5],"Ommaviy minnatdorchilik","Chiroyli. U esa kamera oldida juda qizarib ketdi."));
Q("Reklama agentligi “hissiy video” tayyorladi: hamma yig‘ladi. Oxirida logotipingiz 1 soniya chiqadi. So‘rovda 100 kishidan 7 tasi kimniki ekanini esladi.",
 g("Mahsulotni voqeaning o‘zagiga kiritaman: usiz hikoya bo‘lmaydigan qilaman",[-1,12,11],"Brendni hikoyaga ulash","Endi videoni aytib berganda sizni aytmay bo‘lmaydi."),
 b("Shundayligicha chiqaraman: kuchli hissiyot uyg‘otgan reklamani odam albatta eslab qoladi",[-7,3,1],"Hissiyot, lekin kimniki?","Yig‘lashdi. Va raqibga rahmat aytishdi."),
 m("Logotipni videoning burchagiga boshidan oxirigacha qo‘yaman",[-3,6,0],"Doimiy logotip","Ko‘proq odam esladi. Kamroq odam yig‘ladi."),
 m("Oxirgi 1 soniyani 10 soniyaga cho‘zib, manzil va telefonni ham aytaman",[-3,5,-1],"Uzun yakun","Ko‘z yoshi manzilgacha qurib qoldi."));
Q("Narxingiz raqibnikidan 25% baland va buni hamma biladi. Sotuvchi har safar oqlanadi. Mijoz esa oqlanishni eshitib, shubhalanadi.",
 g("Reklamaning o‘ziga yozaman: “Biz qimmatmiz. Mana uchta sababi”",[5,8,12],"E'tirozdan oldin yurish","Oqlanish yo‘qoldi, faxr paydo bo‘ldi. Arzon izlaganlar qo‘ng‘iroq ham qilmay qo‘ydi."),
 b("Narxni so‘ragandagina aytaman, oldin foydasini uzoq tushuntiraman",[0,-6,-9],"Narxni yashirish","“Narxi qancha?” degan savolga to‘rtinchi marta javob olmagach, ketdi."),
 m("25% ni 10% ga tushiraman, farq unchalik bilinmaydi",[-5,7,-3],"Yarim yo‘lda to‘xtash","Hali ham qimmatsiz. Faqat endi foydangiz ham kam."),
 m("Bir xil narxda ko‘proq narsa beraman: kattaroq hajm",[-3,6,4],"Ko‘proq berish","Yaxshi. Lekin ko‘pchilikka ko‘prog‘i kerak emas edi."));
Q("Hamma mijozga bir xil “Rahmat, yana keling” deyiladi. Bitta sotuvchi esa boshqacha: “Ertaga yozing, qanday chiqqanini bilay”. Uning mijozlari 2 barobar ko‘p qaytadi.",
 g("Uning gapini hammaning oxirgi gapi qilaman va kelgan javoblarga albatta javob yozamiz",[2,10,11],"Ochiq qoldirilgan suhbat","Tugamagan suhbat miyada turib qoladi. Odam uni yopgani qaytadi."),
 b("U sotuvchini ogohlantiraman: kimdir boshqacha gapirsa, brend obro‘si buziladi, xizmat hammada bir xil bo‘lishi shart",[0,-7,-7],"Standart uchun yaxshisini kesish","Standart tiklandi. Uning mijozlari ham standart bo‘yicha qaytmay qo‘ydi."),
 m("“Yana keling” yoniga kichik chegirma kuponi qo‘shaman",[-2,7,0],"Kupon","Kupon qaytardi. Kuponsiz qaytadiganlarni ham kuponga o‘rgatdi."),
 m("O‘sha sotuvchiga mukofot berib, boshqalarga misol qilib aytaman",[-1,3,4],"Mukofot","U xursand. Qolganlar nima qilish kerakligini baribir so‘ramadi."));
Q("Reklama byudjetingiz raqibnikidan 10 barobar kam. U hamma joyda: televizor, peshtaxta, internet.",
 g("Bitta mahalla yoki bitta guruhni tanlab, o‘sha yerda undan ko‘proq ko‘rinaman",[2,13,8],"Kichik hovuz, katta baliq","Shaharda uni bilishadi. Shu mahallada esa sizni."),
 b("Kreditga reklama olib, bir oy u bilan teng ko‘rinaman",[-14,12,2],"Byudjet poygasi","Bir oy teng edingiz. Keyin u davom etdi, siz kredit to‘ladingiz."),
 m("Uning reklamasiga o‘xshatib qilaman, odamlar adashsa ham kelishadi",[-3,3,-6],"Taqlid","Adashishdi: sizning reklamangizni ko‘rib, unga borishdi."),
 m("Hamma kanalga ozginadan beraman: televizorda ham, peshtaxtada ham borligimiz bilinib tursin",[-5,5,0],"Yupqa surtish","Hamma joyda bir martadan ko‘rindingiz. Bir marta ko‘ringan ko‘rinmagandek."));
Q("Aksiya tugashiga bir kun qoldi, tovar esa hali ko‘p. Jamoa muddatni yana bir haftaga uzaytirishni so‘rayapti. Kecha “faqat ertagacha” deb yozgansiz.",
 g("Aytgan vaqtimda yopaman va “ulgurmaganlar uchun” boshqa taklifni alohida nom bilan ochaman",[2,7,11],"Muddatga sodiqlik","Ba'zilar kechikdi va xafa bo‘ldi. Keyingi safar esa birinchi kuni keldi."),
 b("Uzaytiraman: “Ko‘p so‘rovlarga binoan!”, tovar yotgandan ko‘ra sotilgani yaxshi",[6,6,-13],"Soxta muddat","Sotildi. Bundan keyin “faqat ertagacha” degan gapingizga hech kim shoshilmadi."),
 m("Jim uzaytiraman: so‘raganga beraman, lekin e'lon qilmayman",[3,3,-6],"Yashirin uzaytirish","Bilganlar oldi. Ulgurib olganlar ham bildi va xafa bo‘ldi."),
 m("Yopaman va qolgan tovarni omborga qaytaraman",[-3,0,6],"Shunchaki yopish","So‘zingiz so‘z. Ombor esa to‘la."));
/* ---------- OQIBATLAR ---------- */
window.CONS3={
narx:[Q0("Oqibat: narxni ko‘p o‘zgartirganingizdan keyin mijozlar skrinshot yig‘a boshladi. Bittasi “fevralda qancha edi, hozir qancha” degan jadval chiqardi.",
 g("Jadvalni o‘zim ulashib, har o‘zgarish sababini yoniga yozaman",[0,6,13],"Narx tarixini ochish","Jadval janjal bo‘lishi kerak edi. Sababi yozilgach, u ishonch hujjatiga aylandi."),
 b("Unga yozib, jadvalni o‘chirsa, sovg‘a berishimni aytaman",[-2,-3,-14],"Sukutni sotib olish","Sovg‘a taklifini ham skrinshot qildi."),
 m("Narxni eng past nuqtasiga qaytaraman",[-7,8,2],"Ortga qaytish","Tinchidi. Endi hamma jadvalning keyingi qatorini kutyapti."),
 m("Bundan keyin narxni faqat yozishmada aytaman",[0,-6,-7],"Narxni yashirish","Jadval yopildi. Mijozlar ham."))],
};
/* mos bizneslar: [soha, vaziyat boshidan parcha, bizneslar]. x- bilan boshlansa, shulardan tashqari hammasi */
const T=(k,a,L,x)=>{const n=S[k].find(y=>y.s.includes(a));if(!n)throw a;n[x?'bx':'b']=L};
T('ovqat','narxlar bir ustunda',['Nonvoyxona','To‘yxona','Qandolat va tort sexi'],1);T('ovqat','eng katta reklama: paket',['To‘yxona','Choyxona'],1);T('ovqat','Maxsus 7',['Kofexona','Restoran','Pitsa va fastfud','Osh markazi','Shashlikxona','Choyxona']);
T('chakana','internetdan 8%',['Uy-ro‘zg‘or texnikasi','Telefon do‘koni','Mebel salon','Qurilish mollari do‘koni']);
T('gozallik','fonda chelak',['Massaj saloni','Sauna va hammom'],1);T('gozallik','6 haftadan keyin',['Ayollar go‘zallik saloni','Barbershop','Manikyur studiyasi','Kosmetolog','Kipriklar studiyasi']);
T('talim','Sentabrda',['Haydovchilik maktabi','Onlayn kurs muallifi'],1);
T('tibbiyot','yillik ko‘rikka',['Psixolog','Uyga hamshira chaqirish','Fizioterapiya markazi'],1);T('tibbiyot','Qabulxonada',['Uyga hamshira chaqirish'],1);T('tibbiyot','Sog‘lig‘im haqida',['Veterinar klinika'],1);
const US=['Avtoservis','Avto tyuning','Detayling studiyasi'],SL=['Avtosalon'],DV=['Avto ijara','Taksi xizmati','O‘quv mashinasi ijarasi','Avtomoyka','Ehtiyot qismlar do‘koni'];
T('avto','tashlab ketadi',US);T('avto','muammosiz yurgan',[...US,'Avtomoyka','Shina markazi','Ehtiyot qismlar do‘koni']);T('avto','Kelib ko‘rsatsangiz',US);T('avto','kompressiya',['Avtoservis','Ehtiyot qismlar do‘koni','Avto tyuning']);T('avto','holati ideal',SL);T('avto','noldan boshlanadi',DV);
for(const a of ['ish cho‘zilishi','uchta narx taklifini','devor ichidan'])T('qurilish',a,['Ko‘chmas mulk agentligi'],1);
T('xizmat','20 daqiqaga',['Telefon ta\'miri','Kiyim tikish atelyesi','Yuridik maslahat','Buxgalteriya xizmati']);T('xizmat','23:40',['To‘y fotografi','Videograf','To‘y tashkilotchisi'],1);T('xizmat','boshqa bir usta',['To‘y fotografi','Videograf','To‘y tashkilotchisi'],1);
T('turizm','bir hafta oldin',['Turagentlik','Mehmonxona','Mehmon uyi','Dam olish oromgohi','Umra va haj xizmati','Ekskursiya xizmati']);T('turizm','Hafta oxiri joy',['Turagentlik','Umra va haj xizmati'],1);T('turizm','arg‘imchoq',['Mehmonxona','Mehmon uyi','Dam olish oromgohi']);T('turizm','Chet ellik',['Mehmonxona','Mehmon uyi','Dam olish oromgohi','Ekskursiya xizmati']);
function Q0(s,...o){return{s,rot:1,hard:1,o}}
})();
