(()=>{"use strict";
const root=document.documentElement, version="20261231-editorial-audit-v2", sheet="/igan/editorial-system.css?v="+version;
const theme=()=>root.dataset.theme||"light";
const numeric=/^(?:[≈~<>≤≥+−-]?\s*\$?\d[\d,.]*(?:\s*[%x×kKmMbB]|\s*(?:–|—|to)\s*[+-]?\d[\d,.]*%?)?|N\/A|—|–)$/i;
const decorate=(doc)=>{for(const table of doc.querySelectorAll("table:not(.fc-control-table)")){if(table.dataset.edDecorated)continue;table.dataset.edDecorated="1";for(const cell of table.querySelectorAll("td"))if(numeric.test(cell.textContent.trim()))cell.classList.add("ed-num");
const p=table.parentElement;if(p&&!p.matches(".table-wrap,.table-scroll,.table-responsive,.ed-scroll")&&getComputedStyle(p).overflowX==="visible"&&table.scrollWidth>p.clientWidth+2){p.classList.add("ed-scroll");}}
};
const seen=new WeakMap();
function frame(f){let d;try{d=f.contentDocument}catch{return}if(!d||!d.head||!d.body||d.URL==="about:blank"&&!f.srcdoc)return;
if(!d.documentElement.dataset.editorial)d.documentElement.dataset.editorial="embed";
d.documentElement.dataset.theme=theme();d.documentElement.classList.add("editorial-framed");
const existing=d.querySelector("link[data-editorial-sheet]");if(existing){if(!existing.href.endsWith(sheet))existing.href=sheet;}else{const l=d.createElement("link");l.rel="stylesheet";l.href=sheet;l.dataset.editorialSheet="1";d.head.append(l);}
if(seen.get(f)===d)return;seen.set(f,d);decorate(d);
if(f.classList.contains("igan-market-overview-frame")){let last=0;const resize=()=>{if(!f.isConnected)return;const h=Math.ceil(d.body.getBoundingClientRect().height)+4;if(h>0&&Math.abs(last-h)>2){last=h;f.style.height=h+"px"}};const ro=new ResizeObserver(resize);ro.observe(d.body);d.fonts?.ready.then(resize);resize();}
}
function sync(){document.querySelectorAll("iframe").forEach(f=>{if(!f.dataset.edFrame){f.dataset.edFrame="1";f.addEventListener("load",()=>frame(f))}frame(f)});decorate(document)}
let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})};
new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:["data-theme"]});
new MutationObserver(schedule).observe(document.getElementById("content")||document.body,{childList:true,subtree:true});
const toggle=document.getElementById("editorial-menu-toggle"), overlay=document.getElementById("editorial-drawer-overlay");
function drawer(open){root.classList.toggle("editorial-drawer-open",open);toggle?.setAttribute("aria-expanded",String(open));toggle?.setAttribute("aria-label",open?"Close menu":"Open menu")}
toggle?.addEventListener("click",()=>drawer(!root.classList.contains("editorial-drawer-open")));overlay?.addEventListener("click",()=>drawer(false));document.addEventListener("keydown",e=>{if(e.key==="Escape")drawer(false)});window.addEventListener("hashchange",()=>drawer(false));document.getElementById("nav")?.addEventListener("click",e=>{if(e.target.closest("a"))drawer(false)});
sync();
})();