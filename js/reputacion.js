"use strict";
/* ============================================================
   FUTBOLINI 5.0 · reputacion.js  (Bloque 1 · Vida 2.0)
   Perfil del DT (avatar orbe estilo MSN/Vista), Vida Social,
   Tinder/parejas (pool diverso y respetuoso), lujos, dinero
   personal que se mueve y Dinastía con nombre heredado.
   Todo ficción de juego, tono chileno pícaro. Sin burla a nadie.
   ============================================================ */

function edadDT(){
  /* 7.9062 · edad con la fecha completa (cumpleaños incluido), no solo el año */
  const s=String((E.perfil&&E.perfil.nacimiento)||"1988-06-15");
  const y=parseInt(s.slice(0,4),10)||1988, m=parseInt(s.slice(5,7),10)||6, d=parseInt(s.slice(8,10),10)||15;
  const hoy=(typeof proximoPartido==="function"&&proximoPartido()&&proximoPartido().f)||{m:6,d:15};
  const antes=(hoy.m<m)||(hoy.m===m&&hoy.d<d);
  return Math.max(0, E.anio - y - (antes?1:0));
}
function apellidoDinastia(){
  const p=String((E.perfil&&E.perfil.nombre)||"DT").trim().split(/\s+/);
  return p.length>1?p[p.length-1]:"";
}
function relacionSucesor(gen){ return ["","fundador/a","hijo/a","nieto/a","bisnieto/a","tataranieto/a","chozno/a"][gen]||("generación "+gen); }
function romano(n){ const m=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]]; let r=""; for(let i=0;i<m.length;i++){ while(n>=m[i][0]){ r+=m[i][1]; n-=m[i][0]; } } return r; }
/* nombre heredado: Juan → Juan Jr. → Juan III → Juan IV … */
function nombreGeneracion(raiz,gen){ raiz=String(raiz||"DT").trim(); if(gen<=1) return raiz; if(gen===2) return raiz+" Jr."; return raiz+" "+romano(gen); }

/* dinero personal del DT: su sueldo del cargo (escala con prestigio y títulos) */
/* 7.9111 · el sueldo es del CONTRATO con el club, no tuyo: se fija al firmar (≈22 % de la planilla anual / 52).
   Antes era 8 M por semana para todos: en Segunda cobrabas casi lo mismo que en Colo-Colo, y al cambiar de club
   (tu vida ahora viaja contigo) el sueldo de un grande te seguía a la Segunda. */
function sueldoContratoDT(){
  if(!E) return 0;
  if(!E.contratoDT||E.contratoDT.club!==E.club){
    const pl=(typeof planillaAnualClub==="function")?planillaAnualClub(E):0;
    const s=pl>0?clamp(Math.round(pl*0.22/52*10)/10,0.4,18):8;
    E.contratoDT={club:E.club, anio:E.anio, sueldo:s};
  }
  return E.contratoDT.sueldo;
}
function ingresoPersonalSemanal(){
  if(!E.personal) return 0;
  if(E.flags.sinSueldoDT) return 0;
  const base=sueldoContratoDT();
  const tit=E.titulos?E.titulos.length:0, gen=E.dinastia?E.dinastia.generacion:1;
  const extra=base*(0.06*tit+0.03*(gen-1));
  /* 7.9158 · en los años amateur (planilla de 67 M) un par de títulos y el redondeo dejaban al DT cobrando más de un tercio del plantel */
  const pl=(typeof planillaAnualClub==="function")?planillaAnualClub(E):0, v=base+extra;
  /* 7.9161 · y con 13 títulos en un grande también: +6 % por título, sin tope, llegó a 26 M por semana con planilla de 3.867 M al año */
  const t=pl>0?Math.min(v,pl*0.3/52):v;
  if(pl>0&&t<1) return Math.max(0.2, Math.round(t*100)/100);
  return Math.max(0.3, Math.round(t*10)/10);
}
/* lo que cuesta vivir, a la escala de tu sueldo (un DT de Segunda no paga cenas de 30 M) */
function factorVida(){
  const s=(E&&E.contratoDT&&E.contratoDT.sueldo)||sueldoContratoDT()||8;
  const inf=(typeof inflacionEra==="function")?inflacionEra():1.4;
  return clamp(s/13,0.15,1.4)*inf/1.4;
}
function costoVida(a,b){ return Math.max(0.05, Math.round((a+Math.random()*(b-a))*factorVida()*100)/100); }

/* ---------- avatares tipo MSN/Aero (esferas vidriosas 3D) ---------- */
const AVATARES=["😎","orb-azul","orb-verde","orb-celeste","orb-morado","orb-naranja","orb-rosa"];
const ORBES=["orb-azul","orb-verde","orb-celeste","orb-morado","orb-naranja","orb-rosa"];
function pintarAvatarBtn(btn,av){
  if(av==="😎"){ btn.className="aero-avatar"; btn.textContent="😎"; }
  else { btn.className="aero-avatar aero-orb "+(String(av).indexOf("orb-")===0?av:"orb-azul"); btn.textContent=""; }
}

/* ============================================================
   Vida social: salidas
   ============================================================ */
const SALIDAS=[
 {t:"Cita a ciegas",d:"Te armaron una cita a ciegas con alguien que jura ser primo de un seleccionado."},
 {t:"Carrete de farándula",d:"Evento de farándula donde nadie sabe de fútbol pero todos opinan del VAR."},
 {t:"Noche de boliche",d:"Salida nocturna que se estira. Mañana hay práctica con lentes de sol puestos."},
 {t:"Cumbia en un local del centro",d:"Baile hasta que cierren. Alguien te reconoce y te pide una foto a media pista."},
 {t:"Asado con amigos",d:"Asado tranquilo que termina en debate acalorado sobre el mejor DT de la historia."},
 {t:"Gala benéfica",d:"Cena de beneficencia con foto obligada. Si te portas bien, es buena imagen."},
 {t:"Escapada a la playa",d:"Fin de semana en la costa para despejar la cabeza del vestuario."},
 {t:"Cena de negocios",d:"Un empresario te invita a cenar «sin compromiso». Nadie invita sin compromiso."},
 {t:"Once en la casa de tus viejos",d:"Marraqueta, palta y la pregunta de siempre: «¿y cuándo vas a ganar algo?»."},
 {t:"Pichanga con los del colegio",d:"Los de siempre, la cancha de siempre. Nadie te trata de profe."},
 {t:"Concierto en el estadio",d:"Una banda llena el estadio que tú no llenas. Te reconocen en la fila del baño."},
 {t:"Karaoke de la oficina del club",d:"El tesorero canta Luis Miguel. Tú decides si te sumas o grabas."},
 {t:"Cumpleaños de un jugador",d:"Te invitan al cumpleaños de uno del plantel. Ir es cercanía; quedarte hasta tarde, un problema."},
 {t:"Misa del barrio",d:"La junta de vecinos te pide que leas algo. El cura es hincha del rival."},
 {t:"Partido de tenis con un dirigente",d:"Ganarle o dejarse ganar: esa es la pregunta."},
 {t:"Fiesta de fin de año de la barra",d:"Invitación que no se rechaza fácil. Ir tiene costo; no ir, también."}
];
function salir(){
  const ev=elige(SALIDAS);
  modal(box=>{
    box.appendChild(el("div","cab",'<span class="ic">🌙</span><span>'+ev.t+'</span>'));
    const c=el("div","cuerpo"); box.appendChild(c);
    c.appendChild(el("p",null,ev.d));
    c.appendChild(el("p","mini","Bolsillo personal: "+plata(E.personal.bolsillo)+(E.perfil.pareja?(" · en pareja con "+E.perfil.pareja.n):"")+"."));
    const bp=el("button","btn-aqua ancho verde","Salida pública (prensa + popularidad, riesgo de filtración)");
    bp.onclick=()=>resolverSalida(ev,"publica");
    const bv=el("button","btn-aqua ancho","Salida privada (cuesta plata, sin prensa)"); bv.style.marginTop="6px";
    bv.onclick=()=>resolverSalida(ev,"privada");
    const x=el("button","btn-aqua ancho gris","Quedarme en casa"); x.style.marginTop="6px"; x.onclick=cerrarModal;
    c.appendChild(bp); c.appendChild(bv); c.appendChild(x);
  });
}
function resolverSalida(ev,modo){
  let txt="", tono="neutro";
  if(modo==="publica"){
    aplicarRep({publica:ri(2,6),prensa:ri(1,4)}); aplicarEfectos({moral:1});
    /* una pareja estable te da imagen sana y baja el riesgo de escándalo */
    const probFuga=E.perfil.pareja?0.14:0.28;
    if(Math.random()<probFuga){
      aplicarRep({publica:-ri(6,12),credibilidad:-ri(2,6)}); aplicarGrupos({prensa:-6}); tono="malo";
      txt="Alguien te grabó y la salida terminó en portada. Escándalo nocturno servido.";
      if(typeof postProc==="function") postProc(elige(typeof HANDLES_PRENSA!=="undefined"?HANDLES_PRENSA:["@prensa"]),"prensa","El DT de "+E.clubNombre+" de fiesta hasta tarde. ¿Así se preparan los partidos?","malo");
    } else {
      tono="bueno";
      txt="Te vieron, te sacaron fotos y saliste bien parado. Buena imagen pública.";
      if(typeof postProc==="function") postProc(elige(typeof HANDLES_HINCHA!=="undefined"?HANDLES_HINCHA:["@hincha"]),"hincha","El DT haciéndola en la noche 😎 crack dentro y fuera de la cancha","bueno");
    }
  } else {
    const costo=costoVida(0.3,1.5);
    E.personal.bolsillo=Math.max(0,E.personal.bolsillo-costo);
    aplicarEfectos({moral:2}); tono="neutro";
    txt="Salida tranquila y sin cámaras. Te costó "+plata(costo)+" del bolsillo, pero la prensa ni se enteró.";
  }
  E.perfil.vidaSocial.agenda.unshift({t:ev.t,modo:modo,txt:txt,anio:E.anio});
  if(E.perfil.vidaSocial.agenda.length>20) E.perfil.vidaSocial.agenda.length=20;
  notificar({t:"Vida social: "+ev.t,tipo:tono,d:txt,bandeja:false});
  guardar(); cerrarModal(); render();
}

/* ============================================================
   Tinder / parejas · pool diverso, escrito con respeto
   (todos son personas reales del abanico; la picardía es pareja
    para todos, nadie es el chiste)
   ============================================================ */
