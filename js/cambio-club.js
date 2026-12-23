"use strict";
/* ============================================================
   FUTBOLINI · cambio-club.js  (7.9161)
   Te echan (o te vas) y el fútbol sigue. Antes, aceptar otro club armaba una partida nueva: las divisiones volvían a
   las del primer año, todos los planteles se reiniciaban y el botón de «empezar desde abajo» te devolvía a 2026
   aunque estuvieras en 2034. Ahora:
   - el año se cierra con tu club de antes; si te echaron a mitad de temporada, lo que quedaba se juega SIN TI;
   - asumes en enero del año siguiente, en la división donde ese club está HOY y con el plantel que tiene HOY;
   - tu club anterior se queda con sus jugadores; si vuelves, la deuda que dejaste te está esperando;
   - llaman tres clubes a la altura de tu nombre, no todos los que existen, y no cambian al recargar.
   ============================================================ */
/* lo que es TUYO y no del club (7.9110): viaja contigo */
const PERSONALES=["perfil","personal","logros","sombra","records","dinastia","config","_slot","plopLikes","plopVerif"];
/* tu carrera, que el resto de una temporada jugada sin ti no puede tocar */
const TU_CARRERA=["rep","repHist","carrera","titulos","cronica","historialAnual","timeline","memoria","estrellas","estrellasIni","_estRes","coincidencias","divergencias"];
/* lo que es del MUNDO y sigue igual aunque cambies de escritorio */
const DEL_MUNDO=["ligaMod","zonaSeg","tempBase","cpu","mundoSemilla","_simSal"];
const VETO_CLUB=3;   /* años que tarda en volver a llamarte el club que te echó */

function ligasDelMundo(){
  const m=E.ligaMod, moderna=E.eraBase===2026||E.eraBase==="2026b"||E.eraBase==="2026c";
  if(moderna&&m) return [2026,"2026b","2026c"].filter(k=>Array.isArray(m[k])).map(k=>({base:k,ids:m[k].slice()}));
  return [{base:E.eraBase,ids:LIGA_ACT.map(c=>c.id)}];
}
function _ligaDe(id){ return ligasDelMundo().filter(l=>l.ids.indexOf(id)>=0)[0]||null; }
function nombreLigaDe(base){ return base==="2026b"||base==="2026c"?_nombreDiv(base):(typeof base==="number"?"Primera División":((typeof ERA==="object"&&ERA[base]&&ERA[base].n)||"la liga")); }
/* cómo va (o cómo terminó) un club este año: tu tabla si es de tu liga, la del mundo si no */
function puestoDe(id){
  let tab=(E.tabla&&E.tabla[id])?E.tabla:null;
  if(!tab) Object.keys((E.mundo&&E.mundo.ligas)||{}).forEach(k=>{ const L=E.mundo.ligas[k]; if(L&&L.tab&&L.tab[id]) tab=L.tab; });
  if(!tab||!Object.keys(tab).some(k=>(tab[k].pj||tab[k].pts||0)>0)) return 0;
  const o=Object.keys(tab).sort((a,b)=>(tab[b].pts-tab[a].pts)||((tab[b].gf-tab[b].gc)-(tab[a].gf-tab[a].gc))||(tab[b].gf-tab[a].gf)||(a<b?-1:1));
  return o.indexOf(id)+1;
}
/* cuánto nombre necesitas para que te llamen */
function exigenciaDe(id,base){
  const f=_fuerzaClubId(id);
  if(base==="2026c") return 0;
  if(base==="2026b") return clamp(Math.round((f-48)*1.3),4,34);
  if(base===2026) return Math.max(18,Math.round((f-50)*1.7));
  return Math.max(0,Math.round((f-52)*1.6));
}
function pesoDeTuNombre(){ return E.rep.publica*0.7+E.rep.credibilidad*0.3+Math.min(24,(E.titulos||[]).length*4); }
/* no te llama el que ya te echó hace poco ni el clásico rival del club donde estabas */
function clubTeVeta(id){ return id===E.club||(typeof esClasico==="function"&&esClasico({rivalId:id}))||((E.carrera&&E.carrera.clubes)||[]).some(c=>c.club===id&&E.anio-(c.hasta||0)<VETO_CLUB); }
function _azarOferta(que){ return azarFijo(semilla("oferta|"+que+"|"+E.club+"|"+E.anio+"|"+((E.carrera&&E.carrera.despidos)||0)+"|"+(E.mundoSemilla||""))); }
function _revolver(l,rr){ const a=l.slice(); for(let i=a.length-1;i>0;i--){ const k=Math.floor(rr()*(i+1)), t=a[i]; a[i]=a[k]; a[k]=t; } return a; }
function _clubesPosibles(){
  const info=datosEra(E.eraBase).info, out=[];
  ligasDelMundo().forEach(l=>l.ids.forEach(id=>{ if(info[id]&&!clubTeVeta(id)) out.push({id:id,n:info[id].n,base:l.base,exigencia:exigenciaDe(id,l.base)}); }));
  return out;
}
/* tres llamados de clubes a tu altura (los diez más exigentes que tu nombre alcanza, sorteados una vez).
   Tu último club también pesa: de Lota Schwager no se salta a la Católica por caer bien; los títulos sí acortan el camino */
