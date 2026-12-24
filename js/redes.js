"use strict";
/* ============================================================
   FUTBOLINI 4.0 · redes.js  (pulido narrativa)
   Ecosistema de redes PROCEDURAL estilo Twitter 2008.
   Hinchas, prensa y jugadores postean con más variedad y contexto.
   Se engancha con ia.js (posteos del DT) y mercado/partido.
   ============================================================ */

const HANDLES_HINCHA=[
  "@hincha_de_ley","@tribuna_norte","@fanatico_del_club","@alma_y_vida",
  "@barra_fiel","@socio_n1","@el_pueblo_manda","@cancha_llena",
  "@viejo_hincha","@pibe_de_la_popular","@siempre_presente"
];
const HANDLES_PRENSA=[
  "@DeporteTotal","@RadioGolAM","@ElBalonazo","@PelotaAlPiso",
  "@CronicaFC","@GolpeDeArco","@LaRojaDeportes","@FutbolChileHoy"
];

/* 7.10 · handle FIJO por jugador: el mismo jugador siempre tuitea con el mismo @
   (antes tiraba _of/_oficial al azar en cada llamada → el @ cambiaba solo). */
function handleDeJugador(j){
  if(!j||!j.n) return "@jugador_oficial";
  const ap=j.n.split(" ").pop().toLowerCase().replace(/[^a-zñ]/g,"");
  const suf=(typeof semilla==="function"?(semilla(j.n)%2):0)?"_of":"_oficial";
  return "@"+ap+suf;
}
function handleJugador(){
  const j=elige((E.plantel||[]).filter(x=>!x.vendido&&!x.cedido));
  return handleDeJugador(j);
}
function handleClub(){
  const n=(E.clubNombre||"club").replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g,"");
  return "@"+n+"_oficial";
}
function cuentaPrensa(){
  E.cuentas=E.cuentas||{};
  HANDLES_PRENSA.forEach(h=>{ if(!E.cuentas[h]) E.cuentas[h]={linea:ri(-1,1)}; });
  const h=elige(HANDLES_PRENSA);
  return {h:h, linea:(E.cuentas[h]&&E.cuentas[h].linea)||0};
}

/* 7.9165 · la misma frase con otro rival u otro marcador es la misma frase: «2-0 a Ñublense. la tabla nos empieza a sonreír» salía cinco veces en el muro */
function firmaPost(t){ return String(t||"").replace(/\d+/g,"#").replace(/[A-ZÁÉÍÓÚÑ][\wáéíóúñü'’]*(?:[ -](?:de |del |la |las |los )?[A-ZÁÉÍÓÚÑ][\wáéíóúñü'’]*)*/g,"@").replace(/\s+/g," ").trim(); }
function uidPost(){ return "p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function postProc(autor,tipo,texto,tono,extra){
  E.timeline=E.timeline||[];
  autor=(typeof textoLimpio==="function")?textoLimpio(autor,48):String(autor||"").slice(0,48);
  texto=(typeof textoLimpio==="function")?textoLimpio(texto,280):String(texto||"").replace(/<[^>]*>/g,"").slice(0,280);
  /* 7.9055 · el feed no repite: un texto ajeno igual a uno reciente no se vuelve a publicar */
  if(tipo!=="dt"&&tipo!=="club"){ const f=firmaPost(texto), ya=E.timeline.slice(0,40).find(x=>x&&(x.texto===texto||(!(extra&&extra.ola)&&x.tipo===tipo&&firmaPost(x.texto)===f))); if(ya) return ya; }
  const part=typeof proximoPartido==="function"?proximoPartido():null;
  const likesBase=tipo==="prensa"?ri(80,2800):tipo==="club"?ri(200,4500):tipo==="rival"?ri(40,900):ri(5,1800);
  const item={
    id:uidPost(),
    autor:autor, handle:autor, tipo:tipo, texto:texto, tono:tono||"neutro",
    fecha:(part&&part.f?fechaTxt(part.f):"hoy"), anio:E.anio,
    likes:likesBase, rts:ri(0,tipo==="prensa"?400:80), replies:0,
    hilo:[], menciones:[]
  };
  if(extra) Object.assign(item,extra);
  E.timeline.unshift(item);
  if(E.timeline.length>80) E.timeline.length=80;
  return item;
}
/* 7.12 · conectar PARTIDO → REDES: lo que la hinchada tuiteó en el ticker del
   partido queda pegado en el feed de Plop!, así la conversa sigue después del
   pitazo final (no se muere al cerrar el partido). Solo con Twitter (2008+). */