const CANDIDATOS=[
 {n:"Javiera",edad:29,id:"",bio:"Bailarina de cumbia. Busca a alguien que no hable de fútbol 24/7… pero te va a tocar igual."},
 {n:"Camilo",edad:33,id:"",bio:"Ingeniero e hincha del rival. Amor prohibido a la vista, tribuna en contra."},
 {n:"Antonia",edad:27,id:"mujer trans",bio:"Diseñadora y reina indiscutida del karaoke. Directa, sin vueltas ni medias tintas."},
 {n:"Sol",edad:25,id:"persona no binaria",bio:"Fotógrafa. Colecciona plantas y malas decisiones. Le da exactamente igual quién ganó el clásico."},
 {n:"Maca",edad:31,id:"travesti",bio:"Artista de cabaret, leyenda de la noche santiaguina. Si te presentas, te presentas en serio."},
 {n:"Benja",edad:28,id:"hombre trans",bio:"Profe de historia. Hace un asado de campeonato y discute de táctica mejor que tu ayudante."},
 {n:"Fran",edad:34,id:"",bio:"Periodista deportiva. Peligrosa: todo lo que digas puede terminar en la portada del lunes."},
 {n:"Ignacia",edad:26,id:"",bio:"Estudiante de medicina. Aguanta poco el carrete y muchísimo el drama."},
 {n:"Nico",edad:30,id:"",bio:"DJ, vive de noche. Sospechosamente compatible con tu horario de conferencias de prensa."},
 {n:"Vale",edad:32,id:"",bio:"Empresaria. Te va a invitar a cenar «sin compromiso». Ya sabes cómo termina eso."},
 {n:"Renata",edad:24,id:"mujer trans",bio:"Tatuadora y coleccionista de camisetas viejas. Te va a pedir la del ascenso del 86."},
 {n:"Tomas",edad:29,id:"",bio:"Chef. Cocina como los dioses y celebra los goles con postre. Riesgo de subir de peso."},
 {n:"Ale",edad:35,id:"persona no binaria",bio:"Arquitecta. Seria, tranquila, y con una paciencia santa para apoyar tus malas rachas."},
 {n:"Pau",edad:27,id:"",bio:"Enfermera del turno noche. Los dos duermen de día: alma gemela horaria."},
 {n:"Coni",edad:30,id:"",bio:"Abogada. Si te metes en un lío dirigencial, mejor tenerla de tu lado que enfrente."},
 {n:"Dani",edad:23,id:"hombre trans",bio:"Estudiante de cine, sueña con dirigir el documental de tu dinastía. Optimista incurable."}
];
/* 7.99940 · hueco: en 1925/1991 no hay app ni DJ. Mismos perfiles, otra época. */
const CANDIDATOS_1925=[
 {n:"Elvira",edad:26,id:"",bio:"Hija de un dirigente. Te vieron juntos en el intermedio y ya corre el rumor en la platea."},
 {n:"Héctor",edad:31,id:"",bio:"Empleado de aduana e hincha del rival. En 1925 el amor prohibido se discute en el café, no en Plop."},
 {n:"Rosa",edad:28,id:"mujer trans",bio:"Modista del centro. Cose los banderines del club y no le teme a ninguna tribuna."},
 {n:"César",edad:24,id:"",bio:"Estudiante de leyes. Recita a Neruda mal y pregunta si de verdad vas a la banca o es pose."},
 {n:"Marta",edad:33,id:"",bio:"Viuda de un socio fundador. Tiene palco y opiniones sobre cada alineación."},
 {n:"León",edad:29,id:"hombre trans",bio:"Maestro de esgrima. Directo, sin vueltas: si te presenta, te presenta en serio."},
 {n:"Amanda",edad:25,id:"persona no binaria",bio:"Tiple de revista. Canta en el intermedio benéfico y se ríe de los discursos del directorio."},
 {n:"Sofía",edad:30,id:"",bio:"Enfermera de la posta. Aguanta poco el carrete y muchísimo el drama de la institución."}
];
const CANDIDATOS_1991=[
 {n:"Pilar",edad:27,id:"",bio:"Sale en el baile de Las Condes. Pregunta si el club va a la banca o si es cuento para la tele."},
 {n:"Rodrigo",edad:32,id:"",bio:"Vendedor de autos e hincha del clásico rival. Amor prohibido, la barra ya murmuró."},
 {n:"Tamara",edad:26,id:"mujer trans",bio:"Estilista. Te va a pedir la camiseta del 91 y no acepta un no por respuesta."},
 {n:"Andrés",edad:29,id:"",bio:"Periodista de un vespertino. Peligroso: todo lo que digas puede salir el lunes."},
 {n:"Kathy",edad:24,id:"",bio:"Estudiante de periodismo. Carrete hasta las cinco y al otro día en la U."},
 {n:"Fabián",edad:28,id:"hombre trans",bio:"Profe de educación física. Hace un asado de campeonato y discute el 3-5-2 mejor que tu ayudante."},
 {n:"Alex",edad:31,id:"persona no binaria",bio:"Diseña afiches del recinto. Le da exactamente igual quién ganó el clásico, y se nota."},
 {n:"Daniela",edad:30,id:"",bio:"Secretaria del directorio. Sabe más de la interna que tú. Cuidadito lo que firmas."}
];
function poolCandidatos(){
  const a=(typeof E!=="undefined"&&E&&E.anio)||2026;
  if(a<=1935) return CANDIDATOS_1925;
  if(a<=2003) return CANDIDATOS_1991;
  return CANDIDATOS;
}
function asegurarTinder(){
  if(!E||!E.perfil) return;
  if(!E.perfil.tinder) E.perfil.tinder={matches:[]};
  if(!Array.isArray(E.perfil.tinder.matches)) E.perfil.tinder.matches=[];
}
/* género aproximado del candidato (para el filtro de orientación) */
function generoCandidato(c){
  const id=(c.id||"").toLowerCase();
  if(id.indexOf("no binaria")>=0||id.indexOf("travesti")>=0) return "X";
  if(id.indexOf("mujer")>=0) return "F";
  if(id.indexOf("hombre")>=0) return "M";
  return (["Javiera","Fran","Ignacia","Vale","Pau","Coni","Elvira","Rosa","Marta","Amanda","Sofía","Pilar","Tamara","Kathy","Daniela"].indexOf(c.n)>=0)?"F":"M";
}
function candidatoPasaFiltro(c){
  /* 7.9062 · la orientación filtra de verdad (antes el perfil diverso le salía a todos) */
  const o=E.perfil.orientacion||"Libre", g=E.perfil.genero||"M", cg=generoCandidato(c);
  if(o==="Libre"||g==="O") return true;
  if(o==="Bi") return cg==="M"||cg==="F";
  if(o==="Hetero") return (g==="M"&&cg==="F")||(g==="F"&&cg==="M");
  if(o==="Gay") return cg===g;
  return true;
}
function eraMatch(){
  const a=(typeof E!=="undefined"&&E&&E.anio)||2026;
  if(a>=2012) return {id:"app",n:"Match",ic:"💘",btn:"💘 Abrir Match",
    paso:"✕ Paso", like:"❤ Me gusta",
    mini:"Desliza. Si hay química, lo invitas a salir. Lo que digas en la intimidad también se filtra.",
    fin:"No hay más perfiles por hoy. Vuelve otra semana.",
    cab:"Match · buscar pareja"};
  if(a>=2004) return {id:"msn",n:"Messenger",ic:"💬",btn:"💬 Abrir el Messenger",
    paso:"✕ Otro nick", like:"❤ Agregar",
    mini:"MSN, Fotolog, el nick con un corazón. No hay app: hay un chat a las dos de la mañana.",
    fin:"Se apagaron los nicks. Mañana hay más gente conectada.",
    cab:"Messenger · quién está conectado"};
  return {id:"club",n:"Presentaciones",ic:"✉️",btn:"✉️ Ver presentaciones",
    paso:"✕ Otra ficha", like:"❤ Me interesa",
    mini:"El directorio, un sponsor, la tía del tesorero. En esta época no hay Tinder: te presentan gente.",
    fin:"Por esta semana no hay más presentaciones.",
    cab:"Presentaciones · gente del club"};
}
function generarTinder(){
  asegurarTinder();
  const base=poolCandidatos();
  let pool=base.filter(candidatoPasaFiltro);   /* 7.9062 · sin «si hay pocos, muestro a todos» */
  return mezcla(pool).slice(0,6).map(c=>Object.assign({},c,{orb:elige(ORBES),afin:(Math.random()*0.25)}));
}
function engancharSwipeTinder(card, onPass, onLike){
  if(!card) return;
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  let x0=null, dx=0, locked=false;
  const start=e=>{
    if(locked || (e.button!=null && e.button!==0)) return;
    try{ card.setPointerCapture(e.pointerId); }catch(err){}
    x0=e.clientX; dx=0;
    card.style.transition="none";
  };
  const move=e=>{
    if(x0==null||locked) return;
    dx=e.clientX-x0;
    card.style.transform="translateX("+dx+"px) rotate("+(dx/22)+"deg)";
  };
  const end=()=>{
    if(x0==null||locked) return;
    card.style.transition="transform .22s ease, opacity .22s ease";
    if(dx>72){
      locked=true; card.style.transform="translateX(140%) rotate(16deg)"; card.style.opacity="0";
      setTimeout(onLike,200);
    } else if(dx<-72){
      locked=true; card.style.transform="translateX(-140%) rotate(-16deg)"; card.style.opacity="0";
      setTimeout(onPass,200);
    } else { card.style.transform=""; }
    x0=null; dx=0;
  };
  card.addEventListener("pointerdown", start);
  card.addEventListener("pointermove", move);
  card.addEventListener("pointerup", end);
  card.addEventListener("pointercancel", end);
}
function modalTinder(){
  asegurarTinder();
  const cartas=generarTinder(); let i=0;
  const era=typeof eraMatch==="function"?eraMatch():{ic:"💘",cab:"Match · buscar pareja",paso:"✕ Paso",like:"❤ Me gusta",fin:"No hay más perfiles por hoy."};
  const abrir=typeof abrirSeccion==="function"?abrirSeccion:null;
  const pintarEn=function(cuerpo){
    const pintar=()=>{
      cuerpo.innerHTML="";
      cuerpo.classList.add("tinder-cuerpo");
      if(E.perfil&&E.perfil.pareja) cuerpo.appendChild(el("div","resul mitad","Estás en pareja con <b>"+E.perfil.pareja.n+"</b>. Coquetear por acá es jugar con fuego 🔥"));
      if(i>=cartas.length){
        cuerpo.appendChild(el("p","mini centro",era.fin));
        const x=el("button","btn-aqua ancho gris","Cerrar"); x.onclick=()=>{ cerrarModal(); render(); }; cuerpo.appendChild(x);
        return;
      }
      const cand=cartas[i];
      const stack=el("div","tinder-stack");
      if(cartas[i+1]){
        const back=el("div","tinder-card tinder-back");
        back.innerHTML='<span class="aero-orb '+cartas[i+1].orb+' orb-grande"></span>';
        stack.appendChild(back);
      }
      const card=el("div","tinder-card");
      card.innerHTML='<span class="aero-orb '+cand.orb+' orb-grande"></span>'+
        '<h3 class="tit centro" style="margin:6px 0 0">'+cand.n+", "+cand.edad+"</h3>"+
        (cand.id?'<div class="mini centro">'+cand.id+'</div>':'')+
        '<p style="margin-top:6px">'+cand.bio+'</p>';
      stack.appendChild(card);
      cuerpo.appendChild(stack);
      cuerpo.appendChild(el("p","mini centro tinder-hint","Desliza a la derecha si te late · a la izquierda si pasas"));
      const pasar=()=>{ i++; pintar(); };
      const late=()=>{ likeCandidato(cand); i++; pintar(); };
      if(typeof engancharSwipeTinder==="function") engancharSwipeTinder(card, pasar, late);
      const row=el("div","tinder-acc");
      const bp=el("button","btn-aqua tinder-round gris",era.paso); bp.onclick=pasar;
      const bl=el("button","btn-aqua tinder-round verde",era.like); bl.onclick=late;
      row.appendChild(bp); row.appendChild(bl); cuerpo.appendChild(row);
    };
    pintar();
  };
  if(abrir) pintarEn(abrir(era.cab, era.ic||"💘"));
  else modal(function(box){
    box.appendChild(el("div","cab",'<span class="ic">'+(era.ic||"💘")+'</span><span>'+era.cab+'</span>'));
    const c=el("div","cuerpo tinder-cuerpo"); box.appendChild(c);
    pintarEn(c);
  });
}
function likeCandidato(cand){
  asegurarTinder();
  const prob=clamp(0.4+E.rep.publica/220+(cand.afin||0),0.15,0.92);
  if(Math.random()<prob){
    if(!E.perfil.tinder.matches.some(m=>m.n===cand.n))
      E.perfil.tinder.matches.unshift({n:cand.n,id:cand.id,bio:cand.bio,orb:cand.orb,afin:cand.afin||0,anio:E.anio});
    aplicarEfectos({moral:1});
    notificar({t:"¡Match con "+cand.n+"!",tipo:"bueno",d:"Hubo match. Puedes invitarlo a salir desde Vida.",bandeja:false});
    if(typeof postProc==="function" && Math.random()<0.25) postProc(elige(typeof HANDLES_HINCHA!=="undefined"?HANDLES_HINCHA:["@hincha"]),"hincha","dicen que el DT anda en algo con alguien 👀 la novela sigue","neutro");
  } else {
    if(typeof aviso==="function") aviso("Sin match con "+cand.n+"… por ahora");
  }
  guardar();
}
function invitarSalir(match){
  const costo=costoVida(0.3,1.2); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-costo);
  if(E.perfil.pareja){
    if(Math.random()<0.5){
      aplicarRep({publica:-ri(6,14),credibilidad:-ri(2,6)}); aplicarGrupos({prensa:-8}); aplicarEfectos({moral:-4});
      notificar({t:"Escándalo: infidelidad en portada",tipo:"malo",d:"Te pillaron saliendo con "+match.n+" teniendo pareja. La farándula hace fiesta y tu imagen paga el pato.",bandeja:false});
      if(typeof postProc==="function") postProc(elige(typeof HANDLES_PRENSA!=="undefined"?HANDLES_PRENSA:["@prensa"]),"prensa","BOMBA: el DT de "+E.clubNombre+" en pleno affaire. Se filtró todo.","malo");
    } else { aplicarEfectos({moral:2});
      notificar({t:"Salida discreta",tipo:"neutro",d:"Saliste con "+match.n+" sin que nadie se enterara. Peligroso, pero zafaste.",bandeja:false}); }
  } else {
    const prob=clamp(0.42+(match.afin||0)+E.rep.publica/300,0.2,0.85);
    if(Math.random()<prob){
      E.perfil.pareja={n:match.n,id:match.id,orb:match.orb,desde:E.anio,nivel:65,casades:false};
      E.perfil.tinder.matches=E.perfil.tinder.matches.filter(m=>m.n!==match.n);
      aplicarEfectos({moral:6});
      notificar({t:"¡De novios con "+match.n+"!",tipo:"bueno",d:"La cita salió redonda: ahora son pareja. Una relación estable te da paz y menos riesgo de escándalo.",bandeja:false});
    } else { aplicarEfectos({moral:1});
      notificar({t:"Linda cita con "+match.n,tipo:"neutro",d:"La pasaron bien, pero quedó ahí. A veces es solo una linda noche.",bandeja:false}); }
  }
  guardar(); render();
}
function romperPareja(){
  if(!E.perfil.pareja) return;
  const p=E.perfil.pareja; E.perfil.pareja=null;
  aplicarEfectos({moral:-4});
  notificar({t:"Se terminó con "+p.n,tipo:"malo",d:"Ruptura. Duele un poco y el ánimo lo siente, pero la vida sigue.",bandeja:false});
  guardar(); render();
}