function ofertasDeTrabajo(){
  if(!E||E.flags.cisma) return [];
  const mia=_ligaDe(E.club), p=Math.min(pesoDeTuNombre(),(mia?exigenciaDe(E.club,mia.base):0)+14+(E.titulos||[]).length*5);
  const van=_clubesPosibles().filter(c=>c.exigencia>0&&c.exigencia<=p).sort((a,b)=>(b.exigencia-a.exigencia)||(a.id<b.id?-1:1)).slice(0,10);
  return _revolver(van,_azarOferta("nombre")).slice(0,3).sort((a,b)=>b.exigencia-a.exigencia);
}
/* 7.59 · nunca hay game over: el fondo del fútbol de ESTE mundo siempre te da una chance */
function ofertaDeRescate(){
  if(!E) return [];
  const L=ligasDelMundo(), fondo=L[L.length-1].base, ya=ofertasDeTrabajo().map(o=>o.id);
  const pool=_clubesPosibles().filter(c=>c.base===fondo&&ya.indexOf(c.id)<0).sort((a,b)=>(_fuerzaClubId(a.id)-_fuerzaClubId(b.id))||(a.id<b.id?-1:1)).slice(0,8);
  return _revolver(pool,_azarOferta("fondo")).slice(0,2);
}
function temporadaCerrada(){ return !!(E&&E.cronica&&E.cronica[0]&&E.cronica[0].anio===E.anio); }
function _tomar(llaves){ const o={}; llaves.forEach(k=>{ if(E[k]!==undefined) o[k]=clonarPartida(E[k]); }); return o; }
/* el resto de la temporada, sin ti: el club la termina y tú no cobras ni sumas nada. Devuelve en qué puesto quedó */
function terminarSinTi(){
  const mio=_tomar(PERSONALES.concat(TU_CARRERA)), bulk=E._bulkSim, no=E.flags.diosNoEchar;
  E._bulkSim=true; E.flags.diosNoEchar=true; E.carrera.enParo=false;
  for(let k=0;k<12&&proximoPartido();k++){ if(E.dinastia) E.dinastia.sucesionPendiente=false; if(typeof delegarCrisis==="function") delegarCrisis(); avanzarRapido(true); }
  finDeTemporada();
  if(E.liguillaPend){ const s=simularLiguilla(E.liguillaPend.rival,0); liguillaResolverAscenso(s.gano); }
  const puesto=puestoDe(E.club);
  Object.keys(mio).forEach(k=>{ E[k]=mio[k]; });
  E._bulkSim=bulk; if(no===undefined) delete E.flags.diosNoEchar; else E.flags.diosNoEchar=no;
  return puesto;
}
/* un jugador del mundo pasa a tu camarín: contrato vigente, sin marcas del mercado */
function _plantelRecibido(id){
  const pl=(cpuPlantel(id)||[]).filter(j=>j&&j.n);
  if(pl.length<16) return null;
  const rr=azarFijo(semilla("recibo|"+id+"|"+E.anio));
  return pl.map(j=>{ const x=Object.assign({},j,{vendido:false,cedido:null,goles:0,partidos:0,tarjetas:0,amarillas:{},lesion:0,minutosTemporada:0,forma:j.forma||68,moral:j.moral||68,rasgos:(j.rasgos||[]).slice(),contrato:Object.assign({},j.contrato)});
    ["precio","pidesueldo","club","clubId","estado","ventaFin","futura","promesaRol","prestamo"].forEach(k=>{ delete x[k]; });
    if((x.contrato.hasta||0)<=E.anio) x.contrato.hasta=E.anio+1+Math.floor(rr()*3);
    return x; });
}
function aceptarClub(id){
  if(!E||id===E.club) return false;
  const viejo=E.club, viejoN=E.clubNombre, medio=!temporadaCerrada();
  const puestoViejo=medio?terminarSinTi():puestoDe(viejo), puestoNuevo=puestoDe(id), liga=_ligaDe(id);
  const cupos=(liga&&typeof cuposDesdeTemporada==="function"&&puestoNuevo&&liga.base!=="2026c"&&E.eraBase!=="arg2026")?cuposDesdeTemporada(puestoNuevo,false,liga.base==="2026b"):{};
  if(!liga) return false;
  /* lo que dejaste en la caja queda anotado: si vuelves, te espera */
  const paso=((E.carrera&&E.carrera.clubes)||[]).filter(c=>c.club===viejo).pop();
  if(paso) paso.dejo={plata:Math.round(E.plata),deuda:Math.round(E.deuda)};
  E.carrera.enParo=false;
  nuevoAnio();
  const tuyo=_tomar(PERSONALES.concat(TU_CARRERA)), estado=_tomar(DEL_MUNDO), modo=E.modo, anio=E.anio, seBajo=!!(E.flags&&E.flags.diosNoEchar);
  const plantel=_plantelRecibido(id), quedan=E.plantel.filter(j=>j&&!j.vendido).map(j=>Object.assign({},j,{cedido:null}));
  estado.flags={cupoLib:!!cupos.lib&&(liga.base===2026||liga.base==="2026b"),cupoSud:!!cupos.sud};
  if(estado.cpu&&estado.cpu.sq){ delete estado.cpu.sq[id]; if(quedan.length>=14) estado.cpu.sq[viejo]=quedan; }
  const ok=nuevaPartida(id,anio,modo,{sigue:{base:liga.base,estado:estado,plantel:plantel}});
  Object.keys(tuyo).forEach(k=>{ E[k]=tuyo[k]; });
  if(ok===false||E.club!==id) return false;
  if(E.sombra){ E.sombra.ultEvento=-99; E.sombra.ultFavor=-99; }   /* se miden en fechas del año (idx), que vuelve a 0 */
  if(seBajo) E.flags.diosNoEchar=true;
  if(typeof normalizarEstado==="function") normalizarEstado();
  E.carrera.club=id; E.carrera.desde=E.anio; E.carrera.enParo=false; E.carrera.malos=0;
  const antes=E.carrera.clubes.filter(c=>c.club===id&&c.dejo).pop();
  if(antes){ E.deuda=Math.max(E.deuda,Math.round(antes.dejo.deuda*Math.pow(0.85,Math.max(0,E.anio-antes.hasta)))); }
  aplicarGrupos({directorio:10,prensa:5});
  if(!E._bulkSim) notificar({t:"Asumes en "+E.clubNombre,tipo:"neutro",bandeja:true,
    d:(puestoNuevo?"El año pasado terminó "+ordinal(puestoNuevo)+". ":"")+"Recibes "+E.plantel.length+" jugadores, "+plata(E.plata)+" en caja y "+(E.deuda>0?plata(E.deuda)+" de deuda.":"ninguna deuda.")+
      (antes&&antes.dejo.deuda>50?" Parte de esa deuda es la que dejaste tú en "+antes.hasta+".":"")+
      (medio&&puestoViejo?" "+viejoN+", sin ti, terminó "+ordinal(puestoViejo)+".":"")});
  guardar();
  return true;
}
/* ---------- la pantalla ---------- */
function _filaOferta(o){
  const D=datosEra(E.eraBase), caja=D.caja[o.id]||{}, puesto=puestoDe(o.id), dejo=E.carrera.clubes.filter(c=>c.club===o.id&&c.dejo).pop();
  const b=el("button","op oferta-club");
  b.innerHTML=((typeof escudoHTML==="function")?escudoHTML(o.id,40,""):"")+'<span><b class="t">'+escHtml(o.n)+'</b><span class="d">'+escHtml(nombreLigaDe(o.base))+(puesto?" · "+(temporadaCerrada()?"terminó ":"va ")+ordinal(puesto):"")+
    "<br>Caja "+plata(caja.plata||0)+" · deuda "+plata(caja.deuda||0)+(dejo?"<br>Ya estuviste ahí hasta "+dejo.hasta+".":"")+"</span></span>";
  b.onclick=()=>{ if(!aceptarClub(o.id)){ aviso("Ese club ya contrató a otra persona."); return; } SEC="escritorio"; render(); aviso("Asumes en "+E.clubNombre); };
  return b;
}
function pantallaSinClub(){
  const p=panel("Estás sin club","🚪","alerta"), c=p.cuerpo, quemado=estadoCarrera()!=="ok";
  c.appendChild(el("h2","tit","Te sacaron de "+escHtml(E.clubNombre)));
  c.appendChild(el("p",null,escHtml(E.carrera.motivo||"")));
  if(!temporadaCerrada()) c.appendChild(el("p","mini","El campeonato sigue sin ti. Lo que elijas empieza en enero de "+(E.anio+1)+"."));
  const of=quemado?[]:ofertasDeTrabajo(), fondo=ofertaDeRescate();
  if(of.length){ c.appendChild(el("h3","sub","Te llaman")); of.forEach(o=>c.appendChild(_filaOferta(o))); }
  if(fondo.length){
    c.appendChild(el("h3","sub",of.length?"O empezar desde abajo":"Solo te contestan abajo"));
    if(quemado) c.appendChild(el("p","mini","Arriba nadie quiere salir en la foto contigo."));
    fondo.forEach(o=>c.appendChild(_filaOferta(o)));
  }
  const b=el("button","btn-aqua ancho gris","Retirarme del fútbol"); b.style.marginTop="8px";
  b.onclick=()=>{ if(confirm("¿Dejas el fútbol para siempre? Esta partida termina aquí.")){ finDeCarrera("Decidiste no seguir."); render(); } };
  c.appendChild(b);
  return p;
}
