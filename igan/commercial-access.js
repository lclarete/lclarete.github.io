(() => {
  const sources = {
    ny2022: 'https://health.data.ny.gov/resource/dqfk-auc2.json?proprietary_drug_name=TARPEYO&payer_type=COMMERCIAL',
    ny2023Tarpeyo: 'https://health.data.ny.gov/resource/ch8f-5ikm.json?proprietary_drug_name=TARPEYO&payer_type=COMMERCIAL',
    ny2023Filspari: 'https://health.data.ny.gov/resource/hz49-8qnd.json?nonproprietary_drug_name=SPARSENTAN&payer_type=COMMERCIAL',
    louisiana: 'https://www.lablue.com/-/media/Files/Find%20a%20Doctor/0_2026%20Formularies/2026_Open_3_Tier_Formulary%20pdf.pdf',
    michigan: 'https://www.bcbsm.com/content/dam/public/marketplace/2026-individual/documents/custom-select-drug-list/six-tier.pdf',
    marketplace: 'https://www.cms.gov/marketplace/resources/data/public-use-files',
    michiganPPO: 'https://www.bcbsm.com/2026-select-ppo-druglist',
    louisianaMarketplace: 'https://lablue.com/pharmacy-2tier-formulary2026',
    missouri: 'https://www.medica.com/-/media/Documents/Pharmacy/Individual/2026/2026-Prime-4-Tier-Formulary-WFH-MO.pdf?rev=6c0c981c74bb4b58944c1343e55d9cc3',
    jama: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13090851/#tpf260018t1',
    chartAudit: 'https://www.spherixglobalinsights.com/wp-content/uploads/2026/11/IgAN-Treatment-Patterns_-ASN2026_-Final.pdf',
    apprise: 'https://doi.org/10.1093/ndt/gfag160.1559',
    exceptions: 'https://www.healthcare.gov/using-marketplace-coverage/prescription-medications/',
    appeals: 'https://www.healthcare.gov/using-marketplace-coverage/appealing-insurance-company-decisions/',
  };
  const link = (key, label) => `<a href="${sources[key]}" target="_blank" rel="noopener">${label}</a>`;

  const formularies = [
    ['louisiana', 'Louisiana Blue', 'Three-Tier Blue Selections Rx · 2026'],
    ['michigan', 'Blue Care Network · Michigan', 'Custom Select HMO · Dec 2026'],
    ['missouri', 'Dean Health Plan by Medica · Missouri', 'Prime formulary · Nov 1, 2026']
  ];
  const medications = [
    ['Tarpeyo', 3, 'Nonpreferred specialty', false],
    ['Filspari', 3, 'Preferred specialty', true],
    ['Fabhalta', 3, 'Nonpreferred specialty', false],
    ['Vanrafia', 2, 'Nonpreferred specialty', true],
    ['Voyxact', 3, 'Nonpreferred specialty', false]
  ];


  const regions={
    AK:'Alaska',AL:'Alabama',AR:'Arkansas',AZ:'Arizona',CA:'California',CO:'Colorado',CT:'Connecticut',DC:'District of Columbia',DE:'Delaware',FL:'Florida',GA:'Georgia',HI:'Hawaii',IA:'Iowa',ID:'Idaho',IL:'Illinois',IN:'Indiana',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',MA:'Massachusetts',MD:'Maryland',ME:'Maine',MI:'Michigan',MN:'Minnesota',MO:'Missouri',MS:'Mississippi',MT:'Montana',NC:'North Carolina',ND:'North Dakota',NE:'Nebraska',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NV:'Nevada',NY:'New York',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',PR:'Puerto Rico',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VA:'Virginia',VT:'Vermont',WA:'Washington',WI:'Wisconsin',WV:'West Virginia',WY:'Wyoming'
  };
  const scopes={XX:'Published totals',...regions};
  const bins=[
    ['missing','No record in extract'],
    ['formulary','Formulary example'],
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
  const svg=()=>'<svg viewBox="0 0 1237 215" aria-label="Commercial prescription access flow"><defs>'+
    '<marker id="md-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="var(--md-path)"/></marker>'+
    '<marker id="md-alt-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="var(--md-alt)"/></marker></defs>'+
    edges.map(([path,label,x,y,alt])=>'<path d="'+path+'" class="md-edge'+(alt?' md-alt':'')+'"/>'+
      (label?'<text class="md-edge-label" x="'+x+'" y="'+y+'">'+label+'</text>':'')).join('')+
    nodes.map(([id,x,y,labels,decision])=>'<g class="ma-node" tabindex="0" role="button" aria-pressed="false" aria-label="'+labels.join(' ')+'" data-md-step="'+id+'">'+
      (decision?'<polygon points="'+x+','+(y-37)+' '+(x+73)+','+y+' '+x+','+(y+37)+' '+(x-73)+','+y+'"/>':
        '<rect x="'+(x-64)+'" y="'+(y-26)+'" width="128" height="52" rx="7"/>')+
      '<text x="'+x+'" y="'+(y-4)+'">'+labels[0]+'<tspan x="'+x+'" dy="16">'+labels[1]+'</tspan></text></g>').join('')+'</svg>';

  const claims = [
    {drug: 'Tarpeyo', state: 'NY', year: 2022, fills: 81, members: 18, paid: 1071814.42, source: 'ny2022'},
    {drug: 'Tarpeyo', state: 'NY', year: 2023, fills: 213, members: 43, paid: 3160170.26, source: 'ny2023Tarpeyo'},
    {drug: 'Filspari', state: 'NY', year: 2023, fills: 59, members: 17, paid: 670175.77, source: 'ny2023Filspari'}
  ];
  const formularyStates = ['LA', 'MI', 'MO'];
  const number = new Intl.NumberFormat('en-US');
  const dollars = new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0});

  const details = {
    rx: ['Prescription written', 'Confirm which plan administers the pharmacy benefit. U.S. nephrology charts document prescribing of these IgAN medications in patients not on dialysis.', 'chartAudit', 'U.S. chart audit'],
    benefit: ['Identify the pharmacy benefit', 'Confirm the member’s plan, pharmacy benefit manager and applicable formulary version.'],
    list: ['Check the drug list', 'Check the exact drug, tier and restrictions. Select Louisiana, Michigan or Missouri for published formulary examples.'],
    pa: ['Check prior authorization', 'Check the plan’s current authorization, step therapy and quantity-limit requirements.'],
    request: ['Submit the required review', 'Send the documentation the plan requests for the IgAN indication, including prior therapy and relevant records.'],
    nonpreferred: ['Check the nonpreferred route', 'If the drug is not listed, check whether the plan offers an exception and what documentation it requires.', 'exceptions', 'Marketplace exceptions'],
    decision: ['Coverage decision', 'Record the plan’s decision and, when applicable, the authorization end date and renewal requirements.'],
    pharmacy: ['Route to a dispensing pharmacy', 'Confirm the plan’s specialty pharmacy and the patient’s expected cost before dispensing.'],
    fill: ['First fill and follow-up', 'Track the first fill and refills. Specialty pharmacy and clinical records also describe prior treatment for patients prescribed Fabhalta or Vanrafia.', 'apprise', 'APPRISE-IgAN'],
    appeal: ['Review denial and appeal rights', 'Use the plan’s denial notice for the reason, documentation and next steps.', 'appeals', 'Appeal guidance']
  };

  const fillCount = rows => rows.reduce((sum, row) => sum + row.fills, 0);
  const claimsFor = scope => scope === 'XX' ? claims : claims.filter(row => row.state === scope);

  const marketplaceNote = `${link('marketplace', 'CMS Marketplace 2026')} · <a href="./data/marketplace-igan-2026-sample.csv">Plan IDs and drug tiers (CSV)</a>`;

  function marketplaceCoverage(drug, tier, state, overview) {
    if (state === 'MI') {
      const restrictions = tier + ' · PA · QL';
      if (overview) return [link('michigan', 'Michigan Marketplace · 29 plans') + ' · ' + restrictions];
      return [
        link('michigan', 'Blue Cross Preferred HMO Silver') + ' (98185MI0180005) · ' + restrictions,
        link('michiganPPO', 'Blue Cross Premier PPO Silver') + ' (15560MI0350003) · ' + restrictions
      ];
    }

    const restrictions = ['Fabhalta', 'Vanrafia', 'Voyxact'].includes(drug)
      ? 'Tier 2 (brand specialty) · PA · QL'
      : 'Listing unconfirmed in plan JSON';
    const label = overview ? 'HMO Louisiana Marketplace' : 'HMO Louisiana Blue POS 80/60 $3200 Silver';
    const planId = overview ? '' : ' (19636LA0220014)';
    return [link('louisianaMarketplace', label) + planId + ' · ' + restrictions];
  }

  function policy(row, scope) {
    if (scope === 'NY') return 'Commercial claims · plan name unavailable';
    const selected = scope === 'XX' ? formularyStates : [scope];
    const examples = selected.flatMap(state => {
      const index = formularyStates.indexOf(state);
      if (index === -1) return [];
      const [source, name, version] = formularies[index];
      const entry = row[index + 1];
      const tier = entry ? [`Tier ${entry}`, entry, 'Tier 5 specialty'][index] + ' · PA' : 'Not covered';
      const label = scope === 'XX' ? name : version;
      if (state === 'MI') return marketplaceCoverage(row[0], entry, state, scope === 'XX');
      const original = link(source, label) + ' · ' + tier;
      if (state === 'MO') return [original];
      return [original, ...marketplaceCoverage(row[0], entry, state, scope === 'XX')];
    });
    return examples.join('<br>');
  }

  function metrics(rows) {
    if (!rows.length) return ['Unavailable', '—'];
    const members = rows.map(row => `${row.year} · ${number.format(row.members)} members`).join('<br>');
    const paid = rows.reduce((sum, row) => sum + row.paid, 0);
    return [number.format(fillCount(rows)) + '<small>' + members + '</small>', dollars.format(paid)];
  }

  function mapBin(fills, scope) {
    if (!fills) return formularyStates.includes(scope) ? 'formulary' : 'missing';
    if (fills < 50) return 'low';
    return fills < 150 ? 'mid' : 'high';
  }

  window.mountCommercialAccess = function mountCommercialAccess(root) {
    if (!root) return;
    root.innerHTML = `<section class="md-journey" aria-label="Commercial prescription access">
      <div class="md-diagram">${svg()}</div><div class="md-detail" aria-live="polite"></div></section>
      <section class="md-geography" aria-label="Commercial prescription use by state"><div class="md-geo-grid"><div class="md-map-column">
        <h2>Reimbursed prescriptions by state</h2><p class="md-note md-map-coverage">1 state with dispensing data · 3 states with formulary examples</p>
        <div class="md-map">Loading map…</div><div class="md-map-legend" aria-label="Map legend">
          ${bins.map(([key,label]) => '<span><i data-bin="'+key+'"></i>'+label+'</span>').join('')}
        </div><div class="md-map-bottom"><button type="button" data-md-national>Published totals</button></div></div>
        <div class="md-geo-data"><h2 class="md-state-title" aria-live="polite">Published totals</h2>
          <div class="md-state-meta"><p class="md-map-detail" aria-live="polite"></p><p class="md-period"></p></div>
          <div class="ma-scroll md-table" role="region" aria-label="IgAN medications for the selected location"></div>
        </div></div><p class="md-note md-data-note" aria-live="polite"></p>
      </section>
      <h2>Commercial benchmarks</h2><div class="md-stats">
        <div class="md-stat"><strong>76,182</strong>Commercial fill attempts<span>Initially rejected for PA and adjudicated · 2024</span></div>
        <div class="md-stat"><strong>32%</strong>Processed the same day<span>U.S. commercial claims · 2024</span></div>
        <div class="md-stat"><strong>56%</strong>Ultimately approved<span>Includes approvals later reversed · 2024 · ${link('jama','JAMA Health Forum study')}</span></div>
      </div>
      <p class="md-note">The benchmark covers U.S. branded drugs across indications.</p>`;

    const heading = root.querySelector('.md-state-title');
    const panel = root.querySelector('.md-detail');
    const table = root.querySelector('.md-table');
    const note = root.querySelector('.md-data-note');
    const period = root.querySelector('.md-period');
    const count = root.querySelector('.md-map-detail');
    const surface = root.querySelector('.md-map');
    const totalButton = root.querySelector('[data-md-national]');
    const mapNodes = [];
    let scope = 'XX';

    function render() {
      const rows = claimsFor(scope);
      const total = fillCount(rows);
      heading.textContent = scopes[scope];
      count.textContent = rows.length ? number.format(total) + ' reimbursed prescriptions' : 'Commercial dispensing counts unavailable';
      const index = formularyStates.indexOf(scope);
      const marketplaceScope = scope === 'MI' || scope === 'LA';
      const coveragePeriod = scope === 'MI' ? 'Marketplace 2026 · 29 plans · 2 issuers'
        : scope === 'LA' ? 'Marketplace 2026 · HMO Louisiana plan example'
        : index >= 0 ? formularies[index][1] : '';
      period.textContent = rows.length ? 'New York · Jan 1, 2022–Dec 31, 2023' : coveragePeriod;
      period.hidden = !period.textContent;
      totalButton.setAttribute('aria-pressed', String(scope === 'XX'));
      for (const node of mapNodes) node.setAttribute('aria-pressed', String(node.dataset.place === scope));
      table.innerHTML = '<table><thead><tr><th>Medication &amp; coverage</th><th>Prescriptions</th><th>Reimbursed</th></tr></thead><tbody>' +
        medications.map(row => {
          const [drug] = row;
          const [fills, paid] = metrics(rows.filter(record => record.drug === drug));
          const coverage = policy(row, scope);
          return '<tr><th scope="row">'+drug+(coverage ? '<span class="md-policy">'+coverage+'</span>' : '')+
            '</th><td>'+fills+'</td><td>'+paid+'</td></tr>';
        }).join('')+'</tbody></table>';
      note.innerHTML = rows.length
        ? `New York All-Payer Database · ${link('ny2022','2022 Tarpeyo')} · ${link('ny2023Tarpeyo','2023 Tarpeyo')} · ${link('ny2023Filspari','2023 Filspari')}. Includes refills. Members are unique within each drug and year. Claims identify payer type.`
        : index >= 0 ? 'The formulary describes plan terms. Published dispensing counts are unavailable in this view.'
        : 'Published dispensing and formulary records are unavailable for this location in this view.';
      if (scope === 'XX' || marketplaceScope) {
        note.innerHTML += ' ' + marketplaceNote + '. PA = prior authorization. QL = quantity limit.';
      }
    }

    function choose(code) {
      scope = code;
      render();
    }

    function activate(id) {
      const [title, body, source, label] = details[id];
      panel.innerHTML = '<p><strong>'+title+'</strong> '+body+(source?' '+link(source,label):'')+'</p>';
      table.classList.toggle('md-policy-active', ['list','pa','request','nonpreferred'].includes(id));
      for (const node of root.querySelectorAll('[data-md-step]')) {
        const active = node.dataset.mdStep === id;
        node.classList.toggle('active', active);
        node.setAttribute('aria-pressed', String(active));
      }
    }

    function bind(node, callback) {
      node.addEventListener('click', callback);
      if (node.tagName.toLowerCase() === 'button') return;
      node.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          callback();
        }
      });
    }

    totalButton.addEventListener('click', () => choose('XX'));
    for (const node of root.querySelectorAll('[data-md-step]')) bind(node, () => activate(node.dataset.mdStep));
    activate('rx');
    render();

    loadBoundaries().then(outlines => {
      if (!root.isConnected) return;
      const namespace = 'http://www.w3.org/2000/svg';
      const map = document.createElementNS(namespace,'svg');
      map.setAttribute('viewBox','174 100 959 593');
      map.setAttribute('aria-label','Map of commercial reimbursed prescriptions by state');
      for (const [code, path] of outlines) {
        const node = document.createElementNS(namespace,'path');
        node.dataset.place = code;
        node.setAttribute('d',path);
        node.setAttribute('tabindex','0');
        node.setAttribute('role','button');
        const fills = fillCount(claimsFor(code));
        node.dataset.bin = mapBin(fills, code);
        const label = regions[code] + ' · ' + (fills ? number.format(fills) + ' reimbursed prescriptions · 2022–2023'
          : formularyStates.includes(code) ? 'Formulary example · 2026' : 'No record in extract');
        node.setAttribute('aria-label',label);
        const tooltip = document.createElementNS(namespace,'title');
        tooltip.textContent = label;
        node.append(tooltip);
        bind(node, () => choose(code));
        mapNodes.push(node);
        map.append(node);
      }
      surface.replaceChildren(map);
      render();
    }).catch(() => { if (root.isConnected) surface.textContent = 'Map could not be loaded.'; });
  };
})();
