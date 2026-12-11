/* Medicaid Access is mounted by the IGAN dashboard router. */
(function(){
  'use strict';
  const links = {
    drugLaw:'https://uscode.house.gov/us/usc/119-120/t42/s1396r-8/',
    appeal:'https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol4/xhtml/CFR-2025-title42-vol4-part438.html',
    ny:'https://www.health.ny.gov/health_care/medicaid/program/pharmacy.htm',
    nyList:'https://newyork.fhsc.com/providers/pdl.asp',
    tx:'https://www.txvendordrug.com/formulary/preferred-drugs',
    txCriteria:'https://www.txvendordrug.com/about/news/2026/summary-oct-23-2026-dur-board-clinical-prior-authorization-criteria-updates-available',
    ma:'https://mhdl.pharmacy.services.conduent.com/MHDL/pubtheradetail.do?drugId=8706&id=2925',
    maFab:'https://mhdl.pharmacy.services.conduent.com/MHDL/pubsearch.do?index=F',
    wi:'https://www.forwardhealth.wi.gov/WIPortal/Subsystem/KW/Print.aspx?adv=Y&c=11&ia=1&nt=Immunoglobulin+A+Nephropathy+Drugs&p=1&s=3&sa=48',
    ca:'https://medi-calrx.dhcs.ca.gov/cms/medicalrx/static-assets/documents/Drug_Lookup_Tool_Job_Aid.pdf',
    fl:'https://ahca.myflorida.com/medicaid/prescribed-drugs/medicaid-pharmaceutical-therapeutics-committee/florida-medicaid-preferred-drug-list-pdl.html',
    nc:'https://medicaid.ncdhhs.gov/providers/programs-and-services/prescription-drugs/preferred-drug-list',
    or:'https://www.oregon.gov/OHA/HSD/OHP/Pages/PDL.aspx',
    ri:'https://www.nhpri.org/wp-content/uploads/2026/04/Medicaid_Vanrafia_20260210.pdf',
    va:'https://www.dmas.virginia.gov/for-providers/benefits-services-for-providers/pharmacy-and-drug-formularies/',
    pa:'https://www.pa.gov/agencies/dhs/resources/pharmacy-services/preferred-drug-list',
    oh:'https://medicaid.ohio.gov/stakeholders-and-partners/phm/unified-pdl',
    directory:'https://www.medicaid.gov/state-overviews/state-profiles',
    sdud:'https://data.medicaid.gov/dataset/158a1baa-5506-400a-8ec3-97756f0b0536',
    oig:'https://oig.hhs.gov/reports/all/2023/high-rates-of-prior-authorization-denials-by-some-plans-and-limited-state-oversight-raise-concerns-about-access-to-care-in-medicaid-managed-care/'
  };
  const drugs=['Tarpeyo','Filspari','Fabhalta','Vanrafia','Voyxact'];
  const regions={
    AK:'Alaska',AL:'Alabama',AR:'Arkansas',AZ:'Arizona',CA:'California',CO:'Colorado',CT:'Connecticut',DC:'District of Columbia',DE:'Delaware',FL:'Florida',GA:'Georgia',HI:'Hawaii',IA:'Iowa',ID:'Idaho',IL:'Illinois',IN:'Indiana',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',MA:'Massachusetts',MD:'Maryland',ME:'Maine',MI:'Michigan',MN:'Minnesota',MO:'Missouri',MS:'Mississippi',MT:'Montana',NC:'North Carolina',ND:'North Dakota',NE:'Nebraska',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NV:'Nevada',NY:'New York',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',PR:'Puerto Rico',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VA:'Virginia',VT:'Vermont',WA:'Washington',WI:'Wisconsin',WV:'West Virginia',WY:'Wyoming'
  };
  const scopes={XX:'U.S. totals',...regions};
  const bins=[
    ['missing','No record in extract'],
    ['suppressed','Counts suppressed'],
    ['low','1–49'],
    ['mid','50–149'],
    ['high','150+']
  ];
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
  function geography(rows){
    const result={};
    for(const [brand,code,,fills,,suppressed] of rows){
      if(!Object.hasOwn(scopes,code)||!drugs.includes(brand))continue;
      const state=result[code]??={fills:0,suppressed:false};
      state.fills+=fills;
      state.suppressed ||= suppressed>0;
    }
    return result;
  }
  function shade(value){
    if(!value)return 'missing';
    if(!value.fills)return value.suppressed?'suppressed':'missing';
    if(value.fills<50)return 'low';
    return value.fills<150?'mid':'high';
  }
  const mapLabel=value=>!value?'No record in extract':value.fills?
    number.format(value.fills)+' reimbursed prescriptions'+(value.suppressed?' · some counts suppressed':''):
    value.suppressed?'Counts suppressed':'0 published prescriptions';

  function mountMap(root,readRows,readScope,changeScope){
    const surface=root.querySelector('.md-map');
    const detail=root.querySelector('.md-map-detail');
    const coverage=root.querySelector('.md-map-coverage');
    let nodes=[];
    function render(){
      const rows=readRows();
      if(!rows)return;
      const totals=geography(rows);
      const selected=readScope();
      for(const [selector,code] of [['[data-md-national]','XX'],['[data-md-pr]','PR']]){
        root.querySelector(selector).setAttribute('aria-pressed',String(selected===code));
      }
      const stateRecords=Object.keys(totals).filter(code=>code!=='XX'&&code!=='PR'&&code!=='DC');
      const published=stateRecords.filter(code=>totals[code].fills>0).length;
      const locations=[totals.DC?'D.C.':'',totals.PR?'Puerto Rico':''].filter(Boolean);
      coverage.textContent=stateRecords.length+' states with records'+(locations.length?' + '+locations.join(' and '):'')+
        ' · '+published+' states with published counts';
      detail.textContent=mapLabel(totals[selected]);
      for(const node of nodes){
        const code=node.dataset.place;
        node.dataset.bin=shade(totals[code]);
        node.setAttribute('aria-pressed',String(code===selected));
        const description=regions[code]+' · 2025 · '+mapLabel(totals[code]);
        node.setAttribute('aria-label',description);
        const tip=node.querySelector('title');
        if(tip)tip.textContent=description;
      }
    }
    function choose(code){
      changeScope(code);
      render();
    }
    root.querySelector('[data-md-national]').addEventListener('click',()=>choose('XX'));
    root.querySelector('[data-md-pr]').addEventListener('click',()=>choose('PR'));
    loadBoundaries().then(paths=>{
      if(!root.isConnected)return;
      const ns='http://www.w3.org/2000/svg';
      const svg=document.createElementNS(ns,'svg');
      svg.setAttribute('viewBox','174 100 959 593');
      svg.setAttribute('aria-label','Map of Medicaid reimbursed prescriptions by state');
      nodes=paths.map(([code,d])=>{
        const path=document.createElementNS(ns,'path');
        path.dataset.place=code;
        path.setAttribute('d',d);
        path.setAttribute('role','button');
        path.setAttribute('aria-label',regions[code]);
        path.setAttribute('tabindex','0');
        path.append(document.createElementNS(ns,'title'));
        path.addEventListener('click',()=>choose(code));
        path.addEventListener('keydown',event=>{
          if(event.key==='Enter'||event.key===' '){event.preventDefault();choose(code);}
        });
        svg.append(path);
        return path;
      });
      surface.replaceChildren(svg);
      render();
    }).catch(()=>{if(root.isConnected)surface.textContent='Map could not be loaded.';});
    return render;
  }

  const ref=(key,label)=>'<a href="'+links[key]+'" target="_blank" rel="noopener">'+label+'</a>';
  const details = {
    rx:['Prescription written','Confirm eligibility and the payer responsible for the pharmacy benefit. Capture the drug, indication, and prescriber details.','ny','NYRx benefit routing example'],
    benefit:['Identify the pharmacy benefit','Route through state fee-for-service, a managed care plan, or a state pharmacy carve-out. For example, NYRx handles prescriptions for New York mainstream Medicaid managed care members.','ny','NYRx pharmacy program'],
    list:['Check the drug list','Look up the exact drug and formulation for the member’s state or plan. A preferred listing can still carry clinical prior authorization. Use the table below for sourced examples.','tx','Texas preferred drug and formulary guidance'],
    pa:['Check prior authorization','Verify the current criteria for the drug and indication. The preferred designation, clinical prior authorization, and any quantity or step requirements are separate checks.','tx','Texas preferred drug guidance'],
    request:['Submit the required review','Use the state or plan’s clinical PA or nonpreferred review process. Document the indication, applicable labs and prior therapy as required by that policy.','drugLaw','Federal covered-outpatient-drug requirements'],
    nonpreferred:['Check the nonpreferred route','Confirm whether the drug is covered with nonpreferred PA or requires a separate coverage review. Follow the administering program’s rules for that drug and indication.','tx','Texas preferred drug guidance'],
    decision:['Coverage decision','Record the response and any documentation or coverage issue. Federal covered-outpatient-drug PA programs must provide a response within 24 hours; this is a response requirement rather than an observed time to first fill.','drugLaw','42 U.S.C. § 1396r-8(d)(5)'],
    pharmacy:['Route to a dispensing pharmacy','Check the pharmacy network, stock, and any specialty dispensing requirements. Confirm the covered claim and any patient cost before shipment.','ny','Example pharmacy program'],
    fill:['First fill and follow-up','Track approval, the first paid dispensing, and subsequent refills as separate milestones. CMS State Drug Utilization Data counts reimbursed prescriptions, including refills.','sdud','CMS State Drug Utilization Data'],
    appeal:['Review denial and appeal rights','Follow the denial notice. In managed care, the plan appeal ordinarily precedes a state fair hearing. For fee-for-service, check the state’s appeal and hearing instructions.','appeal','42 CFR §§ 438.402 and 438.408']
  };
  const nodes=[
    ['rx',79,75,['Prescription','written']],['benefit',227,75,['Identify pharmacy','benefit']],
    ['list',383,75,['Listed on','drug list?'],true],['pa',542,75,['PA','required?'],true],
    ['request',695,75,['Submit','coverage review']],['decision',848,75,['Request','approved?'],true],
    ['pharmacy',1007,75,['Specialty pharmacy','and cost check']],['fill',1161,75,['First fill','and follow-up']],
    ['nonpreferred',383,180,['Check nonpreferred','or exception route']],['appeal',848,180,['Review denial','and appeal rights']]
  ];
  const edges=[
    ['M143 75H163'],['M291 75H310'],['M456 75H469','Yes',456,64],['M615 75H631','Yes',614,64],
    ['M759 75H775'],['M921 75H943','Yes',921,64],['M1071 75H1097'],
    ['M383 112V154','No',390,138,true],['M447 180H695V101'],['M542 38V17H1007V49','No',555,13],
    ['M848 112V154','No',855,138,true]
  ];
  const svg=()=>'<svg viewBox="0 0 1237 215" aria-label="Medicaid prescription access flow"><defs>'+
    '<marker id="md-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="var(--md-path)"/></marker>'+
    '<marker id="md-alt-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="var(--md-alt)"/></marker></defs>'+
    edges.map(([path,label,x,y,alt])=>'<path d="'+path+'" class="md-edge'+(alt?' md-alt':'')+'"/>'+
      (label?'<text class="md-edge-label" x="'+x+'" y="'+y+'">'+label+'</text>':'')).join('')+
    nodes.map(([id,x,y,labels,decision])=>'<g class="ma-node" tabindex="0" role="button" aria-pressed="false" aria-label="'+labels.join(' ')+'" data-md-step="'+id+'">'+
      (decision?'<polygon points="'+x+','+(y-37)+' '+(x+73)+','+y+' '+x+','+(y+37)+' '+(x-73)+','+y+'"/>':
        '<rect x="'+(x-64)+'" y="'+(y-26)+'" width="128" height="52" rx="7"/>')+
      '<text x="'+x+'" y="'+(y-4)+'">'+labels[0]+'<tspan x="'+x+'" dy="16">'+labels[1]+'</tspan></text></g>').join('')+'</svg>';
  function policy(drug,state){
    const ma=['Tarpeyo','Filspari','Vanrafia'].includes(drug);
    const wi=['Voyxact'].includes(drug);
    const tx=['Vanrafia','Voyxact'].includes(drug);
    if(state==='MA')return ma||drug==='Fabhalta'?ref(ma?'ma':'maFab','Listed · PA required'):ref('ma','MassHealth drug list');
    if(state==='WI')return wi?ref('wi','ForwardHealth · PA required'):ref('wi','ForwardHealth policy');
    if(state==='TX')return tx?ref('txCriteria','Texas PA criteria'):ref('tx','Texas drug list / PA');
    if(state==='NY')return ref('nyList','Verify listing and PA in NYRx');
    if(state==='RI'&&drug==='Vanrafia')return ref('ri','Neighborhood Health Plan of RI Medicaid · clinical PA policy');
    const lookup={CA:['ca','Medi-Cal Rx lookup'],FL:['fl','Florida drug list'],NC:['nc','North Carolina drug list'],OR:['or','Oregon drug list'],VA:['va','Virginia formularies'],PA:['pa','Pennsylvania drug list'],OH:['oh','Ohio drug list']}[state];
    if(lookup)return ref(...lookup);
    if(state!=='XX')return ref('directory','Find state Medicaid program');
    if(ma||drug==='Fabhalta')return ref(ma?'ma':'maFab','MassHealth · listed, PA required')+
      (tx?'<br>'+ref('txCriteria','Texas · clinical criteria published'):'')+
      (drug==='Vanrafia'?'<br>'+ref('ri','Neighborhood Health Plan of RI Medicaid · clinical PA policy'):'');
    if(wi)return ref('wi','Wisconsin · clinical PA required')+'<br>'+ref('txCriteria','Texas · clinical criteria published');
    return 'Verify with state or plan';
  }
  const number=new Intl.NumberFormat('en-US');
  const dollars=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  let claims;
  function loadClaims(){
    claims ??= fetch('./data/cms-drug-spending.json').then(response=>{
      if(!response.ok)throw Error('CMS extract unavailable');
      return response.json();
    }).then(data=>data.medicaid).catch(error=>{claims=null;throw error;});
    return claims;
  }
  function metrics(rows,drug,scope){
    if(!rows)return ['—','—'];
    const entries=rows.filter(row=>row[0]===drug&&row[1]===scope);
    if(!entries.length)return ['Unavailable','—'];
    const fills=entries.reduce((sum,row)=>sum+row[3],0);
    const paid=entries.reduce((sum,row)=>sum+row[4],0);
    const suppressed=entries.some(row=>row[5]>0);
    if(!fills&&suppressed)return ['Suppressed','Suppressed'];
    const detail=entries.filter(row=>row[3]>0).map(row=>(row[2]==='FFSU'?'FFS':'Managed care')+' '+number.format(row[3])).join(' · ');
    return [number.format(fills)+(detail?'<small>'+detail+'</small>':'')+(suppressed?'<small>Some records suppressed</small>':''),dollars.format(paid)];
  }
  window.mountMedicaidAccess=function(root){
    if(!root)return;
    root.innerHTML='<section class="md-journey" aria-label="Medicaid prescription access">'+
      '<div class="md-diagram">'+svg()+'</div><div class="md-detail" aria-live="polite"></div></section>'+
      '<section class="md-geography" aria-label="Medicaid prescription use by state"><div class="md-geo-grid"><div class="md-map-column">'+
      '<h2>Reimbursed prescriptions by state</h2><p class="md-note md-map-coverage">Checking geographic coverage…</p>'+
      '<div class="md-map">Loading map…</div><div class="md-map-legend" aria-label="Map legend">'+
      bins.map(([key,label])=>'<span><i data-bin="'+key+'"></i>'+label+'</span>').join('')+
      '</div><div class="md-map-bottom"><button type="button" data-md-pr>Puerto Rico</button><button type="button" data-md-national>U.S. totals</button></div></div>'+
      '<div class="md-geo-data"><h2 class="md-state-title" aria-live="polite">U.S. totals</h2>'+
      '<div class="md-state-meta"><p class="md-map-detail" aria-live="polite">Loading utilization…</p>'+
      '<p class="md-period"><time datetime="2025-01-01">Jan 1</time>–<time datetime="2025-12-31">Dec 31, 2025</time></p></div>'+
      '<div class="ma-scroll md-table" role="region" aria-label="IgAN medications for the selected location"></div></div></div>'+
      '<p class="md-note" id="md-data-note" aria-live="polite"></p></section>'+
      '<h2>Medicaid benchmarks</h2><div class="md-stats">'+
      '<div class="md-stat"><strong>24 hours</strong>Drug PA response requirement<span>Federal covered outpatient drug rule · '+ref('drugLaw','Statute')+'</span></div>'+
      '<div class="md-stat"><strong>72 hours</strong>Minimum emergency drug supply<span>When the statutory provision applies · '+ref('drugLaw','Statute')+'</span></div>'+
      '<div class="md-stat"><strong>12.5%</strong>Prior authorization requests denied in full or in part<span>2019 OIG sample of 115 Medicaid managed care plans in 37 states. All reviewed services, broader than IgAN. · '+ref('oig','OIG report')+'</span></div></div>';
    const heading=root.querySelector('.md-state-title');
    const panel=root.querySelector('.md-detail');
    const table=root.querySelector('.md-table');
    const note=root.querySelector('#md-data-note');
    let scope='XX';
    let rows;
    let dataStatus='Loading 2025 utilization…';
    function render(){
      heading.textContent=scopes[scope];
      table.innerHTML='<table><thead><tr><th>Medication &amp; coverage</th><th>Prescriptions</th><th>Reimbursed</th></tr></thead><tbody>'+
        drugs.map(drug=>{
          const [fills,paid]=metrics(rows,drug,scope);
          return '<tr><th scope="row">'+drug+'<span class="md-policy">'+policy(drug,scope)+'</span></th><td>'+fills+'</td><td>'+paid+'</td></tr>';
        }).join('')+'</tbody></table>';
      note.innerHTML=(dataStatus?dataStatus+' ':'')+'2025 '+ref('sdud','CMS State Drug Utilization Data')+
        ' · Selected product codes, all indications, including refills. Reimbursement is before rebates. U.S. totals use CMS national rows. Shading shows published counts, which may be partial. A missing or suppressed count cannot be interpreted as zero.';
    }
    function activate(id){
      const [title,body,key,label]=details[id];
      panel.innerHTML='<p><strong>'+title+'</strong> '+body+' '+ref(key,label)+'</p>';
      table.classList.toggle('md-policy-active',['list','pa','request','nonpreferred'].includes(id));
      for(const node of root.querySelectorAll('[data-md-step]')){
        const selected=node.dataset.mdStep===id;
        node.classList.toggle('active',selected);
        node.setAttribute('aria-pressed',String(selected));
      }
    }
    const renderMap=mountMap(root,()=>rows,()=>scope,code=>{scope=code;render();});
    for(const node of root.querySelectorAll('[data-md-step]')){
      const choose=()=>activate(node.dataset.mdStep);
      node.addEventListener('click',choose);
      node.addEventListener('keydown',event=>{
        if(event.key==='Enter'||event.key===' '){event.preventDefault();choose();}
      });
    }
    activate('rx');
    render();
    loadClaims().then(data=>{if(!root.isConnected)return;rows=data;dataStatus='';render();renderMap();}).catch(()=>{
      if(!root.isConnected)return;
      dataStatus='Utilization figures could not be loaded.';render();
    });
  };
})();