function persistirTicker(P, res){
  try{
    if(!P || !E || (E.anio||2026)<2008) return;
    const fechaLbl="fecha "+((E.temporada&&E.temporada.pj)||"");
    const vistos={};
    const elegidos=(P.ticker||[]).filter(function(t){
      if(!t||!t.texto||vistos[t.texto]) return false; vistos[t.texto]=true; return true;
    }).slice(0,2);   /* 7.9165 · eran cinco: el muro hablaba solo de resultados */
    elegidos.reverse().forEach(function(t){
      postProc(t.autor||"@hincha", "hincha", t.texto, t.tono||"neutro", {fecha:fechaLbl, postPartido:true});
    });
    if(res){
      const ganoPens=P.part&&P.part.penales&&P.part.penales.gano;
      const perdioPens=P.part&&P.part.penales&&!P.part.penales.gano;
      const gano=ganoPens||res.yo>res.otro, empate=!gano&&!perdioPens&&res.yo===res.otro, riv=(P.part&&P.part.rivalNombre)||"el rival";
      try{
        E.plop=E.plop||{humor:60,hist:[],racha:[],ultRes:null};
        E.plop.ultRes={yo:res.yo,otro:res.otro,riv:riv,gano:gano,empate:empate,penales:P.part&&P.part.penales};
        if(typeof plopRecuerda==="function") plopRecuerda((gano?"ganamos":empate?"empatamos":"perdimos")+" "+res.yo+"-"+res.otro+" vs "+riv+(P.part&&P.part.penales?" en penales":""));
      }catch(e2){}
      const pool=gano?[
        {a:"@barra_del_sur",x:(P.part&&P.part.penales?"en penales wn. ":"")+"3 puntazos ante "+riv+". así se sale a la calle wn 🔥",t:"bueno"},
        {a:"@datofutbol_cl",x:res.yo+"-"+res.otro+" a "+riv+(P.part&&P.part.penales?" (tanda "+P.part.penales.yo+"-"+P.part.penales.el+")":"")+". la tabla nos empieza a sonreír.",t:"bueno"}
      ]:empate?[
        {a:"@garrafal_cl",x:"empate con "+riv+". ni fu ni fa. seguimos remando.",t:"neutro"},
        {a:"@socio_enojado",x:res.yo+"-"+res.otro+" con "+riv+". un punto que sabe a poco po.",t:"neutro"}
      ]:[
        {a:"@el_verdadero_hincha",x:"caímos con "+riv+" "+res.otro+"-"+res.yo+(P.part&&P.part.penales?" en la tanda":"")+". a levantar la cabeza.",t:"malo"},
        {a:"@viejo_del_bar",x:"otra vez a sufrir. contra "+riv+" no podíamos regalar así.",t:"malo"}
      ];
      const r=pool[Math.floor(Math.random()*pool.length)];
      postProc(r.a,"hincha",r.x,r.t,{fecha:fechaLbl, postPartido:true});
    }
  }catch(e){}
}
function tendencias(){
  const t=[];
  const part=typeof proximoPartido==="function"?proximoPartido():null;
  if(E.plop&&E.plop.ultRes){
    var riv=E.plop.ultRes.riv||E.plop.ultRes.rival;
    if(riv) t.push({tag:"#"+String(riv).replace(/\s+/g,""), n:ri(2500,28000)});
  }
  if(part) t.push({tag:"#"+String(part.rivalNombre||"rival").replace(/\s+/g,""), n:ri(1200,18000)});
  t.push({tag:"#"+(E.clubNombre||"Club").replace(/\s+/g,""), n:ri(3000,40000)});
  var custom=typeof esEraHardcode==="function" && E && !esEraHardcode(E.eraBase);
  var era=E&&E.eraBase;
  if(custom){
    var ln=(typeof ERA==="object"&&ERA[E.eraBase]&&ERA[E.eraBase].n)||String(E.eraBase||"");
    t.push({tag:"#"+String(ln).replace(/\s+/g,""), n:ri(800,12000)});
    var copaTag=(typeof nombreCopaDomestica==="function")?nombreCopaDomestica(E.eraBase):"";
    if(copaTag) t.push({tag:"#"+String(copaTag).replace(/\s+/g,""), n:ri(400,7000)});
  } else if(era==="arg2026"){
    t.push({tag:"#LigaProfesional", n:ri(8000,55000)});
    t.push({tag:"#AFA", n:ri(400,7000)});
    t.push({tag:"#CopaArgentina", n:ri(600,9000)});
  } else if(era==="2026b"){
    t.push({tag:"#PrimeraB", n:ri(4000,22000)});
    t.push({tag:"#ANFP", n:ri(400,7000)});
  } else if(era==="2026c"){
    t.push({tag:"#SegundaDivision", n:ri(2000,12000)});
    t.push({tag:"#ANFP", n:ri(400,7000)});
  } else if(era===2006){
    t.push({tag:"#Apertura2006", n:ri(5000,28000)});
    t.push({tag:"#ANFP", n:ri(400,7000)});
  } else {
    t.push({tag:"#LigaDePrimera", n:ri(8000,55000)});
    if(E.anio===1991) t.push({tag:"#Libertadores91", n:ri(2000,22000)});
    t.push({tag:"#ANFP", n:ri(400,7000)});
  }
  if((E.ind&&E.ind.moral)<45) t.push({tag:"#RenunciaYa", n:ri(900,9000)});
  return t;
}
/* pools de tweets con sabor: aliento, calor de clásico y hostiles (para el auto-troleo) */
const TWEETS_HINCHA=[
  {x:"¡Vamos a ganarles, MADRES KLA! Esta la ganamos sí o sí 🔥",t:"bueno"},
  {x:"Si el equipo deja todo, nosotros dejamos la garganta. VAMOS.",t:"bueno"},
  {x:"Confío en el proceso. Paso a paso, pero para arriba.",t:"bueno"},
  {x:"Bancamos al DT hasta las últimas. El que se baja no es hincha.",t:"bueno"},
  {x:"Otra vez a llenar el estadio. Que sepan lo que es jugar acá.",t:"bueno"},
  {x:"El domingo se llena. El que no va, que no hable.",t:"bueno"},
  {x:"Este club es de pueblo, no de revista. Se banca.",t:"bueno"},
  {x:"Si hay que sufrir, se sufre. Pero se banca el ciclo.",t:"bueno"},
  {x:"La camiseta pesa más que la tabla. Siempre.",t:"bueno"},
  {x:"Hoy juega el que deja todo, no el de la tele.",t:"bueno"},
  {x:"Tres puntos feos valen más que un amistoso lindo.",t:"bueno"},
  {x:"El DT tiene crédito. El que pide cabeza, que se vaya a otro lado.",t:"bueno"}
];
const TWEETS_HOSTIL=[
  {x:"Este DT no sabe ni formar el equipo. Que se vaya YA. 🤡",t:"malo"},
  {x:"Con esta dirigencia no llegamos a ningún lado. Vendehúmos.",t:"malo"},
  {x:"Los de la tele otra vez con los penales regalados. Vergüenza.",t:"malo"},
  {x:"Otra vez lo mismo. Cambio de nombres, mismo resultado.",t:"malo"},
  {x:"Plantel corto, ideas cortas. Así no se sube.",t:"malo"},
  {x:"El técnico se quedó sin lecturas. Se nota el domingo.",t:"malo"},
  {x:"Si esto es proceso, el proceso es eterno.",t:"malo"},
  {x:"La dirigencia vende humo y el domingo se ve en la cancha.",t:"malo"}
];
function sembrarRedes(){
  if(!E) return;
  E.timeline=E.timeline||[];
  if(E.timeline.length>8) return;
  const part=typeof proximoPartido==="function"?proximoPartido():null;
  const riv=part?part.rivalNombre:"el próximo";
  postProc(elige(HANDLES_PRENSA),"prensa",
    "Arranca la semana en "+(E.clubNombre||"el club")+". El entorno mira el plantel y la tabla.","neutro");
  const h1=elige(TWEETS_HINCHA);
  publicarGente("semana",null,h1.t,part?(h1.x):"Otro ciclo. A apoyar, como siempre.");
  postProc(handleJugador(),"jugador","Enfocados. El grupo está trabajando.","neutro");
  publicarRival("Cuando vengan acá se van a enterar. No son el equipo de la tele.");
  /* un hostil interno para que el jugador aprenda a NO repostearlo */
  if(Math.random()<0.6){ const ho=elige(TWEETS_HOSTIL); postProc(elige(["@bancado_de_sillon","@el_verdadero_hincha","@critico_del_club"]),"hincha",ho.x,ho.t); }
  if(Math.random()<0.5){ const h2=elige(TWEETS_HINCHA); publicarGente("semana",null,h2.t,h2.x); }
  if(part&&part.tipo==="copa") postProc(elige(HANDLES_PRENSA),"prensa","Copa de por medio. Un tropiezo y el año se pone cuesta arriba.","neutro");
  /* 7.9012 · una mención de verdad al DT (el tab Menciones ya no traga toda la prensa) */
  postProc(hinchaAlAzar(),"hincha", handleDT()+" ¿el once de "+riv+" ya está o seguimos adivinando?","neutro");
}
function moverSeguidores(n){
  E.seguidores=Math.max(0,Math.round((E.seguidores||0)+n));
  if(E.seguidores>=1000000 && typeof desbloquear==="function") desbloquear("influencer");
}
/* 6.3 · tu usuario de PLOP (eliges cómo firmas; ya no "el cuerpo técnico") */
function handleDT(){
  if(E&&E.perfil&&E.perfil.plopUser) return E.perfil.plopUser;
  const base=String((E&&E.dt)||"DT").toLowerCase().normalize("NFD").replace(/[\u0300\u0301\u0302\u0308]/g,"").normalize("NFC").replace(/[^a-z0-9ñ]/g,"").slice(0,15);
  return "@"+(base||"dt");
}
/* verificado: prensa y club vienen verificados; el resto se compra (E.plopVerif) */
function esVerificado(t){
  if(!t) return false;
  const h=(typeof t==="string")?t:t.autor;
  if(!(typeof t==="string") && (t.tipo==="prensa"||t.tipo==="club")) return true;
  return !!(E&&E.plopVerif&&E.plopVerif[h]);
}

