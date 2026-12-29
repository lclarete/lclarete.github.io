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
    <th scope="row"><button type="button" class="rx-select" data-follow="${d.brand}" aria-controls="follow-${d.brand}">${d.brand}</button><small>${d.generic} · ${d.company}</small><small>First U.S. approval · ${d.date}</small><small>${link(fda+d.label,indications[d.approval][0])} · ${indications[d.approval][1]}</small></th>
    <td><b>${d.reduction}%</b><small>vs. ${d.comparator.toLowerCase()}<br>Week ${d.weeks}</small></td>
    <td><b class="rx-route ${d.route.toLowerCase()}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[d.route]}</svg>${d.route}</b><small>${d.dose}</small></td>
    <td title="${d.basis}">${d.pricing ? link(d.pricing,d.price) : d.price}<small>${d.priced}</small></td>
    <td class="rx-position">${link(d.positioningSource,d.positioning)}</td>
    <td>${d.use}</td><td class="rx-markets">${d.markets.map(([name,url])=>link(url,name)).join(', ')}</td>
  </tr>`).join('');
  return `<section class="rx-guide"><h1>IgAN treatments</h1>
    <p class="rx-intro"><strong>Tarpeyo</strong> (targeted-release budesonide) became the first FDA-approved medicine for adults with primary IgA nephropathy on December 15, 2021. Its initial approval was for reducing protein in the urine in adults at risk of rapid disease progression. ${link('https://www.accessdata.fda.gov/drugsatfda_docs/nda/2022/215935Orig1s000Approv.pdf','FDA approval')}</p>
    <h2 class="rx-sub">FDA approvals for adult primary IgAN</h2>
    <div class="rx-table-wrap" role="region" tabindex="0" aria-label="Compare seven IgAN medicines"><table class="rx-table" aria-label="Adult IgAN treatments and relative reduction in urine protein-to-creatinine ratio"><thead><tr><th>Drug</th><th>UPCR reduction</th><th>Adult regimen</th><th>U.S. cost</th><th>Positioning</th><th>U.S. use</th><th>Approved markets</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="rx-note">Markets shown have a documented IgAN indication. U.S. acquisition prices before rebates, per 28 or 30 days. Patient costs vary by coverage.</p>
    <p class="rx-note">UPCR measures the urine protein-to-creatinine ratio. Each percentage compares treatment with its own trial control. ≈39 weeks converts a reported 9-month endpoint. VISIONARY scheduled that visit at week 40. The separate trials do not establish a ranking.</p>
    <p class="rx-note">CMS counts include refills and all covered indications. Beneficiaries are counted separately from claims. <a href="./data/cms-drug-spending.json">CMS data extract</a></p>
    <p class="rx-note">Market landscape reference · ${link('https://koalagains.com/stocks/NASDAQ/VERA/business-and-moat','KoalaGains: Vera Therapeutics')}</p>
    <h2 class="rx-sub">Supportive care</h2>
    <p class="rx-history"><strong>ACE inhibitors and ARBs</strong> help lower blood pressure and reduce proteinuria. KDIGO recommends either an angiotensin-converting enzyme (ACE) inhibitor or an angiotensin receptor blocker (ARB) when tolerated. Supportive care also includes blood pressure control, sodium reduction and SGLT2 inhibitors for eligible patients. ${link('https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2025-IgAN-IgAV-Guideline.pdf','KDIGO guideline')}</p>
    <section id="rx-follow"><h2 class="rx-sub">Relative UPCR reduction over time</h2>
    <div class="rx-table-wrap" role="region" tabindex="0" aria-label="UPCR reduction by study week"><table class="rx-series"><thead><tr><th scope="col">Drug / week</th>${weeks.map(w=>`<th scope="col">${w}</th>`).join('')}</tr></thead><tbody>${followupRows}</tbody></table></div>
    <p class="rx-note">Percent reduction versus each trial’s control. Weeks converted from months are approximate. Dots mark visits without a value shown. ≈ marks estimates calculated from the two arms as 1 − (treatment ratio / control ratio), using change from baseline.</p>
    <p class="rx-note">* Spot urine at week 52. † First-morning urine at week 132. Other values use 24-hour collections. ALIGN and NefIgArd use the full analysis here; their earlier interim estimates appear above. Tarpeyo treatment ended around week 39.</p></section>
    <h2 class="rx-sub">How was IgAN treated before 2021?</h2>
    <p class="rx-history"><strong>Protein in the urine.</strong> Doctors used an ACE inhibitor or an angiotensin receptor blocker (ARB) to reduce protein loss and control blood pressure. A ${link('https://pubmed.ncbi.nlm.nih.gov/8311083/','1994 registry study')} documented ACE inhibitor use in patients with substantial protein loss.</p>
    <p class="rx-history"><strong>Persistent protein loss.</strong> When protein levels stayed high after several months of supportive care, doctors considered a course of corticosteroids for selected patients. Researchers had already studied steroids in patients with moderate protein loss in ${link('https://pubmed.ncbi.nlm.nih.gov/3628707/','1986')}.</p>
    <p class="rx-history"><strong>Rapid loss of kidney function.</strong> When a biopsy showed extensive crescent-shaped damage in the kidney filters and function was deteriorating rapidly, treatment could include corticosteroids plus cyclophosphamide. ${link('https://kdigo.org/wp-content/uploads/2017/02/KDIGO-2012-GN-Guideline-English.pdf#page=80','2012 KDIGO guideline')}</p>
    <h2 class="rx-sub">Other care used today</h2>
    <p class="rx-history"><strong>Selected cases</strong> Systemic corticosteroids, mycophenolate in selected Chinese patients, or cyclophosphamide with corticosteroids for rapidly progressive IgAN.</p>
    <p class="rx-history"><strong>Kidney failure</strong> Transplant, dialysis or conservative kidney management.</p>
    <p class="rx-note">${link('https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2025-IgAN-IgAV-Guideline.pdf','KDIGO guideline')} · Reviewed December 5, 2026</p></section>`;
})();
