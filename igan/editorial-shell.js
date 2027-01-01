(()=>{"use strict";
const root=document.documentElement, version="20261231-title-v17", sheet="/igan/editorial-system.css?v="+version;
const theme=()=>root.dataset.theme||"light";
const numeric=/^(?:[≈~<>≤≥+−-]?\s*\$?\d[\d,.]*(?:\s*[%x×kKmMbB]|\s*(?:–|—|to)\s*[+-]?\d[\d,.]*%?)?|N\/A|—|–)$/i;
const wrappers=".table-wrap,.table-scroll,.table-responsive,.ed-scroll,.hm-wrap,.ix-table,.ni-table-wrap,.am-table-wrap,.rec-table-wrap,.stage-scroll,.coverage-chart-scroll";
const decorate=(doc)=>{
 for(const table of doc.querySelectorAll("table:not(.fc-control-table)")){
  if(!table.dataset.edDecorated){table.dataset.edDecorated="1";for(const cell of table.querySelectorAll("td,th"))if(numeric.test(cell.textContent.trim()))cell.classList.add("ed-num")}
  const p=table.parentElement;if(!p||p.matches(wrappers)||!p.clientWidth||table.closest("#treatment-algorithm,#pi-journey"))continue;
  if(table.scrollWidth>p.clientWidth+2){
   if(p.children.length===1)p.classList.add("ed-scroll");
   else{const w=doc.createElement("div");w.className="ed-scroll";table.before(w);w.append(table)}
  }
 }
};
const seen=new WeakMap();
function sizeFrame(f,d,journey){
 const node=journey?d.body:d.querySelector("body > main,body > .page,main")||d.body;
 let queued=false;const resize=()=>{
  if(!f.isConnected||f.contentDocument!==d)return;
  const view=d.defaultView;if(!view)return;
  // Measure the content rather than the iframe viewport, which can pin a false min-height.
  const rect=node.getBoundingClientRect(),tail=parseFloat(view.getComputedStyle(d.body).paddingBottom)||0;
  const h=Math.ceil(Math.max(rect.bottom+view.scrollY,rect.top+view.scrollY+node.scrollHeight)+ (node===d.body?0:tail));
  if(h>0&&Math.abs((parseInt(f.style.height)||0)-h)>1)f.style.height=h+"px";
  if(journey)f.dataset.ready="";
  f.style.visibility="visible";
  if(!journey)decorate(d);
 };
 const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;resize()})};
 const ro=new d.defaultView.ResizeObserver(schedule);ro.observe(node);
 for(const child of node.children)if(child instanceof d.defaultView.HTMLElement)ro.observe(child);
 new d.defaultView.MutationObserver(schedule).observe(node,{childList:true,subtree:true});
 d.fonts?.ready.then(schedule);resize();
}
function frame(f){
 let d;try{d=f.contentDocument}catch{return}
 if(!d||!d.head||!d.body||d.URL==="about:blank"&&!f.srcdoc)return;
 const journey=/patient-journey-2\.html/.test(d.URL);
 d.documentElement.dataset.theme=theme();
 if(journey){
  // Keep the original journey design. Only remove the blank-frame failure.
  // The patient report owns readiness and height; never reveal a blank document.
  if(!d.getElementById('journeyScroller')||!d.querySelector('.journey-board'))return;
  if(f.id!=='patient-journey2-frame'||!f.closest('.patient-report')){
   f.style.visibility="visible";f.dataset.ready="";
   if(seen.get(f)!==d){seen.set(f,d);sizeFrame(f,d,true)}
  }
  return
 }
 if(!d.documentElement.dataset.editorial)d.documentElement.dataset.editorial="embed";
 d.documentElement.classList.add("editorial-framed");
 // Use the outer viewport for responsive heading typography, not the narrower report iframe.
 d.documentElement.dataset.compactHeadings=String(matchMedia("(max-width: 600px)").matches);
 const existing=d.querySelector("link[data-editorial-sheet]");
 if(existing){if(!existing.href.endsWith(sheet))existing.href=sheet;}
 else{const l=d.createElement("link");l.rel="stylesheet";l.href=sheet;l.dataset.editorialSheet="1";d.head.append(l);}
 if(seen.get(f)===d)return;seen.set(f,d);decorate(d);
 if(f.id==="approved-treatment-frame"){d.documentElement.classList.add("editorial-auto-height");f.setAttribute("scrolling","no");return;}
 if(f.matches(".igan-market-overview-frame,#hcp-report-frame,#hcp-directory-frame,#public-treatment-access-frame,#igan-formulary-frame,.commercial-dashboard")){
  d.documentElement.classList.add("editorial-auto-height");f.setAttribute("scrolling","no");sizeFrame(f,d,false)
 }
}
function sync(){document.querySelectorAll("iframe").forEach(f=>{if(!f.dataset.edFrame){f.dataset.edFrame="1";f.addEventListener("load",()=>frame(f))}frame(f)});decorate(document)}
let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})};
new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:["data-theme"]});
new MutationObserver(schedule).observe(document.getElementById("content")||document.body,{childList:true,subtree:true});
const toggle=document.getElementById("editorial-menu-toggle"), overlay=document.getElementById("editorial-drawer-overlay");
function drawer(open){root.classList.toggle("editorial-drawer-open",open);toggle?.setAttribute("aria-expanded",String(open));toggle?.setAttribute("aria-label",open?"Close menu":"Open menu")}
toggle?.addEventListener("click",()=>drawer(!root.classList.contains("editorial-drawer-open")));overlay?.addEventListener("click",()=>drawer(false));document.addEventListener("keydown",e=>{if(e.key==="Escape")drawer(false)});window.addEventListener("hashchange",()=>drawer(false));document.getElementById("nav")?.addEventListener("click",e=>{if(e.target.closest("a"))drawer(false)});
window.addEventListener("resize",schedule);
sync();
})();