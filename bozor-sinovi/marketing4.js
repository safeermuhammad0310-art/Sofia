/* MARKETING, 4-to'plam. 1) CHN: davomli hikoyalar. Javobda nx bo'lsa, keyingi vaziyat CHN[nx] bo'ladi (index.html, choose).
   2) yangi umumiy vaziyatlar (MKT). 4 javobdan ekranga 3 tasi chiqadi. */
(function(){const O=(z,t,f,k,w,nx)=>{const o=[t,f,z,k,w];o.dressed=1;o.rw=1;if(nx)o.nx=nx;return o},g=(...x)=>O('good',...x),m=(...x)=>O('mid',...x),b=(...x)=>O('bad',...x);
const K=window.MKT=window.MKT||[],H=window.CHN={},Q=(s,...o)=>K.push({s,rot:1,hard:1,o}),D=(k,s,...o)=>H[k]={s,rot:1,hard:1,mk:1,dv:1,o};
/* ---------- 1. SIRLI REKLAMA ---------- */
Q("Yangi mahsulot bir oydan keyin chiqadi. Marketolog shaharga faqat bitta so‘z yozilgan plakat osmoqchi: “Tez orada”. Sizning nomingiz ham yo‘q.",
 g("Osamiz, lekin har hafta bitta yangi ishora qo‘shib boramiz",[-3,8,4],"Qiziqish bo‘shlig‘i","Shahar taxmin qilishni boshladi. Uchinchi hafta uni guruhlarda muhokama qilishdi.",'sir1'),
 b("Bir oy davomida o‘zgartirmaymiz: sir qancha uzoq tursa, qiziqish shuncha kuchayadi",[-4,2,-2],"Cho‘zilgan sir","Birinchi hafta qiziq edi. To‘rtinchi hafta plakatni hech kim ko‘rmay qo‘ydi.",'sir2'),
 m("Birinchi kundanoq mahsulotni, narxini va sanasini to‘liq yozamiz: odam nimani kutishini bilsin",[-2,6,2],"Ochiq e'lon","Tushunarli bo‘ldi. Gapiradigan narsa esa qolmadi."),
 m("Plakat o‘rniga doimiy mijozlarga oldindan yashirin taklif yuboramiz",[1,5,7],"Yopiq taqdimot","Doimiylar xursand. Shahar esa hech narsa bilmaydi."));
D('sir1',"Sirli plakatingiz mashhur bo‘ldi: hamma “bu nima?” deb so‘rayapti. Raqib esa “Javobi bizda!” deb o‘z reklamasini yonma-yon osdi.",
 g("O‘sha kunning o‘zida javobni ochamiz: “Javobi bu yerda, ular esa savolni ham bilmagan”",[3,17,7],"Vaqtida ochish","Raqib sizning tomoshangizga odam yig‘ib berdi."),
 b("Rejadagi sanagacha jim turamiz, ishlab turgan rejani buzish kerak emas",[0,-4,-3],"Rejaga yopishish","Ikki hafta ichida hamma javobni raqibniki deb o‘ylay boshladi."),
 m("Raqibga e'tiroz xati yozamiz va plakatini olib tashlashni so‘raymiz",[-1,1,0],"Rasmiy yo‘l","Olib tashladi. Uch haftadan keyin."),
 m("Yana bitta, bundan ham sirli plakat osamiz: qiziqish baland paytda uni yanada kuchaytirish kerak",[-3,6,-1],"Sirga sir","Qiziq, lekin odamlar endi biroz charchadi."));
D('sir2',"Mahsulot chiqdi, lekin uzoq kutgan odamlar “shumi?” deb qoldi. Bir oylik sir kutishni osmonga chiqargan ekan.",
 g("Birinchi 50 mijozning haqiqiy fikrini, yomonini ham, hammaga ko‘rsatamiz",[2,10,10],"Kutishni yerga tushirish","“Shumi?” degan savolga sotuvchi emas, odamlar javob berdi."),
 b("“Siz buni tushunmadingiz” degan ohangda mahsulotning murakkabligini tushuntiramiz",[-1,-6,-9],"Mijozni ayblash","Endi tushunishdi: bu yerda ularni ahmoq deb o‘ylashadi."),
 m("Narxini 30% tushirib, hafsalasi pir bo‘lganlarni qaytaramiz, arzon bo‘lsa, kechirishadi",[-3,9,-3],"Hafsala uchun chegirma","Olishdi. “Shumi?” esa “shuncha turar ekan-da”ga aylandi."),
 m("Yangi sir boshlab, buni unuttiramiz",[-3,1,-5],"Yana sir","Ikkinchi safar hech kim qiziqmadi."));
/* ---------- 2. BLOGER HAMKORLIGI ---------- */
Q("Bloger 3 ta variant berdi: bitta post 3 mln, uch oylik hamkorlik 7 mln yoki savdodan 10% ulush.",
 g("Avval bitta kichik sinov, natija yaxshi bo‘lsa, ulushga o‘tamiz deb kelishamiz",[-1,10,4],"Sinovdan ulushga","Bloger ham xursand: natija yaxshi bo‘lsa, unga ham ko‘proq tushadi.",'blo1'),
 b("Uch oylikni olamiz: uzoq muddat arzonroq, auditoriya ham ko‘nikadi",[-7,8,-1],"Sinovsiz shartnoma","Birinchi oydayoq auditoriyasi sizniki emasligi bilindi. Yana ikki oy bor.",'blo2'),
 m("Bitta post olamiz: xavfi kam, natijasi bir kunda ko‘rinadi, yoqmasa, boshqasini topamiz",[-3,9,1],"Bitta post","Bir kun shovqin bo‘ldi. Ertasiga boshqa brendni maqtadi."),
 m("Pul bermaymiz, mahsulot tekinga yuboramiz, yoqsa, o‘zi aytadi",[0,3,1],"Barter","Quti keldi, rahmat aytdi va hikoyasi 24 soatda o‘chib ketdi."));
D('blo1',"Bloger bilan ish ketdi: savdoning 20% i undan. U endi ulushni 10% dan 25% ga oshirishni so‘rayapti, bo‘lmasa, raqibga o‘tadi.",
 g("Uni savdo hajmiga bog‘laymiz: ko‘proq sotsa, ulushi ham bosqichma-bosqich o‘sadi",[4,9,4],"Natijaga bog‘langan ulush","U endi 25% ni so‘ramaydi, o‘zi ishlab topyapti."),
 b("25% beramiz, savdoning beshdan bir qismini yo‘qotib bo‘lmaydi",[-6,5,-1],"Bitta manbaga qaramlik","Keyingi oy 35% so‘radi. U ham hisobni biladi."),
 m("Rad etib, boshqa ikkita kichik bloger bilan ish boshlaymiz",[-2,4,2],"Manbani bo‘lish","Bir oy savdo tushdi, lekin endi hech kim sizga shart qo‘ya olmaydi."),
 m("Shartnomadagi “raqib bilan ishlash mumkin emas” degan bandni eslatamiz, qonun biz tomonda",[0,-2,-2],"Band bilan ushlash","Qoldi. Videolari esa majburiyatga o‘xshay boshladi."));
D('blo2',"Uch oylik shartnomaning birinchi oyi natijasiz o‘tdi. Blogerning auditoriyasi asosan 14 yoshli o‘quvchilar ekan.",
 g("Qolgan ikki oyni o‘zgartiramiz: u bolalarga emas, ota-onasiga sovg‘a tanlashni o‘rgatsin",[2,11,4],"Auditoriyaga moslash","14 yoshlining puli yo‘q, lekin onasini do‘konga u olib kelar ekan."),
 b("Postlar sonini ikki barobar oshirishni talab qilamiz: pul to‘langan, ko‘p takrorlansa, albatta ta'sir qiladi",[-1,-2,-6],"Noto‘g‘ri odamga ko‘proq","O‘quvchilar endi sizni yoddan biladi. Va bezor."),
 m("Shartnomani bekor qilib, pulning bir qismini qaytaramiz",[3,-1,0],"Zararni to‘xtatish","Uchdan biri qaytdi. Saboq esa to‘liq qoldi."),
 m("Oxirigacha kutamiz, balki ikkinchi oydan ishlab ketar",[0,1,-1],"Kutish","Ikkinchi oy ham birinchisiga o‘xshadi."));
/* ---------- 3. VIRAL VIDEO ---------- */
Q("Tunda qo‘ygan oddiy videongiz ertalab 1,2 mln ko‘rilibdi. Profilingizda esa oxirgi post uch hafta oldin, narx va manzil yo‘q.",
 g("Darrov izohga manzil va bitta aniq taklifni qadab, sahifa tepasini to‘g‘rilaymiz",[4,16,5],"To‘lqinni ushlash","Birinchi 6 soat hammasini hal qildi. Tushga yaqin telefon tinmadi.",'vir1'),
 b("Shu zahoti xuddi shunday yana besh video chiqaramiz: algoritm hozir bizni ko‘taryapti, bu imkon ikki kun turadi",[0,5,-5],"Nusxa zarbi","Beshovi birgalikda 9 ming ko‘rildi. Birinchisiga kirganlar esa manzil topolmadi.",'vir2'),
 m("Hech narsaga tegmaymiz, tabiiy o‘sayotgan narsani buzib qo‘ymaylik",[1,6,1],"Kuzatish","Ko‘rishlar o‘sdi. Mijozlar esa qayerga kelishni bilmadi."),
 m("Bu ko‘rishlarni ko‘rsatib, boshqa brendlarga reklama sotamiz",[4,-2,-5],"Tez pul","Ikki brend to‘ladi. Obunachilar esa reklama uchun kelmagan edi."));
D('vir1',"Viral videodan 9 000 yangi obunachi keldi. Ular hazil uchun kelgan, siz esa mahsulot sotasiz. Oddiy postlaringizni ular o‘tkazib yuboryapti.",
 g("Mahsulotni o‘sha hazil ohangida ko‘rsatadigan turkum qilamiz",[3,12,7],"Kutilgan ohang","Ular hazil kutdi va oldi. Faqat endi hazilning ichida mahsulot bor."),
 b("Ularni “haqiqiy mijoz emas” deb, sahifani jiddiy sotuv postlariga qaytaramiz",[-1,-6,-3],"Kelganni qaytarish","9 000 dan 6 200 tasi ketdi. Qolganlari unutgani uchun qoldi."),
 m("Endi faqat hazil videolar chiqaramiz: obunachi ko‘paysa, sotuv ham ortidan keladi",[-2,7,2],"Faqat ko‘ngilochar","Hamma kulyapti. Kassa jiddiy."),
 m("Hammasiga 20% promokod yuborib, darrov sotib olishga undaymiz",[1,7,-3],"Tez sotuv","Bir qismi oldi. Ko‘pi “hazil qani?” deb so‘radi."));
D('vir2',"Videolar to‘plamidan keyin sahifangiz ko‘rilishi avvalgidan ham pastga tushdi. Jamoa “algoritm bizni jazoladi” deyapti.",
 g("Birinchi video nega ishlaganini izohlardan topib, shu fikrda bitta yangi hikoya qilamiz",[1,10,5],"Sababni topish","Odamlar uni tasodifiy kulgi uchun emas, oxiridagi bitta gap uchun ulashgan ekan."),
 b("Yangi sahifa ochib, noldan boshlaymiz, eski sahifaga la'nat tushgan",[-3,-9,-4],"Noldan boshlash","La'nat yo‘q ekan, obunachi ham endi yo‘q."),
 m("Bir hafta dam berib, keyin odatdagidek davom etamiz",[0,1,0],"Dam berish","Ko‘rish eski holiga qaytdi. To‘lqin esa qaytmadi."),
 m("Har videoga reklama byudjeti qo‘yib, ko‘rishni ko‘taramiz, algoritm harakatni ko‘rib, o‘zi davom ettiradi",[-5,7,0],"Pul bilan ko‘tarish","Raqam ko‘tarildi. Pul to‘xtaganda, u ham to‘xtadi."));
/* ---------- 4. NOMNI O'ZGARTIRISH ---------- */
Q("Nomingiz “Sifat Plyus”. Shaharda yana uchta “Plyus” bor. Dizayner nomni butunlay o‘zgartirishni taklif qildi, jamoa qarshi.",
 g("Eski nomdan bitta tanish belgini olib qolib, yangi nomni mijozlar bilan sinaymiz",[-3,6,10],"Bosqichli rebrending","Tanish rang qoldi, zerikarli so‘z ketdi. Hech kim adashmadi.",'nom1'),
 b("Bir kechada hammasini almashtiramiz: nom, rang, belgi, peshlavha va sahifa, shunda chalkashlik bo‘lmaydi",[-9,-6,-6],"Keskin rebrending","Ertalab doimiy mijozlar “yopilibdi” deb raqibga o‘tib ketdi.",'nom2'),
 m("Nomga tegmay, tagiga uni ajratib turadigan bitta gap qo‘shamiz",[-1,6,6],"Tushuntiruvchi shior","Arzon va foydali. Telefonda esa baribir “qaysi Plyus?” deb so‘rashadi."),
 m("To‘rttala “Plyus” orasida eng katta peshlavhani osamiz",[-5,5,1],"Kattaroq yozuv","Endi hamma eng katta “Plyus”ni biladi. Qaysi biri ekanini emas."));
D('nom1',"Yangi nom yoqdi. Lekin yarmi hali eskisini aytadi, xaritada ham eski nom. Raqib esa bo‘shab qolgan eski nomingizni olmoqchi.",
 g("Eski nomni ham o‘zimizda saqlab, bir yil “oldingi Sifat Plyus” deb yozib yuramiz",[-2,8,10],"Eski nomni himoya qilish","Raqib kech qoldi. Eski mijoz ham, yangisi ham sizni topdi."),
 b("Eski nomdan butunlay voz kechamiz: o‘tmishga yopishib olgan brend yangi odamga eskirgan ko‘rinadi",[0,-10,-6],"Himoyasiz qoldirish","Raqib o‘sha nom bilan ochildi. Eski mijozlaringiz unga kirib, sizni so‘rayapti."),
 m("Eski nomni raqibga sotamiz, baribir ishlatmaymiz",[7,-9,-7],"Nomni sotish","Yaxshi pul berdi. U bilan birga yetti yillik obro‘ni ham oldi."),
 m("Har bir mijozga yangi nomni og‘zaki eslatib, tuzatib turamiz",[0,2,-1],"Tuzatish","“Endi bunday demang” degan gapni hech kim yoqtirmaydi."));
D('nom2',"Keskin o‘zgarishdan keyin bir oyda doimiylarning uchdan biri yo‘qoldi. Yangi nomni hali hech kim bilmaydi.",
 g("“Biz ko‘chmadik, faqat kiyindik” degan reklama bilan eski suratimizni yangisi yoniga qo‘yamiz",[1,12,9],"Uzilishni ulash","Odamlar kulib: “E, bu o‘shalar ekan-ku!”"),
 b("Yangi nomga ikki barobar ko‘p reklama beramiz: ko‘p eshitgan odam eskisini tezda unutadi va yangisiga o‘rganadi",[-9,5,-2],"Pul bilan o‘rgatish","Yangi nomni bilishdi. Eski mijozlar esa hali ham sizni yopilgan deb o‘ylaydi."),
 m("Eski nomga qaytamiz, xato qilganimizni tan olamiz",[-5,7,5],"Ortga qaytish","Qaytishdi. Peshlavha esa ikki marta to‘landi."),
 m("Yo‘qolgan mijozlarga birma-bir qo‘ng‘iroq qilamiz",[0,6,6],"Qo‘ng‘iroq","Yarmi haqiqatan yopildi deb o‘ylagan ekan."));
/* ---------- 5. TARJIMAI HOL: XATO POST ---------- */
Q("Xodim yarim tunda o‘z sahifasi deb, brend sahifasida shaxsiy hazil yozib qo‘yibdi. Ertalabgacha 40 ming kishi ko‘rgan, ko‘pi kulgan.",
 g("O‘chirmaymiz, tagiga “Uni uyg‘otdik. Kofe berdik. Hammasi joyida” deb yozamiz",[1,14,10],"Insoniy javob","Xato emas, tirik odam ko‘rindi. Bugun hamma o‘sha xodimni so‘rayapti.",'xat1'),
 b("O‘chirib, “sahifamiz buzib kirildi” deb rasmiy bayonot beramiz, shunda hech kim aybdor bo‘lmaydi",[0,-5,-14],"Yolg‘on bayonot","Skrinshotda xodimning ismi ham bor edi.",'xat2'),
 m("Jimgina o‘chiramiz, hech kim sezmagandek davom etamiz",[0,-1,-4],"Jim o‘chirish","40 ming kishi sezgan ekan."),
 m("O‘chirib, ortidan rasmiy uzr matnini chiqaramiz",[0,1,1],"Rasmiy uzr","To‘g‘ri, lekin hazildan ko‘ra uzr og‘irroq eshitildi."));
D('xat1',"Hazilkash xodimingiz endi mashhur. Obunachilar har kuni undan yangi hazil kutyapti, u esa sotuv bo‘limida ishlaydi va vaqti yo‘q.",
 g("Haftada bitta “tungi post” kunini belgilaymiz, qolgan kunlar odatdagidek",[2,11,8],"Marosim yaratish","Payshanba kechasi endi hamma sahifani ochib o‘tiradi."),
 b("Uni kuniga uchta hazil yozishga majbur qilamiz, to‘lqin sovumasin",[-1,3,-7],"Hazil rejasi","Reja bilan yozilgan hazilni kulgi rejasiz tark etdi."),
 m("Tajribali kopirayter yollab, uning nomidan yozdiramiz: hazil ham sifatli, xodim ham ishidan qolmaydi",[-4,2,-6],"Soxta ovoz","Uchinchi postdayoq “bu u emas” deb yozishdi."),
 m("Hazilni to‘xtatamiz, brend jiddiy bo‘lishi kerak",[0,-6,-2],"Jiddiylikka qaytish","Jiddiy bo‘ldik. Va yana jim."));
D('xat2',"“Buzib kirildi” degan bayonotingiz fosh bo‘ldi. Endi hazil emas, yolg‘on muhokama qilinyapti.",
 g("Bitta qisqa gap yozamiz: “Yolg‘on gapirdik. Hazil bizniki edi, uyat ham bizniki”",[0,6,15],"To‘liq tan olish","Ikkinchi marta gapirgan rost birinchisidan qimmatroq tushdi, lekin yopdi."),
 b("Bayonotimizda turamiz, ikki haftada odamlar unutadi",[0,-9,-13],"Yolg‘onda turish","Unutishmadi. Endi har postingiz tagida “buzib kirildimi?” deb yozishadi."),
 m("Izohlarni yopib, bir oy tinch turamiz",[0,-7,-4],"Izohni yopish","Izoh yopildi, boshqa sahifalarda ochildi."),
 m("Aybni xodimga yuklab, uni ishdan bo‘shatganimizni e'lon qilamiz, odamlar chora ko‘rilganini ko‘rsin",[0,-6,-12],"Aybdor topish","Endi hamma xodim tomonda."));
/* ---------- 6. OLDINDAN BUYURTMA ---------- */
Q("Yangi mahsulotga ishonasiz, lekin uni ishlab chiqarish 18 mln. Marketolog “avval sotamiz, keyin qilamiz” deyapti.",
 g("Sanasi aniq oldindan buyurtma ochamiz: 60 ta yig‘ilmasa, pulni qaytaramiz",[7,10,6],"Talabni pul bilan sinash","“Zo‘r ekan” degan 300 kishidan 74 tasi pul to‘ladi. Mana shu haqiqiy talab.",'old1'),
 b("Mahsulot tayyordek reklama qilib, buyurtma kelgach, muddatini aytamiz",[6,8,-14],"Yo‘q narsani sotish","Buyurtma ko‘p tushdi. “Qachon?” degan savol ham."),
 m("18 mln ni tikamiz: ishonchimiz komil, sinov vaqt oladi va raqib g‘oyani bilib qoladi",[-13,12,4],"Ishonch bilan tikish","Bu safar yoqdi. Lekin siz tanga tashlagan edingiz."),
 m("So‘rovnoma o‘tkazamiz: “Shuni olarmidingiz?”",[0,3,2],"So‘zdagi talab","82% “ha” dedi. “Ha” deyish tekin."));
D('old1',"74 kishi oldindan to‘ladi. Ishlab chiqaruvchi esa muddatni ikki haftaga surdi. Mijozlar hali bilmaydi.",
 g("Bugunoq hammasiga yozamiz: sabab, yangi sana va xohlaganga pul qaytarish tugmasi",[-1,5,15],"Yomon xabarni birinchi aytish","Uch kishi pulini oldi. 71 tasi “rahmat, oldindan aytdingiz” deb yozdi."),
 b("Va'da qilingan kungacha jim turamiz, balki ulgurib qolar",[0,-8,-15],"Yomon xabarni kechiktirish","Ulgurmadi. O‘sha kuni 74 ta savol birdaniga keldi."),
 m("Kechikish uchun hammasiga chiroyli sovg‘a qo‘shamiz, sababini esa aytmaymiz, bezovta bo‘lishmasin",[-4,2,3],"Sababsiz sovg‘a","Sovg‘a yoqdi. Lekin “nima bo‘lyapti o‘zi?” degan shubha qoldi."),
 m("Arzonroq ishlab chiqaruvchiga o‘tib, muddatga ulguramiz",[2,1,-9],"Muddat uchun sifat","Ulgurdik. Tikuvi esa ikkinchi kuni ochildi."));
/* ---------- YANGI UMUMIY ---------- */
Q("Raqobatchi do‘konlar oldida navbat bor, sizda esa darrov xizmat qilishadi. O‘tkinchilar navbat turgan joyni tanlayapti.",
 g("Kutishni ko‘chaga ko‘chiramiz: ichkarida bo‘sh joy bo‘lsa ham, birinchi 5 daqiqani eshik oldida choy bilan o‘tkazamiz",[1,12,6],"Ko‘rinadigan talab","Bo‘sh joy shubha uyg‘otar ekan, eshik oldidagi kulgi esa qiziqish."),
 b("Xodimlarga navbatda turib berishni buyuramiz, odam odamni tortadi",[0,6,-11],"Soxta navbat","Uchinchi kuni kimdir “navbatdagi yigit ichkarida ishlaydi-ku” deb yozdi."),
 m("“Bizda navbat yo‘q!” deb katta yozamiz, vaqtni qadrlaydiganlar keladi",[-1,6,2],"Tezlikni sotish","Shoshganlar keldi. Qolganlari esa “nega yo‘q ekan?” deb o‘tib ketdi."),
 m("Narxni biroz tushiramiz va buni eshikka yozamiz: navbatda zerikkan odam kutmasdan, arzonini olgani biz tomonga o‘tadi",[-4,8,-2],"Narx bilan tortish","Bir qismi o‘tdi. Navbat esa o‘z joyida qoldi."));
Q("Mijoz 400 ming so‘mlik narsani olib, 5 daqiqadan keyin 12 mingsiz qadoq uchun janjal qildi. Qadoq sizga 2 mingga tushadi.",
 g("Qadoqni narx ichiga kiritamiz va “sovg‘a” deb beramiz",[2,6,11],"Mayda to‘lov og‘rig‘i","12 mingni odam puldan emas, xo‘rlikdan hisoblar ekan."),
 b("Qadoq narxini eshikka yozib qo‘yamiz: oldindan bilgan odam kassada janjal qilmaydi",[1,-3,-6],"Mayda haqni e'lon qilish","Endi janjal eshikdan boshlanadi."),
 m("Faqat janjal qilganga tekin beramiz",[0,1,-5],"Baqirganga yon berish","Tez orada hamma baqirishni o‘rgandi."),
 m("Qadoqni butunlay olib tashlab, o‘z sumkasi bilan kelishni so‘raymiz",[1,-4,1],"Qadoqsiz","Tabiat xursand. 400 minglik narsani qo‘ltig‘ida olib ketgan mijoz esa yo‘q."));
Q("Saytingizda 3 ta sharh turibdi: “zo‘r”, “zo‘r” va “zo‘r”. Kirganlarning ko‘pi sharhlarni o‘qiydi va baribir ketadi.",
 g("Sharh yozganlardan “olishdan oldin nimadan xavotirda edingiz?” deb so‘rab, javobini qo‘yamiz",[2,11,11],"Shubhani sharh bilan yechish","“Kechikadi deb qo‘rqqandim, bir kun oldin keldi” degan gap 50 ta “zo‘r”dan kuchli."),
 b("Sharhlar sonini tezda 100 taga yetkazamiz: uchta sharh shubhali, yuztasi esa hammani ishontiradi, o‘qimasa ham",[-2,3,-10],"Sonni quvish","100 ta “zo‘r” 3 tasidan ham shubhaliroq chiqdi."),
 m("Sharhlarni olib tashlab, o‘rniga kafolat yozamiz",[0,4,4],"Sharhsiz kafolat","Kafolat yaxshi. Lekin uni ham siz yozgansiz."),
 m("“Zo‘r” yoniga mijozlarning suratini qo‘yamiz",[0,5,5],"Yuzli sharh","Yuz bor, gap esa hali ham “zo‘r”."));
Q("Reklamada bitta mahsulotni 5 xil odamga 5 xil sabab bilan sotish mumkin. Hozir hammaga bir xil sabab: “sifatli va qulay”.",
 g("Har sababga alohida qisqa reklama qilib, qaysi biriga ko‘p pul to‘lashganini ko‘ramiz",[2,13,4],"Sabablar sinovi","“Qaynonamga uyalmay ko‘rsataman” degan sabab hammasini yutdi. Uni hech kim taxmin qilmagan edi."),
 b("Beshala sababni bitta reklamaga jamlaymiz: byudjet bo‘linmaydi va har kim o‘zinikini topib oladi",[-2,2,-1],"Sabablar uyumi","Har kim boshqanikini ko‘rib, o‘tib ketdi."),
 m("Jamoada eng kuchli sababni tanlab, faqat shunga pul tikamiz",[-2,8,2],"Ichki tanlov","Sakkiz xodimning didi bo‘yicha zo‘r reklama. Mijoz esa boshqacha o‘yladi."),
 m("“Sifatli va qulay”ni qoldirib, suratini chiroyliroq qilamiz",[-2,4,1],"Suratni yangilash","Surat zo‘r. Sabab esa hali ham hammaniki."));
Q("Mijozlar “keyingi oy olaman” deydi. Ro‘yxatda shunday 180 kishi bor. Keyingi oy esa har oy keladi.",
 g("Bugun ozgina to‘lab, bugungi narxni ushlab qo‘yishni taklif qilamiz",[7,8,3],"Kichik birinchi qadam","180 kishidan 52 tasi 50 mingdan to‘ladi. To‘lagan odam endi qaytib keladi."),
 b("“Keyingi oy narx oshadi!” deb yozamiz, aslida oshirmasak ham, qimirlab qolishadi",[5,6,-12],"Yolg‘on shoshirish","Keyingi oy narx o‘sha edi. Va ular buni tekshirdi."),
 m("Har oy boshida “olasizmi?” deb eslatib turamiz",[1,3,-4],"Oylik eslatma","“Keyingi oy”, deb javob berishdi."),
 m("Ularni ro‘yxatdan o‘chirib, tayyor mijozlarga e'tibor beramiz",[1,-5,0],"Voz kechish","Ro‘yxat toza. Raqib esa ulardan 40 tasini oldi."));
Q("“Mijoz har doim haq” degan yozuv ostida mijoz kassiringizga baqiryapti. Yonida yana 9 kishi kuzatib turibdi.",
 g("Kassirni himoya qilib, muammoni o‘zimiz olib chiqib, tinch joyda hal qilamiz",[0,5,13],"Guvohlar oldida qadriyat","9 kishi eslab qoldi: bu yerda odamlarni xo‘rlatib qo‘yishmaydi."),
 b("Kassirga uzr so‘ratib, mijozga sovg‘a beramiz: 9 kishi oldida janjal cho‘zilsa, hammasi ketib qoladi",[-1,1,-10],"Baqirganni mukofotlash","Mijoz ketdi. Ertasiga kassir ham."),
 m("Yozuvni olib tashlab, “Hurmat ikki tomondan” deb yozamiz",[0,3,6],"Qoidani almashtirish","Yaxshi yozuv. Janjal esa hozir ketyapti."),
 m("Aralashmaymiz, o‘zi tinchiydi",[0,-5,-6],"Kuzatib turish","Tinchidi. 9 kishidan 4 tasi esa chiqib ketdi."));
Q("Mahsulotingiz bolalar uchun, pulini esa ota-ona to‘laydi. Reklamangiz faqat ota-onaga gapiradi: “foydali, xavfsiz”.",
 g("Bola so‘raydigan, ota-ona rozi bo‘ladigan ikki xil gap qilamiz: qutida o‘yin, orqasida tarkibi",[2,13,7],"Xohlovchi va to‘lovchi","Bola tanladi, ona orqasini o‘qib, bosh qimirlatdi."),
 b("Faqat bolalarga qaratamiz: bola yig‘lasa, ota-ona baribir oladi",[3,7,-13],"Bola orqali bosim","Oldi. Va boshqa bu qatordan o‘tmaydigan bo‘ldi."),
 m("Ota-onaga ko‘proq dalil beramiz: sertifikat, laboratoriya xulosasi va shifokor maslahati, pulni baribir u to‘laydi",[-2,5,7],"Ko‘proq dalil","Ona ishondi. Bola esa boshqa rangli qutini ko‘rsatdi."),
 m("Reklamani buvi va buvilarga qaratamiz, ular nevaraga pul ayamaydi",[-2,8,3],"Uchinchi odam","Zo‘r topilma. Faqat buvilar sizning kanalingizda emas ekan."));
Q("Kanalda bitta maslahatni ikki xil sarlavha bilan chiqardingiz: “Foydali maslahat” va “pulni kuydiradigan 3 xato”. Ikkinchisini to‘rt barobar ko‘p ochishdi, lekin izohda “qo‘rqityapsiz” deyishdi.",
 g("Xatoni aytgan zahoti yechimini ham beramiz va ohangni yumshatamiz",[2,12,9],"Yo‘qotishdan qochish, yechim bilan","Qo‘rquv ochirdi, yechim esa ishontirdi."),
 b("Yanada qo‘rqinchlirog‘ini yozamiz: “Buni bilmasangiz, hammasidan ayrilasiz!”, raqam ko‘rsatdi-ku: qo‘rqqan odam bosadi",[0,7,-14],"Qo‘rquvni oshirish","Bosish ko‘paydi. Ochib, oddiy maslahatni ko‘rganlar esa boshqa ishonmadi."),
 m("Birinchi, xotirjam sarlavhaga qaytamiz, izohlar tinchiydi",[0,-2,3],"Xavfsiz sarlavha","Izohlar tinchidi. Hamma tinchidi."),
 m("Ikkalasini navbat bilan ishlatamiz",[0,5,2],"Navbat","O‘rtacha natija. O‘rtacha hayajon."));
Q("Yangi mijozlarning 40% i bitta eski maqoladan keladi: uch yil oldin yozilgan, narxlari eskirgan, suratlari yo‘q.",
 g("O‘sha maqolani yangilab, ichiga bitta aniq taklif va yana uchta yaqin mavzuga havola qo‘shamiz",[4,13,6],"Ishlayotganini kuchaytirish","Yangi reklama kerak bo‘lmadi. Eskisi uch yildan beri ishlab, hech kimdan maosh so‘ramagan ekan."),
 b("Uni o‘chirib, o‘rniga yangi, zamonaviy va suratli maqola yozamiz: eskirgan narx va suratsiz matn brendga uyat",[-2,-11,0],"Tirik manbani uzish","Yangi maqola chiroyli. Uni hali hech kim topgani yo‘q."),
 m("Tegmaymiz, ishlayotgan narsani buzmaymiz",[1,2,-3],"Tegmaslik","Kelishyapti. Va eski narxni so‘rashyapti."),
 m("Har kuni shunday bitta maqola yozib boramiz",[-4,5,2],"Ko‘p yozish","30 ta maqola. Birortasi ham o‘shaning o‘rnini bosmadi."));
Q("Do‘koningiz eshigi og‘ir va ustida “Torting” yozuvi bor. Kuniga 60 kishi itaradi, ochilmaydi, uyaladi va kiradi. Ba'zilari kirmaydi.",
 g("Yozuvni emas, eshikni o‘zgartiramiz: itarsa ham ochiladigan bo‘lsin",[-2,7,9],"To‘siqni olib tashlash","60 kishi adashsa, odam emas, eshik xato."),
 b("Yozuvni kattaroq va qizil qilamiz, o‘qigan odam adashmaydi",[0,-1,-2],"Kattaroq yozuv","Endi ular katta qizil yozuvli eshikni itaradi."),
 m("Eshik oldiga ochib beradigan xodim qo‘yamiz",[-4,5,7],"Eshikbon","Yoqdi. Oyiga bir maosh evaziga."),
 m("Buni kulgili videoga olib, sahifaga qo‘yamiz: hamma o‘zini taniydi va ulashadi",[1,9,1],"Hazilga aylantirish","Ko‘p kulishdi. O‘zini tanigan uch kishi esa boshqa kelmadi."));
Q("Eng ko‘p sotilgan kuningizda hisobladingiz: 100 mijozdan 70 tasi bir xil bitta savol bergan. Javobi devorda yozilgan, lekin hech kim o‘qimaydi.",
 g("Javobni savol tug‘iladigan joyga, ko‘z darajasida, besh so‘z bilan qo‘yamiz",[3,7,8],"O‘z vaqtidagi ma'lumot","Devordagi matn uzun edi va bir metr narida edi. Shu bir metr hammasini hal qilgan."),
 b("Devordagi yozuvni to‘liqroq va kattaroq qilib, yana ikkita devorga osamiz, ko‘zga tashlanmay iloji qolmasin",[-1,-1,-2],"Ko‘proq yozuv","Endi uchta devorni hech kim o‘qimaydi."),
 m("Xodimlarga savol berilmasidan oldin javobini aytishni o‘rgatamiz",[1,4,4],"Oldindan aytish","Yaxshi. Kuniga 70 marta bir gap esa xodimni robotga aylantirdi."),
 m("Shu savolga ovozli e'lon qo‘yamiz, har 5 daqiqada yangraydi",[-1,1,-5],"E'lon","Endi hamma biladi. Kassir esa tushida ham eshitadi."));
Q("Raqib sizning shioringizdan bitta so‘zni o‘zgartirib, o‘ziniki qilib oldi. Mijozlar adashyapti.",
 g("Shiorni himoya qilmaymiz, uni faqat bizda ishlaydigan aniq raqam bilan davom ettiramiz",[1,10,8],"Nusxalab bo‘lmaydigan da'vo","So‘zni ko‘chirsa bo‘ladi. “9 daqiqada, bo‘lmasa tekin”ni esa ko‘chirgan bajarishi kerak."),
 b("Shiorimizni butunlay o‘zgartiramiz: unikiga umuman o‘xshamasa, hech kim ikkalamizni adashtirmaydi",[-3,-6,-5],"O‘z joyini bo‘shatish","Odamlar endi shior unikimi deb o‘ylaydi. Siz esa yangisini noldan o‘rgatyapsiz."),
 m("Sahifada ikkala shiorni yonma-yon qo‘yib, kim birinchi ekanini ko‘rsatamiz",[0,6,3],"Sanani ko‘rsatish","Haqligingiz ko‘rindi. Ko‘pchilikka esa baribir edi."),
 m("Yurist orqali talabnoma yuboramiz",[-4,1,2],"Talabnoma","To‘rt oydan keyin o‘chirdi. Undan oldin hamma yodlab bo‘lgan edi."));
Q("Bazangizda 900 ta tug‘ilgan kun bor. Hozir hammaga bir xil “Tabriklaymiz! 10% chegirma” ketadi, 100 kishidan 2 tasi ishlatadi.",
 g("Chegirma o‘rniga bugun olib ketsa bo‘ladigan kichik, aniq narsa sovg‘a qilamiz",[0,10,12],"Foiz emas, sovg‘a","10% ishni so‘raydi, sovg‘a esa kutib turadi. 100 kishidan 31 tasi keldi, bo‘sh ketmadi."),
 b("Chegirmani 30% qilib, uch kun ketma-ket eslatamiz",[-4,5,-5],"Kuchliroq chegirma","Tug‘ilgan kuni to‘rtta xabar oldi. Uchtasi sizdan."),
 m("Tabrikni ism bilan va chiroyli surat bilan yuboramiz",[-1,3,5],"Chiroyli tabrik","Yoqimli. O‘sha kuni yana 14 ta chiroyli surat keldi."),
 m("Tabrikni to‘xtatamiz, 2% uchun ovora bo‘lish kerak emas",[0,-2,-1],"To‘xtatish","Hech kim sezmadi. Bu ham javob."));
Q("Sizda “eng yaxshi narx kafolati” bor: arzonini topsa, farqini qaytarasiz. Yiliga 3 kishi foydalanadi, boshqalar esa bilmaydi ham.",
 g("O‘sha uch kishining hikoyasini reklamaga chiqaramiz: pulini qanday qaytarganimiz bilan",[1,11,12],"Kafolatni isbotlash","Kafolat yozuv edi, hikoyaga aylandi. Endi unga ishonishadi."),
 b("Kafolat shartlarini qattiqlashtiramiz: hozir 3 kishi, bilib qolishsa, 300 kishi keladi va zarar qilamiz",[1,-5,-9],"Mayda shartlar","14 ta shart paydo bo‘ldi. Kafolat esa yo‘qoldi."),
 m("Kafolat yozuvini ikki barobar kattaroq qilamiz",[0,5,3],"Katta yozuv","Ko‘rishdi. “Hammasi shunday deydi”, deyishdi."),
 m("Kafolatni 200% qilamiz: farqini ikki barobar qaytaramiz",[-2,9,5],"Kuchaytirish","E'tibor tortdi. Ikki talaba esa buni kasbga aylantirdi."));
Q("Ofisga mijoz kelsa, birinchi ko‘rgani: bo‘sh stol va “hozir kelaman” yozuvi. U o‘rtacha 6 daqiqa kutadi, 10 tadan 3 tasi ketadi.",
 g("Stolga savol va bitta kichik ish qo‘yamiz: “Kutguncha shuni tanlab turing”",[3,9,6],"Kutishni qadamga aylantirish","Xodim kelganda mijoz tanlab bo‘lgan edi. Kutish esa sotuvning bir qismi bo‘ldi."),
 b("“Hozir” so‘zini “5 daqiqada” ga almashtiramiz, aniq vaqt tinchlantiradi",[0,-2,-6],"Bajarilmaydigan aniqlik","Yettinchi daqiqada u endi aniq xafa edi."),
 m("Stolga konfet va jurnal qo‘yamiz",[-1,3,4],"Mehmondorchilik","Konfet tugadi, jurnal 2019-yilniki."),
 m("Qo‘ng‘iroq tugmasi o‘rnatamiz, bossa, xodim yugurib keladi",[-1,6,4],"Qo‘ng‘iroq","Ishladi. Bolali mijozlar kelgunicha."));
Q("Reklamangizdagi odam: 25 yoshli model. Asosiy mijozingiz esa 47 yoshli ayol. U reklamani ko‘rib, “bu menga emas” deb o‘ylaydi.",
 g("O‘z mijozimizni suratga olamiz: retushsiz, o‘z uyida, o‘z gapi bilan",[1,13,12],"O‘zini tanish","U reklamada o‘zini ko‘rdi. Dugonasiga ham yubordi."),
 b("Yoshroq mijozlarga o‘tamiz: reklama ularga yoqyapti, kelajak baribir yoshlarniki",[-5,-7,-5],"Pul to‘laydiganni tark etish","Yoshlar layk bosdi. 47 yoshli ayol raqibdan oldi."),
 m("40 yoshlardagi professional model topamiz",[-4,6,3],"Mos yosh","Yaqinroq. Lekin uning ham peshonasida bitta ajin yo‘q edi."),
 m("Odamni olib tashlab, faqat mahsulotni ko‘rsatamiz",[-1,3,1],"Odamsiz reklama","Hech kim “bu menga emas” demadi. “Bu menga” ham demadi."));
})();
