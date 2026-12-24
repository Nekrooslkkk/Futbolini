"use strict";
/* ============================================================
   FUTBOLINI · js/chilensis.js (7.9166) — CADA CUENTA ESCRIBE A SU MANERA
   Idea del autor: «escritura tipo fotolog 2008, 2014 y actual», y «no reemplazar todo por q o k, porque eso varía igual».
   En vez de escribir cada frase tres veces, la frase se guarda limpia y la mano la pone la cuenta: la señora escribe con mayúscula y
   punto, otro ni usa tildes, otro abrevia, y en 2008 aparece el fotolog. La misma cuenta escribe SIEMPRE igual (sale de su nombre).
   Se aplica solo al MOSTRAR: el texto guardado no cambia, así los repetidos, los temas y las búsquedas siguen funcionando.
   Solo gente (hinchas y rivales). La prensa, los clubes y tú escriben normal. Las cuentas pagadas van tal cual: que escriban calcado
   es justamente la pista. Nunca agrega insultos.
   ============================================================ */
const CH_ORDENADOS=/^@?(don|doña|dona|profe|tata|abuel|señor|senor|viejo|socio|tia|tio|mama|papa|jubila)/i;
const CH_NO_GENTE=/radio|deport|cr[oó]nica|futbol|f[uú]tbol|balon|dato|noticia|prensa|diario|oficial|_tv|golpe|pelotaal|laroja/i;
/* [de la palabra limpia] → [cómo queda]. corto: hoy y 2014 · fotolog: solo hasta 2011. Una lista más larga cansa: con esto se lee igual */
const CH_CORTO={ que:"q", "qué":"q", porque:"pq", "también":"tmb", para:"pa", estoy:"toi", hermano:"hrmno", "huevón":"wn", "weón":"wn", weon:"wn", hueon:"wn", culiao:"ql", verdad:"vdd", "después":"dsps", tranquilo:"tranqui", mensaje:"msj", nada:"na", todo:"to" };
const CH_FOTOLOG={ que:"ke", "qué":"ke", porque:"xq", por:"x", "también":"tb", quiero:"kiero", quiere:"kiere", quieren:"kieren", "quién":"kien", quien:"kien", "aquí":"aki", "acá":"aka", mucho:"muxo", mucha:"muxa", noche:"noxe", "más":"+", muy:"mui", estoy:"toi", hermano:"hrmno", amigo:"amigi", casa:"kasa", cancha:"kancha", "corazón":"korazon", nunca:"nunk", siempre:"siempree" };
const CH_COLAS={ fotolog:{bueno:[" xD"," ^^"," !!"," (Y)"," wiii"],malo:[" ¬¬"," :("," T_T"," ..."],neutro:[" xD"," jiji"," =P"]}, y2014:{bueno:[" jajaja"," :D"," vamooo"],malo:[" :("," fome"," plop"],neutro:[" jaja"," xd"]} };
function _chH(s){ let h=2166136261; s=String(s); for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } h^=h>>>13; h=Math.imul(h,0x5bd1e995); return (h^(h>>>15))>>>0; }
/* "ordenado" | "flojo" (sin mayúsculas ni tildes) | "corto" (además abrevia) | "fotolog" (hasta 2011) | null = se deja como está */
function comoEscribeCuenta(autor,anio){
  const a=String(autor||""); if(!a||CH_NO_GENTE.test(a)||(typeof HANDLES_PRENSA!=="undefined"&&HANDLES_PRENSA.indexOf(a)>=0)) return null;
  if(CH_ORDENADOS.test(a)) return "ordenado"; const n=_chH(a)%100;
  if(anio<=2011) return n<7?"ordenado":(n<34?"flojo":(n<56?"corto":"fotolog")); return n<9?"ordenado":(n<56?"flojo":"corto");
}
function _chSinTilde(s){ return s.normalize("NFD").replace(/[\u0300\u0301\u0302\u0308]/g,"").normalize("NFC"); }
/* el que escribe como carta: mayúscula al empezar cada frase y punto al final */
function _chOrdenado(t){ const s=t.replace(/(^[\s"'«¿¡]*|[.!?]\s+[¿¡"'«]*)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase()); return /[\p{L}\d]$/u.test(s)&&!/(@[\w.]+|#[\p{L}\d_]+|https?:\S+)$/u.test(s)?s+".":s; }
function chilensis(autor,texto,anio,tono){
  const t=String(texto||""), e=comoEscribeCuenta(autor,anio); if(!e||!t) return t; if(e==="ordenado") return _chOrdenado(t); const cl=typeof E==="undefined"||!E||typeof BARRIO==="undefined"||!!BARRIO[idGente(E.club,E.anio)], dic=!cl?null:(e==="fotolog"?CH_FOTOLOG:(e==="corto"?CH_CORTO:null));   /* con un club argentino nadie dice «toi» */
  /* @cuentas, #etiquetas y enlaces no se tocan; un GRITO en mayúsculas se respeta */
  let s=t.split(/(@[\w.]+|#[\p{L}\d_]+|https?:\S+)/u).map((x,i)=>i%2?x:x.replace(/[\p{L}]+/gu,w=>{ if(w.length>1&&w===w.toUpperCase()) return _chSinTilde(w); const l=w.toLowerCase(), c=dic&&Object.prototype.hasOwnProperty.call(dic,l)&&_chH(autor+l)%100<72?dic[l]:null; return c||_chSinTilde(l); })).join("");
  s=s.replace(/[¿¡]/g,"").replace(/([^.])\.$/,"$1");
  const cola=e==="fotolog"?CH_COLAS.fotolog:(anio>=2012&&anio<=2017?CH_COLAS.y2014:null); if(cola&&_chH(autor+t)%100<(e==="fotolog"?38:20)&&/[\p{L}\d]$/u.test(s)){ const l=cola[tono==="bueno"||tono==="malo"?tono:"neutro"]; s+=l[_chH(t)%l.length]; }
  return s;
}
/* lo que se ve de un mensaje de PLOP, del chat del partido o de una respuesta */
function comoEscribe(t){
  if(!t||!t.texto) return ""; const a=t.anio||(E&&E.anio)||2026; if(a<2008||t.rara||t.sinRedes||(t.tipo&&/^(prensa|club|dt|oficial|dato)$/.test(t.tipo))) return t.texto; return chilensis(t.autor,t.texto,a,t.tono);
}
/* ---------- frases con el diccionario del autor (js/data-chilensis.js) ---------- */
function epocaChil(anio){ return anio<=2011?"flog":(anio<=2018?"2014":"hoy"); }
function modoChilensis(){ return typeof IDIOMA!=="undefined"&&IDIOMA==="cl"; }
/* una frase para el momento, o null. d: {yo,otro,rival,gol}. No repite: comparte la memoria del muro (E.plopDichas) */
function fraseChilensis(cual,d){
  if(!E||(E.anio||2026)<2008||typeof BARRIO==="undefined"||!BARRIO[idGente(E.club,E.anio)]) return null;   /* sin redes antes de 2008, y los clubes argentinos hablan de otra forma */
  cual=[].concat(cual); if(cual[0]==="semana"){ const u=(typeof _pulUltimos==="function")?_pulUltimos(4):[], g=u.filter(p=>p.gf>p.gc).length, x=u.filter(p=>p.gf<p.gc).length; if(u.length>1&&g>x) cual.push("semana+"); if(u.length>1&&x>g) cual.push("semana-"); }
  const ep=epocaChil(E.anio), cl=modoChilensis(), once=(E.plantel||[]).filter(j=>j&&j.n), H=Object.assign(_hechosPartido(d),{CLUB:E.clubNombre,J:once.length?elige(once).n.split(" ").slice(-1)[0]:null}); if(!Array.isArray(E.plopDichas)) E.plopDichas=[];
  const L=CHILENSIS_FRASES.filter(x=>cual.indexOf(x.c)>=0&&(!x.e||x.e.split(" ").indexOf(ep)>=0)&&(cl||!x.f)&&E.plopDichas.indexOf(semilla(x.t))<0&&(x.t.match(/\{(\w+)\}/g)||[]).every(k=>H[k.slice(1,-1)]!=null)); if(!L.length) return null;
  const x=elige(L); E.plopDichas.push(semilla(x.t)); if(E.plopDichas.length>160) E.plopDichas.splice(0,E.plopDichas.length-160); return x.t.replace(/\{(\w+)\}/g,(m,k)=>H[k]);
}
/* cuántas de cada diez salen de acá: pocas en neutro, la mitad si elegiste Chilensis */
function tocaChilensis(){ return Math.random()<(modoChilensis()?0.5:0.2); }
/* quién la dice: alguien que no escriba como carta */
let _chUlt=[];
function hinchaChilensis(){ const a=(E&&E.anio)||2026, L=HANDLES_HINCHA.concat(cuentasDe(E.club,a)||[]).filter(h=>{ const e=comoEscribeCuenta(h,a); return e&&e!=="ordenado"; }), N=L.filter(h=>_chUlt.indexOf(h)<0), h=elige(N.length?N:L)||"@hincha_de_ley"; _chUlt=[h].concat(_chUlt).slice(0,3); return h; }
