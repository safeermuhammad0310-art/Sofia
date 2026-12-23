/* PUL TOPISH va XODIM HODISALARI: faqat matnlar. Hisob-kitob index.html da (settle, hodisa, pulHTML). */
window.DAR={
/* aksiyalar. p: mijoz boshiga hozir tushadigan pul, m: mijozning necha foizi qo'shiladi, q: ishonch, k: keyingi oy savdo koeffitsienti */
AK:{
 foiz:{n:'20% chegirma',p:.075,m:.03,q:-3,k:.55,d:'Pul eng ko‘p tushadi, lekin keyingi oy savdo deyarli yarmiga tushadi',t:'Chegirma yangi savdo yaratmaydi, ko‘pincha ertangi savdoni bugunga ko‘chiradi.'},
 toplam:{n:'To‘plam qilib sotish',p:.035,m:0,q:1,k:.95,d:'Assortimentingiz bo‘lsa to‘liq ishlaydi, bo‘lmasa yarim kuch bilan',t:'To‘plamda har birining narxi ko‘rinmaydi, shuning uchun mijoz solishtirmaydi.'},
 ikki:{n:'2 ta olsa, 3-si tekin',p:.045,m:.07,q:-1,k:.75,d:'Mijozlar do‘stini boshlab keladi, keyingi oy savdo biroz sust',t:'“Tekin” degan so‘z bir xil arzonlikdagi chegirmadan kuchliroq ta’sir qiladi.'}},
/* katta buyurtmalar: [kim, nima, qaysi xodim kerak] */
BUY:{
 ovqat:[['To‘yxona','300 kishilik to‘yga yetkazib berish','taminot'],['Shahardagi maktab','bir oy davomida 120 bolaga tushlik','xizmat'],['Qurilish kompaniyasi','90 ishchiga har kuni issiq ovqat','taminot']],
 onlayn:[['Yirik korxona','xodimlariga 200 ta bayram sovg‘asi','taminot'],['Mashhur bloger','obunachilari uchun maxsus to‘plam','smm'],['Xorijdagi do‘kon','birinchi sinov partiyasi','sotuv']],
 chakana:[['Yangi mehmonxona','60 ta xonani jihozlash','taminot'],['Maktab','yangi o‘quv yiliga ulgurji xarid','sotuv'],['Korxona','8-martga 150 ta sovg‘a','brend']],
 gozallik:[['To‘y agentligi','bir oyda 25 ta kelin','xizmat'],['Telekanal','boshlovchilarga doimiy xizmat','brend'],['Bank','xodimalariga 80 ta sovg‘a kartasi','sotuv']],
 talim:[['Yirik zavod','70 xodimini o‘qitish','rahbar'],['Xususiy maktab','yarim yillik qo‘shimcha dars','xizmat'],['Bank','menejerlariga tezkor kurs','sotuv']],
 tibbiyot:[['Zavod','200 ishchini tibbiy ko‘rikdan o‘tkazish','xizmat'],['Sport maktabi','yosh sportchilarni kuzatib borish','rahbar'],['Sug‘urta kompaniyasi','mijozlarini sizga yo‘naltirish','sotuv']],
 avto:[['Taksi parki','40 ta mashinaga xizmat','taminot'],['Yetkazib berish xizmati','yuk mashinalarini kuzatib borish','xizmat'],['Prokat kompaniyasi','mavsum oldidan 25 ta mashina','rahbar']],
 qurilish:[['Yangi turar joy','bitta uyning 24 ta xonadoni','taminot'],['Savdo markazi','bir qavatni ikki oyda topshirish','rahbar'],['Restoran tarmog‘i','uchta zalni bir xil uslubda qilish','brend']],
 xizmat:[['Biznes markaz','30 ta ofisga doimiy xizmat','xizmat'],['Yirik korxona','bir yillik kelishuv','sotuv'],['Festival tashkilotchilari','uch kunlik katta tadbir','rahbar']],
 turizm:[['Xorijiy turfirma','45 kishilik guruh','xizmat'],['Yirik korxona','xodimlariga jamoaviy sayohat','sotuv'],['Kino guruhi','ikki haftalik to‘liq xizmat','taminot']]},
/* xodimga topshiriq: [nomi, chiqdi, chiqmadi] */
VAZ:{
 sotuv:['Korxonalarga borib sotish','uchta korxona bilan kelishib qaytdi','o‘nta korxonaga kirdi, hammasi “o‘ylab ko‘ramiz” dedi'],
 hisob:['Ortiqcha to‘lovlarni qidirish','ikki yil ortiqcha to‘langan pulni topib, qaytartirdi','hamma hujjatni titdi, hisob to‘g‘ri ekan'],
 brend:['Brendli sovg‘alar sotish','logotipli sovg‘alarni sotib tugatdi','sovg‘alar chiroyli chiqdi, lekin hech kim pulga olmadi'],
 himoya:['Eng ko‘p oladigan mijozlarni topish','20 ta eng yaxshi mijozni topib, ularga alohida taklif sotdi','tahlil qalin chiqdi, foydasi esa ingichka'],
 smm:['Jonli efirda sotuv','efirda tovar 40 daqiqada tugadi','efirni 14 kishi ko‘rdi, uchtasi o‘zingizning xodim'],
 xizmat:['Ketgan mijozlarga qo‘ng‘iroq','ketgan mijozlarning bir qismini qaytardi','ko‘pi telefonni ko‘tarmadi'],
 taminot:['Ombordagi eski tovarni sotish','yotib qolgan tovarni ulgurji sotib yubordi','eski tovarni hech kim olmadi'],
 rahbar:['Boshqa bizneslarga pullik dars','ikkita biznesga dars berib, pul olib keldi','darsga hech kim yozilmadi']},
/* javob so'rash: [bahonasi, yolg'on bo'lsa keyin nima bilinadi] */
BAH:[
 ['Buvim kasal bo‘lib qoldi, qishloqqa borib kelishim kerak','o‘sha kuni {r} do‘konida choy ichib o‘tirgan ekan'],
 ['Uyimizda quvur yorildi, usta kutishim kerak','storisda basseynda suzayotgani chiqdi'],
 ['Amakimning to‘yi bor, bormasam xafa bo‘ladi','amakisi 12 yil oldin uylangan ekan'],
 ['Tishim og‘riyapti, gapirolmayapman','kechqurun karaokeda qo‘shiq aytgan ekan'],
 ['Mashinam yo‘lda buzilib qoldi, uch kun tuzatishar ekan','uning mashinasi yo‘q ekan'],
 ['Farzandimning maktabida muhim tadbir bor','maktab ta’tilda ekan'],
 ['Hujjatlarim bilan idoraga borishim kerak, navbat uch kunlik','{r}ga ish so‘rab borgan ekan'],
 ['Ukam askardan qaytyapti, kutib olishim shart','ukasi ikki yil oldin qaytgan ekan']],
/* o'zi foyda keltirdi: [nima qildi, pul, mijoz, ishonch] */
FOY:{
 sotuv:[['tog‘asining korxonasini doimiy mijoz qildi',4,6,0],['bitta mijozga uchta narsa sotdi va uning do‘stlarini ham chaqirdi',3,7,1]],
 hisob:['bankdan ortiqcha yechilgan pulni qaytartirdi|5|0|0','ikki marta to‘langan hisobni topdi|4|0|1'].map(x=>x.split('|').map((v,i)=>i?+v:v)),
 brend:[['mahalliy gazetaga siz haqingizda tekin maqola chiqartirdi',2,5,4]],
 himoya:[['raqibning zaif joyini topib, uning ulgurji mijozini olib keldi',4,7,0]],
 smm:[['o‘z telefonida olgan videosi 300 ming marta ko‘rildi',3,11,2],['izohdagi savoldan katta buyurtma chiqardi',5,3,0]],
 xizmat:[['jahli chiqqan mijozni doimiy mijozga aylantirdi',3,5,3]],
 taminot:[['yarim narxda yaxshi xomashyo topib keldi',6,0,0]],
 rahbar:[['jamoani yakshanba kuni o‘zi yig‘ib, kechikkan ishlarni tugatdi',4,4,2]]},
KUN:['Du','Se','Cho','Pa','Ju','Sha']};
