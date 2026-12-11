/* Medicare Access: standalone data module, mounted by the existing IGAN router. */
(function(){
'use strict';
const sources={
oig:'https://www.oversight.gov/sites/default/files/documents/reports/2019-09/oei-09-16-00411.pdf#page=31',
cms:'https://www.cms.gov/medicare/appeals-grievances/prescription-drug/coverage-determinations',
ha:'https://www.healthaffairs.org/doi/10.1377/hlthaff.2021.01742',
taf:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11251142/',
clin:'https://clindose.com/specialty/part-d?drug=tafamidis',
iganPlan:'https://fm.formularynavigator.com/FBO/43/2026MedicareCSNP.pdf',
iganCMS:'https://data.cms.gov/summary-statistics-on-use-and-payments/medicare-medicaid-spending-by-drug/medicare-quarterly-part-d-spending-by-drug',
trutaknaFDA:'https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2026/761486Orig1s000ltr.pdf',
jamaFill:'https://jamanetwork.com/journals/jama/fullarticle/2843259'
};
const M=(v,l,s,d)=>({v,l,s,d});
const all={
0:[M('17,076','New specialty prescriptions','ha','Medicare FFS · 2012–18 · 11 health systems')],
1:[M('43.0M','Nonformulary pharmacy rejections','oig','2017 · 499 Part D contracts · transactions')],
2:[M('23.8M','PA not obtained: pharmacy rejections','oig','2017 · transactions, not patients'),M('0.98%','PA-related rejection / all pharmacy transactions','oig','23,793,071 / 2,426,377,880 · 2017; not PA prevalence')],
3:[M('72 h','Standard coverage decision deadline','cms','CMS rule · not observed turnaround'),M('24 h','Expedited decision deadline','cms','CMS rule')],
4:[M('65.18%','Fully favorable coverage determinations','oig','5,292,131 / 8,119,779 · 2017 · all Part D determinations, not PA alone'),M('34.82%','Fully or partially adverse','oig','2,827,648 / 8,119,779 · 2017')],
5:[],
6:[M('3.45%','Maximum rejection rate: all pharmacies','oig','83,771,736 / 2,426,377,880 transactions · 2017; not specialty-only')],
7:[M('60.6%','First fill within 90 days','ha','Complement of non-initiation · 17,076 new prescriptions · 2012–18'),M('39.4%','No fill within 90 days','ha','Same cohort')],
8:[],
9:[M('26.35%','Adverse decisions appealed','oig','744,987 appeals · 2017'),M('72.97%','Appeals fully or partly successful','oig','543,590 / 744,987 first-level appeals · 2017')]
};
const data=[];
function add(g,name,detail,metrics){data.push({g,name,detail,metrics})}
function init(rate,desc){return [M((100-rate).toFixed(1)+'%','First fill ≤90 days','ha',desc),M(rate.toFixed(1)+'%','Non-initiation ≤90 days','ha',desc)]}
add('Rare diseases','Tafamidis (Vyndaqel / Vyndamax)','ATTR-CM · formulary 2026 Q3; treatment 2019–21',{
1:[M('56%','Plans listing drug','clin','2026 Q3 · 5,496 plans; unweighted by enrollment')],
2:[M('97%','PA required','clin','Among listing plans · 2026 Q3'),M('3%','No PA (rounded complement)','clin','Among listing plans · 2026 Q3')],
5:[M('49%','Received manufacturer PAP supply','taf','3,677 / 7,554 Medicare patients with ≥2 fills from either source; rounded'),M('35%','PAP only','taf','2,657 / 7,554'),M('14%','PAP + Medicare','taf','1,020 / 7,554')],
8:[M('66%','Adherent · Medicare claims alone','taf','PDC ≥80%; dual-source subgroup with ≥2 Medicare fills'),M('88%','Adherent · Medicare + PAP','taf','Same subgroup; linked records'),M('13%','Discontinued · Medicare alone','taf','Gap >60 days; variable follow-up'),M('11%','Discontinued · linked data','taf','Same subgroup'),M('186 days','Mean time to discontinuation · Medicare only','taf','Dual-source subgroup'),M('252 days','Mean time to discontinuation · linked','taf','Same subgroup')]
});
for(const [g,name,count,rate] of [
['Cancer','All studied oral anticancer drugs',8794,28.3],
['Immunology / inflammation','Immune system specialty drugs',5286,54.2],
['Hepatitis C','Direct-acting antivirals',1368,20.9],
['Hypercholesterolemia','PCSK9 inhibitors',1628,66.8]
])add(g,name,'Medicare FFS · 2012–18',{0:[M(count.toLocaleString('en-US'),'New prescriptions written','ha','2012–18 · linked EHR / Medicare FFS')],7:init(rate,count.toLocaleString('en-US')+' new prescriptions · Medicare FFS')});
for(const [name,initial,fill,cost] of [
['Solid tumors · no LIS','34.5%','40.9%','$2,196'],
['Solid tumors · full LIS','73.6%','79.6%','$1.99']
])add('Cancer',name,'2024 · insurer-approved index prescriptions',{
5:[M(cost,'Mean index out-of-pocket cost','jamaFill','2024 · Medicare cohort')],
7:[M(initial,'Initial fill','jamaFill','2024 · adjusted; insurer-approved Rx'),M(fill,'Fill within 60 days','jamaFill','2024 · adjusted; insurer-approved Rx')]
});

const examplePlan='Independent Health Assure Advantage HMO C-SNP · May 2026';
for(const [name,beneficiaries,fills,average,listed,limit] of [
  ['Filspari','956','3,817','4.0',true,'30 tablets per 30 days'],
  ['Tarpeyo','551','1,896','3.4',false],
  ['Fabhalta','293','1,323','4.5',true],
  ['Voyxact','194','619','3.2',true],
  ['Vanrafia','144','535','3.7',true,'30 tablets per 30 days'],
  ['Trutakna',null,null,null,null]
]){
  const metrics={};
  if(listed!==null){
    metrics[1]=[M(listed?'Listed':'Not listed',listed?'Tier 5 · limited access':'Absent from this plan’s formulary','iganPlan',examplePlan+(limit?' · '+limit:''))];
    if(listed)metrics[2]=[M('Yes','Prior authorization required','iganPlan',examplePlan)];
  }else{
    metrics[1]=[M('Pre-launch','Before FDA approval','trutaknaFDA',examplePlan)];
  }
  metrics[10]=beneficiaries
    ?[M(beneficiaries,'Beneficiaries with a dispensing','iganCMS','National Medicare Part D · Jan–Jun 2026 · all indications'),
      M(fills,'Observed dispensings','iganCMS','Includes initial fills and refills'),
      M(average,'Dispensings per beneficiary','iganCMS','Period average; does not measure persistence')]
    :[M('Pre-launch','Before FDA approval','trutaknaFDA','National Medicare Part D · Jan–Jun 2026')];
  add('IgA nephropathy',name,'Plan example and national Part D utilization',metrics);
}
const columns=[[0,'Prescription written'],[1,'Coverage / formulary'],[2,'PA required?'],[3,'PA submission / review'],[4,'PA / coverage decision'],[9,'Appeal / review'],[5,'Patient support / affordability'],[6,'Specialty pharmacy & cost check'],[7,'First fill / non-initiation'],[8,'Refill / persistence'],[10,'Observed dispensings']];

const regions={
    AK:'Alaska',AL:'Alabama',AR:'Arkansas',AZ:'Arizona',CA:'California',CO:'Colorado',CT:'Connecticut',DC:'District of Columbia',DE:'Delaware',FL:'Florida',GA:'Georgia',HI:'Hawaii',IA:'Iowa',ID:'Idaho',IL:'Illinois',IN:'Indiana',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',MA:'Massachusetts',MD:'Maryland',ME:'Maine',MI:'Michigan',MN:'Minnesota',MO:'Missouri',MS:'Mississippi',MT:'Montana',NC:'North Carolina',ND:'North Dakota',NE:'Nebraska',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NV:'Nevada',NY:'New York',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',PR:'Puerto Rico',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VA:'Virginia',VT:'Vermont',WA:'Washington',WI:'Wisconsin',WV:'West Virginia',WY:'Wyoming'
  };
  
const geo2024={"Alabama":{"Filspari":[17,null,201015.73],"Tarpeyo":[30,null,500458.19]},"Arizona":{"Filspari":[66,null,753844.78],"Tarpeyo":[75,13,1191522.29]},"California":{"Filspari":[396,61,4827096.22],"Tarpeyo":[275,56,4487223.27],"Fabhalta":[110,21,4883525.87]},"Colorado":{"Filspari":[25,null,419147.14],"Tarpeyo":[32,null,521763.77]},"Connecticut":{"Filspari":[17,null,189967.54],"Tarpeyo":[46,null,747578.42]},"Florida":{"Filspari":[185,23,2144444.87],"Tarpeyo":[244,52,3921228.45],"Fabhalta":[84,13,3795026.88]},"Georgia":{"Filspari":[39,null,443701.37],"Tarpeyo":[164,24,2719372.73],"Fabhalta":[28,null,1268146.01]},"Hawaii":{"Filspari":[21,null,231355.13],"Tarpeyo":[13,null,219655.68]},"Idaho":{"Filspari":[14,null,156354.49]},"Illinois":{"Filspari":[155,20,1782049.11],"Tarpeyo":[28,11,459296.02]},"Indiana":{"Filspari":[28,null,337504.29],"Tarpeyo":[29,null,476586.62]},"Kentucky":{"Filspari":[19,null,222043.64],"Tarpeyo":[52,null,857713.68]},"Louisiana":{"Filspari":[34,null,373411.73],"Tarpeyo":[92,15,1528891.21]},"Maryland":{"Filspari":[28,null,342600.39],"Tarpeyo":[12,null,196815.46]},"Massachusetts":{"Filspari":[19,null,222544.14],"Tarpeyo":[33,null,550045.04],"Fabhalta":[27,null,1237001.75]},"Michigan":{"Filspari":[95,17,1057859.74],"Tarpeyo":[97,17,1581210.81],"Fabhalta":[17,null,761836.62]},"Minnesota":{"Filspari":[16,null,185960.51],"Tarpeyo":[17,null,282034.05],"Fabhalta":[32,null,1442769.64]},"Missouri":{"Filspari":[62,null,724169.97],"Tarpeyo":[42,null,691461.67],"Fabhalta":[26,null,1177706.56]},"Nebraska":{"Filspari":[20,null,233375.05],"Tarpeyo":[20,null,316298.49]},"New Jersey":{"Filspari":[25,null,331676.4],"Tarpeyo":[48,11,806852.47]},"New York":{"Filspari":[152,22,1758623.45],"Tarpeyo":[189,34,2869914.36],"Fabhalta":[26,null,1166363.94]},"North Carolina":{"Filspari":[45,null,517893.13],"Tarpeyo":[58,13,964065.54],"Fabhalta":[27,null,1219636.67]},"North Dakota":{"Filspari":[12,null,131859.19]},"Ohio":{"Filspari":[67,12,756260.08],"Tarpeyo":[108,24,1733335.8],"Fabhalta":[100,17,4512457.93]},"Oklahoma":{"Filspari":[26,null,288790.16]},"Oregon":{"Filspari":[13,null,144961.41],"Tarpeyo":[11,null,177053.13],"Fabhalta":[23,null,1026920.72]},"Pennsylvania":{"Filspari":[68,13,751098.39],"Tarpeyo":[62,11,986543.31],"Fabhalta":[41,null,1840074.48]},"South Carolina":{"Filspari":[11,null,123521.26],"Tarpeyo":[31,null,504801.56]},"Tennessee":{"Filspari":[12,null,129767.04],"Tarpeyo":[69,15,1131229.74],"Fabhalta":[11,null,495428.85]},"Texas":{"Filspari":[196,37,2276893.49],"Tarpeyo":[219,44,3392575.15],"Fabhalta":[15,null,674967.7]},"Utah":{"Filspari":[17,null,209170.01]},"Virginia":{"Filspari":[40,null,507587.24],"Tarpeyo":[22,null,355403.69]},"Washington":{"Filspari":[27,null,313869.86]},"West Virginia":{"Filspari":[19,null,213124.69],"Tarpeyo":[11,null,172830.8]},"Wisconsin":{"Filspari":[21,null,242542.73],"Tarpeyo":[32,null,517798.51]},"Wyoming":{"Filspari":[14,null,152336.8]},"Puerto Rico":{"Filspari":[11,null,122894.88],"Tarpeyo":[53,12,871174.08],"Fabhalta":[16,null,723795.39]},"Iowa":{"Tarpeyo":[15,null,221766.1]},"Kansas":{"Tarpeyo":[29,null,333747.18],"Fabhalta":[19,null,839072.94]},"Nevada":{"Tarpeyo":[35,null,581434.77],"Fabhalta":[16,null,703442.53]},"New Mexico":{"Tarpeyo":[12,null,87265.66]},"South Dakota":{"Tarpeyo":[11,null,183308.71]},"Arkansas":{"Fabhalta":[13,null,587239.17]}};
const geoSource='https://data.cms.gov/provider-summary-by-type-of-service/medicare-part-d-prescribers/medicare-part-d-prescribers-by-geography-and-drug';
  let mapRequest;
  function loadBoundaries(){
    mapRequest ??= fetch('./data/us-map.svg').then(response=>{
      if(!response.ok)throw Error('Map unavailable');
      return response.text();
    }).then(raw=>{
      const doc=new DOMParser().parseFromString(raw,'image/svg+xml');
      const paths=[...doc.querySelectorAll('path[id]')].filter(path=>Object.hasOwn(regions,path.id))
        .map(path=>[path.id,path.getAttribute('d')]);
      const circle=doc.querySelector('#DC circle');
      if(paths.length!==50||!circle)throw Error('Missing boundaries');
      const [x,y,r]=['cx','cy','r'].map(key=>Number(circle.getAttribute(key)));
      paths.push(['DC',`M ${x-r} ${y} a ${r} ${r} 0 1 0 ${2*r} 0 a ${r} ${r} 0 1 0 ${-2*r} 0 Z`]);
      return paths;
    }).catch(error=>{mapRequest=null;throw error;});
    return mapRequest;
  }

const mainNodes=[
  ['rx',0,79,['Prescription','written']],
  ['benefit',1,227,['Identify Part D','plan']],
  ['listed',1,383,['Listed on','formulary?'],true],
  ['pa',2,542,['PA','required?'],true],
  ['submit',3,695,['Submit PA','for review']],
  ['decision',4,848,['Request','approved?'],true],
  ['pharmacy',6,1007,['Specialty pharmacy','and cost check']],
  ['fill',7,1161,['First fill','and follow-up']]
];
const svgDefs='<defs><marker id="mc-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="var(--md-path)"/></marker><marker id="mc-alt-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="var(--md-alt)"/></marker></defs>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
window.mountMedicareAccess=function(root){
if(!root)return;
root.innerHTML='<h1>Medicare Access</h1>'+
'<div class="medicaid-access mc-surface"><div class="md-diagram mc-diagram"></div></div>'+
'<style>.medicare-access .mc-surface{width:100%;margin:0;color:var(--ink)}.medicare-access .mc-diagram{margin-bottom:0}.medicare-access .mc-diagram svg{min-width:900px}.medicare-access .mc-diagram .md-edge{marker-end:url(#mc-arrow)}.medicare-access .mc-diagram .md-edge.md-alt{marker-end:url(#mc-alt-arrow)}.medicare-access .mc-branch-control{cursor:pointer;outline:none}.medicare-access .mc-branch-control rect{fill:var(--paper);stroke:var(--md-alt);stroke-width:1}.medicare-access .mc-branch-control:hover rect,.medicare-access .mc-branch-control:focus-visible rect,.medicare-access .mc-branch-control[aria-expanded="true"] rect{fill:var(--md-active);stroke:var(--md-blue);stroke-width:1.7}.medicare-access .mc-branch-control text{fill:var(--ink);text-anchor:middle;font:600 12px var(--sans);pointer-events:none}.medicare-access th.ma-focus{background:var(--paper)!important;box-shadow:inset 0 -3px var(--ink);color:var(--ink)} .medicare-access .ma-igan{margin-top:9px}.medicare-access .ma-igan table{min-width:0;table-layout:fixed}.medicare-access .ma-igan :is(th,td){width:auto;padding:10px 12px;overflow-wrap:anywhere}.medicare-access .ma-igan :is(th,td):first-child{width:16%;position:static;box-shadow:none}.medicare-access .ma-igan :is(th,td):nth-child(2){width:40%}.medicare-access .ma-igan :is(th,td):nth-child(3){width:24%}.medicare-access .ma-igan :is(th,td):nth-child(4){width:20%}.medicare-access .ma-igan td a{font-size:inherit}.medicare-access .ma-igan .ma-plan-line+.ma-plan-line{margin-top:3px}.medicare-access .ma-igan .ma-plan-line b{font-weight:650}.medicare-access .ma-igan-sources a{white-space:normal}@media(max-width:650px){.medicare-access .ma-igan :is(th,td){padding:7px 5px;font-size:11px}.medicare-access .ma-igan td small{font-size:10px}} .medicare-access .ma-igan th,.medicare-access .ma-igan td,.medicare-access .ma-bench th,.medicare-access .ma-bench td{white-space:normal;overflow-wrap:anywhere;word-break:normal;vertical-align:top}.medicare-access .ma-igan a,.medicare-access .ma-bench a,.medicare-access .ma-igan small,.medicare-access .ma-bench small,.medicare-access .ma-igan strong{max-width:100%;white-space:normal;overflow-wrap:anywhere}.medicare-access .ma-igan td:first-child strong{display:block}.medicare-access .ma-igan .ma-plan-line{min-width:0} .medicare-access .mc-coverage{margin:14px 0}.medicare-access .mc-coverage summary{cursor:pointer;font-weight:650;color:var(--ink)}.medicare-access .ma-policy table{min-width:0}.medicare-access .ma-policy :is(th,td){width:auto;position:static;white-space:normal;overflow-wrap:anywhere}.medicare-access .md-table.ma-igan :is(th,td):first-child{width:32%}.medicare-access .md-table.ma-igan :is(th,td):nth-child(2){width:35%}.medicare-access .md-table.ma-igan :is(th,td):nth-child(3){width:33%} :root:not([data-theme=dark]):has(#medicare-access){--bg:#fff;--paper:#fff}:root:not([data-theme=dark]):has(#medicare-access) .top,:root:not([data-theme=dark]) #medicare-access,:root:not([data-theme=dark]) #medicare-access .mc-diagram,:root:not([data-theme=dark]) #medicare-access .md-table thead th{background:#fff}#medicare-access .mc-diagram{border:1px solid var(--line);border-radius:12px;background:var(--paper)}#medicare-access .mc-diagram .ma-node :is(rect,polygon){fill:var(--paper);stroke:var(--md-path);stroke-width:1.3}#medicare-access .mc-diagram .ma-node.active :is(rect,polygon){fill:var(--paper);stroke:var(--ink);stroke-width:1.8}#medicare-access .mc-diagram .ma-node:focus-visible :is(rect,polygon){stroke:var(--md-blue);stroke-width:2.2}#medicare-access .mc-diagram .mc-branch-control :is(rect,polygon){fill:var(--paper)}</style>'+
'<div class="medicaid-access mc-surface"><section class="md-geography" aria-label="Medicare Part D dispensing by prescriber state"><div class="md-geo-grid"><div class="md-map-column">'+
'<h2>Medicare Part D dispensing</h2>'+
'<div class="md-map" data-mc-map>Loading map…</div><div class="md-map-legend" aria-label="Published dispensings">'+
[['missing','No published count'],['low','1–49'],['mid','50–149'],['high','150+']].map(([key,label])=>'<span><i data-bin="'+key+'"></i>'+label+'</span>').join('')+
'</div><div class="md-map-bottom"><button type="button" data-mc-national>U.S. totals</button></div></div>'+
'<div class="md-geo-data"><h2 class="mc-state" aria-live="polite">U.S. totals</h2><p class="md-period mc-period"></p><div class="ma-scroll md-table ma-igan"></div>'+
'<p class="md-note">All indications. Dispensings include refills.<span class="mc-geo-note"></span></p></div></div></section></div>'+
'<details class="mc-coverage"><summary>Formulary &amp; prior authorization</summary><p class="ma-foot ma-igan-sources"></p><div class="ma-scroll ma-policy"></div></details>'+
'<h2>Medicare benchmarks</h2><div class="ma-foot">General Medicare evidence from different cohorts and years.</div><div class="ma-scroll ma-bench"><table><thead></thead><tbody></tbody></table></div>';
const $=s=>root.querySelector(s);
let stage=-1, activeNode=null, exception=false, appeal=false, denied=false;
let selectedState=null, mapNodes=[];
function cell(m){return '<a href="'+esc(sources[m.s])+'" target="_blank" rel="noopener" title="'+esc(m.d)+'"><b>'+esc(m.v)+'</b></a><small>'+esc(m.l)+'</small><small>'+esc(m.d)+'</small>'}
const spending={
  Filspari:[54484233.91,3817],Tarpeyo:[34597622.84,1896],Fabhalta:[62975757.79,1323],
  Voyxact:[19031918.62,619],Vanrafia:[7622654.54,535]
};
const dollars=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const kaiserFormulary='https://healthy.kaiserpermanente.org/content/dam/kporg/final/documents/formularies/medicare/2026/comprehensive-formulary-pdp.pdf';
function render(){
const benchColumns=columns.filter(([k])=>k!==10);
$('.ma-bench thead').innerHTML='<tr><th>Benchmark</th>'+benchColumns.map(([k,l])=>'<th data-stage="'+k+'">'+esc(l)+'</th>').join('')+'</tr>';
$('.ma-bench tbody').innerHTML='<tr><td><strong>Medicare benchmarks</strong></td>'+benchColumns.map(([k])=>'<td>'+(all[k]?.map(cell).join('<div class="ma-sep"></div>')||'<span class="ma-missing">—</span>')+'</td>').join('')+'</tr>';
const coverageSelected=[1,2,11,12].includes(stage);
if(coverageSelected)$('.mc-coverage').open=true;
const source=(value,url)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(value)+'</a>';
$('.ma-igan-sources').innerHTML='Plan examples: '+source('Independent Health Assure Advantage · May 2026',sources.iganPlan)+' and '+source('Kaiser Permanente Group PDP · Dec 2026',kaiserFormulary)+'. Coverage depends on the member’s plan.';
const medications=data.filter(d=>d.g==='IgA nephropathy');
const coverage=medications.map(d=>{
  const listing=d.metrics[1][0];
  const restrictions={Filspari:'Tier 5 · PA · 30 tablets/30 days',Fabhalta:'Tier 5 · PA',Voyxact:'Tier 5 · PA',Vanrafia:'Tier 5 · PA · 30 tablets/30 days'}[d.name];
  const first=listing.v==='Listed'?'Listed · '+restrictions+' · limited access':listing.v;
  const other=d.name==='Fabhalta'?'Listed · Tier 5 · NDS':'Not listed';
  return '<tr><th scope="row">'+esc(d.name)+'</th><td>'+esc(first)+'</td><td>'+esc(other)+'</td></tr>';
}).join('');
$('.ma-policy').innerHTML='<table><thead><tr><th>Medication</th><th>Independent Health</th><th>Kaiser</th></tr></thead><tbody>'+coverage+'</tbody></table>';
renderGeography();
}
const formatCount=new Intl.NumberFormat('en-US');
function renderGeography(){
  $('.mc-state').textContent=selectedState?regions[selectedState]:'U.S. totals';
  $('.mc-period').innerHTML=selectedState
    ?'<a href="'+geoSource+'" target="_blank" rel="noopener">CMS · Jan–Dec 2024</a> · Prescriber location'
    :'<a href="'+sources.iganCMS+'" target="_blank" rel="noopener">CMS · Jan–Jun 2026</a> · National Medicare Part D';
  $('.mc-geo-note').textContent=selectedState?' State figures use the prescriber’s location. Suppressed beneficiary counts are labeled. A missing record does not indicate zero.':'';
  $('.mc-geo-note').textContent+=selectedState?' State rows are available in this release for Filspari, Tarpeyo and Fabhalta.':'';
  $('[data-mc-national]').setAttribute('aria-pressed',String(selectedState===null));
  const national=data.filter(d=>d.g==='IgA nephropathy');
  const names=selectedState?['Filspari','Tarpeyo','Fabhalta']:national.map(d=>d.name);
  const rows=names.map(name=>{
    const observed=selectedState?geo2024[regions[selectedState]]?.[name]:null;
    const nationalDrug=national.find(d=>d.name===name);
    const nationalCost=spending[name];
    const count=selectedState?(observed?.[0]!=null?formatCount.format(observed[0]):'—'):(nationalDrug.metrics[10][1]?.v||'—');
    const beneficiaries=selectedState?(observed?.[1]!=null?formatCount.format(observed[1]):observed?'Suppressed':'—'):(nationalCost?nationalDrug.metrics[10][0].v:'Pre-launch');
    const cost=selectedState?observed?.[2]:nationalCost?.[0];
    const average=!selectedState&&nationalCost?'<small>'+esc(nationalDrug.metrics[10][2].v)+' per beneficiary</small>':'';
    const spendingPerFill=!selectedState&&nationalCost?'<small>'+dollars.format(nationalCost[0]/nationalCost[1])+' per dispensing</small>':'';
    return '<tr><th scope="row">'+esc(name)+'</th><td><strong>'+count+'</strong><small>'+beneficiaries+(beneficiaries==='—'||beneficiaries==='Pre-launch'||beneficiaries==='Suppressed'?'':' beneficiaries')+'</small>'+average+'</td><td>'+(cost==null?'—':dollars.format(cost))+spendingPerFill+'</td></tr>';
  }).join('');
  $('.ma-igan').innerHTML='<table><thead><tr><th scope="col">Medication</th><th scope="col"'+([7,8,10].includes(stage)?' class="ma-focus"':'')+'>Dispensings</th><th scope="col">Drug spending</th></tr></thead><tbody>'+rows+'</tbody></table>';
  for(const path of mapNodes)path.setAttribute('aria-pressed',String(path.dataset.place===selectedState));
}
function mountGeography(){
  const surface=$('[data-mc-map]');
  const choose=code=>{selectedState=code;renderGeography();};
  $('[data-mc-national]').addEventListener('click',()=>choose(null));
  loadBoundaries().then(paths=>{
    if(!root.isConnected)return;
    const ns='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','174 100 959 593');
    svg.setAttribute('aria-label','Map of Medicare Part D dispensings by prescriber state in 2024');
    mapNodes=paths.map(([code,d])=>{
      const state=regions[code];
      const values=Object.values(geo2024[state]||{}).filter(row=>row[0]!==null);
      const total=values.reduce((sum,row)=>sum+row[0],0);
      const label=state+' · 2024 · '+(values.length?formatCount.format(total)+' published dispensings':'No published count');
      const path=document.createElementNS(ns,'path');
      path.dataset.place=code;
      path.dataset.bin=!values.length?'missing':total<50?'low':total<150?'mid':'high';
      path.setAttribute('d',d);
      path.setAttribute('role','button');
      path.setAttribute('tabindex','0');
      path.setAttribute('aria-label',label);
      const tip=document.createElementNS(ns,'title');
      tip.textContent=label;
      path.append(tip);
      path.addEventListener('click',()=>choose(code));
      path.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(code);}
      });
      svg.append(path);
      return path;
    });
    surface.replaceChildren(svg);
    renderGeography();
  }).catch(()=>{if(root.isConnected)surface.textContent='Map could not be loaded.';});
}
function renderJourney(focusAction){
  const edges=[
    ['M143 75H163'],['M291 75H310'],['M456 75H469','Yes',456,64],
    ['M615 75H631','Yes',614,64],['M759 75H775'],['M921 75H943','Yes',921,64],['M1071 75H1097'],
    ['M542 38V17H1007V49','No',556,13],['M383 112V121',null,0,0,true],['M848 112V121',null,0,0,true]
  ];
  const nodes=mainNodes.map(([id,key,x,labels,decision=false])=>[id,key,x,labels,decision,75]);
  if(exception){
    nodes.push(['exception',12,383,['Submit formulary','exception'],false,183],
      ['exception-review',4,603,['Plan reviews','exception'],false,183]);
    edges.push(['M383 145V157',null,0,0,true],['M447 183H539',null,0,0,true],
      ['M667 183H765V118L815 92',null,0,0,true]);
  }
  if(appeal){
    nodes.push(['appeal',9,848,['Submit an','appeal'],false,183],
      ['appeal-decision',9,1007,['Appeal','approved?'],true,183]);
    edges.push(['M848 145V157',null,0,0,true],['M912 183H934',null,0,0,true],
      ['M1080 183H1110V123H1007V101','Yes',1087,172,true]);
  }
  if(denied){
    nodes.push(['denied',null,1007,['No access through','this request'],false,275]);
    edges.push(['M1007 249V254',null,0,0,true]);
  }
  const control=(id,x,y,label,open)=>'<g class="mc-branch-control" data-mc-action="'+id+'" tabindex="0" role="button" aria-label="'+esc(label)+'" aria-expanded="'+open+'"><rect x="'+(x-22)+'" y="'+(y-12)+'" width="44" height="24" rx="6"/><text x="'+x+'" y="'+(y+4)+'">No '+(open?'−':'+')+'</text></g>';
  const nodeMarkup=nodes.map(([id,key,x,labels,decision,y])=>{
    const active=activeNode===id;
    return '<g class="ma-node'+(active?' active':'')+'" '+(key!==null?'tabindex="0" role="button" aria-pressed="'+active+'" data-mc-node="'+id+'" data-mc-stage="'+key+'" ':'')+'aria-label="'+esc(labels.join(' '))+'">'+
      (decision?'<polygon points="'+x+','+(y-37)+' '+(x+73)+','+y+' '+x+','+(y+37)+' '+(x-73)+','+y+'"/>':'<rect x="'+(x-64)+'" y="'+(y-26)+'" width="128" height="52" rx="7"/>')+
      '<text x="'+x+'" y="'+(y-4)+'">'+esc(labels[0])+'<tspan x="'+x+'" dy="16">'+esc(labels[1])+'</tspan></text></g>';
  }).join('');
  const height=denied?313:(exception||appeal?256:158);
  const edgeMarkup=edges.map(([path,label,x,y,alt])=>'<path d="'+path+'" class="md-edge'+(alt?' md-alt':'')+'"/>'+
    (label?'<text class="md-edge-label" x="'+x+'" y="'+y+'">'+label+'</text>':'')).join('');
  $('.mc-diagram').innerHTML='<svg viewBox="0 0 1237 '+height+'" aria-label="Medicare Part D prescription access flow">'+svgDefs+edgeMarkup+nodeMarkup+
    control('exception',383,133,'Not listed: show or hide formulary exception steps',exception)+
    control('appeal',848,133,'Coverage denied: show or hide appeal steps',appeal)+
    (appeal?control('denied',1007,237,'Appeal denied: show or hide final outcome',denied):'')+'</svg>';
  if(focusAction)$('.mc-diagram [data-mc-action="'+focusAction+'"]')?.focus();
}
function activateJourney(e){
  const item=e.target.closest('[data-mc-action],[data-mc-node]');
  if(!item)return;
  const d=item.dataset;
  if(d.mcAction){
    if(d.mcAction==='exception'){exception=!exception;stage=1;activeNode='listed';}
    if(d.mcAction==='appeal'){appeal=!appeal;denied=false;stage=4;activeNode='decision';}
    if(d.mcAction==='denied'){denied=!denied;stage=9;activeNode='appeal-decision';}
    renderJourney(d.mcAction);
  }else{
    stage=Number(d.mcStage);
    activeNode=d.mcNode;
    $('.mc-diagram').querySelectorAll('[data-mc-node]').forEach(node=>{
      const active=node===item;
      node.classList.toggle('active',active);node.setAttribute('aria-pressed',String(active));
    });
  }
  render();
}
$('.mc-diagram').addEventListener('click',activateJourney);
$('.mc-diagram').addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-mc-action],[data-mc-node]')){
    e.preventDefault();
    activateJourney(e);
  }
});
renderJourney();
render();
mountGeography();
};
})();
