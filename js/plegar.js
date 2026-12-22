"use strict";
/* ============================================================
   FUTBOLINI · plegar.js — 7.9155 · EN EL CELU, CADA PANEL SE PLIEGA
   Pedido del autor (22 dic 2026): "que esté todo más ordenado en Android". En el teléfono Mercado medía 9 pantallas de alto e
   Institución 8: para llegar al último panel había que arrastrar el dedo una eternidad. Ahora cada panel se abre y se cierra
   tocando su cabecera. Abiertos de entrada: los dos primeros y lo urgente (rojo o amarillo). Lo que tú abras o cierres queda
   así la próxima vez. En PC no cambia nada (css/movil.css ▸ 7.9155 solo pliega bajo 720 px).
   ============================================================ */
const PLEGAR_ABIERTOS=2, PLEGAR_ALTO=150;   /* cuántos parten abiertos · un panel más bajo que esto no vale la pena plegarlo */
const PLEGAR_NUNCA={escritorio:1,redes:1,ajustes:1,avisos:1,full:1};   /* el escritorio y PLOP son una sola lectura corrida */
let _plegMem=null;
function plegarMemoria(){ if(!_plegMem){ try{ _plegMem=Store.get("futbolini8_plegados")||{}; }catch(e){ _plegMem={}; } if(typeof _plegMem!=="object") _plegMem={}; } return _plegMem; }
/* los números cambian cada semana ("Ofertas (3)"): la memoria va por el nombre del panel, sin cifras ni el «?» */
function plegarClave(sec,p){ const c=p.querySelector(":scope > .cab"), s=c&&[].filter.call(c.children,x=>!x.matches(".ic,button,.cab-ayuda,.pleg")).map(x=>x.textContent).join(" "); return sec+"|"+String(s||"").replace(/[\d.,$()]+/g,"").replace(/\s+/g," ").trim().slice(0,48); }
function plegarPanel(p,cerrado){
  p.classList.toggle("plegado",!!cerrado);
  const b=p.querySelector(":scope > .cab > .pleg"); if(b) b.setAttribute("aria-expanded",cerrado?"false":"true");
}
/* abre el panel que contiene n (y los que lo contengan): lo usan los atajos que te llevan a un panel */
function plegarAbrir(n){ for(let p=n&&n.closest&&n.closest(".panel.plegado");p;p=p.parentElement&&p.parentElement.closest(".panel.plegado")) plegarPanel(p,false); }
function plegarVista(){
  const v=$("#vista"); if(!v||!E||PLEGAR_NUNCA[SEC]||!esMovil()) return 0;
  const ps=[].filter.call(v.querySelectorAll(".panel"),p=>!p.parentElement.closest(".panel")&&p.querySelector(":scope > .cab")), mem=plegarMemoria();
  /* primero se lee todo y después se escribe: así el teléfono calcula la página una sola vez */
  const altos=ps.map(p=>p.classList.contains("plegable")?PLEGAR_ALTO:p.offsetHeight); let n=0;
  ps.forEach((p,i)=>{
    if(p.classList.contains("plegable")||altos[i]<PLEGAR_ALTO) return;
    const cab=p.querySelector(":scope > .cab"), k=plegarClave(SEC,p), urg=p.matches(".grave,.alerta"), b=el("button","pleg");
    b.type="button"; b.setAttribute("aria-label","Abrir o cerrar este panel"); cab.appendChild(b); p.classList.add("plegable");
    const tocar=function(){ if(!esMovil()) return; const c=!p.classList.contains("plegado"); plegarPanel(p,c); plegarMemoria()[k]=c?1:0; try{ Store.set("futbolini8_plegados",_plegMem); }catch(e){} };
    b.onclick=function(ev){ ev.stopPropagation(); tocar(); };
    cab.addEventListener("click",function(ev){ if(!ev.target.closest("button,a,input,select,label")) tocar(); });
    plegarPanel(p,mem[k]!=null?!!mem[k]:(i>=PLEGAR_ABIERTOS&&!urg)); n++;
  });
  return n;
}
(function(){
  const o=window.render; if(typeof o!=="function"||o._pleg) return;
  const w=function(){ const x=o.apply(this,arguments); try{ plegarVista(); }catch(e){} return x; };
  Object.keys(o).forEach(k=>{ try{ w[k]=o[k]; }catch(e){} }); w._pleg=true; w._orig=o; window.render=w;
})();
