/* SARFLASH TIZIMI: reklama kanallari, hamkorlar, oylik xarajatlar, xodim kayfiyati. Hisob-kitob index.html da (oy(), bozorda yurgizish).
   n nom, c narx (mln), o necha oy, m oyiga mijoz [kam, ko'p], q oyiga ishonch, d izoh, t kichik marketing sabog'i, +/-: mos/nomos soha kalitlari */
window.TIZIM=(()=>{
const K='#2a211b',W=2.5;
const p=(d,f='none',w=W,x='')=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`,l=(d,w=W,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,c=(x,y,r,f,w=W)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`,s=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
const R='#d8594a',Y='#f2b63c',G='#5f9d6b',B='#5b93b8',C='#fbf4e4',O='#e98b47',P='#d98ba0',S='#f0c39c',T='#b98352',N='#cfd8d6';
const heart=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M0 7C-9 1-8-6-3.6-6.4C-1.4-6.6-.4-5 0-3.6C.6-5.2 2-6.8 4.2-6.3C8.4-5.4 8 1.4 0 7Z',R,2)}</g>`;
const star=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M.4-9C1.6-6 2.4-3.6 3-3C5-2.6 7.4-2.8 9-2.2C7.4-.4 5.4 1 4.8 2.2C5 4.4 6 6.8 5.8 8.4C3.8 7.6 1.8 5.8.2 5.4C-1.8 6-3.8 7.8-5.8 8.2C-5.8 6-4.8 4-4.8 2.2C-6-.2-8-1.2-9-2.8C-7-3.2-4.8-2.8-3.2-3.2C-2-4.6-1-7.4.4-9Z',Y,2)}</g>`;
const coin=(x,y,r=7)=>c(x,y,r,Y)+l(`M${x-r*.35} ${y-r*.4}C${x+r*.1} ${y-r*.6} ${x+r*.45} ${y-r*.2} ${x+r*.3} ${y+r*.35}`,1.8,'#a8741c');
const IK={
 /* bo'limlar */
 xodim:s('M8 50C9 40 14 36 20 36C27 36 31 41 32 50Z',B)+p('M7 50C8 40 13 35.500 20 35.500C27 35.500 32 41 33 50Z',B)+c(20,25,8.500,S)+p('M11.500 24C10 15 16 12.500 21 13C27 13.500 30 18 28.600 24C25 22.500 23 20 21.500 18.500C19 21.500 15 23 11.500 24Z','#5a3a28')+p('M30 50C31 41.500 35 38 40 38C46 38 49 42 50 50Z',R)+c(40.500,29,7.500,S)+p('M33 30C31.500 21 36 18.500 41 18.500C47 19 49.500 23 48 31C46 28 45 25.500 43.500 24C40 26.500 36 27 33 30Z',Y),
 rek:p('M13 24C22 24 33 19 42 10.500C45 19 45.500 31 42.500 41C34 34.500 24 32 14 33C9 32.500 8.500 25 13 24Z',O)+p('M42 10.500C47 14 49 36 42.500 41C38 36 37.500 17 42 10.500Z',C)+p('M17 33C17 39 19 45 22 48C24.500 49 27.500 47.500 27 45C25.500 41 24.500 37 25 33.500',R)+l('M50 17L53.500 14M51.500 26L55 26M50 35L53 38'),
 ham:p('M4 22C9 18 14 17 18 18.500L28 24L24 38L16 37C12 36 8 34 5 35Z',B)+p('M52 21C47 17.500 42 17 38 18.500L27 22.500C23 26 22 29.500 24 30.500C27 31.500 30 28 33 27.500C37 31 42 35 44 38C47 37 50 35 52 35Z',S)+p('M44 38C43.500 41.500 40.500 42 38.500 40.500C38 43.500 34.500 44 33 42C31.500 44.500 28 44 27 41.500C24.500 42.500 21 41 20 37.500',S)+l('M38.500 40.500L34 36M33 42L29 38'),
 xar:p('M13 7C16 9 18 6 21 8C24 10 26 6.500 29 8C32 10 35 6.500 38 8C40 9 42 7 44 7.500L43 49C40 47 38 50.500 35 48.500C32 47 30 50.500 27 48.500C24 47 22 50.500 19 48.500C17 47.500 15 49 12 49Z',C)+l('M19 18H36M19 25H31M19 32H34',2.200)+coin(39,39,8.500),
 biz:p('M9 25L10 48C22 49 35 49 47 48L47 25',C)+p('M6 23C7 18 9 13 11 9C22 8 35 8 45 9C47 13 49 18 50 23C49 28 43 28 41 24C39 28.500 33 28.500 31 24C29 28.500 24 28.500 22 24C20 28.500 15 28.500 13 24C11 27.500 6.500 27 6 23Z',R)+l('M13 24L16 9M22 24L23.500 9M31 24L31.500 9M41 24L39 9',2)+p('M31 48L31 34C34 33 39 33 41 34L41 48',T)+p('M15 34C19 33 24 33 26 34L26 42C22 43 18 43 15 42Z',B),
 /* reklama */
 tv:l('M19 6L27 14L37 5',2.600)+p('M7 16C20 13.500 36 13.500 49 16C51 25 51 34 49 42C36 44.500 20 44.500 7 42C5 34 5 25 7 16Z',T)+p('M12 20C20 18.500 29 18.500 37 20C38 26 38 32 37 38C29 39.500 20 39.500 12 38C11 32 11 26 12 20Z','#cfe3e6')+p('M21 23.500L30 29L21 34.500Z',R)+c(43,24,2.500,Y,2)+c(43,33,2.500,C,2)+l('M16 44L13 50M40 44L43 50'),
 radio:l('M14 19L40 6',2.600)+p('M6 21C19 18.500 37 18.500 50 21C51.500 29 51.500 38 50 45C37 47.500 19 47.500 6 45C4.500 38 4.500 29 6 21Z',R)+c(18,33,8.500,C)+c(18,33,3.500,K,1)+p('M31 27C36 26 41 26 46 27L46 32C41 33 36 33 31 32Z',Y,2)+c(34,39,2.500,C,2)+c(42,39,2.500,C,2),
 bilbord:l('M18 35L17 51M38 35L39 51',3.200)+p('M4 9C19 7 37 7 52 9C53 18 53 27 52 35C37 37 19 37 4 35C3 27 3 18 4 9Z',B)+p('M8 13C19 11.500 26 11.500 31 12.500L30 32C22 33 14 33 8 31.500Z',C,2)+c(19,20,5,Y,2)+l('M12 27H26',2)+l('M36 17H47M36 23H46M36 29H42',2.400,'#fff'),
 bloger:p('M17 6C24 4.500 32 4.500 39 6C41 20 41 36 39 50C32 51.500 24 51.500 17 50C15 36 15 20 17 6Z','#3d4a58')+p('M19.500 11C25 10 31 10 36.500 11C37.500 21 37.500 33 36.500 43C31 44 25 44 19.500 43C18.500 33 18.500 21 19.500 11Z','#f7d9c4',2)+p('M21 43C22 36 25 33.500 28 33.500C32 33.500 35 36 35.500 43Z',P,2)+c(28,26,6,S,2)+p('M21.500 28C20 20 24 17.500 28 17.500C33 17.500 36 21 34.500 28C32.500 26 31 24 30 22.500C27 25 24 26 21.500 28Z','#5a3a28',2)+heart(45,16,1.200)+heart(10,24,.9),
 mikro:c(28,15,7.500,S)+p('M20 15C19 6 26 5.500 29 6C35 6.500 37.500 11 36 16C32 14.500 30.500 13 29.500 11.500C27 14 23 14.500 20 15Z','#46301f')+p('M16 36C17 28 22 25 28 25C35 25 39 29 40 36Z',G)+c(12,31,6,S)+p('M3 49C4 41 7.500 38.500 12 38.500C17 38.500 21 41 21.500 49Z',B)+c(44,31,6,S)+p('M35 49C35.500 41 39 38.500 44 38.500C49 38.500 52.500 41 53 49Z',O)+l('M6.500 29C8 24.500 15 24 17.500 28.500M38.500 29C40 24 48 24 49.500 29',3)+heart(28,44,1.050),
 smm:p('M9 10C22 7.500 35 7.500 47 10C49 22 49 35 47 47C35 49 22 49 9 47C7 35 7 22 9 10Z',P)+c(28,28,10,C)+c(28,28,4.600,B,2)+c(41,16,2.600,Y,2),
 target:c(26,30,21,C)+c(26,30,14.500,R)+c(26,30,8,C)+c(26,30,2.600,R,1.500)+l('M26 30L47 9',3)+p('M42 14L43 6L49 3L49.500 8L54 9L50 14.500Z',Y,2.200),
 pr:p('M6 11C18 8.500 32 8.500 43 11L44 46C31 48.500 18 48.500 7 46Z',C)+p('M43 18C46 17.500 49 17.500 51 18.500L51 42C51 46 47.500 48 44 46Z',N)+p('M11 17C16 16 21 16 25 17L25 28C20 29 15 29 11 28Z',B,2)+l('M30 18H38M30 23H38M30 28H38M11 34H38M11 40H33',2.200),
 tg:c(28,28,22,B)+p('M12 28C22 23 33 18.500 43 15.500C42 24 40 33 37 40C33 38 29 35 26 32.500C24 34.500 22.500 36.500 21 38L20.500 31.500Z','#fff',2.200)+l('M20.500 31.500L36 21.500L26 32.500',2),
 tadbir:p('M28 6C18 12 9 20 4 27C19 29.500 37 29.500 52 27C47 20 38 12 28 6Z',Y)+p('M28 6C24 13 20 21 18.500 28.200C25 29 31 29 37.500 28.200C36 21 32 13 28 6Z',R)+l('M8 28L9 50M48 28L47 50',3)+l('M28 6L28 2.500')+p('M16 38C24 36.500 32 36.500 40 38L39 49C32 50 24 50 17 49Z',G)+c(23,34,3,O,2)+c(30,33.500,3.400,R,2),
 sms:p('M6 11C19 8 37 8 50 11C52 19 52 29 50 36C42 38 33 38.500 25 38.200C20 43 15 46.500 11 48C12.500 44 13 40.500 12.500 37C10 36.800 8 36.500 6 36C4 29 4 19 6 11Z',G)+l('M15 19H41M15 26H33',3,'#fff')+c(46,11,6.500,R,2.200),
 varaqa:`<g transform="rotate(-13 24 30)">${p('M11 13C18 11.500 27 11.500 34 13L34 45C27 46.500 18 46.500 11 45Z',B)}</g><g transform="rotate(8 32 30)">${p('M19 11C27 9.500 37 9.500 45 11L45 47C37 48.500 27 48.500 19 47Z',C)}<path d="M24 17C29 16 35 16 40 17L40 27C35 28 29 28 24 27Z" fill="${O}" stroke="${K}" stroke-width="2"/>${l('M24 33H40M24 39H35',2.200)}</g>`,
 /* hamkorlar */
 amb:p('M10 51C11 40 18 36 27 36C37 36 43 40 44 51Z','#6d5a86')+p('M22 36L27 43L32.500 36',C,2)+c(27,23,10,S)+p('M16.500 23C14 11 21 7.500 27 7.500C35 7.500 40 13 37.500 24C34 21 32 18.500 30.500 16C26 20 21 21.500 16.500 23Z','#46301f')+l('M23.500 27C25.500 29.500 29 29.500 31 27',2.200)+star(45,14,1.050),
 sherik:p('M20 16C20 9 23 7.500 28 7.500C33 7.500 36 9 36 16',"none",3)+p('M6 17C20 14.500 36 14.500 50 17C51.500 27 51.500 37 50 46C36 48.500 20 48.500 6 46C4.500 37 4.500 27 6 17Z',T)+l('M5.500 29C20 33 36 33 50.500 29')+p('M24 27.500C26.500 27 29.500 27 32 27.500L32 35C29.500 35.500 26.500 35.500 24 35Z',Y,2.200),
 kredit:p('M28 6C19 10 11 14 5 18.500L5.500 22C20 23.500 36 23.500 50.500 22L51 18.500C45 14 37 10 28 6Z',N)+c(28,15.500,3,Y,2)+p('M10 23L10 41M20 23.500L20 41M36 23.500L36 41M46 23L46 41','none',5)+l('M10 24V40M20 24V40M36 24V40M46 24V40',2,'#e8efed')+p('M5 42C20 40.500 36 40.500 51 42L52 49C36 50.500 20 50.500 4 49Z',N)+coin(28,33,5.500),
 taminot:p('M3 15C13 13 24 13 33 15L33 41C22 42 12 42 3 41Z',G)+p('M33 22C38 21 43 21.500 46 23C49 27 51 30 53 33L53 41L33 41Z',C)+p('M37 26C40 25.500 42.500 25.500 44.500 26.500L48 32L37 32.500Z',B,2)+c(13,42,5.800,'#4a4540')+c(13,42,2,C,1.500)+c(43,42,5.800,'#4a4540')+c(43,42,2,C,1.500)+l('M10 24H26M10 30H21',2.600,'#fff'),
 kuryer:p('M4 13C10 11.500 17 11.500 22 13L22 28C16 29.500 10 29.500 4 28Z',O)+l('M8 20H18',2.400,'#fff')+p('M7 32C15 29.500 22 30 27 33C31 35 34 33 36 28L34 17','none',4.400)+l('M7 32C15 29.500 22 30 27 33C31 35 34 33 36 28L34 17',1.600,R)+l('M30 16L38 15',3.200)+p('M4 41C5 33 12 30.500 19 32C24 34 27 38 27 42L4 42Z',R)+l('M36 28L42 40',3.200)+c(13,43,6,'#4a4540')+c(13,43,2.200,C,1.500)+c(43,43,6,'#4a4540')+c(43,43,2.200,C,1.500),
 qoshni:p('M4 23L5 47C11 48 18 48 25 47L25 23Z',C)+p('M2.500 22L6 12C12 11 18 11 24 12L27 22C25 26.500 20 26 18.500 22.500C16.500 26.500 12 26.500 10.500 22.500C8 26.500 3.500 26 2.500 22Z',G,2.200)+p('M31 23L31 47C38 48 45 48 51 47L52 23Z',C)+p('M29 22L32 12C38 11 44 11 50 12L53.500 22C52 26.500 47 26 45.500 22.500C43.500 26.500 39 26.500 37 22.500C35 26.500 30.500 26 29 22Z',O,2.200)+p('M11 47L11 34C14 33 17 33 19 34L19 47',T,2.200)+p('M37 47L37 34C40 33 43 33 45 34L45 47',T,2.200)+heart(28,8,.95),
 nasiya:`<g transform="rotate(-8 28 28)">${p('M5 15C19 12.500 37 12.500 51 15C52.500 23 52.500 33 51 41C37 43.500 19 43.500 5 41C3.500 33 3.500 23 5 15Z',G)}${s('M4 21H52V27H4Z','#2a211b')}${p('M10 32H20','none',3)}</g>`+coin(43,42,8)+coin(34,46,6),
 xayr:p('M4 33C10 30 15 30 19 33L29 35C33 36 32 41 28 41L20 40.500L31 42L46 33C50 31.500 52.500 35 50 38C44 44 37 49 31 50C22 50.500 13 48 4 47Z',S)+heart(29,17,1.850),
 /* pul topish */
 pul:p('M21 17C10 24 5 33 6 41C7 49 16 50.5 28 50.5C41 50.5 49 49 50 41C51 33 46 24 35 17Z',G)+p('M20 17C18 12 15 9 14 6C19 8 23 5 28 7C33 5 37 8 42 6C41 9 38 12 36 17C31 15.500 25 15.500 20 17Z',G)+l('M19 18C25 20 31 20 37 18',3,'#a8741c')+coin(28,35,9.500),
 foiz:p('M5 27L25 7C32 5.500 41 6 48 8C50 15 50.500 24 49 31L29 51C21 45 11 35 5 27Z',R)+c(40,16,3.600,C,2.200)+l('M20 34L34 23',3,'#fff')+c(21,25,3.200,'#fff',1.800)+c(32,33,3.200,'#fff',1.800),
 toplam:p('M8 24C21 22.500 35 22.500 48 24L46 49C34 50.500 22 50.500 10 49Z',B)+p('M5 17C20 15 36 15 51 17L51 25C36 26.500 20 26.500 5 25Z',B)+p('M24 16.500L32 16.500L32 50L24 50Z',Y,2.200)+p('M28 16C20 16 13 12 17 7C21 3.500 27 9 28 16C29 9 35 3.500 39 7C43 12 36 16 28 16Z',R),
 ikki:p('M4 26C9 24.500 15 24.500 20 26L19 48C14 49 10 49 5 48Z',O)+p('M21 26C26 24.500 32 24.500 37 26L36 48C31 49 27 49 22 48Z',O)+p('M38 26C43 24.500 48 24.500 53 26L52 48C47 49 44 49 39 48Z',Y)+l('M8 26C8 18 16 18 16 26M25 26C25 18 33 18 33 26M42 26C42 18 50 18 50 26',2.400)+heart(45.500,37,.9)+l('M45.500 5V13M41.500 9H49.500',3,R),
 buyur:p('M11 10C22 8.500 34 8.500 45 10L46 50C34 51.500 22 51.500 10 50Z',T)+p('M15 15C24 14 32 14 41 15L41.500 46C32 47 24 47 14.500 46Z',C,2.200)+p('M21 6C26 4.500 30 4.500 35 6L36 13C31 14 25 14 20 13Z',N,2.200)+l('M20 23H36M20 29H36',2.200)+p('M31 40L36 45L47 33',"none",4)+l('M31 40L36 45L47 33',2,G),
 ogri:p('M12 27C11 14 18 7 28 7C38 7 45 14 44 27Z','#4a4540')+c(28,27,14,S)+p('M13 23C22 20.500 34 20.500 43 23C43 28 42 31 40 31C34 32.500 22 32.500 16 31C14 31 13 28 13 23Z','#3b3733',2.200)+c(22,26.500,2.600,'#fff',1.200)+c(34,26.500,2.600,'#fff',1.200)+c(22.500,26.700,1,K,.5)+c(34.500,26.700,1,K,.5)+p('M7 51C9 43 17 40 28 40C39 40 47 43 49 51Z','#6b6259')+coin(43,45,6.500),
 bahona:p('M5 10C19 7 37 7 51 10C53 18 53 28 51 35C43 37 35 37.500 27 37.300C22 43 17 46 12 48C13.500 43 13.700 40 13.500 36.300C10 36 8 35.500 5 35C3 28 3 18 5 10Z',C)+c(20,20,2.200,K,1)+c(36,20,2.200,K,1)+l('M16 14.500C18 13 21 13 23 14.500M33 14.500C35 12.500 38 12.500 40 14',2.200)+l('M21 29C25 26 31 26 35 29',2.600)+s('M44 21C47 25 47.500 28 44 28.500C40.500 28 41 25 44 21Z',B),
 /* xarajatlar */
 savdo:coin(17,37,11)+coin(37,40,9)+coin(29,19,11.500)+l('M43 12L47 8M46 20L51 19',2.200),
 ijara:p('M5 27C12 20 20 12.500 28 7C36 12.500 44 20 51 27L46 28L46 48C34 49.500 22 49.500 10 48L10 28Z',C)+p('M4 28C12 20 20 12.500 28 6.500C36 12.500 44 20 52 28','none',5.400)+l('M4.500 27.500C12 20 20 12.500 28 7C36 12.500 44 20 51.500 27.500',2,R)+p('M23 49L23 34C26 33 30 33 33 34L33 49',T)+c(30,42,1.200,K,1),
 xom:p('M8 22C8 34 7 42 11 48C22 50.500 32 50.500 41 48C46 42 45 34 44 22Z','#e3cba2')+p('M7 21C13 16 19 19 25 16C32 13.500 39 17 46 21C39 26 14 26 7 21Z','#c99a5b')+l('M20 34C24 30 29 30 32 34M26 44V32',2.200,'#7b5a30')+p('M40 40C45 36 51 37 53 41C54 46 50 50 45 50C40 50 37.500 45 40 40Z',R)+l('M46 38C46 35 48 33.500 50 33.500',2.200),
 oylik:p('M5 18C19 15.500 37 15.500 51 18L51 45C37 47.500 19 47.500 5 45Z',C)+p('M12 17L13 7C23 5.500 33 5.500 43 7L44 17','#9cc7a0')+c(28,12.500,3.500,C,2)+p('M5 18C13 25 21 31 28 34C35 31 43 25 51 18C37 15.500 19 15.500 5 18Z','#f1e6cd'),
 qarz:c(28,28,21,C)+l('M28 15V29L37 34',3.200)+l('M28 9V11M28 45V47M9 28H11M45 28H47',2.600)+coin(43,43,8.500),
 mahsulot:p('M6 17L28 8L50 17L50 41L28 50L6 41Z',T)+p('M6 17L28 26L50 17L28 8Z','#d9a876')+l('M28 26V50M17 12.500L39 21.500V29')};
const ik=k=>`<svg viewBox="0 0 56 56" aria-hidden="true">${IK[k]||''}</svg>`;
const REK={
 varaqa:{n:'Varaqa tarqatish',c:2,o:1,m:[3,6],q:0,plus:'ovqat chakana gozallik',min:'onlayn talim turizm',d:'Atrofdagi ko‘chalarda qo‘lma-qo‘l tarqatiladi',t:'Yaqin atrofdan mijoz oladigan bizneslarga arziydi.'},
 tg:{n:'Telegram kanallar',c:3,o:1,m:[5,10],q:0,plus:'onlayn talim turizm',min:'qurilish',d:'Mahalliy kanallarda bir oy post chiqadi',t:'Obunachisi ko‘p kanal emas, sizga mos kanal sotadi.'},
 sms:{n:'Eski mijozga xabar',c:2,o:1,m:[0,0],b:.12,q:0,plus:'gozallik tibbiyot avto',min:'',d:'Bazangizdagi mijozlarga taklif boradi. Baza katta bo‘lsa, natija ham katta',t:'Eski mijozni qaytarish yangisini topishdan arzon.'},
 smm:{n:'SMM kontent',c:5,o:5,m:[2,4],q:1,plus:'gozallik ovqat onlayn talim',min:'',d:'Sahifangizda har kuni post va video. SMM menejer bo‘lsa, 1,5 barobar kuchli',t:'Sekin boshlanadi, lekin uzoq ishlaydi.'},
 target:{n:'Target reklama',c:6,o:2,m:[7,12],q:0,plus:'onlayn talim gozallik xizmat',min:'',d:'Instagram va Facebookda aniq auditoriyaga ko‘rsatiladi',t:'To‘xtatsangiz, mijoz oqimi ham o‘sha kuni to‘xtaydi.'},
 mikro:{n:'5 ta mikrobloger',c:6,o:2,m:[5,9],q:1,plus:'ovqat gozallik onlayn turizm',min:'qurilish',d:'Obunachisi kam, lekin gapiga ishoniladigan blogerlar',t:'Kichik blogerning tavsiyasi do‘stning maslahatiday eshitiladi.'},
 pr:{n:'PR va matbuot',c:7,o:4,m:[1,4],q:3,plus:'tibbiyot qurilish talim',min:'',d:'Siz haqingizda maqola va intervyular chiqadi',t:'PR darrov sotmaydi. U odam sizga ishonishi uchun kerak.'},
 radio:{n:'Radio',c:6,o:3,m:[3,6],q:0,plus:'avto qurilish',min:'onlayn',d:'Mashinada ketayotganlar har kuni eshitadi',t:'Radioda bitta gap ko‘p qaytarilsa, eslab qolinadi.'},
 bilbord:{n:'Bilbord',c:9,o:4,m:[4,8],q:0,plus:'avto qurilish chakana',min:'onlayn xizmat',d:'Gavjum chorrahada to‘rt oy turadi',t:'Bilbordda yetti so‘zdan ko‘p yozilsa, hech kim o‘qimaydi.'},
 tadbir:{n:'Ochiq eshik kuni',c:8,o:1,m:[12,18],q:4,plus:'ovqat talim gozallik turizm',min:'onlayn',d:'Odamlar kelib, mahsulotni tekin sinab ko‘radi',t:'Sinab ko‘rgan odam sotib olishga yaqinroq.'},
 bloger:{n:'Mashhur bloger',c:12,o:1,m:[12,45],q:0,risk:.2,plus:'gozallik onlayn turizm ovqat',min:'qurilish tibbiyot',d:'Bitta video. Juda ko‘p mijoz ham, janjal ham kelishi mumkin',t:'Blogerning obunachisi sizning mijozingizmi? Avval shuni tekshiring.'},
 tv:{n:'Televizor',c:18,o:3,m:[12,20],q:2,plus:'qurilish tibbiyot avto chakana',min:'xizmat',d:'Kechki eng ko‘p ko‘riladigan paytda chiqadi',t:'TV hammaga ko‘rsatadi. Mijozingiz hamma bo‘lmasa, qimmatga tushadi.'}};
/* hamkorlar: c boshlash narxi, h oylik haq, get: beradigan puli */
const HAM={
 qoshni:{n:'Qo‘shni biznes',c:2,h:0,d:'Oyiga 2–4 ta mijoz yuboradi',t:'Bir xil mijoz, boshqa mahsulot: ikkalangiz ham yutasiz.',who:'Yoningizdagi do‘kon'},
 taminot:{n:'Ishonchli yetkazuvchi',c:6,h:0,d:'Xomashyo xarajati 25% kamayadi',t:'Bitta yetkazuvchiga bog‘lanib qolish ham xavfli.',who:'Ulgurji ombor'},
 kuryer:{n:'Yetkazib berish xizmati',c:4,h:0,d:'Oyiga 4 ta mijoz, lekin savdoning 8% ini oladi',t:'Savdo o‘sgan sari ularning ulushi ham o‘sadi.',who:'Kuryerlar jamoasi'},
 nasiya:{n:'Bo‘lib to‘lash',c:4,h:.5,d:'Savdo 15% oshadi, oyiga 0,5 mln komissiya',t:'Narx o‘sha-o‘sha, lekin bo‘lib to‘lash uni kichik ko‘rsatadi.',who:'To‘lov xizmati'},
 xayr:{n:'Xayriya jamg‘armasi',c:3,h:.6,d:'Oyiga 2 ishonch qo‘shiladi',t:'Yaxshilikni ko‘p maqtasangiz, odamlar uni reklama deb o‘ylaydi.',who:'Shahar jamg‘armasi'},
 amb:{n:'Brend ambassadori',c:14,h:1,d:'Oyiga 5 ta mijoz va 1 ishonch. Janjalga tushsa, sizga ham tegadi',t:'Uning obro‘si endi sizniki. Yomon tomoni ham.',who:'Shaharda taniqli odam'},
 sherik:{n:'Biznes sherik',c:0,h:0,get:25,d:'Hozir 25 mln beradi, keyin foydaning 25% ini oladi',t:'Sherikning puli tekin emas: u har oy ulushini oladi.',who:'Tajribali tadbirkor'},
 kredit:{n:'Bank krediti',c:0,h:4,get:30,oy:9,d:'Hozir 30 mln, keyin 9 oy davomida 4 mln dan',t:'Kredit bilan savdo oshmasa, u shunchaki kechiktirilgan zarar.',who:'Bank'}};
/* xarajat qarorlari: [nom, izoh, koeffitsient, oyiga mijoz, oyiga ishonch yoki sodiqlik] */
const XAR={
 j:{ic:'ijara',t:'Joy',c:3,L:[['Chekka ko‘cha','Arzon, lekin oyiga 2 ta mijoz kam',.5,-2,0],['Oddiy joy','O‘rtacha narx, o‘rtacha oqim',1,0,0],['Markaz','Ijara 2 barobar, oyiga 3 ta mijoz ko‘p',2,3,0]]},
 s:{ic:'xom',t:'Xomashyo sifati',c:0,L:[['Arzon','Xarajat kam, oyiga 2 ishonch ketadi',.72,0,-2],['O‘rtacha','Hech narsa o‘zgarmaydi',1,0,0],['A’lo','Xarajat 30% ko‘p, oyiga 1 ishonch qo‘shiladi',1.3,0,1]]},
 m:{ic:'oylik',t:'Oyliklar',c:0,L:[['Kam','20% tejaysiz, xodimlar har oy norozi bo‘ladi',.8,0,-2],['O‘rtacha','Bozordagi narx',1,0,0],['Ko‘p','25% ko‘p to‘laysiz, xodimlar rozi bo‘ladi',1.25,0,2]]}};
/* xodim aybi: jarima yoki suhbat bilan hal qilinadi */
const AYB=['bir oyda 3 marta kechikib keldi','bu oy 2 ta mijozga qo‘pol gapirdi','kassada ikki marta xato qildi','mijoz kutib turganda telefon o‘ynab o‘tirdi','3 ta buyurtmani unutib qo‘ydi','navbatni tashlab, tushlikka ketdi'];
/* fe'liga qarab gaplari: [rozi, xotirjam, norozi], TR tartibida */
const GAP=[
 ['Yana nimani o‘rgatasiz?','Yangi narsa o‘rgansam deyman.','Bu yerda o‘rganadigan narsa qolmadi.'],
 ['Siz bilan oxirigacha boraman.','Ishonchim bor, hammasi joyida bo‘ladi.','Chidab turibman. Lekin og‘ir.'],
 ['Yana ish bormi? Kuchim ko‘p!','Kasallik nimaligini bilmayman.','Kuchim bor, xohishim yo‘q.'],
 ['Menga shuning o‘zi yetadi, rahmat.','Shikoyatim yo‘q.','Indamayman-u, ichimda to‘planib qoldi.'],
 ['Eng zo‘ri siz bilan ishlaydi!','Qadrimni bilasiz degan umiddaman.','Menga boshqa joydan ham taklif bor.'],
 ['Jamoa zo‘r, hazil ham zo‘r!','Bugun hammaga choy damladim.','Jamoada endi hech kim kulmayapti.'],
 ['Bugun ilhomim bor, tegmang!','Ishimga aralashmasangiz bo‘ldi.','Meni hech kim tushunmaydi. Ketaman!'],
 ['Kech keldim, lekin zo‘r kayfiyatdaman!','Yo‘l tirband edi-da.','Bunday joyga erta kelib nima qilaman?']];
return{ik,REK,HAM,XAR,AYB,GAP}})();
