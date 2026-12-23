"use strict";
/* ============================================================
   FUTBOLINI · js/gritos.js (7.9156) — LAS ÓRDENES DESDE LA BANDA
   El autor pidió "mejores órdenes". Antes dirigir en vivo era elegir entre tres planes (bus, equilibrado, ataque total) o abrir
   una ventana que paraba el partido. Ahora hay gritos cortos que se dan sin pausar y se VEN en la cancha (cancha.js
   _cvPlanVivo): la pelota busca el lado que pediste, el pase sale corto o directo al 9, la línea sube o baja y uno de los tuyos
   se le pega al que mandaste marcar. Cada grito se prende y se apaga; al apagarlo se devuelve justo lo que había cambiado.
   Estado: P.ord={banda,juego,linea,marca} (lo lee la cancha) · P._gritos={id:lo que sumó} · P._nGritos.
   ============================================================ */
const GRITOS=[
 {id:"izq",    grupo:"banda", n:"Por la izquierda", d:"Cargan el juego a la izquierda. Más llegadas, menos sorpresa.", ef:{ataque:1,orden:-0.3}, pone:P=>{ P.ord.banda=-1; }},
 {id:"der",    grupo:"banda", n:"Por la derecha",   d:"Cargan el juego a la derecha. Más llegadas, menos sorpresa.", ef:{ataque:1,orden:-0.3}, pone:P=>{ P.ord.banda=1; }},
 {id:"corto",  grupo:"juego", n:"Toque corto",      d:"La pelota al piso y al compañero más cerca. Ordena y descansa.", ef:{orden:0.9,ataque:0.2,desgaste:-0.4}, pone:P=>{ P.ord.juego="corto"; }},
 {id:"directo",grupo:"juego", n:"Directo al 9",     d:"Pelotazo largo a los de arriba. Llegas antes; la pierdes más.", ef:{ataque:1.4,orden:-0.6,riesgoPlan:0.5}, pone:P=>{ P.ord.juego="directo"; }},
 {id:"arriba", grupo:"linea", n:"Achiquen arriba",  d:"La línea sube casi diez metros. Los ahogas, y un pelotazo te mata.", ef:{ataque:1.3,orden:-0.8,riesgoPlan:1,desgaste:0.6}, pone:P=>{ P.ord.linea=1; }},
 {id:"atras",  grupo:"linea", n:"Todos atrás",      d:"La línea se mete. Llegan menos ellos y también tú.", ef:{orden:1.7,ataque:-1.2}, pone:P=>{ P.ord.linea=-1; }},
 {id:"marca",  grupo:"marca", n:"Marca encima",     d:"Uno de los tuyos se le pega a su mejor hombre donde vaya.", ef:{orden:0.9,ataque:-0.4}, pone:(P,q)=>{ const j=q||figuraRival(P); P.ord.marca=j?{n:j.n,i:_idxRivalCancha(P,j)}:null; }},
 {id:"calma",  grupo:"ritmo", n:"Bajar el ritmo",   d:"Respirar con la pelota. Ahorran piernas y se enfría todo.", ef:{desgaste:-1.2,ataque:-0.6,orden:0.4}, pone:()=>{}}
];
const GRITOS_MAX=3, GRITOS_OYEN=7;   /* tres a la vez; después del séptimo cambio ya no te escuchan igual */
function figuraRival(P){ return ((P&&P.rivalPlantel)||[]).filter(j=>j.pos==="DEL"||j.pos==="VOL").sort((a,b)=>((b.nivel||0)+(b.pos==="DEL"?2:0))-((a.nivel||0)+(a.pos==="DEL"?2:0)))[0]||null; }
function gritoDe(id){ return GRITOS.find(g=>g.id===id)||null; }
function gritoActivo(P,id){ return !!(P&&P._gritos&&P._gritos[id]); }
function _gritoSuma(P,ef,k){ ["ataque","orden","riesgoPlan","desgaste"].forEach(c=>{ if(ef[c]) P[c]=(P[c]||0)+ef[c]*k; }); if(ef.orden) P.cierre=(P.cierre||0)+ef.orden*k; }
function gritoSacar(P,id){
  const g=gritoDe(id); if(!g||!gritoActivo(P,id)) return false;
  _gritoSuma(P,P._gritos[id],-1); delete P._gritos[id];
  P.ord=P.ord||{}; P.ord[g.grupo]=g.grupo==="juego"?"":(g.grupo==="marca"?null:0); return true;
}
/* prende un grito (apaga el contrario; si ya hay tres, apaga el más viejo). quien = rival a marcar */
function gritoPoner(P,id,quien,callado){
  const g=gritoDe(id); if(!g||!P||P.terminado) return false;
  P.ord=P.ord||{banda:0,juego:"",linea:0,marca:null}; P._gritos=P._gritos||{};
  if(id==="marca"&&!(quien||figuraRival(P))) return false;
  if(gritoActivo(P,id)) gritoSacar(P,id);
  GRITOS.forEach(x=>{ if(x.grupo===g.grupo&&x.id!==id) gritoSacar(P,x.id); });
  const on=Object.keys(P._gritos); if(on.length>=GRITOS_MAX) gritoSacar(P,on[0]);
  const ef={}, k=(typeof pesoCriterio==="function"?pesoCriterio(P):1); Object.keys(g.ef).forEach(c=>{ ef[c]=g.ef[c]*k; });
  _gritoSuma(P,ef,1); P._gritos[id]=ef; g.pone(P,quien);
  P._nGritos=(P._nGritos||0)+1;
  if(P._nGritos>GRITOS_OYEN){ P.orden-=0.4; if(!P._gritoSordo){ P._gritoSordo=true; linea(P,P.min,"Tanto grito desde la banda que ya se miran entre ellos: no saben a qué hacerle caso.","grave"); } }
  if(!callado) linea(P,P.min,"Gritas desde la banda: «¡"+(id==="marca"&&P.ord.marca?"Encima de "+P.ord.marca.n:g.n)+"!»","cambio");
  return true;
}
/* la franja de botones bajo los controles (no pausa, no repinta el partido) */
function barraGritos(P){
  const caja=el("div","gritos"), cab=el("button","gritos-cab",""), fila=el("div","gritos-fila");
  cab.type="button"; fila.setAttribute("role","group"); fila.setAttribute("aria-label","Órdenes desde la banda");
  const pinta=function(){
    const on=Object.keys(P._gritos||{}), ab=!!P._gritosAb;
    cab.innerHTML="<b>📣 Órdenes</b><span class='mini'>"+(on.length?on.map(id=>{ const g=gritoDe(id); return id==="marca"&&P.ord.marca?"Encima de "+escHtml(P.ord.marca.n):(g?g.n:""); }).join(" · "):"Grita sin parar el partido")+"</span><i aria-hidden='true'>"+(ab?"▴":"▾")+"</i>";
    cab.setAttribute("aria-expanded",ab?"true":"false"); fila.hidden=!ab; fila.innerHTML="";
    if(!ab) return;
    const fig=figuraRival(P), trabada=!!(typeof MOMENTO_OPS!=="undefined"&&MOMENTO_OPS&&MOMENTO_OPS.length);
    GRITOS.forEach(function(g){
      if(g.id==="marca"&&!fig&&!gritoActivo(P,"marca")) return;
      const act=gritoActivo(P,g.id), b=el("button","grito"+(act?" on":""),"<b>"+(g.id==="marca"?"Encima de "+escHtml((act&&P.ord.marca?P.ord.marca.n:fig.n)):g.n)+"</b><span>"+g.d+"</span>");
      b.type="button"; b.setAttribute("aria-pressed",act?"true":"false"); b.disabled=trabada;
      b.onclick=function(){ if(act) gritoSacar(P,g.id); else gritoPoner(P,g.id); if(typeof _cvSt!=="undefined"&&_cvSt) _cvSt._plT=-9; pinta(); };
      fila.appendChild(b);
    });
  };
  cab.onclick=function(){ P._gritosAb=!P._gritosAb; pinta(); };
  pinta(); caja.appendChild(cab); caja.appendChild(fila); return caja;
}
