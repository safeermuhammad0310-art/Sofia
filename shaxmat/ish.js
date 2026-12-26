import {Shax,ula,uci} from './shax.js';
onmessage=e=>{const{mv,o,id}=e.data,S=new Shax();for(const m of mv)S.oyna(m);const m=ula(S,o);postMessage({id,m:m&&uci(m)})};postMessage({tayyor:1});
