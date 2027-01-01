/* Align only chart-bearing peer columns; retain original nodes and interactions. */
(()=>{
 const NS="http://www.w3.org/2000/svg";
 function init(doc){
  if(!doc?.documentElement?.dataset.editorial||doc.documentElement.dataset.chartRowsInit||/patient-journey-2\.html/.test(doc.URL))return;
  doc.documentElement.dataset.chartRowsInit="1";
  const rows=new Set(), watched=new WeakSet(), barGroups=new Set();
  const create=(tag,cls)=>{const e=doc.createElement(tag);e.className=cls;return e};
  const isHead=e=>e?.matches("h2,h3,h4,.fig-title");
  const isCaption=e=>e?.matches("figcaption,.source,.micro,.note-sm,.chart-footer,.chart-footnote,.chart-foot,.pi-foot,.org-caption,.am-note,.am-source,.chart-context");
  const isSub=e=>e?.matches(".chart-sub,.chart-subtitle,.fig-sub,.chart-context");
  const skip=e=>e.closest("#pi-journey,#treatment-algorithm");
  const pair=e=>e?.matches(".pair-legend");
  const chart=e=>e?.querySelector("svg,.rail,.bar-row,.bar-track,.chart-svg,.rec-util,.rec-bars,table,.metric-track,.proteinuria-stack,.line-chart-row,.bm-list,.rec-adoption,.rec-kpi,.ra-metrics,.ra-pa-bar,.pi-bars,.org-bars,.need-chart,.hbar-row,.gauge-wrap,.adopt-grid,.am-chart-row,.neph-rank-rail");
  function addRow(row, special=""){
   if(!row||row.dataset.chartRowReady||skip(row))return;
   const cols=Array.from(row.children);if(cols.length<2||cols.length>6)return;
   if(!cols.every(col=>isHead(col.firstElementChild)&&chart(col)))return;
   // Protect intentionally non-chart or mixed-format rows.
   if(!special&&!cols.every(col=>col.matches("figure,article,.panel,.chart-card,.donut-box,.am-card,.pi-panel,.org-panel")||col.firstElementChild?.matches(".fig-title")))return;
   row.dataset.chartRowReady="1";row.classList.add("chart-row");if(cols.length===3)row.classList.add("cols-3");if(special)row.classList.add(special);
   for(const col of cols){
    col.classList.add("chart-col");const nodes=Array.from(col.children),heading=nodes.shift();
    const head=create("div","chart-head"),headInner=create("div","chart-head-inner"),body=create("div","chart-body"),foot=create("footer","chart-foot"),inner=create("div","chart-foot-inner");
    headInner.append(heading);
    const context=[];while(isSub(nodes[0])){const n=nodes.shift();n.classList.add("chart-context");context.push(n)}
    head.append(headInner);
    const tail=[];while(nodes.length&&isCaption(nodes.at(-1)))tail.unshift(nodes.pop());
    for(const n of context)inner.append(n);
    if(special==="observed-paired-row"&&pair(nodes.at(-1))){
     const legend=create("div","chart-legend-rail"),legendInner=create("div","chart-legend-inner"),source=create("div","chart-source-rail");
     legendInner.append(nodes.pop());legend.append(legendInner);for(const n of tail)source.append(n);
     inner.append(legend,source);foot.classList.add("has-legend");
     for(const svg of col.querySelectorAll("svg.rx-pair-svg"))svg.classList.add("plot-paired");
    }else{
     for(const n of tail)inner.append(n);
     if(special==="state-util-row"&&!tail.length){
      const source=create("div","source"),a=doc.createElement("a");a.href="https://data.cms.gov/provider-summary-by-type-of-service/medicare-part-d-prescribers/medicare-part-d-prescribers-by-provider-and-drug";a.target="_blank";a.rel="noopener noreferrer";a.textContent="CMS Medicare Part D Prescribers";source.append(a);inner.append(source);
     }
    }
    for(const n of nodes)body.append(n);
    if(!inner.children.length)foot.setAttribute("aria-hidden","true");foot.append(inner);col.append(head,body,foot);
   }
   rows.add(row);observeRow(row);align(row);
  }
  function setVar(el,key,value){if(el.style.getPropertyValue(key)!==value)el.style.setProperty(key,value)}
  function align(row){
   if(!row.isConnected){rows.delete(row);return}
   if(!row.getBoundingClientRect().width)return;
   const cols=Array.from(row.children).filter(c=>c.classList.contains("chart-col"));
   const groups=[];for(const col of cols){const y=col.getBoundingClientRect().top;let group=groups.find(g=>Math.abs(g.y-y)<3);if(!group){group={y,cols:[]};groups.push(group)}group.cols.push(col)}
   for(const g of groups){
    const single=g.cols.length===1;
    const legendH=Math.max(0,...g.cols.map(c=>Math.ceil(c.querySelector(".chart-legend-inner")?.getBoundingClientRect().height||0)));
    for(const c of g.cols)setVar(c,"--chart-legend-h",legendH+"px");
    const h=single?0:Math.max(0,...g.cols.map(c=>Math.ceil(c.querySelector(".chart-head-inner")?.getBoundingClientRect().height||0)));
    const f=single?0:Math.max(0,...g.cols.map(c=>{const inner=c.querySelector(".chart-foot-inner");const special=c.querySelector(".chart-foot")?.classList.contains("has-legend");return Math.ceil(inner?.getBoundingClientRect().height||0)+(special?0:0)}));
    for(const c of g.cols){setVar(c,"--chart-head-h",h+"px");setVar(c,"--chart-foot-h",f+"px")}
   }
  }

  // Subtitles are chart context, not extra headings. Move the actual nodes,
  // including links and qualification text, into the same source rail.
  function normalizeSolo(){
   const panels=doc.querySelectorAll("article,.panel,.chart-card,.chart-panel,figure,.pi-panel,.org-panel,.am-card,.neph-side");
   for(const col of panels){
    if(col.classList.contains("chart-col")||col.dataset.chartSoloReady||skip(col)||!isHead(col.firstElementChild)||!chart(col))continue;
    const h=col.firstElementChild, context=[];
    let next=h.nextElementSibling;
    while(isSub(next)||(next?.matches("p")&&h.textContent.trim()==="Top 12 states by listed nephrologists")){
     const n=next;next=next.nextElementSibling;n.classList.add("chart-context");context.push(n);
    }
    // Only simple chart-bearing panels, not composite interactive controls.
    if(!context.length&&!col.querySelector(":scope > svg,:scope > .hbar-group,:scope > .bar-row,:scope > .need-chart,:scope > .pi-bars,:scope > .org-bar-group"))continue;
    col.classList.add("ed-solo-chart");col.dataset.chartSoloReady="1";
    let foot=Array.from(col.children).find(n=>n.matches(".chart-footer,.chart-foot"));
    if(!foot){
     const tail=[];let n=col.lastElementChild;
     while(n&&n!==h&&(isCaption(n)||context.includes(n))){tail.unshift(n);n=n.previousElementSibling}
     foot=create("footer","chart-foot");for(const el of tail)if(!context.includes(el))foot.append(el);col.append(foot);
    }
    foot.classList.add("ed-inline-foot");
    for(const n of context.reverse())foot.prepend(n);
    if(!foot.children.length)foot.setAttribute("aria-hidden","true");
   }
  }
  const rowSelector=".bar-row,.meter,.meter-v2,.need-row,.rec-bar,.rec-adoption-track,.pi-bar,.org-bar-row,.neph-rank-row,.am-chart-row,.adopt-hbar";
  const trackSelector=".rail,.bar-track,.need-bar,.pi-rail,.org-bar-track,.neph-rank-rail,.am-track";
  function normalizeBars(){
   // The two audit rows were flat grid triplets, not individual rows.
   for(const grid of doc.querySelectorAll(".adopt-bars:not([data-hbar-converted])")){
    if(skip(grid))continue;const nodes=Array.from(grid.children);if(nodes.length!==6||!nodes[1].matches(".rail")||!nodes[4].matches(".rail"))continue;
    grid.dataset.hbarConverted="1";
    for(let i=0;i<6;i+=3){const row=create("div","adopt-hbar");row.append(...nodes.slice(i,i+3));grid.append(row)}
   }
   const parents=new Set();
   for(const row of doc.querySelectorAll(rowSelector)){
    if(skip(row))continue;
    if(row.classList.contains("hbar-row")){parents.add(row.parentElement);continue}
    let kids=Array.from(row.children),track=kids.find(e=>e.matches(trackSelector));if(!track||kids.indexOf(track)!==1)continue;
    const label=kids[0];let val=kids[2];
    if(row.matches(".need-row")){
     val=track.querySelector(".need-value");if(!val)continue;row.append(val);
    }
    if(!val||val===track||!val.textContent.trim())continue;
    // Keep sample sizes on the same label line, not a fourth overflow column.
    if(row.matches(".meter,.meter-v2")&&kids.length===4&&kids[3].matches("small")){
     kids[3].classList.add("hbar-sample");label.append(kids[3]);
    }else if(kids.length!==3&&!row.matches(".need-row"))continue;
    row.classList.add("hbar-row");label.classList.add("hbar-label");track.classList.add("hbar-track");val.classList.add("hbar-val");
    for(const child of track.children)child.classList.add("hbar-fill");
    parents.add(row.parentElement);
   }
   // One independent scrolling container for a run of bars, not the whole page.
   for(const parent of parents){
    if(!parent||parent.classList.contains("hbar-group"))continue;
    const kids=Array.from(parent.children);
    if(kids.length&&kids.every(n=>n.classList.contains("hbar-row"))){parent.classList.add("hbar-group");barGroups.add(parent);if(ro&&!watched.has(parent)){watched.add(parent);ro.observe(parent)}continue}
    let run=[];const flush=()=>{if(!run.length)return;const group=create("div","hbar-group");run[0].before(group);group.append(...run);barGroups.add(group);if(ro){watched.add(group);ro.observe(group)}run=[]};
    for(const n of kids){if(n.classList.contains("hbar-row"))run.push(n);else flush()}flush();
   }
   for(const group of doc.querySelectorAll(".hbar-group"))if(!skip(group))barGroups.add(group);
  }
  function textWidth(el){
   if(!el)return 0;const r=doc.createRange();r.selectNodeContents(el);const rect=r.getBoundingClientRect();return Math.ceil(rect.width);
  }
  function fitBars(){
   for(const group of barGroups){
    if(!group.isConnected){barGroups.delete(group);continue}
    if(!group.getBoundingClientRect().width)continue;
    let label=110,value=54;
    for(const row of group.children){if(!row.classList.contains("hbar-row"))continue;
     label=Math.max(label,textWidth(row.querySelector(".hbar-label")));value=Math.max(value,textWidth(row.querySelector(".hbar-val")));
    }
    setVar(group,"--hbar-label-min",label+"px");setVar(group,"--hbar-value-width",value+"px");
    setVar(group,"--hbar-row-min",(label+value+24+36)+"px");
   }
  }
  function medicaid(){
   const svg=doc.querySelector('svg[aria-label="Medicaid distinct nephrologists by therapy class, 2018 to 2024"]');if(!svg)return;
   const labels=[...svg.querySelectorAll("text")].filter(t=>/^(Immunosupp\. \(99\)|Steroid \(65\)|SGLT2i \(10\)|ACEi\/ARB \(2\))$/.test(t.textContent.trim()));
   if(labels.length!==4)return;
   if(!svg.dataset.labelFit){svg.dataset.labelFit="1";svg.setAttribute("viewBox","0 0 625 205");svg.classList.add("medicaid-series-chart");for(const t of labels){const y=Number(t.getAttribute("y"))||0;t.dataset.naturalY=String(y);t.classList.add("medicaid-end-label");t.setAttribute("x","465");const line=doc.createElementNS(NS,"line");line.setAttribute("x1","452");line.setAttribute("x2","462");line.setAttribute("y1",String(y-3.5));line.setAttribute("stroke",t.getAttribute("fill")||"currentColor");line.setAttribute("stroke-width","0.85");line.setAttribute("data-medicaid-leader",t.textContent.trim());svg.insertBefore(line,t)}if(ro)ro.observe(svg)}
   const width=svg.getBoundingClientRect().width;if(width<=0)return;
   const gap=Math.min(50,Math.max(16,16*625/width));for(const t of labels)t.style.fontSize=Math.min(16,Math.max(12.5,12*625/width))+"px";
   let next=177.8+gap;for(const t of labels.sort((a,b)=>Number(b.dataset.naturalY)-Number(a.dataset.naturalY))){const y=Math.min(Number(t.dataset.naturalY),next-gap);t.setAttribute("y",String(y));next=y;const line=[...svg.querySelectorAll("[data-medicaid-leader]")].find(l=>l.getAttribute("data-medicaid-leader")===t.textContent.trim());if(line){line.setAttribute("y1",String(t.textContent.includes("SGLT2i")?165.2:t.textContent.includes("ACEi/ARB")?176.2:Number(t.dataset.naturalY)-3.5));line.setAttribute("y2",String(y-3.5));}}
  }
  let scheduled=false;
  const schedule=()=>{if(scheduled)return;scheduled=true;doc.defaultView.requestAnimationFrame(()=>{scheduled=false;scan();for(const r of rows)align(r);fitBars();medicaid()})};
  const ro=typeof doc.defaultView.ResizeObserver==="function"?new doc.defaultView.ResizeObserver(schedule):null;
  function observeRow(row){if(!ro)return;for(const el of [row,...row.querySelectorAll(".chart-head-inner,.chart-foot-inner,.chart-legend-inner")])if(!watched.has(el)){watched.add(el);ro.observe(el)}}
  function scan(){
   const launch=[...doc.querySelectorAll("h3.sub-kicker")].find(h=>h.textContent.includes("2025 Launch Extracts"));addRow(launch?.nextElementSibling,"launch-chart-row");
   addRow(doc.querySelector("#observed-medicare-prescribing .rx-paired-charts"),"observed-paired-row");
   addRow(doc.querySelector("#prescribing-details .rec-brand-detail"),"state-util-row");
   addRow(doc.querySelector("#prescribing-details > .grid2"),"medicaid-row");
   addRow(doc.querySelector("#pi-burden .pi-grid"),"patient-chart-row");
   for(const row of doc.querySelectorAll(".grid-2,.grid2,.grid3,.rx-positioning-grid,.ra-grid,.rx-claims-grid,.chart-pair,.am-grid,.org-grid,.pi-grid"))addRow(row);
   normalizeSolo();normalizeBars();
  }
  scan();medicaid();schedule();doc.fonts?.ready.then(schedule);
  new doc.defaultView.MutationObserver(mutations=>{if(mutations.some(m=>m.addedNodes.length||m.removedNodes.length))schedule()}).observe(doc.body,{childList:true,subtree:true});
 }
 function mount(){if(document.body)init(document);for(const f of document.querySelectorAll("iframe")){if(!f.dataset.chartRowsWatch){f.dataset.chartRowsWatch="1";f.addEventListener("load",()=>{try{init(f.contentDocument)}catch{}})}try{init(f.contentDocument)}catch{}}}
 let queued=false;function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;mount()})}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
 const target=document.getElementById("content")||document.body;if(target)new MutationObserver(queue).observe(target,{childList:true,subtree:true});
})();