/* ============================================================
   Lujos: propiedades y autos (mueven el bolsillo, dan estatus)
   ============================================================ */
/* Lujos que ESCALAN con el tamaño del club: mientras más prestigio, más
   excesos absurdos se te habilitan. req = prestigio mínimo para poder comprarlo. */
const LUJOS=[
 /* --- accesibles siempre --- */
 {t:"Reloj de colección",tipo:"prop",costo:25,ef:{prestigio:1},d:"Un detalle que grita plata sin decir una palabra."},
 {t:"Camioneta 4x4",tipo:"auto",costo:35,ef:{prestigio:1},d:"Discreta, cómoda, sin escándalo."},
 {t:"Parcela de agrado en el sur",tipo:"prop",costo:45,ef:{moral:3},d:"Para desconectarse del ruido dirigencial."},
 {t:"Auto deportivo",tipo:"auto",costo:50,ef:{prestigio:2,riesgo:4},d:"Ruge en la salida del estadio. La prensa lo va a fotografiar."},
 {t:"Departamento en Vitacura",tipo:"prop",costo:60,ef:{prestigio:2},d:"Piso alto, vista a la cordillera. Estatus puro."},
 /* --- club mediano (prestigio ≥ 55): ya sos alguien --- */
 {t:"Palco VIP vitalicio",tipo:"prop",costo:80,req:55,ef:{prestigio:3},d:"Ves los partidos con champaña mientras la platea putea. Pura vida."},
 {t:"Yate en Algarrobo",tipo:"prop",costo:110,req:55,ef:{prestigio:3,riesgo:5},d:"Fotos en la revista del domingo garantizadas. La hinchada murmura."},
 {t:"Cava con sommelier de planta",tipo:"prop",costo:70,req:55,ef:{moral:4},d:"Un tipo cuyo único trabajo es decidir qué tomas. Absurdo y delicioso."},
 /* --- club grande (prestigio ≥ 70): el exceso ya es un deporte --- */
 {t:"Helicóptero para ir a los partidos",tipo:"auto",costo:220,req:70,ef:{prestigio:5,riesgo:8},d:"Llegas por el aire mientras el plantel viene en bus. Nada sutil."},
 {t:"Colección de autos clásicos",tipo:"auto",costo:180,req:70,ef:{prestigio:4},d:"Un galpón lleno de fierros que nunca vas a manejar. Perfecto."},
 {t:"Chef privado y nutricionista de lujo",tipo:"prop",costo:120,req:70,ef:{moral:5,prestigio:2},d:"Comes mejor que tus delanteros. Y se nota."},
 /* --- club enorme (prestigio ≥ 85): territorio de magnate delirante --- */
 {t:"Isla privada en el Pacífico",tipo:"prop",costo:400,req:85,ef:{prestigio:8,riesgo:6},d:"Tu propio pedazo de mundo. Ya no eres DT, eres un villano de James Bond."},
 {t:"Un tigre de mascota",tipo:"prop",costo:150,req:85,ef:{prestigio:4,riesgo:14},d:"Como cierto dueño de club. La comunidad y la SAG NO están felices."},
 {t:"Estatua tuya afuera del estadio",tipo:"prop",costo:300,req:85,ef:{prestigio:10,riesgo:10},d:"Te mandaste a hacer un monumento a ti mismo, en vida. La modestia murió."},
 {t:"Cohete privado para la pretemporada",tipo:"auto",costo:600,req:92,ef:{prestigio:14,riesgo:12},d:"Gira de pretemporada… en órbita. El delirio total. La ANFP no sabe ni qué decir."}
];
function comprarLujo(l){
  if(l.req && (E.ind.prestigio||0)<l.req){ if(typeof aviso==="function") aviso("Todavía no tienes el nivel de club para eso (prestigio "+l.req+")"); return; }
  if(E.personal.bolsillo<l.costo){ if(typeof aviso==="function") aviso("No te alcanza el bolsillo ("+plata(l.costo)+")"); return; }
  E.personal.bolsillo-=l.costo;
  if(l.ef) aplicarEfectos(l.ef);
  (l.tipo==="auto"?E.personal.autos:E.personal.propiedades).push({t:l.t,anio:E.anio});
  notificar({t:"Te diste un lujo: "+l.t,tipo:"neutro",d:l.d+" Costó "+plata(l.costo)+" de tu bolsillo.",bandeja:false});
  guardar(); render();
}

/* ============================================================
   Dinastía: retiro por edad (NO muerte) y sucesión con nombre heredado
   ============================================================ */
function chequearSucesion(){
  if(!E.dinastia) return;
  const edad=edadDT();
  if(E.anio>E.dinastia.limiteAnio){ if(typeof finDeCarrera==="function") finDeCarrera("Se llegó al horizonte del año "+E.dinastia.limiteAnio+". La dinastía cierra su ciclo tras "+E.dinastia.generacion+" generaciones."); return; }
  let fin=false;
  if(edad>=90) fin=true;
  else if(edad>=74 && Math.random()<(edad-72)*0.045) fin=true;
  if(fin){
    E.dinastia.historial.push({generacion:E.dinastia.generacion,nombre:E.perfil.nombre,hasta:E.anio,edad:edad,titulos:(E.titulos||[]).length});
    E.dinastia.sucesionPendiente=true;
    guardar();
  }
}
function asumirSucesor(){
  E.dinastia.generacion++;
  const gen=E.dinastia.generacion;
  /* el heredero es tu hijo mayor si tuviste familia; si no, la sangre nueva del linaje */
  const hijo=(E.perfil.hijos||[]).filter(h=>!h.fallecido)[0]||null;
  E.perfil.nombre = hijo ? hijo.nombre : nombreGeneracion(E.dinastia.raiz, gen);
  E.perfil.nacimiento=(E.anio-ri(28,34))+"-06-15";
  if(E.dinastia.linaje==="Tu linaje"){ const ape=apellidoDinastia(); E.dinastia.linaje="Familia "+(ape||E.dinastia.raiz); }
  E.perfil.pareja=null; E.perfil.tinder={matches:[]}; E.perfil.hijos=[]; E.perfil.bienestar=72;
  let extra="";
  if(hijo){ E.capital=Math.min(200,(E.capital||0)+6); aplicarRep({publica:4}); extra=" Criado dentro del club, llega con respaldo y capital institucional."; }
  notificar({t:"Nueva generación al mando",tipo:"neutro",
    d:(hijo?"Tu "+relacionSucesor(gen)+" ":"")+E.perfil.nombre+" toma la en serio de la "+E.dinastia.linaje+". Hereda el patrimonio y la historia; el club sigue su curso."+extra,bandeja:false});
  E.dinastia.sucesionPendiente=false;
  guardar(); render();
}
function pantallaSucesion(){
  const p=panel("Relevo generacional","🔄","alerta");
  const ultimo=E.dinastia.historial[E.dinastia.historial.length-1]||{};
  p.cuerpo.appendChild(el("h2","tit","Se retira una generación"));
  p.cuerpo.appendChild(el("p",null,(ultimo.nombre||"El DT")+" se retira por edad a los "+(ultimo.edad||"")+" años, tras "+(ultimo.titulos||0)+" títulos. La "+E.dinastia.linaje+" no se detiene: la sangre nueva toma la en serio."));
  const hijo=(E.perfil.hijos||[]).filter(h=>!h.fallecido)[0]||null;
  const prox=hijo?hijo.nombre:nombreGeneracion(E.dinastia.raiz, E.dinastia.generacion+1);
  p.cuerpo.appendChild(fila("Linaje",E.dinastia.linaje));
  p.cuerpo.appendChild(fila("Al mando ahora",prox+" · "+relacionSucesor(E.dinastia.generacion+1)+(hijo?" (tu hijo, criado en el club)":"")));
  p.cuerpo.appendChild(fila("Patrimonio heredado",plata(typeof patrimonioTotal==="function"?patrimonioTotal():E.personal.bolsillo)+" ("+(E.personal.propiedades.length)+" propiedades, "+(E.personal.autos.length)+" vehículos)"));
  const b=el("button","btn-aqua ancho verde",(hijo?"Que tome el cargo "+hijo.nombre:"Asumir la sangre"));
  b.onclick=()=>elegirSucesor("hijo");
  p.cuerpo.appendChild(b);
  const be=el("button","btn-aqua ancho","Traer un DT de afuera");
  be.style.marginTop="6px"; be.onclick=()=>elegirSucesor("externo");
  p.cuerpo.appendChild(be);
  p.cuerpo.appendChild(el("p","mini","El de afuera no hereda el nombre. El club sigue; la familia cede el escritorio."));
  return p;
}

/* ============================================================
   UI · Vida (Perfil, Social, Tinder, Lujos, Casino, Dinastía)
   ============================================================ */
