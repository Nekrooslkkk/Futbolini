"use strict";
/* ============================================================
   FUTBOLINI · js/momentos.js (7.9156) — LAS PREGUNTAS SALEN DEL PARTIDO
   El autor: "más preguntas, mejores órdenes". Antes la charla en vivo solo miraba el marcador (abajo, arriba, empate) y sacaba
   6 frases al azar de una lista de 8. Ahora mira lo que está pasando: quién vio la roja, quién tiene amarilla, quién no da más,
   qué cambió el otro técnico, si los tienen encerrados, si la tribuna silba… con los nombres de los que están en la cancha.
   Las opciones hacen lo que dicen: "entra Fulano por Zutano" es un cambio de verdad (gasta cambio y parada), "marca encima"
   manda a uno detrás de él en la cancha, "que no meta la pierna" baja la chance de la segunda amarilla.
   SITUACIONES[]: {id, peso, urge?, cuando(P,x) → datos o null, arma(P,dato) → {t,d,op}}. x = lectura del partido (lecturaVivo).
   Un momento urgente (roja, cambio del rival) para el partido al tiro: momentoUrgente(P,ev), 4 por partido como máximo.
   ============================================================ */
const URGENTES_MAX=4;
let _momCache=null;   /* la pregunta abierta: si se vuelve a pintar, es la misma (no otra al azar) */
function _nj(j){ return escHtml(typeof j==="string"?j:((j&&j.n)||"")); }
function _minMar(P){ const m=miMarcador(P); return "van "+m[0]+"-"+m[1]; }
/* ---------- qué está pasando ---------- */
function lecturaVivo(P){
  const m=miMarcador(P), dom=(P.dom||[]).slice(-4), s=P.stats||{};
  const campo=(P.once||[]).filter(j=>j.pos!=="ARQ"), g=(P.golesDetalle||[]);
  return {min:P.min, yo:m[0], otro:m[1], dif:m[0]-m[1], dom:dom.length?dom.reduce((a,b)=>a+b.v,0)/dom.length:0, s:s, campo:campo,
    ultRiv:g.filter(x=>!x.propio).slice(-1)[0]||null, ultMio:g.filter(x=>x.propio).slice(-1)[0]||null,
    riv:_nj(P.part.rivalNombre||"el rival"), cambia:puedeCambiarVivo(P), banca:puedeCambiarVivo(P)?bancaPartido(P):[]};
}
function puedeCambiarVivo(P){
  if((P.cambios||0)>=(P.cambiosMax||3)) return false;
  const v=P.ventanasMax||99; return v>=99||(P.min>=45&&P.min<=47)||(P.ventanas||0)<v;
}
function _mejor(l){ return l.slice().sort((a,b)=>((b.nivel||0)+(b.forma||70)*0.12)-((a.nivel||0)+(a.forma||70)*0.12))[0]||null; }
function _peor(l){ return l.slice().sort((a,b)=>((a.nivel||0)+(a.forma||70)*0.12-(a.cansancio||0)*0.6)-((b.nivel||0)+(b.forma||70)*0.12-(b.cansancio||0)*0.6))[0]||null; }
function _supl(x,pos,menos){ return _mejor(x.banca.filter(j=>(!pos||j.pos===pos)&&j!==menos)); }
/* opción con cambio de verdad */
function _opCambio(P,sale,entra,t,d,ef){
  if(!sale||!entra||sale===entra) return null;
  return {t:t, d:d, ef:ef||{}, ex:[["🔄","entra "+_nj(entra)+" por "+_nj(sale)]], hace:P=>{
    const ok=hacerCambio(P,sale,entra); P._ventanaAbierta=false; return ok?entra.n+" entra por "+sale.n:"No se pudo hacer el cambio"; }};
}
function _marca(P,j,d){ return j?{t:"Marca encima de "+_nj(j),d:d||"Uno de los tuyos lo sigue hasta el baño.",ef:{},ex:[["👤","lo siguen por toda la cancha"],["🛡","más orden atrás"]],hace:P=>{ gritoPoner(P,"marca",j); return null; }}:null; }
function _grito(id,t,d,ef){ const g=gritoDe(id); return {t:t,d:d,ef:Object.assign({},ef||{}),ex:[["📣",g.n.toLowerCase()]],hace:P=>{ gritoPoner(P,id,null,true); return null; }}; }
/* ---------- situaciones ---------- */
const SITUACIONES=[
{id:"roja_mia",peso:100,urge:true,cuando:(P,x)=>P._urg&&P._urg.tipo==="roja"?P._urg:null,arma:(P,ev,x)=>{
  const del=_peor(x.campo.filter(j=>j.pos==="DEL")), def=ev.pos==="DEF"?_supl(x,"DEF"):_supl(x,"VOL");
  return {t:"Te quedaste con "+(P.once.length),d:"Minuto "+x.min+", "+_minMar(P)+". Expulsaron a "+_nj(ev.quien)+". Los que quedan te miran a ti.",op:[
    _opCambio(P,del,def,"Sacar un delantero y rearmar atrás",_nj(del)+" va a salir puteando. El equipo queda parado.",{orden:2.5,ataque:-1}),
    {t:"Dos líneas de cuatro y uno arriba",d:"4-4-1. Se corre más y se piensa menos.",ef:{orden:3.5,ataque:-2,riesgoPlan:-1}},
    {t:"Jugar igual, que corra la pelota",d:"Con uno menos también se juega. Cansa el doble.",ef:{orden:1,ataque:1,desgaste:2}},
    x.dif<=0?{t:"Ir a buscarlo igual",d:"Si entra, eres un genio. Si no, te comes tres.",ef:{ataque:3.5,riesgoPlan:3,desgaste:3}}:null,
    {t:"Enfriar: que el arquero se demore y uno se tire",d:"Feo y efectivo. Nadie lo va a contar con orgullo.",ef:{orden:2,ataque:-1.5,desgaste:-1.5}},
    {t:"Encima del cuarto árbitro hasta que escuche",d:"A veces la próxima dudosa te la dan. A veces te echan a ti.",ef:{},ex:[["🎲","puede salir mal","malo"]],hace:P=>{
      if(Math.random()<0.38){ P.arb=(P.arb||0)+2; return "Te escuchó. La próxima dudosa puede ser tuya"; } P.empuje-=0.7; return "Te amonestaron, y el equipo se quedó mirando la banca"; }}]}; }},
{id:"roja_rival",peso:100,urge:true,cuando:(P,x)=>P._urg&&P._urg.tipo==="rojaRival"?P._urg:null,arma:(P,ev,x)=>{
  const del=_supl(x,"DEL"), sale=_peor(x.campo.filter(j=>j.pos==="DEF"))||_peor(x.campo);
  return {t:"Ellos quedaron con "+P.rivalPlantel.length,d:"Echaron a "+_nj(ev.quien)+" en el "+x.min+"'. "+(x.dif>0?"Van ganando y con uno más: lo único que falta es que se confíen.":"Hay uno libre en alguna parte de la cancha. Hay que encontrarlo."),op:[
    _grito(Math.random()<0.5?"izq":"der","Abrir la cancha y buscar al que sobra","Con diez no alcanzan a tapar los costados.",{ataque:2.5,desgaste:1}),
    _opCambio(P,sale,del,"Sacar un defensa y meter otro 9","No necesitas cuatro atrás para marcar a uno.",{ataque:2,riesgoPlan:1}),
    _grito("corto","Tocar hasta que se cansen","El que corre detrás de la pelota se muere a los setenta.",{ataque:1.5,orden:1.5}),
    {t:"Apretarlos en la salida",d:"Con uno menos, cada pelota atrás les quema.",ef:{ataque:3,desgaste:3,riesgoPlan:1}},
    {t:"No volverse locos: una contra y chao",d:"Más de un equipo perdió contra diez por creerse el cuento.",ef:{orden:3}}]}; }},
{id:"cambio_rival",peso:90,urge:true,cuando:(P,x)=>P._urg&&P._urg.tipo==="cambioRival"?P._urg:null,arma:(P,ev,x)=>{
  const quien=ev.entra?"Entró "+_nj(ev.entra)+" por "+_nj(ev.sale)+". ":"", e=P.rivalPlantel.find(j=>j.n===ev.entra);
  if(ev.plan==="cierra") return {t:x.riv+" se metió atrás",d:quien+"Todos detrás de la pelota. "+(x.dif<0?"No van a salir más: hay que ir a sacarlos.":"No van a salir más."),op:[
    _grito("corto","Mover de lado a lado hasta que se abran","Aburrido. Funciona.",{ataque:1.5,orden:1}),
    _opCambio(P,_peor(x.campo.filter(j=>j.pos==="VOL")),_supl(x,"DEL"),"Un volante menos, un delantero más","Dos en el área para que alguien quede solo.",{ataque:2,riesgoPlan:1}),
    {t:"Rematar de lejos",d:"Con tanta pierna adelante, alguna se desvía.",ef:{ataque:2,orden:0.5}},
    {t:"Llenar el área de centros",d:"Uno de cada treinta entra. Tira treinta.",ef:{ataque:2.5,riesgoPlan:1,desgaste:1}},
    x.dif>=0?{t:"Conformarse: el resultado sirve",d:"Nadie te aplaude. En la tabla vale lo mismo.",ef:{orden:3,ataque:-2,desgaste:-1.5}}:null]};
  return {t:x.riv+" sale a buscarlo",d:quien+"Adelantaron las líneas y atrás les quedó campo.",op:[
    _marca(P,e&&e.pos!=="DEF"?e:figuraRival(P)),
    {t:"Esperarlos y salir de contra",d:"Con ese espacio, a los rápidos les sobra una.",ef:{ataque:3,orden:1,riesgoPlan:1}},
    _opCambio(P,_peor(x.campo.filter(j=>j.pos==="DEL")),_supl(x,"DEF"),"Un central más","Tres atrás para sus dos de arriba.",{orden:2.5,ataque:-1}),
    _grito("corto","Esconderles la pelota","El que quiere atacar sin pelota se desespera.",{orden:1.2,ataque:1}),
    {t:"Devolverles la mano: arriba también",d:"Partido de ida y vuelta. Que gane el que la meta.",ef:{ataque:4,riesgoPlan:3,desgaste:2}}]}; }},
{id:"comienzo",peso:60,cuando:(P,x)=>x.min<=20?{}:null,arma:(P,_,x)=>{
  const f=figuraRival(P), como=x.dom<-0.12?"te salió a apretar arriba":(x.dom>0.12?"te está esperando atrás":"te juega de igual a igual");
  return {t:"Ya se vio cómo viene "+x.riv,d:"Va un rato y ya se nota: "+x.riv+" "+como+(f?". La pelota pasa siempre por "+_nj(f):"")+".",op:[
    _marca(P,f,"Si no la toca él, no la toca nadie."),
    x.dom<-0.12?_grito("directo","Saltarse el medio: pelotazo al 9","Si aprietan arriba, atrás quedan mano a mano.",{ataque:1}):_grito("corto","Pelota al piso, sin apuro","Que se acostumbren a mirarla.",{orden:1}),
    {t:"Subirle dos cambios al ritmo",d:"Los primeros veinte se ganan corriendo. Los últimos veinte se pagan.",ef:{ataque:3,desgaste:3}},
    {t:"Mirar otro rato antes de tocar nada",d:"Todavía no muestran todo.",ef:{orden:1.5}},
    _grito("arriba","Achicar hacia adelante","Que respiren tu aliento.",{ataque:1})]}; }},
{id:"amarilla",peso:62,cuando:(P,x)=>{ if(x.min<22||x.min>86) return null; const am=P.amar||{}, l=x.campo.filter(j=>am[j.n]&&!(P.cuidado&&P.cuidado[j.n]));
    return l.length?{j:l.sort((a,b)=>({DEF:2,VOL:1,DEL:0}[b.pos]||0)-({DEF:2,VOL:1,DEL:0}[a.pos]||0))[0]}:null; },arma:(P,q,x)=>{
  const j=q.j, s=_supl(x,j.pos), riv=(P.rivalPlantel||[]).find(r=>P.amarRiv&&P.amarRiv[r.n]&&r.pos!=="ARQ"), cuida=P=>{ (P.cuidado=P.cuidado||{})[j.n]=1; };
  return {t:_nj(j)+" juega con amarilla",d:"Acaba de llegar tarde otra vez y el árbitro lo tiene mirado. Una más y quedas con diez.",op:[
    _opCambio(P,j,s,"Sacarlo antes de que lo echen","Va a salir enojado. Mejor enojado que expulsado.",{orden:0.5}),
    {t:"Que no meta la pierna",d:"Marca de lejos, y se nota.",ef:{orden:-1},ex:[["🟨","baja mucho el riesgo de la roja"]],hace:P=>{ cuida(P); return null; }},
    {t:"Que lo cubra un compañero",d:"Dos para la pega de uno: aparece un hueco en otra parte.",ef:{ataque:-1,orden:0.5},ex:[["🟨","baja el riesgo de la roja"]],hace:P=>{ cuida(P); return null; }},
    {t:"Confiar en él",d:"Le gusta jugar al filo. Y a ti también, hasta que lo echen.",ef:{ataque:1,orden:0.5},ex:[["🟥","la roja sigue ahí","malo"]]},
    riv?{t:"Hacer lo mismo: encarar a "+_nj(riv),d:"Ellos también tienen uno amonestado. Que le caigan todas a él.",ef:{ataque:1.5,desgaste:0.5},ex:[["🟨","puede ver la segunda"]],hace:P=>{ (P.apretado=P.apretado||{})[riv.n]=1; return null; }}:null]}; }},
{id:"cansado",peso:58,cuando:(P,x)=>{ if(x.min<50) return null; const j=x.campo.slice().sort((a,b)=>(b.cansancio||0)-(a.cansancio||0))[0]; return j&&(j.cansancio||0)>=11?{j:j}:null; },arma:(P,q,x)=>{
  const j=q.j, s=_supl(x,j.pos), otro=_mejor(x.banca.filter(b=>b!==s&&b.pos!=="ARQ"));
  return {t:_nj(j)+" no da más",d:"Se agarra las rodillas en cada saque. Le queda un pique, dos con suerte. Minuto "+x.min+", "+_minMar(P)+".",op:[
    _opCambio(P,j,s,"Cambiarlo ahora","Puesto por puesto. Piernas nuevas.",{orden:0.5,ataque:0.5,desgaste:-1}),
    _opCambio(P,j,otro,"Cambiarlo y mover el equipo",otro&&otro.pos==="DEF"?"Entra uno que marca: te cierras un poco.":"Entra otro que juega distinto.",otro&&otro.pos==="DEF"?{orden:1.5}:{ataque:1.5}),
    {t:"Que se quede quieto y toque de primera",d:"Un jugador menos para correr, uno más para pensar.",ef:{orden:-0.8,ataque:0.4},hace:P=>{ j.cansancio=Math.max(0,(j.cansancio||0)-3); return null; }},
    _grito("calma","Bajar el ritmo de todos","Los otros también andan con la lengua afuera.",{orden:1}),
    {t:"Que aguante, no hay otro como él",d:"Así se rompen los músculos.",ef:{ataque:1.5,desgaste:1},ex:[["🚑","se puede lesionar","malo"]],hace:P=>{
      if(P.once.indexOf(j)>=0&&Math.random()<0.14){ j.lesion=ri(2,5); P.lesionados.push(j.n); linea(P,P.min,j.n+" picó, se agarró atrás del muslo y se tiró al pasto. Avisado estaba.","grave"); recambioPorLesion(P,j); return j.n+" se rompió"; } return null; }}]}; }},
{id:"gol_recibido",peso:66,cuando:(P,x)=>x.ultRiv&&x.min-x.ultRiv.min<=6&&x.dif<=1?{g:x.ultRiv}:null,arma:(P,q,x)=>{
  const mal=_peor(x.campo.filter(j=>j.pos==="DEF")), j=P.rivalPlantel.find(r=>r.n===q.g.quien);
  return {t:x.dif===0?"Les empataron":"Les hicieron el gol",d:_nj(q.g.quien)+" la metió en el "+q.g.min+"'. Tu equipo camina hacia el medio con la cabeza abajo.",op:[
    {t:"Juntarlos en el círculo",d:"Treinta segundos. Nadie lo ve por la tele.",ef:{orden:2.5,ataque:0.5}},
    {t:"Salir al tiro a responder",d:"Con rabia se corre más y se piensa menos.",ef:{ataque:3.5,riesgoPlan:2,desgaste:2}},
    _grito("corto","Dos minutos con la pelota","Que se les pase la euforia a ellos y el susto a ustedes.",{orden:1.2}),
    _marca(P,j,"La próxima no la recibe solo."),
    mal?{t:"Encarar a "+_nj(mal)+" delante de todos",d:"La marca se arregla. Lo de él, el lunes se verá.",ef:{orden:2},ex:[["💢","queda dolido contigo","malo"]],hace:P=>{ mal.moral=clamp((mal.moral||70)-6,0,100); return null; }}:null]}; }},
{id:"encerrados",peso:60,cuando:(P,x)=>x.min>=22&&x.dom<=-0.3?{}:null,arma:(P,_,x)=>({t:"Los tienen encerrados",d:"Minuto "+x.min+": "+x.riv+" recupera y vuelve, recupera y vuelve. Tu arquero ya no sabe a quién dársela.",op:[
    {t:"Una falta táctica y respirar",d:"En la mitad de la cancha, lejos del arco. Alguien se lleva la amarilla.",ef:{orden:2,desgaste:-1},ex:[["🟨","puede costar una amarilla","malo"]],hace:P=>{ if(Math.random()<0.4) tarjetaTramo(P,P.min,true); return null; }},
    _grito("directo","Pelotazo al 9 y que la aguante","Cada segundo que la tenga él, los otros diez salen.",{orden:0.8}),
    _opCambio(P,_peor(x.campo.filter(j=>j.pos==="DEL")),_supl(x,"VOL"),"Un volante más","El problema está en el medio: ahí son menos.",{orden:1.8}),
    _grito("arriba","Salir a apretarlos","El que espera, sufre. El que sale, se arriesga.",{ataque:1.2,desgaste:1}),
    _grito("atras","Todos atrás y que se aburran","Aguantar también es jugar.",{orden:1.8})]})},
{id:"no_entra",peso:56,cuando:(P,x)=>x.min>=30&&x.dom>=0.3&&x.dif<=0?{}:null,arma:(P,_,x)=>({t:"Los tienes contra el arco y no entra",d:(x.s.remMio||0)+" remates y "+_minMar(P)+". De tanto ir se empiezan a apurar.",op:[
    {t:"Calma: la próxima se la pasan a uno solo",d:"El apuro patea a la tribuna.",ef:{ataque:1.5,orden:1.5}},
    _opCambio(P,_peor(x.campo.filter(j=>j.pos!=="DEL")),_supl(x,"DEL"),"Otro delantero al área","Que el central tenga que elegir a quién marcar.",{ataque:2,riesgoPlan:1}),
    _grito(Math.random()<0.5?"izq":"der","Cargar todo por un lado","Dos contra uno en la banda, una y otra vez.",{ataque:1.5}),
    {t:"Rematar de donde sea",d:"El arquero también se cansa.",ef:{ataque:3,orden:-1}},
    {t:"Ojo con la contra: uno siempre atrás",d:"Es el libreto de siempre: dominas noventa minutos y pierdes en uno.",ef:{orden:2.5}}]})},
{id:"arquero_rival",peso:54,cuando:(P,x)=>x.min>=30&&(x.s.arcMio||0)-x.yo>=5&&x.yo<=1?{}:null,arma:(P,_,x)=>{ const a=P.rivalPlantel.find(j=>j.pos==="ARQ"); return {t:"El arquero de ellos está sacando todo",d:(a?_nj(a)+" lleva ":"Lleva ")+((x.s.arcMio||0)-x.yo)+" atajadas. Tus delanteros ya lo miran raro.",op:[
    {t:"Rematar abajo y al rebote",d:"Las de abajo no las agarra: las suelta.",ef:{ataque:3}},
    {t:"Taparle la vista en los córners",d:"Uno parado encima de él. Es legal si no lo tocas.",ef:{ataque:2,riesgoPlan:0.5},hace:P=>{ P.iner=P.iner||{}; P.iner.cor=Math.min(3,(P.iner.cor||0)+1); return null; }},
    {t:"Uno más antes de patear",d:"El pase atrás lo deja vendido.",ef:{ataque:2,orden:0.5}},
    _opCambio(P,_peor(x.campo.filter(j=>j.pos==="DEL")),_supl(x,"DEL"),"Cambiar al 9","A veces el arquero ya le conoce el perfil.",{ataque:1.5}),
    {t:"Que le hablen",d:"Todo lo que queda conversándole al oído.",ef:{ataque:1},ex:[["🟨","puede costar una amarilla","malo"]],hace:P=>{ if(Math.random()<0.3) tarjetaTramo(P,P.min,true); return null; }}]}; }},
{id:"cuidar_uno",peso:64,cuando:(P,x)=>x.min>=76&&x.dif===1?{}:null,arma:(P,_,x)=>({t:"Falta poco y ganas por uno",d:"Minuto "+x.min+", "+_minMar(P)+". Cada pelota que cruza la mitad te sube el corazón a la boca.",op:[
    {t:"Al banderín con la pelota",d:"Tres tuyos en la esquina y que los saquen a patadas.",ef:{orden:3,ataque:-2.5,desgaste:-0.5}},
    _opCambio(P,_peor(x.campo.filter(j=>j.pos==="DEL")),_supl(x,"DEF"),"Un central por un delantero","Todos saben lo que significa ese cambio.",{orden:2.2,ataque:-1}),
    _opCambio(P,x.campo.slice().sort((a,b)=>(b.cansancio||0)-(a.cansancio||0))[0],_mejor(x.banca.filter(j=>j.pos!=="ARQ")),"Un cambio para parar el reloj","Que salga por el lado más lejos, caminando.",{orden:1}),
    {t:"Seguir jugando: el que se mete atrás pierde",d:"El segundo gol es la única tranquilidad.",ef:{ataque:2,orden:1}},
    _grito("atras","Todos detrás de la pelota","A sufrir un rato.",{orden:2})]})},
{id:"ultima_carga",peso:64,cuando:(P,x)=>x.min>=78&&x.dif<0&&x.dif>=-2?{}:null,arma:(P,_,x)=>({t:"Se acaba y vas perdiendo",d:"Minuto "+x.min+", "+_minMar(P)+". Ya hay gente bajando las escaleras.",op:[
    x.min>=84&&x.dif===-1?{t:"El arquero a cabecear",d:"O es la foto del año o es un gol desde la mitad de la cancha.",ef:{ataque:5,riesgoPlan:4,orden:-2}}:null,
    _opCambio(P,_peor(x.campo.filter(j=>j.pos==="DEF")),_supl(x,"DEL"),"Un defensa menos, un 9 más","Ya no hay nada que cuidar.",{ataque:2.5,riesgoPlan:2}),
    _grito("directo","Pelotazos al área","Feo, desesperado. Se han salvado temporadas así.",{ataque:1.8}),
    {t:"Por abajo, con cabeza",d:"Queda tiempo para una bien hecha.",ef:{ataque:2.5,orden:0.5}},
    {t:"Cuidar la diferencia de gol",d:"Perder por uno también cuenta en la tabla.",ef:{orden:3,ataque:-1.5}}]})},
{id:"goleador",peso:46,cuando:(P,x)=>{ const g=x.ultMio; if(!g||x.min>88) return null; const j=x.campo.find(k=>k.n===g.quien); return j?{j:j,n:(P.golesDetalle||[]).filter(k=>k.propio&&k.quien===j.n).length}:null; },arma:(P,q,x)=>{
  const j=q.j, y=_mejor(x.campo.filter(k=>k!==j&&k.pos!=="DEF")), s=_supl(x,j.pos);
  return {t:_nj(j)+(q.n>=2?" lleva "+q.n:" anda encendido"),d:"La metió y pide todas. "+x.riv+" ya le puso dos encima.",op:[
    {t:"Todas a "+_nj(j),d:"Cuando están así, se las das y te corres.",ef:{ataque:3,riesgoPlan:0.5}},
    y?{t:"Que arrastre marcas y llegue "+_nj(y),d:"Si le ponen dos, sobra uno.",ef:{ataque:2.5,orden:0.5}}:null,
    x.dif>=2?_opCambio(P,j,s,"Sacarlo entre aplausos","Queda sano para la próxima, y se lo ganó.",{desgaste:-0.5}):null,
    {t:"Que baje a ayudar",d:"El partido no terminó con su gol.",ef:{orden:2,ataque:-0.5}},
    {t:"No decirle nada",d:"Lo que anda bien no se toca.",ef:{orden:0.6,ataque:0.6}}]}; }},
{id:"tribuna",peso:50,cuando:(P,x)=>P.part.local&&x.min>=30&&P.apoyo&&P.apoyo.hinchada<38&&x.dif<=0?{}:null,arma:(P,_,x)=>{
  const j=_peor(x.campo), casa=x.banca.find(k=>k.rasgos&&k.rasgos.indexOf("de la casa")>=0)||x.banca.filter(k=>(k.edad||30)<=21&&k.pos!=="ARQ")[0];
  return {t:"La tribuna empezó a silbar",d:"Primero un sector, después el estadio. La agarraron con "+_nj(j)+": cada vez que la toca, lo pifian.",op:[
    {t:"Pararte y aplaudir a los tuyos",d:"Que te silben a ti.",ef:{orden:1.5},hace:P=>{ P.apoyo.hinchada=clamp(P.apoyo.hinchada+5,0,99); j.moral=clamp((j.moral||70)+4,0,100); return j.n+" te hizo un gesto con la mano"; }},
    {t:"Ir a buscarlo, que griten por algo",d:"La gente no perdona que no se intente.",ef:{ataque:3,riesgoPlan:1.5},hace:P=>{ P.apoyo.hinchada=clamp(P.apoyo.hinchada+7,0,99); return null; }},
    _opCambio(P,j,casa,"Meter a "+_nj(casa||"")+", que es de la casa","A los suyos no los pifian. Por ahora.",{ataque:1}),
    _opCambio(P,j,_supl(x,j.pos),"Sacar al silbado","Le ahorras media hora de tortura. También le das la razón a la gente.",{orden:0.5}),
    {t:"Hacer como que no escuchas",d:"Se te nota.",ef:{orden:1}}]}; }},
{id:"cabros",peso:48,cuando:(P,x)=>{ if(x.min<60||x.dif<2||!x.cambia) return null; const c=x.banca.filter(j=>(j.edad||30)<=21&&j.pos!=="ARQ").sort((a,b)=>(b.nivel||0)-(a.nivel||0))[0]; return c?{c:c}:null; },arma:(P,q,x)=>{
  const c=q.c, fig=_mejor(x.campo), sale=_peor(x.campo.filter(j=>j.pos===c.pos&&j!==fig))||_peor(x.campo);
  const o=_opCambio(P,sale,c,"Darle minutos a "+_nj(c),"Tiene "+c.edad+". Está calentando desde los treinta.",{}); if(o){ const h=o.hace; o.ex.push(["🌱","no se le olvida más"]); o.hace=P=>{ const r=h(P); c.moral=clamp((c.moral||70)+8,0,100); c.forma=clamp((c.forma||70)+3,30,99); return r; }; }
  return {t:"Van ganando cómodos",d:_minMar(P).replace(/^v/,"V")+", minuto "+x.min+". Es de esos ratos que no se dan todas las semanas.",op:[o,
    _opCambio(P,fig,_supl(x,fig.pos,c),"Guardar a "+_nj(fig),"El sábado lo vas a necesitar entero.",{ataque:-0.5}),
    {t:"Ir por más",d:"La diferencia de gol se junta en días como este.",ef:{ataque:3,riesgoPlan:1}},
    _grito("calma","Bajar un cambio","Nadie se lesiona caminando.",{orden:1}),
    {t:"Pedirles que no se burlen",d:"Los toques de taco se pagan en la próxima.",ef:{orden:2,ataque:-0.5}}]}; }},
{id:"goleada_en_contra",peso:70,cuando:(P,x)=>x.dif<=-3&&x.min>=30?{}:null,arma:(P,_,x)=>{ const fig=_mejor(x.campo), c=x.banca.filter(j=>(j.edad||30)<=21&&j.pos!=="ARQ")[0]; return {t:"Esto se puede poner peor",d:"Minuto "+x.min+", "+_minMar(P)+". Hay goleadas que echan técnicos.",op:[
    {t:"Cerrar la cortina: que no sean más",d:"No es digno. Es prudente.",ef:{orden:4,ataque:-3,riesgoPlan:-1}},
    {t:"Buscar uno, por la gente que vino",d:"Un gol no cambia nada. Cambia la vuelta a la casa.",ef:{ataque:3,riesgoPlan:2}},
    _opCambio(P,fig,_supl(x,fig.pos),"Guardar a "+_nj(fig),"Este partido ya se fue. El otro no.",{}),
    c?_opCambio(P,_peor(x.campo),c,"Meter a "+_nj(c),"Que aprenda. Aunque sea así.",{ataque:0.5}):null,
    {t:"Mirar para adelante, con los brazos cruzados",d:"Te están enfocando.",ef:{orden:0.5},hace:P=>{ P.empuje-=0.3; return null; }}]}; }},
{id:"arbitro",peso:44,cuando:(P,x)=>x.min>=25&&((P.tarjetas||[]).length>=3||(P.arbitro&&P.arbitro.casero&&!P.part.local))?{}:null,arma:(P,_,x)=>{
  const cap=P.once.find(j=>j.rasgos&&j.rasgos.indexOf("capitán")>=0)||_mejor(x.campo), todos=P=>{ P.cuidado=P.cuidado||{}; P.once.forEach(j=>{ if(P.amar&&P.amar[j.n]) P.cuidado[j.n]=1; }); };
  return {t:"El árbitro les cobra todo",d:((P.tarjetas||[]).length>=3?(P.tarjetas||[]).length+" amarillas ya. ":"De visita, cada roce es falta. ")+"El equipo juega mirando al juez y no a la pelota.",op:[
    {t:"Que vaya "+_nj(cap)+" a hablarle",d:"Con las manos atrás y sin público.",ef:{orden:1},ex:[["🎲","depende del día del juez",""]],hace:P=>{ if(Math.random()<0.5){ P.arb=(P.arb||0)+1.5; return "Lo escuchó"; } return "Ni lo miró"; }},
    {t:"Ni una palabra más",d:"El que hable, sale.",ef:{orden:1.5,ataque:-0.5},ex:[["🟨","menos riesgo de roja"]],hace:P=>{ todos(P); return null; }},
    {t:"Usar la bronca",d:"Contra todos. A veces sirve.",ef:{ataque:2.5,desgaste:1.5},ex:[["🟨","más tarjetas","malo"]],hace:P=>{ P.bronca=1; return null; }},
    P.part.local?{t:"Que lo apriete la tribuna",d:"Levantar los brazos hacia la galería y dejar que ellos hagan lo suyo.",ef:{ataque:1},hace:P=>{ P.arb=(P.arb||0)+0.8; if(P.apoyo) P.apoyo.hinchada=clamp(P.apoyo.hinchada+4,0,99); return null; }}:null,
    {t:"Jugar, que para eso vinieron",d:"El partido no lo pierde el árbitro. Casi nunca.",ef:{orden:1,ataque:1}}]}; }},
{id:"clima",peso:36,cuando:(P,x)=>x.min>=20&&x.min<=70&&["lluvia","viento","calor"].indexOf(P.part.clima)>=0?{c:P.part.clima}:null,arma:(P,q,x)=>{
  if(q.c==="calor") return {t:"El calor los está matando",d:"Treinta y tantos grados y los dos equipos caminan. El que tome mejor decisión, gana.",op:[
    _grito("calma","Dormir el partido","Correr es para los que no piensan.",{orden:1}),
    {t:"Que tomen agua en cada pelota parada",d:"Nadie apura. Tampoco el árbitro.",ef:{desgaste:-2.5,ataque:-0.5}},
    _opCambio(P,x.campo.slice().sort((a,b)=>(b.cansancio||0)-(a.cansancio||0))[0],_mejor(x.banca.filter(j=>j.pos!=="ARQ")),"Cambiar temprano","Antes de que se te caiga uno.",{desgaste:-1}),
    {t:"Apretar ahora que ellos no dan",d:"Quince minutos a fondo. Después, a rezar.",ef:{ataque:3.5,desgaste:3.5}},
    {t:"Seguir igual",d:"Entrenan a las cuatro de la tarde.",ef:{orden:1}}]};
  if(q.c==="viento") return {t:"El viento se lleva los centros",d:"Cada pelota alta cae donde quiere. "+(x.min<46?"Este tiempo lo tienes a favor.":"Este tiempo lo tienes en contra."),op:[
    _grito("corto","Todo por abajo","Al ras no hay viento.",{orden:1}),
    x.min<46?{t:"Rematar de lejos, que el viento ayuda",d:"El arquero la ve salir para un lado y llegar por otro.",ef:{ataque:3}}:{t:"Esperar atrás y salir jugando",d:"Los pelotazos vuelven solos.",ef:{orden:2.5}},
    {t:"Córners cerrados al primer palo",d:"Con este viento son medio gol.",ef:{ataque:2},hace:P=>{ P.iner=P.iner||{}; P.iner.cor=Math.min(3,(P.iner.cor||0)+1); return null; }},
    _grito("atras","Meterse atrás y aguantarlo","Ya va a parar.",{orden:1}),
    {t:"No hablar del viento",d:"Es igual para los dos.",ef:{orden:0.8,ataque:0.4}}]};
  return {t:"La cancha es un barro",d:"La pelota se frena donde quiere y el arquero de ellos ya la soltó una vez.",op:[
    {t:"Rematar de donde sea",d:"Mojada, no la agarra nadie.",ef:{ataque:3}},
    _grito("directo","Por arriba, que el piso no sirve","Pelotazo y a la segunda pelota.",{ataque:1}),
    {t:"Nada de pases atrás",d:"Ese pase corto que se frena es medio gol de ellos.",ef:{orden:2.5}},
    {t:"Meter pierna: hoy se gana así",d:"Van a terminar todos del mismo color.",ef:{ataque:1.5,orden:1.5,desgaste:2},ex:[["🟨","más tarjetas","malo"]],hace:P=>{ P.bronca=1; return null; }},
    {t:"Que se cambien los toperoles en el descanso",d:"Alguien trajo los largos. Ojalá.",ef:{orden:1.2}}]}; }},
{id:"clasico",peso:55,cuando:(P,x)=>P.clasico&&x.min>=15&&x.min<=75?{}:null,arma:(P,_,x)=>({t:"Se está calentando",d:"Empujones después de cada falta y los dos bancos parados. En un clásico el que pierde la cabeza pierde el partido.",op:[
    {t:"Frialdad: que se enojen ellos",d:"Sonreír también es una falta.",ef:{orden:2.5},hace:P=>{ P.cuidado=P.cuidado||{}; P.once.forEach(j=>{ if(P.amar&&P.amar[j.n]) P.cuidado[j.n]=1; }); return null; }},
    {t:"Meter pierna fuerte la próxima",d:"Que sepan dónde están.",ef:{ataque:2,desgaste:1.5},ex:[["🟨","más tarjetas","malo"]],hace:P=>{ P.bronca=1; return null; }},
    _marca(P,figuraRival(P),"En la primera, que sienta que está."),
    {t:"Levantar a la gente",d:P.part.local?"Tu estadio, tu clásico.":"Son pocos allá arriba, pero se escuchan.",ef:{ataque:2.5,riesgoPlan:1},hace:P=>{ if(P.apoyo) P.apoyo.hinchada=clamp(P.apoyo.hinchada+6,0,99); return null; }},
    {t:"Recordarles que son noventa minutos",d:"Los clásicos se pierden en los primeros veinte.",ef:{orden:1.5,ataque:0.5}}]})}
];
/* ---------- elegir ---------- */
function situacionViva(P,soloUrgente){
  if(!P||typeof miMarcador!=="function") return null;
  if(_momCache&&_momCache.P===P&&_momCache.idx===P.momentoIdx) return _momCache.m;
  const x=lecturaVivo(P), us=P._sitUsadas=P._sitUsadas||{};
  if(soloUrgente&&!P._urg) return null;
  let l=[];
  SITUACIONES.forEach(s=>{ if(!!s.urge!==!!soloUrgente||(us[s.id]&&!s.urge)) return; let d=null; try{ d=s.cuando(P,x); }catch(e){} if(d) l.push({s:s,d:d,v:s.peso*(0.75+Math.random()*0.5)}); });
  l.sort((a,b)=>b.v-a.v);
  for(const c of l){
    let m=null; try{ m=c.s.arma(P,c.d,x); }catch(e){ if(window.console) console.error("momento "+c.s.id,e); }
    if(!m) continue; m.op=(m.op||[]).filter(Boolean); if(m.op.length<4) continue;
    m.sit=c.s.id; us[c.s.id]=P.min; if(c.s.urge) P._urg=null; _momCache={P:P,idx:P.momentoIdx,m:m}; return m;
  }
  if(soloUrgente) P._urg=null;
  return null;
}
/* pasó algo que no puede esperar al próximo momento: se pregunta en el tramo siguiente */
function momentoUrgente(P,ev){
  if(!P||!ev||P.modo!=="dirigir"||P.terminado||P.prorroga||P.tanda||P.min>=90||!P.momentos) return false;
  if(ev.tipo!=="roja"&&ev.tipo!=="rojaRival"&&!(ev.tipo==="cambioRival"&&ev.cambioPlan&&ev.plan!=="normal")) return false;
  if((P._urgN||0)>=URGENTES_MAX) return false;
  P._urg=Object.assign({},ev); P._urgN=(P._urgN||0)+1;
  const prox=P.momentos[P.momentoIdx]; if(prox==null||prox>P.min) P.momentos.splice(P.momentoIdx,0,P.min);
  return true;
}
/* ---------- qué pasó con lo que pediste ---------- */
function anotarDecision(P,m,o){ const s=P.stats||{}; P._seg={t:String(o.t||"").replace(/<[^>]+>/g,""),min:P.min,mio:s.remMio||0,riv:s.remRiv||0}; }
function seguirDecision(P){
  const g=P&&P._seg; if(!g||P.min-g.min<9||P.min>=90) return false; P._seg=null;
  const s=P.stats||{}, a=(s.remMio||0)-g.mio, b=(s.remRiv||0)-g.riv; if(!a&&!b) return false;
  linea(P,P.min,"Desde «"+_desEsc(g.t)+"»: "+a+(a===1?" remate tuyo":" remates tuyos")+", "+b+" de ellos.",a>b?"cambio":""); return true;
}
function _desEsc(t){ return t.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'"); }
