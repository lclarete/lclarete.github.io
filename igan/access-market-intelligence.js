/* Existing IgAN routes: specialty pharmacy / channel concentration / payer prices and state access.
 * CMS 2026 Q1-Q3 SPUF, current-formulary join, state written policy, SEC filings and pharmacies. */
(()=>{
'use strict';
const ROOT='/igan/', VERSION='20261225-access-market-1';
const B=['Tarpeyo','Filspari','Fabhalta','Vanrafia','Voyxact','Trutakna'];
const e=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const f=v=>v==null?'—':Number(v).toLocaleString('en-US',{maximumFractionDigits:0});
const money=v=>v==null?'—':'$'+f(v);
const ext=(url,label)=>'<a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(label)+'</a>';
const source={
 cms:'https://data.cms.gov/provider-summary-by-type-of-service/medicare-part-d-prescribers/quarterly-prescription-drug-plan-formulary-pharmacy-network-and-pricing-information',
 q3:'https://data.cms.gov/sites/default/files/2026-10/062e9434-ed9d-4e83-abbd-4d64eb375949/SPUF_2026_20261007.zip',
 layout:'https://data.cms.gov/sites/default/files/2025-10/83da019f-fa24-483e-87de-cc089780a6a5/SPUFRecordLayout-2026.pdf',
 tar:'https://www.tarpeyo.com/savings-and-support',
 voy:'https://www.voyxact.com/fragments/tabs/getting-voyxact',
 van:'https://www.vanrafia.com/getting-started',
 fab:'https://www.fabhalta-hcp.com/node/981',
 cvs:'https://www.caremark.com/content/dam/enterprise/specialty/pdfs/SpecialtyDrugs.pdf',
 tricare:'https://www.express-scripts.com/pdf/mrx/TRICARE-Specialty-Program-LDD.pdf',
 vera:'https://www.sec.gov/Archives/edgar/data/1831828/000119312526449826/vera-20260930.htm',
 tv2025:'https://www.sec.gov/Archives/edgar/data/1438533/000143853326000014/tvtx-20251231.htm',
 tvq1:'https://www.sec.gov/Archives/edgar/data/1438533/000143853326000042/tvtx-20260331.htm',
 tvq3:'https://www.sec.gov/Archives/edgar/data/1438533/000143853326000077/R9.htm',
 akFuture:'https://health.alaska.gov/media/nrdmtzwv/trutakna_2026.pdf',
 tx:'https://www.hhs.texas.gov/about/meetings-events/2026/10/23/drug-utilization-review-board-durb-revised-agenda',
 in:'https://www.in.gov/fssa/ompp/files/DUR-Feb26.pdf'
};
const head=(title,sub)=>'<header class="am-head"><h2>'+e(title)+'</h2>'+(sub?'<p>'+e(sub)+'</p>':'')+'</header>';
const card=(title,html)=>'<article class="am-card"><h3>'+e(title)+'</h3>'+html+'</article>';
const grid=(...cards)=>'<div class="am-grid">'+cards.join('')+'</div>';
const metric=(n,l)=>'<div><strong>'+e(n)+'</strong><span>'+e(l)+'</span></div>';
const metrics=(...m)=>'<div class="am-metrics">'+m.join('')+'</div>';
const note=x=>'<p class="am-note">'+x+'</p>';
const sources=x=>'<p class="am-source">Sources: '+x+'</p>';
const heading=(title,desc)=>head(title,desc);
const table=(headers,rows,cl='')=>'<div class="am-table-wrap"><table class="'+cl+'"><thead><tr>'+headers.map(h=>'<th>'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>'<td'+(i===0?' class="am-row-label"':'')+'>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const num=x=>'<span class="am-num">'+e(x)+'</span>';
const blank='<span class="am-na">—</span>';
const BLUE=['#145aa1','#2474c7','#3994ed','#68b5f2','#98caf4','#a6c2e5'];
function style(){
 if(document.getElementById('am-style'))return;
 const s=document.createElement('style');s.id='am-style';s.textContent=`
 .am-section{--am-blue:#277bca;--am-light:#68aef0;--am-track:color-mix(in srgb,var(--ink,#222) 5%,var(--paper,#fff));--am-fill:color-mix(in srgb,#358bd4 18%,var(--paper,#fff));color:var(--ink,#222);width:100%;min-width:0;padding:12px 0 8px;margin:0;font:inherit;box-sizing:border-box}
 .am-section *{box-sizing:border-box}.am-head{margin:0 0 9px!important;padding:0!important;border:0!important}.am-head h2{font-family:var(--sans,system-ui,sans-serif);font-size:clamp(18px,1.65vw,24px);font-weight:650;letter-spacing:-.02em;line-height:1.25;margin:0 0 3px!important;color:var(--ink,#222)}.am-head p{font-size:12px;line-height:1.45;margin:0;color:var(--muted,#777)}
 .am-section a{color:var(--am-blue);text-decoration:underline;text-underline-offset:2px}.am-section a:hover{color:var(--am-light)}.am-source,.am-note{font-size:11px;line-height:1.45;color:var(--muted,#777);margin:6px 0 0}.am-source{border-top:1px solid var(--line,#ddd);padding-top:5px;margin:7px 0 0}.am-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;align-items:start;margin:7px 0}.am-card{border:1px solid var(--line,#ddd);border-radius:8px;background:var(--paper,#fff);padding:11px 12px;min-width:0;margin:0}.am-card h3{font-size:14px!important;line-height:1.3;font-family:var(--sans,system-ui,sans-serif)!important;font-weight:650;letter-spacing:0;margin:0 0 10px!important;color:var(--ink,#222)}.am-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border:1px solid var(--line,#ddd);border-radius:7px;margin:6px 0 8px;background:var(--paper,#fff)}.am-metrics>div{padding:9px 11px;border-right:1px solid var(--line,#ddd);min-width:0}.am-metrics>div:last-child{border-right:0}.am-metrics strong{display:block;font-size:clamp(20px,2.3vw,30px);font-weight:650;line-height:1.12;letter-spacing:-.04em;color:var(--am-blue);font-variant-numeric:tabular-nums}.am-metrics span{display:block;font-size:11px;line-height:1.3;margin-top:4px;color:var(--muted,#777)}
 .am-table-wrap{overflow:auto;width:100%;border-radius:5px}.am-section table{border-collapse:collapse;width:100%;font:inherit;font-size:11px;line-height:1.3;margin:0;table-layout:auto;color:var(--ink,#222)}.am-section th,.am-section td{padding:6px 7px;border-bottom:1px solid var(--line,#ddd);vertical-align:middle;text-align:left;white-space:normal;background:transparent}.am-section th{background:var(--am-track);font-size:10px;font-weight:650;white-space:nowrap;color:var(--muted,#777)}.am-section tbody tr:last-child td{border-bottom:0}.am-section tr:hover td{background:var(--am-track)}.am-row-label{font-weight:600}.am-num{font-variant-numeric:tabular-nums;white-space:nowrap}.am-na{color:var(--muted,#777)}.am-section small{font-size:10px;color:var(--muted,#777);display:block;margin-top:3px;line-height:1.25}.am-chart-row{display:grid;grid-template-columns:85px minmax(0,1fr) 75px;gap:7px;align-items:center;font-size:12px;line-height:1.2;margin:7px 0}.am-chart-row:first-child{margin-top:0}.am-track{height:8px;background:var(--am-track);border-radius:4px;position:relative}.am-track i{height:100%;border-radius:4px;display:block;background:var(--am-blue)}.am-chart-row b{text-align:right;font-size:12px;font-variant-numeric:tabular-nums}.am-price-row{display:grid;grid-template-columns:90px minmax(0,1fr) 72px 53px;gap:6px;align-items:center;margin:8px 0;font-size:11px}.am-range{height:13px;position:relative;background:var(--am-track);border-radius:3px}.am-range .am-range-line{position:absolute;top:5px;height:3px;background:var(--am-light);border-radius:2px}.am-range .am-range-dot{position:absolute;top:2px;width:9px;height:9px;border-radius:50%;background:var(--am-blue);transform:translateX(-50%);border:1px solid var(--paper,#fff)}.am-price-row>b,.am-price-row>span:last-child{text-align:right;font-variant-numeric:tabular-nums}.am-axis{display:flex;justify-content:space-between;margin-left:96px;margin-right:130px;font-size:9px;color:var(--muted,#777)}.am-pill{display:inline-block;padding:3px 5px;border-radius:3px;background:var(--am-fill);color:var(--ink,#222);font-size:10px;font-weight:600;white-space:nowrap}.am-pill.p{background:color-mix(in srgb,#2474c7 42%,var(--paper,#fff))}.am-pill.n{background:color-mix(in srgb,#2474c7 12%,var(--paper,#fff));border:1px solid var(--am-blue)}.am-policy td:not(:first-child),.am-policy th:not(:first-child){text-align:center}.am-policy td:first-child{min-width:155px}.am-policy{min-width:610px}.am-subtitle{font-weight:650;font-size:12px;margin:9px 0 4px}.am-flow{display:grid;grid-template-columns:minmax(100px,1.1fr) minmax(50px,.65fr) minmax(100px,1fr);align-items:center;gap:5px 8px;border-bottom:1px solid var(--line,#ddd);padding:7px 0;font-size:12px}.am-flow:last-of-type{border-bottom:0}.am-flow-arrow{height:2px;border-top:2px solid var(--am-blue);position:relative}.am-flow-arrow::after{content:'';position:absolute;right:-1px;top:-5px;border:4px solid transparent;border-left-color:var(--am-blue);border-right:0}.am-flow-arrow span{display:block;position:absolute;left:50%;transform:translate(-50%,-105%);color:var(--muted,#777);font-size:10px;white-space:nowrap;background:var(--paper,#fff);padding:1px 3px}.am-flow strong:last-child{text-align:right}.am-network{display:block;width:100%;height:auto;min-height:220px;max-height:330px}.am-network text{fill:var(--ink,#222);font-family:var(--sans,system-ui,sans-serif)}.am-network .sub{fill:var(--muted,#777);font-size:10px}.am-network path{stroke:var(--am-blue);stroke-width:9;stroke-opacity:.35;fill:none}.am-network rect{fill:var(--am-blue)}.am-network path:hover{stroke-opacity:.85}.am-stack{display:flex;border-radius:5px;overflow:hidden;height:26px;gap:2px;margin:10px 0}.am-stack span{display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:650;color:white;white-space:nowrap}.am-legend{display:flex;gap:10px;flex-wrap:wrap;font-size:11px;color:var(--muted,#777)}.am-legend i{width:8px;height:8px;display:inline-block;border-radius:2px;margin-right:4px}.am-series td:not(:first-child){text-align:right;white-space:nowrap}.am-directory-header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:7px}.am-directory-header input{min-width:180px;flex:1;max-width:350px;background:var(--paper,#fff);border:1px solid var(--line,#ddd);border-radius:4px;color:var(--ink,#222);padding:7px;font:inherit;font-size:12px}.am-section button{font:inherit;font-size:11px;color:var(--ink,#222);background:var(--am-track);border:1px solid var(--line,#ddd);border-radius:4px;padding:6px 9px;cursor:pointer}.am-section button:hover{border-color:var(--am-blue)}.am-section button:disabled{opacity:.4;cursor:default}.am-pagination{display:flex;align-items:center;justify-content:flex-end;gap:7px;margin-top:8px;font-size:11px;color:var(--muted,#777)}.am-directory table{min-width:780px}.am-directory td:nth-child(2){max-width:280px}.am-detail{margin-top:8px;border-top:1px solid var(--line,#ddd);padding-top:6px}.am-detail summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--am-blue)}.am-detail[open] summary{margin-bottom:8px}
 .pa-legend{margin-bottom:9px}.pa-row{display:grid;grid-template-columns:minmax(84px,1fr) minmax(90px,1.8fr) minmax(66px,.75fr);gap:7px;align-items:center;margin:7px 0;font-size:11px;min-width:0}.pa-name{display:flex;flex-direction:column;gap:2px;line-height:1.2}.pa-name span{font-size:10px;color:var(--muted,#777)}.pa-rate{font-variant-numeric:tabular-nums;text-align:right;font-size:10px;line-height:1.2}.pa-stack{display:flex;min-width:0;height:23px;border-radius:4px;overflow:hidden}.pa-stack span{display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:650;min-width:0;overflow:hidden;font-variant-numeric:tabular-nums}.am-section#am-pa-outcomes .am-grid{align-items:stretch}.am-section#am-pa-outcomes .am-card h3{margin-bottom:8px!important}@media(max-width:420px){.pa-row{grid-template-columns:minmax(67px,.9fr) minmax(75px,1.5fr) 62px;gap:4px}}
 @media(max-width:900px){.am-grid{grid-template-columns:1fr}.am-section .am-network{max-height:none}.am-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.am-metrics>div:nth-child(2){border-right:0}.am-metrics>div:nth-child(-n+2){border-bottom:1px solid var(--line,#ddd)}}
 @media(max-width:520px){.am-card{padding:9px}.am-price-row{grid-template-columns:71px minmax(0,1fr) 64px 40px;gap:4px}.am-axis{margin-left:75px;margin-right:112px}.am-grid{gap:6px}.am-network{min-height:150px}.am-section .am-network text{font-size:12px}.am-metrics>div{padding:8px}.am-section h3{font-size:13px!important}}
 @media(prefers-color-scheme:dark){.am-section{--am-blue:#65b1f4;--am-light:#83c5ff}}
 [data-theme="dark"] .am-section,body.dark .am-section,html.dark .am-section{--am-blue:#65b1f4;--am-light:#83c5ff}
 `;document.head.appendChild(s);
}
function network(){
 // Relationships have equal stroke width; no underlying channel sales volumes.
 const brands=['Tarpeyo','Voyxact','Vanrafia','Fabhalta','Filspari','Trutakna'];
 const pharmacies=['PANTHERx Rare','CareMed','Biologics by McKesson','CVS Specialty','Optum Specialty'];
 const links=[[0,0],[1,0],[2,1],[2,2],[3,1],[3,2],[4,3],[4,4],[5,3]];
 const y=i=>34+i*42, yy=i=>52+i*48;
 let svg='<svg viewBox="0 0 560 276" class="am-network" role="img" aria-label="Six brands linked to five publicly identified specialty pharmacies; link widths do not represent sales">';
 svg+='<text class="sub" x="8" y="12">BRAND</text><text class="sub" x="370" y="12">SPECIALTY PHARMACY</text>';
 links.forEach(([i,j])=>{svg+='<path style="stroke:var(--c-'+brands[i].toLowerCase()+')" d="M120 '+y(i)+' C225 '+y(i)+', 250 '+yy(j)+', 352 '+yy(j)+'"><title>'+brands[i]+' → '+pharmacies[j]+'</title></path>'});
 brands.forEach((b,i)=>{svg+='<rect style="fill:var(--c-'+b.toLowerCase()+')" x="112" y="'+(y(i)-13)+'" width="8" height="26" rx="2"/><text font-size="13" x="8" y="'+(y(i)+4)+'">'+e(b)+'</text>'});
 pharmacies.forEach((b,i)=>{svg+='<rect x="352" y="'+(yy(i)-13)+'" width="8" height="26" rx="2"/><text font-size="12" x="369" y="'+(yy(i)+4)+'">'+e(b)+'</text>'});
 return svg+'</svg>';
}
function distribution(el){
 el.innerHTML=heading('Specialty Pharmacy Distribution','Commercial channel relationships · publicly identified US specialty pharmacies')+
 grid(
 card('Brand-to-pharmacy distribution network',network()+note('Equal-width links indicate named relationships, not dispensing volume. CVS lists Trutakna; Vera does not identify its largest customers.')),
 card('Distribution network evolution',metrics(metric('2','Filspari pharmacies · FY 2025'),metric('2','Q1 2026'),metric('3','Q3 2026'),metric('+50%','Disclosed network growth'))+
 table(['Brand','Named channel','Disclosure'],[
 ['Tarpeyo',ext(source.tar,'PANTHERx Rare'),'Exclusive partner'],
 ['Voyxact',ext(source.voy,'PANTHERx Rare'),'Listed specialty pharmacy'],
 ['Vanrafia',ext(source.van,'CareMed · Biologics'),'Two-pharmacy network'],
 ['Fabhalta',ext(source.fab,'CareMed · Biologics'),'Designated network'],
 ['Filspari',ext(source.tricare,'CVS · Optum'),'3 reported; 2 identified'],
 ['Trutakna',ext(source.cvs,'CVS Specialty'),'Listed; full network not disclosed']
 ])+note('Filspari is also subject to REMS pharmacy certification. No channel shares inferred from the network.'))
 )+sources([ext(source.tar,'Tarpeyo'),ext(source.voy,'Voyxact'),ext(source.van,'Vanrafia'),ext(source.fab,'Fabhalta'),ext(source.cvs,'CVS Oct 2026'),ext(source.tricare,'TRICARE May 2026'),ext(source.tv2025,'Travere 2025 10-K'),ext(source.tvq1,'Q1 2026'),ext(source.tvq3,'Q3 2026')].join(' · '));
}
function concentration(el){
 el.innerHTML=heading('Specialty Distribution Concentration','Trutakna · first commercial quarter, Q3 2026')+
 grid(card('Gross product revenue by customer',metrics(metric('94%','Two largest customers'),metric('76%','Largest customer'),metric('18%','Second customer'),metric('6%','All others'))+
 '<div class="am-stack" aria-label="Customer 1 76 percent, customer 2 18 percent, other 6 percent"><span style="width:76%;background:#236bb3">76%</span><span style="width:18%;background:#478fce">18%</span><span style="width:6%;background:#789fca"></span></div><div class="am-legend"><span><i style="background:#236bb3"></i>Customer 1</span><span><i style="background:#478fce"></i>Customer 2</span><span><i style="background:#789fca"></i>Other</span></div>'),
 card('Commercial implication',table(['Measure','Q3 2026'],[['Gross revenue concentration · two customers',num('94%')],['Gross receivables concentration · same two',num('94%')],['Named customers disclosed',num('No')],['Launch period','July–September 2026']])+note('Customer concentration is not payer mix or prescription volume. The filing identifies specialty pharmacy and specialty distributor customer types, but not customer names.')))+
 sources(ext(source.vera,'Vera Therapeutics Form 10-Q · Sep 30, 2026'));
}
function policy(el,d){
 const pol=d.policies;
 const pill=v=>v?'<span class="am-pill '+v.toLowerCase()+'">'+({P:'Pref. + PA',N:'Non-pref. + PA',PA:'PA'}[v])+'</span>':blank;
 const matrix=table(['State / program',...B],pol.map(p=>[ext(p.source,p.abbr)+'<small>'+e(p.program)+'</small>',...p.status.map(pill)]),'am-policy');
 const detail=table(['Policy / effective or review date','Biopsy','eGFR','Proteinuria','Background therapy','Initial / renewal','Brand requirement'],
 pol.map(p=>[ext(p.source,p.abbr)+'<small>'+e(p.program)+' · '+e(p.date)+'</small>',e(p.biopsy),e(p.egfr??'Not stated'),e(p.protein),e(p.background),e(p.initial+' / '+p.renewal),e(p.step)]));
 const flow=(from,to,desc)=>'<div class="am-flow"><strong>'+e(from)+'</strong><div class="am-flow-arrow"><span>'+e(desc)+'</span></div><strong>'+e(to)+'</strong></div>';
 el.innerHTML=heading('Medicaid Coverage & Access Restrictions','Verified IgAN-specific state and managed-care policies · December 2026')+
 metrics(metric('11','State jurisdictions represented'),metric('6','IgAN brands with written rules'),metric('7','Policy documents / program groups'),metric('3','North Dakota brand prerequisites'))+
 card('Verified prior-authorization coverage criteria',matrix+note('Pref. = preferred, non-pref. = non-preferred, PA = prior authorization. A dash means the reviewed document does not establish a rule; not evidence of no coverage. Aetna Kids is not statewide adult Medicaid.'))+
 grid(card('Required prior-brand trials · North Dakota',flow('Voyxact','Trutakna','6 months')+flow('Filspari','Vanrafia','6 months')+flow('Tarpeyo + MMF','Fabhalta','6 months')+note('The published PDL requires documented failed trials; arrows are policy requirements, not actual patient switches. '+ext(pol[0].source,'State PDL'))),
 card('Other competitive restrictions',table(['Program','Documented treatment requirement'],[
 [ext(pol[4].source,'GA · CareSource'),'Vanrafia: failed Tarpeyo or Filspari'],
 [ext(pol[5].source,'OR · CareOregon'),'Trutakna: no combination with Tarpeyo or Fabhalta'],
 [ext(pol[1].source,'WI · Medicaid'),'Voyxact / Trutakna: PA up to 183 days, renewal up to 365 days']
 ])+note('Policy-specific findings cannot be extrapolated to all plans or beneficiaries.')))+
 card('Clinical and renewal criteria by program',detail+'<p class="am-note">*Oklahoma duration varies by drug; see the linked program criteria. The criteria show access requirements, not clinical treatment recommendations.</p>')+
 note('Published but not yet in force: '+ext(source.akFuture,'Alaska Trutakna criteria effective Jan 1, 2027')+'. Board discussions (not treated as active coverage): '+ext(source.tx,'Texas October 2026')+' · '+ext(source.in,'Indiana February 2026')+'.');
}
function paOutcomes(el){
 const fy=[
  {year:'FY 2024',a:5,d:8,i:16},
  {year:'FY 2025',a:9,d:21,i:25}
 ];
 const plans=[{name:'Fee-for-service',a:3,d:8,i:18},{name:'Aetna',a:2,d:5,i:5},{name:'Humana',a:1,d:1,i:0},{name:'OK Complete Health',a:3,d:7,i:2}];
 const colors=['#176fc0','#83b9e8','#355b85'];
 const legend='<div class="am-legend pa-legend">'+['Approved','Denied','Incomplete'].map((x,j)=>'<span><i style="background:'+colors[j]+'"></i>'+x+'</span>').join('')+'</div>';
 const stack=r=>{
  const n=r.a+r.d+r.i;
  return '<div class="pa-row"><div class="pa-name"><b>'+e(r.year||r.name)+'</b><span>'+n+' requests</span></div><div class="pa-stack" role="img" aria-label="'+e((r.year||r.name)+': '+r.a+' approved, '+r.d+' denied, '+r.i+' incomplete')+'">'+[r.a,r.d,r.i].map((v,j)=>v?'<span style="width:'+v/n*100+'%;background:'+colors[j]+';color:'+(j===1?'#122a40':'#fff')+'" title="'+['Approved','Denied','Incomplete'][j]+': '+v+' ('+(v/n*100).toFixed(1)+'%)"></span>':'').join('')+'</div><div class="pa-counts" aria-label="Approved / denied / incomplete">'+r.a+' / '+r.d+' / '+r.i+'</div><div class="pa-rate">'+(r.a/n*100).toFixed(1)+'% approved</div></div>';
 };
 const ok24='https://oklahoma.gov/content/dam/ok/en/okhca/docs/about/boards-and-committees/dur/2025/may/05142025%20DUR%20packet_UPDATED.pdf#page=344';
 const ok25='https://oklahoma.gov/content/dam/ok/en/okhca/docs/about/boards-and-committees/dur/2026/april/04082026%20DUR%20Packet.pdf#page=248';
 const util=[
  ['FY 2023','2','7','$104,012','210'],
  ['FY 2024','5','16','$230,952','464'],
  ['FY 2025','8','23','$317,561','642']
 ];
 const metricsTable=table(['Fiscal year','Members','Paid claims','Gross spending','Days supplied'],util,'am-series');
 const brandChart=table(['Brand','FY 2024 claims','FY 2025 claims'],[['Tarpeyo','13','12'],['Filspari','3','11']],'am-series');
 el.innerHTML=heading('Prior Authorization Outcomes','Oklahoma Medicaid · actual submissions and paid utilization · fiscal years 2023–2025')+
 metrics(metric('55','FY 2025 PA submissions'),metric('16.4%','Approved · 9 / 55'),metric('38.2%','Denied · 21 / 55'),metric('45.5%','Incomplete · 25 / 55'))+
 grid(card('Prior authorization disposition · all plans',legend+fy.map(stack).join('')+note('Requests rose from 29 to 55 (+90%); approval share was 17.2% in FY 2024.')),card('FY 2025 disposition by plan',legend+plans.map(stack).join('')))+
 grid(card('Paid utilization · fiscal year trend',metricsTable),card('Paid claims by brand',brandChart+note('FY 2025: Tarpeyo 4 members; Filspari counts are reported separately by strength and cannot be summed to unique members.')))+
 sources(ext(ok24,'Oklahoma OHCA · May 2025 DUR, Appendix R')+' · '+ext(ok25,'April 2026 DUR, Appendix O'))+
 note('State-specific aggregate requests, not unique patients or individual prescribers. Incomplete is a separate status, not a denial. Fiscal years end June 30; SoonerSelect began April 2024, with FY 2024 managed-care data limited to April–June. Spending is before rebates; no national extrapolation. PA requests are not linked to paid claims.');
}
function pricing(el,d){
 const rows=d.records.map(a=>Object.fromEntries(d.recordKeys.map((k,i)=>[k,a[i]])));
 const now=d.current;let max=50000;
 const range=now.map(x=>'<div class="am-price-row"><strong>'+e(x.brand)+'</strong>'+ (x.median==null?'<span class="am-na">No Q3 record</span>'+blank+blank:'<div class="am-range" title="Minimum '+money(x.min)+'; maximum '+money(x.max)+'"><i class="am-range-line" style="left:'+100*x.min/max+'%;width:'+100*(x.max-x.min)/max+'%"></i><i class="am-range-dot" style="left:'+100*x.median/max+'%"></i></div><b>'+money(x.median)+'</b><span>'+f(x.plans)+'</span>')+'</div>').join('');
 const period=Object.keys(d.history);
 const trend=table(['Brand',...period],B.map(b=>[e(b),...period.map(p=>{const z=d.history[p].find(x=>x.brand===b);return z?.median==null?blank:num(money(z.median));})]),'am-series');
 const co=table(['Brand','Median coinsurance','Segments reporting %'],now.map(x=>[e(x.brand),x.coinMedian==null?blank:num(f(x.coinMedian)+'%'),num(f(x.retailCoin)+' / '+f(x.matched))]));
 const dir='<div class="am-directory"><div class="am-directory-header"><input type="search" placeholder="Search brand, plan or insurer" aria-label="Search pricing directory"><button type="button" class="am-download">Download CSV · '+f(rows.length)+' records</button></div><div class="am-directory-table"></div><div class="am-pagination"><button type="button" class="am-prev">Previous</button><span></span><button type="button" class="am-next">Next</button></div></div>';
 el.innerHTML=heading('Medicare Plan-Level Pricing','Q3 2026 · CMS reported retail unit prices, converted to 28-day maintenance treatment cost')+
 metrics(metric(f(d.uniquePlans),'Unique Medicare plans'),metric(f(d.matchedRows),'Price records joined to formulary'),metric(f(d.uniqueIssuers),'Contract organizations'),metric('5 / 6','Brands with published prices'))+
 grid(
 card('Median price and observed range · 28 days','<div class="am-price-row" style="font-size:10px;color:var(--muted)"><span>Brand</span><span>Range</span><span>Median</span><span>Plans</span></div>'+range+'<div class="am-axis"><span>$0</span><span>$25k</span><span>$50k</span></div>'+note('Unweighted plan-segment medians. 28-day maintenance quantities: Tarpeyo 112 × 4 mg; Filspari 28 × 400 mg; Fabhalta 56 × 200 mg; Vanrafia 28 × 0.75 mg; Voyxact 2 mL.')),
 card('2026 pricing evolution · median 28-day cost',trend+note('Q1–Q3 official quarterly snapshots; gaps indicate no matched price record, not a $0 price.'))
 )+
 grid(card('Preferred retail coinsurance · initial coverage',co+note('Percentages are plan tier terms for a non-LIS beneficiary at preferred retail pharmacies. They are not actual patient out-of-pocket costs; deductibles and annual Part D caps apply.')),
 card('How plans report prices',table(['Measure','Definition'],[['828 records','30-day CMS retail unit cost rows; includes both Filspari strengths'],['324 plans','Distinct contract + plan IDs'],['405 segments','Distinct contract + plan + segment'],['Prices','Drug unit cost × 28-day maintenance quantity']])+note('CMS prices are reported estimates for in-area retail pharmacies; rebates, dispensing fees and actual claims payments are not inferred.'))
 )+
 card('Plan pricing directory · Q3 2026',dir)+sources([ext(source.cms,'CMS quarterly SPUF'), ext(source.q3,'Q3 2026 archive'), ext(source.layout,'2026 record layout')].join(' · '));
 let page=0;const PAGE=8;
 const inp=el.querySelector('input'), prev=el.querySelector('.am-prev'),next=el.querySelector('.am-next'),out=el.querySelector('.am-directory-table'),pg=el.querySelector('.am-pagination span');
 // Show all five represented brands near the top; subsequent pages are ordered by issuer and plan.
 const order=new Map(B.map((b,i)=>[b,i]));
 const sorted=rows.slice().sort((a,b)=>order.get(a.brand)-order.get(b.brand)||a.issuer.localeCompare(b.issuer)||a.planName.localeCompare(b.planName)||a.strength.localeCompare(b.strength));
 // First visible records: one representative maintenance-dose record per brand nearest respective median.
 const reps=now.filter(z=>z.median!=null).map(z=>sorted.filter(r=>r.ndc===z.ndc).reduce((a,b)=>Math.abs(a.price28-z.median)<=Math.abs(b.price28-z.median)?a:b));
 const ordered=[...reps,...sorted.filter(r=>!reps.includes(r))];
 function render(){
  const q=inp.value.trim().toLowerCase(),rr=ordered.filter(r=>!q||[r.brand,r.issuer,r.planName,r.contract,r.plan,r.strength].join(' ').toLowerCase().includes(q));
  page=Math.max(0,Math.min(page,Math.max(0,Math.ceil(rr.length/PAGE)-1)));
  out.innerHTML=table(['Brand','Plan / issuer','Plan-segment','Tier / PA','28-day price','Retail cost share','Mail cost share'],rr.slice(page*PAGE,(page+1)*PAGE).map(r=>[e(r.brand)+'<small>'+e(r.strength)+'</small>',e(r.planName)+'<small>'+e(r.issuer)+'</small>',e(r.contract+'-'+r.plan+'-'+r.segment),e(r.tier+' / '+(r.pa?'Yes':'No')),num(money(r.price28)),r.retail?num(r.retail):blank,r.mail?num(r.mail):blank]));
  if(!rr.length)out.innerHTML=note('No matching records.');
  pg.textContent=rr.length?f(page*PAGE+1)+'–'+f(Math.min((page+1)*PAGE,rr.length))+' of '+f(rr.length):'0 records';
  prev.disabled=page===0;next.disabled=(page+1)*PAGE>=rr.length;
 }
 inp.addEventListener('input',()=>{page=0;render()});prev.addEventListener('click',()=>{page--;render()});next.addEventListener('click',()=>{page++;render()});
 el.querySelector('.am-download').addEventListener('click',()=>{
  const csv=[d.recordKeys,...d.records].map(a=>a.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');
  const u=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='igAN_medicare_plan_pricing_2026Q3.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),500);
 });render();
}
let dataPromise,scheduled=false;
function data(){return dataPromise??=(fetch(ROOT+'access-market-data.json?v='+VERSION).then(r=>{if(!r.ok)throw Error('Data '+r.status);return r.json()}).catch(err=>{dataPromise=null;throw err}))}
function mount(){
 scheduled=false;const root=document.getElementById('content');if(!root)return;const page=root.dataset.page;
 const append=(id,render,anchor=null)=>{
  if(root.querySelector('#'+id))return;
  const el=document.createElement('section');el.id=id;el.className='am-section';
  if(anchor)anchor.after(el);else root.appendChild(el);
  render(el);
 };
 if(page==='healthcare/access'){
  if(!root.querySelector('iframe.commercial-dashboard'))return;
  style();append('am-specialty-distribution',distribution);
 }else if(page==='industry/market-overview'){
  if(!root.querySelector('iframe.igan-market-overview-frame'))return;
  // Distribution concentration is presented once, in the market report.
 }else if(page==='healthcare/treatment-access'){
  const f=root.querySelector('#igan-formulary-section');if(!f)return;
  style();append('am-plan-pricing',el=>{el.innerHTML=note('Loading quarterly CMS data…');data().then(d=>{if(el.isConnected)pricing(el,d)}).catch(()=>{if(el.isConnected)el.innerHTML=note('CMS pricing data could not be loaded. Refresh to retry.')})},f);
  const p=root.querySelector('#am-plan-pricing');append('am-pa-outcomes',paOutcomes,p);
  const pa=root.querySelector('#am-pa-outcomes');append('am-medicaid-policy',el=>{el.innerHTML=note('Loading verified Medicaid policies…');data().then(d=>{if(el.isConnected)policy(el,d)}).catch(()=>{if(el.isConnected)el.innerHTML=note('Medicaid policy data could not be loaded. Refresh to retry.')})},pa);
 }
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(mount)}}
new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-page']});schedule();
})();
