/* Public patient costs, renal biopsy provider intelligence, and IgAN research network.
   Source data compiled 2026-12-25. This module mounts into the existing pages only. */
(() => {
'use strict';
const ROOT='/igan/', DATA=ROOT+'public-intelligence-data.json?v=20261225-1';
const routes={'healthcare/treatment-access':'patient-cost','hcp/profile':'biopsy','industry/clinical-evidence':'research'};
const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const fmt=v=>v==null?'—':Number(v).toLocaleString('en-US',{maximumFractionDigits:0});
const money=v=>v==null?'—':'$'+fmt(v);
const compact=v=>v==null?'—':v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e3?(v/1e3).toFixed(v>=1e4?0:1)+'k':fmt(v);
const usd=v=>v==null?'—':'$'+compact(v);
const sum=(rs,fn)=>rs.reduce((s,r)=>s+(fn(r)||0),0);
const total=r=>r.lis==null||r.nonlis==null?null:r.lis+r.nonlis;
const brands=['Tarpeyo','Filspari','Fabhalta'], years=[2018,2019,2020,2021,2022,2023,2024];
const colors=['var(--ni-blue1)','var(--ni-blue2)','var(--ni-blue3)'];
const sources={
 cost:'https://data.cms.gov/provider-summary-by-type-of-service/medicare-part-d-prescribers/medicare-part-d-prescribers-by-geography-and-drug',
 biopsy:'https://data.cms.gov/provider-summary-by-type-of-service/medicare-physician-other-practitioners/medicare-physician-other-practitioners-by-provider-and-service',
 geo:'https://data.cms.gov/provider-summary-by-type-of-service/medicare-physician-other-practitioners/medicare-physician-other-practitioners-by-geography-and-service',
 directory:'https://data.cms.gov/provider-data/dataset/mj5m-pzi6',
 trial:'https://clinicaltrials.gov/data-api/about-api/study-data-structure',
 npi:'https://npiregistry.cms.hhs.gov/provider-view/'
};
const ext=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const npiLink=n=>n?ext(sources.npi+n,n):'—';
const metric=(v,l)=>'<div class="ni-metric"><strong>'+esc(v)+'</strong><span>'+esc(l)+'</span></div>';
const card=(title,body,foot='')=>'<div class="ni-card"><h3>'+esc(title)+'</h3>'+body+(foot?'<p class="ni-note">'+foot+'</p>':'')+'</div>';
const section=(title,subtitle,body,foot='')=>'<header class="ni-head"><h2>'+esc(title)+'</h2><p>'+esc(subtitle)+'</p></header>'+body+(foot?'<p class="ni-source">'+foot+'</p>':'');
const grid=(...cs)=>'<div class="ni-grid">'+cs.join('')+'</div>';
const strip=(...ms)=>'<div class="ni-metrics">'+ms.join('')+'</div>';
const legends=items=>'<div class="ni-legend">'+items.map((x,i)=>'<span><i style="background:'+esc(x[1]||colors[i%3])+'"></i>'+esc(x[0])+'</span>').join('')+'</div>';
function bars(rows,formatter=fmt,maxval=null){
 const max=maxval||Math.max(...rows.map(r=>r[1]),1);
 return '<div class="ni-bars">'+rows.map(([label,v,color])=>'<div class="ni-bar-row" title="'+esc(label+': '+formatter(v))+'"><span>'+esc(label)+'</span><div class="ni-track"><i style="width:'+Math.min(100,100*v/max)+'%;background:'+esc(color||colors[0])+'"></i></div><strong>'+esc(formatter(v))+'</strong></div>').join('')+'</div>'
}
const niceMax=m=>{if(m<=0)return 1;let step=10**Math.floor(Math.log10(m));return Math.ceil(m/step)*step};
function lineChart(labels,series,formatter=fmt,chartMax=null){
 const W=320,H=170,L=43,R=13,T=12,B=30,plotW=W-L-R,plotH=H-T-B, m=chartMax||niceMax(Math.max(...series.flatMap(s=>s.values.filter(v=>v!=null)),1));
 const x=i=>L+(labels.length===1?plotW/2:i*plotW/(labels.length-1)), y=v=>T+plotH-(v/m)*plotH;
 let g='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(series.map(s=>s.label).join(' and ')+' across '+labels.join(', '))+'">';
 for(let t=0;t<=4;t++){const v=m*t/4;g+='<line class="ni-gridline" x1="'+L+'" y1="'+y(v)+'" x2="'+(W-R)+'" y2="'+y(v)+'"/><text class="ni-svg-label" x="'+(L-5)+'" y="'+(y(v)+3)+'" text-anchor="end">'+esc(formatter(v))+'</text>';}
 labels.forEach((l,i)=>{g+='<text class="ni-svg-label" x="'+x(i)+'" y="'+(H-8)+'" text-anchor="middle">'+esc(labels.length>5?String(l).slice(-2):l)+'</text>'});
 series.forEach((s,k)=>{
  let pts=[],chunks=[];
  s.values.forEach((v,i)=>{if(v==null){if(pts.length)chunks.push(pts);pts=[]}else pts.push([x(i),y(v),v,i])});if(pts.length)chunks.push(pts);
  const c=s.color||colors[k%3];
  chunks.forEach(p=>{if(p.length>1)g+='<polyline fill="none" stroke="'+c+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="'+p.map(e=>e[0]+','+e[1]).join(' ')+'"/>';p.forEach(([xx,yy,v,i])=>g+='<circle cx="'+xx+'" cy="'+yy+'" r="3.5" fill="'+c+'"><title>'+esc(s.label+' · '+labels[i]+': '+formatter(v))+'</title></circle>')});
 });
 return g+'</svg>'+legends(series.map((s,k)=>[s.label,s.color||colors[k%3]]));
}
function csv(rows,headers,file){
 const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 const content=[headers.map(q).join(','),...rows.map(r=>r.map(q).join(','))].join('\r\n');
 const url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');
 a.href=url;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
const csvButton=(id,label='Download CSV')=>'<button type="button" class="ni-button" id="'+id+'">'+label+'</button>';
function directories(root,{id,rows,headers,renderRow,searchText,caption,download,filterRow=null,filterLabel=null,pageSize=10}){
 const el=root.querySelector('#'+id);if(!el)return;
 el.innerHTML='<div class="ni-dir-top"><div><h3>'+esc(caption)+'</h3><span class="ni-count" aria-live="polite"></span></div><div class="ni-actions"><input type="search" aria-label="Search '+esc(caption)+'" placeholder="Search names, NPIs or locations">'+(filterRow?'<label class="ni-check"><input type="checkbox"> '+esc(filterLabel)+'</label>':'')+csvButton(id+'-csv')+'</div></div><div class="ni-table-wrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody></tbody></table></div><div class="ni-pager"><button class="ni-button" type="button" data-prev>Previous</button><span aria-live="polite" data-page></span><button class="ni-button" type="button" data-next>Next</button></div>';
 const search=el.querySelector('input[type=search]'),check=el.querySelector('input[type=checkbox]'),body=el.querySelector('tbody'),count=el.querySelector('.ni-count'),prev=el.querySelector('[data-prev]'),next=el.querySelector('[data-next]'),pag=el.querySelector('[data-page]');
 let page=0;
 function selected(){const q=search.value.trim().toLowerCase();return rows.filter(r=>(!q||searchText(r).toLowerCase().includes(q))&&(!check?.checked||filterRow(r)))}
 function draw(){const list=selected(),n=Math.max(1,Math.ceil(list.length/pageSize));page=Math.max(0,Math.min(n-1,page));const start=page*pageSize;
  body.innerHTML=list.slice(start,start+pageSize).map(renderRow).join('')||'<tr><td colspan="'+headers.length+'">No records match your search.</td></tr>';
  count.textContent=fmt(list.length)+' records';pag.textContent=list.length?fmt(start+1)+'–'+fmt(Math.min(list.length,start+pageSize))+' of '+fmt(list.length):'0 records';prev.disabled=page===0;next.disabled=page>=n-1;
 }
 search.addEventListener('input',()=>{page=0;draw()});check?.addEventListener('change',()=>{page=0;draw()});
 prev.onclick=()=>{page--;draw()};next.onclick=()=>{page++;draw()};el.querySelector('#'+id+'-csv').onclick=()=>download(selected());draw()
}
const brandText=b=>b?Object.entries(b).map(([k,v])=>k+' · '+fmt(v)).join(' / '):'—';
const txStatus=s=>({RECRUITING:'Recruiting',ACTIVE_NOT_RECRUITING:'Active, not recruiting',NOT_YET_RECRUITING:'Not yet recruiting',ENROLLING_BY_INVITATION:'By invitation',COMPLETED:'Completed',TERMINATED:'Terminated',WITHDRAWN:'Withdrawn',SUSPENDED:'Suspended',NOT_REPORTED:'Not reported',UNKNOWN:'Unknown'})[s]||String(s||'').replace(/_/g,' ');
function renderCost(root,D){
 const data=D.cost,nat=data.filter(r=>r.level==='National'),latest=brands.map(b=>nat.find(r=>r.year===2024&&r.brand===b)).filter(Boolean);
 const series=brands.map((b,i)=>({label:b,color:'var(--c-'+b.toLowerCase()+')',values:[2022,2023,2024].map(y=>{const r=nat.find(r=>r.year===y&&r.brand===b);return r?total(r):null})}));
 const totalAll=sum(latest,total);
 const paid=latest.map(r=>[r.brand,total(r)/r.beneficiaries,'var(--c-'+r.brand.toLowerCase()+')']);
 const breakdown='<div class="ni-stack-group">'+latest.map(r=>'<div class="ni-stack-row"><div><strong>'+esc(r.brand)+'</strong><strong>'+money(total(r))+'</strong></div><div class="ni-stack-track"><i style="width:'+100*r.lis/total(r)+'%;background:var(--ni-blue3)" title="With subsidy: '+money(r.lis)+'"></i><i style="width:'+100*r.nonlis/total(r)+'%;background:var(--ni-blue1)" title="Without subsidy: '+money(r.nonlis)+'"></i></div><div class="ni-stack-values"><span>'+money(r.lis)+'</span><span>'+money(r.nonlis)+'</span></div></div>').join('')+'</div>'+legends([['With low-income subsidy','var(--ni-blue3)'],['Without subsidy','var(--ni-blue1)']]);
 const states=[...new Set(data.filter(r=>r.year===2024&&r.level==='State').map(r=>r.geo))].map(geo=>({geo,values:brands.map(b=>{const r=data.find(r=>r.year===2024&&r.level==='State'&&r.geo===geo&&r.brand===b);return r?total(r):null})})).sort((a,b)=>sum(b.values,v=>v)-sum(a.values,v=>v));
 const max=Math.max(...states.flatMap(s=>s.values.filter(v=>v!=null)),1);
 const heat=rs=>'<div class="ni-heat"><div></div>'+brands.map(b=>'<b>'+b+'</b>').join('')+rs.map(s=>'<span>'+esc(s.geo)+'</span>'+s.values.map(v=>v==null?'<span class="ni-heat-missing">—</span>':'<span class="ni-heat-cell" style="--ni-strength:'+Math.round(9+60*v/max)+'%" title="'+money(v)+'">'+money(v)+'</span>').join('')).join('')+'</div>';
 root.innerHTML=section('Patient Financial Burden','Medicare Part D · beneficiary cost sharing, 2022–2024',
  strip(metric(money(totalAll),'2024 combined beneficiary-paid amount'),...latest.map(r=>metric(money(total(r)),r.brand+' · 2024'))) +
  grid(card('Annual beneficiary-paid amounts',lineChart([2022,2023,2024],series,usd),'No published national cell is shown as a missing point, not zero.'),
   card('2024 · low-income subsidy split',breakdown,'Amounts paid by beneficiaries; subsidy-group sizes are unavailable.'),
   card('Paid per observed beneficiary · 2024',bars(paid,money)+'<p class="ni-note">Mean across all reported beneficiaries, not a full-year treatment cost.</p><div class="ni-legend">'+latest.map(r=>'<span>'+esc(r.brand)+': '+fmt(r.beneficiaries)+' beneficiaries</span>').join('')+'</div>')) +
  '<div class="ni-card ni-states"><div class="ni-dir-top"><div><h3>Geographic burden · 2024</h3><p class="ni-note">States ranked by available beneficiary-paid amounts; suppressed brand cells are marked —.</p></div>'+csvButton('ni-cost-csv')+'</div>'+heat(states.slice(0,9))+(states.length>9?'<details class="ni-more"><summary>All '+states.length+' reported state / geography rows</summary>'+heat(states)+'</details>':'')+'</div>',
  'Source: '+ext(sources.cost,'CMS Medicare Part D Prescribers by Geography and Drug')+' (LIS and non-LIS beneficiary cost-share fields). Latest claims year: 2024. Brand-level data include all indications; no Voyxact, Vanrafia or Trutakna national cost-share data are available in these years. State is prescriber geography, not necessarily patient residence.');
 root.querySelector('#ni-cost-csv').onclick=()=>csv(data.map(r=>[r.year,r.brand,r.geo,r.level,r.lis,r.nonlis,total(r),r.beneficiaries,r.claims]),['Year','Brand','Prescriber geography','Level','LIS beneficiary paid USD','Non-LIS beneficiary paid USD','Total beneficiary paid USD','Beneficiaries if disclosed','Claims'],'igan-medicare-patient-cost-sharing.csv')
}
function renderBiopsy(root,D){
 const data=D.biopsy,s=data.summary,now=s.find(r=>r.year===2024),providers=data.providers,linked=providers.filter(r=>r.brands),spec=Object.entries(data.spec).sort((a,b)=>b[1]-a[1]),topStates=Object.entries(data.state).sort((a,b)=>b[1]-a[1]).slice(0,6);
 const shownSpec=spec.slice(0,4);shownSpec.push(['Other specialties',sum(spec.slice(4),r=>r[1])]);
 const specRows=shownSpec.map(([k,v])=>[k,v/now.disclosed*100,colors[0]]);
 const byNpi=new Map(providers.map(r=>[r.npi,r]));
 const grpNames=g=>g.biopsy.map(n=>byNpi.get(n)?.name||n).join(', ');
 const direct=linked.length?linked.map(p=>'<div class="ni-link-person"><strong>'+esc(p.name)+'</strong><span>'+esc(p.city+', '+p.state)+' · NPI '+npiLink(p.npi)+'</span><span>'+Object.entries(p.years).map(([y,v])=>y+': '+fmt(v)+' biopsies').join(' · ')+'</span><span><b>'+esc(brandText(p.brands))+'</b> Part D claims (2022–24)</span></div>').join(''):'<p>No direct NPI overlap in the disclosed cohorts.</p>';
 const groups='<div class="ni-group-list">'+data.groups.map(g=>'<div title="'+esc('Biopsy providers: '+grpNames(g))+'"><span>'+esc(g.name)+'</span><strong>'+fmt(g.biopsy.length)+' / '+fmt(g.rx.length)+'</strong></div>').join('')+'</div>';
 root.innerHTML=section('Diagnostic Center Intelligence','Kidney needle-biopsy services · Original Medicare Part B (HCPCS 50200)',
 strip(metric(fmt(now.national),'National services · 2024'),metric(fmt(now.named),'Named providers · 2024'),metric(fmt(providers.length),'Distinct named NPIs · 2018–24'),metric((100*now.disclosed/now.national).toFixed(1)+'%','2024 services in named file'))+'<p class="ni-note hcp-biopsy-insight" style="font-size:13px;line-height:1.6;margin:10px 0 12px"><b>Diagnostic and prescribing footprints are distinct.</b> Radiology accounts for 78.2% of disclosed 2024 biopsy services, while nephrology accounts for 15.5%. The seven shared CMS medical groups connect parts of the biopsy-provider and branded-prescriber cohorts at the organization level. This suggests that account-level mapping can complement physician targeting. The procedure data cover all kidney needle biopsies.</p>'+
 grid(card('Kidney biopsies · annual services',lineChart(s.map(r=>r.year),[{label:'National',values:s.map(r=>r.national)},{label:'Named provider file',values:s.map(r=>r.disclosed)}],compact),'National aggregates retain services suppressed in NPI-level detail.'),
 card('Specialty mix · disclosed services (2024)',bars(specRows,v=>v.toFixed(1)+'%',100),'Based on '+fmt(now.disclosed)+' services in published NPI records.'),
 card('Leading states · national services (2024)',bars(topStates),'State counts are from the geography-level file.'))+
 grid(card('Direct brand-prescriber overlap',direct,'Exact NPI match; biopsy and prescription may involve different patients and conditions.'),
 card('Shared medical groups · '+data.groups.length,groups,'Biopsy providers / brand prescribers. Shared CMS group identifier, not referrals.'))+
 '<div id="ni-biopsy-directory" class="ni-card ni-directory"></div>',
 'Sources: '+ext(sources.biopsy,'CMS physician and other practitioners by provider and service')+' · '+ext(sources.geo,'CMS geography and service')+' · '+ext(sources.directory,'CMS Doctors and Clinicians directory')+'. All kidney needle biopsies; diagnoses are not available. Individual NPIs are suppressed below privacy thresholds. Missing years are shown as —, never zero.');
 directories(root,{id:'ni-biopsy-directory',caption:'Named biopsy providers · annual services',rows:providers,headers:['Provider / NPI','Specialty','Location',...years.map(String),'Brand claims¹'],searchText:r=>[r.name,r.npi,r.city,r.state,r.type,brandText(r.brands)].join(' '),renderRow:r=>'<tr><td><strong>'+esc(r.name)+'</strong><small>'+npiLink(r.npi)+'</small></td><td>'+esc(r.type)+'</td><td>'+esc(r.city+', '+r.state)+'</td>'+years.map(y=>'<td class="ni-num">'+fmt(r.years[y])+'</td>').join('')+'<td>'+esc(brandText(r.brands))+'</td></tr>',download:rs=>csv(rs.map(r=>[r.name,r.npi,r.type,r.city,r.state,...years.map(y=>r.years[y]??''),brandText(r.brands)]),['Provider','NPI','Specialty','City','State',...years.map(y=>'Services '+y),'Branded claims 2022–2024'],'igan-kidney-biopsy-providers.csv')});
 root.querySelector('#ni-biopsy-directory').insertAdjacentHTML('beforeend','<p class="ni-note">¹ Brand claims shown only for exact NPI matches to our existing Medicare Part D branded cohort. See <a href="#industry/clinical-evidence">Clinical Evidence</a> for the research-center network.</p>')
}
function renderResearch(root,D){
 const d=D.research,studies=d.trials,sites=d.sites,inv=d.investigators,trialMap=new Map(studies.map(r=>[r.id,r])),active=sites.filter(r=>r.active),activeTrials=new Set(active.map(s=>s.trial)),fac=new Set(active.filter(s=>s.facility!=='Facility not named').map(r=>[r.facility.toLowerCase().replace(/[^a-z0-9]/g,''),r.city.toLowerCase().replace(/[^a-z0-9]/g,''),r.state].join('|'))),stateCount=new Set(active.map(r=>r.state)),matched=new Set(inv.filter(r=>r.npi).map(r=>r.npi)),brandOverlap=inv.filter(r=>r.brands);
 const counters=(rs,key)=>{const c={};rs.forEach(r=>{let k=key(r);c[k]=(c[k]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
 const sponsor=counters(active,r=>trialMap.get(r.trial)?.sponsor||'Not reported').slice(0,6).map(([k,v])=>[k.replace(' Pharmaceuticals','').replace(' Therapeutics Ltd.','').replace(' Inc.','').replace(' Therapeutics,',' Therapeutics').replace(' Pharmaceuticals,',''),v]);
 const status=counters(studies,r=>txStatus(r.status)).slice(0,6);
 const activeStates=counters(active,r=>r.state||'Not reported').slice(0,7);
 const linkMatch=brandOverlap.length?brandOverlap.map(r=>'<div class="ni-link-person"><strong>'+esc(r.name)+'</strong><span>'+esc(r.facility+' · '+r.city+', '+r.state)+'</span><span>NPI '+npiLink(r.npi)+' · '+ext('https://clinicaltrials.gov/study/'+r.trial,r.trial)+'</span><span><b>'+esc(brandText(r.brands))+'</b> Medicare Part D claims, 2022–24.</span></div>').join(''):'<p>No exact NPI match in the branded claims cohort.</p>';
 root.innerHTML=section('Clinical Research Network','US recruiting sites and named investigators · ClinicalTrials.gov, through December 25, 2026',
 strip(metric(fmt(activeTrials.size),'Studies with a recruiting US site'),metric(fmt(active.length),'Recruiting site–study records'),metric(fmt(fac.size),'Distinct named site locations'),metric(fmt(stateCount.size),'States with recruiting sites'))+
 grid(card('Recruiting site footprint · by sponsor',bars(sponsor),'Site–study records; a site may work on more than one trial.'),
 card('Leading states · recruiting site records',bars(activeStates)),
 card('US study portfolio · overall status',bars(status),'Includes '+fmt(studies.length)+' studies with explicit IgAN condition and recorded US sites; some include other conditions.'))+
 grid(card('Named study investigators',strip(metric(fmt(inv.length),'Site investigator records'),metric(fmt(matched.size),'Distinct linked NPIs'))+'<p class="ni-note">Only principal / sub-investigator roles. NPI links require an unambiguous name, city and state match in public CMS data; other site contacts are excluded.</p>'),
      card('Overlap with our prescribing cohort',linkMatch,'A registry investigator is not necessarily a prescriber for IgAN. Branded claims cover any indication.'))+
 '<div id="ni-research-investigators" class="ni-card ni-directory"></div><div id="ni-research-sites" class="ni-card ni-directory"></div>',
 'Sources: '+ext('https://clinicaltrials.gov/search?cond=IgA%20Nephropathy&locStr=United%20States','ClinicalTrials.gov')+' · '+ext(sources.trial,'registry data structure')+' · '+ext(sources.directory,'CMS Doctors and Clinicians directory')+'. Recruiting requires both overall study and individual US site status to be recruiting. Distinct locations use reported facility name, city and state; names may vary between studies. Registry completeness varies.');
 const activeFirst=(a,b)=>Number(b.active)-Number(a.active);
 const invRows=[...inv].sort((a,b)=>Number(!!b.brands)-Number(!!a.brands)||activeFirst(a,b)||Number(!!b.npi)-Number(!!a.npi)||a.name.localeCompare(b.name));
 const trialName=r=>trialMap.get(r.trial)?.title||r.trial;
 const trialCell=r=>ext('https://clinicaltrials.gov/study/'+r.trial,r.trial)+'<small>'+esc(trialMap.get(r.trial)?.sponsor||'')+'</small>';
 directories(root,{id:'ni-research-investigators',caption:'Site investigator directory',rows:invRows,headers:['Investigator / NPI','Role','Site / location','Trial / sponsor','Site status','Brand claims'],searchText:r=>[r.name,r.npi,r.facility,r.city,r.state,r.trial,trialName(r),trialMap.get(r.trial)?.sponsor,brandText(r.brands)].join(' '),renderRow:r=>'<tr><td><strong>'+esc(r.name)+'</strong><small>'+npiLink(r.npi)+'</small></td><td>'+esc(r.role==='PRINCIPAL_INVESTIGATOR'?'Principal investigator':'Sub-investigator')+'</td><td>'+esc(r.facility)+'<small>'+esc(r.city+', '+r.state)+'</small></td><td>'+trialCell(r)+'</td><td>'+esc(r.active?'Recruiting':'Not actively recruiting')+'</td><td>'+esc(brandText(r.brands))+'</td></tr>',download:rs=>csv(rs.map(r=>[r.name,r.npi,r.role,r.facility,r.city,r.state,r.trial,trialName(r),trialMap.get(r.trial)?.sponsor,r.active,brandText(r.brands)]),['Investigator','Matched NPI','Role','Facility','City','State','NCT ID','Study','Sponsor','Recruiting at US site','Part D branded claims'],'igan-clinical-investigators.csv'),pageSize:8});
 const siteRows=[...sites].sort((a,b)=>activeFirst(a,b)||a.state.localeCompare(b.state)||a.facility.localeCompare(b.facility));
 directories(root,{id:'ni-research-sites',caption:'US research site directory',rows:siteRows,headers:['Facility','Location','Trial / sponsor','Intervention(s)','Site status'],searchText:r=>[r.facility,r.city,r.state,r.trial,trialName(r),trialMap.get(r.trial)?.sponsor,(trialMap.get(r.trial)?.interventions||[]).join(' ')].join(' '),renderRow:r=>'<tr><td><strong>'+esc(r.facility)+'</strong></td><td>'+esc(r.city+', '+r.state)+'</td><td>'+trialCell(r)+'</td><td>'+esc((trialMap.get(r.trial)?.interventions||[]).join('; ')||'Not reported')+'</td><td>'+esc(txStatus(r.status))+'</td></tr>',download:rs=>csv(rs.map(r=>[r.facility,r.city,r.state,r.trial,trialName(r),trialMap.get(r.trial)?.sponsor,(trialMap.get(r.trial)?.interventions||[]).join('; '),r.status,r.active]),['Facility','City','State','NCT ID','Study','Sponsor','Interventions','Site status','Recruiting at US site'],'igan-us-research-sites.csv'),filterRow:r=>r.active,filterLabel:'Recruiting only',pageSize:8})
}
function addStyle(){
 if(document.getElementById('ni-style'))return;
 const s=document.createElement('style');s.id='ni-style';
 s.textContent=`
 .ni-section{--ni-head:#03196b;--ni-bg:#fff;--ni-text:#182a42;--ni-muted:#5a697d;--ni-border:#d9e2ec;--ni-track:#edf3fa;--ni-blue1:#26639f;--ni-blue2:#5793cc;--ni-blue3:#acc7e7;color:var(--ni-text);font:13px/1.4 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;min-width:0;max-width:100%;margin:16px 0 0;padding:14px 0 0;border-top:1px solid var(--ni-border);scroll-margin-top:80px}
 :root[data-theme=dark] .ni-section{--ni-head:#e0eaff;--ni-bg:#101010;--ni-text:#f2f2f2;--ni-muted:#b6bdc5;--ni-border:#303238;--ni-track:#1d2631;--ni-blue1:#669fda;--ni-blue2:#407aaf;--ni-blue3:#abcaf0}
 .ni-section *{box-sizing:border-box}.ni-section p,.ni-section h2,.ni-section h3{margin:0}.ni-head{margin:0 0 10px}.ni-section .ni-head h2{font:650 clamp(22px,2.7vw,30px)/1.2 system-ui,sans-serif!important;letter-spacing:-.035em!important;color:var(--ni-head)!important;margin:0 0 4px!important}.ni-head p{font-size:12px;color:var(--ni-muted)}
 .ni-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr));border-block:1px solid var(--ni-border);margin:10px 0;gap:0}
 .ni-metric{display:flex;flex-direction:column;padding:9px 12px;min-width:0;border-right:1px solid var(--ni-border)}.ni-metric:last-child{border-right:none}.ni-metric:first-child{padding-left:0}.ni-metric strong{font:650 clamp(20px,2.1vw,29px)/1.15 system-ui,sans-serif;color:var(--ni-head);font-variant-numeric:tabular-nums}.ni-metric span{font-size:11px;color:var(--ni-muted);margin-top:3px}
 .ni-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(265px,100%),1fr));gap:8px;margin:8px 0;align-items:stretch}.ni-card{border:1px solid var(--ni-border);background:var(--ni-bg);padding:12px;border-radius:8px;min-width:0;overflow:hidden}.ni-section .ni-card h3{font:650 14px/1.3 system-ui,sans-serif!important;letter-spacing:-.012em!important;color:var(--ni-head)!important;margin:0 0 9px!important}.ni-card svg{display:block;width:100%;height:auto;max-height:180px;overflow:visible}.ni-gridline{stroke:var(--ni-border);stroke-width:.8}.ni-svg-label{font:10px system-ui,sans-serif;fill:var(--ni-muted)}
 .ni-legend{display:flex;flex-wrap:wrap;gap:4px 11px;font-size:10px;color:var(--ni-muted);margin:7px 0 0}.ni-legend span{display:inline-flex;gap:4px;align-items:center}.ni-legend i{width:9px;height:9px;border-radius:2px;display:inline-block;flex-shrink:0}.ni-section p.ni-note{font-size:11px;line-height:1.4;color:var(--ni-muted);margin-top:8px}
 .ni-bars{display:grid;gap:10px;margin:8px 0}.ni-bar-row{display:grid;grid-template-columns:minmax(72px,1fr) minmax(36px,1fr) auto;gap:7px;align-items:center;font-size:11px;line-height:1.17}.ni-bar-row span{overflow-wrap:anywhere}.ni-bar-row strong{font-size:11px;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}.ni-track{height:9px;background:var(--ni-track);border-radius:3px;overflow:hidden}.ni-track i{height:100%;display:block;border-radius:2px}
 .ni-stack-group{display:grid;gap:11px}.ni-stack-row>div:first-child,.ni-stack-values{display:flex;justify-content:space-between;gap:6px;font-size:11px;line-height:1.2}.ni-stack-track{display:flex;align-items:stretch;height:10px;border-radius:3px;overflow:hidden;margin:4px 0}.ni-stack-track i{display:block}.ni-stack-values{color:var(--ni-muted);font-size:10px}
 .ni-heat{display:grid;grid-template-columns:minmax(72px,1fr) repeat(3,minmax(65px,1fr));gap:3px;align-items:center;margin:8px 0;font-size:11px;font-variant-numeric:tabular-nums}.ni-heat>b{text-align:center;font-weight:650;color:var(--ni-muted);font-size:10px}.ni-heat>span:first-child{background:none}.ni-heat>span{padding:5px;overflow-wrap:anywhere}.ni-heat-cell{text-align:center;background:color-mix(in srgb,var(--ni-blue1) var(--ni-strength),var(--ni-track));color:var(--ni-text);font-weight:650;border-radius:3px}:root:not([data-theme=dark]) .ni-heat-cell{background:color-mix(in srgb,var(--ni-blue2) var(--ni-strength),var(--ni-track))}.ni-heat-missing{background:var(--ni-track);color:var(--ni-muted);text-align:center;border-radius:3px}
 .ni-section a{color:var(--ni-blue1);text-decoration:underline;text-underline-offset:2px}.ni-more summary{cursor:pointer;font-size:11px;font-weight:650;color:var(--ni-blue1);padding:5px 0}.ni-source{font-size:11px!important;color:var(--ni-muted);line-height:1.45;margin:9px 0 4px!important}
 .ni-directory{margin:8px 0}.ni-dir-top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap;margin-bottom:8px}.ni-dir-top h3{margin-bottom:2px!important}.ni-count{font-size:11px;color:var(--ni-muted)}.ni-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.ni-button,.ni-actions input[type=search]{font:12px/1.2 system-ui,sans-serif;min-height:30px;padding:6px 8px;border-radius:5px;border:1px solid var(--ni-border);background:var(--ni-bg);color:var(--ni-text)}.ni-button{color:var(--ni-blue1);font-weight:650;cursor:pointer}.ni-button:disabled{opacity:.4;cursor:default}.ni-actions input[type=search]{min-width:185px;max-width:100%}.ni-check{font-size:11px;display:inline-flex;align-items:center;gap:3px}.ni-check input{accent-color:var(--ni-blue1)}
 .ni-table-wrap{overflow:auto;max-width:100%;border:1px solid var(--ni-border);border-radius:5px}.ni-section table{width:100%;border-collapse:collapse;table-layout:auto;font:11px/1.25 system-ui,sans-serif;color:var(--ni-text);margin:0!important}.ni-section th,.ni-section td{padding:7px 7px;border-bottom:1px solid var(--ni-border);vertical-align:top;text-align:left;background:transparent;white-space:normal}.ni-section th{font-size:10px;background:var(--ni-track);font-weight:650;white-space:nowrap}.ni-section td{min-width:36px;max-width:220px;overflow-wrap:anywhere}.ni-section td:first-child{min-width:108px}.ni-section td.ni-num{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.ni-section td small{display:block;color:var(--ni-muted);font-size:10px;margin-top:3px}.ni-section tbody tr:last-child td{border-bottom:0}.ni-pager{display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-top:7px;color:var(--ni-muted);font-size:11px}
 .ni-group-list>div{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:5px 0;border-bottom:1px solid var(--ni-border);font-size:11px}.ni-group-list>div:last-child{border-bottom:0}.ni-group-list strong{font-variant-numeric:tabular-nums;white-space:nowrap}.ni-link-person{display:flex;flex-direction:column;gap:5px;font-size:12px}.ni-link-person>strong{color:var(--ni-head);font-size:15px}.ni-link-person>span{color:var(--ni-muted)}.ni-link-person b{color:var(--ni-text)}.ni-card .ni-metrics{margin-top:3px}.ni-card .ni-metric strong{font-size:23px}.ni-card .ni-metric{padding:8px}.ni-card .ni-metric:first-child{padding-left:0}
 @media(max-width:620px){.ni-section{padding-top:10px}.ni-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.ni-metric:nth-child(2n){border-right:0}.ni-grid{gap:6px}.ni-card{padding:10px}.ni-dir-top{flex-direction:column}.ni-actions{width:100%}.ni-actions input[type=search]{flex:1;min-width:120px}.ni-heat{font-size:10px;grid-template-columns:minmax(70px,1fr) repeat(3,minmax(55px,1fr))}.ni-heat>span{padding:4px}.ni-heat>b{font-size:9px}.ni-table-wrap{max-width:100%}.ni-directory table{min-width:620px}}
 `;
 document.head.appendChild(s);
}
let cached,scheduled=false;
function load(){return cached??=(fetch(DATA,{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('Data request '+r.status);return r.json()}).catch(e=>{cached=null;throw e}))}
function mount(){
 scheduled=false;const root=document.getElementById('content');if(!root)return;
 const route=routes[root.dataset.page];if(!route||root.querySelector('#ni-'+route))return;
 // Wait until the route's existing dashboard is mounted. New content is appended after it.
 if(route==='patient-cost'&&!root.querySelector('#igan-formulary-section'))return;
 if(route==='biopsy'&&!root.querySelector('.igan-prescriber-embed'))return;
 if(route==='research'&&!root.querySelector('#clinical-evidence'))return;
 addStyle();
 const el=document.createElement('section');el.className='ni-section';el.id='ni-'+route;el.setAttribute('aria-label',route==='patient-cost'?'Patient Financial Burden':route==='biopsy'?'Diagnostic Center Intelligence':'Clinical Research Network');
 root.appendChild(el);el.innerHTML='<p class="ni-note">Loading public data…</p>';
 load().then(d=>{if(el.isConnected){({ 'patient-cost':renderCost,biopsy:renderBiopsy,research:renderResearch })[route](el,d)}}).catch(e=>{if(el.isConnected)el.innerHTML='<p>Unable to load public intelligence data. <button type="button" class="ni-button">Retry</button></p>';el.querySelector('button')?.addEventListener('click',()=>{el.remove();mount()});console.error(e)})
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(mount)}}
new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-page']});
schedule();
})();
