/* Keep IgAN navigation in place; external source links open safely in a new tab. */
(()=>{
 'use strict';
 const docs=new WeakSet(),frames=new WeakSet();
 function fix(a){
  if(!a||a.hasAttribute('download'))return;
  const h=a.getAttribute('href');
  if(!h||h.startsWith('#'))return;
  try{
   const u=new URL(h,a.ownerDocument.baseURI);
   if(!['http:','https:'].includes(u.protocol))return;
   const isInternal=u.origin===location.origin&&(u.pathname==='/igan'||u.pathname.startsWith('/igan/'));
   if(!isInternal){a.target='_blank';const r=new Set((a.rel||'').split(/\s+/).filter(Boolean));r.add('noopener');r.add('noreferrer');a.rel=[...r].join(' ')}
  }catch{}
 }
 function frame(f){if(!frames.has(f)){frames.add(f);f.addEventListener('load',()=>{try{install(f.contentDocument)}catch{}})}try{install(f.contentDocument)}catch{}}
 function scan(node){if(node.nodeType===1){if(node.matches('a[href]'))fix(node);if(node.matches('iframe'))frame(node)}node.querySelectorAll?.('a[href]').forEach(fix);node.querySelectorAll?.('iframe').forEach(frame)}
 function install(d){if(!d||docs.has(d)||!d.documentElement)return;if(d.documentElement.dataset.iganExternalLinksReady)return;docs.add(d);d.documentElement.dataset.iganExternalLinksReady='1';scan(d);d.addEventListener('click',ev=>fix(ev.target?.closest?.('a[href]')),true);const M=d.defaultView?.MutationObserver||MutationObserver;new M(records=>{for(const r of records){if(r.type==='attributes')fix(r.target);else r.addedNodes.forEach(scan)}}).observe(d.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']})}
 install(document);
})();