function vistaVida(){
  const v=(typeof envolverVistaSO==="function")
    ? envolverVistaSO("Vida","💚")
    : $("#vista");
  if(typeof bolsilloDT==="function") bolsilloDT();
  /* --- Perfil (aero-window) --- */
  const p=panel("Perfil del DT","🪪","agua");
  const win=el("div","aero-window");
  const av=el("button","aero-avatar"); av.title="Cambiar avatar (estilo MSN)";
  pintarAvatarBtn(av, E.perfil.avatar);
  if(E.perfil.avatarImg){ av.textContent=""; av.style.backgroundImage="url("+E.perfil.avatarImg+")"; av.style.backgroundSize="cover"; av.style.backgroundPosition="center"; }
  av.onclick=()=>{ if(E.perfil.avatarImg) return; const i=(AVATARES.indexOf(E.perfil.avatar)+1)%AVATARES.length; E.perfil.avatar=AVATARES[i]; guardar(); render(); };
  if(E.perfil.avatar==="retrato" && !E.perfil.avatarImg && typeof espejoDT==="function"){
    const col=el("div","retrato-col"); col.appendChild(av);
    col.appendChild(el("p","retrato-espejo",espejoDT()));
    win.appendChild(col);
  } else win.appendChild(av);
  const info=el("div","aero-info");
  const inNombre=el("input"); inNombre.className="entrada"; inNombre.value=E.perfil.nombre; inNombre.style.width="100%"; inNombre.placeholder="Tu nombre";
  inNombre.onchange=()=>{ const val=(typeof textoLimpio==="function"?textoLimpio(inNombre.value,40):inNombre.value.trim())||"DT"; E.perfil.nombre=val; inNombre.value=val; if(E.dinastia.generacion<=1) E.dinastia.raiz=val; guardar(); };
  info.appendChild(el("label","lb","Nombre"+(E.dinastia.generacion>1?" (heredado)":"")));
  info.appendChild(inNombre);
  /* 7.9062 · fecha de nacimiento con calendario de verdad (un DT tiene entre 25 y 75 años) */
  info.appendChild(el("label","lb","Fecha de nacimiento"));
  const eRow=el("div","edad-stepper");
  const inFecha=el("input"); inFecha.type="date"; inFecha.className="entrada";
  inFecha.min=(E.anio-75)+"-01-01"; inFecha.max=(E.anio-25)+"-12-31";
  inFecha.value=String(E.perfil.nacimiento||((E.anio-38)+"-06-15")).slice(0,10);
  const eVal=el("b","dato edad-val",edadDT()+" años");
  inFecha.onchange=()=>{ const v=inFecha.value; if(!/^\d{4}-\d{2}-\d{2}$/.test(v)) return;
    const y=parseInt(v.slice(0,4),10); if(y<E.anio-75||y>E.anio-25){ aviso("Un DT de verdad tiene entre 25 y 75 años."); inFecha.value=E.perfil.nacimiento; return; }
    E.perfil.nacimiento=v; eVal.textContent=edadDT()+" años"; guardar(); };
  eRow.appendChild(inFecha); eRow.appendChild(eVal);
  info.appendChild(eRow);
  info.appendChild(el("label","lb","Género"));
  const fg=el("div","fichas");
  [["M","Hombre"],["F","Mujer"],["O","Otro"]].forEach(([k,n])=>{
    const b=el("button","ficha",n); b.setAttribute("aria-pressed",(E.perfil.genero||"M")===k?"true":"false");
    b.onclick=()=>{ E.perfil.genero=k; guardar(); render(); }; fg.appendChild(b);
  });
  info.appendChild(fg);
  info.appendChild(el("label","lb","Orientación"));
  const fo=el("div","fichas");
  ["Hetero","Gay","Bi","Libre"].forEach(k=>{
    const b=el("button","ficha",k); b.setAttribute("aria-pressed",(E.perfil.orientacion||"Libre")===k?"true":"false");
    b.onclick=()=>{ E.perfil.orientacion=k; guardar(); render(); }; fo.appendChild(b);
  });
  info.appendChild(fo);
  /* 7.9111 · los datos de identidad se editan poco: van plegados y arriba queda quién eres */
  const det=el("details","vida-editar"); det.appendChild(el("summary",null,"✏️ Editar nombre, nacimiento, género y orientación"));
  while(info.firstChild) det.appendChild(info.firstChild);
  info.appendChild(el("div","vida-nombre","<b>"+escHtml(E.perfil.nombre||"DT")+"</b> <span class='mini'>· "+edadDT()+" años</span>"));
  info.appendChild(det);
  win.appendChild(info);
  p.cuerpo.appendChild(win);
  p.cuerpo.appendChild(fila("Bolsillo personal",plata(E.personal.bolsillo)));
  p.cuerpo.appendChild(fila("Sueldo del cargo","+"+plata(ingresoPersonalSemanal())+" por semana"));
  p.cuerpo.appendChild(fila("Pareja",E.perfil.pareja?(escHtml(E.perfil.pareja.n)+" (desde "+E.perfil.pareja.desde+")"):"sin pareja"));
  p.cuerpo.appendChild(fila("Dinastía",E.dinastia.linaje+" · "+relacionSucesor(E.dinastia.generacion)+" (gen. "+E.dinastia.generacion+")"));
  /* bienestar / estrés */
  const bien=E.perfil.bienestar||70;
  p.cuerpo.appendChild(el("div",null,'<div class="fila" style="border:none;padding:2px 0"><span>Bienestar '+(bien<30?"(quemado 🥵)":bien<55?"(cansado)":"(pleno)")+'</span><b>'+Math.round(bien)+'/100</b></div>'+barrita(bien,bien>55?"#4fbf3f":(bien>30?"#e0a92a":"#c9392c"))));
  const bresp=el("button","btn-aqua chico","🏝️ Tomarse un respiro"); bresp.onclick=tomarRespiro;
  p.cuerpo.appendChild(bresp);
  /* subir tu propia foto de avatar (se achica a 96px para no pesar en el guardado) */
  const upWrap=el("div"); upWrap.style.marginTop="6px";
  const fileIn=el("input"); fileIn.type="file"; fileIn.accept="image/*"; fileIn.style.display="none";
  fileIn.onchange=()=>{ const f=fileIn.files&&fileIn.files[0]; if(!f) return;
    const rd=new FileReader(); rd.onload=e=>{ const img=new Image(); img.onload=()=>{
      const c=document.createElement("canvas"); c.width=c.height=96; const g=c.getContext("2d");
      const s=Math.min(img.width,img.height); g.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,96,96);
      try{ E.perfil.avatarImg=c.toDataURL("image/jpeg",0.82); guardar(); render(); aviso("Foto de perfil actualizada"); }
      catch(err){ aviso("No se pudo procesar la imagen"); } }; img.src=e.target.result; }; rd.readAsDataURL(f); };
  const bUp=el("button","btn-aqua chico","📷 Subir foto"); bUp.style.marginLeft="6px"; bUp.onclick=()=>fileIn.click();
  upWrap.appendChild(bUp); upWrap.appendChild(fileIn);
  if(E.perfil.avatarImg){ const bx=el("button","btn-aqua chico gris","Quitar foto"); bx.style.marginLeft="6px"; bx.onclick=()=>{ delete E.perfil.avatarImg; guardar(); render(); }; upWrap.appendChild(bx); }
  p.cuerpo.appendChild(upWrap);
  v.appendChild(p);

  /* --- Changas honestas: ganar plata sin depender del casino --- */
  const pin=panel("Pegas honestas","💼","agua");
  pin.cuerpo.appendChild(explica("Plata honesta para tu bolsillo, aparte del sueldo. Cada una se puede hacer una vez por semana; algunas piden que tengas nombre (imagen pública)."));
  /* 7.9062 · montos reales por una pega (en M de 2026): una columna paga cientos de miles, no 5 millones */
  const kP=((typeof inflacionEra==="function")?inflacionEra():1)/1.4;
  const CHANGAS=[
    {id:"columna",t:"Columna en el diario",d:"Escribes de fútbol en chilensis. Pagan poco, pero es fijo.",pago:[0.15,0.3],req:0},
    {id:"clinica",t:"Escuelita en la población",d:"Un sábado enseñando a cabros chicos. Cariño de barrio y unas lucas.",pago:[0.05,0.15],req:0},
    {id:"radio",t:"Pega en la radio AM",d:"Comentar la fecha en un estudio chico. Voz, no figura.",pago:[0.2,0.5],req:10},
    {id:"sindicato",t:"Palestra en el sindicato",d:"Te piden hablar de pega, no de táctica. El barrio te mira distinto.",pago:[0.1,0.3],req:20},
    {id:"asado",t:"Asado con los socios",d:"No es show: es estar. A veces sale de tu bolsillo, a veces te dejan un sobre.",pago:[-0.1,0.2],req:0},
    {id:"charla",t:"Charla en una empresa",d:"Liderazgo y trabajo en equipo. Buena plata por un rato.",pago:[1,3],req:35},
    {id:"tv",t:"Panel en la tele",d:"Una noche de gritos. Necesitas algo de figura.",pago:[0.4,1.2],req:40},
    {id:"micro",t:"Cargar el micro de la barra",d:"Pega sucia, lucas al tiro. La barra no se olvida.",pago:[0.3,0.8],req:25},
    {id:"publicidad",t:"Cara para una marca",d:"Prestas la cara. Cuanto más conocido, más pagan.",pago:[3,15],req:55}
  ];
  CHANGAS.forEach(ch=>{
    const hecha=E.flags["changa_"+ch.id]===(E.anio+"-"+E.idx);   /* 6.25 · fix: keyear por año+idx (antes colisionaba en el 2do año) */
    const faltaFama=(E.rep.publica||50)<ch.req;
    const d=el("div","resul mitad");
    d.innerHTML="<b>"+ch.t+"</b><br><span class='mini'>"+ch.d+(ch.req?" · pide "+ch.req+" de imagen pública":"")+"</span>";
    const b=el("button","btn-aqua chico"+(hecha||faltaFama?" gris":" verde"), hecha?"Ya lo hiciste esta semana":(faltaFama?"Te falta figura":"Aceptar")); b.style.marginTop="5px";
    b.disabled=hecha||faltaFama;
    b.onclick=()=>{
      const pago=Math.round((ch.pago[0]+Math.random()*(ch.pago[1]-ch.pago[0]))*kP*100)/100; E.personal.bolsillo+=pago; E.flags["changa_"+ch.id]=(E.anio+"-"+E.idx);
      if(ch.id==="clinica"||ch.id==="sindicato"||ch.id==="asado") aplicarGrupos({comunidad:3});
      if(ch.id==="micro") aplicarGrupos({hinchada:4});
      if(ch.id==="tv"||ch.id==="publicidad"||ch.id==="radio") aplicarRep({publica:2});
      if(typeof recordar==="function"&&pago>=3) recordar("changa","te hiciste unos pesos: "+ch.t.toLowerCase(),{peso:"bajo"});
      guardar(); render(); aviso((pago>=0?"💵 +":"💸 ")+plata(pago)+(pago>=0?" al bolsillo":" (pusiste tú)"));
    };
    d.appendChild(b);
    pin.cuerpo.appendChild(d);
  });
  v.appendChild(pin);

  /* --- Vida Social --- */
  const ps=panel("Vida social","🌙");
  ps.cuerpo.appendChild(explica("Salí a despejarte. En público subes prensa y popularidad, pero te puedes filtrar. En privado gastas plata pero nadie te ve. Una pareja estable baja el riesgo de escándalo."));
  const bs=el("button","btn-aqua ancho verde","Salir esta semana"); bs.onclick=salir;
  ps.cuerpo.appendChild(bs);
  if(E.perfil.vidaSocial.agenda.length){
    ps.cuerpo.appendChild(el("h3","sub","Agenda reciente"));
    E.perfil.vidaSocial.agenda.slice(0,6).forEach(a=>{
      const d=el("div","resul mitad");
      d.innerHTML="<b>"+a.t+"</b> <span class='mini'>· "+a.modo+" · "+a.anio+"</span><br>"+a.txt;
      ps.cuerpo.appendChild(d);
    });
  }
  v.appendChild(ps);

  /* --- Tinder / parejas --- */
  const pt=panel("Vida amorosa","💘","agua");
  if(E.perfil.pareja){
    const par=E.perfil.pareja; const niv=par.nivel||65;
    const d=el("div","resul "+(niv>=50?"bien":"mal"));
    d.innerHTML='<span class="aero-orb '+escHtml(par.orb||"orb-rosa")+' orb-chico"></span> <b>'+escHtml(par.n)+'</b>'+
      (par.casades?" 💍":"")+"<br>"+(par.casades?"Casados":"En pareja")+" desde "+par.desde+". "+
      (niv<30?"La relación está en crisis: si no la cuidas, se termina.":niv<55?"La relación necesita atención.":"Relación sólida: menos escándalos, más paz.")+
      '<div style="margin-top:4px"><span class="mini">Relación</span>'+barrita(niv,niv>50?"#e0563f":"#c9392c")+'</div>';
    pt.cuerpo.appendChild(d);
    const bc=el("button","btn-aqua chico verde","💕 Cita romántica"); bc.onclick=citaConPareja; pt.cuerpo.appendChild(bc);
    if(!par.casades){ const bm=el("button","btn-aqua chico"); bm.textContent="💍 Casarse"; bm.style.marginLeft="6px"; bm.onclick=casarse; pt.cuerpo.appendChild(bm); }
    if(E.perfil.hijos.filter(h=>!h.fallecido).length<4&&!E.perfil.embarazo){ const bh=el("button","btn-aqua chico"); bh.textContent="👶 Tener un hijo"; bh.style.marginLeft="6px"; bh.onclick=tenerHijo; pt.cuerpo.appendChild(bh); }
    const br=el("button","btn-aqua chico rojo","Terminar"); br.style.marginLeft="6px"; br.onclick=romperPareja; pt.cuerpo.appendChild(br);
  } else {
    pt.cuerpo.appendChild(el("p","mini","Soltero y a la búsqueda. "+(typeof eraMatch==="function"?eraMatch().mini:"Si hay química, lo invitas a salir.")));
  }
  /* hijos (futura dinastía) */
  if(E.perfil.hijos && (E.perfil.hijos.length||E.perfil.embarazo||E.perfil.crisisHijo)){
    pt.cuerpo.appendChild(el("h3","sub","Familia"));
    if(E.perfil.crisisHijo){ const cc=E.perfil.crisisHijo; pt.cuerpo.appendChild(el("div","resul mal","🏥 <b>"+escHtml(cc.nombre)+"</b>: "+escHtml(cc.n)+" · semana "+cc.semana+" de "+cc.total+(cc.licencia?" · licencia: "+cc.licencia+" partido(s) más":""))); }
    if(E.perfil.embarazo) pt.cuerpo.appendChild(fila("🤰 En camino",Math.max(0,(typeof SEMANAS_EMBARAZO!=="undefined"?SEMANAS_EMBARAZO:36)-(E.perfil.embarazo.semanas||0))+" semanas para el parto"));
    const heredero=E.perfil.hijos.filter(x=>!x.fallecido)[0];
    E.perfil.hijos.forEach(h=>{
      if(h.fallecido){ pt.cuerpo.appendChild(fila("🕯️ "+h.nombre,h.nacido+" – "+h.fallecido)); return; }
      const ed=typeof edadHijo==="function"?edadHijo(h):(E.anio-h.nacido);
      const extra=(heredero===h?" · heredero":"")+(h.enPlantel?" · en el plantel":"");
      pt.cuerpo.appendChild(fila("👶 "+h.nombre,ed+" años · nacido "+h.nacido+extra));
      if(ed>=17 && !h.enPlantel){
        const bh=el("button","btn-aqua chico","Firmarlo en cantera");
        bh.onclick=()=>incorporarHijoCantera(h);
        pt.cuerpo.appendChild(bh);
      }
    });
  }
  const era=typeof eraMatch==="function"?eraMatch():{btn:"💘 Abrir Match",mini:""};
  const bt=el("button","btn-aqua ancho verde",era.btn); bt.style.marginTop="6px"; bt.onclick=modalTinder;
  pt.cuerpo.appendChild(bt);
  if(era.mini) pt.cuerpo.appendChild(el("p","mini",era.mini));
  const ms=E.perfil.tinder.matches||[];
  if(ms.length){
    pt.cuerpo.appendChild(el("h3","sub","Tus matches"));
    ms.slice(0,8).forEach(m=>{
      const row=el("div","fila");
      row.innerHTML='<span><span class="aero-orb '+escHtml(m.orb||"orb-azul")+' orb-chico"></span> '+escHtml(m.n)+'</span>';
      const b=el("button","btn-aqua chico","Charlar"); b.onclick=()=>chatMatch(m);
      row.appendChild(b); pt.cuerpo.appendChild(row);
    });
  }
  v.appendChild(pt);

  /* --- Patrimonio (7.9064: se valoriza, arrienda, se vende; ver vida-real.js) --- */
  v.appendChild(panelPatrimonio());

  /* --- Casino (Bloque 2) --- */
  if(typeof panelCasino==="function") v.appendChild(panelCasino());
  if(typeof panelApuestas==="function") v.appendChild(panelApuestas());

  /* --- Dinastía --- */
  const pd=panel("Dinastía","👑","agua");
  pd.cuerpo.appendChild(explica("Tu carrera cruza generaciones hasta el año "+E.dinastia.limiteAnio+". Cuando el DT se retira por edad (no muere), un familiar toma la en serio con tu nombre heredado (Jr., III, IV…) y conserva patrimonio e historia."));
  pd.cuerpo.appendChild(fila("Generación actual",relacionSucesor(E.dinastia.generacion)+" (nº "+E.dinastia.generacion+")"));
  pd.cuerpo.appendChild(fila("Edad del DT",edadDT()+" años"));
  pd.cuerpo.appendChild(fila("Próximo heredero",nombreGeneracion(E.dinastia.raiz, E.dinastia.generacion+1)));
  if(E.dinastia.historial.length){
    pd.cuerpo.appendChild(el("h3","sub","Generaciones anteriores"));
    E.dinastia.historial.forEach(h=>pd.cuerpo.appendChild(fila(relacionSucesor(h.generacion)+" · "+h.nombre,"hasta "+h.hasta+" · "+h.titulos+" títulos")));
  }
  v.appendChild(pd);
}