/* 7.99950 · el hilo te discute de verdad (2–4 respuestas, no un tweet suelto). */
const PLOP_RESP_HINCHA=[
  "te leí dt. ahora a demostrar en la cancha po",
  "bien dicho. la gente pide eso hace rato",
  "hablas lindo y el domingo se juega wn",
  "banco. pero con hechos, no con plop",
  "si el camarín piensa lo mismo, vamos bien",
  "la barra te está escuchando. no la cagues",
  "otro comunicado. a ver si esta vez pega",
  "gracias por contestar. no todos los dt lo hacen",
  "yo no te banco siempre pero acá tienes razón",
  "la tribuna anotó. no se te olvide",
  "dilo en la conferencia también, no sólo acá",
  "el que no lee a la gente después se queja del lienzo"
];
const PLOP_RESP_PRENSA=[
  "el cuerpo técnico sale a responder. se viene una semana larga.",
  "palabras del dt. ahora hay que ver si el once acompaña.",
  "la cuenta oficial se metió en el hilo. el entorno toma nota.",
  "queda registrado. si no se cumple, vuelve este tuit.",
  "tono de dt que quiere cerrar la semana. el rival ya lo leyó."
];
const PLOP_RESP_TROLL=[
  "ksksks el dt contestando tuits a las 2 am",
  "hablas como si fueras guardiola po hermano",
  "tweet más largo que tu racha de triunfos",
  "otro hilo. otro domingo. misma película",
  "cuando ganan es el plan, cuando pierden es el árbitro"
];
const PLOP_RESP_JUG=[
  "el grupo está enfocado. el dt ya habló.",
  "leímos. a trabajar.",
  "en el camarín se entiende. afuera, ruido."
];
/* texto sin sentido: muy corto, sin vocales o sin ninguna palabra de verdad */
function textoSinSentido(txt){
  const t=String(txt||"").toLowerCase().replace(/[@#]\S+/g," ").replace(/[^a-záéíóúñü\s]/g," ").trim();
  if(t.length<4) return true;
  const pal=t.split(/\s+/).filter(w=>w.length>=3 && /[aeiouáéíóú]/.test(w));
  return pal.length===0;
}
function responderHilo(t, txtYo){
  if(!t) return [];
  t.hilo=t.hilo||[];
  const yo=(txtYo||"").toLowerCase();
  const club=(E&&E.clubNombre)||"el club";
  const n=typeof ri==="function"?ri(4,6):4;
  const out=[];
  const pick=function(arr){ return (typeof elige==="function")?elige(arr):arr[Math.floor(Math.random()*arr.length)]; };
  const h=(typeof HANDLES_HINCHA!=="undefined")?HANDLES_HINCHA:["@hincha_de_ley"];
  /* 7.9055 · si escribiste algo sin sentido ("cf"), la gente no te contesta como si fuera un comunicado */
  if(textoSinSentido(txtYo)){
    const who=(typeof REDES_PEST!=="undefined"&&REDES_PEST==="club")?"la cuenta oficial":"el dt";
    const conf=["¿"+String(txtYo||"").trim().slice(0,12)+"? ¿se le cayó el celu a "+who+"?","jajaja "+who+" escribiendo con el codo","hackearon a "+who+" o qué 😂","¿mensaje en clave? no entendí nada","screenshot antes que lo borre 📸"];
    const k=2+Math.floor(Math.random()*2);
    const ini=Math.floor(Math.random()*conf.length);
    for(let i=0;i<k;i++){ const item={autor:pick(h),texto:conf[(ini+i)%conf.length],fecha:"ahora",tipo:"hincha"}; t.hilo.push(item); t.replies=(t.replies||0)+1; out.push(item); }
    return out;
  }
  const p=(typeof HANDLES_PRENSA!=="undefined")?HANDLES_PRENSA:["@RadioGolAM"];
  for(let i=0;i<n;i++){
    let autor, texto, tipo="hincha";
    if(i===0 && /ganar|título|estrella|me voy/.test(yo)){
      autor=pick(p); tipo="prensa";
      texto="el dt prometió en público. queda registrado.";
    } else if(i===n-1 && Math.random()<0.45){
      autor="@cuenta_troll"; tipo="hincha"; texto=pick(PLOP_RESP_TROLL);
    } else if(i===1 && Math.random()<0.35){
      autor=(typeof handleJugador==="function")?handleJugador():"@jugador_oficial";
      tipo="jugador"; texto=pick(PLOP_RESP_JUG);
    } else if(Math.random()<0.25){
      autor=pick(p); tipo="prensa"; texto=pick(PLOP_RESP_PRENSA);
    } else {
      autor=pick(h); texto=pick(PLOP_RESP_HINCHA);
    }
    texto=String(texto).replace(/\{CLUB\}/g,club);
    const item={autor:autor,texto:texto,fecha:"ahora",tipo:tipo};
    t.hilo.push(item);
    t.replies=(t.replies||0)+1;
    out.push(item);
  }
  return out;
}
function responderAlPostPropio(item, txt){
  if(!item) return;
  responderHilo(item, txt||item.texto||"");
}
/* 6.11 · convierte un recuerdo (2ª persona) en algo que la gente comenta (3ª persona) */
function memoriaEn3a(txt){
  let t=" "+txt;
  const map={ganaste:"ganó",perdiste:"perdió",goleaste:"goleó",vendiste:"vendió",prometiste:"prometió",
    saliste:"salió",levantaste:"levantó",reposteaste:"reposteó",moviste:"movió",forzaste:"forzó",
    metiste:"metió"};
  Object.keys(map).forEach(k=>{ t=t.replace(new RegExp("\\b"+k+"\\b","g"),map[k]); });
  t=t.replace(/\bte golearon\b/g,"lo golearon").replace(/\bte hiciste\b/g,"se hizo").replace(/\bte cobra\b/g,"le cobra");
  t=t.trim();
  return "el DT "+t;
}
/* un tweet que cita un hecho REAL de tu historia (memoria) */
function tweetDesdeMemoria(){
  if(typeof memoriaReciente!=="function") return null;
  const hechos=memoriaReciente(m=>(m.usado||0)<3, 8);
  if(!hechos.length) return null;
  const m=elige(hechos); m.usado=(m.usado||0)+1;
  const frase=memoriaEn3a(m.txt);
  if(m.tono==="bueno"){
    return postProc(hinchaAlAzar(),"hincha",elige([
      "Todavía me acuerdo cuando "+frase+". Grande 🙌",
      "El que dude que se acuerde: "+frase+" 💙",
      "Momentos que no se olvidan: "+frase+"."]),"bueno");
  }
  if(m.tono==="malo"||m.tono==="riesgo"){
    return postProc(elige(["@bancado_de_sillon","@el_verdadero_hincha","@memoria_de_hincha","@critico_del_club"]),"hincha",elige([
      "Nadie olvida que "+frase+". Ojo con eso 👀",
      "El hincha tiene memoria: "+frase+".",
      "Todavía duele que "+frase+"."]),"malo");
  }
  return postProc(elige(HANDLES_PRENSA),"prensa","Se sigue comentando que "+frase+".","neutro");
}
/* 7.9162 · la cuenta de un hincha de tu club: sale de su ficha (data-gente.js); en Argentina, de data-plop-equipo.js */
function handleHinchaDeClub(){ return genteDelClub()||"@hincha_de_ley"; }
/* 6.19 · SOLO hechos que existen AHORA en el save (no un banco 2010) */
function actualidadRedes(){
  const a={ club:(E&&E.clubNombre)||"el club", anio:E&&E.anio, modo:E&&E.modo };
  const prox=(typeof proximoPartido==="function")?proximoPartido():null;
  if(prox){ a.rival=prox.rivalNombre; a.sede=prox.sede; a.local=prox.local; }
  const ult=(E&&E.idx>0)?E.calendario[E.idx-1]:null;
  if(ult&&ult.jugado){ a.ultRival=ult.rivalNombre; a.ultGF=ult.gf; a.ultGC=ult.gc; a.ultLocal=ult.local;
    if(ult.goleadores&&ult.goleadores.length) a.goleador=elige(ult.goleadores); }
  const vent=((E&&E.memoria)||[]).filter(m=>m.tipo==="venta"&&m.anio===E.anio&&(E.idx-(m.idx||0))<=2).pop();
  if(vent&&vent.quien) a.vendido=vent.quien;
  const les=((E&&E.plantel)||[]).filter(j=>!j.vendido&&j.lesion>0);
  if(les.length){ const l=elige(les); a.lesionado=l.n; a.lesionadoPos=l.pos; }
  if(E&&E.temporada&&E.temporada.pj>0&&typeof posicionEnTabla==="function"){ a.pos=posicionEnTabla(); a.pts=E.temporada.pts; a.fecha=E.temporada.pj; }
  if(E&&E.barra){ if(E.barra.roto) a.pactoRoto=true;
    else { const vig=(E.barra.pactos||[]).filter(p=>!p.roto); if(vig.length&&(E.idx-(vig[vig.length-1].idx||0))<=3) a.pacto=vig[vig.length-1].resumen; } }
  return a;
}
/* 6.19 · genera un tuit a partir de un hecho real; el fresco (venta/resultado/lesión) manda */
function tuitDesdeActualidad(){
  const a=actualidadRedes(), c=[];
  if(a.ultGF!=null&&Math.random()<0.4){   /* 7.9162 · con la voz de tu club */
    const que=a.ultGF>a.ultGC?"gana":(a.ultGF<a.ultGC?"pierde":"empata"), p=publicarGente(que,{yo:a.ultGF,otro:a.ultGC,rival:a.ultRival,local:a.ultLocal,gol:a.goleador},que==="gana"?"bueno":(que==="pierde"?"malo":"neutro")); if(p) return p;
  }
  if(a.ultGF!=null){
    const m=a.ultGF+"-"+a.ultGC, viz=a.ultLocal?" en casa":" de visita";
    if(a.ultGF>a.ultGC) c.push({f:1,tono:"bueno",tipo:"hincha",x:elige([
      m+" a "+a.ultRival+viz+". Así da gusto 💪",
      "Ganamos "+m+" a "+a.ultRival+". "+(a.goleador?"Grande "+a.goleador+" 🔥":"A seguir.")])});
    else if(a.ultGF===a.ultGC) c.push({f:1,tono:"malo",tipo:"hincha",x:"Otro "+m+" con "+a.ultRival+". Nos falta gol, siempre lo mismo."});
    else c.push({f:1,tono:"malo",tipo:"hincha",x:elige([
      m+" con "+a.ultRival+(a.ultLocal?" y de local":", de visita")+". Así no se juega.",
      "Perder "+m+" con "+a.ultRival+"... esto ya cansa 😤"])});
  }
  if(a.vendido) c.push({f:1,tono:"malo",tipo:"hincha",x:elige([
    "Se va "+a.vendido+". Plata lista, el equipo más pobre. Gracias "+a.club+".",
    a.vendido+" afuera. ¿Con quién jugamos ahora? 🤦"])});
  if(a.lesionado) c.push({f:1,tono:"neutro",tipo:"hincha",x:a.lesionado+" no llega. ¿Y ahora quién juega de "+({ARQ:"arquero",DEF:"defensa",VOL:"volante",DEL:"delantero"}[a.lesionadoPos]||"eso")+"?"});
  if(a.rival) c.push({f:0,tono:"neutro",tipo:"prensa",x:elige([
    "El finde es "+a.rival+" en "+a.sede+". "+(a.goleador?"Si no aparece "+a.goleador+", esto es otro 0-0.":"Partido bravo."),
    a.club+" va con "+a.rival+" en "+a.sede+". A ver con qué cara se planta."])});
  if(a.pts!=null) c.push({f:0,tono:"malo",tipo:"hincha",x:"Fecha "+a.fecha+", "+a.pts+" pts, "+ordinal(a.pos)+". Esto ya no es proyecto."});
  if(a.pactoRoto) c.push({f:1,tono:"malo",tipo:"hincha",x:"La mesa era clara y la rompieron. Con la barra no se juega. 🚩"});
  else if(a.pacto) c.push({f:1,tono:"neutro",tipo:"hincha",x:"La barra acordó "+a.pacto+". Ahora que la dirigencia cumpla."});
  if(!c.length) return null;
  const frescos=c.filter(x=>x.f), pool=(frescos.length&&Math.random()<0.75)?frescos:c;
  const pick=elige(pool);
  const handle=pick.tipo==="prensa"?elige(HANDLES_PRENSA):(Math.random()<0.5?handleHinchaDeClub():hinchaAlAzar());
  /* anti-repetición: no repetir el texto del último post */
  if(E&&E.timeline&&E.timeline[0]&&E.timeline[0].texto===pick.x) return null;
  return postProc(handle, pick.tipo, pick.x, pick.tono);
}
/* un post de "bot" para que el feed se mueva solo, como Twitter */
function botPost(){
  const part=typeof proximoPartido==="function"?proximoPartido():null;
  const riv=part?part.rivalNombre:"el próximo rival";
  /* 6.19 · el hecho FRESCO del save manda (venta, resultado, lesión, previa, tabla) */
  const fresco=(typeof tuitDesdeActualidad==="function")?tuitDesdeActualidad():null;
  if(fresco) return fresco;
  /* memoria al 40% cuando no hay hecho fresco */
  if(Math.random()<0.4){ const m=tweetDesdeMemoria(); if(m) return m; }
  /* relleno estático (máx ~20%): solo si no hubo fresco ni memoria */
  const dados=[
    ()=>publicarGente("semana",null,"neutro",elige(TWEETS_HINCHA).x),
    ()=>postProc(elige(HANDLES_PRENSA),"prensa",elige([
        "Rumores de mercado en "+((E&&E.clubNombre)||"el club")+". Seguimos de cerca.",
        "El plantel entrena pensando en "+riv+".",
        "Se habla de cambios en la formación para el finde.",
        "La tabla aprieta y cada punto vale oro."]),"neutro"),
    ()=>publicarRival(elige([
        "Los vamos a pasar por arriba 😎","Puro humo el rival de la fecha.","Acá se viene a sufrir, avisados están."])),
    ()=>publicarGente("semana",null,"neutro",elige(TWEETS_HINCHA).x),
    ()=>{ const ho=elige(TWEETS_HOSTIL); return postProc(elige(["@bancado_de_sillon","@el_verdadero_hincha","@critico_del_club"]),"hincha",ho.x,"malo"); }
  ];
  return elige(dados)();
}

/* ---------- reacciones con contexto ---------- */
function redesReaccion(tipo,data){
  if(!E) return;
  data=data||{}; pulsoHecho(tipo,data);

  if(tipo==="partido"){
    const dif=(data.yo||0)-(data.otro||0);
    const rival=data.rival||"el rival";
    if(dif>0){
      const frasesH=[
        "¡GRANDE! "+data.yo+"-"+data.otro+". Así se juega, con huevos 💪",
        "Victoria trabajada. El pueblo lo siente ❤️",
        "Le ganamos a "+rival+" y se notó la jerarquía. ¡ARRIBA!",
        "Tres puntos de oro. Ahora a pensar en el próximo.",
        "Esto es del club. Nadie regala nada y lo sacamos igual."
      ];
      publicarGente("gana",data,"bueno",elige(frasesH));
      if(Math.random()<0.5) publicarGente("gana",data,"bueno");
      if(dif>=3){
        const pr=cuentaPrensa();
        postProc(pr.h,"prensa",
          pr.linea<0
            ?"Goleada "+data.yo+"-"+data.otro+" ante "+rival+". No se emocionen: esto no tapa el resto."
            :"Goleada contundente: "+data.yo+"-"+data.otro+" ante "+rival+". El equipo se afirma.",
          pr.linea<0?"neutro":"bueno");
        postProc(handleJugador(),"jugador",elige([
          "Feliz por el triunfo del grupo. Seguimos 👊",
          "Buen trabajo de todos. A disfrutar un rato y después a pensar en lo que viene."
        ]),"bueno");
      } else if(dif===1){
        postProc(elige(HANDLES_PRENSA),"prensa",
          elige(["Victoria ajustada ante "+rival+" ("+data.yo+"-"+data.otro+"). Sufrió, pero sumó.",
            E.clubNombre+" ganó "+data.yo+"-"+data.otro+" a "+rival+" y terminó pidiendo la hora.",
            "Tres puntos para "+E.clubNombre+": "+data.yo+"-"+data.otro+" a "+rival+". El juego queda para otra conversación.",
            data.yo+"-"+data.otro+" a "+rival+". No sobró nada, pero la tabla no pregunta cómo."]),
          "neutro");
      }
      moverSeguidores(ri(180,1100)+dif*280);
    } else if(dif<0){
      const frasesM=[
        "Otra vez lo mismo... 😡 La gente se cansa.",
        "Así no, muchachos. Faltó actitud contra "+rival+".",
        "Un papelón. ¿Hasta cuándo vamos a apoyar esto?",
        "Perdimos bien feo. El vestuario tiene que mirarse a la cara.",
        "La hinchada bancó y el equipo no respondió. Duele."
      ];
      publicarGente("pierde",data,"malo",elige(frasesM));
      if(Math.random()<0.5) publicarGente("pierde",data,"malo");
      postProc(elige(HANDLES_PRENSA),"prensa",
        elige(["Derrota ante "+rival+" ("+data.otro+"-"+data.yo+") que enciende las alarmas en el entorno.",
          rival+" le ganó "+data.otro+"-"+data.yo+" a "+E.clubNombre+". La semana parte cuesta arriba.",
          "Cayó "+E.clubNombre+": "+data.otro+"-"+data.yo+" ante "+rival+". La conferencia duró menos que el calentamiento.",
          data.otro+"-"+data.yo+". "+rival+" hizo lo justo y le alcanzó. Mañana se habla de nombres propios.",
          "Final. "+rival+" "+data.otro+", "+E.clubNombre+" "+data.yo+". Hubo pifias desde la galería al salir."]),
        "malo");
      if(Math.abs(dif)>=3){
        postProc(hinchaAlAzar(),"hincha","Esto ya no es casualidad. Hay que cambiar algo ya.","malo");
      }
      moverSeguidores(-ri(120,900));
    } else {
      publicarGente("empata",data,"neutro",elige([
        "Empate tibio. Faltó profundidad.",
        "Un punto que sabe a poco. Había que ganar.",
        "Empatamos con "+rival+". Ni fu ni fa."
      ]));
      moverSeguidores(ri(-80,220));
    }
    return;
  }

  if(tipo==="desfalco"){
    const monto=data.monto;
    const cifra=(typeof plata==="function"&&monto)?plata(monto):"plata del club";
    postProc(elige(HANDLES_PRENSA),"prensa",
      "Auditoría en "+(E.clubNombre||"el club")+": hay irregularidades en tesorería por "+cifra+". El entorno pide explicaciones.","malo");
    postProc(hinchaAlAzar(),"hincha",elige([
      "¿Se llevaron la plata del club? Si es cierto, que se vayan TODOS.",
      "Esto no es un rumor de camarín. Si desviaron fondos, la hinchada no perdona.",
      "Dirigencia ladrona. Queremos nombres y queremos la plata de vuelta."
    ]),"malo");
    moverSeguidores(-ri(400,1800));
    return;
  }

  if(tipo==="ficha"){
    postProc(hinchaAlAzar(),"hincha",elige([
      "¡Bienvenido "+data.n+"! Ojalá rompa todo 🙌",
      data.n+" llega con ganas. A apoyarlo desde el primer día.",
      "Nuevo refuerzo: "+data.n+". Que se ponga la camiseta de verdad."
    ]),"bueno");
    postProc(handleJugador(),"jugador",elige([
      "Contento con la llegada de "+data.n+". Suma al grupo 👊",
      "Bienvenido al vestuario, "+data.n+". Acá se trabaja en serio."
    ]),"bueno");
    if(ri(0,1)){
      postProc(elige(HANDLES_PRENSA),"prensa",
        "El club oficializó a "+data.n+". Operación que apunta a reforzar el plantel de cara a lo que viene.",
        "neutro");
    }
    moverSeguidores(ri(280,1600));
    return;
  }

  if(tipo==="venta"){
    /* Variedad real: no siempre amurrado.
       data.flash = remate de urgencia
       data.ref   = ídolo/capitán
       data.edad / data.nivel opcionales
    */
    const n=data.n||"el jugador";
    const esFlash=!!data.flash;
    const esRef=!!data.ref;
    const roll=Math.random();

    if(esFlash){
      // remate: casi siempre malo, pero con matices
      if(esRef){
        postProc(hinchaAlAzar(),"hincha",elige([
          "¿Cómo van a rematar así a "+n+"?? Vergüenza dirigencial 🤬",
          "Vender a un referente de urgencia es no entender nada del club.",
          n+" se va por dos mangos. La historia no lo va a olvidar."
        ]),"malo");
        moverSeguidores(-ri(500,1800));
      } else {
        postProc(hinchaAlAzar(),"hincha",elige([
          "Remate de "+n+". Plata rápida, pero se nota el apuro.",
          "Se fue "+n+" a precio de liquidación. Ojalá sirva para ordenar la casa."
        ]),"malo");
        postProc(elige(HANDLES_PRENSA),"prensa",
          n+" salió en operación de urgencia. El club priorizó caja por sobre valor de mercado.",
          "neutro");
        moverSeguidores(-ri(150,700));
      }
    } else if(esRef){
      // referente vendido "bien": reacción mixta
      if(roll<0.45){
        postProc(hinchaAlAzar(),"hincha",elige([
          "Se va "+n+". Duele, pero si la plata es seria y el club se fortalece, se entiende.",
          n+" dio todo. Ojalá le vaya bien... y que el club no se equivoque con el reemplazo."
        ]),"neutro");
        postProc(elige(HANDLES_PRENSA),"prensa",
          "Salida de un referente: "+n+" cambia de club. Operación que genera debate en el entorno.",
          "neutro");
        moverSeguidores(-ri(200,900));
      } else {
        postProc(hinchaAlAzar(),"hincha",elige([
          "No puedo creer que dejen ir a "+n+". Esto es una traición a la historia del club.",
          "Primero los ídolos, después los dirigentes. Así siempre."
        ]),"malo");
        moverSeguidores(-ri(400,1400));
      }
    } else {
      // jugador normal: mayoría neutra/positiva de caja
      if(roll<0.55){
        postProc(elige(HANDLES_PRENSA),"prensa",
          n+" deja el club. Operación que ayuda a la caja y abre espacio en el plantel.",
          "neutro");
        if(ri(0,1)){
          postProc(hinchaAlAzar(),"hincha",elige([
            "Se fue "+n+". No era intocable. A mirar para adelante.",
            "Buena venta si la plata vuelve al plantel. Hay que ser fríos a veces."
          ]),"neutro");
        }
        moverSeguidores(ri(-80,350));
      } else if(roll<0.8){
        postProc(hinchaAlAzar(),"hincha",
          "Se va "+n+". Ojalá el club sepa reinvertir, porque si no es más de lo mismo.",
          "neutro");
        moverSeguidores(ri(-150,200));
      } else {
        postProc(hinchaAlAzar(),"hincha",
          "Otra salida más. El plantel se desarma y después nos piden paciencia.",
          "malo");
        moverSeguidores(-ri(100,500));
      }
    }
    return;
  }

  if(tipo==="precio"){
    if(data.ratio>1.35){
      postProc(hinchaAlAzar(),"hincha",elige([
        "Suben las entradas otra vez y el fútbol lo paga el hincha de siempre 😤",
        "Precios de marquesina para un equipo que todavía no demuestra. Así no se llena."
      ]),"malo");
      moverSeguidores(-ri(60,320));
    } else if(data.ratio<0.82){
      postProc(hinchaAlAzar(),"hincha",elige([
        "Entradas populares, así se llena la cancha 👏",
        "Buen gesto de la dirigencia con los precios. El pueblo responde."
      ]),"bueno");
      moverSeguidores(ri(120,550));
    }
    return;
  }
}

/* campañas del Community Manager (requiere E.staff.cm) */
function campanaCM(tipo){
  if(!E.staff||!E.staff.cm){
    if(typeof aviso==="function") aviso("Primero contrata un Community Manager (Finanzas)");
    return;
  }
  if(tipo==="humo"){
    aplicarEfectos({hinchada:6,moral:2});
    aplicarRep({credibilidad:-3});
    moverSeguidores(ri(600,2600));
    postProc(handleClub(),"club",elige([
      "El club más grande. Vamos por todo, familia.",
      "Historia, gloria y futuro. Esto es "+(E.clubNombre||"el club")+" 💪",
      "Nadie nos calla. Orgullo de vestir estos colores."
    ]),"bueno");
    notificar({t:"Campaña de humo",tipo:"neutro",
      d:"El CM encendió a la gente (+hinchada, +seguidores) a costa de algo de credibilidad si después no acompañan los resultados.",
      bandeja:false});
  } else {
    aplicarRep({credibilidad:6,publica:2});
    aplicarGrupos({prensa:5});
    moverSeguidores(ri(-100,300));
    postProc(handleClub(),"club",
      "Comunicado oficial: el club informa con transparencia sobre su situación institucional.",
      "neutro");
    notificar({t:"Comunicado oficial",tipo:"neutro",
      d:"El CM emitió un comunicado serio: suma credibilidad y ordena el mensaje.",
      bandeja:false});
  }
  guardar();
}

/* ingreso anual por seguidores (sponsor digital), solo si hay CM */
function ingresoDigital(){
  return (E.staff&&E.staff.cm)?Math.round((E.seguidores||0)*0.02):0;
}

/* ============================================================
   5.0 · Bloque 3 — Ticker EN VIVO durante el partido (FutbolGram)
   Se llama por cada tick del partido; empuja posts cortos a
   P.ticker (feed local del partido). No toca E.timeline.
   ============================================================ */
function tickerPost(P, ev){
  if(!P || !ev) return;
  P.ticker=P.ticker||[];
  const m=ev.min||P.min||0;
  const club=(typeof E!=="undefined"&&E.clubNombre)?E.clubNombre:"el club";
  const rival=(P.part&&P.part.rivalNombre)||"el rival";
  let autor=hinchaAlAzar(), texto=null, tono="neutro";
  switch(ev.tipo){
    case "gol":{
      autor=hinchaAlAzar(); tono="bueno";
      const gd=(P.golesDetalle||[]).filter(g=>g.propio); const aut=gd.length?gd[gd.length-1].quien:null;
      const [y1,o1]=(typeof miMarcador==="function")?miMarcador(P):[0,0];
      texto=aut?elige(["¡GOOOL de "+aut+"! "+m+"' 🔥🔥","¡LA METIÓ "+aut+"! "+m+"', vamos carajo 💪","Golazo de "+aut+", "+m+"' ⚽ ("+y1+"-"+o1+")","¡ARRIBA! "+aut+" la clavó, "+m+"' ❤️"])
        :elige(["¡GOOOOL NUESTRO! "+m+"' 🔥🔥","¡LA METIÓ! "+m+"', vamos carajo 💪","Golazo. Se grita con todo, "+m+"' ⚽"]); break; }
    case "golRival":{
      autor=hinchaAlAzar(); tono="malo";
      const gd=(P.golesDetalle||[]).filter(g=>!g.propio); const aut=gd.length?gd[gd.length-1].quien:null;
      texto=elige(["Nos hicieron gol"+(aut?" ("+aut+")":"")+"... "+m+"' 😩","Uh no, gol de "+rival+". A despertar, "+m+"'.","Otra vez mal parados atrás, "+m+"' 😡","Gol de "+rival+". Duele, "+m+"'."]); break; }
    case "penal":
      autor=elige(HANDLES_PRENSA); tono="bueno";
      texto="🚨 ¡PENAL para "+club+" en el "+m+"'! El VAR lo mira con lupa…"; break;
    case "penalRival":
      autor=elige(HANDLES_PRENSA); tono="malo";
      texto="🚨 Penal en contra, "+m+"'. Polémico: la banca protesta y las redes explotan."; break;
    case "tiroLibre":
      autor=hinchaAlAzar(); tono="neutro";
      texto="Tiro libre peligrosísimo, "+m+"'. A meterla de una 🙏"; break;
    case "tarjeta":
      autor=elige(HANDLES_PRENSA); tono="neutro";
      texto="🟨 Amarilla en el "+m+"'. Ojo con la próxima."; break;
    case "roja":
      autor=hinchaAlAzar(); tono="malo";
      texto=elige(["🟥 Roja para "+(ev.quien||"uno de los nuestros")+", "+m+"'. Con diez hay que morder.","¡Cómo te vas a hacer echar así, "+(ev.quien||"hermano")+"! "+m+"' 🤦","Diez contra once desde el "+m+"'. A sufrir."]); break;
    case "rojaRival":
      autor=hinchaAlAzar(); tono="bueno";
      texto=elige(["🟥 ¡Se quedaron con uno menos! "+m+"'. Ahora o nunca.","Roja para "+(ev.quien||"uno de ellos")+", "+m+"'. No la vayan a embarrar ahora.","Con uno más hay que ganarlo sí o sí. "+m+"'"]); break;
    case "tarjetaRival":
      if(Math.random()<0.5){ autor=hinchaAlAzar(); texto="🟨 Amarilla para "+(ev.quien||"uno de ellos")+", "+m+"'. Encárenlo a ese."; } break;
    case "cambioRival":
      autor=elige(HANDLES_PRENSA); texto="🔄 "+(ev.entra?"Entra "+ev.entra+" en "+rival+", "+m+"'.":rival+" cambia el plan, "+m+"'.")+(ev.plan==="ataca"?" Van a buscarlo.":(ev.plan==="cierra"?" Se meten atrás.":"")); break;
    case "lesion":
      autor=hinchaAlAzar(); tono="malo";
      texto="Uno quedó tirado en el "+m+"'… ojalá no sea grave 🤕"; break;
    case "chance":
      if(Math.random()<0.45){ autor=hinchaAlAzar(); texto="¡UHHH la que se perdió! "+m+"' 😱"; tono="neutro"; }
      break;
    case "polemica":
      autor=elige(HANDLES_PRENSA); texto="📺 Repiten la jugada del "+m+"'… el árbitro ya es tendencia."; tono="neutro"; break;
    case "varCheck":
      autor=elige(HANDLES_PRENSA); tono="neutro";
      texto="📺 VAR en el "+m+"'. El juez se va al monitor y el estadio se queda mudo."; break;
    case "corner":
      if(ev.aFavor!==false && Math.random()<0.55){
        autor=hinchaAlAzar(); tono="neutro";
        texto="Córner nuestro, "+m+"'. A meterla de cabeza 🙏";
      }
      break;
    case "prorroga":
      autor=elige(HANDLES_PRENSA); tono="neutro";
      texto="⏱️ Empate. Hay alargue. Treinta minutos más y el corazón en la boca."; break;
    case "prorrogaHT":
      autor=hinchaAlAzar(); tono="neutro";
      texto="Descanso de la prórroga. Todavía no se define. 😬"; break;
    case "tanda":
      autor=elige(HANDLES_PRENSA); tono="neutro";
      texto="🚨 Tanda de penales. Que no le tiemble el pie."; break;
    default: return;
  }
  if(!texto) return;
  tickerPon(P,{m:m, autor:autor, texto:texto, tono:tono, tipo:/^gol/.test(ev.tipo)?"gol":undefined});
}
/* 6.36 · tuits que reaccionan al MOMENTO (marcador, tensión, tiempo), no a la jugada.
   Se llaman de a ratos desde el loop: hacen sentir FutbolGram vivo. */
/* 7.9055 · Plop en vivo con utilidad: análisis con números reales y encuestas que dicen qué pide la gente.
   Uno a los 30', otro a los 60' y otro a los 80' (antes el análisis casi nunca salía). */
function tickerAnalisis(P){
  if(!P||!P.ticker) return false;
  const m=P.min||0, marca=[30,60,80].find(x=>m>=x && !(P._anal||{})[x]);
  if(!marca) return false;
  P._anal=P._anal||{}; P._anal[marca]=true;
  const s=P.stats||{}, pos=Math.round((s.pos||0.5)*100);
  const dom=(P.dom||[]).slice(-6), dv=dom.length?dom.reduce((a,x)=>a+x.v,0)/dom.length:0;
  const [yo,otro]=(typeof miMarcador==="function")?miMarcador(P):[P.gl,P.gv];
  const lectura=dv>0.15?"el partido es tuyo, falta la puntada":(dv<-0.15?"te están llevando por delante":"está parejo, lo gana el que se equivoque menos");
  const txt="📊 "+m+"': posesión "+pos+"% · remates "+(s.remMio||0)+"-"+(s.remRiv||0)+" · al arco "+(s.arcMio||0)+"-"+(s.arcRiv||0)+". Lectura: "+lectura+".";
  tickerPon(P,{m:m, autor:"@datofutbol_cl", texto:txt, tono:"neutro", tipo:"dato"});
  const dif=yo-otro;
  const preg=dif<0?"¿Cambio ofensivo YA?":(dif>0?"¿Cerrar el partido o ir por otro?":"¿Arriesgar o esperar el error?");
  const si=Math.round(clamp(50+(dif<0?18:(dif>0?-12:0))+(dv<0?8:-4)+ri(-6,6),20,85));
  tickerPon(P,{m:m, autor:hinchaAlAzar(), texto:"🗳 Encuesta: "+preg+" Sí "+si+"% · No "+(100-si)+"%", tono:"neutro"});
  return true;
}
function tickerAmbiente(P){
  if(!P||!P.ticker) return;
  if(tickerAnalisis(P)) return;
  const [yo,otro]=(typeof miMarcador==="function")?miMarcador(P):[P.gl,P.gv];
  const dif=yo-otro, m=P.min||0, rival=(P.part&&P.part.rivalNombre)||"el rival";
  let ops=[];
  if(m>=80){
    if(dif>0) ops=["Aguanta esto corazón mío, "+m+"' 😰","QUE SE TERMINE YA, "+m+"' 🙏","Ganando y sufriendo como siempre 😅 "+m+"'","No mires el reloj, no mires el reloj… "+m+"'"];
    else if(dif<0) ops=["Se nos va el partido, "+m+"' 😔","Última bala, todos arriba "+m+"'","No puede ser, reaccionen "+m+"' 😡","Regalamos otra vez, "+m+"'…"];
    else ops=["Un gol lo cambia todo, "+m+"' 👀","Empate y a no volverse loco, "+m+"'","Cualquiera lo gana, "+m+"' 🫣"];
  } else if(m>=25 && m<=65){
    if(dif===0) ops=["Partido trabado, cero que ver "+m+"' 😴","Alguien que invente algo, "+m+"'","Se juega todo en el medio, "+m+"'","Falta un enganche que la piense, "+m+"'"];
    else if(dif>0) ops=["Vamos ganando pero hay que cerrarlo, "+m+"'","Dominamos, falta la sentencia "+m+"'","Cuando queremos, jugamos lindo 😍 "+m+"'"];
    else ops=["Nos pasan por arriba, "+m+"' 😤","El técnico tiene que mover algo YA, "+m+"'","Contra "+rival+" siempre lo mismo, "+m+"'"];
  } else return;
  /* 7.9056 · cada mensaje lleva hacia dónde empuja (el panel de decisiones marca los últimos del chat) */
  const dir=dif<0?"ataque":((dif>0&&m>=70)?"aguantar":"equilibrio");
  tickerPon(P,{m:m, autor:hinchaAlAzar(), texto:elige(ops), tono:dif>0?"bueno":(dif<0?"malo":"neutro"), dir:dir});
}
/* 7.9071 · el chat en vivo guarda todo el partido (antes se cortaba a 18) */
const TICKER_MAX=150;
/* charla suelta: jugadores con nombre, la hinchada rival, el árbitro, el clima, la cancha.
   Para que el chat no se muera entre jugada y jugada (pedido del autor: "quedó fome"). */
function tickerCharla(P){
  if(!P) return null;
  P.ticker=P.ticker||[];
  const m=P.min||0, once=(P.once||[]).filter(j=>j&&j.n), j=once.length?elige(once).n.split(" ").slice(-1)[0]:"el diez";
  const riv=(P.part&&P.part.rivalNombre)||"el rival", sede=(P.part&&P.part.sede)||"la cancha";
  const [yo,otro]=(typeof miMarcador==="function")?miMarcador(P):[P.gl||0,P.gv||0];
  const cl=(typeof CLIMAS!=="undefined"&&P.part&&CLIMAS[P.part.clima])||null;
  const pool=[
    {a:"hincha",t:j+" está en otra, hoy no la toca "+m+"'",tono:"malo"},
    {a:"hincha",t:"Hoy "+j+" está intratable, denle la pelota a él",tono:"bueno"},
    {a:"hincha",t:"¿Alguien le avisó a "+j+" que empezó el partido? "+m+"'",tono:"malo"},
    {a:"hincha",t:"Que "+j+" le pegue de lejos, el arquero está adelantado",tono:"neutro"},
    {a:"rival",t:"Tranquilos, que "+riv+" ya les llega "+m+"'",tono:"malo"},
    {a:"rival",t:"Juegan con doce, el árbitro es de ustedes 🙄",tono:"malo"},
    {a:"rival",t:"Qué nervios tienen, jajaja, "+m+"'",tono:"malo"},
    {a:"hincha",t:"El árbitro no cobra nada para acá, "+m+"'",tono:"malo"},
    {a:"hincha",t:"Mi abuela patea mejor esos córners",tono:"neutro"},
    {a:"hincha",t:"Estoy en "+sede+" y se escucha a la barra desde la entrada",tono:"bueno"},
    {a:"prensa",t:"Desde "+sede+": "+(yo===otro?"partido de dientes apretados":(yo>otro?"el local se encuentra cómodo":"hay murmullo en la tribuna"))+", "+m+"'",tono:"neutro"},
    {a:"hincha",t:"El carrito del maní pasó tres veces y todavía no pasa nada en la cancha",tono:"neutro"}
  ];
  if(cl) pool.push({a:"hincha",t:({lluvia:"Llueve a cántaros y la pelota no corre",calor:"Qué calor, los jugadores no dan más",frio:"Un frío de cagarse en la galería",viento:"Con este viento, cada centro es una lotería",despejado:"Tarde linda para ganar"})[P.part.clima]||"",tono:"neutro"});
  const ch=tocaChilensis()?fraseChilensis(yo>otro?["cancha","cancha+"]:(yo<otro?["cancha","cancha-"]:"cancha")):null; if(ch){ const it={m:m,autor:hinchaChilensis(),texto:ch,tono:yo>otro?"bueno":(yo<otro?"malo":"neutro"),chil:true}; tickerPon(P,it); P._ultChat=m; return it; }   /* 7.9166 */
  const usados=P.ticker.slice(0,20).map(x=>x.texto);
  const libres=pool.filter(x=>x.t&&usados.indexOf(x.t)<0);
  const x=elige(libres.length?libres:pool);
  const autor=x.a==="prensa"?elige(HANDLES_PRENSA):(x.a==="rival"?cuentaRival(P.part)||"@hincha_"+String(riv).toLowerCase().replace(/[^a-z]/g,"").slice(0,10)+"_"+(10+(m%80)):hinchaAlAzar());
  const it={m:m, autor:autor, texto:x.t, tono:x.tono, rival:x.a==="rival"};
  tickerPon(P,it);
  P._ultChat=m;
  return it;
}
/* mensajes del chat en vivo que empujan una dirección (misma voz que el resto del chat).
   Grok puede sumar frases acá (pedido del autor): que se entiendan, sin decir la respuesta obvia. */
const PISTAS_CHAT={
  ataque:["Hay que meter otro de arriba, así no llegamos nunca","Menos toque para atrás y más pelotas al área","Si no arriesgamos ahora, ¿cuándo?","El nueve está solo allá arriba, mándenle gente","Con este ritmo no le hacemos cosquillas al arquero","El área está vacía y nosotros paseando atrás","Una al segundo palo y se acaba la historia","Si no llegamos, que llegue al menos el centro","El arquero de ellos está regalando el primer palo","Ya está: hay que vivir en el área de ellos","El nueve pide y nadie le tira el centro","Así no se gana: falta gente arriba","El lateral tiene toda la banda libre, que suba de una vez","Los volantes están jugando de memoria, hay que arriesgar el pase","Con un cambio de ritmo esto se abre","Ese quinto defensa rival sobra, hay que aprovechar el hueco","Menos vuelta y más pelota adentro del área"],
  aguantar:["Cierren esto, no regalen nada","Paren la pelota, que el rival se desespera","Un volante más atrás y a cuidar lo que hay","El que se apura ahora la caga, tranquilos atrás","Nada de salir jugando corto ahora","El empate nos sirve. Que se note","Cada pelota dividida es nuestra","Atrás firmes. Esto se cuida, no se adorna","Que no se enamoren del balón","Un error y se nos va el partido","Manden la pelota afuera si hay que mandarla afuera","No hay premio por jugar bonito ganando así","Cada córner en contra es un peligro que no necesitamos","El que quiera lucirse ahora, que se aguante las ganas","Achicar los espacios y que corra el reloj"],
  equilibrio:["Tranquilos, sin volverse locos, el gol llega","Paciencia, que el partido está para nosotros","Ni tan atrás ni tan adelante, que se juegue en el medio","Así está bien, falta afinar el último pase","Está parejo. El que se desespera, pierde","Un cambio de ritmo, no un cambio de plan","Que el medio no se parta en dos","Bien así: presionar sin dejar la espalda sola","No hace falta inventar. Está para nosotros","Que circule. El hueco aparece solo","Ninguna urgencia todavía, el partido recién empieza","Buen trámite. Que nadie se apure por las puras","La cancha está pareja, gana el que no se pone nervioso","Sin regalar nada pero sin dormirse tampoco","Esto se define en un detalle, no en un arrebato"],
  riesgo:["A todo o nada ya, no hay nada que perder","Todos arriba, hasta el arquero si hace falta","O entra ahora o nos vamos con las manos vacías","Que suba gente. El cero no le sirve a nadie","Último cuarto: el que no arriesga, ya perdió","Una más al área. Después vemos","Si nos empatan igual, que sea por intentar","No queda tiempo para pensarlo dos veces","Al ataque con todo, ya no hay nada que cuidar","Si se pierde, que sea yendo para adelante","Manden hasta al lesionado de la banca si hace falta","Esto se juega de una vez, no quedan vueltas"]
};
function tickerPista(P,dir){
  if(!P) return null;
  P.ticker=P.ticker||[];
  const pool=PISTAS_CHAT[dir]||PISTAS_CHAT.equilibrio;
  const usados=P.ticker.map(x=>x.texto);
  const libres=pool.filter(t=>usados.every(u=>u.indexOf(t)<0));
  const tarde=(P.min||0)>60, cabe=libres.filter(t=>!(tarde&&/reci[eé]n empieza|todav[ií]a/i.test(t)));   /* «el partido recién empieza» salía en el minuto 84 */
  const it={m:P.min||0, autor:hinchaAlAzar(), texto:elige(cabe.length?cabe:(libres.length?libres:pool)), tono:"neutro", dir:dir};
  tickerPon(P,it);
  return it;
}
/* los últimos 3 del chat que dicen qué hacer: 2 con lo que pide la mayoría y 1 que disiente */
function plopPistas(P,rec){
  if(!P) return [];
  P.ticker=P.ticker||[];
  let alineados=P.ticker.slice(0,8).filter(x=>x.dir===rec).length;
  while(alineados<2){ tickerPista(P,rec); alineados++; }
  const recientes=P.ticker.slice(0,8).filter(x=>x.dir);
  if(!recientes.some(x=>x.dir!==rec)){ const otros=Object.keys(PISTAS_CHAT).filter(k=>k!==rec&&k!=="riesgo"); tickerPista(P,elige(otros)); }
  const ult=P.ticker.slice(0,10).filter(x=>x.dir);
  const a=ult.filter(x=>x.dir===rec).slice(0,2), d=ult.filter(x=>x.dir!==rec).slice(0,1);
  const tres=a.concat(d).sort((x,y)=>P.ticker.indexOf(x)-P.ticker.indexOf(y));
  P.ticker.forEach(x=>{ x.pista=false; }); tres.forEach(x=>{ x.pista=true; });
  return tres;
}

/* ============================================================
   6.34 · Titulares de la liga para "Lo que pasó esta semana".
   Noticias RELEVANTES atadas al estado real: puntero de la tabla,
   goleada de la fecha, tu racha, el próximo rival, más una noticia
   posible del ambiente (estable dentro de la semana, por E.idx).
   ============================================================ */
function noticiaPosible(){
  const prox=(E.calendario&&E.calendario[E.idx])||null;
  const riv=prox?prox.rivalNombre:"el rival de turno";
  const pool=[
    {t:"🎙️ La previa ya calienta",d:"En los programas deportivos no hablan de otra cosa que del partido con "+riv+"."},
    {t:"🧑‍⚖️ Designaron al árbitro",d:"La ANFP nombró la terna para la fecha. En los foros ya desconfían, como siempre."},
    {t:"💸 Rumores de mercado",d:"Suena que un club grande anda mirando jugadores de media tabla. Nada firmado, puro humo por ahora."},
    {t:"🌧️ Parte meteorológico",d:"Anuncian tiempo variable para el fin de semana. Las canchas del sur, complicadas."},
    {t:"📺 Cambian el horario",d:"La TV movió el horario de varios partidos para acomodar la transmisión. Los hinchas, reclamando."},
    {t:"🏥 Parte médico en la liga",d:"Varios equipos llegan con bajas por lesión a esta fecha. El calendario apretado pasa la cuenta."},
    {t:"🔥 Otro técnico en la cuerda floja",d:"En otro club la hinchada pide la cabeza del DT tras un mal arranque. El fútbol no perdona."}
  ];
  return pool[(((E.idx|0)+(parseInt(E.anio,10)||0))%pool.length+pool.length)%pool.length];
}
function titularesSemana(){
  const out=[];
  if(E.tabla && typeof posicionEnTabla==="function" && E.temporada && E.temporada.pj>0){
    const arr=Object.keys(E.tabla).map(id=>({id:id,pts:E.tabla[id].pts||0})).sort((a,b)=>b.pts-a.pts);
    const lider=arr[0]&&(typeof CLUB_POR_ID!=="undefined")?CLUB_POR_ID[arr[0].id]:null;
    if(arr[0]) out.push({t:"📊 "+(lider?(lider.n||lider.c):"El puntero")+" manda la tabla",
      d:"Arriba con "+arr[0].pts+" puntos. Tú vas "+ordinal(posicionEnTabla())+"."});
  }
  if(E.ultimaFecha && E.ultimaFecha.length){
    const g=E.ultimaFecha.slice().sort((a,b)=>Math.abs(b.ga-b.gb)-Math.abs(a.ga-a.gb))[0];
    if(g && Math.abs(g.ga-g.gb)>=3) out.push({t:"🥅 Goleada de la fecha",d:g.a+" "+g.ga+"-"+g.gb+" "+g.b+". Papelón para uno, fiesta para el otro."});
  }
  const sinGanar=(E.temporada&&E.temporada.sinGanar)||0;
  if(sinGanar>=3) out.push({t:"📉 Te miran de reojo",d:"Son "+sinGanar+" fechas sin ganar. La prensa ya cuenta los partidos que te quedan."});
  const prox=E.calendario&&E.calendario[E.idx];
  if(prox) out.push({t:"🗓️ Se viene "+prox.rivalNombre,d:(prox.local?"De local":"De visita")+" en "+prox.sede+". A preparar la semana."});
  out.push(noticiaPosible());
  return out;
}
