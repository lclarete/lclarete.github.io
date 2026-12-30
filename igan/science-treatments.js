// Dates refer to the first US IgAN indication. Price periods follow the cited sources.
window.iganTreatments = (() => {
  const fda = 'https://www.accessdata.fda.gov/drugsatfda_docs/label/';
  const oklahoma = 'https://oklahoma.gov/content/dam/ok/en/okhca/docs/about/boards-and-committees/dur/';
  const june = oklahoma + '2026/june/06102026%20DUR%20Packet.pdf#page=117';
  const may = oklahoma + '2025/may/05142025%20DUR%20packet_UPDATED.pdf#page=341';
  const drugs = [
    {
      reduction:43.4, weeks:'34', comparator:'Placebo', page:42, trial:'I CAN', use:'IgAN-specific utilization not isolated; historical Ultomiris claims predate this indication.',
      markets:[["U.S.", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761108s046lbl.pdf"]],
      positioning:'Terminal complement C5 inhibitor; boxed warning for meningococcal infection; REMS', positioningSource:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761108s046lbl.pdf',
      brand:'Ultomiris', generic:'ravulizumab-cwvz', company:'Alexion (AstraZeneca)', date:'October 2026', approval:'accelerated',
      route:'Infusion', dose:'Weight-based IV loading, then maintenance every 8 weeks (first maintenance at week 2)', priced:'IgAN-specific cost not verified',
      price:'Not established in this review', basis:'Existing multi-indication brand; no comparable regimen cost basis verified.',
      pricing:null, label:'2026/761108s046lbl.pdf'
    },
    {
      reduction:42, weeks:'36', comparator:'Placebo', page:8, trial:'ORIGIN 3', use:'Postdates the 2025 Medicaid data.',
      markets:[["U.S.", "https://www.sec.gov/Archives/edgar/data/1831828/000119312526449826/vera-20260930.htm"]],
      positioning:"Dual BAFF and APRIL blockade", positioningSource:"https://veratherapeutics.gcs-web.com/news-releases/news-release-details/vera-therapeutics-receives-fda-accelerated-approval-trutaknatm",
      brand:'Trutakna', generic:'atacicept-vymj', company:'Vera Therapeutics', date:'July 2026', approval:'accelerated',
      route:'Injection', dose:'150 mg weekly', priced:'Launch · Jul 2026',
      price:'$32,700 / 28 days', basis:'Four weekly doses. U.S. wholesale acquisition cost at launch, July 2026.',
      pricing:'https://www.reuters.com/business/healthcare-pharmaceuticals/us-fda-approves-veras-kidney-disease-drug-2026-07-07/',
      label:'2026/761486Orig1s000lbl.pdf'
    },
    {
      reduction:51, weeks:'40', comparator:'Placebo', page:10, trial:'VISIONARY', use:'2025 Medicaid count suppressed.',
      markets:[["U.S.", "https://www.otsuka.com/en/ir/library/pdf/annual/2026_all_a4.pdf#page=45"], ["China", "https://www.hnysfww.com/goods.php?id=14076"]],
      positioning:"Selective APRIL blockade", positioningSource:"https://www.otsuka-us.com/Otsuka-Presents-Final-Phase-3-VISIONARY-Results",
      brand:'Voyxact', generic:'sibeprenlimab-szsi', company:'Otsuka Pharmaceutical', date:'November 2025', approval:'accelerated',
      route:'Injection', dose:'400 mg every 4 weeks', priced:'Jun 2026',
      price:'$30,000 / 28 days', basis:'One injection. Oklahoma Health Care Authority acquisition-cost comparison, June 2026.',
      pricing:june, label:'2025/761434s000lbl.pdf'
    },
    {
      reduction:36, weeks:'36', comparator:'Placebo', page:9, trial:'ALIGN', use:'At least 127 disclosed Medicaid prescriptions (2025).',
      markets:[["U.S.", "https://www.novartis.com/news/media-releases/novartis-igan-data-lancet-show-clinically-meaningful-slowing-kidney-function-decline-vanrafia-over-25-years"], ["China", "https://www.novartis.com.cn/news/nuohuachuangxinyaowunuoruidayansuanaqushengtanpianigashenbingshiyingzhengzaizhongguohuopi"]],
      positioning:"Selective endothelin A blockade", positioningSource:"https://www.novartis.com/news/media-releases/novartis-igan-data-lancet-show-clinically-meaningful-slowing-kidney-function-decline-vanrafia-over-25-years",
      brand:'Vanrafia', generic:'atrasentan', company:'Novartis', date:'April 2025', approval:'accelerated',
      route:'Oral', dose:'0.75 mg once daily', priced:'May 2025',
      price:'$13,356 / 30 days', basis:'30 tablets. Oklahoma Health Care Authority acquisition-cost comparison, May 2025.',
      pricing:may, label:'2026/219208Orig1s001Correctedlbl.pdf'
    },
    {
      reduction:38, weeks:'≈39', comparator:'Placebo', page:15, trial:'APPLAUSE-IgAN', use:'724 claims · 129 beneficiaries (Medicare Part D, 2024)',
      markets:[["U.S.", "https://www.novartis.com/news/media-releases/novartis-fabhalta-iptacopan-receives-fda-traditional-approval-first-and-only-complement-inhibitor-significantly-slow-kidney-function-decline-primary-igan"], ["China", "https://www.novartis.com.cn/news/nuohuazaiyingshenzangjibingzhiliaolingyulichengbeichuangxinyaowufeihedayansuanyipukepanjiaonangigashenbingshiyingzhengzaizhongguohuopi"], ["Japan", "https://www.novartis.com/sites/novartis_com/files/q3-2026-interim-financial-report-en.pdf#page=15"]],
      positioning:"Oral complement factor B inhibitor", positioningSource:"https://www.novartis.com/news/media-releases/novartis-fabhalta-iptacopan-receives-fda-traditional-approval-first-and-only-complement-inhibitor-significantly-slow-kidney-function-decline-primary-igan",
      brand:'Fabhalta', generic:'iptacopan', company:'Novartis', date:'August 2024', approval:'traditional',
      route:'Oral', dose:'200 mg twice daily', priced:'Jun 2026',
      price:'$44,761 / 28 days', basis:'56 capsules. Oklahoma Health Care Authority acquisition-cost comparison, June 2026.',
      pricing:june, label:'2026/218276s007lbl.pdf'
    },
    {
      reduction:35, weeks:'36', comparator:'Irbesartan', page:19, trial:'PROTECT', use:'2,074 claims · 323 beneficiaries (Medicare Part D, 2024)',
      markets:[["U.S., Austria, Germany, Luxembourg, Switzerland, UK", "https://ir.travere.com/press-releases/news-details/2026/Travere-Therapeutics-Reports-Fourth-Quarter-and-Full-Year-2025-Financial-Results/default.aspx"]],
      positioning:"Dual endothelin and angiotensin blockade", positioningSource:"https://www.sec.gov/Archives/edgar/data/1438533/000143853326000014/R9.htm",
      brand:'Filspari', generic:'sparsentan', company:'Travere Therapeutics', date:'February 2023', approval:'traditional',
      route:'Oral', dose:'200 mg daily for 14 days, then 400 mg daily as tolerated', priced:'Maintenance · May 2025',
      price:'$12,432 / 30 days', basis:'30 maintenance-dose tablets (400 mg). Oklahoma Health Care Authority acquisition-cost comparison, May 2025.',
      pricing:may, label:'2026/216403s006lbl.pdf'
    },
    {
      reduction:31, weeks:'≈39', comparator:'Placebo', page:12, trial:'NefIgArd', use:'2,385 claims · 468 beneficiaries (Medicare Part D, 2024)',
      markets:[["U.S. (Tarpeyo)", "https://www.calliditas.se/en/our-products/"], ["EEA, UK, Switzerland (Kinpeygo)", "https://www.calliditas.se/en/our-products/"], ["Mainland China, Hong Kong, Macau, Taiwan, Singapore, South Korea", "https://www.marketscreener.com/news/calliditas-therapeutics-ab-presents-exploratory-biomarker-and-post-hoc-nefigard-analyses-at-the-worl-ce7e51d9db80f02c"]],
      positioning:"Gut-targeted budesonide", positioningSource:"https://www.calliditas.se/en/our-products/",
      brand:'Tarpeyo', generic:'targeted-release budesonide', company:'Calliditas Therapeutics (Asahi Kasei)', date:'December 2021', approval:'traditional',
      route:'Oral', dose:'16 mg each morning for a 9-month course, tapering to 8 mg for the last 2 weeks', priced:'Launch · Dec 2021',
      price:'$14,160 / 30 days', basis:'Historical U.S. wholesale acquisition cost at launch, December 2021.',
      pricing:'https://www.calliditas.se/en/wp-content/uploads/sites/2/2018/01/fda-approval-webcast-presentation.pdf#page=21', label:'2024/215935s005lbl.pdf'
    }
  ];
  const link = (href, title) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${title}</a>`;
  const indications = {
    accelerated: ['Accelerated approval', 'Reduce proteinuria'],
    traditional: ['Traditional approval', 'Slow kidney function decline']
  };
  const icons = {
    Oral:'<rect x="3" y="7" width="18" height="10" rx="5" transform="rotate(-45 12 12)"/><path d="m8.5 8.5 7 7"/>',
    Infusion:'<rect x="7" y="2" width="10" height="13" rx="2"/><path d="M7 8h10M12 15v5h4v2"/>',
    Injection:'<path d="m15 3 6 6m-3-3-3 3m-3-3 6 6m-5-5-8 8 4 4 8-8M6 18l-4 4m8-11 2 2"/>'
  };
  const followup = {
    Ultomiris: {points:{34:43.4}, source:'https://www.nejm.org/doi/full/10.1056/NEJMoa2607544'},
    Trutakna: {points:{12:'≈23',24:'≈34',36:42}, source:'https://www.accessdata.fda.gov/drugsatfda_docs/nda/2026/761486Orig1s000IntegratedR.pdf#page=52'},
    Voyxact: {points:{40:51,52:'≈56*'}, source:'https://icer.org/wp-content/uploads/2026/03/IgAN_Final-Report_For_Publication_033126.pdf#page=149'},
    Vanrafia: {points:{36:38.3,132:'28.4†'}, source:'https://www.novartis.com/news/media-releases/novartis-igan-data-lancet-show-clinically-meaningful-slowing-kidney-function-decline-vanrafia-over-25-years'},
    Fabhalta: {points:{39:38,104:'≈37'}, source:fda+'2026/218276s007lbl.pdf#page=16'},
    Filspari: {points:{36:35,110:40}, source:'https://pubmed.ncbi.nlm.nih.gov/37931634/'},
    Tarpeyo: {points:{13:1,26:18,39:32,52:50,78:40,104:31}, source:fda+'2024/215935s005lbl.pdf#page=12'}
  };
  const weeks = [...new Set(Object.values(followup).flatMap(series => Object.keys(series.points).map(Number)))].sort((a,b)=>a-b);
  const followupRows = drugs.map(d => {
    const series = followup[d.brand];
    const cells = weeks.map(week => {
      const value = series.points[week];
      if (value === undefined) return '<td class="rx-missing" aria-label="No value displayed">·</td>';
      return '<td>'+String(value).replace(/([*†]?)$/, '%$1')+'</td>';
    }).join('');
    return `<tr id="follow-${d.brand}" tabindex="-1"><th scope="row">${d.brand}<small>${link(series.source,d.trial)} · ${link(fda+d.label+'#page='+d.page,'FDA label')} · vs ${d.comparator.toLowerCase()}</small></th>${cells}</tr>`;
  }).join('');
  const rows = drugs.map(d => `<tr>
    <th scope="row"><b>${d.brand}</b><small>${d.generic} · ${d.company}</small><small>${d.date} · ${link(fda+d.label,indications[d.approval][0])}</small></th>
    <td data-label="Adult regimen"><b class="rx-route ${d.route.toLowerCase()}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[d.route]}</svg>${d.route}</b><small>${d.dose}</small></td>
    <td data-label="Mechanism" class="rx-position">${link(d.positioningSource,d.positioning)}</td>
    <td data-label="Approved markets" class="rx-markets">${d.markets.map(([name,url])=>link(url,name)).join(', ')}</td>
  </tr>`).join('');
  const followupVisual = drugs.filter(d=>Object.keys(followup[d.brand].points).length>1).map(d=>{
    const s=followup[d.brand], values=Object.entries(s.points).map(([wk,v])=>({wk:Number(wk), val:parseFloat(String(v).replace('≈','')),label:String(v).replace(/([*†]?)$/, '%$1')}));
    const x=w=>8+Math.min(132,w)/132*224, y=v=>43-Math.max(0,Math.min(60,v))/60*38;
    return `<div class="ce-time-row" data-drug="${d.brand}"><div><b>${d.brand}</b><small>vs ${d.comparator.toLowerCase()}</small></div><svg viewBox="0 0 240 49" preserveAspectRatio="none" role="img" aria-label="${d.brand}: ${values.map(p=>'week '+p.wk+': '+p.label).join(', ')}"><path class="ce-time-grid" d="M8 5V43H232 M8 24H232"/><polyline class="ce-time-line" points="${values.map(p=>x(p.wk)+','+y(p.val)).join(' ')}"/>${values.map(p=>`<circle class="ce-time-dot" cx="${x(p.wk)}" cy="${y(p.val)}" r="2.7"><title>Week ${p.wk}: ${p.label}</title></circle>`).join('')}</svg><div class="ce-time-values">${values.map(p=>`<span>W${p.wk} <b>${p.label}</b></span>`).join('')}</div></div>`;
  }).join('');
  window.iganFollowupChart = `<article class="panel ce-time-panel"><h3>UPCR reduction over follow-up</h3><div class="ce-time-head"><span></span><span>0–132 weeks · 0–60%</span><span>Visit · reduction</span></div>${followupVisual}<footer class="ce-card-source">vs each trial control. ≈ estimated; * spot urine; † first-morning urine. Tarpeyo ended dosing at week 39. Selected visits, not head-to-head. ${drugs.filter(d=>Object.keys(followup[d.brand].points).length>1).map(d=>link(followup[d.brand].source,d.trial)).join(' · ')}</footer></article>`;
  return `<section class="rx-guide"><h1>IgAN treatments</h1>
    <h2 class="rx-sub">FDA approvals for adult primary IgAN</h2>
    <div class="rx-table-wrap" role="region" tabindex="0" aria-label="Compare seven IgAN medicines"><table class="rx-table" aria-label="Adult IgAN treatments, mechanism and administration"><thead><tr><th>Therapy / manufacturer</th><th>Adult regimen</th><th>Mechanism</th><th>Approved markets</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="rx-note">First U.S. IgAN approval dates shown; accelerated approvals target proteinuria, traditional approvals address kidney function decline. Markets have a documented IgAN indication. FDA labels linked by therapy.</p>
    <section class="rx-evolution" aria-labelledby="rx-evolution-title"><h2 id="rx-evolution-title">Evolution of IgAN treatment</h2><div class="rx-evolution-track" role="list"><article role="listitem" class="rx-era"><div class="rx-era-year">Before 2021</div><div class="rx-era-dot"></div><h3>Supportive care</h3><div class="rx-era-content"><b>ACEi / ARB</b><span>Proteinuria and blood pressure</span><b>Corticosteroids</b><span>Selected persistent proteinuria; rapid progression could require cyclophosphamide.</span></div></article><article role="listitem" class="rx-era rx-era-milestone"><div class="rx-era-year">2021</div><div class="rx-era-dot"></div><h3>First disease-specific approval</h3><div class="rx-era-content"><b>Tarpeyo</b><span>First FDA approval for primary IgAN · Dec 15, 2021.</span></div></article><article role="listitem" class="rx-era"><div class="rx-era-year">Today</div><div class="rx-era-dot"></div><h3>Foundational + targeted therapy</h3><div class="rx-era-content"><b>ACEi / ARB + SGLT2i</b><span>Supportive care as appropriate; multiple disease-specific mechanisms.</span><b>Individualized additional care</b><span>Selected immunosuppression; dialysis or transplant for kidney failure.</span></div></article></div><footer class="rx-note">Sources: ${link('https://pubmed.ncbi.nlm.nih.gov/3628707/','1986 steroid study')} · ${link('https://pubmed.ncbi.nlm.nih.gov/8311083/','1994 ACEi study')} · ${link('https://kdigo.org/wp-content/uploads/2017/02/KDIGO-2012-GN-Guideline-English.pdf#page=80','KDIGO 2012')} · ${link('https://www.accessdata.fda.gov/drugsatfda_docs/nda/2022/215935Orig1s000Approv.pdf','FDA 2021')} · ${link('https://kdigo.org/wp-content/uploads/2025/09/KDIGO-2025-IgAN-IgAV-Guideline.pdf','KDIGO 2025')}. Historical treatment context, not a prescribing algorithm.</footer></section></section>`;
})();