/* ============================================================
   5.0 · Vida 3.0 — relación que evoluciona, familia, bienestar
   y eventos de vida personales (más profundo que cualquier manager)
   ============================================================ */
function citaConPareja(){
  if(!E.perfil.pareja) return;
  E.perfil.pareja.semanasSinCita=0;
  if(Math.random()<0.62 && typeof dilemaCita==="function"){ dilemaCita(); return; }
  const costo=costoVida(0.2,0.9); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-costo);
  E.perfil.pareja.nivel=clamp((E.perfil.pareja.nivel||65)+15,0,100);
  aplicarEfectos({moral:3}); E.perfil.bienestar=clamp((E.perfil.bienestar||70)+6,0,100);
  notificar({t:"Cita con "+E.perfil.pareja.n,tipo:"bueno",d:"Una noche linda: la relación se fortalece y recargas energía. Costó "+plata(costo)+".",bandeja:false});
  guardar(); render();
}
function casarse(){
  if(!E.perfil.pareja || E.perfil.pareja.casades) return;
  if((E.perfil.pareja.nivel||0)<60){ if(typeof aviso==="function") aviso("La relación aún no está para tanto: fortalécela con citas."); return; }
  const costo=costoVida(8,30);
  if(E.personal.bolsillo<costo){ if(typeof aviso==="function") aviso("No te alcanza para el casorio ("+plata(costo)+")"); return; }
  E.personal.bolsillo-=costo; E.perfil.pareja.casades=true; E.perfil.pareja.nivel=clamp(E.perfil.pareja.nivel+15,0,100);
  aplicarEfectos({moral:8}); aplicarRep({publica:5}); E.perfil.bienestar=clamp((E.perfil.bienestar||70)+10,0,100);
  notificar({t:"Te casaste con "+E.perfil.pareja.n,tipo:"bueno",d:"Bodón del año. La relación se afianza (se enfría más lento) y tu imagen pública lo agradece.",bandeja:false});
  if(typeof postProc==="function") postProc(elige(typeof HANDLES_PRENSA!=="undefined"?HANDLES_PRENSA:["@prensa"]),"prensa","El DT de "+E.clubNombre+" pasó por el altar. Farándula en fiesta.","bueno");
  guardar(); render();
}
function tenerHijo(){
  if(!E.perfil.pareja){ if(typeof aviso==="function") aviso("Primero necesitas pareja."); return; }
  if((E.perfil.pareja.nivel||0)<55){ if(typeof aviso==="function") aviso("La relación necesita estar más sólida para dar ese paso."); return; }
  if(E.perfil.hijos.length>=4){ if(typeof aviso==="function") aviso("Ya tienes una familia numerosa."); return; }
  const costo=costoVida(1,4); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-costo);
  var nombre;
  if(E.perfil.hijos.length===0) nombre=nombreGeneracion(E.dinastia.raiz, E.dinastia.generacion+1);
  else { const nom=(typeof NOMBRES_PILA!=="undefined")?elige(NOMBRES_PILA):"Nuevo"; nombre=nom+" "+(apellidoDinastia()||E.dinastia.raiz); }
  E.perfil.hijos.push({nombre:nombre,nacido:E.anio});
  aplicarEfectos({moral:5}); E.perfil.bienestar=clamp((E.perfil.bienestar||70)+8,0,100);
  E.perfil.pareja.nivel=clamp(E.perfil.pareja.nivel+8,0,100);
  notificar({t:"Nació "+nombre,tipo:"bueno",d:"Sumas un integrante a la familia. El día de mañana podría tomar la en serio de la dinastía. Costó "+plata(costo)+" y te llena el alma.",bandeja:false});
  guardar(); render();
}
function tomarRespiro(){
  const costo=costoVida(1.5,5);
  if(E.personal.bolsillo<costo){ if(typeof aviso==="function") aviso("No te alcanza para el respiro ("+plata(costo)+")"); return; }
  E.personal.bolsillo-=costo; E.perfil.bienestar=clamp((E.perfil.bienestar||70)+22,0,100); aplicarEfectos({moral:2});
  notificar({t:"Te tomaste un respiro",tipo:"bueno",d:"Unos días para ti: bajas el estrés y vuelves con la cabeza fresca. Costó "+plata(costo)+".",bandeja:false});
  guardar(); render();
}
/* eventos de vida personales (procedurales) */
const VIDA_PROC=[
 {t:"Un viejo amigo te pide plata",d:"Un amigo de toda la vida te pide un préstamo para salir de un apuro.",
  op:[
   {t:"Prestarle sin dudar",run:function(){ const m=costoVida(2,8); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-m); aplicarEfectos({moral:3}); return "Le prestaste "+plata(m)+". Los amigos son los amigos."; }},
   {t:"Ayudarlo con la mitad",run:function(){ const m=costoVida(1,4); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-m); return "Le diste una mano parcial ("+plata(m)+")."; }},
   {t:"Decirle que no",run:function(){ E.perfil.bienestar=clamp((E.perfil.bienestar||70)-4,0,100); return "Le dijiste que no. Quedó raro, pero es tu plata."; }}
  ]},
 {t:"Reaparece un amor del pasado",d:"Un ex de otra época te escribe de la nada. La nostalgia golpea.",
  op:[
   {t:"Reconectar o cerrar la puerta",run:function(){ if(E.perfil.pareja){ E.perfil.pareja.nivel=clamp((E.perfil.pareja.nivel||65)+8,0,100); aplicarEfectos({moral:2}); return "Cerraste la puerta por respeto a tu pareja. Lo valora."; } aplicarEfectos({moral:3}); E.perfil.bienestar=clamp((E.perfil.bienestar||70)+6,0,100); return "Sin pareja, reconectaron. La ilusión revive."; }},
   {t:"Dejarlo en visto",run:function(){ return "Ni fu ni fa. La vida sigue."; }}
  ]},
 {t:"Los paparazzi te persiguen",d:"Un fotógrafo te sigue buscando la nota del fin de semana.",
  op:[
   {t:"Sonreír y posar",run:function(){ aplicarRep({publica:5,prensa:3}); return "Saliste simpático en las fotos. Buena prensa."; }},
   {t:"Escaparte",run:function(){ if(Math.random()<0.5){ aplicarRep({publica:-4}); return "Igual sacaron una foto fea."; } return "Zafaste sin fotos."; }}
  ]},
 {t:"Susto de salud",d:"Un dolor te manda al médico de urgencia. Nada grave, pero un aviso.",
  op:[
   {t:"Hacerte todos los chequeos",run:function(){ const m=costoVida(0.4,1.5); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-m); E.perfil.bienestar=clamp((E.perfil.bienestar||70)+12,0,100); return "Te cuidaste ("+plata(m)+"). El cuerpo lo agradece."; }},
   {t:"Ignorarlo y seguir",run:function(){ E.perfil.bienestar=clamp((E.perfil.bienestar||70)-10,0,100); return "Lo dejaste pasar. El estrés va a pasar la cuenta."; }}
  ]},
 {t:"Premio a la trayectoria",d:"Una revista te elige entre las personalidades del año del deporte.",
  op:[
   {t:"Ir a recibirlo con orgullo",run:function(){ aplicarRep({publica:8,credibilidad:4}); aplicarEfectos({moral:3}); return "Discurso emotivo y buena imagen. Bien merecido."; }},
   {t:"Mandar a alguien en tu lugar",run:function(){ aplicarRep({publica:2}); return "No fuiste. Gesto humilde… o desinterés, según quién lo cuente."; }}
  ]},
 {t:"Un familiar necesita ayuda",d:"Un familiar la está pasando mal y recurre a ti.",
  op:[
   {t:"Estar presente y apoyarlo",run:function(){ const m=costoVida(1,5); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-m); aplicarEfectos({moral:4}); E.perfil.bienestar=clamp((E.perfil.bienestar||70)+4,0,100); return "La familia primero. Diste una mano ("+plata(m)+")."; }},
   {t:"Estar poco por el trabajo",run:function(){ E.perfil.bienestar=clamp((E.perfil.bienestar||70)-6,0,100); return "El fútbol te comió el tiempo. Te quedó la culpa."; }}
  ]},
 {t:"Te ofrecen un negocio",d:"Un conocido te propone invertir en un negocio que «no puede fallar».",
  op:[
   {t:"Meterle plata",run:function(){ const m=costoVida(5,20); if(E.personal.bolsillo<m) return "No te alcanzaba, quedó en nada."; E.personal.bolsillo-=m; if(Math.random()<0.45){ const g=Math.round(m*(1.4+Math.random())); E.personal.bolsillo+=g; return "¡Salió bien! Recuperaste "+plata(g)+"."; } return "Se fue todo al tacho. Adiós "+plata(m)+"."; }},
   {t:"Pasar, huele a humo",run:function(){ return "Mejor no. La plata en el bolsillo."; }}
  ]},
 {t:"Crisis de la mediana edad",d:"Te da por replantearte todo. ¿Y si te das ese capricho?",
  op:[
   {t:"Darte el gusto",run:function(){ const m=costoVida(2,10); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-m); E.perfil.bienestar=clamp((E.perfil.bienestar||70)+10,0,100); return "Te diste el gusto ("+plata(m)+"). Terapia cara pero efectiva."; }},
   {t:"Aguantar y meditar",run:function(){ E.perfil.bienestar=clamp((E.perfil.bienestar||70)+4,0,100); return "Respiraste hondo y se pasó. Gratis."; }}
  ]},
 {t:"Un perro te elige en el refugio",d:"En un refugio te mira un perro con cara de «llévame».",
  op:[
   {t:"Adoptarlo",run:function(){ aplicarEfectos({moral:4}); E.perfil.bienestar=clamp((E.perfil.bienestar||70)+10,0,100); return "Nuevo mejor amigo. La casa se llena de alegría."; }},
   {t:"Ahora no",run:function(){ return "Lo dejaste pasar. Igual te quedaste pensando."; }}
  ]}
];
/* 7.9111 · vida cruzada con el poder. `req` (opcional) decide si el evento puede salir con TU estado. */
function _vpGasto(m){ E.personal.bolsillo=Math.max(0,(E.personal.bolsillo||0)-m); }
function _vpBien(d){ E.perfil.bienestar=clamp((E.perfil.bienestar==null?70:E.perfil.bienestar)+d,0,100); }
function _vpPar(d){ if(E.perfil.pareja) E.perfil.pareja.nivel=clamp((E.perfil.pareja.nivel==null?65:E.perfil.pareja.nivel)+d,0,100); }
function _vpSombra(peso,txt){ if(typeof anotarSombra==="function") anotarSombra("favor",peso,txt); }
function _vpSombraMin(n){ return typeof sombraActual==="function"&&sombraActual()>=n; }
function _vpHijos(a,b){ return ((E.perfil&&E.perfil.hijos)||[]).some(h=>{ if(h.fallecido) return false; const ed=edadHijo(h); return ed>=a&&ed<=b; }); }
VIDA_PROC.push(
 {t:"El médico te pide entradas",d:"El médico que te atiende hace años te pide cuatro entradas de platea para el clásico, «para mi hijo, que es hincha». Nunca te ha cobrado una hora de más.",
  op:[
   {t:"Dárselas, salen del club",run:function(){ aplicarGrupos({socios:-2}); _vpBien(2); return "Cuatro platea que otro socio pagó. El doctor te pidió el próximo control sin lista de espera."; }},
   {t:"Comprárselas con tu plata",run:function(){ const m=costoVida(0.2,0.8); _vpGasto(m); return "Le pagaste las entradas ("+plata(m)+"). Se las recibió sin hacer preguntas."; }},
   {t:"Explicarle que no puedes",run:function(){ _vpBien(-2); return "Le dijiste que no. Sonrió, y el próximo control lo agendó su secretaria."; }}
  ]},
 {t:"Tu amigo de infancia ahora es representante",d:"El de la pichanga del barrio maneja tres jugadores y te invita a almorzar. En la sobremesa te pregunta por el mediocampo del club.",
  op:[
   {t:"Almorzar y escucharlo",run:function(){ _vpSombra(6,"almuerzo con un representante amigo"); _vpBien(4); return "Recuerdos buenos, tres nombres sobre la mesa. La cuenta la pagó él."; }},
   {t:"Almorzar sin hablar de trabajo",run:function(){ _vpBien(3); return "Hablaron del barrio y de la pichanga. Cuando llegó la cuenta ninguno dijo nada del club."; }},
   {t:"Cancelar y mandarle un saludo",run:function(){ _vpBien(-4); return "Cancelaste. Entendió, aunque tardó en contestar."; }}
  ]},
 {t:"Tu pareja encuentra un sobre",req:()=>!!E.perfil.pareja&&_vpSombraMin(20),d:"Buscando las llaves, tu pareja encuentra un sobre con plata en el cajón de la ropa. No dice nada: lo deja arriba de la mesa antes de que llegues.",
  op:[
   {t:"Decir que es un pago del club",run:function(){ _vpPar(-6); _vpBien(-3); return "Asintió. El sobre quedó en la mesa hasta la noche."; }},
   {t:"Contarle de dónde viene",run:function(){ _vpPar(-10); _vpBien(-4); return "Te escuchó completo, sin interrumpir. Esa noche durmió en la pieza de al lado."; }},
   {t:"Cambiar de tema y cenar",run:function(){ _vpPar(-14); _vpBien(-4); return "Cenaron con la tele encendida. Nadie tocó el sobre."; }}
  ]},
 {t:"La directora del colegio te trata distinto",req:()=>_vpHijos(6,17),d:"En la reunión de apoderados te da la mano más tiempo que a los demás y te ofrece un cupo extra para un primo. Otros apoderados miran.",
  op:[
   {t:"Aceptar el cupo para tu primo",run:function(){ _vpSombra(5,"cupo en el colegio de tu hijo"); aplicarGrupos({comunidad:-2}); return "El primo entró en marzo. En la reunión siguiente nadie te saludó primero."; }},
   {t:"Agradecer y no decir nada",run:function(){ return "Te fuiste con el saludo y sin el favor. Ella se quedó con la sonrisa puesta."; }},
   {t:"Pedir que te traten como a todos",run:function(){ aplicarRep({credibilidad:2}); _vpBien(-1); return "Lo dijiste en voz alta, delante de otros. En el auto tu hijo no te miró."; }}
  ]},
 {t:"Un dirigente rival te invita a su parcela",d:"El presidente de otro club te invita «sin cámaras». Dice que hay gente que quiere conocerte y que el asado es lo de menos.",
  op:[
   {t:"Ir y escuchar",run:function(){ _vpSombra(8,"asado con dirigentes de otros clubes"); aplicarGrupos({anfp:4}); return "Comiste bien y prometiste poco. Al irte, dos personas anotaron tu número."; }},
   {t:"Ir con alguien de confianza",run:function(){ aplicarGrupos({anfp:2}); return "Fueron los dos, hablaron poco. Se notó que no ibas solo."; }},
   {t:"Decir que tienes partido",run:function(){ _vpBien(1); return "Mandaste un mensaje amable. El presidente contestó con un emoji."; }}
  ]},
 {t:"Un periodista sabe algo tuyo",req:()=>_vpSombraMin(20),d:"El que toma café contigo hace años te pide una primicia: quién sale en el próximo mercado. Te lo dice sin apuro, y sin tocar lo otro que sabe de ti.",
  op:[
   {t:"Darle la primicia",run:function(){ aplicarGrupos({prensa:6,camarin:-4}); _vpSombra(6,"datos filtrados a un periodista"); return "Salió en la portada del lunes. En el camarín preguntaron quién habló."; }},
   {t:"Dejar que publique lo suyo",run:function(){ aplicarRep({credibilidad:-3}); _vpBien(-4); return "Publicó una versión corta de lo que sabía. Duró un día en redes."; }},
   {t:"Cortar el café para siempre",run:function(){ aplicarGrupos({prensa:-6}); _vpBien(-2); return "No volvió a llamar. Su nombre apareció en la columna de al lado."; }}
  ]},
 {t:"Te llaman a las dos de la mañana",d:"Es un dirigente que necesita que hables con alguien «solo para aclarar una duda». En tu casa nadie se movió, pero todos escucharon.",
  op:[
   {t:"Contestar y salir al patio",run:function(){ _vpSombra(10,"llamada de madrugada por un partido"); _vpPar(-6); return "Hablaste diez minutos, en voz baja. Al volver, la luz de la pieza estaba apagada."; }},
   {t:"No contestar",run:function(){ aplicarGrupos({directorio:-3}); return "Sonó cuatro veces. A las nueve tenías dos llamadas perdidas más."; }},
   {t:"Contestar y decir que no",run:function(){ aplicarGrupos({directorio:-4}); aplicarRep({credibilidad:3}); return "Fuiste corto y claro. Del otro lado colgaron sin despedirse."; }}
  ]},
 {t:"Tu sobrino quiere probarse en la cantera",d:"Tu hermana te llama: su hijo de 16 juega en la liga del barrio y quiere una prueba en las inferiores del club. No pide nada más.",
  op:[
   {t:"Conseguirle la prueba",run:function(){ _vpSombra(3,"prueba para un sobrino"); _vpBien(3); return "Fue el sábado a las nueve. El entrenador de inferiores te miró desde lejos."; }},
   {t:"Mandarlo por el canal normal",run:function(){ return "Se anotó como todos. Tu hermana entendió a medias y el niño casi nada."; }},
   {t:"Decirle a tu hermana que no",run:function(){ _vpBien(-3); return "Quedó en silencio en el teléfono. En Navidad se sentó lejos."; }}
  ]},
 {t:"Cuatro hinchas te esperan afuera de tu casa",d:"Están con una bandera enrollada y buena cara. Dicen que solo quieren conversar.",
  op:[
   {t:"Bajar a conversar",run:function(){ aplicarGrupos({hinchada:4}); _vpSombra(6,"conversación con la barra en la puerta de tu casa"); return "Conversaron veinte minutos. Se fueron sin pedir nada, y eso también fue un mensaje."; }},
   {t:"Avisar a conserjería",run:function(){ aplicarGrupos({hinchada:-4}); return "Conserjería les pidió que se retiraran. Una foto llegó a un grupo de WhatsApp."; }},
   {t:"Salir por el estacionamiento",run:function(){ _vpBien(-2); return "Saliste sin que te vieran. Llegaste al club con el corazón acelerado."; }}
  ]},
 {t:"El banco te ofrece un crédito especial",d:"Un ejecutivo te llama «por tu perfil»: una tasa que no le dan ni a los socios. Dice que no hace falta que firmes nada urgente.",
  op:[
   {t:"Aceptar el crédito",run:function(){ const m=costoVida(5,20); E.personal.bolsillo=(E.personal.bolsillo||0)+m; _vpSombra(5,"crédito preferente del banco"); return "Te abonaron "+plata(m)+". Semanas después, el mismo ejecutivo te pidió una foto con el plantel."; }},
   {t:"Pedirlo con la tasa normal",run:function(){ return "Aceptaron la tasa de siempre. El ejecutivo dejó de llamar al mes."; }},
   {t:"Rechazar",run:function(){ return "Le agradeciste y colgaste. No te volvió a llamar."; }}
  ]},
 {t:"Tu pareja pide que hagas una pausa",req:()=>!!E.perfil.pareja,d:"No grita. Te dice, tranquila, que ya no te reconoce cuando llegas del camarín.",
  op:[
   {t:"Prometer unas vacaciones",run:function(){ const m=costoVida(1,4); _vpGasto(m); _vpPar(6); return "Reservaron tres días en el sur ("+plata(m)+"). Ella guardó el mensaje en la cocina."; }},
   {t:"Decir que después de la temporada",run:function(){ _vpPar(-4); return "Dijo que bueno. En su tono no había fecha."; }},
   {t:"Decir que el fútbol es tu vida",run:function(){ _vpPar(-12); _vpBien(-2); return "No discutió. Fue a lavar una taza que ya estaba limpia."; }}
  ]},
 {t:"Tu hijo ya no quiere ser hincha del club",req:()=>_vpHijos(8,16),d:"Llegó del colegio diciendo que se cambió de equipo. En el patio le dijeron que tu club «es de puros ladrones» y quiere que se lo desmientas.",
  op:[
   {t:"Contarle cómo es de verdad",run:function(){ _vpBien(-3); return "Le dijiste lo que sabes y lo que no. Te escuchó sin comer."; }},
   {t:"Regalarle la camiseta del club",run:function(){ const m=costoVida(0.2,0.6); _vpGasto(m); return "Se la probó y se quedó callado ("+plata(m)+"). En la noche la dejó colgada."; }},
   {t:"Reírte y cambiar de tema",run:function(){ _vpBien(-2); return "Se rió también. Te miró más tiempo del necesario."; }}
  ]},
 {t:"Una multa que alguien «arregla»",d:"Llegó a tu casa una multa de tránsito con tu patente. Un conocido del municipio te escribe que él la deja sin efecto en cinco minutos.",
  op:[
   {t:"Dejar que la arregle",run:function(){ _vpSombra(4,"multa de tránsito arreglada por un conocido"); return "Desapareció del sistema esa tarde. Al mes te pidió una entrada."; }},
   {t:"Pagarla tú",run:function(){ const m=costoVida(0.2,0.5); _vpGasto(m); return "La pagaste en línea ("+plata(m)+") y guardaste el comprobante."; }},
   {t:"Pagarla y avisarle que no",run:function(){ const m=costoVida(0.2,0.5); _vpGasto(m); aplicarRep({credibilidad:1}); return "Pagaste ("+plata(m)+"). Él contestó con un pulgar arriba y nada más."; }}
  ]},
 {t:"La señora de la feria quiere explicaciones",d:"Te dice que su marido lleva tres días sin hablarle desde el domingo. El descuento es lo de menos: quiere que le expliques el penal.",
  op:[
   {t:"Explicarle el penal con paciencia",run:function(){ aplicarRep({publica:2}); return "Te escuchó con los brazos cruzados. Se llevó dos kilos de duraznos sin cobrarte."; }},
   {t:"Comprar y sonreír",run:function(){ const m=costoVida(0.2,0.6); _vpGasto(m); return "Compraste sin discutir ("+plata(m)+"). Se despidió sin creerte."; }},
   {t:"Irte rápido",run:function(){ aplicarRep({publica:-1}); return "Apuraste el paso. Escuchaste tu nombre a tu espalda, dicho de otra manera."; }}
  ]},
 {t:"Tu papá llama a las once de la noche",d:"No habla de táctica ni del resultado. Te pregunta si comiste algo.",
  op:[
   {t:"Ir a verlo mañana",run:function(){ _vpBien(5); return "Fuiste y tomaron té en la cocina. Nadie mencionó el partido."; }},
   {t:"Llamarlo mañana con calma",run:function(){ _vpBien(1); return "Al otro día contestó al primer tono, como si nada."; }},
   {t:"Contestar corto: estás cansado",run:function(){ _vpBien(-3); return "La llamada duró cuarenta segundos. Después te quedaste mirando el techo."; }}
  ]},
 {t:"Una sociedad de representantes te quiere de socio",req:()=>(typeof _hayPoder==="function"&&_hayPoder())||_vpSombraMin(20),d:"Un empresario te propone ser socio «pasivo» de una oficina. No tendrías que hacer nada: solo mirar cuando lleguen los nombres.",
  op:[
   {t:"Entrar como socio",run:function(){ const m=costoVida(5,20); E.personal.bolsillo=(E.personal.bolsillo||0)+m; _vpSombra(16,"sociedad con una oficina de representantes"); return "Firmaste una hoja y te depositaron "+plata(m)+". Nadie usó la palabra «conflicto»."; }},
   {t:"Pedir tiempo para pensarlo",run:function(){ return "Te dio un plazo y su tarjeta. La tarjeta sigue en tu billetera."; }},
   {t:"Decir que no, en serio",run:function(){ aplicarRep({credibilidad:3}); return "Lo dijiste sin adornos. Se despidió con una sonrisa que no llegó a los ojos."; }}
  ]}
);
function vidaProcElegibles(){
  return VIDA_PROC.filter(ev=>{ try{ return !ev.req||ev.req(); }catch(e){ return false; } });
}
function dispararVidaProc(){
  if(!E.perfil) return false;
  if(Math.random()>0.14) return false;
  const pool=vidaProcElegibles();
  if(!pool.length) return false;
  modalVidaProc(elige(pool));
  return true;
}
function modalVidaProc(ev){
  modal(box=>{
    box.appendChild(el("div","cab",'<span class="ic">🎭</span><span>Vida personal</span>'));
    const c=el("div","cuerpo"); box.appendChild(c);
    c.appendChild(el("h3","sub",ev.t)); c.appendChild(el("p",null,ev.d));
    const ops=el("div","ops");
    ev.op.forEach(o=>{
      const b=el("button","op"); b.innerHTML='<div class="t">'+o.t+'</div>';
      b.onclick=()=>{ const txt=(o.run&&o.run())||""; notificar({t:"Vida personal: "+ev.t,tipo:"neutro",d:txt,bandeja:false}); guardar(); cerrarModal(); render(); };
      ops.appendChild(b);
    });
    c.appendChild(ops);
  },{cerrarFuera:false});
}

/* ============================================================
   5.1m · Tinder con charla, citas con dilema, hijos que crecen
   ============================================================ */
const CHARLAS_MATCH=[
 {q:"¿El fútbol es trabajo o religión?",
  op:[{t:"Trabajo. A las 7 corto.","n":8},{t:"Religión. Perdón.","n":2},{t:"Los dos, y me va a matar.","n":12}]},
 {q:"Si pierdes un clásico, ¿apareces a cenar?",
  op:[{t:"Aparezco, aunque esté mudo.","n":14},{t:"Me escondo dos días.","n":0},{t:"Te invito igual y pago yo.","n":10}]},
 {q:"¿Qué haces con un domingo libre?",
  op:[{t:"Cancha, asado, siesta.","n":6},{t:"Te lo dedico entero.","n":14},{t:"Duermo y no hablo.","n":4}]},
 {q:"La prensa te va a fotografiar conmigo. ¿Ok?",
  op:[{t:"Que fotografíen. No escondo nada.","n":12},{t:"Palco, no platea. Discretos.","n":8},{t:"Mejor ni salgamos juntos.","n":0}]},
 {q:"Si te echan del club, ¿te quedas en la ciudad?",
  op:[{t:"Me quedo. Acá está mi vida.","n":10},{t:"Me voy a donde me llamen.","n":4},{t:"Depende de si estás tú.","n":14}]},
 {q:"¿Cenas a las 10 o a las 12? El fútbol no avisa.",
  op:[{t:"A las 10, aunque llegue tarde el partido.","n":8},{t:"Cuando termine el partido. Punto.","n":4},{t:"Te aviso y si puedes, esperas.","n":12}]},
 {q:"¿Vienes a la platea o te escondes en el palco?",
  op:[{t:"Platea. Si me putean, me putean.","n":11},{t:"Palco, con menos ruido.","n":7},{t:"Mejor no vengas al estadio.","n":1}]}
];
const DILEMAS_CITA=[
 {t:"Llegas tarde de la conferencia",d:"Te espera hace 40 minutos. La cara no es de chiste.",
  op:[{t:"Pedir perdón y apagar el teléfono",ok:12},{t:"Contar el partido en detalle",ok:-6},{t:"Invitar postre y callarte",ok:8}]},
 {t:"Quiere ir al clásico contigo",d:"Platea, cámaras, la hinchada del otro lado.",
  op:[{t:"Llevarle y presentarle",ok:10},{t:"Conseguirle un palco discreto",ok:6},{t:"Decirle que es mala idea",ok:-8}]},
 {t:"Un hincha te pide una foto en la cita",d:"El momento se corta. Tu pareja te mira.",
  op:[{t:"Una foto y vuelves a la mesa",ok:4},{t:"«Hoy no, estoy ocupado»",ok:10},{t:"Te quedas charlando cinco minutos",ok:-10}]},
 {t:"El directorio te llama en plena cena",d:"El celular vibra. Es el presidente. La mesa se queda muda.",
  op:[{t:"«Ahora no, los llamo mañana»",ok:10},{t:"Sales a atender dos minutos",ok:2},{t:"Pones el altavoz en la mesa",ok:-12}]},
 {t:"Se filtra una foto de la cita",d:"Al otro día aparece en un portal: los dos en la mesa, riendo.",
  op:[{t:"No comentas. La foto habla sola.",ok:6},{t:"Pides que la bajen, haces más ruido",ok:-8},{t:"La subes tú: «sí, estábamos ahí»",ok:10}]}
];
/* 7.9111 · dilemas donde el poder se sienta a la mesa */
DILEMAS_CITA.push(
 {t:"Te pregunta cuánto ganas de verdad",d:"Lo dice entre el postre y el café, mirando la cuenta. Sabe más de lo que ha dicho.",
  op:[{t:"Decirle el número exacto",ok:8},{t:"Redondear hacia abajo",ok:-4},{t:"Preguntarle por qué ahora",ok:-6}]},
 {t:"Un dirigente se sienta en la mesa de al lado",d:"Se acerca a saludarte y a ella no la mira. Se queda quince minutos hablando del mercado.",
  op:[{t:"Presentarla y pedir que la incluya",ok:10},{t:"Hablar rápido y despedirlo",ok:4},{t:"Seguir la conversación con él",ok:-12}]},
 {t:"El celular se enciende sobre la mesa",d:"«El reloj ya está en tu casa». El mensaje es de un representante y ella alcanzó a leerlo.",
  op:[{t:"Decirle qué es y qué harás",ok:8},{t:"Guardar el teléfono sin decir nada",ok:-10},{t:"Bromear que es un error",ok:-4}]},
 {t:"Pide que no vayas a la cancha este domingo",d:"Es el cumpleaños de su mamá y la fecha es de local. No lo dice enojada: lo dice como quien ya sabe la respuesta.",
  op:[{t:"Ir al cumpleaños y oír la radio",ok:12},{t:"Ir un rato y salir temprano",ok:4},{t:"Decirle que no se puede",ok:-10}]},
 {t:"En la mesa de al lado hablan de ti",d:"Perdiste el sábado y alguien cuchichea que a ella «la ves poco». Ella se queda mirando el mantel.",
  op:[{t:"Tomarle la mano y no hablar",ok:8},{t:"Pedir la cuenta y salir",ok:3},{t:"Enfrentar a la mesa de al lado",ok:-8}]},
 {t:"Te propone tres días sin celular",d:"Al sur, sin señal. Tú sabes que en tres días el mercado se mueve.",
  op:[{t:"Aceptar y dejarlo en casa",ok:12},{t:"Aceptar, apagado en la maleta",ok:2},{t:"Decir que después del cierre",ok:-8}]},
 {t:"Tu ex se sienta dos mesas más allá",d:"Llegó con amigos. Tu pareja lo notó antes que tú.",
  op:[{t:"Contarle quién es, sin adornos",ok:8},{t:"Pedir cambiarse de mesa",ok:2},{t:"Saludar como si nada",ok:-6}]},
 {t:"Habla de la casa de antes",d:"La de la esquina, donde el fútbol era un domingo y no un trabajo. Nunca la había nombrado en voz alta.",
  op:[{t:"Prometer volver en algunos años",ok:6},{t:"Llevarla a verla este fin de semana",ok:12},{t:"Decir que ese barrio ya no existe",ok:-6}]}
);
function chatMatch(match){
  asegurarTinder();
  let i=0, pts=0;
  /* 6.23 · pregunta del CLUB con opción de mentir (si mientes, se filtra a la prensa) */
  const joven=(E.plantel||[]).filter(j=>!j.vendido&&!j.cedido&&j.edad<=23&&j.proy>=j.nivel+2).sort((a,b)=>b.proy-a.proy)[0];
  const preguntas=[];
  if(joven) preguntas.push({q:"Entre nosotros… ¿es verdad que vas a vender a "+joven.n+"?", club:true, quien:joven.n,
    op:[{t:"La verdad: capaz, si llega una oferta grande.",n:6,miente:false},
        {t:"Jamás, es intocable. Palabra.",n:11,miente:true},
        {t:"No hablo de pega ni en la cama.",n:8,miente:false}]});
  (typeof mezcla==="function"?mezcla(CHARLAS_MATCH):CHARLAS_MATCH.slice()).slice(0,2).forEach(q=>preguntas.push(q));
  modal(box=>{
    const pintar=()=>{
      box.innerHTML="";
      box.appendChild(el("div","cab",'<span class="ic">💬</span><span>Charla con '+match.n+'</span>'));
      const c=el("div","cuerpo"); box.appendChild(c);
      if(i>=preguntas.length){
        const txt=typeof pensarOffline==="function"?pensarOffline("tinder",{n:match.n,pts:pts}):"";
        c.appendChild(el("p",null,pts>=20?match.n+" se ríe: «ok, invítame ya».":(pts>=8?match.n+" queda a medias. Todavía se puede.":match.n+" se enfría. «escríbeme otro día».")));
        if(txt) c.appendChild(el("p","mini",txt));
        match.charla=pts;
        if(pts>=8){
          const b=el("button","btn-aqua ancho verde","Invitar a salir");
          b.onclick=()=>{ cerrarModal(); invitarSalir(match); };
          c.appendChild(b);
        }
        const x=el("button","btn-aqua ancho gris","Cerrar"); x.style.marginTop="6px";
        x.onclick=()=>{ guardar(); cerrarModal(); render(); }; c.appendChild(x);
        return;
      }
      const q=preguntas[i];
      c.appendChild(el("p",null,q.q));
      if(q.club) c.appendChild(explica("Ojo: lo que digas en la intimidad también se filtra."));
      q.op.forEach(o=>{
        const b=el("button","op"); b.innerHTML='<div class="t">'+o.t+'</div>';
        b.onclick=()=>{ pts+=o.n; if(q.club&&o.miente){ E.flags.tinderMentira={quien:q.quien,con:match.n,idx:E.idx}; } i++; pintar(); };
        c.appendChild(b);
      });
    };
    pintar();
  });
}
/* 6.23 · a las ~4 fechas de mentir en una cita, se filtra a la prensa */
function chequearTinderMentira(){
  const m=E&&E.flags&&E.flags.tinderMentira;
  if(!m) return false;
  if((E.idx-(m.idx||0))<3) return false;
  delete E.flags.tinderMentira;
  aplicarRep({credibilidad:-4}); aplicarGrupos({prensa:-4});
  if(typeof postProc==="function"&&typeof HANDLES_PRENSA!=="undefined")
    postProc(elige(HANDLES_PRENSA),"prensa","Trascendió que el DT le juró a alguien, en la intimidad, que "+m.quien+" era intocable. En el club nadie lo confirma… ni lo desmiente. 👀","malo");
  if(typeof recordar==="function") recordar("prensa","se filtró que le mentiste sobre "+m.quien+" en una cita",{peso:"medio",tono:"malo"});
  if(typeof notificar==="function") notificar({t:"Se filtró tu vida privada",tipo:"malo",bandeja:false,
    d:"Algo que dijiste en una cita sobre "+m.quien+" llegó a la prensa. Golpe a tu credibilidad. Con la vida pública, hasta la almohada habla."});
  guardar();
  return true;
}
function dilemaCita(){
  if(!E.perfil.pareja) return;
  const ev=elige(DILEMAS_CITA);
  modal(box=>{
    box.appendChild(el("div","cab",'<span class="ic">💕</span><span>Cita con '+E.perfil.pareja.n+'</span>'));
    const c=el("div","cuerpo"); box.appendChild(c);
    c.appendChild(el("h3","sub",ev.t)); c.appendChild(el("p",null,ev.d));
    ev.op.forEach(o=>{
      const b=el("button","op"); b.innerHTML='<div class="t">'+o.t+'</div>';
      b.onclick=()=>{
        const costo=costoVida(0.2,0.9); E.personal.bolsillo=Math.max(0,E.personal.bolsillo-costo);
        E.perfil.pareja.nivel=clamp((E.perfil.pareja.nivel||65)+o.ok,0,100);
        E.perfil.bienestar=clamp((E.perfil.bienestar||70)+(o.ok>0?5:-2),0,100);
        aplicarEfectos({moral:o.ok>0?2:-1});
        notificar({t:"Cita: "+ev.t,tipo:o.ok>=0?"bueno":"malo",
          d:(o.ok>=0?E.perfil.pareja.n+" lo toma bien.":E.perfil.pareja.n+" se queda callada.")+" Costó "+plata(costo)+".",bandeja:false});
        guardar(); cerrarModal(); render();
      };
      c.appendChild(b);
    });
  });
}
function edadHijo(h){ return Math.max(0,(E.anio||2026)-(h.nacido||E.anio)); }
function incorporarHijoCantera(h){
  if(h.enPlantel){ if(typeof aviso==="function") aviso(h.nombre+" ya está en el plantel."); return; }
  const pos=elige(["VOL","DEL","DEF"]);
  E.plantel.push({
    n:h.nombre, pos:pos, edad:edadHijo(h)||17, nivel:58, proy:84,
    sueldo:18, valor:80, rasgos:["de la cantera","dinastía"], forma:70, moral:80,
    real:false, contrato:{hasta:(E.anio||2026)+4}, lesion:0, goles:0, partidos:0, tarjetas:0, cansancio:0
  });
  h.enPlantel=true; h.cantera=true;
  aplicarEfectos({moral:3,cantera:2});
  notificar({t:h.nombre+" firma con el club",tipo:"bueno",
    d:"Entra a la cantera. Nivel bajo, techo alto. Si lo quemas, la familia te lo cobra.",bandeja:false});
  guardar(); render();
}
function tickFamilia(){
  if(!E||!E.perfil) return;
  (E.perfil.hijos||[]).forEach(h=>{
    const ed=edadHijo(h);
    if(ed===17 && !h.aviso17){
      h.aviso17=true;
      notificar({t:h.nombre+" cumple 17",tipo:"neutro",
        d:"Puede entrar a la cantera del club. Está en Vida → Familia.",bandeja:true});
    }
  });
  if(E.perfil.pareja){
    E.perfil.pareja.semanasSinCita=(E.perfil.pareja.semanasSinCita||0)+1;
    if(E.perfil.pareja.semanasSinCita>=5){
      E.perfil.pareja.nivel=clamp((E.perfil.pareja.nivel||65)-3,0,100);
    }
    if((E.perfil.pareja.nivel||65)<22 && Math.random()<0.35) romperPareja();
  }
}
function elegirSucesor(tipo){
  if(tipo==="hijo"){ asumirSucesor(); return; }
  if(tipo==="externo"){
    E.dinastia.historial.push({generacion:E.dinastia.generacion,nombre:E.perfil.nombre,hasta:E.anio,edad:edadDT(),titulos:(E.titulos||[]).length,nota:"la sangre no tomó el cargo"});
    E.dinastia.generacion++;
    E.perfil.nombre=elige(["Andrea","Ricardo","Elena","Martín"])+" "+(apellidoDinastia()||"López");
    E.perfil.nacimiento=(E.anio-ri(38,46))+"-03-20";
    E.perfil.pareja=null; E.perfil.tinder={matches:[]}; E.perfil.hijos=[]; E.perfil.bienestar=68;
    E.dinastia.sucesionPendiente=false;
    aplicarRep({publica:-3}); aplicarEfectos({capital:-8});
    notificar({t:"Llegó un DT de afuera",tipo:"neutro",d:E.perfil.nombre+" toma el cargo. La familia cede el escritorio, no el linaje.",bandeja:false});
    guardar(); render();
  }
}
